/*! Three.js | MIT | see assets/hub/THREE-LICENSE.txt */
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ef=0,bl=1,nf=2;var Ml=1,sf=2,ci=3,Si=0,yn=1,li=2,Ai=0,rs=1,ps=2,Sl=3,Tl=4,rf=5,zi=100,of=101,af=102,cf=103,lf=104,hf=200,ff=201,uf=202,df=203,Ko=204,Qo=205,pf=206,mf=207,gf=208,xf=209,_f=210,yf=211,vf=212,bf=213,Mf=214,Ra=0,Ia=1,Pa=2,os=3,Da=4,La=5,Ua=6,Na=7,wl=0,Sf=1,Tf=2,Ci=0,wf=1,Ef=2,Af=3,Cf=4,Rf=5,If=6,Pf=7;var El=300,ms=301,gs=302,Fa=303,Oa=304,ro=306,ta=1e3,Oi=1001,ea=1002,Sn=1003,Df=1004;var oo=1005;var Ln=1006,za=1007;var Xi=1008;var Qn=1009,Al=1010,Cl=1011,tr=1012,ka=1013,qi=1014,ti=1015,er=1016,Ba=1017,Va=1018,nr=1020,Rl=35902,Il=35899,Pl=1021,Dl=1022,Tn=1023,Ws=1026,ir=1027,Ga=1028,Ha=1029,Ll=1030,Wa=1031;var Xa=1033,ao=33776,co=33777,lo=33778,ho=33779,qa=35840,Ya=35841,Za=35842,Ja=35843,$a=36196,ja=37492,Ka=37496,Qa=37808,tc=37809,ec=37810,nc=37811,ic=37812,sc=37813,rc=37814,oc=37815,ac=37816,cc=37817,lc=37818,hc=37819,fc=37820,uc=37821,dc=36492,pc=36494,mc=36495,gc=36283,xc=36284,_c=36285,yc=36286;var Rr=2300,na=2301,jo=2302,fl=2400,ul=2401,dl=2402;var Lf=3200,Uf=3201;var Ul=0,Nf=1,Ri="",Dn="srgb",as="srgb-linear",Ir="linear",Me="srgb";var is=7680;var pl=519,Ff=512,Of=513,zf=514,Nl=515,kf=516,Bf=517,Vf=518,Gf=519,ia=35044;var Fl="300 es",jn=2e3,Pr=2001;var Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ah=1234567,wr=Math.PI/180,Xs=180/Math.PI;function ri(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function Ol(i,t){return(i%t+t)%t}function vd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function bd(i,t,e){return i!==t?(e-i)/(t-i):0}function Er(i,t,e){return(1-e)*i+e*t}function Md(i,t,e,n){return Er(i,t,1-Math.exp(-e*n))}function Sd(i,t=1){return t-Math.abs(Ol(i,t*2)-t)}function Td(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function wd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ed(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ad(i,t){return i+Math.random()*(t-i)}function Cd(i){return i*(.5-Math.random())}function Rd(i){i!==void 0&&(Ah=i);let t=Ah+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Id(i){return i*wr}function Pd(i){return i*Xs}function Dd(i){return(i&i-1)===0&&i!==0}function Ld(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ud(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Nd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),d=o((t+n)/2),m=r((t-n)/2),f=o((t-n)/2),M=r((n-t)/2),b=o((n-t)/2);switch(s){case"XYX":i.set(a*d,l*m,l*f,a*c);break;case"YZY":i.set(l*f,a*d,l*m,a*c);break;case"ZXZ":i.set(l*m,l*f,a*d,a*c);break;case"XZX":i.set(a*d,l*b,l*M,a*c);break;case"YXY":i.set(l*M,a*d,l*b,a*c);break;case"ZYZ":i.set(l*b,l*M,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var nn={DEG2RAD:wr,RAD2DEG:Xs,generateUUID:ri,clamp:le,euclideanModulo:Ol,mapLinear:vd,inverseLerp:bd,lerp:Er,damp:Md,pingpong:Sd,smoothstep:Td,smootherstep:wd,randInt:Ed,randFloat:Ad,randFloatSpread:Cd,seededRandom:Rd,degToRad:Id,radToDeg:Pd,isPowerOfTwo:Dd,ceilPowerOfTwo:Ld,floorPowerOfTwo:Ud,setQuaternionFromProperEuler:Nd,normalize:be,denormalize:$n},Tt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],m=n[s+3],f=r[o+0],M=r[o+1],b=r[o+2],E=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=m;return}if(a===1){t[e+0]=f,t[e+1]=M,t[e+2]=b,t[e+3]=E;return}if(m!==E||l!==f||c!==M||d!==b){let S=1-a,g=l*f+c*M+d*b+m*E,R=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let C=Math.sqrt(x),D=Math.atan2(C,g*R);S=Math.sin(S*D)/C,a=Math.sin(a*D)/C}let y=a*R;if(l=l*S+f*y,c=c*S+M*y,d=d*S+b*y,m=m*S+E*y,S===1-a){let C=1/Math.sqrt(l*l+c*c+d*d+m*m);l*=C,c*=C,d*=C,m*=C}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],m=r[o],f=r[o+1],M=r[o+2],b=r[o+3];return t[e]=a*b+d*m+l*M-c*f,t[e+1]=l*b+d*f+c*m-a*M,t[e+2]=c*b+d*M+a*f-l*m,t[e+3]=d*b-a*m-l*f-c*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),m=a(r/2),f=l(n/2),M=l(s/2),b=l(r/2);switch(o){case"XYZ":this._x=f*d*m+c*M*b,this._y=c*M*m-f*d*b,this._z=c*d*b+f*M*m,this._w=c*d*m-f*M*b;break;case"YXZ":this._x=f*d*m+c*M*b,this._y=c*M*m-f*d*b,this._z=c*d*b-f*M*m,this._w=c*d*m+f*M*b;break;case"ZXY":this._x=f*d*m-c*M*b,this._y=c*M*m+f*d*b,this._z=c*d*b+f*M*m,this._w=c*d*m-f*M*b;break;case"ZYX":this._x=f*d*m-c*M*b,this._y=c*M*m+f*d*b,this._z=c*d*b-f*M*m,this._w=c*d*m+f*M*b;break;case"YZX":this._x=f*d*m+c*M*b,this._y=c*M*m+f*d*b,this._z=c*d*b-f*M*m,this._w=c*d*m-f*M*b;break;case"XZY":this._x=f*d*m-c*M*b,this._y=c*M*m-f*d*b,this._z=c*d*b+f*M*m,this._w=c*d*m+f*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],d=e[6],m=e[10],f=n+a+m;if(f>0){let M=.5/Math.sqrt(f+1);this._w=.25/M,this._x=(d-l)*M,this._y=(r-c)*M,this._z=(o-s)*M}else if(n>a&&n>m){let M=2*Math.sqrt(1+n-a-m);this._w=(d-l)/M,this._x=.25*M,this._y=(s+o)/M,this._z=(r+c)/M}else if(a>m){let M=2*Math.sqrt(1+a-n-m);this._w=(r-c)/M,this._x=(s+o)/M,this._y=.25*M,this._z=(l+d)/M}else{let M=2*Math.sqrt(1+m-n-a);this._w=(o-s)/M,this._x=(r+c)/M,this._y=(l+d)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let M=1-e;return this._w=M*o+e*this._w,this._x=M*n+e*this._x,this._y=M*s+e*this._y,this._z=M*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,a),m=Math.sin((1-e)*d)/c,f=Math.sin(e*d)/c;return this._w=o*m+this._w*f,this._x=n*m+this._x*f,this._y=s*m+this._y*f,this._z=r*m+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ch.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),d=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+l*c+o*m-a*d,this.y=n+l*d+a*c-r*m,this.z=s+l*m+r*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kc.copy(this).projectOnVector(t),this.sub(kc)}reflect(t){return this.sub(kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kc=new J,Ch=new Ze,ie=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],m=n[7],f=n[2],M=n[5],b=n[8],E=s[0],S=s[3],g=s[6],R=s[1],x=s[4],y=s[7],C=s[2],D=s[5],N=s[8];return r[0]=o*E+a*R+l*C,r[3]=o*S+a*x+l*D,r[6]=o*g+a*y+l*N,r[1]=c*E+d*R+m*C,r[4]=c*S+d*x+m*D,r[7]=c*g+d*y+m*N,r[2]=f*E+M*R+b*C,r[5]=f*S+M*x+b*D,r[8]=f*g+M*y+b*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],m=d*o-a*c,f=a*l-d*r,M=c*r-o*l,b=e*m+n*f+s*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/b;return t[0]=m*E,t[1]=(s*c-d*n)*E,t[2]=(a*n-s*o)*E,t[3]=f*E,t[4]=(d*e-s*l)*E,t[5]=(s*r-a*e)*E,t[6]=M*E,t[7]=(n*l-c*e)*E,t[8]=(o*e-n*r)*E,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Bc.makeScale(t,e)),this}rotate(t){return this.premultiply(Bc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bc=new ie;function zl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hf(){let i=Dr("canvas");return i.style.display="block",i}var Rh={};function qs(i){i in Rh||(Rh[i]=!0,console.warn(i))}function Wf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ih=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fd(){let i={enabled:!0,workingColorSpace:as,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[as]:{primaries:t,whitePoint:n,transfer:Ir,toXYZ:Ih,fromXYZ:Ph,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:Ih,fromXYZ:Ph,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),i}var pe=Fd();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Es,sa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Es===void 0&&(Es=Dr("canvas")),Es.width=t.width,Es.height=t.height;let s=Es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mi(e[n]/255)*255):e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Od=0,Ys=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=ri(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vc(s[o].image)):r.push(Vc(s[o]))}else r=Vc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zd=0,Gc=new J,_n=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=Ln,o=Xi,a=Tn,l=Qn,c=i.DEFAULT_ANISOTROPY,d=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=ri(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==El)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ta:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ta:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=El;_n.DEFAULT_ANISOTROPY=1;var Be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],d=l[4],m=l[8],f=l[1],M=l[5],b=l[9],E=l[2],S=l[6],g=l[10];if(Math.abs(d-f)<.01&&Math.abs(m-E)<.01&&Math.abs(b-S)<.01){if(Math.abs(d+f)<.1&&Math.abs(m+E)<.1&&Math.abs(b+S)<.1&&Math.abs(c+M+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,y=(M+1)/2,C=(g+1)/2,D=(d+f)/4,N=(m+E)/4,O=(b+S)/4;return x>y&&x>C?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=D/n,r=N/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=D/s,r=O/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=N/r,s=O/r),this.set(n,s,r,e),this}let R=Math.sqrt((S-b)*(S-b)+(m-E)*(m-E)+(f-d)*(f-d));return Math.abs(R)<.001&&(R=1),this.x=(S-b)/R,this.y=(m-E)/R,this.z=(f-d)/R,this.w=Math.acos((c+M+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ra=class extends Ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new _n(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ys(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends ra{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Lr=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oa=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(t.matrixWorld),this.union(Eo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mr),Ao.subVectors(this.max,mr),As.subVectors(t.a,mr),Cs.subVectors(t.b,mr),Rs.subVectors(t.c,mr),Pi.subVectors(Cs,As),Di.subVectors(Rs,Cs),Qi.subVectors(As,Rs);let e=[0,-Pi.z,Pi.y,0,-Di.z,Di.y,0,-Qi.z,Qi.y,Pi.z,0,-Pi.x,Di.z,0,-Di.x,Qi.z,0,-Qi.x,-Pi.y,Pi.x,0,-Di.y,Di.x,0,-Qi.y,Qi.x,0];return!Hc(e,As,Cs,Rs,Ao)||(e=[1,0,0,0,1,0,0,0,1],!Hc(e,As,Cs,Rs,Ao))?!1:(Co.crossVectors(Pi,Di),e=[Co.x,Co.y,Co.z],Hc(e,As,Cs,Rs,Ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gi=[new J,new J,new J,new J,new J,new J,new J,new J],Yn=new J,Eo=new Gn,As=new J,Cs=new J,Rs=new J,Pi=new J,Di=new J,Qi=new J,mr=new J,Ao=new J,Co=new J,ts=new J;function Hc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ts.fromArray(i,r);let a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),d=n.dot(ts);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var kd=new Gn,gr=new J,Wc=new J,ki=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);let e=gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(Wc)),this.expandByPoint(gr.copy(t.center).sub(Wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xi=new J,Xc=new J,Ro=new J,Li=new J,qc=new J,Io=new J,Yc=new J,aa=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xc.copy(t).add(e).multiplyScalar(.5),Ro.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(Xc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ro),a=Li.dot(this.direction),l=-Li.dot(Ro),c=Li.lengthSq(),d=Math.abs(1-o*o),m,f,M,b;if(d>0)if(m=o*l-a,f=o*a-l,b=r*d,m>=0)if(f>=-b)if(f<=b){let E=1/d;m*=E,f*=E,M=m*(m+o*f+2*a)+f*(o*m+f+2*l)+c}else f=r,m=Math.max(0,-(o*f+a)),M=-m*m+f*(f+2*l)+c;else f=-r,m=Math.max(0,-(o*f+a)),M=-m*m+f*(f+2*l)+c;else f<=-b?(m=Math.max(0,-(-o*r+a)),f=m>0?-r:Math.min(Math.max(-r,-l),r),M=-m*m+f*(f+2*l)+c):f<=b?(m=0,f=Math.min(Math.max(-r,-l),r),M=f*(f+2*l)+c):(m=Math.max(0,-(o*r+a)),f=m>0?r:Math.min(Math.max(-r,-l),r),M=-m*m+f*(f+2*l)+c);else f=o>0?-r:r,m=Math.max(0,-(o*f+a)),M=-m*m+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Xc).addScaledVector(Ro,f),M}intersectSphere(t,e){xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),d>=0?(r=(t.min.y-f.y)*d,o=(t.max.y-f.y)*d):(r=(t.max.y-f.y)*d,o=(t.min.y-f.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-f.z)*m,l=(t.max.z-f.z)*m):(a=(t.max.z-f.z)*m,l=(t.min.z-f.z)*m),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){qc.subVectors(e,t),Io.subVectors(n,t),Yc.crossVectors(qc,Io);let o=this.direction.dot(Yc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,t);let l=a*this.direction.dot(Io.crossVectors(Li,Io));if(l<0)return null;let c=a*this.direction.dot(qc.cross(Li));if(c<0||l+c>o)return null;let d=-a*Li.dot(Yc);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class i{constructor(t,e,n,s,r,o,a,l,c,d,m,f,M,b,E,S){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,d,m,f,M,b,E,S)}set(t,e,n,s,r,o,a,l,c,d,m,f,M,b,E,S){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=d,g[10]=m,g[14]=f,g[3]=M,g[7]=b,g[11]=E,g[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),o=1/Is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let f=o*d,M=o*m,b=a*d,E=a*m;e[0]=l*d,e[4]=-l*m,e[8]=c,e[1]=M+b*c,e[5]=f-E*c,e[9]=-a*l,e[2]=E-f*c,e[6]=b+M*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*d,M=l*m,b=c*d,E=c*m;e[0]=f+E*a,e[4]=b*a-M,e[8]=o*c,e[1]=o*m,e[5]=o*d,e[9]=-a,e[2]=M*a-b,e[6]=E+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*d,M=l*m,b=c*d,E=c*m;e[0]=f-E*a,e[4]=-o*m,e[8]=b+M*a,e[1]=M+b*a,e[5]=o*d,e[9]=E-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*d,M=o*m,b=a*d,E=a*m;e[0]=l*d,e[4]=b*c-M,e[8]=f*c+E,e[1]=l*m,e[5]=E*c+f,e[9]=M*c-b,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,M=o*c,b=a*l,E=a*c;e[0]=l*d,e[4]=E-f*m,e[8]=b*m+M,e[1]=m,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=M*m+b,e[10]=f-E*m}else if(t.order==="XZY"){let f=o*l,M=o*c,b=a*l,E=a*c;e[0]=l*d,e[4]=-m,e[8]=c*d,e[1]=f*m+E,e[5]=o*d,e[9]=M*m-b,e[2]=b*m-M,e[6]=a*d,e[10]=E*m+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bd,t,Vd)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Ui.crossVectors(n,In),Ui.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ui.crossVectors(n,In)),Ui.normalize(),Po.crossVectors(In,Ui),s[0]=Ui.x,s[4]=Po.x,s[8]=In.x,s[1]=Ui.y,s[5]=Po.y,s[9]=In.y,s[2]=Ui.z,s[6]=Po.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],m=n[5],f=n[9],M=n[13],b=n[2],E=n[6],S=n[10],g=n[14],R=n[3],x=n[7],y=n[11],C=n[15],D=s[0],N=s[4],O=s[8],A=s[12],I=s[1],F=s[5],X=s[9],H=s[13],P=s[2],z=s[6],T=s[10],u=s[14],p=s[3],h=s[7],_=s[11],v=s[15];return r[0]=o*D+a*I+l*P+c*p,r[4]=o*N+a*F+l*z+c*h,r[8]=o*O+a*X+l*T+c*_,r[12]=o*A+a*H+l*u+c*v,r[1]=d*D+m*I+f*P+M*p,r[5]=d*N+m*F+f*z+M*h,r[9]=d*O+m*X+f*T+M*_,r[13]=d*A+m*H+f*u+M*v,r[2]=b*D+E*I+S*P+g*p,r[6]=b*N+E*F+S*z+g*h,r[10]=b*O+E*X+S*T+g*_,r[14]=b*A+E*H+S*u+g*v,r[3]=R*D+x*I+y*P+C*p,r[7]=R*N+x*F+y*z+C*h,r[11]=R*O+x*X+y*T+C*_,r[15]=R*A+x*H+y*u+C*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],d=t[2],m=t[6],f=t[10],M=t[14],b=t[3],E=t[7],S=t[11],g=t[15];return b*(+r*l*m-s*c*m-r*a*f+n*c*f+s*a*M-n*l*M)+E*(+e*l*M-e*c*f+r*o*f-s*o*M+s*c*d-r*l*d)+S*(+e*c*m-e*a*M-r*o*m+n*o*M+r*a*d-n*c*d)+g*(-s*a*d-e*l*m+e*a*f+s*o*m-n*o*f+n*l*d)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],m=t[9],f=t[10],M=t[11],b=t[12],E=t[13],S=t[14],g=t[15],R=m*S*c-E*f*c+E*l*M-a*S*M-m*l*g+a*f*g,x=b*f*c-d*S*c-b*l*M+o*S*M+d*l*g-o*f*g,y=d*E*c-b*m*c+b*a*M-o*E*M-d*a*g+o*m*g,C=b*m*l-d*E*l-b*a*f+o*E*f+d*a*S-o*m*S,D=e*R+n*x+s*y+r*C;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/D;return t[0]=R*N,t[1]=(E*f*r-m*S*r-E*s*M+n*S*M+m*s*g-n*f*g)*N,t[2]=(a*S*r-E*l*r+E*s*c-n*S*c-a*s*g+n*l*g)*N,t[3]=(m*l*r-a*f*r-m*s*c+n*f*c+a*s*M-n*l*M)*N,t[4]=x*N,t[5]=(d*S*r-b*f*r+b*s*M-e*S*M-d*s*g+e*f*g)*N,t[6]=(b*l*r-o*S*r-b*s*c+e*S*c+o*s*g-e*l*g)*N,t[7]=(o*f*r-d*l*r+d*s*c-e*f*c-o*s*M+e*l*M)*N,t[8]=y*N,t[9]=(b*m*r-d*E*r-b*n*M+e*E*M+d*n*g-e*m*g)*N,t[10]=(o*E*r-b*a*r+b*n*c-e*E*c-o*n*g+e*a*g)*N,t[11]=(d*a*r-o*m*r-d*n*c+e*m*c+o*n*M-e*a*M)*N,t[12]=C*N,t[13]=(d*E*s-b*m*s+b*n*f-e*E*f-d*n*S+e*m*S)*N,t[14]=(b*a*s-o*E*s-b*n*l+e*E*l+o*n*S-e*a*S)*N,t[15]=(o*m*s-d*a*s+d*n*l-e*m*l-o*n*f+e*a*f)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,d=o+o,m=a+a,f=r*c,M=r*d,b=r*m,E=o*d,S=o*m,g=a*m,R=l*c,x=l*d,y=l*m,C=n.x,D=n.y,N=n.z;return s[0]=(1-(E+g))*C,s[1]=(M+y)*C,s[2]=(b-x)*C,s[3]=0,s[4]=(M-y)*D,s[5]=(1-(f+g))*D,s[6]=(S+R)*D,s[7]=0,s[8]=(b+x)*N,s[9]=(S-R)*N,s[10]=(1-(f+E))*N,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Is.set(s[0],s[1],s[2]).length(),o=Is.set(s[4],s[5],s[6]).length(),a=Is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);let c=1/r,d=1/o,m=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=d,Zn.elements[5]*=d,Zn.elements[6]*=d,Zn.elements[8]*=m,Zn.elements[9]*=m,Zn.elements[10]*=m,e.setFromRotationMatrix(Zn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=jn,l=!1){let c=this.elements,d=2*r/(e-t),m=2*r/(n-s),f=(e+t)/(e-t),M=(n+s)/(n-s),b,E;if(l)b=r/(o-r),E=o*r/(o-r);else if(a===jn)b=-(o+r)/(o-r),E=-2*o*r/(o-r);else if(a===Pr)b=-o/(o-r),E=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=m,c[9]=M,c[13]=0,c[2]=0,c[6]=0,c[10]=b,c[14]=E,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=jn,l=!1){let c=this.elements,d=2/(e-t),m=2/(n-s),f=-(e+t)/(e-t),M=-(n+s)/(n-s),b,E;if(l)b=1/(o-r),E=o/(o-r);else if(a===jn)b=-2/(o-r),E=-(o+r)/(o-r);else if(a===Pr)b=-1/(o-r),E=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=m,c[9]=0,c[13]=M,c[2]=0,c[6]=0,c[10]=b,c[14]=E,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Is=new J,Zn=new de,Bd=new J(0,0,0),Vd=new J(1,1,1),Ui=new J,Po=new J,In=new J,Dh=new de,Lh=new Ze,sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],m=s[2],f=s[6],M=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,M),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,M),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,M),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,M));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gd=0,Uh=new J,Ps=new Ze,_i=new de,Do=new J,xr=new J,Hd=new J,Wd=new Ze,Nh=new J(1,0,0),Fh=new J(0,1,0),Oh=new J(0,0,1),zh={type:"added"},Xd={type:"removed"},Ds={type:"childadded",child:null},Zc={type:"childremoved",child:null},rn=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new J,e=new sn,n=new Ze,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new ie}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(Nh,t)}rotateY(t){return this.rotateOnAxis(Fh,t)}rotateZ(t){return this.rotateOnAxis(Oh,t)}translateOnAxis(t,e){return Uh.copy(t).applyQuaternion(this.quaternion),this.position.add(Uh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nh,t)}translateY(t){return this.translateOnAxis(Fh,t)}translateZ(t){return this.translateOnAxis(Oh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Do.copy(t):Do.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(xr,Do,this.up):_i.lookAt(Do,xr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(_i),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zh),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xd),Zc.child=t,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zh),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,Hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),m=o(t.shapes),f=o(t.skeletons),M=o(t.animations),b=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),M.length>0&&(n.animations=M),b.length>0&&(n.nodes=b)}return n.object=s,n;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};rn.DEFAULT_UP=new J(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new J,yi=new J,Jc=new J,vi=new J,Ls=new J,Us=new J,kh=new J,$c=new J,jc=new J,Kc=new J,Qc=new Be,tl=new Be,el=new Be,bi=class i{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Jn.subVectors(t,e),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Jn.subVectors(s,e),yi.subVectors(n,e),Jc.subVectors(t,e);let o=Jn.dot(Jn),a=Jn.dot(yi),l=Jn.dot(Jc),c=yi.dot(yi),d=yi.dot(Jc),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;let f=1/m,M=(c*l-a*d)*f,b=(o*d-a*l)*f;return r.set(1-M-b,b,M)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(o,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Qc.setScalar(0),tl.setScalar(0),el.setScalar(0),Qc.fromBufferAttribute(t,e),tl.fromBufferAttribute(t,n),el.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qc,r.x),o.addScaledVector(tl,r.y),o.addScaledVector(el,r.z),o}static isFrontFacing(t,e,n,s){return Jn.subVectors(n,e),yi.subVectors(t,e),Jn.cross(yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Jn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ls.subVectors(s,n),Us.subVectors(r,n),$c.subVectors(t,n);let l=Ls.dot($c),c=Us.dot($c);if(l<=0&&c<=0)return e.copy(n);jc.subVectors(t,s);let d=Ls.dot(jc),m=Us.dot(jc);if(d>=0&&m<=d)return e.copy(s);let f=l*m-d*c;if(f<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(Ls,o);Kc.subVectors(t,r);let M=Ls.dot(Kc),b=Us.dot(Kc);if(b>=0&&M<=b)return e.copy(r);let E=M*c-l*b;if(E<=0&&c>=0&&b<=0)return a=c/(c-b),e.copy(n).addScaledVector(Us,a);let S=d*b-M*m;if(S<=0&&m-d>=0&&M-b>=0)return kh.subVectors(r,s),a=(m-d)/(m-d+(M-b)),e.copy(s).addScaledVector(kh,a);let g=1/(S+E+f);return o=E*g,a=f*g,e.copy(n).addScaledVector(Ls,o).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function nl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Ol(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=nl(o,r,t+1/3),this.g=nl(o,r,t),this.b=nl(o,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=Dn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Dn){let n=Xf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Dn){return pe.workingToColorSpace(fn.copy(this),t),Math.round(le(fn.r*255,0,255))*65536+Math.round(le(fn.g*255,0,255))*256+Math.round(le(fn.b*255,0,255))}getHexString(t=Dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(fn.copy(this),e);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=d<=.5?m/(o+a):m/(2-o-a),o){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Dn){pe.workingToColorSpace(fn.copy(this),t);let e=fn.r,n=fn.g,s=fn.b;return t!==Dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(Lo);let n=Er(Ni.h,Lo.h,e),s=Er(Ni.s,Lo.s,e),r=Er(Ni.l,Lo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Kt;Kt.NAMES=Xf;var qd=0,wi=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=rs,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ko,this.blendDst=Qo,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ko&&(n.blendSrc=this.blendSrc),this.blendDst!==Qo&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},cs=class extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new J,Uo=new Tt,Yd=0,xn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ia,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Uo.fromBufferAttribute(this,e),Uo.applyMatrix3(t),this.setXY(e,Uo.x,Uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$n(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$n(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$n(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ia&&(t.usage=this.usage),t}};var Nr=class extends xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fr=class extends xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends xn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zd=0,Vn=new de,il=new rn,Ns=new J,Pn=new Gn,_r=new Gn,tn=new J,Te=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zl(t)?Fr:Nr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return il.lookAt(t),il.updateMatrix(),this.applyMatrix4(il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Pn.min,_r.min),Pn.expandByPoint(tn),tn.addVectors(Pn.max,_r.max),Pn.expandByPoint(tn)):(Pn.expandByPoint(_r.min),Pn.expandByPoint(_r.max))}Pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)tn.fromBufferAttribute(a,c),l&&(Ns.fromBufferAttribute(t,c),tn.add(Ns)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let O=0;O<n.count;O++)a[O]=new J,l[O]=new J;let c=new J,d=new J,m=new J,f=new Tt,M=new Tt,b=new Tt,E=new J,S=new J;function g(O,A,I){c.fromBufferAttribute(n,O),d.fromBufferAttribute(n,A),m.fromBufferAttribute(n,I),f.fromBufferAttribute(r,O),M.fromBufferAttribute(r,A),b.fromBufferAttribute(r,I),d.sub(c),m.sub(c),M.sub(f),b.sub(f);let F=1/(M.x*b.y-b.x*M.y);isFinite(F)&&(E.copy(d).multiplyScalar(b.y).addScaledVector(m,-M.y).multiplyScalar(F),S.copy(m).multiplyScalar(M.x).addScaledVector(d,-b.x).multiplyScalar(F),a[O].add(E),a[A].add(E),a[I].add(E),l[O].add(S),l[A].add(S),l[I].add(S))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let O=0,A=R.length;O<A;++O){let I=R[O],F=I.start,X=I.count;for(let H=F,P=F+X;H<P;H+=3)g(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let x=new J,y=new J,C=new J,D=new J;function N(O){C.fromBufferAttribute(s,O),D.copy(C);let A=a[O];x.copy(A),x.sub(C.multiplyScalar(C.dot(A))).normalize(),y.crossVectors(D,A);let F=y.dot(l[O])<0?-1:1;o.setXYZW(O,x.x,x.y,x.z,F)}for(let O=0,A=R.length;O<A;++O){let I=R[O],F=I.start,X=I.count;for(let H=F,P=F+X;H<P;H+=3)N(t.getX(H+0)),N(t.getX(H+1)),N(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,M=n.count;f<M;f++)n.setXYZ(f,0,0,0);let s=new J,r=new J,o=new J,a=new J,l=new J,c=new J,d=new J,m=new J;if(t)for(let f=0,M=t.count;f<M;f+=3){let b=t.getX(f+0),E=t.getX(f+1),S=t.getX(f+2);s.fromBufferAttribute(e,b),r.fromBufferAttribute(e,E),o.fromBufferAttribute(e,S),d.subVectors(o,r),m.subVectors(s,r),d.cross(m),a.fromBufferAttribute(n,b),l.fromBufferAttribute(n,E),c.fromBufferAttribute(n,S),a.add(d),l.add(d),c.add(d),n.setXYZ(b,a.x,a.y,a.z),n.setXYZ(E,l.x,l.y,l.z),n.setXYZ(S,c.x,c.y,c.z)}else for(let f=0,M=e.count;f<M;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),d.subVectors(o,r),m.subVectors(s,r),d.cross(m),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){let c=a.array,d=a.itemSize,m=a.normalized,f=new c.constructor(l.length*d),M=0,b=0;for(let E=0,S=l.length;E<S;E++){a.isInterleavedBufferAttribute?M=l[E]*a.data.stride+a.offset:M=l[E]*d;for(let g=0;g<d;g++)f[b++]=c[M++]}return new xn(f,d,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let d=0,m=c.length;d<m;d++){let f=c[d],M=t(f,n);l.push(M)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let m=0,f=c.length;m<f;m++){let M=c[m];d.push(M.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],m=r[c];for(let f=0,M=m.length;f<M;f++)d.push(m[f].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,d=o.length;c<d;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bh=new de,es=new aa,No=new ki,Vh=new J,Fo=new J,Oo=new J,zo=new J,sl=new J,ko=new J,Gh=new J,Bo=new J,Re=class extends rn{constructor(t=new Te,e=new cs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=a[l],m=r[l];d!==0&&(sl.fromBufferAttribute(m,t),o?ko.addScaledVector(sl,d):ko.addScaledVector(sl.sub(e),d))}e.add(ko)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(No.containsPoint(es.origin)===!1&&(es.intersectSphere(No,Vh)===null||es.origin.distanceToSquared(Vh)>(t.far-t.near)**2))&&(Bh.copy(r).invert(),es.copy(t.ray).applyMatrix4(Bh),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,m=r.attributes.normal,f=r.groups,M=r.drawRange;if(a!==null)if(Array.isArray(o))for(let b=0,E=f.length;b<E;b++){let S=f[b],g=o[S.materialIndex],R=Math.max(S.start,M.start),x=Math.min(a.count,Math.min(S.start+S.count,M.start+M.count));for(let y=R,C=x;y<C;y+=3){let D=a.getX(y),N=a.getX(y+1),O=a.getX(y+2);s=Vo(this,g,t,n,c,d,m,D,N,O),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=S.materialIndex,e.push(s))}}else{let b=Math.max(0,M.start),E=Math.min(a.count,M.start+M.count);for(let S=b,g=E;S<g;S+=3){let R=a.getX(S),x=a.getX(S+1),y=a.getX(S+2);s=Vo(this,o,t,n,c,d,m,R,x,y),s&&(s.faceIndex=Math.floor(S/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let b=0,E=f.length;b<E;b++){let S=f[b],g=o[S.materialIndex],R=Math.max(S.start,M.start),x=Math.min(l.count,Math.min(S.start+S.count,M.start+M.count));for(let y=R,C=x;y<C;y+=3){let D=y,N=y+1,O=y+2;s=Vo(this,g,t,n,c,d,m,D,N,O),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=S.materialIndex,e.push(s))}}else{let b=Math.max(0,M.start),E=Math.min(l.count,M.start+M.count);for(let S=b,g=E;S<g;S+=3){let R=S,x=S+1,y=S+2;s=Vo(this,o,t,n,c,d,m,R,x,y),s&&(s.faceIndex=Math.floor(S/3),e.push(s))}}}};function Jd(i,t,e,n,s,r,o,a){let l;if(t.side===yn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Si,a),l===null)return null;Bo.copy(a),Bo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Bo);return c<e.near||c>e.far?null:{distance:c,point:Bo.clone(),object:i}}function Vo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Fo),i.getVertexPosition(l,Oo),i.getVertexPosition(c,zo);let d=Jd(i,t,e,n,Fo,Oo,zo,Gh);if(d){let m=new J;bi.getBarycoord(Gh,Fo,Oo,zo,m),s&&(d.uv=bi.getInterpolatedAttribute(s,a,l,c,m,new Tt)),r&&(d.uv1=bi.getInterpolatedAttribute(r,a,l,c,m,new Tt)),o&&(d.normal=bi.getInterpolatedAttribute(o,a,l,c,m,new J),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new J,materialIndex:0};bi.getNormal(Fo,Oo,zo,f.normal),d.face=f,d.barycoord=m}return d}var Hn=class i extends Te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],d=[],m=[],f=0,M=0;b("z","y","x",-1,-1,n,e,t,o,r,0),b("z","y","x",1,-1,n,e,-t,o,r,1),b("x","z","y",1,1,t,n,e,s,o,2),b("x","z","y",1,-1,t,n,-e,s,o,3),b("x","y","z",1,-1,t,e,n,s,r,4),b("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(m,2));function b(E,S,g,R,x,y,C,D,N,O,A){let I=y/N,F=C/O,X=y/2,H=C/2,P=D/2,z=N+1,T=O+1,u=0,p=0,h=new J;for(let _=0;_<T;_++){let v=_*F-H;for(let w=0;w<z;w++){let U=w*I-X;h[E]=U*R,h[S]=v*x,h[g]=P,c.push(h.x,h.y,h.z),h[E]=0,h[S]=0,h[g]=D>0?1:-1,d.push(h.x,h.y,h.z),m.push(w/N),m.push(1-_/O),u+=1}}for(let _=0;_<O;_++)for(let v=0;v<N;v++){let w=f+v+z*_,U=f+v+z*(_+1),B=f+(v+1)+z*(_+1),Z=f+(v+1)+z*_;l.push(w,U,Z),l.push(U,B,Z),p+=6}a.addGroup(M,p,A),M+=p,f+=u}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=xs(i[e]);for(let s in n)t[s]=n[s]}return t}function $d(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var qf={clone:xs,merge:dn},jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jd,this.fragmentShader=Kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=$d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Or=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fi=new J,Hh=new Tt,Wh=new Tt,Mn=class extends Or{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,Hh,Wh),e.subVectors(Wh,Hh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fs=-90,Os=1,ca=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Fs,Os,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Fs,Os,t,e);r.layers=this.layers,this.add(r);let o=new Mn(Fs,Os,t,e);o.layers=this.layers,this.add(o);let a=new Mn(Fs,Os,t,e);a.layers=this.layers,this.add(a);let l=new Mn(Fs,Os,t,e);l.layers=this.layers,this.add(l);let c=new Mn(Fs,Os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,d]=this.children,m=t.getRenderTarget(),f=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;let E=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=E,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(m,f,M),t.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},zr=class extends _n{constructor(t=[],e=ms,n,s,r,o,a,l,c,d){super(t,e,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},la=class extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hn(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Ai});r.uniforms.tEquirect.value=e;let o=new Re(s,r),a=e.minFilter;return e.minFilter===Xi&&(e.minFilter=Ln),new ca(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ye=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qd={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let E of t.hand.values()){let S=e.getJointPose(E,n),g=this._getHandJoint(c,E);S!==null&&(g.matrix.fromArray(S.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=S.radius),g.visible=S!==null}let d=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],f=d.position.distanceTo(m.position),M=.02,b=.005;c.inputState.pinching&&f>M+b?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=M-b&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var kr=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ha=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ia,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new J,Br=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=$n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=$n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=$n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=$n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=$n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new xn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Bi=class extends wi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zs,yr=new J,ks=new J,Bs=new J,Vs=new Tt,vr=new Tt,Yf=new de,Go=new J,br=new J,Ho=new J,Xh=new Tt,rl=new Tt,qh=new Tt,ls=class extends rn{constructor(t=new Bi){if(super(),this.isSprite=!0,this.type="Sprite",zs===void 0){zs=new Te;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ha(e,5);zs.setIndex([0,1,2,0,2,3]),zs.setAttribute("position",new Br(n,3,0,!1)),zs.setAttribute("uv",new Br(n,2,3,!1))}this.geometry=zs,this.material=t,this.center=new Tt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),Yf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-Bs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Wo(Go.set(-.5,-.5,0),Bs,o,ks,s,r),Wo(br.set(.5,-.5,0),Bs,o,ks,s,r),Wo(Ho.set(.5,.5,0),Bs,o,ks,s,r),Xh.set(0,0),rl.set(1,0),qh.set(1,1);let a=t.ray.intersectTriangle(Go,br,Ho,!1,yr);if(a===null&&(Wo(br.set(-.5,.5,0),Bs,o,ks,s,r),rl.set(0,1),a=t.ray.intersectTriangle(Go,Ho,br,!1,yr),a===null))return;let l=t.ray.origin.distanceTo(yr);l<t.near||l>t.far||e.push({distance:l,point:yr.clone(),uv:bi.getInterpolation(yr,Go,br,Ho,Xh,rl,qh,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Wo(i,t,e,n,s,r){Vs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(vr.x=r*Vs.x-s*Vs.y,vr.y=s*Vs.x+r*Vs.y):vr.copy(Vs),i.copy(t),i.x+=vr.x,i.y+=vr.y,i.applyMatrix4(Yf)}var Js=class extends _n{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Sn,d=Sn,m,f){super(null,o,a,l,c,d,s,r,m,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vr=class extends xn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gs=new de,Yh=new de,Xo=[],Zh=new Gn,t0=new de,Mr=new Re,Sr=new ki,Gr=class extends Re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,t0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Zh.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union(Zh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Sr.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),t.ray.intersectsSphere(Sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),Yh.multiplyMatrices(n,Gs),Mr.matrixWorld=Yh,Mr.raycast(t,Xo);for(let o=0,a=Xo.length;o<a;o++){let l=Xo[o];l.instanceId=r,l.object=this,e.push(l)}Xo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Js(new Float32Array(s*this.count),s,this.count,Ga,ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ol=new J,e0=new J,n0=new ie,si=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ol.subVectors(n,e).cross(e0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ol),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||n0.getNormalMatrix(t),s=this.coplanarPoint(ol).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new ki,i0=new Tt(.5,.5),qo=new J,$s=class{constructor(t=new si,e=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],m=r[5],f=r[6],M=r[7],b=r[8],E=r[9],S=r[10],g=r[11],R=r[12],x=r[13],y=r[14],C=r[15];if(s[0].setComponents(c-o,M-d,g-b,C-R).normalize(),s[1].setComponents(c+o,M+d,g+b,C+R).normalize(),s[2].setComponents(c+a,M+m,g+E,C+x).normalize(),s[3].setComponents(c-a,M-m,g-E,C-x).normalize(),n)s[4].setComponents(l,f,S,y).normalize(),s[5].setComponents(c-l,M-f,g-S,C-y).normalize();else if(s[4].setComponents(c-l,M-f,g-S,C-y).normalize(),e===jn)s[5].setComponents(c+l,M+f,g+S,C+y).normalize();else if(e===Pr)s[5].setComponents(l,f,S,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=i0.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(qo.x=s.normal.x>0?t.max.x:t.min.x,qo.y=s.normal.y>0?t.max.y:t.min.y,qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hr=class extends _n{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wr=class extends _n{constructor(t,e,n=qi,s,r,o,a=Sn,l=Sn,c,d=Ws,m=1){if(d!==Ws&&d!==ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:m};super(f,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xr=class extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ai=class i extends Te{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],m=[],f=[],M=[],b=0,E=[],S=n/2,g=0;R(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(d),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(M,2));function R(){let y=new J,C=new J,D=0,N=(e-t)/n;for(let O=0;O<=r;O++){let A=[],I=O/r,F=I*(e-t)+t;for(let X=0;X<=s;X++){let H=X/s,P=H*l+a,z=Math.sin(P),T=Math.cos(P);C.x=F*z,C.y=-I*n+S,C.z=F*T,m.push(C.x,C.y,C.z),y.set(z,N,T).normalize(),f.push(y.x,y.y,y.z),M.push(H,1-I),A.push(b++)}E.push(A)}for(let O=0;O<s;O++)for(let A=0;A<r;A++){let I=E[A][O],F=E[A+1][O],X=E[A+1][O+1],H=E[A][O+1];(t>0||A!==0)&&(d.push(I,F,H),D+=3),(e>0||A!==r-1)&&(d.push(F,X,H),D+=3)}c.addGroup(g,D,0),g+=D}function x(y){let C=b,D=new Tt,N=new J,O=0,A=y===!0?t:e,I=y===!0?1:-1;for(let X=1;X<=s;X++)m.push(0,S*I,0),f.push(0,I,0),M.push(.5,.5),b++;let F=b;for(let X=0;X<=s;X++){let P=X/s*l+a,z=Math.cos(P),T=Math.sin(P);N.x=A*T,N.y=S*I,N.z=A*z,m.push(N.x,N.y,N.z),f.push(0,I,0),D.x=z*.5+.5,D.y=T*.5*I+.5,M.push(D.x,D.y),b++}for(let X=0;X<s;X++){let H=C+X,P=F+X;y===!0?d.push(P,P+1,H):d.push(P+1,P,H),O+=3}c.addGroup(g,O,y===!0?1:2),g+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var fa=class i extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),d(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(R){let x=new J,y=new J,C=new J;for(let D=0;D<e.length;D+=3)M(e[D+0],x),M(e[D+1],y),M(e[D+2],C),l(x,y,C,R)}function l(R,x,y,C){let D=C+1,N=[];for(let O=0;O<=D;O++){N[O]=[];let A=R.clone().lerp(y,O/D),I=x.clone().lerp(y,O/D),F=D-O;for(let X=0;X<=F;X++)X===0&&O===D?N[O][X]=A:N[O][X]=A.clone().lerp(I,X/F)}for(let O=0;O<D;O++)for(let A=0;A<2*(D-O)-1;A++){let I=Math.floor(A/2);A%2===0?(f(N[O][I+1]),f(N[O+1][I]),f(N[O][I])):(f(N[O][I+1]),f(N[O+1][I+1]),f(N[O+1][I]))}}function c(R){let x=new J;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(R),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function d(){let R=new J;for(let x=0;x<r.length;x+=3){R.x=r[x+0],R.y=r[x+1],R.z=r[x+2];let y=S(R)/2/Math.PI+.5,C=g(R)/Math.PI+.5;o.push(y,1-C)}b(),m()}function m(){for(let R=0;R<o.length;R+=6){let x=o[R+0],y=o[R+2],C=o[R+4],D=Math.max(x,y,C),N=Math.min(x,y,C);D>.9&&N<.1&&(x<.2&&(o[R+0]+=1),y<.2&&(o[R+2]+=1),C<.2&&(o[R+4]+=1))}}function f(R){r.push(R.x,R.y,R.z)}function M(R,x){let y=R*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function b(){let R=new J,x=new J,y=new J,C=new J,D=new Tt,N=new Tt,O=new Tt;for(let A=0,I=0;A<r.length;A+=9,I+=6){R.set(r[A+0],r[A+1],r[A+2]),x.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),D.set(o[I+0],o[I+1]),N.set(o[I+2],o[I+3]),O.set(o[I+4],o[I+5]),C.copy(R).add(x).add(y).divideScalar(3);let F=S(C);E(D,I+0,R,F),E(N,I+2,x,F),E(O,I+4,y,F)}}function E(R,x,y,C){C<0&&R.x===1&&(o[x]=R.x-1),y.x===0&&y.z===0&&(o[x]=C/2/Math.PI+.5)}function S(R){return Math.atan2(R.z,-R.x)}function g(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let d=n[s],f=n[s+1]-d,M=(o-d)/f;return(s+M)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Tt:new J);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new J,s=[],r=[],o=[],a=new J,l=new de;for(let M=0;M<=t;M++){let b=M/t;s[M]=this.getTangentAt(b,new J)}r[0]=new J,o[0]=new J;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),m=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let M=1;M<=t;M++){if(r[M]=r[M-1].clone(),o[M]=o[M-1].clone(),a.crossVectors(s[M-1],s[M]),a.length()>Number.EPSILON){a.normalize();let b=Math.acos(le(s[M-1].dot(s[M]),-1,1));r[M].applyMatrix4(l.makeRotationAxis(a,b))}o[M].crossVectors(s[M],r[M])}if(e===!0){let M=Math.acos(le(r[0].dot(r[t]),-1,1));M/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(M=-M);for(let b=1;b<=t;b++)r[b].applyMatrix4(l.makeRotationAxis(s[b],M*b)),o[b].crossVectors(s[b],r[b])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},js=class extends Un{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),m=Math.sin(this.aRotation),f=l-this.aX,M=c-this.aY;l=f*d-M*m+this.aX,c=f*m+M*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ua=class extends js{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Bl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,m){let f=(o-r)/c-(a-r)/(c+d)+(a-o)/d,M=(a-o)/d-(l-o)/(d+m)+(l-a)/m;f*=d,M*=d,s(o,a,f,M)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Yo=new J,al=new Bl,cl=new Bl,ll=new Bl,Nn=class extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new J){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%r]:(Yo.subVectors(s[0],s[1]).add(s[0]),c=Yo);let m=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(Yo.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Yo),this.curveType==="centripetal"||this.curveType==="chordal"){let M=this.curveType==="chordal"?.5:.25,b=Math.pow(c.distanceToSquared(m),M),E=Math.pow(m.distanceToSquared(f),M),S=Math.pow(f.distanceToSquared(d),M);E<1e-4&&(E=1),b<1e-4&&(b=E),S<1e-4&&(S=E),al.initNonuniformCatmullRom(c.x,m.x,f.x,d.x,b,E,S),cl.initNonuniformCatmullRom(c.y,m.y,f.y,d.y,b,E,S),ll.initNonuniformCatmullRom(c.z,m.z,f.z,d.z,b,E,S)}else this.curveType==="catmullrom"&&(al.initCatmullRom(c.x,m.x,f.x,d.x,this.tension),cl.initCatmullRom(c.y,m.y,f.y,d.y,this.tension),ll.initCatmullRom(c.z,m.z,f.z,d.z,this.tension));return n.set(al.calc(l),cl.calc(l),ll.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new J().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Jh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function s0(i,t){let e=1-i;return e*e*t}function r0(i,t){return 2*(1-i)*i*t}function o0(i,t){return i*i*t}function Ar(i,t,e,n){return s0(i,t)+r0(i,e)+o0(i,n)}function a0(i,t){let e=1-i;return e*e*e*t}function c0(i,t){let e=1-i;return 3*e*e*i*t}function l0(i,t){return 3*(1-i)*i*i*t}function h0(i,t){return i*i*i*t}function Cr(i,t,e,n,s){return a0(i,t)+c0(i,e)+l0(i,n)+h0(i,s)}var qr=class extends Un{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(t,s.x,r.x,o.x,a.x),Cr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},da=class extends Un{constructor(t=new J,e=new J,n=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(t,s.x,r.x,o.x,a.x),Cr(t,s.y,r.y,o.y,a.y),Cr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yr=class extends Un{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends Un{constructor(t=new J,e=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new J){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends Un{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(t,s.x,r.x,o.x),Ar(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends Un{constructor(t=new J,e=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(t,s.x,r.x,o.x),Ar(t,s.y,r.y,o.y),Ar(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],d=s[o>s.length-2?s.length-1:o+1],m=s[o>s.length-3?s.length-1:o+2];return n.set(Jh(a,l.x,c.x,d.x,m.x),Jh(a,l.y,c.y,d.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},ma=Object.freeze({__proto__:null,ArcCurve:ua,CatmullRomCurve3:Nn,CubicBezierCurve:qr,CubicBezierCurve3:da,EllipseCurve:js,LineCurve:Yr,LineCurve3:pa,QuadraticBezierCurve:Zr,QuadraticBezierCurve3:Jr,SplineCurve:$r}),ga=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ma[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ma[s.type]().fromJSON(s))}return this}},jr=class extends ga{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Yr(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Zr(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new qr(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s),new Tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new $r(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new js(t,e,n,s,r,o,a,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Vi=class extends jr{constructor(t){super(t),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new jr().fromJSON(s))}return this}};function f0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Zf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=g0(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let d=-1/0,m=-1/0;for(let f=e;f<s;f+=e){let M=i[f],b=i[f+1];M<a&&(a=M),b<l&&(l=b),M>d&&(d=M),b>m&&(m=b)}c=Math.max(d-a,m-l),c=c!==0?32767/c:0}return Kr(r,o,e,a,l,c,0),o}function Zf(i,t,e,n,s){let r;if(s===A0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=$h(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=$h(o/n|0,i[o],i[o+1],r);return r&&Ks(r,r.next)&&(to(r),r=r.next),r}function hs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ks(e,e.next)||ke(e.prev,e,e.next)===0)){if(to(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Kr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&b0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?d0(i,n,s,r):u0(i)){t.push(l.i,i.i,c.i),to(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=p0(hs(i),t),Kr(i,t,e,n,s,r,2)):o===2&&m0(i,t,e,n,s,r):Kr(hs(i),t,e,n,s,r,1);break}}}function u0(i){let t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,d=Math.min(s,r,o),m=Math.min(a,l,c),f=Math.max(s,r,o),M=Math.max(a,l,c),b=n.next;for(;b!==t;){if(b.x>=d&&b.x<=f&&b.y>=m&&b.y<=M&&Tr(s,a,r,l,o,c,b.x,b.y)&&ke(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function d0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,d=s.y,m=r.y,f=o.y,M=Math.min(a,l,c),b=Math.min(d,m,f),E=Math.max(a,l,c),S=Math.max(d,m,f),g=ml(M,b,t,e,n),R=ml(E,S,t,e,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=g&&y&&y.z<=R;){if(x.x>=M&&x.x<=E&&x.y>=b&&x.y<=S&&x!==s&&x!==o&&Tr(a,d,l,m,c,f,x.x,x.y)&&ke(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=M&&y.x<=E&&y.y>=b&&y.y<=S&&y!==s&&y!==o&&Tr(a,d,l,m,c,f,y.x,y.y)&&ke(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=g;){if(x.x>=M&&x.x<=E&&x.y>=b&&x.y<=S&&x!==s&&x!==o&&Tr(a,d,l,m,c,f,x.x,x.y)&&ke(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=R;){if(y.x>=M&&y.x<=E&&y.y>=b&&y.y<=S&&y!==s&&y!==o&&Tr(a,d,l,m,c,f,y.x,y.y)&&ke(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function p0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ks(n,s)&&$f(n,e,e.next,s)&&Qr(n,s)&&Qr(s,n)&&(t.push(n.i,e.i,s.i),to(e),to(e.next),e=i=s),e=e.next}while(e!==i);return hs(e)}function m0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&T0(o,a)){let l=jf(o,a);o=hs(o,o.next),l=hs(l,l.next),Kr(o,t,e,n,s,r,0),Kr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function g0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Zf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(S0(c))}s.sort(x0);for(let r=0;r<s.length;r++)e=_0(s[r],e);return e}function x0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function _0(i,t){let e=y0(i,t);if(!e)return t;let n=jf(e,i);return hs(n,n.next),hs(e,e.next)}function y0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ks(i,e))return e;do{if(Ks(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,o=e.x<e.next.x?e:e.next,m===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,d=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Jf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);Qr(e,i)&&(m<d||m===d&&(e.x>o.x||e.x===o.x&&v0(o,e)))&&(o=e,d=m)}e=e.next}while(e!==a);return o}function v0(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function b0(i,t,e,n){let s=i;do s.z===0&&(s.z=ml(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,M0(s)}function M0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ml(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function S0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Jf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Tr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Jf(i,t,e,n,s,r,o,a)}function T0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!w0(i,t)&&(Qr(i,t)&&Qr(t,i)&&E0(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||Ks(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ks(i,t){return i.x===t.x&&i.y===t.y}function $f(i,t,e,n){let s=Jo(ke(i,t,e)),r=Jo(ke(i,t,n)),o=Jo(ke(e,n,i)),a=Jo(ke(e,n,t));return!!(s!==r&&o!==a||s===0&&Zo(i,e,t)||r===0&&Zo(i,n,t)||o===0&&Zo(e,i,n)||a===0&&Zo(e,t,n))}function Zo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Jo(i){return i>0?1:i<0?-1:0}function w0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&$f(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qr(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function E0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function jf(i,t){let e=gl(i.i,i.x,i.y),n=gl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function $h(i,t,e,n){let s=gl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function to(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function A0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var xl=class{static triangulate(t,e,n=2){return f0(t,e,n)}},ss=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];jh(t),Kh(n,t);let o=t.length;e.forEach(jh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Kh(n,e[l]);let a=xl.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function jh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Kh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var fs=class i extends Te{constructor(t=new Vi([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,M=e.bevelThickness!==void 0?e.bevelThickness:.2,b=e.bevelSize!==void 0?e.bevelSize:M-.1,E=e.bevelOffset!==void 0?e.bevelOffset:0,S=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,R=e.UVGenerator!==void 0?e.UVGenerator:C0,x,y=!1,C,D,N,O;g&&(x=g.getSpacedPoints(d),y=!0,f=!1,C=g.computeFrenetFrames(d,!1),D=new J,N=new J,O=new J),f||(S=0,M=0,b=0,E=0);let A=a.extractPoints(c),I=A.shape,F=A.holes;if(!ss.isClockWise(I)){I=I.reverse();for(let dt=0,ft=F.length;dt<ft;dt++){let lt=F[dt];ss.isClockWise(lt)&&(F[dt]=lt.reverse())}}function H(dt){let lt=10000000000000001e-36,at=dt[0];for(let wt=1;wt<=dt.length;wt++){let _t=wt%dt.length,ct=dt[_t],Et=ct.x-at.x,Ct=ct.y-at.y,V=Et*Et+Ct*Ct,L=Math.max(Math.abs(ct.x),Math.abs(ct.y),Math.abs(at.x),Math.abs(at.y)),K=lt*L*L;if(V<=K){dt.splice(_t,1),wt--;continue}at=ct}}H(I),F.forEach(H);let P=F.length,z=I;for(let dt=0;dt<P;dt++){let ft=F[dt];I=I.concat(ft)}function T(dt,ft,lt){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(ft,lt)}let u=I.length;function p(dt,ft,lt){let at,wt,_t,ct=dt.x-ft.x,Et=dt.y-ft.y,Ct=lt.x-dt.x,V=lt.y-dt.y,L=ct*ct+Et*Et,K=ct*V-Et*Ct;if(Math.abs(K)>Number.EPSILON){let et=Math.sqrt(L),pt=Math.sqrt(Ct*Ct+V*V),rt=ft.x-Et/et,Ut=ft.y+ct/et,bt=lt.x-V/pt,kt=lt.y+Ct/pt,Bt=((bt-rt)*V-(kt-Ut)*Ct)/(ct*V-Et*Ct);at=rt+ct*Bt-dt.x,wt=Ut+Et*Bt-dt.y;let yt=at*at+wt*wt;if(yt<=2)return new Tt(at,wt);_t=Math.sqrt(yt/2)}else{let et=!1;ct>Number.EPSILON?Ct>Number.EPSILON&&(et=!0):ct<-Number.EPSILON?Ct<-Number.EPSILON&&(et=!0):Math.sign(Et)===Math.sign(V)&&(et=!0),et?(at=-Et,wt=ct,_t=Math.sqrt(L)):(at=ct,wt=Et,_t=Math.sqrt(L/2))}return new Tt(at/_t,wt/_t)}let h=[];for(let dt=0,ft=z.length,lt=ft-1,at=dt+1;dt<ft;dt++,lt++,at++)lt===ft&&(lt=0),at===ft&&(at=0),h[dt]=p(z[dt],z[lt],z[at]);let _=[],v,w=h.concat();for(let dt=0,ft=P;dt<ft;dt++){let lt=F[dt];v=[];for(let at=0,wt=lt.length,_t=wt-1,ct=at+1;at<wt;at++,_t++,ct++)_t===wt&&(_t=0),ct===wt&&(ct=0),v[at]=p(lt[at],lt[_t],lt[ct]);_.push(v),w=w.concat(v)}let U;if(S===0)U=ss.triangulateShape(z,F);else{let dt=[],ft=[];for(let lt=0;lt<S;lt++){let at=lt/S,wt=M*Math.cos(at*Math.PI/2),_t=b*Math.sin(at*Math.PI/2)+E;for(let ct=0,Et=z.length;ct<Et;ct++){let Ct=T(z[ct],h[ct],_t);ot(Ct.x,Ct.y,-wt),at===0&&dt.push(Ct)}for(let ct=0,Et=P;ct<Et;ct++){let Ct=F[ct];v=_[ct];let V=[];for(let L=0,K=Ct.length;L<K;L++){let et=T(Ct[L],v[L],_t);ot(et.x,et.y,-wt),at===0&&V.push(et)}at===0&&ft.push(V)}}U=ss.triangulateShape(dt,ft)}let B=U.length,Z=b+E;for(let dt=0;dt<u;dt++){let ft=f?T(I[dt],w[dt],Z):I[dt];y?(N.copy(C.normals[0]).multiplyScalar(ft.x),D.copy(C.binormals[0]).multiplyScalar(ft.y),O.copy(x[0]).add(N).add(D),ot(O.x,O.y,O.z)):ot(ft.x,ft.y,0)}for(let dt=1;dt<=d;dt++)for(let ft=0;ft<u;ft++){let lt=f?T(I[ft],w[ft],Z):I[ft];y?(N.copy(C.normals[dt]).multiplyScalar(lt.x),D.copy(C.binormals[dt]).multiplyScalar(lt.y),O.copy(x[dt]).add(N).add(D),ot(O.x,O.y,O.z)):ot(lt.x,lt.y,m/d*dt)}for(let dt=S-1;dt>=0;dt--){let ft=dt/S,lt=M*Math.cos(ft*Math.PI/2),at=b*Math.sin(ft*Math.PI/2)+E;for(let wt=0,_t=z.length;wt<_t;wt++){let ct=T(z[wt],h[wt],at);ot(ct.x,ct.y,m+lt)}for(let wt=0,_t=F.length;wt<_t;wt++){let ct=F[wt];v=_[wt];for(let Et=0,Ct=ct.length;Et<Ct;Et++){let V=T(ct[Et],v[Et],at);y?ot(V.x,V.y+x[d-1].y,x[d-1].x+lt):ot(V.x,V.y,m+lt)}}}G(),$();function G(){let dt=s.length/3;if(f){let ft=0,lt=u*ft;for(let at=0;at<B;at++){let wt=U[at];xt(wt[2]+lt,wt[1]+lt,wt[0]+lt)}ft=d+S*2,lt=u*ft;for(let at=0;at<B;at++){let wt=U[at];xt(wt[0]+lt,wt[1]+lt,wt[2]+lt)}}else{for(let ft=0;ft<B;ft++){let lt=U[ft];xt(lt[2],lt[1],lt[0])}for(let ft=0;ft<B;ft++){let lt=U[ft];xt(lt[0]+u*d,lt[1]+u*d,lt[2]+u*d)}}n.addGroup(dt,s.length/3-dt,0)}function $(){let dt=s.length/3,ft=0;nt(z,ft),ft+=z.length;for(let lt=0,at=F.length;lt<at;lt++){let wt=F[lt];nt(wt,ft),ft+=wt.length}n.addGroup(dt,s.length/3-dt,1)}function nt(dt,ft){let lt=dt.length;for(;--lt>=0;){let at=lt,wt=lt-1;wt<0&&(wt=dt.length-1);for(let _t=0,ct=d+S*2;_t<ct;_t++){let Et=u*_t,Ct=u*(_t+1),V=ft+at+Et,L=ft+wt+Et,K=ft+wt+Ct,et=ft+at+Ct;Nt(V,L,K,et)}}}function ot(dt,ft,lt){l.push(dt),l.push(ft),l.push(lt)}function xt(dt,ft,lt){Xt(dt),Xt(ft),Xt(lt);let at=s.length/3,wt=R.generateTopUV(n,s,at-3,at-2,at-1);q(wt[0]),q(wt[1]),q(wt[2])}function Nt(dt,ft,lt,at){Xt(dt),Xt(ft),Xt(at),Xt(ft),Xt(lt),Xt(at);let wt=s.length/3,_t=R.generateSideWallUV(n,s,wt-6,wt-3,wt-2,wt-1);q(_t[0]),q(_t[1]),q(_t[3]),q(_t[1]),q(_t[2]),q(_t[3])}function Xt(dt){s.push(l[dt*3+0]),s.push(l[dt*3+1]),s.push(l[dt*3+2])}function q(dt){r.push(dt.x),r.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return R0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ma[s.type]().fromJSON(s)),new i(n,t.options)}},C0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],d=t[s*3+1];return[new Tt(r,o),new Tt(a,l),new Tt(c,d)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],d=t[n*3+1],m=t[n*3+2],f=t[s*3],M=t[s*3+1],b=t[s*3+2],E=t[r*3],S=t[r*3+1],g=t[r*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new Tt(o,1-l),new Tt(c,1-m),new Tt(f,1-b),new Tt(E,1-g)]:[new Tt(a,1-l),new Tt(d,1-m),new Tt(M,1-b),new Tt(S,1-g)]}};function R0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Gi=class i extends fa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var eo=class i extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,m=t/a,f=e/l,M=[],b=[],E=[],S=[];for(let g=0;g<d;g++){let R=g*f-o;for(let x=0;x<c;x++){let y=x*m-r;b.push(y,-R,0),E.push(0,0,1),S.push(x/a),S.push(1-g/l)}}for(let g=0;g<l;g++)for(let R=0;R<a;R++){let x=R+c*g,y=R+c*(g+1),C=R+1+c*(g+1),D=R+1+c*g;M.push(x,y,D),M.push(y,C,D)}this.setIndex(M),this.setAttribute("position",new ee(b,3)),this.setAttribute("normal",new ee(E,3)),this.setAttribute("uv",new ee(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var en=class i extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,d=[],m=new J,f=new J,M=[],b=[],E=[],S=[];for(let g=0;g<=n;g++){let R=[],x=g/n,y=0;g===0&&o===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let D=C/e;m.x=-t*Math.cos(s+D*r)*Math.sin(o+x*a),m.y=t*Math.cos(o+x*a),m.z=t*Math.sin(s+D*r)*Math.sin(o+x*a),b.push(m.x,m.y,m.z),f.copy(m).normalize(),E.push(f.x,f.y,f.z),S.push(D+y,1-x),R.push(c++)}d.push(R)}for(let g=0;g<n;g++)for(let R=0;R<e;R++){let x=d[g][R+1],y=d[g][R],C=d[g+1][R],D=d[g+1][R+1];(g!==0||o>0)&&M.push(x,y,D),(g!==n-1||l<Math.PI)&&M.push(y,C,D)}this.setIndex(M),this.setAttribute("position",new ee(b,3)),this.setAttribute("normal",new ee(E,3)),this.setAttribute("uv",new ee(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Kn=class i extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],d=new J,m=new J,f=new J;for(let M=0;M<=n;M++)for(let b=0;b<=s;b++){let E=b/s*r,S=M/n*Math.PI*2;m.x=(t+e*Math.cos(S))*Math.cos(E),m.y=(t+e*Math.cos(S))*Math.sin(E),m.z=e*Math.sin(S),a.push(m.x,m.y,m.z),d.x=t*Math.cos(E),d.y=t*Math.sin(E),f.subVectors(m,d).normalize(),l.push(f.x,f.y,f.z),c.push(b/s),c.push(M/n)}for(let M=1;M<=n;M++)for(let b=1;b<=s;b++){let E=(s+1)*M+b-1,S=(s+1)*(M-1)+b-1,g=(s+1)*(M-1)+b,R=(s+1)*M+b;o.push(E,S,R),o.push(S,g,R)}this.setIndex(o),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ei=class i extends Te{constructor(t=new Jr(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new J,l=new J,c=new Tt,d=new J,m=[],f=[],M=[],b=[];E(),this.setIndex(b),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(M,2));function E(){for(let x=0;x<e;x++)S(x);S(r===!1?e:0),R(),g()}function S(x){d=t.getPointAt(x/e,d);let y=o.normals[x],C=o.binormals[x];for(let D=0;D<=s;D++){let N=D/s*Math.PI*2,O=Math.sin(N),A=-Math.cos(N);l.x=A*y.x+O*C.x,l.y=A*y.y+O*C.y,l.z=A*y.z+O*C.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=d.x+n*l.x,a.y=d.y+n*l.y,a.z=d.z+n*l.z,m.push(a.x,a.y,a.z)}}function g(){for(let x=1;x<=e;x++)for(let y=1;y<=s;y++){let C=(s+1)*(x-1)+(y-1),D=(s+1)*x+(y-1),N=(s+1)*x+y,O=(s+1)*(x-1)+y;b.push(C,D,O),b.push(D,N,O)}}function R(){for(let x=0;x<=e;x++)for(let y=0;y<=s;y++)c.x=x/e,c.y=y/s,M.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ma[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Fn=class extends wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var xa=class extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_a=class extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $o(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function I0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var us=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ya=class extends us{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fl,endingEnd:fl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ul:r=t,a=2*e-n;break;case dl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ul:o=t,l=2*n-e;break;case dl:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,d=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,d=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,M=this._weightNext,b=(n-e)/(s-e),E=b*b,S=E*b,g=-f*S+2*f*E-f*b,R=(1+f)*S+(-1.5-2*f)*E+(-.5+f)*b+1,x=(-1-M)*S+(1.5+M)*E+.5*b,y=M*S-M*E;for(let C=0;C!==a;++C)r[C]=g*o[d+C]+R*o[c+C]+x*o[l+C]+y*o[m+C];return r}},va=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,d=(n-e)/(s-e),m=1-d;for(let f=0;f!==a;++f)r[f]=o[c+f]*m+o[l+f]*d;return r}},ba=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},On=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$o(e,this.TimeBufferType),this.values=$o(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$o(t.times,Array),values:$o(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ya(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Rr:e=this.InterpolantFactoryMethodDiscrete;break;case na:e=this.InterpolantFactoryMethodLinear;break;case jo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return na;case this.InterpolantFactoryMethodSmooth:return jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&I0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],d=t[a+1];if(c!==d&&(a!==1||c!==t[0]))if(s)l=!0;else{let m=a*n,f=m-n,M=m+n;for(let b=0;b!==n;++b){let E=e[m+b];if(E!==e[f+b]||E!==e[M+b]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let m=a*n,f=o*n;for(let M=0;M!==n;++M)e[f+M]=e[m+M]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=na;var Hi=class extends On{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Rr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Ma.prototype.ValueTypeName="color";var Sa=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Sa.prototype.ValueTypeName="number";var Ta=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let d=c+a;c!==d;c+=4)Ze.slerpFlat(r,0,o,c-a,o,c,l);return r}},no=class extends On{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ta(this.times,this.values,this.getValueSize(),t)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends On{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Rr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};wa.prototype.ValueTypeName="vector";var Ea=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,m){return c.push(d,m),this},this.removeHandler=function(d){let m=c.indexOf(d);return m!==-1&&c.splice(m,2),this},this.getHandler=function(d){for(let m=0,f=c.length;m<f;m+=2){let M=c[m],b=c[m+1];if(M.global&&(M.lastIndex=0),M.test(d))return b}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Kf=new Ea,Aa=class{constructor(t){this.manager=t!==void 0?t:Kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Aa.DEFAULT_MATERIAL_NAME="__DEFAULT";var io=class extends rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},so=class extends io{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},hl=new de,Qh=new J,tf=new J,_l=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qh),tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tf),e.updateMatrixWorld(),hl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ds=class extends Or{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yl=class extends _l{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qs=class extends io{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new yl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ca=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Vl="\\[\\]\\.:\\/",P0=new RegExp("["+Vl+"]","g"),Gl="[^"+Vl+"]",D0="[^"+Vl.replace("\\.","")+"]",L0=/((?:WC+[\/:])*)/.source.replace("WC",Gl),U0=/(WCOD+)?/.source.replace("WCOD",D0),N0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),F0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),O0=new RegExp("^"+L0+U0+N0+F0+"$"),z0=["material","materials","bones","map"],vl=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(P0,"")}static parseTrackName(t){let e=O0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);z0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=vl;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M3=new Float32Array(1);function Hl(i,t,e,n){let s=k0(n);switch(e){case Pl:return i*t;case Ga:return i*t/s.components*s.byteLength;case Ha:return i*t/s.components*s.byteLength;case Ll:return i*t*2/s.components*s.byteLength;case Wa:return i*t*2/s.components*s.byteLength;case Dl:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case Xa:return i*t*4/s.components*s.byteLength;case ao:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lo:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:case Ja:return Math.max(i,16)*Math.max(t,8)/4;case qa:case Za:return Math.max(i,8)*Math.max(t,8)/2;case $a:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case dc:case pc:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gc:case xc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _c:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function k0(i){switch(i){case Qn:case Al:return{byteLength:1,components:1};case tr:case Cl:case er:return{byteLength:2,components:1};case Ba:case Va:return{byteLength:2,components:4};case qi:case ka:case ti:return{byteLength:4,components:1};case Rl:case Il:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Mu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function V0(i){let t=new WeakMap;function e(a,l){let c=a.array,d=a.usage,m=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,d),a.onUploadCallback();let M;if(c instanceof Float32Array)M=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)M=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?M=i.HALF_FLOAT:M=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)M=i.SHORT;else if(c instanceof Uint32Array)M=i.UNSIGNED_INT;else if(c instanceof Int32Array)M=i.INT;else if(c instanceof Int8Array)M=i.BYTE;else if(c instanceof Uint8Array)M=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)M=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:M,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:m}}function n(a,l,c){let d=l.array,m=l.updateRanges;if(i.bindBuffer(c,a),m.length===0)i.bufferSubData(c,0,d);else{m.sort((M,b)=>M.start-b.start);let f=0;for(let M=1;M<m.length;M++){let b=m[f],E=m[M];E.start<=b.start+b.count+1?b.count=Math.max(b.count,E.start+E.count-b.start):(++f,m[f]=E)}m.length=f+1;for(let M=0,b=m.length;M<b;M++){let E=m[M];i.bufferSubData(c,E.start*d.BYTES_PER_ELEMENT,d,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var G0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H0=`#ifdef USE_ALPHAHASH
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
#endif`,W0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,X0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z0=`#ifdef USE_AOMAP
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
#endif`,J0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$0=`#ifdef USE_BATCHING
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
#endif`,j0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ep=`#ifdef USE_IRIDESCENCE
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
#endif`,np=`#ifdef USE_BUMPMAP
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fp=`#define PI 3.141592653589793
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
} // validated`,up=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dp=`vec3 transformedNormal = objectNormal;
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
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rp=`#ifdef USE_GRADIENTMAP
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
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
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
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kp=`PhysicalMaterial material;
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
#endif`,Bp=`struct PhysicalMaterial {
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
}`,Vp=`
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jp=`#if defined( USE_POINTS_UV )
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
#endif`,Qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`#ifdef USE_MORPHTARGETS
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
#endif`,s1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,h1=`#ifdef USE_NORMALMAP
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
#endif`,f1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E1=`float getShadowMask() {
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
}`,A1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C1=`#ifdef USE_SKINNING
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
#endif`,R1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I1=`#ifdef USE_SKINNING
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
#endif`,P1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N1=`#ifdef USE_TRANSMISSION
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
#endif`,F1=`#ifdef USE_TRANSMISSION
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G1=`uniform sampler2D t2D;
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`#include <common>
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
}`,Z1=`#if DEPTH_PACKING == 3200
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
}`,J1=`#define DISTANCE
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
}`,$1=`#define DISTANCE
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`uniform float scale;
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#define LAMBERT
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
}`,sm=`#define LAMBERT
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
}`,rm=`#define MATCAP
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
}`,om=`#define MATCAP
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
}`,am=`#define NORMAL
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
}`,cm=`#define NORMAL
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
}`,lm=`#define PHONG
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
}`,hm=`#define PHONG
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
}`,fm=`#define STANDARD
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
}`,um=`#define STANDARD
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
}`,dm=`#define TOON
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
}`,pm=`#define TOON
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
}`,mm=`uniform float size;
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
}`,gm=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,_m=`uniform vec3 color;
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
}`,ym=`uniform float rotation;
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
}`,vm=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:G0,alphahash_pars_fragment:H0,alphamap_fragment:W0,alphamap_pars_fragment:X0,alphatest_fragment:q0,alphatest_pars_fragment:Y0,aomap_fragment:Z0,aomap_pars_fragment:J0,batching_pars_vertex:$0,batching_vertex:j0,begin_vertex:K0,beginnormal_vertex:Q0,bsdfs:tp,iridescence_fragment:ep,bumpmap_pars_fragment:np,clipping_planes_fragment:ip,clipping_planes_pars_fragment:sp,clipping_planes_pars_vertex:rp,clipping_planes_vertex:op,color_fragment:ap,color_pars_fragment:cp,color_pars_vertex:lp,color_vertex:hp,common:fp,cube_uv_reflection_fragment:up,defaultnormal_vertex:dp,displacementmap_pars_vertex:pp,displacementmap_vertex:mp,emissivemap_fragment:gp,emissivemap_pars_fragment:xp,colorspace_fragment:_p,colorspace_pars_fragment:yp,envmap_fragment:vp,envmap_common_pars_fragment:bp,envmap_pars_fragment:Mp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:Up,envmap_vertex:Tp,fog_vertex:wp,fog_pars_vertex:Ep,fog_fragment:Ap,fog_pars_fragment:Cp,gradientmap_pars_fragment:Rp,lightmap_pars_fragment:Ip,lights_lambert_fragment:Pp,lights_lambert_pars_fragment:Dp,lights_pars_begin:Lp,lights_toon_fragment:Np,lights_toon_pars_fragment:Fp,lights_phong_fragment:Op,lights_phong_pars_fragment:zp,lights_physical_fragment:kp,lights_physical_pars_fragment:Bp,lights_fragment_begin:Vp,lights_fragment_maps:Gp,lights_fragment_end:Hp,logdepthbuf_fragment:Wp,logdepthbuf_pars_fragment:Xp,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:Yp,map_fragment:Zp,map_pars_fragment:Jp,map_particle_fragment:$p,map_particle_pars_fragment:jp,metalnessmap_fragment:Kp,metalnessmap_pars_fragment:Qp,morphinstance_vertex:t1,morphcolor_vertex:e1,morphnormal_vertex:n1,morphtarget_pars_vertex:i1,morphtarget_vertex:s1,normal_fragment_begin:r1,normal_fragment_maps:o1,normal_pars_fragment:a1,normal_pars_vertex:c1,normal_vertex:l1,normalmap_pars_fragment:h1,clearcoat_normal_fragment_begin:f1,clearcoat_normal_fragment_maps:u1,clearcoat_pars_fragment:d1,iridescence_pars_fragment:p1,opaque_fragment:m1,packing:g1,premultiplied_alpha_fragment:x1,project_vertex:_1,dithering_fragment:y1,dithering_pars_fragment:v1,roughnessmap_fragment:b1,roughnessmap_pars_fragment:M1,shadowmap_pars_fragment:S1,shadowmap_pars_vertex:T1,shadowmap_vertex:w1,shadowmask_pars_fragment:E1,skinbase_vertex:A1,skinning_pars_vertex:C1,skinning_vertex:R1,skinnormal_vertex:I1,specularmap_fragment:P1,specularmap_pars_fragment:D1,tonemapping_fragment:L1,tonemapping_pars_fragment:U1,transmission_fragment:N1,transmission_pars_fragment:F1,uv_pars_fragment:O1,uv_pars_vertex:z1,uv_vertex:k1,worldpos_vertex:B1,background_vert:V1,background_frag:G1,backgroundCube_vert:H1,backgroundCube_frag:W1,cube_vert:X1,cube_frag:q1,depth_vert:Y1,depth_frag:Z1,distanceRGBA_vert:J1,distanceRGBA_frag:$1,equirect_vert:j1,equirect_frag:K1,linedashed_vert:Q1,linedashed_frag:tm,meshbasic_vert:em,meshbasic_frag:nm,meshlambert_vert:im,meshlambert_frag:sm,meshmatcap_vert:rm,meshmatcap_frag:om,meshnormal_vert:am,meshnormal_frag:cm,meshphong_vert:lm,meshphong_frag:hm,meshphysical_vert:fm,meshphysical_frag:um,meshtoon_vert:dm,meshtoon_frag:pm,points_vert:mm,points_frag:gm,shadow_vert:xm,shadow_frag:_m,sprite_vert:ym,sprite_frag:vm},Rt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},hi={basic:{uniforms:dn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:dn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:dn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:dn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:dn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:dn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:dn([Rt.points,Rt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:dn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:dn([Rt.common,Rt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:dn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:dn([Rt.sprite,Rt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:dn([Rt.common,Rt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:dn([Rt.lights,Rt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};hi.physical={uniforms:dn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var vc={r:0,b:0,g:0},_s=new sn,bm=new de;function Mm(i,t,e,n,s,r,o){let a=new Kt(0),l=r===!0?0:1,c,d,m=null,f=0,M=null;function b(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function E(x){let y=!1,C=b(x);C===null?g(a,l):C&&C.isColor&&(g(C,1),y=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(x,y){let C=b(y);C&&(C.isCubeTexture||C.mapping===ro)?(d===void 0&&(d=new Re(new Hn(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:xs(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(D,N,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),_s.copy(y.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),d.material.uniforms.envMap.value=C,d.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(bm.makeRotationFromEuler(_s)),d.material.toneMapped=pe.getTransfer(C.colorSpace)!==Me,(m!==C||f!==C.version||M!==i.toneMapping)&&(d.material.needsUpdate=!0,m=C,f=C.version,M=i.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Re(new eo(2,2),new un({name:"BackgroundMaterial",uniforms:xs(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=pe.getTransfer(C.colorSpace)!==Me,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(m!==C||f!==C.version||M!==i.toneMapping)&&(c.material.needsUpdate=!0,m=C,f=C.version,M=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,y){x.getRGB(vc,kl(i)),n.buffers.color.setClear(vc.r,vc.g,vc.b,y,o)}function R(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,g(a,l)},render:E,addToRenderList:S,dispose:R}}function Sm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(I,F,X,H,P){let z=!1,T=m(H,X,F);r!==T&&(r=T,c(r.object)),z=M(I,H,X,P),z&&b(I,H,X,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(I,F,X,H),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function d(I){return i.deleteVertexArray(I)}function m(I,F,X){let H=X.wireframe===!0,P=n[I.id];P===void 0&&(P={},n[I.id]=P);let z=P[F.id];z===void 0&&(z={},P[F.id]=z);let T=z[H];return T===void 0&&(T=f(l()),z[H]=T),T}function f(I){let F=[],X=[],H=[];for(let P=0;P<e;P++)F[P]=0,X[P]=0,H[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:X,attributeDivisors:H,object:I,attributes:{},index:null}}function M(I,F,X,H){let P=r.attributes,z=F.attributes,T=0,u=X.getAttributes();for(let p in u)if(u[p].location>=0){let _=P[p],v=z[p];if(v===void 0&&(p==="instanceMatrix"&&I.instanceMatrix&&(v=I.instanceMatrix),p==="instanceColor"&&I.instanceColor&&(v=I.instanceColor)),_===void 0||_.attribute!==v||v&&_.data!==v.data)return!0;T++}return r.attributesNum!==T||r.index!==H}function b(I,F,X,H){let P={},z=F.attributes,T=0,u=X.getAttributes();for(let p in u)if(u[p].location>=0){let _=z[p];_===void 0&&(p==="instanceMatrix"&&I.instanceMatrix&&(_=I.instanceMatrix),p==="instanceColor"&&I.instanceColor&&(_=I.instanceColor));let v={};v.attribute=_,_&&_.data&&(v.data=_.data),P[p]=v,T++}r.attributes=P,r.attributesNum=T,r.index=H}function E(){let I=r.newAttributes;for(let F=0,X=I.length;F<X;F++)I[F]=0}function S(I){g(I,0)}function g(I,F){let X=r.newAttributes,H=r.enabledAttributes,P=r.attributeDivisors;X[I]=1,H[I]===0&&(i.enableVertexAttribArray(I),H[I]=1),P[I]!==F&&(i.vertexAttribDivisor(I,F),P[I]=F)}function R(){let I=r.newAttributes,F=r.enabledAttributes;for(let X=0,H=F.length;X<H;X++)F[X]!==I[X]&&(i.disableVertexAttribArray(X),F[X]=0)}function x(I,F,X,H,P,z,T){T===!0?i.vertexAttribIPointer(I,F,X,P,z):i.vertexAttribPointer(I,F,X,H,P,z)}function y(I,F,X,H){E();let P=H.attributes,z=X.getAttributes(),T=F.defaultAttributeValues;for(let u in z){let p=z[u];if(p.location>=0){let h=P[u];if(h===void 0&&(u==="instanceMatrix"&&I.instanceMatrix&&(h=I.instanceMatrix),u==="instanceColor"&&I.instanceColor&&(h=I.instanceColor)),h!==void 0){let _=h.normalized,v=h.itemSize,w=t.get(h);if(w===void 0)continue;let U=w.buffer,B=w.type,Z=w.bytesPerElement,G=B===i.INT||B===i.UNSIGNED_INT||h.gpuType===ka;if(h.isInterleavedBufferAttribute){let $=h.data,nt=$.stride,ot=h.offset;if($.isInstancedInterleavedBuffer){for(let xt=0;xt<p.locationSize;xt++)g(p.location+xt,$.meshPerAttribute);I.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let xt=0;xt<p.locationSize;xt++)S(p.location+xt);i.bindBuffer(i.ARRAY_BUFFER,U);for(let xt=0;xt<p.locationSize;xt++)x(p.location+xt,v/p.locationSize,B,_,nt*Z,(ot+v/p.locationSize*xt)*Z,G)}else{if(h.isInstancedBufferAttribute){for(let $=0;$<p.locationSize;$++)g(p.location+$,h.meshPerAttribute);I.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=h.meshPerAttribute*h.count)}else for(let $=0;$<p.locationSize;$++)S(p.location+$);i.bindBuffer(i.ARRAY_BUFFER,U);for(let $=0;$<p.locationSize;$++)x(p.location+$,v/p.locationSize,B,_,v*Z,v/p.locationSize*$*Z,G)}}else if(T!==void 0){let _=T[u];if(_!==void 0)switch(_.length){case 2:i.vertexAttrib2fv(p.location,_);break;case 3:i.vertexAttrib3fv(p.location,_);break;case 4:i.vertexAttrib4fv(p.location,_);break;default:i.vertexAttrib1fv(p.location,_)}}}}R()}function C(){O();for(let I in n){let F=n[I];for(let X in F){let H=F[X];for(let P in H)d(H[P].object),delete H[P];delete F[X]}delete n[I]}}function D(I){if(n[I.id]===void 0)return;let F=n[I.id];for(let X in F){let H=F[X];for(let P in H)d(H[P].object),delete H[P];delete F[X]}delete n[I.id]}function N(I){for(let F in n){let X=n[F];if(X[I.id]===void 0)continue;let H=X[I.id];for(let P in H)d(H[P].object),delete H[P];delete X[I.id]}}function O(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:A,dispose:C,releaseStatesOfGeometry:D,releaseStatesOfProgram:N,initAttributes:E,enableAttribute:S,disableUnusedAttributes:R}}function Tm(i,t,e){let n;function s(c){n=c}function r(c,d){i.drawArrays(n,c,d),e.update(d,n,1)}function o(c,d,m){m!==0&&(i.drawArraysInstanced(n,c,d,m),e.update(d,n,m))}function a(c,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,m);let M=0;for(let b=0;b<m;b++)M+=d[b];e.update(M,n,1)}function l(c,d,m,f){if(m===0)return;let M=t.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<c.length;b++)o(c[b],d[b],f[b]);else{M.multiDrawArraysInstancedWEBGL(n,c,0,d,0,f,0,m);let b=0;for(let E=0;E<m;E++)b+=d[E]*f[E];e.update(b,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function wm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let N=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==Tn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let O=N===er&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==Qn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==ti&&!O)}function l(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let m=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),M=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),S=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=b>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:f,maxTextures:M,maxVertexTextures:b,maxTextureSize:E,maxCubemapSize:S,maxAttributes:g,maxVertexUniforms:R,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:C,maxSamples:D}}function Em(i){let t=this,e=null,n=0,s=!1,r=!1,o=new si,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let M=m.length!==0||f||n!==0||s;return s=f,n=m.length,M},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){e=d(m,f,0)},this.setState=function(m,f,M){let b=m.clippingPlanes,E=m.clipIntersection,S=m.clipShadows,g=i.get(m);if(!s||b===null||b.length===0||r&&!S)r?d(null):c();else{let R=r?0:n,x=R*4,y=g.clippingState||null;l.value=y,y=d(b,f,x,M);for(let C=0;C!==x;++C)y[C]=e[C];g.clippingState=y,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(m,f,M,b){let E=m!==null?m.length:0,S=null;if(E!==0){if(S=l.value,b!==!0||S===null){let g=M+E*4,R=f.matrixWorldInverse;a.getNormalMatrix(R),(S===null||S.length<g)&&(S=new Float32Array(g));for(let x=0,y=M;x!==E;++x,y+=4)o.copy(m[x]).applyMatrix4(R,a),o.normal.toArray(S,y),S[y+3]=o.constant}l.value=S,l.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,S}}function Am(i){let t=new WeakMap;function e(o,a){return a===Fa?o.mapping=ms:a===Oa&&(o.mapping=gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fa||a===Oa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new la(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var rr=4,Qf=[.125,.215,.35,.446,.526,.582],bs=20,Wl=new ds,tu=new Kt,Xl=null,ql=0,Yl=0,Zl=!1,vs=(1+Math.sqrt(5))/2,sr=1/vs,eu=[new J(-vs,sr,0),new J(vs,sr,0),new J(-sr,0,vs),new J(sr,0,vs),new J(0,vs,-sr),new J(0,vs,sr),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],Cm=new J,Sc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Cm}=r;Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xl,ql,Yl),this._renderer.xr.enabled=Zl,t.scissorTest=!1,bc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:er,format:Tn,colorSpace:as,depthBuffer:!1},s=nu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rm(r)),this._blurMaterial=Im(r,t,e)}return s}_compileMaterial(t){let e=new Re(this._lodPlanes[0],t);this._renderer.compile(e,Wl)}_sceneToCubeUV(t,e,n,s,r){let l=new Mn(90,1,e,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],m=this._renderer,f=m.autoClear,M=m.toneMapping;m.getClearColor(tu),m.toneMapping=Ci,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(s),m.clearDepth(),m.setRenderTarget(null));let E=new cs({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),S=new Re(new Hn,E),g=!1,R=t.background;R?R.isColor&&(E.color.copy(R),t.background=null,g=!0):(E.color.copy(tu),g=!0);for(let x=0;x<6;x++){let y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[x],r.y,r.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[x]));let C=this._cubeSize;bc(s,y*C,x>2?C:0,C,C),m.setRenderTarget(s),g&&m.render(S,l),m.render(t,l)}S.geometry.dispose(),S.material.dispose(),m.toneMapping=M,m.autoClear=f,t.background=R}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ms||t.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=su()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=iu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;bc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Wl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=eu[(s-r-1)%eu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,m=new Re(this._lodPlanes[s],c),f=c.uniforms,M=this._sizeLods[n]-1,b=isFinite(r)?Math.PI/(2*M):2*Math.PI/(2*bs-1),E=r/b,S=isFinite(r)?1+Math.floor(d*E):bs;S>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${bs}`);let g=[],R=0;for(let N=0;N<bs;++N){let O=N/E,A=Math.exp(-O*O/2);g.push(A),N===0?R+=A:N<S&&(R+=2*A)}for(let N=0;N<g.length;N++)g[N]=g[N]/R;f.envMap.value=t.texture,f.samples.value=S,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=b,f.mipInt.value=x-n;let y=this._sizeLods[s],C=3*y*(s>x-rr?s-x+rr:0),D=4*(this._cubeSize-y);bc(e,C,D,3*y,2*y),l.setRenderTarget(e),l.render(m,Wl)}};function Rm(i){let t=[],e=[],n=[],s=i,r=i-rr+1+Qf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-rr?l=Qf[o-i+rr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),d=-c,m=1+c,f=[d,d,m,d,m,m,d,d,m,m,d,m],M=6,b=6,E=3,S=2,g=1,R=new Float32Array(E*b*M),x=new Float32Array(S*b*M),y=new Float32Array(g*b*M);for(let D=0;D<M;D++){let N=D%3*2/3-1,O=D>2?0:-1,A=[N,O,0,N+2/3,O,0,N+2/3,O+1,0,N,O,0,N+2/3,O+1,0,N,O+1,0];R.set(A,E*b*D),x.set(f,S*b*D);let I=[D,D,D,D,D,D];y.set(I,g*b*D)}let C=new Te;C.setAttribute("position",new xn(R,E)),C.setAttribute("uv",new xn(x,S)),C.setAttribute("faceIndex",new xn(y,g)),t.push(C),s>rr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nu(i,t,e){let n=new oi(i,t,e);return n.texture.mapping=ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Im(i,t,e){let n=new Float32Array(bs),s=new J(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sh(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function iu(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sh(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function su(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function sh(){return`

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
	`}function Pm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Fa||l===Oa,d=l===ms||l===gs;if(c||d){let m=t.get(a),f=m!==void 0?m.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Sc(i)),m=c?e.fromEquirectangular(a,m):e.fromCubemap(a,m),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),m.texture;if(m!==void 0)return m.texture;{let M=a.image;return c&&M&&M.height>0||d&&M&&s(M)?(e===null&&(e=new Sc(i)),m=c?e.fromEquirectangular(a):e.fromCubemap(a),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),a.addEventListener("dispose",r),m.texture):null}}}return a}function s(a){let l=0,c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Dm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Lm(i,t,e,n){let s={},r=new WeakMap;function o(m){let f=m.target;f.index!==null&&t.remove(f.index);for(let b in f.attributes)t.remove(f.attributes[b]);f.removeEventListener("dispose",o),delete s[f.id];let M=r.get(f);M&&(t.remove(M),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(m,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(m){let f=m.attributes;for(let M in f)t.update(f[M],i.ARRAY_BUFFER)}function c(m){let f=[],M=m.index,b=m.attributes.position,E=0;if(M!==null){let R=M.array;E=M.version;for(let x=0,y=R.length;x<y;x+=3){let C=R[x+0],D=R[x+1],N=R[x+2];f.push(C,D,D,N,N,C)}}else if(b!==void 0){let R=b.array;E=b.version;for(let x=0,y=R.length/3-1;x<y;x+=3){let C=x+0,D=x+1,N=x+2;f.push(C,D,D,N,N,C)}}else return;let S=new(zl(f)?Fr:Nr)(f,1);S.version=E;let g=r.get(m);g&&t.remove(g),r.set(m,S)}function d(m){let f=r.get(m);if(f){let M=m.index;M!==null&&f.version<M.version&&c(m)}else c(m);return r.get(m)}return{get:a,update:l,getWireframeAttribute:d}}function Um(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,M){i.drawElements(n,M,r,f*o),e.update(M,n,1)}function c(f,M,b){b!==0&&(i.drawElementsInstanced(n,M,r,f*o,b),e.update(M,n,b))}function d(f,M,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,M,0,r,f,0,b);let S=0;for(let g=0;g<b;g++)S+=M[g];e.update(S,n,1)}function m(f,M,b,E){if(b===0)return;let S=t.get("WEBGL_multi_draw");if(S===null)for(let g=0;g<f.length;g++)c(f[g]/o,M[g],E[g]);else{S.multiDrawElementsInstancedWEBGL(n,M,0,r,f,0,E,0,b);let g=0;for(let R=0;R<b;R++)g+=M[R]*E[R];e.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function Nm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Fm(i,t,e){let n=new WeakMap,s=new Be;function r(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=d!==void 0?d.length:0,f=n.get(a);if(f===void 0||f.count!==m){let A=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let M=a.morphAttributes.position!==void 0,b=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,S=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],R=a.morphAttributes.color||[],x=0;M===!0&&(x=1),b===!0&&(x=2),E===!0&&(x=3);let y=a.attributes.position.count*x,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let D=new Float32Array(y*C*4*m),N=new Lr(D,y,C,m);N.type=ti,N.needsUpdate=!0;let O=x*4;for(let I=0;I<m;I++){let F=S[I],X=g[I],H=R[I],P=y*C*4*I;for(let z=0;z<F.count;z++){let T=z*O;M===!0&&(s.fromBufferAttribute(F,z),D[P+T+0]=s.x,D[P+T+1]=s.y,D[P+T+2]=s.z,D[P+T+3]=0),b===!0&&(s.fromBufferAttribute(X,z),D[P+T+4]=s.x,D[P+T+5]=s.y,D[P+T+6]=s.z,D[P+T+7]=0),E===!0&&(s.fromBufferAttribute(H,z),D[P+T+8]=s.x,D[P+T+9]=s.y,D[P+T+10]=s.z,D[P+T+11]=H.itemSize===4?s.w:1)}}f={count:m,texture:N,size:new Tt(y,C)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let M=0;for(let E=0;E<c.length;E++)M+=c[E];let b=a.morphTargetsRelative?1:1-M;l.getUniforms().setValue(i,"morphTargetBaseInfluence",b),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Om(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,d=l.geometry,m=t.get(l,d);if(s.get(m)!==c&&(t.update(m),s.set(m,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return m}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Su=new _n,ru=new Wr(1,1),Tu=new Lr,wu=new oa,Eu=new zr,ou=[],au=[],cu=new Float32Array(16),lu=new Float32Array(9),hu=new Float32Array(4);function ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ou[s];if(r===void 0&&(r=new Float32Array(s),ou[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wc(i,t){let e=au[t];e===void 0&&(e=new Int32Array(t),au[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function Gm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;hu.set(n),i.uniformMatrix2fv(this.addr,!1,hu),$e(e,n)}}function Hm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;lu.set(n),i.uniformMatrix3fv(this.addr,!1,lu),$e(e,n)}}function Wm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;cu.set(n),i.uniformMatrix4fv(this.addr,!1,cu),$e(e,n)}}function Xm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function Jm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function Qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ru.compareFunction=Nl,r=ru):r=Su,e.setTexture2D(t||r,s)}function t2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wu,s)}function e2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Eu,s)}function n2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Tu,s)}function i2(i){switch(i){case 5126:return zm;case 35664:return km;case 35665:return Bm;case 35666:return Vm;case 35674:return Gm;case 35675:return Hm;case 35676:return Wm;case 5124:case 35670:return Xm;case 35667:case 35671:return qm;case 35668:case 35672:return Ym;case 35669:case 35673:return Zm;case 5125:return Jm;case 36294:return $m;case 36295:return jm;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return t2;case 35680:case 36300:case 36308:case 36293:return e2;case 36289:case 36303:case 36311:case 36292:return n2}}function s2(i,t){i.uniform1fv(this.addr,t)}function r2(i,t){let e=ar(t,this.size,2);i.uniform2fv(this.addr,e)}function o2(i,t){let e=ar(t,this.size,3);i.uniform3fv(this.addr,e)}function a2(i,t){let e=ar(t,this.size,4);i.uniform4fv(this.addr,e)}function c2(i,t){let e=ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function l2(i,t){let e=ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function h2(i,t){let e=ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function f2(i,t){i.uniform1iv(this.addr,t)}function u2(i,t){i.uniform2iv(this.addr,t)}function d2(i,t){i.uniform3iv(this.addr,t)}function p2(i,t){i.uniform4iv(this.addr,t)}function m2(i,t){i.uniform1uiv(this.addr,t)}function g2(i,t){i.uniform2uiv(this.addr,t)}function x2(i,t){i.uniform3uiv(this.addr,t)}function _2(i,t){i.uniform4uiv(this.addr,t)}function y2(i,t,e){let n=this.cache,s=t.length,r=wc(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Su,r[o])}function v2(i,t,e){let n=this.cache,s=t.length,r=wc(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||wu,r[o])}function b2(i,t,e){let n=this.cache,s=t.length,r=wc(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Eu,r[o])}function M2(i,t,e){let n=this.cache,s=t.length,r=wc(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Tu,r[o])}function S2(i){switch(i){case 5126:return s2;case 35664:return r2;case 35665:return o2;case 35666:return a2;case 35674:return c2;case 35675:return l2;case 35676:return h2;case 5124:case 35670:return f2;case 35667:case 35671:return u2;case 35668:case 35672:return d2;case 35669:case 35673:return p2;case 5125:return m2;case 36294:return g2;case 36295:return x2;case 36296:return _2;case 35678:case 36198:case 36298:case 36306:case 35682:return y2;case 35679:case 36299:case 36307:return v2;case 35680:case 36300:case 36308:case 36293:return b2;case 36289:case 36303:case 36311:case 36292:return M2}}var $l=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=i2(e.type)}},jl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S2(e.type)}},Kl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Jl=/(\w+)(\])?(\[|\.)?/g;function fu(i,t){i.seq.push(t),i.map[t.id]=t}function T2(i,t,e){let n=i.name,s=n.length;for(Jl.lastIndex=0;;){let r=Jl.exec(n),o=Jl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){fu(e,c===void 0?new $l(a,i,t):new jl(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new Kl(a),fu(e,m)),e=m}}}var or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);T2(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function uu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var w2=37297,E2=0;function A2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var du=new ie;function C2(i){pe._getMatrix(du,pe.workingColorSpace,i);let t=`mat3( ${du.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Ir:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+A2(i.getShaderSource(t),a)}else return r}function R2(i,t){let e=C2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function I2(i,t){let e;switch(t){case wf:e="Linear";break;case Ef:e="Reinhard";break;case Af:e="Cineon";break;case Cf:e="ACESFilmic";break;case If:e="AgX";break;case Pf:e="Neutral";break;case Rf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mc=new J;function P2(){pe.getLuminanceCoefficients(Mc);let i=Mc.x.toFixed(4),t=Mc.y.toFixed(4),e=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function L2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function fo(i){return i!==""}function mu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var N2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(i){return i.replace(N2,O2)}var F2=new Map;function O2(i,t){let e=ae[t];if(e===void 0){let n=F2.get(t);if(n!==void 0)e=ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ql(e)}var z2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xu(i){return i.replace(z2,k2)}function k2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _u(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function B2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ml?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===sf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function V2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ms:case gs:t="ENVMAP_TYPE_CUBE";break;case ro:t="ENVMAP_TYPE_CUBE_UV";break}return t}function G2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gs:t="ENVMAP_MODE_REFRACTION";break}return t}function H2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wl:t="ENVMAP_BLENDING_MULTIPLY";break;case Sf:t="ENVMAP_BLENDING_MIX";break;case Tf:t="ENVMAP_BLENDING_ADD";break}return t}function W2(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function X2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=B2(e),c=V2(e),d=G2(e),m=H2(e),f=W2(e),M=D2(e),b=L2(r),E=s.createProgram(),S,g,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b].filter(fo).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b].filter(fo).join(`
`),g.length>0&&(g+=`
`)):(S=[_u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),g=[_u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,b,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+m:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?ae.tonemapping_pars_fragment:"",e.toneMapping!==Ci?I2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,R2("linearToOutputTexel",e.outputColorSpace),P2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fo).join(`
`)),o=Ql(o),o=mu(o,e),o=gu(o,e),a=Ql(a),a=mu(a,e),a=gu(a,e),o=xu(o),a=xu(a),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",e.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=R+S+o,y=R+g+a,C=uu(s,s.VERTEX_SHADER,x),D=uu(s,s.FRAGMENT_SHADER,y);s.attachShader(E,C),s.attachShader(E,D),e.index0AttributeName!==void 0?s.bindAttribLocation(E,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function N(F){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(E)||"",H=s.getShaderInfoLog(C)||"",P=s.getShaderInfoLog(D)||"",z=X.trim(),T=H.trim(),u=P.trim(),p=!0,h=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(p=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,E,C,D);else{let _=pu(s,C,"vertex"),v=pu(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+z+`
`+_+`
`+v)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(T===""||u==="")&&(h=!1);h&&(F.diagnostics={runnable:p,programLog:z,vertexShader:{log:T,prefix:S},fragmentShader:{log:u,prefix:g}})}s.deleteShader(C),s.deleteShader(D),O=new or(s,E),A=U2(s,E)}let O;this.getUniforms=function(){return O===void 0&&N(this),O};let A;this.getAttributes=function(){return A===void 0&&N(this),A};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(E,w2)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E2++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=C,this.fragmentShader=D,this}var q2=0,th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new eh(t),e.set(t,n)),n}},eh=class{constructor(t){this.id=q2++,this.code=t,this.usedTimes=0}};function Y2(i,t,e,n,s,r,o){let a=new Ur,l=new th,c=new Set,d=[],m=s.logarithmicDepthBuffer,f=s.vertexTextures,M=s.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(A){return c.add(A),A===0?"uv":`uv${A}`}function S(A,I,F,X,H){let P=X.fog,z=H.geometry,T=A.isMeshStandardMaterial?X.environment:null,u=(A.isMeshStandardMaterial?e:t).get(A.envMap||T),p=u&&u.mapping===ro?u.image.height:null,h=b[A.type];A.precision!==null&&(M=s.getMaxPrecision(A.precision),M!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",M,"instead."));let _=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,v=_!==void 0?_.length:0,w=0;z.morphAttributes.position!==void 0&&(w=1),z.morphAttributes.normal!==void 0&&(w=2),z.morphAttributes.color!==void 0&&(w=3);let U,B,Z,G;if(h){let ye=hi[h];U=ye.vertexShader,B=ye.fragmentShader}else U=A.vertexShader,B=A.fragmentShader,l.update(A),Z=l.getVertexShaderID(A),G=l.getFragmentShaderID(A);let $=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),ot=H.isInstancedMesh===!0,xt=H.isBatchedMesh===!0,Nt=!!A.map,Xt=!!A.matcap,q=!!u,dt=!!A.aoMap,ft=!!A.lightMap,lt=!!A.bumpMap,at=!!A.normalMap,wt=!!A.displacementMap,_t=!!A.emissiveMap,ct=!!A.metalnessMap,Et=!!A.roughnessMap,Ct=A.anisotropy>0,V=A.clearcoat>0,L=A.dispersion>0,K=A.iridescence>0,et=A.sheen>0,pt=A.transmission>0,rt=Ct&&!!A.anisotropyMap,Ut=V&&!!A.clearcoatMap,bt=V&&!!A.clearcoatNormalMap,kt=V&&!!A.clearcoatRoughnessMap,Bt=K&&!!A.iridescenceMap,yt=K&&!!A.iridescenceThicknessMap,Dt=et&&!!A.sheenColorMap,jt=et&&!!A.sheenRoughnessMap,Wt=!!A.specularMap,It=!!A.specularColorMap,re=!!A.specularIntensityMap,j=pt&&!!A.transmissionMap,St=pt&&!!A.thicknessMap,At=!!A.gradientMap,Ot=!!A.alphaMap,vt=A.alphaTest>0,mt=!!A.alphaHash,Vt=!!A.extensions,se=Ci;A.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(se=i.toneMapping);let Ce={shaderID:h,shaderType:A.type,shaderName:A.name,vertexShader:U,fragmentShader:B,defines:A.defines,customVertexShaderID:Z,customFragmentShaderID:G,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:M,batching:xt,batchingColor:xt&&H._colorsTexture!==null,instancing:ot,instancingColor:ot&&H.instanceColor!==null,instancingMorph:ot&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:as,alphaToCoverage:!!A.alphaToCoverage,map:Nt,matcap:Xt,envMap:q,envMapMode:q&&u.mapping,envMapCubeUVHeight:p,aoMap:dt,lightMap:ft,bumpMap:lt,normalMap:at,displacementMap:f&&wt,emissiveMap:_t,normalMapObjectSpace:at&&A.normalMapType===Nf,normalMapTangentSpace:at&&A.normalMapType===Ul,metalnessMap:ct,roughnessMap:Et,anisotropy:Ct,anisotropyMap:rt,clearcoat:V,clearcoatMap:Ut,clearcoatNormalMap:bt,clearcoatRoughnessMap:kt,dispersion:L,iridescence:K,iridescenceMap:Bt,iridescenceThicknessMap:yt,sheen:et,sheenColorMap:Dt,sheenRoughnessMap:jt,specularMap:Wt,specularColorMap:It,specularIntensityMap:re,transmission:pt,transmissionMap:j,thicknessMap:St,gradientMap:At,opaque:A.transparent===!1&&A.blending===rs&&A.alphaToCoverage===!1,alphaMap:Ot,alphaTest:vt,alphaHash:mt,combine:A.combine,mapUv:Nt&&E(A.map.channel),aoMapUv:dt&&E(A.aoMap.channel),lightMapUv:ft&&E(A.lightMap.channel),bumpMapUv:lt&&E(A.bumpMap.channel),normalMapUv:at&&E(A.normalMap.channel),displacementMapUv:wt&&E(A.displacementMap.channel),emissiveMapUv:_t&&E(A.emissiveMap.channel),metalnessMapUv:ct&&E(A.metalnessMap.channel),roughnessMapUv:Et&&E(A.roughnessMap.channel),anisotropyMapUv:rt&&E(A.anisotropyMap.channel),clearcoatMapUv:Ut&&E(A.clearcoatMap.channel),clearcoatNormalMapUv:bt&&E(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&E(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&E(A.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&E(A.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&E(A.sheenColorMap.channel),sheenRoughnessMapUv:jt&&E(A.sheenRoughnessMap.channel),specularMapUv:Wt&&E(A.specularMap.channel),specularColorMapUv:It&&E(A.specularColorMap.channel),specularIntensityMapUv:re&&E(A.specularIntensityMap.channel),transmissionMapUv:j&&E(A.transmissionMap.channel),thicknessMapUv:St&&E(A.thicknessMap.channel),alphaMapUv:Ot&&E(A.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(at||Ct),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!z.attributes.uv&&(Nt||Ot),fog:!!P,useFog:A.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:nt,skinning:H.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:v,morphTextureStride:w,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Nt&&A.map.isVideoTexture===!0&&pe.getTransfer(A.map.colorSpace)===Me,decodeVideoTextureEmissive:_t&&A.emissiveMap.isVideoTexture===!0&&pe.getTransfer(A.emissiveMap.colorSpace)===Me,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===li,flipSided:A.side===yn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Vt&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&A.extensions.multiDraw===!0||xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function g(A){let I=[];if(A.shaderID?I.push(A.shaderID):(I.push(A.customVertexShaderID),I.push(A.customFragmentShaderID)),A.defines!==void 0)for(let F in A.defines)I.push(F),I.push(A.defines[F]);return A.isRawShaderMaterial===!1&&(R(I,A),x(I,A),I.push(i.outputColorSpace)),I.push(A.customProgramCacheKey),I.join()}function R(A,I){A.push(I.precision),A.push(I.outputColorSpace),A.push(I.envMapMode),A.push(I.envMapCubeUVHeight),A.push(I.mapUv),A.push(I.alphaMapUv),A.push(I.lightMapUv),A.push(I.aoMapUv),A.push(I.bumpMapUv),A.push(I.normalMapUv),A.push(I.displacementMapUv),A.push(I.emissiveMapUv),A.push(I.metalnessMapUv),A.push(I.roughnessMapUv),A.push(I.anisotropyMapUv),A.push(I.clearcoatMapUv),A.push(I.clearcoatNormalMapUv),A.push(I.clearcoatRoughnessMapUv),A.push(I.iridescenceMapUv),A.push(I.iridescenceThicknessMapUv),A.push(I.sheenColorMapUv),A.push(I.sheenRoughnessMapUv),A.push(I.specularMapUv),A.push(I.specularColorMapUv),A.push(I.specularIntensityMapUv),A.push(I.transmissionMapUv),A.push(I.thicknessMapUv),A.push(I.combine),A.push(I.fogExp2),A.push(I.sizeAttenuation),A.push(I.morphTargetsCount),A.push(I.morphAttributeCount),A.push(I.numDirLights),A.push(I.numPointLights),A.push(I.numSpotLights),A.push(I.numSpotLightMaps),A.push(I.numHemiLights),A.push(I.numRectAreaLights),A.push(I.numDirLightShadows),A.push(I.numPointLightShadows),A.push(I.numSpotLightShadows),A.push(I.numSpotLightShadowsWithMaps),A.push(I.numLightProbes),A.push(I.shadowMapType),A.push(I.toneMapping),A.push(I.numClippingPlanes),A.push(I.numClipIntersection),A.push(I.depthPacking)}function x(A,I){a.disableAll(),I.supportsVertexTextures&&a.enable(0),I.instancing&&a.enable(1),I.instancingColor&&a.enable(2),I.instancingMorph&&a.enable(3),I.matcap&&a.enable(4),I.envMap&&a.enable(5),I.normalMapObjectSpace&&a.enable(6),I.normalMapTangentSpace&&a.enable(7),I.clearcoat&&a.enable(8),I.iridescence&&a.enable(9),I.alphaTest&&a.enable(10),I.vertexColors&&a.enable(11),I.vertexAlphas&&a.enable(12),I.vertexUv1s&&a.enable(13),I.vertexUv2s&&a.enable(14),I.vertexUv3s&&a.enable(15),I.vertexTangents&&a.enable(16),I.anisotropy&&a.enable(17),I.alphaHash&&a.enable(18),I.batching&&a.enable(19),I.dispersion&&a.enable(20),I.batchingColor&&a.enable(21),I.gradientMap&&a.enable(22),A.push(a.mask),a.disableAll(),I.fog&&a.enable(0),I.useFog&&a.enable(1),I.flatShading&&a.enable(2),I.logarithmicDepthBuffer&&a.enable(3),I.reversedDepthBuffer&&a.enable(4),I.skinning&&a.enable(5),I.morphTargets&&a.enable(6),I.morphNormals&&a.enable(7),I.morphColors&&a.enable(8),I.premultipliedAlpha&&a.enable(9),I.shadowMapEnabled&&a.enable(10),I.doubleSided&&a.enable(11),I.flipSided&&a.enable(12),I.useDepthPacking&&a.enable(13),I.dithering&&a.enable(14),I.transmission&&a.enable(15),I.sheen&&a.enable(16),I.opaque&&a.enable(17),I.pointsUvs&&a.enable(18),I.decodeVideoTexture&&a.enable(19),I.decodeVideoTextureEmissive&&a.enable(20),I.alphaToCoverage&&a.enable(21),A.push(a.mask)}function y(A){let I=b[A.type],F;if(I){let X=hi[I];F=qf.clone(X.uniforms)}else F=A.uniforms;return F}function C(A,I){let F;for(let X=0,H=d.length;X<H;X++){let P=d[X];if(P.cacheKey===I){F=P,++F.usedTimes;break}}return F===void 0&&(F=new X2(i,I,A,r),d.push(F)),F}function D(A){if(--A.usedTimes===0){let I=d.indexOf(A);d[I]=d[d.length-1],d.pop(),A.destroy()}}function N(A){l.remove(A)}function O(){l.dispose()}return{getParameters:S,getProgramCacheKey:g,getUniforms:y,acquireProgram:C,releaseProgram:D,releaseShaderCache:N,programs:d,dispose:O}}function Z2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function J2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function yu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(m,f,M,b,E,S){let g=i[t];return g===void 0?(g={id:m.id,object:m,geometry:f,material:M,groupOrder:b,renderOrder:m.renderOrder,z:E,group:S},i[t]=g):(g.id=m.id,g.object=m,g.geometry=f,g.material=M,g.groupOrder=b,g.renderOrder=m.renderOrder,g.z=E,g.group=S),t++,g}function a(m,f,M,b,E,S){let g=o(m,f,M,b,E,S);M.transmission>0?n.push(g):M.transparent===!0?s.push(g):e.push(g)}function l(m,f,M,b,E,S){let g=o(m,f,M,b,E,S);M.transmission>0?n.unshift(g):M.transparent===!0?s.unshift(g):e.unshift(g)}function c(m,f){e.length>1&&e.sort(m||J2),n.length>1&&n.sort(f||yu),s.length>1&&s.sort(f||yu)}function d(){for(let m=t,f=i.length;m<f;m++){let M=i[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:d,sort:c}}function $2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new vu,i.set(n,[o])):s>=r.length?(o=new vu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function j2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new J,color:new Kt};break;case"SpotLight":e={position:new J,direction:new J,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function K2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Q2=0;function tg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function eg(i){let t=new j2,e=K2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new J);let s=new J,r=new de,o=new de;function a(c){let d=0,m=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let M=0,b=0,E=0,S=0,g=0,R=0,x=0,y=0,C=0,D=0,N=0;c.sort(tg);for(let A=0,I=c.length;A<I;A++){let F=c[A],X=F.color,H=F.intensity,P=F.distance,z=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)d+=X.r*H,m+=X.g*H,f+=X.b*H;else if(F.isLightProbe){for(let T=0;T<9;T++)n.probe[T].addScaledVector(F.sh.coefficients[T],H);N++}else if(F.isDirectionalLight){let T=t.get(F);if(T.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let u=F.shadow,p=e.get(F);p.shadowIntensity=u.intensity,p.shadowBias=u.bias,p.shadowNormalBias=u.normalBias,p.shadowRadius=u.radius,p.shadowMapSize=u.mapSize,n.directionalShadow[M]=p,n.directionalShadowMap[M]=z,n.directionalShadowMatrix[M]=F.shadow.matrix,R++}n.directional[M]=T,M++}else if(F.isSpotLight){let T=t.get(F);T.position.setFromMatrixPosition(F.matrixWorld),T.color.copy(X).multiplyScalar(H),T.distance=P,T.coneCos=Math.cos(F.angle),T.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),T.decay=F.decay,n.spot[E]=T;let u=F.shadow;if(F.map&&(n.spotLightMap[C]=F.map,C++,u.updateMatrices(F),F.castShadow&&D++),n.spotLightMatrix[E]=u.matrix,F.castShadow){let p=e.get(F);p.shadowIntensity=u.intensity,p.shadowBias=u.bias,p.shadowNormalBias=u.normalBias,p.shadowRadius=u.radius,p.shadowMapSize=u.mapSize,n.spotShadow[E]=p,n.spotShadowMap[E]=z,y++}E++}else if(F.isRectAreaLight){let T=t.get(F);T.color.copy(X).multiplyScalar(H),T.halfWidth.set(F.width*.5,0,0),T.halfHeight.set(0,F.height*.5,0),n.rectArea[S]=T,S++}else if(F.isPointLight){let T=t.get(F);if(T.color.copy(F.color).multiplyScalar(F.intensity),T.distance=F.distance,T.decay=F.decay,F.castShadow){let u=F.shadow,p=e.get(F);p.shadowIntensity=u.intensity,p.shadowBias=u.bias,p.shadowNormalBias=u.normalBias,p.shadowRadius=u.radius,p.shadowMapSize=u.mapSize,p.shadowCameraNear=u.camera.near,p.shadowCameraFar=u.camera.far,n.pointShadow[b]=p,n.pointShadowMap[b]=z,n.pointShadowMatrix[b]=F.shadow.matrix,x++}n.point[b]=T,b++}else if(F.isHemisphereLight){let T=t.get(F);T.skyColor.copy(F.color).multiplyScalar(H),T.groundColor.copy(F.groundColor).multiplyScalar(H),n.hemi[g]=T,g++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=m,n.ambient[2]=f;let O=n.hash;(O.directionalLength!==M||O.pointLength!==b||O.spotLength!==E||O.rectAreaLength!==S||O.hemiLength!==g||O.numDirectionalShadows!==R||O.numPointShadows!==x||O.numSpotShadows!==y||O.numSpotMaps!==C||O.numLightProbes!==N)&&(n.directional.length=M,n.spot.length=E,n.rectArea.length=S,n.point.length=b,n.hemi.length=g,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+C-D,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=N,O.directionalLength=M,O.pointLength=b,O.spotLength=E,O.rectAreaLength=S,O.hemiLength=g,O.numDirectionalShadows=R,O.numPointShadows=x,O.numSpotShadows=y,O.numSpotMaps=C,O.numLightProbes=N,n.version=Q2++)}function l(c,d){let m=0,f=0,M=0,b=0,E=0,S=d.matrixWorldInverse;for(let g=0,R=c.length;g<R;g++){let x=c[g];if(x.isDirectionalLight){let y=n.directional[m];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(S),m++}else if(x.isSpotLight){let y=n.spot[M];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(S),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(S),M++}else if(x.isRectAreaLight){let y=n.rectArea[b];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(S),o.identity(),r.copy(x.matrixWorld),r.premultiply(S),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),b++}else if(x.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(S),f++}else if(x.isHemisphereLight){let y=n.hemi[E];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(S),E++}}}return{setup:a,setupView:l,state:n}}function bu(i){let t=new eg(i),e=[],n=[];function s(d){c.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ng(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new bu(i),t.set(s,[a])):r>=o.length?(a=new bu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ig=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sg=`uniform sampler2D shadow_pass;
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
}`;function rg(i,t,e){let n=new $s,s=new Tt,r=new Tt,o=new Be,a=new xa({depthPacking:Uf}),l=new _a,c={},d=e.maxTextureSize,m={[Si]:yn,[yn]:Si,[li]:li},f=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:ig,fragmentShader:sg}),M=f.clone();M.defines.HORIZONTAL_PASS=1;let b=new Te;b.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new Re(b,f),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ml;let g=this.type;this.render=function(D,N,O){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||D.length===0)return;let A=i.getRenderTarget(),I=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Ai),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let H=g!==ci&&this.type===ci,P=g===ci&&this.type!==ci;for(let z=0,T=D.length;z<T;z++){let u=D[z],p=u.shadow;if(p===void 0){console.warn("THREE.WebGLShadowMap:",u,"has no shadow.");continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;s.copy(p.mapSize);let h=p.getFrameExtents();if(s.multiply(h),r.copy(p.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/h.x),s.x=r.x*h.x,p.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/h.y),s.y=r.y*h.y,p.mapSize.y=r.y)),p.map===null||H===!0||P===!0){let v=this.type!==ci?{minFilter:Sn,magFilter:Sn}:{};p.map!==null&&p.map.dispose(),p.map=new oi(s.x,s.y,v),p.map.texture.name=u.name+".shadowMap",p.camera.updateProjectionMatrix()}i.setRenderTarget(p.map),i.clear();let _=p.getViewportCount();for(let v=0;v<_;v++){let w=p.getViewport(v);o.set(r.x*w.x,r.y*w.y,r.x*w.z,r.y*w.w),X.viewport(o),p.updateMatrices(u,v),n=p.getFrustum(),y(N,O,p.camera,u,this.type)}p.isPointLightShadow!==!0&&this.type===ci&&R(p,O),p.needsUpdate=!1}g=this.type,S.needsUpdate=!1,i.setRenderTarget(A,I,F)};function R(D,N){let O=t.update(E);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,M.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,M.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new oi(s.x,s.y)),f.uniforms.shadow_pass.value=D.map.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(N,null,O,f,E,null),M.uniforms.shadow_pass.value=D.mapPass.texture,M.uniforms.resolution.value=D.mapSize,M.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(N,null,O,M,E,null)}function x(D,N,O,A){let I=null,F=O.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(F!==void 0)I=F;else if(I=O.isPointLight===!0?l:a,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){let X=I.uuid,H=N.uuid,P=c[X];P===void 0&&(P={},c[X]=P);let z=P[H];z===void 0&&(z=I.clone(),P[H]=z,N.addEventListener("dispose",C)),I=z}if(I.visible=N.visible,I.wireframe=N.wireframe,A===ci?I.side=N.shadowSide!==null?N.shadowSide:N.side:I.side=N.shadowSide!==null?N.shadowSide:m[N.side],I.alphaMap=N.alphaMap,I.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,I.map=N.map,I.clipShadows=N.clipShadows,I.clippingPlanes=N.clippingPlanes,I.clipIntersection=N.clipIntersection,I.displacementMap=N.displacementMap,I.displacementScale=N.displacementScale,I.displacementBias=N.displacementBias,I.wireframeLinewidth=N.wireframeLinewidth,I.linewidth=N.linewidth,O.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let X=i.properties.get(I);X.light=O}return I}function y(D,N,O,A,I){if(D.visible===!1)return;if(D.layers.test(N.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&I===ci)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,D.matrixWorld);let H=t.update(D),P=D.material;if(Array.isArray(P)){let z=H.groups;for(let T=0,u=z.length;T<u;T++){let p=z[T],h=P[p.materialIndex];if(h&&h.visible){let _=x(D,h,A,I);D.onBeforeShadow(i,D,N,O,H,_,p),i.renderBufferDirect(O,null,H,_,D,p),D.onAfterShadow(i,D,N,O,H,_,p)}}}else if(P.visible){let z=x(D,P,A,I);D.onBeforeShadow(i,D,N,O,H,z,null),i.renderBufferDirect(O,null,H,z,D,null),D.onAfterShadow(i,D,N,O,H,z,null)}}let X=D.children;for(let H=0,P=X.length;H<P;H++)y(X[H],N,O,A,I)}function C(D){D.target.removeEventListener("dispose",C);for(let O in c){let A=c[O],I=D.target.uuid;I in A&&(A[I].dispose(),delete A[I])}}}var og={[Ra]:Ia,[Pa]:Ua,[Da]:Na,[os]:La,[Ia]:Ra,[Ua]:Pa,[Na]:Da,[La]:os};function ag(i,t){function e(){let j=!1,St=new Be,At=null,Ot=new Be(0,0,0,0);return{setMask:function(vt){At!==vt&&!j&&(i.colorMask(vt,vt,vt,vt),At=vt)},setLocked:function(vt){j=vt},setClear:function(vt,mt,Vt,se,Ce){Ce===!0&&(vt*=se,mt*=se,Vt*=se),St.set(vt,mt,Vt,se),Ot.equals(St)===!1&&(i.clearColor(vt,mt,Vt,se),Ot.copy(St))},reset:function(){j=!1,At=null,Ot.set(-1,0,0,0)}}}function n(){let j=!1,St=!1,At=null,Ot=null,vt=null;return{setReversed:function(mt){if(St!==mt){let Vt=t.get("EXT_clip_control");mt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),St=mt;let se=vt;vt=null,this.setClear(se)}},getReversed:function(){return St},setTest:function(mt){mt?$(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(mt){At!==mt&&!j&&(i.depthMask(mt),At=mt)},setFunc:function(mt){if(St&&(mt=og[mt]),Ot!==mt){switch(mt){case Ra:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case Pa:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case La:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ot=mt}},setLocked:function(mt){j=mt},setClear:function(mt){vt!==mt&&(St&&(mt=1-mt),i.clearDepth(mt),vt=mt)},reset:function(){j=!1,At=null,Ot=null,vt=null,St=!1}}}function s(){let j=!1,St=null,At=null,Ot=null,vt=null,mt=null,Vt=null,se=null,Ce=null;return{setTest:function(ye){j||(ye?$(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(ye){St!==ye&&!j&&(i.stencilMask(ye),St=ye)},setFunc:function(ye,mi,ii){(At!==ye||Ot!==mi||vt!==ii)&&(i.stencilFunc(ye,mi,ii),At=ye,Ot=mi,vt=ii)},setOp:function(ye,mi,ii){(mt!==ye||Vt!==mi||se!==ii)&&(i.stencilOp(ye,mi,ii),mt=ye,Vt=mi,se=ii)},setLocked:function(ye){j=ye},setClear:function(ye){Ce!==ye&&(i.clearStencil(ye),Ce=ye)},reset:function(){j=!1,St=null,At=null,Ot=null,vt=null,mt=null,Vt=null,se=null,Ce=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,d={},m={},f=new WeakMap,M=[],b=null,E=!1,S=null,g=null,R=null,x=null,y=null,C=null,D=null,N=new Kt(0,0,0),O=0,A=!1,I=null,F=null,X=null,H=null,P=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,u=0,p=i.getParameter(i.VERSION);p.indexOf("WebGL")!==-1?(u=parseFloat(/^WebGL (\d)/.exec(p)[1]),T=u>=1):p.indexOf("OpenGL ES")!==-1&&(u=parseFloat(/^OpenGL ES (\d)/.exec(p)[1]),T=u>=2);let h=null,_={},v=i.getParameter(i.SCISSOR_BOX),w=i.getParameter(i.VIEWPORT),U=new Be().fromArray(v),B=new Be().fromArray(w);function Z(j,St,At,Ot){let vt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(j,mt),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<At;Vt++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,Ot,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(St+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return mt}let G={};G[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(os),lt(!1),at(bl),$(i.CULL_FACE),dt(Ai);function $(j){d[j]!==!0&&(i.enable(j),d[j]=!0)}function nt(j){d[j]!==!1&&(i.disable(j),d[j]=!1)}function ot(j,St){return m[j]!==St?(i.bindFramebuffer(j,St),m[j]=St,j===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=St),j===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=St),!0):!1}function xt(j,St){let At=M,Ot=!1;if(j){At=f.get(St),At===void 0&&(At=[],f.set(St,At));let vt=j.textures;if(At.length!==vt.length||At[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Vt=vt.length;mt<Vt;mt++)At[mt]=i.COLOR_ATTACHMENT0+mt;At.length=vt.length,Ot=!0}}else At[0]!==i.BACK&&(At[0]=i.BACK,Ot=!0);Ot&&i.drawBuffers(At)}function Nt(j){return b!==j?(i.useProgram(j),b=j,!0):!1}let Xt={[zi]:i.FUNC_ADD,[of]:i.FUNC_SUBTRACT,[af]:i.FUNC_REVERSE_SUBTRACT};Xt[cf]=i.MIN,Xt[lf]=i.MAX;let q={[hf]:i.ZERO,[ff]:i.ONE,[uf]:i.SRC_COLOR,[Ko]:i.SRC_ALPHA,[_f]:i.SRC_ALPHA_SATURATE,[gf]:i.DST_COLOR,[pf]:i.DST_ALPHA,[df]:i.ONE_MINUS_SRC_COLOR,[Qo]:i.ONE_MINUS_SRC_ALPHA,[xf]:i.ONE_MINUS_DST_COLOR,[mf]:i.ONE_MINUS_DST_ALPHA,[yf]:i.CONSTANT_COLOR,[vf]:i.ONE_MINUS_CONSTANT_COLOR,[bf]:i.CONSTANT_ALPHA,[Mf]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(j,St,At,Ot,vt,mt,Vt,se,Ce,ye){if(j===Ai){E===!0&&(nt(i.BLEND),E=!1);return}if(E===!1&&($(i.BLEND),E=!0),j!==rf){if(j!==S||ye!==A){if((g!==zi||y!==zi)&&(i.blendEquation(i.FUNC_ADD),g=zi,y=zi),ye)switch(j){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFunc(i.ONE,i.ONE);break;case Sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}R=null,x=null,C=null,D=null,N.set(0,0,0),O=0,S=j,A=ye}return}vt=vt||St,mt=mt||At,Vt=Vt||Ot,(St!==g||vt!==y)&&(i.blendEquationSeparate(Xt[St],Xt[vt]),g=St,y=vt),(At!==R||Ot!==x||mt!==C||Vt!==D)&&(i.blendFuncSeparate(q[At],q[Ot],q[mt],q[Vt]),R=At,x=Ot,C=mt,D=Vt),(se.equals(N)===!1||Ce!==O)&&(i.blendColor(se.r,se.g,se.b,Ce),N.copy(se),O=Ce),S=j,A=!1}function ft(j,St){j.side===li?nt(i.CULL_FACE):$(i.CULL_FACE);let At=j.side===yn;St&&(At=!At),lt(At),j.blending===rs&&j.transparent===!1?dt(Ai):dt(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);let Ot=j.stencilWrite;a.setTest(Ot),Ot&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),_t(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(j){I!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),I=j)}function at(j){j!==ef?($(i.CULL_FACE),j!==F&&(j===bl?i.cullFace(i.BACK):j===nf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),F=j}function wt(j){j!==X&&(T&&i.lineWidth(j),X=j)}function _t(j,St,At){j?($(i.POLYGON_OFFSET_FILL),(H!==St||P!==At)&&(i.polygonOffset(St,At),H=St,P=At)):nt(i.POLYGON_OFFSET_FILL)}function ct(j){j?$(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function Et(j){j===void 0&&(j=i.TEXTURE0+z-1),h!==j&&(i.activeTexture(j),h=j)}function Ct(j,St,At){At===void 0&&(h===null?At=i.TEXTURE0+z-1:At=h);let Ot=_[At];Ot===void 0&&(Ot={type:void 0,texture:void 0},_[At]=Ot),(Ot.type!==j||Ot.texture!==St)&&(h!==At&&(i.activeTexture(At),h=At),i.bindTexture(j,St||G[j]),Ot.type=j,Ot.texture=St)}function V(){let j=_[h];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function L(){try{i.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function et(){try{i.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function pt(){try{i.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function rt(){try{i.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function bt(){try{i.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function kt(){try{i.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Bt(){try{i.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function yt(){try{i.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Dt(j){U.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),U.copy(j))}function jt(j){B.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),B.copy(j))}function Wt(j,St){let At=c.get(St);At===void 0&&(At=new WeakMap,c.set(St,At));let Ot=At.get(j);Ot===void 0&&(Ot=i.getUniformBlockIndex(St,j.name),At.set(j,Ot))}function It(j,St){let Ot=c.get(St).get(j);l.get(St)!==Ot&&(i.uniformBlockBinding(St,Ot,j.__bindingPointIndex),l.set(St,Ot))}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},h=null,_={},m={},f=new WeakMap,M=[],b=null,E=!1,S=null,g=null,R=null,x=null,y=null,C=null,D=null,N=new Kt(0,0,0),O=0,A=!1,I=null,F=null,X=null,H=null,P=null,U.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:nt,bindFramebuffer:ot,drawBuffers:xt,useProgram:Nt,setBlending:dt,setMaterial:ft,setFlipSided:lt,setCullFace:at,setLineWidth:wt,setPolygonOffset:_t,setScissorTest:ct,activeTexture:Et,bindTexture:Ct,unbindTexture:V,compressedTexImage2D:L,compressedTexImage3D:K,texImage2D:Bt,texImage3D:yt,updateUBOMapping:Wt,uniformBlockBinding:It,texStorage2D:bt,texStorage3D:kt,texSubImage2D:et,texSubImage3D:pt,compressedTexSubImage2D:rt,compressedTexSubImage3D:Ut,scissor:Dt,viewport:jt,reset:re}}function cg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,d=new WeakMap,m,f=new WeakMap,M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(V,L){return M?new OffscreenCanvas(V,L):Dr("canvas")}function E(V,L,K){let et=1,pt=Ct(V);if((pt.width>K||pt.height>K)&&(et=K/Math.max(pt.width,pt.height)),et<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let rt=Math.floor(et*pt.width),Ut=Math.floor(et*pt.height);m===void 0&&(m=b(rt,Ut));let bt=L?b(rt,Ut):m;return bt.width=rt,bt.height=Ut,bt.getContext("2d").drawImage(V,0,0,rt,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+rt+"x"+Ut+")."),bt}else return"data"in V&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),V;return V}function S(V){return V.generateMipmaps}function g(V){i.generateMipmap(V)}function R(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(V,L,K,et,pt=!1){if(V!==null){if(i[V]!==void 0)return i[V];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let rt=L;if(L===i.RED&&(K===i.FLOAT&&(rt=i.R32F),K===i.HALF_FLOAT&&(rt=i.R16F),K===i.UNSIGNED_BYTE&&(rt=i.R8)),L===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(rt=i.R8UI),K===i.UNSIGNED_SHORT&&(rt=i.R16UI),K===i.UNSIGNED_INT&&(rt=i.R32UI),K===i.BYTE&&(rt=i.R8I),K===i.SHORT&&(rt=i.R16I),K===i.INT&&(rt=i.R32I)),L===i.RG&&(K===i.FLOAT&&(rt=i.RG32F),K===i.HALF_FLOAT&&(rt=i.RG16F),K===i.UNSIGNED_BYTE&&(rt=i.RG8)),L===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(rt=i.RG8UI),K===i.UNSIGNED_SHORT&&(rt=i.RG16UI),K===i.UNSIGNED_INT&&(rt=i.RG32UI),K===i.BYTE&&(rt=i.RG8I),K===i.SHORT&&(rt=i.RG16I),K===i.INT&&(rt=i.RG32I)),L===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),K===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),K===i.UNSIGNED_INT&&(rt=i.RGB32UI),K===i.BYTE&&(rt=i.RGB8I),K===i.SHORT&&(rt=i.RGB16I),K===i.INT&&(rt=i.RGB32I)),L===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),K===i.UNSIGNED_INT&&(rt=i.RGBA32UI),K===i.BYTE&&(rt=i.RGBA8I),K===i.SHORT&&(rt=i.RGBA16I),K===i.INT&&(rt=i.RGBA32I)),L===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),L===i.RGBA){let Ut=pt?Ir:pe.getTransfer(et);K===i.FLOAT&&(rt=i.RGBA32F),K===i.HALF_FLOAT&&(rt=i.RGBA16F),K===i.UNSIGNED_BYTE&&(rt=Ut===Me?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function y(V,L){let K;return V?L===null||L===qi||L===nr?K=i.DEPTH24_STENCIL8:L===ti?K=i.DEPTH32F_STENCIL8:L===tr&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===qi||L===nr?K=i.DEPTH_COMPONENT24:L===ti?K=i.DEPTH_COMPONENT32F:L===tr&&(K=i.DEPTH_COMPONENT16),K}function C(V,L){return S(V)===!0||V.isFramebufferTexture&&V.minFilter!==Sn&&V.minFilter!==Ln?Math.log2(Math.max(L.width,L.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?L.mipmaps.length:1}function D(V){let L=V.target;L.removeEventListener("dispose",D),O(L),L.isVideoTexture&&d.delete(L)}function N(V){let L=V.target;L.removeEventListener("dispose",N),I(L)}function O(V){let L=n.get(V);if(L.__webglInit===void 0)return;let K=V.source,et=f.get(K);if(et){let pt=et[L.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&A(V),Object.keys(et).length===0&&f.delete(K)}n.remove(V)}function A(V){let L=n.get(V);i.deleteTexture(L.__webglTexture);let K=V.source,et=f.get(K);delete et[L.__cacheKey],o.memory.textures--}function I(V){let L=n.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),n.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(L.__webglFramebuffer[et]))for(let pt=0;pt<L.__webglFramebuffer[et].length;pt++)i.deleteFramebuffer(L.__webglFramebuffer[et][pt]);else i.deleteFramebuffer(L.__webglFramebuffer[et]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[et])}else{if(Array.isArray(L.__webglFramebuffer))for(let et=0;et<L.__webglFramebuffer.length;et++)i.deleteFramebuffer(L.__webglFramebuffer[et]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let et=0;et<L.__webglColorRenderbuffer.length;et++)L.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[et]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let K=V.textures;for(let et=0,pt=K.length;et<pt;et++){let rt=n.get(K[et]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove(K[et])}n.remove(V)}let F=0;function X(){F=0}function H(){let V=F;return V>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+s.maxTextures),F+=1,V}function P(V){let L=[];return L.push(V.wrapS),L.push(V.wrapT),L.push(V.wrapR||0),L.push(V.magFilter),L.push(V.minFilter),L.push(V.anisotropy),L.push(V.internalFormat),L.push(V.format),L.push(V.type),L.push(V.generateMipmaps),L.push(V.premultiplyAlpha),L.push(V.flipY),L.push(V.unpackAlignment),L.push(V.colorSpace),L.join()}function z(V,L){let K=n.get(V);if(V.isVideoTexture&&ct(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&K.__version!==V.version){let et=V.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(K,V,L);return}}else V.isExternalTexture&&(K.__webglTexture=V.sourceTexture?V.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+L)}function T(V,L){let K=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&K.__version!==V.version){G(K,V,L);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+L)}function u(V,L){let K=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&K.__version!==V.version){G(K,V,L);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+L)}function p(V,L){let K=n.get(V);if(V.version>0&&K.__version!==V.version){$(K,V,L);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+L)}let h={[ta]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[ea]:i.MIRRORED_REPEAT},_={[Sn]:i.NEAREST,[Df]:i.NEAREST_MIPMAP_NEAREST,[oo]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[za]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},v={[Ff]:i.NEVER,[Gf]:i.ALWAYS,[Of]:i.LESS,[Nl]:i.LEQUAL,[zf]:i.EQUAL,[Vf]:i.GEQUAL,[kf]:i.GREATER,[Bf]:i.NOTEQUAL};function w(V,L){if(L.type===ti&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===Ln||L.magFilter===za||L.magFilter===oo||L.magFilter===Xi||L.minFilter===Ln||L.minFilter===za||L.minFilter===oo||L.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(V,i.TEXTURE_WRAP_S,h[L.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,h[L.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,h[L.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,_[L.magFilter]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,_[L.minFilter]),L.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,v[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Sn||L.minFilter!==oo&&L.minFilter!==Xi||L.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(V,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function U(V,L){let K=!1;V.__webglInit===void 0&&(V.__webglInit=!0,L.addEventListener("dispose",D));let et=L.source,pt=f.get(et);pt===void 0&&(pt={},f.set(et,pt));let rt=P(L);if(rt!==V.__cacheKey){pt[rt]===void 0&&(pt[rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),pt[rt].usedTimes++;let Ut=pt[V.__cacheKey];Ut!==void 0&&(pt[V.__cacheKey].usedTimes--,Ut.usedTimes===0&&A(L)),V.__cacheKey=rt,V.__webglTexture=pt[rt].texture}return K}function B(V,L,K){return Math.floor(Math.floor(V/K)/L)}function Z(V,L,K,et){let rt=V.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,K,et,L.data);else{rt.sort((yt,Dt)=>yt.start-Dt.start);let Ut=0;for(let yt=1;yt<rt.length;yt++){let Dt=rt[Ut],jt=rt[yt],Wt=Dt.start+Dt.count,It=B(jt.start,L.width,4),re=B(Dt.start,L.width,4);jt.start<=Wt+1&&It===re&&B(jt.start+jt.count-1,L.width,4)===It?Dt.count=Math.max(Dt.count,jt.start+jt.count-Dt.start):(++Ut,rt[Ut]=jt)}rt.length=Ut+1;let bt=i.getParameter(i.UNPACK_ROW_LENGTH),kt=i.getParameter(i.UNPACK_SKIP_PIXELS),Bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let yt=0,Dt=rt.length;yt<Dt;yt++){let jt=rt[yt],Wt=Math.floor(jt.start/4),It=Math.ceil(jt.count/4),re=Wt%L.width,j=Math.floor(Wt/L.width),St=It,At=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,re),i.pixelStorei(i.UNPACK_SKIP_ROWS,j),e.texSubImage2D(i.TEXTURE_2D,0,re,j,St,At,K,et,L.data)}V.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,bt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Bt)}}function G(V,L,K){let et=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(et=i.TEXTURE_3D);let pt=U(V,L),rt=L.source;e.bindTexture(et,V.__webglTexture,i.TEXTURE0+K);let Ut=n.get(rt);if(rt.version!==Ut.__version||pt===!0){e.activeTexture(i.TEXTURE0+K);let bt=pe.getPrimaries(pe.workingColorSpace),kt=L.colorSpace===Ri?null:pe.getPrimaries(L.colorSpace),Bt=L.colorSpace===Ri||bt===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let yt=E(L.image,!1,s.maxTextureSize);yt=Et(L,yt);let Dt=r.convert(L.format,L.colorSpace),jt=r.convert(L.type),Wt=x(L.internalFormat,Dt,jt,L.colorSpace,L.isVideoTexture);w(et,L);let It,re=L.mipmaps,j=L.isVideoTexture!==!0,St=Ut.__version===void 0||pt===!0,At=rt.dataReady,Ot=C(L,yt);if(L.isDepthTexture)Wt=y(L.format===ir,L.type),St&&(j?e.texStorage2D(i.TEXTURE_2D,1,Wt,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,Wt,yt.width,yt.height,0,Dt,jt,null));else if(L.isDataTexture)if(re.length>0){j&&St&&e.texStorage2D(i.TEXTURE_2D,Ot,Wt,re[0].width,re[0].height);for(let vt=0,mt=re.length;vt<mt;vt++)It=re[vt],j?At&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,It.width,It.height,Dt,jt,It.data):e.texImage2D(i.TEXTURE_2D,vt,Wt,It.width,It.height,0,Dt,jt,It.data);L.generateMipmaps=!1}else j?(St&&e.texStorage2D(i.TEXTURE_2D,Ot,Wt,yt.width,yt.height),At&&Z(L,yt,Dt,jt)):e.texImage2D(i.TEXTURE_2D,0,Wt,yt.width,yt.height,0,Dt,jt,yt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){j&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,Wt,re[0].width,re[0].height,yt.depth);for(let vt=0,mt=re.length;vt<mt;vt++)if(It=re[vt],L.format!==Tn)if(Dt!==null)if(j){if(At)if(L.layerUpdates.size>0){let Vt=Hl(It.width,It.height,L.format,L.type);for(let se of L.layerUpdates){let Ce=It.data.subarray(se*Vt/It.data.BYTES_PER_ELEMENT,(se+1)*Vt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,se,It.width,It.height,1,Dt,Ce)}L.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,It.width,It.height,yt.depth,Dt,It.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,Wt,It.width,It.height,yt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,It.width,It.height,yt.depth,Dt,jt,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,Wt,It.width,It.height,yt.depth,0,Dt,jt,It.data)}else{j&&St&&e.texStorage2D(i.TEXTURE_2D,Ot,Wt,re[0].width,re[0].height);for(let vt=0,mt=re.length;vt<mt;vt++)It=re[vt],L.format!==Tn?Dt!==null?j?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,It.width,It.height,Dt,It.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,Wt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?At&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,It.width,It.height,Dt,jt,It.data):e.texImage2D(i.TEXTURE_2D,vt,Wt,It.width,It.height,0,Dt,jt,It.data)}else if(L.isDataArrayTexture)if(j){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,Wt,yt.width,yt.height,yt.depth),At)if(L.layerUpdates.size>0){let vt=Hl(yt.width,yt.height,L.format,L.type);for(let mt of L.layerUpdates){let Vt=yt.data.subarray(mt*vt/yt.data.BYTES_PER_ELEMENT,(mt+1)*vt/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,yt.width,yt.height,1,Dt,jt,Vt)}L.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Dt,jt,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,yt.width,yt.height,yt.depth,0,Dt,jt,yt.data);else if(L.isData3DTexture)j?(St&&e.texStorage3D(i.TEXTURE_3D,Ot,Wt,yt.width,yt.height,yt.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Dt,jt,yt.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,yt.width,yt.height,yt.depth,0,Dt,jt,yt.data);else if(L.isFramebufferTexture){if(St)if(j)e.texStorage2D(i.TEXTURE_2D,Ot,Wt,yt.width,yt.height);else{let vt=yt.width,mt=yt.height;for(let Vt=0;Vt<Ot;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,Wt,vt,mt,0,Dt,jt,null),vt>>=1,mt>>=1}}else if(re.length>0){if(j&&St){let vt=Ct(re[0]);e.texStorage2D(i.TEXTURE_2D,Ot,Wt,vt.width,vt.height)}for(let vt=0,mt=re.length;vt<mt;vt++)It=re[vt],j?At&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Dt,jt,It):e.texImage2D(i.TEXTURE_2D,vt,Wt,Dt,jt,It);L.generateMipmaps=!1}else if(j){if(St){let vt=Ct(yt);e.texStorage2D(i.TEXTURE_2D,Ot,Wt,vt.width,vt.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,jt,yt)}else e.texImage2D(i.TEXTURE_2D,0,Wt,Dt,jt,yt);S(L)&&g(et),Ut.__version=rt.version,L.onUpdate&&L.onUpdate(L)}V.__version=L.version}function $(V,L,K){if(L.image.length!==6)return;let et=U(V,L),pt=L.source;e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+K);let rt=n.get(pt);if(pt.version!==rt.__version||et===!0){e.activeTexture(i.TEXTURE0+K);let Ut=pe.getPrimaries(pe.workingColorSpace),bt=L.colorSpace===Ri?null:pe.getPrimaries(L.colorSpace),kt=L.colorSpace===Ri||Ut===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let Bt=L.isCompressedTexture||L.image[0].isCompressedTexture,yt=L.image[0]&&L.image[0].isDataTexture,Dt=[];for(let mt=0;mt<6;mt++)!Bt&&!yt?Dt[mt]=E(L.image[mt],!0,s.maxCubemapSize):Dt[mt]=yt?L.image[mt].image:L.image[mt],Dt[mt]=Et(L,Dt[mt]);let jt=Dt[0],Wt=r.convert(L.format,L.colorSpace),It=r.convert(L.type),re=x(L.internalFormat,Wt,It,L.colorSpace),j=L.isVideoTexture!==!0,St=rt.__version===void 0||et===!0,At=pt.dataReady,Ot=C(L,jt);w(i.TEXTURE_CUBE_MAP,L);let vt;if(Bt){j&&St&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,re,jt.width,jt.height);for(let mt=0;mt<6;mt++){vt=Dt[mt].mipmaps;for(let Vt=0;Vt<vt.length;Vt++){let se=vt[Vt];L.format!==Tn?Wt!==null?j?At&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt,0,0,se.width,se.height,Wt,se.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt,re,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt,0,0,se.width,se.height,Wt,It,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt,re,se.width,se.height,0,Wt,It,se.data)}}}else{if(vt=L.mipmaps,j&&St){vt.length>0&&Ot++;let mt=Ct(Dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,re,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(yt){j?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Dt[mt].width,Dt[mt].height,Wt,It,Dt[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,re,Dt[mt].width,Dt[mt].height,0,Wt,It,Dt[mt].data);for(let Vt=0;Vt<vt.length;Vt++){let Ce=vt[Vt].image[mt].image;j?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt+1,0,0,Ce.width,Ce.height,Wt,It,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt+1,re,Ce.width,Ce.height,0,Wt,It,Ce.data)}}else{j?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Wt,It,Dt[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,re,Wt,It,Dt[mt]);for(let Vt=0;Vt<vt.length;Vt++){let se=vt[Vt];j?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt+1,0,0,Wt,It,se.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt+1,re,Wt,It,se.image[mt])}}}S(L)&&g(i.TEXTURE_CUBE_MAP),rt.__version=pt.version,L.onUpdate&&L.onUpdate(L)}V.__version=L.version}function nt(V,L,K,et,pt,rt){let Ut=r.convert(K.format,K.colorSpace),bt=r.convert(K.type),kt=x(K.internalFormat,Ut,bt,K.colorSpace),Bt=n.get(L),yt=n.get(K);if(yt.__renderTarget=L,!Bt.__hasExternalTextures){let Dt=Math.max(1,L.width>>rt),jt=Math.max(1,L.height>>rt);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,rt,kt,Dt,jt,L.depth,0,Ut,bt,null):e.texImage2D(pt,rt,kt,Dt,jt,0,Ut,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,V),_t(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,pt,yt.__webglTexture,0,wt(L)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,pt,yt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(V,L,K){if(i.bindRenderbuffer(i.RENDERBUFFER,V),L.depthBuffer){let et=L.depthTexture,pt=et&&et.isDepthTexture?et.type:null,rt=y(L.stencilBuffer,pt),Ut=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=wt(L);_t(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,rt,L.width,L.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,rt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,rt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,V)}else{let et=L.textures;for(let pt=0;pt<et.length;pt++){let rt=et[pt],Ut=r.convert(rt.format,rt.colorSpace),bt=r.convert(rt.type),kt=x(rt.internalFormat,Ut,bt,rt.colorSpace),Bt=wt(L);K&&_t(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,kt,L.width,L.height):_t(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt,kt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,kt,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(V,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,V),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=n.get(L.depthTexture);et.__renderTarget=L,(!et.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),z(L.depthTexture,0);let pt=et.__webglTexture,rt=wt(L);if(L.depthTexture.format===Ws)_t(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0);else if(L.depthTexture.format===ir)_t(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function Nt(V){let L=n.get(V),K=V.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==V.depthTexture){let et=V.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),et){let pt=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,et.removeEventListener("dispose",pt)};et.addEventListener("dispose",pt),L.__depthDisposeCallback=pt}L.__boundDepthTexture=et}if(V.depthTexture&&!L.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let et=V.texture.mipmaps;et&&et.length>0?xt(L.__webglFramebuffer[0],V):xt(L.__webglFramebuffer,V)}else if(K){L.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[et]),L.__webglDepthbuffer[et]===void 0)L.__webglDepthbuffer[et]=i.createRenderbuffer(),ot(L.__webglDepthbuffer[et],V,!1);else{let pt=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=L.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,rt)}}else{let et=V.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),ot(L.__webglDepthbuffer,V,!1);else{let pt=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,rt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(V,L,K){let et=n.get(V);L!==void 0&&nt(et.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Nt(V)}function q(V){let L=V.texture,K=n.get(V),et=n.get(L);V.addEventListener("dispose",N);let pt=V.textures,rt=V.isWebGLCubeRenderTarget===!0,Ut=pt.length>1;if(Ut||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=L.version,o.memory.textures++),rt){K.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(L.mipmaps&&L.mipmaps.length>0){K.__webglFramebuffer[bt]=[];for(let kt=0;kt<L.mipmaps.length;kt++)K.__webglFramebuffer[bt][kt]=i.createFramebuffer()}else K.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){K.__webglFramebuffer=[];for(let bt=0;bt<L.mipmaps.length;bt++)K.__webglFramebuffer[bt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let bt=0,kt=pt.length;bt<kt;bt++){let Bt=n.get(pt[bt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(V.samples>0&&_t(V)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let bt=0;bt<pt.length;bt++){let kt=pt[bt];K.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[bt]);let Bt=r.convert(kt.format,kt.colorSpace),yt=r.convert(kt.type),Dt=x(kt.internalFormat,Bt,yt,kt.colorSpace,V.isXRRenderTarget===!0),jt=wt(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,Dt,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,K.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(K.__webglDepthRenderbuffer,V,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),w(i.TEXTURE_CUBE_MAP,L);for(let bt=0;bt<6;bt++)if(L.mipmaps&&L.mipmaps.length>0)for(let kt=0;kt<L.mipmaps.length;kt++)nt(K.__webglFramebuffer[bt][kt],V,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,kt);else nt(K.__webglFramebuffer[bt],V,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);S(L)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let bt=0,kt=pt.length;bt<kt;bt++){let Bt=pt[bt],yt=n.get(Bt),Dt=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Dt=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Dt,yt.__webglTexture),w(Dt,Bt),nt(K.__webglFramebuffer,V,Bt,i.COLOR_ATTACHMENT0+bt,Dt,0),S(Bt)&&g(Dt)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(bt=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,et.__webglTexture),w(bt,L),L.mipmaps&&L.mipmaps.length>0)for(let kt=0;kt<L.mipmaps.length;kt++)nt(K.__webglFramebuffer[kt],V,L,i.COLOR_ATTACHMENT0,bt,kt);else nt(K.__webglFramebuffer,V,L,i.COLOR_ATTACHMENT0,bt,0);S(L)&&g(bt),e.unbindTexture()}V.depthBuffer&&Nt(V)}function dt(V){let L=V.textures;for(let K=0,et=L.length;K<et;K++){let pt=L[K];if(S(pt)){let rt=R(V),Ut=n.get(pt).__webglTexture;e.bindTexture(rt,Ut),g(rt),e.unbindTexture()}}}let ft=[],lt=[];function at(V){if(V.samples>0){if(_t(V)===!1){let L=V.textures,K=V.width,et=V.height,pt=i.COLOR_BUFFER_BIT,rt=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(V),bt=L.length>1;if(bt)for(let Bt=0;Bt<L.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);let kt=V.texture.mipmaps;kt&&kt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Bt=0;Bt<L.length;Bt++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Bt]);let yt=n.get(L[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,K,et,0,0,K,et,pt,i.NEAREST),l===!0&&(ft.length=0,lt.length=0,ft.push(i.COLOR_ATTACHMENT0+Bt),V.depthBuffer&&V.resolveDepthBuffer===!1&&(ft.push(rt),lt.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Bt=0;Bt<L.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Bt]);let yt=n.get(L[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&l){let L=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function wt(V){return Math.min(s.maxSamples,V.samples)}function _t(V){let L=n.get(V);return V.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function ct(V){let L=o.render.frame;d.get(V)!==L&&(d.set(V,L),V.update())}function Et(V,L){let K=V.colorSpace,et=V.format,pt=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||K!==as&&K!==Ri&&(pe.getTransfer(K)===Me?(et!==Tn||pt!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),L}function Ct(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(c.width=V.naturalWidth||V.width,c.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(c.width=V.displayWidth,c.height=V.displayHeight):(c.width=V.width,c.height=V.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=X,this.setTexture2D=z,this.setTexture2DArray=T,this.setTexture3D=u,this.setTextureCube=p,this.rebindTextures=Xt,this.setupRenderTarget=q,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=_t}function lg(i,t){function e(n,s=Ri){let r,o=pe.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===Ba)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Va)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Il)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Al)return i.BYTE;if(n===Cl)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===ka)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===er)return i.HALF_FLOAT;if(n===Pl)return i.ALPHA;if(n===Dl)return i.RGB;if(n===Tn)return i.RGBA;if(n===Ws)return i.DEPTH_COMPONENT;if(n===ir)return i.DEPTH_STENCIL;if(n===Ga)return i.RED;if(n===Ha)return i.RED_INTEGER;if(n===Ll)return i.RG;if(n===Wa)return i.RG_INTEGER;if(n===Xa)return i.RGBA_INTEGER;if(n===ao||n===co||n===lo||n===ho)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Ya||n===Za||n===Ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===ja||n===Ka)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===ja)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qa||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc||n===fc||n===uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qa)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dc||n===pc||n===mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===dc)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===xc||n===_c||n===yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var hg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fg=`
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

}`,nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new un({vertexShader:hg,fragmentShader:fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new eo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends Ti{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,m=null,f=null,M=null,b=null,E=typeof XRWebGLBinding<"u",S=new nh,g={},R=e.getContextAttributes(),x=null,y=null,C=[],D=[],N=new Tt,O=null,A=new Mn;A.viewport=new Be;let I=new Mn;I.viewport=new Be;let F=[A,I],X=new Ca,H=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let $=C[G];return $===void 0&&($=new Zs,C[G]=$),$.getTargetRaySpace()},this.getControllerGrip=function(G){let $=C[G];return $===void 0&&($=new Zs,C[G]=$),$.getGripSpace()},this.getHand=function(G){let $=C[G];return $===void 0&&($=new Zs,C[G]=$),$.getHandSpace()};function z(G){let $=D.indexOf(G.inputSource);if($===-1)return;let nt=C[$];nt!==void 0&&(nt.update(G.inputSource,G.frame,c||o),nt.dispatchEvent({type:G.type,data:G.inputSource}))}function T(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",T),s.removeEventListener("inputsourceschange",u);for(let G=0;G<C.length;G++){let $=D[G];$!==null&&(D[G]=null,C[G].disconnect($))}H=null,P=null,S.reset();for(let G in g)delete g[G];t.setRenderTarget(x),M=null,f=null,m=null,s=null,y=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(O),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:M},this.getBinding=function(){return m===null&&E&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",T),s.addEventListener("inputsourceschange",u),R.xrCompatible!==!0&&await e.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(N),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,ot=null,xt=null;R.depth&&(xt=R.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=R.stencil?ir:Ws,ot=R.stencil?nr:qi);let Nt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(Nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new oi(f.textureWidth,f.textureHeight,{format:Tn,type:Qn,depthTexture:new Wr(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let nt={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};M=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),y=new oi(M.framebufferWidth,M.framebufferHeight,{format:Tn,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function u(G){for(let $=0;$<G.removed.length;$++){let nt=G.removed[$],ot=D.indexOf(nt);ot>=0&&(D[ot]=null,C[ot].disconnect(nt))}for(let $=0;$<G.added.length;$++){let nt=G.added[$],ot=D.indexOf(nt);if(ot===-1){for(let Nt=0;Nt<C.length;Nt++)if(Nt>=D.length){D.push(nt),ot=Nt;break}else if(D[Nt]===null){D[Nt]=nt,ot=Nt;break}if(ot===-1)break}let xt=C[ot];xt&&xt.connect(nt)}}let p=new J,h=new J;function _(G,$,nt){p.setFromMatrixPosition($.matrixWorld),h.setFromMatrixPosition(nt.matrixWorld);let ot=p.distanceTo(h),xt=$.projectionMatrix.elements,Nt=nt.projectionMatrix.elements,Xt=xt[14]/(xt[10]-1),q=xt[14]/(xt[10]+1),dt=(xt[9]+1)/xt[5],ft=(xt[9]-1)/xt[5],lt=(xt[8]-1)/xt[0],at=(Nt[8]+1)/Nt[0],wt=Xt*lt,_t=Xt*at,ct=ot/(-lt+at),Et=ct*-lt;if($.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Et),G.translateZ(ct),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),xt[10]===-1)G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Ct=Xt+ct,V=q+ct,L=wt-Et,K=_t+(ot-Et),et=dt*q/V*Ct,pt=ft*q/V*Ct;G.projectionMatrix.makePerspective(L,K,et,pt,Ct,V),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function v(G,$){$===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices($.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let $=G.near,nt=G.far;S.texture!==null&&(S.depthNear>0&&($=S.depthNear),S.depthFar>0&&(nt=S.depthFar)),X.near=I.near=A.near=$,X.far=I.far=A.far=nt,(H!==X.near||P!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),H=X.near,P=X.far),X.layers.mask=G.layers.mask|6,A.layers.mask=X.layers.mask&3,I.layers.mask=X.layers.mask&5;let ot=G.parent,xt=X.cameras;v(X,ot);for(let Nt=0;Nt<xt.length;Nt++)v(xt[Nt],ot);xt.length===2?_(X,A,I):X.projectionMatrix.copy(A.projectionMatrix),w(G,X,ot)};function w(G,$,nt){nt===null?G.matrix.copy($.matrixWorld):(G.matrix.copy(nt.matrixWorld),G.matrix.invert(),G.matrix.multiply($.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Xs*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(f===null&&M===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=G)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(X)},this.getCameraTexture=function(G){return g[G]};let U=null;function B(G,$){if(d=$.getViewerPose(c||o),b=$,d!==null){let nt=d.views;M!==null&&(t.setRenderTargetFramebuffer(y,M.framebuffer),t.setRenderTarget(y));let ot=!1;nt.length!==X.cameras.length&&(X.cameras.length=0,ot=!0);for(let q=0;q<nt.length;q++){let dt=nt[q],ft=null;if(M!==null)ft=M.getViewport(dt);else{let at=m.getViewSubImage(f,dt);ft=at.viewport,q===0&&(t.setRenderTargetTextures(y,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(y))}let lt=F[q];lt===void 0&&(lt=new Mn,lt.layers.enable(q),lt.viewport=new Be,F[q]=lt),lt.matrix.fromArray(dt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(dt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(ft.x,ft.y,ft.width,ft.height),q===0&&(X.matrix.copy(lt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),ot===!0&&X.cameras.push(lt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){m=n.getBinding();let q=m.getDepthInformation(nt[0]);q&&q.isValid&&q.texture&&S.init(q,s.renderState)}if(xt&&xt.includes("camera-access")&&E){t.state.unbindTexture(),m=n.getBinding();for(let q=0;q<nt.length;q++){let dt=nt[q].camera;if(dt){let ft=g[dt];ft||(ft=new Xr,g[dt]=ft);let lt=m.getCameraImage(dt);ft.sourceTexture=lt}}}}for(let nt=0;nt<C.length;nt++){let ot=D[nt],xt=C[nt];ot!==null&&xt!==void 0&&xt.update(ot,$,c||o)}U&&U(G,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),b=null}let Z=new Mu;Z.setAnimationLoop(B),this.setAnimationLoop=function(G){U=G},this.dispose=function(){}}},ys=new sn,ug=new de;function dg(i,t){function e(S,g){S.matrixAutoUpdate===!0&&S.updateMatrix(),g.value.copy(S.matrix)}function n(S,g){g.color.getRGB(S.fogColor.value,kl(i)),g.isFog?(S.fogNear.value=g.near,S.fogFar.value=g.far):g.isFogExp2&&(S.fogDensity.value=g.density)}function s(S,g,R,x,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(S,g):g.isMeshToonMaterial?(r(S,g),m(S,g)):g.isMeshPhongMaterial?(r(S,g),d(S,g)):g.isMeshStandardMaterial?(r(S,g),f(S,g),g.isMeshPhysicalMaterial&&M(S,g,y)):g.isMeshMatcapMaterial?(r(S,g),b(S,g)):g.isMeshDepthMaterial?r(S,g):g.isMeshDistanceMaterial?(r(S,g),E(S,g)):g.isMeshNormalMaterial?r(S,g):g.isLineBasicMaterial?(o(S,g),g.isLineDashedMaterial&&a(S,g)):g.isPointsMaterial?l(S,g,R,x):g.isSpriteMaterial?c(S,g):g.isShadowMaterial?(S.color.value.copy(g.color),S.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(S,g){S.opacity.value=g.opacity,g.color&&S.diffuse.value.copy(g.color),g.emissive&&S.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(S.map.value=g.map,e(g.map,S.mapTransform)),g.alphaMap&&(S.alphaMap.value=g.alphaMap,e(g.alphaMap,S.alphaMapTransform)),g.bumpMap&&(S.bumpMap.value=g.bumpMap,e(g.bumpMap,S.bumpMapTransform),S.bumpScale.value=g.bumpScale,g.side===yn&&(S.bumpScale.value*=-1)),g.normalMap&&(S.normalMap.value=g.normalMap,e(g.normalMap,S.normalMapTransform),S.normalScale.value.copy(g.normalScale),g.side===yn&&S.normalScale.value.negate()),g.displacementMap&&(S.displacementMap.value=g.displacementMap,e(g.displacementMap,S.displacementMapTransform),S.displacementScale.value=g.displacementScale,S.displacementBias.value=g.displacementBias),g.emissiveMap&&(S.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,S.emissiveMapTransform)),g.specularMap&&(S.specularMap.value=g.specularMap,e(g.specularMap,S.specularMapTransform)),g.alphaTest>0&&(S.alphaTest.value=g.alphaTest);let R=t.get(g),x=R.envMap,y=R.envMapRotation;x&&(S.envMap.value=x,ys.copy(y),ys.x*=-1,ys.y*=-1,ys.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),S.envMapRotation.value.setFromMatrix4(ug.makeRotationFromEuler(ys)),S.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=g.reflectivity,S.ior.value=g.ior,S.refractionRatio.value=g.refractionRatio),g.lightMap&&(S.lightMap.value=g.lightMap,S.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,S.lightMapTransform)),g.aoMap&&(S.aoMap.value=g.aoMap,S.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,S.aoMapTransform))}function o(S,g){S.diffuse.value.copy(g.color),S.opacity.value=g.opacity,g.map&&(S.map.value=g.map,e(g.map,S.mapTransform))}function a(S,g){S.dashSize.value=g.dashSize,S.totalSize.value=g.dashSize+g.gapSize,S.scale.value=g.scale}function l(S,g,R,x){S.diffuse.value.copy(g.color),S.opacity.value=g.opacity,S.size.value=g.size*R,S.scale.value=x*.5,g.map&&(S.map.value=g.map,e(g.map,S.uvTransform)),g.alphaMap&&(S.alphaMap.value=g.alphaMap,e(g.alphaMap,S.alphaMapTransform)),g.alphaTest>0&&(S.alphaTest.value=g.alphaTest)}function c(S,g){S.diffuse.value.copy(g.color),S.opacity.value=g.opacity,S.rotation.value=g.rotation,g.map&&(S.map.value=g.map,e(g.map,S.mapTransform)),g.alphaMap&&(S.alphaMap.value=g.alphaMap,e(g.alphaMap,S.alphaMapTransform)),g.alphaTest>0&&(S.alphaTest.value=g.alphaTest)}function d(S,g){S.specular.value.copy(g.specular),S.shininess.value=Math.max(g.shininess,1e-4)}function m(S,g){g.gradientMap&&(S.gradientMap.value=g.gradientMap)}function f(S,g){S.metalness.value=g.metalness,g.metalnessMap&&(S.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,S.metalnessMapTransform)),S.roughness.value=g.roughness,g.roughnessMap&&(S.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,S.roughnessMapTransform)),g.envMap&&(S.envMapIntensity.value=g.envMapIntensity)}function M(S,g,R){S.ior.value=g.ior,g.sheen>0&&(S.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),S.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(S.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,S.sheenColorMapTransform)),g.sheenRoughnessMap&&(S.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,S.sheenRoughnessMapTransform))),g.clearcoat>0&&(S.clearcoat.value=g.clearcoat,S.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(S.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,S.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(S.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===yn&&S.clearcoatNormalScale.value.negate())),g.dispersion>0&&(S.dispersion.value=g.dispersion),g.iridescence>0&&(S.iridescence.value=g.iridescence,S.iridescenceIOR.value=g.iridescenceIOR,S.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(S.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,S.iridescenceMapTransform)),g.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),g.transmission>0&&(S.transmission.value=g.transmission,S.transmissionSamplerMap.value=R.texture,S.transmissionSamplerSize.value.set(R.width,R.height),g.transmissionMap&&(S.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,S.transmissionMapTransform)),S.thickness.value=g.thickness,g.thicknessMap&&(S.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=g.attenuationDistance,S.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(S.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(S.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=g.specularIntensity,S.specularColor.value.copy(g.specularColor),g.specularColorMap&&(S.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,S.specularColorMapTransform)),g.specularIntensityMap&&(S.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,g){g.matcap&&(S.matcap.value=g.matcap)}function E(S,g){let R=t.get(g).light;S.referencePosition.value.setFromMatrixPosition(R.matrixWorld),S.nearDistance.value=R.shadow.camera.near,S.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(R,x){let y=x.program;n.uniformBlockBinding(R,y)}function c(R,x){let y=s[R.id];y===void 0&&(b(R),y=d(R),s[R.id]=y,R.addEventListener("dispose",S));let C=x.program;n.updateUBOMapping(R,C);let D=t.render.frame;r[R.id]!==D&&(f(R),r[R.id]=D)}function d(R){let x=m();R.__bindingPointIndex=x;let y=i.createBuffer(),C=R.__size,D=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function m(){for(let R=0;R<a;R++)if(o.indexOf(R)===-1)return o.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(R){let x=s[R.id],y=R.uniforms,C=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let D=0,N=y.length;D<N;D++){let O=Array.isArray(y[D])?y[D]:[y[D]];for(let A=0,I=O.length;A<I;A++){let F=O[A];if(M(F,D,A,C)===!0){let X=F.__offset,H=Array.isArray(F.value)?F.value:[F.value],P=0;for(let z=0;z<H.length;z++){let T=H[z],u=E(T);typeof T=="number"||typeof T=="boolean"?(F.__data[0]=T,i.bufferSubData(i.UNIFORM_BUFFER,X+P,F.__data)):T.isMatrix3?(F.__data[0]=T.elements[0],F.__data[1]=T.elements[1],F.__data[2]=T.elements[2],F.__data[3]=0,F.__data[4]=T.elements[3],F.__data[5]=T.elements[4],F.__data[6]=T.elements[5],F.__data[7]=0,F.__data[8]=T.elements[6],F.__data[9]=T.elements[7],F.__data[10]=T.elements[8],F.__data[11]=0):(T.toArray(F.__data,P),P+=u.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function M(R,x,y,C){let D=R.value,N=x+"_"+y;if(C[N]===void 0)return typeof D=="number"||typeof D=="boolean"?C[N]=D:C[N]=D.clone(),!0;{let O=C[N];if(typeof D=="number"||typeof D=="boolean"){if(O!==D)return C[N]=D,!0}else if(O.equals(D)===!1)return O.copy(D),!0}return!1}function b(R){let x=R.uniforms,y=0,C=16;for(let N=0,O=x.length;N<O;N++){let A=Array.isArray(x[N])?x[N]:[x[N]];for(let I=0,F=A.length;I<F;I++){let X=A[I],H=Array.isArray(X.value)?X.value:[X.value];for(let P=0,z=H.length;P<z;P++){let T=H[P],u=E(T),p=y%C,h=p%u.boundary,_=p+h;y+=h,_!==0&&C-_<u.storage&&(y+=C-_),X.__data=new Float32Array(u.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=y,y+=u.storage}}}let D=y%C;return D>0&&(y+=C-D),R.__size=y,R.__cache={},this}function E(R){let x={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(x.boundary=4,x.storage=4):R.isVector2?(x.boundary=8,x.storage=8):R.isVector3||R.isColor?(x.boundary=16,x.storage=12):R.isVector4?(x.boundary=16,x.storage=16):R.isMatrix3?(x.boundary=48,x.storage=48):R.isMatrix4?(x.boundary=64,x.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),x}function S(R){let x=R.target;x.removeEventListener("dispose",S);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function g(){for(let R in s)i.deleteBuffer(s[R]);o=[],s={},r={}}return{bind:l,update:c,dispose:g}}var Tc=class{constructor(t={}){let{canvas:e=Hf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let M;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=n.getContextAttributes().alpha}else M=o;let b=new Uint32Array(4),E=new Int32Array(4),S=null,g=null,R=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,C=!1;this._outputColorSpace=Dn;let D=0,N=0,O=null,A=-1,I=null,F=new Be,X=new Be,H=null,P=new Kt(0),z=0,T=e.width,u=e.height,p=1,h=null,_=null,v=new Be(0,0,T,u),w=new Be(0,0,T,u),U=!1,B=new $s,Z=!1,G=!1,$=new de,nt=new J,ot=new Be,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function Xt(){return O===null?p:1}let q=n;function dt(k,Q){return e.getContext(k,Q)}try{let k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",vt,!1),q===null){let Q="webgl2";if(q=dt(Q,k),q===null)throw dt(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let ft,lt,at,wt,_t,ct,Et,Ct,V,L,K,et,pt,rt,Ut,bt,kt,Bt,yt,Dt,jt,Wt,It,re;function j(){ft=new Dm(q),ft.init(),Wt=new lg(q,ft),lt=new wm(q,ft,t,Wt),at=new ag(q,ft),lt.reversedDepthBuffer&&f&&at.buffers.depth.setReversed(!0),wt=new Nm(q),_t=new Z2,ct=new cg(q,ft,at,_t,lt,Wt,wt),Et=new Am(y),Ct=new Pm(y),V=new V0(q),It=new Sm(q,V),L=new Lm(q,V,wt,It),K=new Om(q,L,V,wt),yt=new Fm(q,lt,ct),bt=new Em(_t),et=new Y2(y,Et,Ct,ft,lt,It,bt),pt=new dg(y,_t),rt=new $2,Ut=new ng(ft),Bt=new Mm(y,Et,Ct,at,K,M,l),kt=new rg(y,K,lt),re=new pg(q,wt,lt,at),Dt=new Tm(q,ft,wt),jt=new Um(q,ft,wt),wt.programs=et.programs,y.capabilities=lt,y.extensions=ft,y.properties=_t,y.renderLists=rt,y.shadowMap=kt,y.state=at,y.info=wt}j();let St=new ih(y,q);this.xr=St,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let k=ft.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=ft.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return p},this.setPixelRatio=function(k){k!==void 0&&(p=k,this.setSize(T,u,!1))},this.getSize=function(k){return k.set(T,u)},this.setSize=function(k,Q,it=!0){if(St.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=k,u=Q,e.width=Math.floor(k*p),e.height=Math.floor(Q*p),it===!0&&(e.style.width=k+"px",e.style.height=Q+"px"),this.setViewport(0,0,k,Q)},this.getDrawingBufferSize=function(k){return k.set(T*p,u*p).floor()},this.setDrawingBufferSize=function(k,Q,it){T=k,u=Q,p=it,e.width=Math.floor(k*it),e.height=Math.floor(Q*it),this.setViewport(0,0,k,Q)},this.getCurrentViewport=function(k){return k.copy(F)},this.getViewport=function(k){return k.copy(v)},this.setViewport=function(k,Q,it,st){k.isVector4?v.set(k.x,k.y,k.z,k.w):v.set(k,Q,it,st),at.viewport(F.copy(v).multiplyScalar(p).round())},this.getScissor=function(k){return k.copy(w)},this.setScissor=function(k,Q,it,st){k.isVector4?w.set(k.x,k.y,k.z,k.w):w.set(k,Q,it,st),at.scissor(X.copy(w).multiplyScalar(p).round())},this.getScissorTest=function(){return U},this.setScissorTest=function(k){at.setScissorTest(U=k)},this.setOpaqueSort=function(k){h=k},this.setTransparentSort=function(k){_=k},this.getClearColor=function(k){return k.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(k=!0,Q=!0,it=!0){let st=0;if(k){let tt=!1;if(O!==null){let Mt=O.texture.format;tt=Mt===Xa||Mt===Wa||Mt===Ha}if(tt){let Mt=O.texture.type,Pt=Mt===Qn||Mt===qi||Mt===tr||Mt===nr||Mt===Ba||Mt===Va,zt=Bt.getClearColor(),Ft=Bt.getClearAlpha(),$t=zt.r,te=zt.g,qt=zt.b;Pt?(b[0]=$t,b[1]=te,b[2]=qt,b[3]=Ft,q.clearBufferuiv(q.COLOR,0,b)):(E[0]=$t,E[1]=te,E[2]=qt,E[3]=Ft,q.clearBufferiv(q.COLOR,0,E))}else st|=q.COLOR_BUFFER_BIT}Q&&(st|=q.DEPTH_BUFFER_BIT),it&&(st|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Bt.dispose(),rt.dispose(),Ut.dispose(),_t.dispose(),Et.dispose(),Ct.dispose(),K.dispose(),It.dispose(),re.dispose(),et.dispose(),St.dispose(),St.removeEventListener("sessionstart",ii),St.removeEventListener("sessionend",bh),ji.stop()};function At(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let k=wt.autoReset,Q=kt.enabled,it=kt.autoUpdate,st=kt.needsUpdate,tt=kt.type;j(),wt.autoReset=k,kt.enabled=Q,kt.autoUpdate=it,kt.needsUpdate=st,kt.type=tt}function vt(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function mt(k){let Q=k.target;Q.removeEventListener("dispose",mt),Vt(Q)}function Vt(k){se(k),_t.remove(k)}function se(k){let Q=_t.get(k).programs;Q!==void 0&&(Q.forEach(function(it){et.releaseProgram(it)}),k.isShaderMaterial&&et.releaseShaderCache(k))}this.renderBufferDirect=function(k,Q,it,st,tt,Mt){Q===null&&(Q=xt);let Pt=tt.isMesh&&tt.matrixWorld.determinant()<0,zt=pd(k,Q,it,st,tt);at.setMaterial(st,Pt);let Ft=it.index,$t=1;if(st.wireframe===!0){if(Ft=L.getWireframeAttribute(it),Ft===void 0)return;$t=2}let te=it.drawRange,qt=it.attributes.position,ue=te.start*$t,Se=(te.start+te.count)*$t;Mt!==null&&(ue=Math.max(ue,Mt.start*$t),Se=Math.min(Se,(Mt.start+Mt.count)*$t)),Ft!==null?(ue=Math.max(ue,0),Se=Math.min(Se,Ft.count)):qt!=null&&(ue=Math.max(ue,0),Se=Math.min(Se,qt.count));let He=Se-ue;if(He<0||He===1/0)return;It.setup(tt,st,zt,it,Ft);let Ie,Ee=Dt;if(Ft!==null&&(Ie=V.get(Ft),Ee=jt,Ee.setIndex(Ie)),tt.isMesh)st.wireframe===!0?(at.setLineWidth(st.wireframeLinewidth*Xt()),Ee.setMode(q.LINES)):Ee.setMode(q.TRIANGLES);else if(tt.isLine){let Yt=st.linewidth;Yt===void 0&&(Yt=1),at.setLineWidth(Yt*Xt()),tt.isLineSegments?Ee.setMode(q.LINES):tt.isLineLoop?Ee.setMode(q.LINE_LOOP):Ee.setMode(q.LINE_STRIP)}else tt.isPoints?Ee.setMode(q.POINTS):tt.isSprite&&Ee.setMode(q.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))Ee.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let Yt=tt._multiDrawStarts,Oe=tt._multiDrawCounts,ge=tt._multiDrawCount,Cn=Ft?V.get(Ft).bytesPerElement:1,ws=_t.get(st).currentProgram.getUniforms();for(let Rn=0;Rn<ge;Rn++)ws.setValue(q,"_gl_DrawID",Rn),Ee.render(Yt[Rn]/Cn,Oe[Rn])}else if(tt.isInstancedMesh)Ee.renderInstances(ue,He,tt.count);else if(it.isInstancedBufferGeometry){let Yt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Oe=Math.min(it.instanceCount,Yt);Ee.renderInstances(ue,He,Oe)}else Ee.render(ue,He)};function Ce(k,Q,it){k.transparent===!0&&k.side===li&&k.forceSinglePass===!1?(k.side=yn,k.needsUpdate=!0,wo(k,Q,it),k.side=Si,k.needsUpdate=!0,wo(k,Q,it),k.side=li):wo(k,Q,it)}this.compile=function(k,Q,it=null){it===null&&(it=k),g=Ut.get(it),g.init(Q),x.push(g),it.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Q.layers)&&(g.pushLight(tt),tt.castShadow&&g.pushShadow(tt))}),k!==it&&k.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Q.layers)&&(g.pushLight(tt),tt.castShadow&&g.pushShadow(tt))}),g.setupLights();let st=new Set;return k.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Mt=tt.material;if(Mt)if(Array.isArray(Mt))for(let Pt=0;Pt<Mt.length;Pt++){let zt=Mt[Pt];Ce(zt,it,tt),st.add(zt)}else Ce(Mt,it,tt),st.add(Mt)}),g=x.pop(),st},this.compileAsync=function(k,Q,it=null){let st=this.compile(k,Q,it);return new Promise(tt=>{function Mt(){if(st.forEach(function(Pt){_t.get(Pt).currentProgram.isReady()&&st.delete(Pt)}),st.size===0){tt(k);return}setTimeout(Mt,10)}ft.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let ye=null;function mi(k){ye&&ye(k)}function ii(){ji.stop()}function bh(){ji.start()}let ji=new Mu;ji.setAnimationLoop(mi),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(k){ye=k,St.setAnimationLoop(k),k===null?ji.stop():ji.start()},St.addEventListener("sessionstart",ii),St.addEventListener("sessionend",bh),this.render=function(k,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(Q),Q=St.getCamera()),k.isScene===!0&&k.onBeforeRender(y,k,Q,O),g=Ut.get(k,x.length),g.init(Q),x.push(g),$.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),B.setFromProjectionMatrix($,jn,Q.reversedDepth),G=this.localClippingEnabled,Z=bt.init(this.clippingPlanes,G),S=rt.get(k,R.length),S.init(),R.push(S),St.enabled===!0&&St.isPresenting===!0){let Mt=y.xr.getDepthSensingMesh();Mt!==null&&Oc(Mt,Q,-1/0,y.sortObjects)}Oc(k,Q,0,y.sortObjects),S.finish(),y.sortObjects===!0&&S.sort(h,_),Nt=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,Nt&&Bt.addToRenderList(S,k),this.info.render.frame++,Z===!0&&bt.beginShadows();let it=g.state.shadowsArray;kt.render(it,k,Q),Z===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=S.opaque,tt=S.transmissive;if(g.setupLights(),Q.isArrayCamera){let Mt=Q.cameras;if(tt.length>0)for(let Pt=0,zt=Mt.length;Pt<zt;Pt++){let Ft=Mt[Pt];Sh(st,tt,k,Ft)}Nt&&Bt.render(k);for(let Pt=0,zt=Mt.length;Pt<zt;Pt++){let Ft=Mt[Pt];Mh(S,k,Ft,Ft.viewport)}}else tt.length>0&&Sh(st,tt,k,Q),Nt&&Bt.render(k),Mh(S,k,Q);O!==null&&N===0&&(ct.updateMultisampleRenderTarget(O),ct.updateRenderTargetMipmap(O)),k.isScene===!0&&k.onAfterRender(y,k,Q),It.resetDefaultState(),A=-1,I=null,x.pop(),x.length>0?(g=x[x.length-1],Z===!0&&bt.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,R.pop(),R.length>0?S=R[R.length-1]:S=null};function Oc(k,Q,it,st){if(k.visible===!1)return;if(k.layers.test(Q.layers)){if(k.isGroup)it=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(Q);else if(k.isLight)g.pushLight(k),k.castShadow&&g.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||B.intersectsSprite(k)){st&&ot.setFromMatrixPosition(k.matrixWorld).applyMatrix4($);let Pt=K.update(k),zt=k.material;zt.visible&&S.push(k,Pt,zt,it,ot.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||B.intersectsObject(k))){let Pt=K.update(k),zt=k.material;if(st&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),ot.copy(k.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),ot.copy(Pt.boundingSphere.center)),ot.applyMatrix4(k.matrixWorld).applyMatrix4($)),Array.isArray(zt)){let Ft=Pt.groups;for(let $t=0,te=Ft.length;$t<te;$t++){let qt=Ft[$t],ue=zt[qt.materialIndex];ue&&ue.visible&&S.push(k,Pt,ue,it,ot.z,qt)}}else zt.visible&&S.push(k,Pt,zt,it,ot.z,null)}}let Mt=k.children;for(let Pt=0,zt=Mt.length;Pt<zt;Pt++)Oc(Mt[Pt],Q,it,st)}function Mh(k,Q,it,st){let tt=k.opaque,Mt=k.transmissive,Pt=k.transparent;g.setupLightsView(it),Z===!0&&bt.setGlobalState(y.clippingPlanes,it),st&&at.viewport(F.copy(st)),tt.length>0&&To(tt,Q,it),Mt.length>0&&To(Mt,Q,it),Pt.length>0&&To(Pt,Q,it),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Sh(k,Q,it,st){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[st.id]===void 0&&(g.state.transmissionRenderTarget[st.id]=new oi(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?er:Qn,minFilter:Xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));let Mt=g.state.transmissionRenderTarget[st.id],Pt=st.viewport||F;Mt.setSize(Pt.z*y.transmissionResolutionScale,Pt.w*y.transmissionResolutionScale);let zt=y.getRenderTarget(),Ft=y.getActiveCubeFace(),$t=y.getActiveMipmapLevel();y.setRenderTarget(Mt),y.getClearColor(P),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),Nt&&Bt.render(it);let te=y.toneMapping;y.toneMapping=Ci;let qt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),g.setupLightsView(st),Z===!0&&bt.setGlobalState(y.clippingPlanes,st),To(k,it,st),ct.updateMultisampleRenderTarget(Mt),ct.updateRenderTargetMipmap(Mt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let Se=0,He=Q.length;Se<He;Se++){let Ie=Q[Se],Ee=Ie.object,Yt=Ie.geometry,Oe=Ie.material,ge=Ie.group;if(Oe.side===li&&Ee.layers.test(st.layers)){let Cn=Oe.side;Oe.side=yn,Oe.needsUpdate=!0,Th(Ee,it,st,Yt,Oe,ge),Oe.side=Cn,Oe.needsUpdate=!0,ue=!0}}ue===!0&&(ct.updateMultisampleRenderTarget(Mt),ct.updateRenderTargetMipmap(Mt))}y.setRenderTarget(zt,Ft,$t),y.setClearColor(P,z),qt!==void 0&&(st.viewport=qt),y.toneMapping=te}function To(k,Q,it){let st=Q.isScene===!0?Q.overrideMaterial:null;for(let tt=0,Mt=k.length;tt<Mt;tt++){let Pt=k[tt],zt=Pt.object,Ft=Pt.geometry,$t=Pt.group,te=Pt.material;te.allowOverride===!0&&st!==null&&(te=st),zt.layers.test(it.layers)&&Th(zt,Q,it,Ft,te,$t)}}function Th(k,Q,it,st,tt,Mt){k.onBeforeRender(y,Q,it,st,tt,Mt),k.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),tt.onBeforeRender(y,Q,it,st,k,Mt),tt.transparent===!0&&tt.side===li&&tt.forceSinglePass===!1?(tt.side=yn,tt.needsUpdate=!0,y.renderBufferDirect(it,Q,st,tt,k,Mt),tt.side=Si,tt.needsUpdate=!0,y.renderBufferDirect(it,Q,st,tt,k,Mt),tt.side=li):y.renderBufferDirect(it,Q,st,tt,k,Mt),k.onAfterRender(y,Q,it,st,tt,Mt)}function wo(k,Q,it){Q.isScene!==!0&&(Q=xt);let st=_t.get(k),tt=g.state.lights,Mt=g.state.shadowsArray,Pt=tt.state.version,zt=et.getParameters(k,tt.state,Mt,Q,it),Ft=et.getProgramCacheKey(zt),$t=st.programs;st.environment=k.isMeshStandardMaterial?Q.environment:null,st.fog=Q.fog,st.envMap=(k.isMeshStandardMaterial?Ct:Et).get(k.envMap||st.environment),st.envMapRotation=st.environment!==null&&k.envMap===null?Q.environmentRotation:k.envMapRotation,$t===void 0&&(k.addEventListener("dispose",mt),$t=new Map,st.programs=$t);let te=$t.get(Ft);if(te!==void 0){if(st.currentProgram===te&&st.lightsStateVersion===Pt)return Eh(k,zt),te}else zt.uniforms=et.getUniforms(k),k.onBeforeCompile(zt,y),te=et.acquireProgram(zt,Ft),$t.set(Ft,te),st.uniforms=zt.uniforms;let qt=st.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(qt.clippingPlanes=bt.uniform),Eh(k,zt),st.needsLights=gd(k),st.lightsStateVersion=Pt,st.needsLights&&(qt.ambientLightColor.value=tt.state.ambient,qt.lightProbe.value=tt.state.probe,qt.directionalLights.value=tt.state.directional,qt.directionalLightShadows.value=tt.state.directionalShadow,qt.spotLights.value=tt.state.spot,qt.spotLightShadows.value=tt.state.spotShadow,qt.rectAreaLights.value=tt.state.rectArea,qt.ltc_1.value=tt.state.rectAreaLTC1,qt.ltc_2.value=tt.state.rectAreaLTC2,qt.pointLights.value=tt.state.point,qt.pointLightShadows.value=tt.state.pointShadow,qt.hemisphereLights.value=tt.state.hemi,qt.directionalShadowMap.value=tt.state.directionalShadowMap,qt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,qt.spotShadowMap.value=tt.state.spotShadowMap,qt.spotLightMatrix.value=tt.state.spotLightMatrix,qt.spotLightMap.value=tt.state.spotLightMap,qt.pointShadowMap.value=tt.state.pointShadowMap,qt.pointShadowMatrix.value=tt.state.pointShadowMatrix),st.currentProgram=te,st.uniformsList=null,te}function wh(k){if(k.uniformsList===null){let Q=k.currentProgram.getUniforms();k.uniformsList=or.seqWithValue(Q.seq,k.uniforms)}return k.uniformsList}function Eh(k,Q){let it=_t.get(k);it.outputColorSpace=Q.outputColorSpace,it.batching=Q.batching,it.batchingColor=Q.batchingColor,it.instancing=Q.instancing,it.instancingColor=Q.instancingColor,it.instancingMorph=Q.instancingMorph,it.skinning=Q.skinning,it.morphTargets=Q.morphTargets,it.morphNormals=Q.morphNormals,it.morphColors=Q.morphColors,it.morphTargetsCount=Q.morphTargetsCount,it.numClippingPlanes=Q.numClippingPlanes,it.numIntersection=Q.numClipIntersection,it.vertexAlphas=Q.vertexAlphas,it.vertexTangents=Q.vertexTangents,it.toneMapping=Q.toneMapping}function pd(k,Q,it,st,tt){Q.isScene!==!0&&(Q=xt),ct.resetTextureUnits();let Mt=Q.fog,Pt=st.isMeshStandardMaterial?Q.environment:null,zt=O===null?y.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:as,Ft=(st.isMeshStandardMaterial?Ct:Et).get(st.envMap||Pt),$t=st.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,te=!!it.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),qt=!!it.morphAttributes.position,ue=!!it.morphAttributes.normal,Se=!!it.morphAttributes.color,He=Ci;st.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(He=y.toneMapping);let Ie=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Ee=Ie!==void 0?Ie.length:0,Yt=_t.get(st),Oe=g.state.lights;if(Z===!0&&(G===!0||k!==I)){let mn=k===I&&st.id===A;bt.setState(st,k,mn)}let ge=!1;st.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Oe.state.version||Yt.outputColorSpace!==zt||tt.isBatchedMesh&&Yt.batching===!1||!tt.isBatchedMesh&&Yt.batching===!0||tt.isBatchedMesh&&Yt.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&Yt.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&Yt.instancing===!1||!tt.isInstancedMesh&&Yt.instancing===!0||tt.isSkinnedMesh&&Yt.skinning===!1||!tt.isSkinnedMesh&&Yt.skinning===!0||tt.isInstancedMesh&&Yt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Yt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Yt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Yt.instancingMorph===!1&&tt.morphTexture!==null||Yt.envMap!==Ft||st.fog===!0&&Yt.fog!==Mt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==bt.numPlanes||Yt.numIntersection!==bt.numIntersection)||Yt.vertexAlphas!==$t||Yt.vertexTangents!==te||Yt.morphTargets!==qt||Yt.morphNormals!==ue||Yt.morphColors!==Se||Yt.toneMapping!==He||Yt.morphTargetsCount!==Ee)&&(ge=!0):(ge=!0,Yt.__version=st.version);let Cn=Yt.currentProgram;ge===!0&&(Cn=wo(st,Q,tt));let ws=!1,Rn=!1,pr=!1,ze=Cn.getUniforms(),kn=Yt.uniforms;if(at.useProgram(Cn.program)&&(ws=!0,Rn=!0,pr=!0),st.id!==A&&(A=st.id,Rn=!0),ws||I!==k){at.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),ze.setValue(q,"projectionMatrix",k.projectionMatrix),ze.setValue(q,"viewMatrix",k.matrixWorldInverse);let bn=ze.map.cameraPosition;bn!==void 0&&bn.setValue(q,nt.setFromMatrixPosition(k.matrixWorld)),lt.logarithmicDepthBuffer&&ze.setValue(q,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&ze.setValue(q,"isOrthographic",k.isOrthographicCamera===!0),I!==k&&(I=k,Rn=!0,pr=!0)}if(tt.isSkinnedMesh){ze.setOptional(q,tt,"bindMatrix"),ze.setOptional(q,tt,"bindMatrixInverse");let mn=tt.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),ze.setValue(q,"boneTexture",mn.boneTexture,ct))}tt.isBatchedMesh&&(ze.setOptional(q,tt,"batchingTexture"),ze.setValue(q,"batchingTexture",tt._matricesTexture,ct),ze.setOptional(q,tt,"batchingIdTexture"),ze.setValue(q,"batchingIdTexture",tt._indirectTexture,ct),ze.setOptional(q,tt,"batchingColorTexture"),tt._colorsTexture!==null&&ze.setValue(q,"batchingColorTexture",tt._colorsTexture,ct));let Bn=it.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&yt.update(tt,it,Cn),(Rn||Yt.receiveShadow!==tt.receiveShadow)&&(Yt.receiveShadow=tt.receiveShadow,ze.setValue(q,"receiveShadow",tt.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(kn.envMap.value=Ft,kn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&Q.environment!==null&&(kn.envMapIntensity.value=Q.environmentIntensity),Rn&&(ze.setValue(q,"toneMappingExposure",y.toneMappingExposure),Yt.needsLights&&md(kn,pr),Mt&&st.fog===!0&&pt.refreshFogUniforms(kn,Mt),pt.refreshMaterialUniforms(kn,st,p,u,g.state.transmissionRenderTarget[k.id]),or.upload(q,wh(Yt),kn,ct)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(or.upload(q,wh(Yt),kn,ct),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&ze.setValue(q,"center",tt.center),ze.setValue(q,"modelViewMatrix",tt.modelViewMatrix),ze.setValue(q,"normalMatrix",tt.normalMatrix),ze.setValue(q,"modelMatrix",tt.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let mn=st.uniformsGroups;for(let bn=0,zc=mn.length;bn<zc;bn++){let Ki=mn[bn];re.update(Ki,Cn),re.bind(Ki,Cn)}}return Cn}function md(k,Q){k.ambientLightColor.needsUpdate=Q,k.lightProbe.needsUpdate=Q,k.directionalLights.needsUpdate=Q,k.directionalLightShadows.needsUpdate=Q,k.pointLights.needsUpdate=Q,k.pointLightShadows.needsUpdate=Q,k.spotLights.needsUpdate=Q,k.spotLightShadows.needsUpdate=Q,k.rectAreaLights.needsUpdate=Q,k.hemisphereLights.needsUpdate=Q}function gd(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(k,Q,it){let st=_t.get(k);st.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),_t.get(k.texture).__webglTexture=Q,_t.get(k.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:it,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,Q){let it=_t.get(k);it.__webglFramebuffer=Q,it.__useDefaultFramebuffer=Q===void 0};let xd=q.createFramebuffer();this.setRenderTarget=function(k,Q=0,it=0){O=k,D=Q,N=it;let st=!0,tt=null,Mt=!1,Pt=!1;if(k){let Ft=_t.get(k);if(Ft.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(q.FRAMEBUFFER,null),st=!1;else if(Ft.__webglFramebuffer===void 0)ct.setupRenderTarget(k);else if(Ft.__hasExternalTextures)ct.rebindTextures(k,_t.get(k.texture).__webglTexture,_t.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let qt=k.depthTexture;if(Ft.__boundDepthTexture!==qt){if(qt!==null&&_t.has(qt)&&(k.width!==qt.image.width||k.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(k)}}let $t=k.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Pt=!0);let te=_t.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(te[Q])?tt=te[Q][it]:tt=te[Q],Mt=!0):k.samples>0&&ct.useMultisampledRTT(k)===!1?tt=_t.get(k).__webglMultisampledFramebuffer:Array.isArray(te)?tt=te[it]:tt=te,F.copy(k.viewport),X.copy(k.scissor),H=k.scissorTest}else F.copy(v).multiplyScalar(p).floor(),X.copy(w).multiplyScalar(p).floor(),H=U;if(it!==0&&(tt=xd),at.bindFramebuffer(q.FRAMEBUFFER,tt)&&st&&at.drawBuffers(k,tt),at.viewport(F),at.scissor(X),at.setScissorTest(H),Mt){let Ft=_t.get(k.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ft.__webglTexture,it)}else if(Pt){let Ft=Q;for(let $t=0;$t<k.textures.length;$t++){let te=_t.get(k.textures[$t]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+$t,te.__webglTexture,it,Ft)}}else if(k!==null&&it!==0){let Ft=_t.get(k.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ft.__webglTexture,it)}A=-1},this.readRenderTargetPixels=function(k,Q,it,st,tt,Mt,Pt,zt=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=_t.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ft=Ft[Pt]),Ft){at.bindFramebuffer(q.FRAMEBUFFER,Ft);try{let $t=k.textures[zt],te=$t.format,qt=$t.type;if(!lt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=k.width-st&&it>=0&&it<=k.height-tt&&(k.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+zt),q.readPixels(Q,it,st,tt,Wt.convert(te),Wt.convert(qt),Mt))}finally{let $t=O!==null?_t.get(O).__webglFramebuffer:null;at.bindFramebuffer(q.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(k,Q,it,st,tt,Mt,Pt,zt=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=_t.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ft=Ft[Pt]),Ft)if(Q>=0&&Q<=k.width-st&&it>=0&&it<=k.height-tt){at.bindFramebuffer(q.FRAMEBUFFER,Ft);let $t=k.textures[zt],te=$t.format,qt=$t.type;if(!lt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,ue),q.bufferData(q.PIXEL_PACK_BUFFER,Mt.byteLength,q.STREAM_READ),k.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+zt),q.readPixels(Q,it,st,tt,Wt.convert(te),Wt.convert(qt),0);let Se=O!==null?_t.get(O).__webglFramebuffer:null;at.bindFramebuffer(q.FRAMEBUFFER,Se);let He=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Wf(q,He,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,ue),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Mt),q.deleteBuffer(ue),q.deleteSync(He),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,Q=null,it=0){let st=Math.pow(2,-it),tt=Math.floor(k.image.width*st),Mt=Math.floor(k.image.height*st),Pt=Q!==null?Q.x:0,zt=Q!==null?Q.y:0;ct.setTexture2D(k,0),q.copyTexSubImage2D(q.TEXTURE_2D,it,0,0,Pt,zt,tt,Mt),at.unbindTexture()};let _d=q.createFramebuffer(),yd=q.createFramebuffer();this.copyTextureToTexture=function(k,Q,it=null,st=null,tt=0,Mt=null){Mt===null&&(tt!==0?(qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=tt,tt=0):Mt=0);let Pt,zt,Ft,$t,te,qt,ue,Se,He,Ie=k.isCompressedTexture?k.mipmaps[Mt]:k.image;if(it!==null)Pt=it.max.x-it.min.x,zt=it.max.y-it.min.y,Ft=it.isBox3?it.max.z-it.min.z:1,$t=it.min.x,te=it.min.y,qt=it.isBox3?it.min.z:0;else{let Bn=Math.pow(2,-tt);Pt=Math.floor(Ie.width*Bn),zt=Math.floor(Ie.height*Bn),k.isDataArrayTexture?Ft=Ie.depth:k.isData3DTexture?Ft=Math.floor(Ie.depth*Bn):Ft=1,$t=0,te=0,qt=0}st!==null?(ue=st.x,Se=st.y,He=st.z):(ue=0,Se=0,He=0);let Ee=Wt.convert(Q.format),Yt=Wt.convert(Q.type),Oe;Q.isData3DTexture?(ct.setTexture3D(Q,0),Oe=q.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(ct.setTexture2DArray(Q,0),Oe=q.TEXTURE_2D_ARRAY):(ct.setTexture2D(Q,0),Oe=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Q.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,Q.unpackAlignment);let ge=q.getParameter(q.UNPACK_ROW_LENGTH),Cn=q.getParameter(q.UNPACK_IMAGE_HEIGHT),ws=q.getParameter(q.UNPACK_SKIP_PIXELS),Rn=q.getParameter(q.UNPACK_SKIP_ROWS),pr=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,Ie.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ie.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,$t),q.pixelStorei(q.UNPACK_SKIP_ROWS,te),q.pixelStorei(q.UNPACK_SKIP_IMAGES,qt);let ze=k.isDataArrayTexture||k.isData3DTexture,kn=Q.isDataArrayTexture||Q.isData3DTexture;if(k.isDepthTexture){let Bn=_t.get(k),mn=_t.get(Q),bn=_t.get(Bn.__renderTarget),zc=_t.get(mn.__renderTarget);at.bindFramebuffer(q.READ_FRAMEBUFFER,bn.__webglFramebuffer),at.bindFramebuffer(q.DRAW_FRAMEBUFFER,zc.__webglFramebuffer);for(let Ki=0;Ki<Ft;Ki++)ze&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,_t.get(k).__webglTexture,tt,qt+Ki),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,_t.get(Q).__webglTexture,Mt,He+Ki)),q.blitFramebuffer($t,te,Pt,zt,ue,Se,Pt,zt,q.DEPTH_BUFFER_BIT,q.NEAREST);at.bindFramebuffer(q.READ_FRAMEBUFFER,null),at.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(tt!==0||k.isRenderTargetTexture||_t.has(k)){let Bn=_t.get(k),mn=_t.get(Q);at.bindFramebuffer(q.READ_FRAMEBUFFER,_d),at.bindFramebuffer(q.DRAW_FRAMEBUFFER,yd);for(let bn=0;bn<Ft;bn++)ze?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Bn.__webglTexture,tt,qt+bn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Bn.__webglTexture,tt),kn?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,mn.__webglTexture,Mt,He+bn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,mn.__webglTexture,Mt),tt!==0?q.blitFramebuffer($t,te,Pt,zt,ue,Se,Pt,zt,q.COLOR_BUFFER_BIT,q.NEAREST):kn?q.copyTexSubImage3D(Oe,Mt,ue,Se,He+bn,$t,te,Pt,zt):q.copyTexSubImage2D(Oe,Mt,ue,Se,$t,te,Pt,zt);at.bindFramebuffer(q.READ_FRAMEBUFFER,null),at.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else kn?k.isDataTexture||k.isData3DTexture?q.texSubImage3D(Oe,Mt,ue,Se,He,Pt,zt,Ft,Ee,Yt,Ie.data):Q.isCompressedArrayTexture?q.compressedTexSubImage3D(Oe,Mt,ue,Se,He,Pt,zt,Ft,Ee,Ie.data):q.texSubImage3D(Oe,Mt,ue,Se,He,Pt,zt,Ft,Ee,Yt,Ie):k.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Mt,ue,Se,Pt,zt,Ee,Yt,Ie.data):k.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Mt,ue,Se,Ie.width,Ie.height,Ee,Ie.data):q.texSubImage2D(q.TEXTURE_2D,Mt,ue,Se,Pt,zt,Ee,Yt,Ie);q.pixelStorei(q.UNPACK_ROW_LENGTH,ge),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Cn),q.pixelStorei(q.UNPACK_SKIP_PIXELS,ws),q.pixelStorei(q.UNPACK_SKIP_ROWS,Rn),q.pixelStorei(q.UNPACK_SKIP_IMAGES,pr),Mt===0&&Q.generateMipmaps&&q.generateMipmap(Oe),at.unbindTexture()},this.initRenderTarget=function(k){_t.get(k).__webglFramebuffer===void 0&&ct.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?ct.setTextureCube(k,0):k.isData3DTexture?ct.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?ct.setTexture2DArray(k,0):ct.setTexture2D(k,0),at.unbindTexture()},this.resetState=function(){D=0,N=0,O=null,at.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};function Ec(i,t,e,n,s=!1){let r=t?48:18,o=t?37:14,a=[],l=[],c=[],d=[],m=e.clone(),{sin:f,cos:M,PI:b}=Math;for(let S=0;S<=o;S++){let g=f((S/o-.5)*3.138),R=Math.sqrt(1-g*g);for(let x=0;x<r;x++){let y=x*2*b/r,C=f(y)*R,D=M(y)*R,N=C*(1-(s?.09:.51)*g)+i*(s?.08:.52)*g,O=(C/.748)**2+((g-.074)/.76)**2,A=D>0?Math.max(0,1-O):0,I=D>0?nn.smoothstep(1.055-O,0,.39):0,X=D*(1-.28*g)*(D<0?.97:1)-.868*A**1.52-.205*g-.23*i*C-.12*g*g;a.push(N,g,X);let H=.55+.37*nn.smoothstep(g,-.12,.75)-.184*A;if(m.copy(e).lerp(n,I).multiplyScalar(1-I*(1-H)),c.push(m.r,m.g,m.b),d.push(I,H),S){let P=S*r+x,z=S*r+(x+1)%r;l.push(P-r,z-r,P,P,z-r,z)}}}let E=new Te;return E.setAttribute("position",new ee(a,3)),E.setAttribute("color",new ee(c,3)),E.setAttribute("uv",new ee(d,2)),E.setIndex(l),E.computeVertexNormals(),E.userData.surface=3,E}var{sin:De,cos:po,PI:Rc}=Math,Yi=(...i)=>new J(...i),Iu=(i,t,e,n,s)=>(i.add(t),t.position.set(e,n,s),t),Ii=(i,t=0,e=0,n=0)=>Iu(i,new Ye,t,e,n),fi=(i,t,e,n=0,s=0,r=0)=>Iu(i,new Re(t,e),n,s,r),mg=new en(1,32,20),gg=new en(1,14,10);function Ac(i,t,e,n,s,r,o=r,a=r,l=r<.12?gg:mg){let c=fi(i,l,t,e,n,s);return c.scale.set(r,o,a),c}function Cc(i,t=5,e=48,n){let s=[],r=[],o=(i.length-1)*t,a=c=>i[Math.min(i.length-1,Math.max(0,c))];for(let c=0;c<=o;c++){let d=Math.floor(c/t),m=c/t-d,[f,M,b,E,S]=[0,1,2,3,4].map(g=>{let[R,x,y,C]=[-1,0,1,2].map(D=>a(d+D)[g]||0);return x+.5*m*(y-R+m*(2*R-5*x+4*y-C+m*(3*(x-y)+C-R)))});for(let g=0;g<e;g++){let R=g*Rc*2/e,x=[E+M*De(R),f,S+b*po(R)];if(s.push(...n?n(...x,R):x),c){let y=c*e+g,C=c*e+(g+1)%e;r.push(y-e,C-e,y,y,C-e,C)}}}let l=new Te;l.setIndex(r),l.setAttribute("position",new ee(s,3)),l.computeVertexNormals();for(let c=0;c<e;c++)l.attributes.normal.setXYZ(c,0,-1,0),l.attributes.normal.setXYZ(o*e+c,0,1,0);return l}var Pu={value:1},Du={value:new Tt},Lu={value:new Tt(1,1)},Uu={value:0};function Nu(i,t=[1,1,1]){return new un({uniforms:{base:{value:Yi(...t)},daylight:Pu,look:Du,lids:Lu,grin:Uu},vertexShader:`
    varying vec3 N,P;
    varying vec2 shell;
    void main(){
      N=normalMatrix*normal;P=position;shell=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec3 N,P;
    varying vec2 shell;
    uniform vec3 base;
    uniform float daylight,grin;
    uniform vec2 look,lids;
    float sq(float a){return a*a;}
    float ellipse(vec2 p,vec2 r){float t=length(p/r);return 1.-smoothstep(.95-fwidth(t),1.045+fwidth(t),t);}
    float glow(vec2 p,float r){return exp(-dot(p,p)/(r*r));}
    float sparkle(vec2 p){vec2 s=sqrt(abs(p));return 1.-smoothstep(.86,1.13,s.x+s.y);}
    float grain(vec3 a){
      a=fract(a*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
    }
    void main(){
      vec3 n=normalize(N),p=P,col=base;
      vec2 xy=vec2(abs(p.x),p.y);
      ${i}
      gl_FragColor=vec4(col*mix(vec3(.56,.645,.88),vec3(1.),daylight),1.);
    }`})}var Fu=[1,.948,.86];function Zi(i="",t=Fu,e=.03,n=""){return Nu(`
    vec3 patchColor=vec3(.759,.759,.777);
    float ao=1.,fur=${e.toFixed(3)};
    ${i}
    float ndl=dot(n,normalize(vec3(-.57,.86,.64)));
    float edge=1.-clamp(n.z,0.,1.);
    vec3 warm=mix(vec3(.605,.597,.655),vec3(1.018,1.012,1.004),smoothstep(-.97,.84,ndl));
    vec3 bounce=vec3(.059,.059,.077)*smoothstep(.03,.94,-n.y);
    float side=pow(max(dot(n,normalize(vec3(.97,.58,-.27))),0.),3.);
    col=col*(warm+bounce)*ao;
    col+=side*vec3(.155,.205,.27)*ao;
    col+=pow(edge,3.3)*vec3(.94,.98,1.)*(.13+fur*2.3)*ao;
    float lint=grain(floor(p*vec3(244.,318.,247.)));
    col+=(lint-.5)*fur*clamp(.009/max(.001,length(fwidth(p))),.08,1.);
    ${n}
  `,t)}var Ou=Zi(`
  float front=smoothstep(.16,.57,p.z);
  float scallop=.608-.33*exp(-sq(xy.x*5.52))-.096*exp(-sq((xy.x-.339)*9.))+.24*smoothstep(.36,.54,xy.x);
  float bib=smoothstep(scallop-.019,scallop+.02,p.y);
  float back=ellipse(vec2(p.x,p.y-.59),vec2(.46,.655));
  float spot=ellipse(vec2(p.z-.022,p.y+.327-.58*sq(p.z)),vec2(.383,.16))*smoothstep(.69,.9,xy.x);
  float brow=ellipse(vec2(xy.x-.37,p.y-.26-(xy.x-.37)*.445),vec2(.089,.057));
  col=mix(col,patchColor,max(spot,mix(back,max(brow,bib),smoothstep(-.43,.14,p.z))));
  vec2 cheek=xy-vec2(.683,-.416);
  col=mix(col,vec3(1.,.565,.314),front*(.52*ellipse(cheek,vec2(.121,.07))+.33*glow(cheek,.151)));
  float orbit=length((xy-vec2(.459,-.114))/vec2(.233,.235));
  ao-=front*(.204*(p.x>0.?lids.y:lids.x)*exp(-sq((orbit-.93)*4.1))+.065*glow(xy-vec2(.46,.015),.28));
  ao-=.16*exp(-sq((length(vec2(xy.x-.8,p.y-.635))-.111)*6.))*smoothstep(-.32,.08,p.z);
  col+=.032*glow(xy-vec2(.135,-.371),.21)*front;
`,Fu,.044,`
  // Eye pigment sits directly on the sculpted face. Aperture, cornea,
  // catchlights and closing lids share the same coordinates at every yaw.
  float dir=p.x<0.?-1.:1.;
  float open=p.x<0.?lids.x:lids.y;
  vec2 socket=(p.xy-vec2(dir*.455,-.115))/vec2(.233,.231);
  vec2 irisUV=(p.xy-vec2(dir*.438,-.126))/vec2(.199,.219)-look;
  vec2 v=irisUV;
  float opening=max(.02,open);
  float arc=.19-.34*sq(socket.x);
  float centerLine=mix(arc,0.,open);
  float ey=sqrt(max(0.,1.-sq(socket.x)));
  float edgeEye=(socket.y-centerLine);
  float aa=min(.155,.55*length(fwidth(socket)));
  float surround=smoothstep(-aa,aa,ey*opening+.051-abs(edgeEye))*(1.-smoothstep(.985,1.002+aa,abs(socket.x)));
  float lid=smoothstep(-aa,aa,ey*opening-.038-abs(edgeEye+.058));
  float closed=1.-smoothstep(.063,.077+aa,abs(socket.y-arc));
  closed*=1.-smoothstep(.658,.743+aa,abs(socket.x));
  vec3 baseFace=col;
  if (front>.2&&abs(socket.x)<1.22&&abs(socket.y)<1.26) {
    float r=length(v),a=atan(v.y,v.x+.00001);
    float low=smoothstep(-.42,.93,-v.y);
    float ray=.5+.25*sin(a*57.+2.*cos(a*11.))+.25*cos(a*93.+r*3.);
    col=mix(vec3(.067,.084,.196),vec3(.154,.649,.991),low);
    col+=vec3(.117,.175,.138)*ray*smoothstep(.43,.83,r)*low;
    col=mix(col,vec3(.053,.088,.181),1.-smoothstep(.52,.66,length(v-vec2(0.,.065))));
    col=mix(col,vec3(.05,.064,.155),smoothstep(.851,1.,r)*.94);
    col+=vec3(.14,.206,.285)*glow(v-vec2(-.52,.49),.488);
    col+=vec3(.31,.517,.69)*glow(v-vec2(.404,-.43),.151);
    col+=vec3(.15,.28,.32)*glow(v-vec2(-.355,-.632),.169);
    col+=vec3(.201,.297,.37)*glow(v-vec2(-.243,.505),.311);
    col+=vec3(.062,.107,.179)*smoothstep(.26,.72,n.y+.22*n.x);
    col+=vec3(.129,.182,.225)*exp(-sq((r-.819)*32.))*smoothstep(.19,.755,v.y);
    col=mix(col,vec3(1.),ellipse(v-vec2(-.316,.425),vec2(.207,.221)));
    col=mix(col,vec3(.94,1.,1.),ellipse(v-vec2(-.584,.215),vec2(.069)));
    col+=vec3(.78,.912,1.)*sparkle((v-vec2(.46,-.391))/vec2(.208,.257));
    col+=vec3(.93)*ellipse(v-vec2(.384,.086),vec2(.039));
    col+=vec3(.663)*ellipse(v-vec2(-.395,-.56),vec2(.047));

    vec3 sclera=vec3(1.,.977,.938)*(.98-.32*smoothstep(-.24,1.,v.y));
    vec3 lens=mix(col,sclera,smoothstep(.985-aa,1.005+aa,r));
    vec3 lash=mix(baseFace*.64,vec3(.125,.079,.144),max(1.-open,smoothstep(-.77,.17,socket.y)));
    vec3 eye=mix(lash,lens,lid);
    float mask=smoothstep(.025,.33,open);
    col=mix(baseFace,lash,closed*(1.-mask));
    col=mix(col,eye,surround*mask);
  }
  // The curved smile wraps round the projecting snout, including the tongue.
  if(front>.5&&xy.x<.24&&p.y<-.19&&p.y>-.69){
    vec2 mouth=vec2(xy.x,p.y+.41);
    float width=max(.003,fwidth(p.y)*.56);
    vec3 cocoa=vec3(.16,.084,.136);
    if(grin>.01){
      vec2 g=vec2(.084,.092*grin);
      vec2 center=vec2(0.,-.024-.04*grin);
      float laugh=ellipse(mouth-center,g);
      col=mix(col,cocoa,laugh);
      col=mix(col,vec3(1.,.397,.431),laugh*ellipse(mouth-center+vec2(0.,.057*grin),g*.83));
    }
    float curve=3.99*sq(mouth.x-.082)-.027;
    float line=1.-smoothstep(.013-width,.015+width,abs(mouth.y-curve));
    col=mix(col,cocoa,line*(1.-smoothstep(.157,.172+width,mouth.x)));
    vec2 nose=vec2(p.x,p.y+.301);
    float tip=ellipse(vec2(nose.x,nose.y-.151*xy.x),vec2(.058,.028));
    col=mix(col,vec3(.945,.587,.487)+.24*glow(nose-vec2(-.015,.01),.017),tip);
  }
`),xg=Zi(`
  float belly=ellipse(p.xy-vec2(0.,-.982),vec2(.457,.475))*smoothstep(.18,.39,p.z);
  vec2 patchPos=xy-vec2(.357,-1.022);
  float back=ellipse(vec2(patchPos.x,patchPos.y+patchPos.x*.32),vec2(.138,.108))*smoothstep(.15,.34,-p.z);
  col=mix(col,patchColor,belly+back);
  ao-=.28*smoothstep(-.632,-.19,p.y)+.28*glow(vec2(p.x,p.y+.35),.166)*smoothstep(.13,.39,p.z);
  ao-=.125*smoothstep(.43,.661,xy.x)*smoothstep(-1.33,-.9,p.y);
`),_g=Zi(`
  float a=ellipse(vec2(p.z,p.y+.065),vec2(.166,.099));
  float b=ellipse(vec2(p.z+.02,p.y+.427-.21*p.z),vec2(.199,.099));
  col=mix(col,patchColor,max(a,b)*smoothstep(.165,.239,p.x+.246*p.y));
  ao-=.164*smoothstep(-.34,.16,p.y);
`),yg=Zi(`
  vec2 v=vec2(p.z-.009,p.y+.226-.26*p.z);
  float arch=.568+.105*sq(p.x/.264);
  float toe=smoothstep(arch-.012,arch+.016,-p.y)*smoothstep(.135,.215,p.z);
  float crease=exp(-sq((abs(p.x)-.063)*109.))*smoothstep(.23,.32,p.z);
  col=mix(col,patchColor,max(toe,smoothstep(.09,.2,p.x)*ellipse(v,vec2(.267,.113))));
  ao-=.187*crease*smoothstep(.57,.62,-p.y);
  ao-=.23*smoothstep(-.54,-.143,p.y)*(1.-smoothstep(-.15,.19,p.x));
`),Au=Zi("",[.123,.205,.383],.012),rh=Zi("",[.706,.711,.738]);function oh(i,t){let e=193,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=i.geometry,r=s.attributes.position,o=s.attributes.normal,a=[],l=[],c=(m,f)=>Yi().fromBufferAttribute(f,m);for(let m=0;m<t;m++){let f=3*Math.floor(n()*s.index.count/3),M=s.index.array.subarray(f,f+3),b=n(),E=(1-b)*n(),S=C=>c(M[0],C).multiplyScalar(b).addScaledVector(c(M[1],C),E).addScaledVector(c(M[2],C),1-b-E),g=S(r),R=S(o).normalize(),x=Yi(n()-.5,n()-.5,n()-.5).cross(R).normalize();if(i.material===Ou&&g.z>.48&&Math.abs(g.x)<.7&&g.y<.15&&g.y>-.571)continue;let y=g.clone().addScaledVector(R,.004+n()*.008).addScaledVector(x,.003);y.y-=.004,g.addScaledVector(R,-.001);for(let C of[g.clone().addScaledVector(x,.0026),g.addScaledVector(x,-.0026),y])a.push(...C),l.push(...R)}let d=new Te;d.setAttribute("position",new ee(a,3)),d.setAttribute("normal",new ee(l,3)),fi(i,d,i.material)}var vg=Zi(`
  col=mix(col,vec3(.795,.78,.796)*(.37+.633*shell.y),shell.x);
  ao-=.12*(1.-smoothstep(-.82,.22,p.y));
`);function Cu(i,t,e){let n=Ii(i,t*.76,.651,-.073);return fi(n,Ec(t,e,new Kt("white"),new Kt("gray")),vg).scale.set(.326,.551,.272),n}var ah;function bg(){if(ah)return ah;let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"#ffffff"),e.addColorStop(.34,"#ffffff52"),e.addColorStop(1,"#ffffff00"),t.fillStyle=e,t.fillRect(0,0,128,128),ah=new Hr(i)}function Ru(i,t,e,n,s){let r=Ii(i,e,n,s),o=[],a=[],l=[];for(let M=0;M<4;M++){let b=Rc*.5*M;for(let[E,S]of[[.985,0],[.93,.073],[.548,.193],[.337,.337],[.193,.548],[.073,.93]])l.push([po(b)*E-De(b)*S,De(b)*E+po(b)*S])}for(let[M,b]of[[.001,-.471],[.82,-.158],[1,0],[.87,.156],[.51,.328],[.001,.449]])for(let[E,S]of l){let g=o.length/3,R=g%24===23?g-23:g+1;o.push(M*E,M*S*1.06,b),g>=24&&a.push(g-24,R-24,g,R-24,R,g)}let c=new Te;c.setIndex(a),c.setAttribute("position",new ee(o,3));let d=c.toNonIndexed();d.computeVertexNormals();let m=Nu(`
    float light=dot(n,normalize(vec3(-.43,.62,.85)));
    float dist=length(p.xy);
    col=mix(vec3(.096,.202,.737),vec3(.31,.83,1.),.48+.5*light);
    col+=vec3(.35,.24,.215)*exp(-sq(dist*2.6));
    col+=.155*pow(1.-min(1.,abs(n.z)),2.)+.31*pow(max(0.,light),15.);
    col+=vec3(.266,.546,.77)*sparkle(p.xy/.774);
    col+=vec3(.68,.73,.81)*glow(p.xy-vec2(-.21,.249),.08);
    col/=mix(.79,1.,daylight);
  `);fi(r,d,m).scale.setScalar(t);let f=new ls(new Bi({map:bg(),color:4644863,transparent:!0,opacity:.55,depthWrite:!1,blending:ps}));return r.add(f),f.scale.setScalar(3.98*t),f.position.z=.37*t,r}function Mg(){let i=new Nn([[0,0,0],[.332,-.178,-.242],[.806,-.246,-.571],[1.093,-.079,-.605],[1.064,.205,-.575],[.941,.523,-.518],[1.056,.837,-.488],[1.366,.936,-.442]].map(n=>Yi(...n))),t=new Ei(i,72,1,32,!1),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=Math.floor(n/33)/72,r=i.getPointAt(s),o=.116+.281*Math.exp(-(((s-.376)/.29)**2))-.056*s**6,a=Yi().fromBufferAttribute(e,n).sub(r).multiplyScalar(o).add(r);e.setXYZ(n,...a)}return t.computeVertexNormals(),t}function zu(i=!1){let t=i||typeof matchMedia=="function"&&matchMedia("(pointer:coarse), (max-width:760px)").matches,e=new Ye,n=Ii(e),s=Ii(n,0,.704,.024),r=fi(s,Cc([[-.862,0,0,0,.042],[-.848,.369,.316,0,.042],[-.78,.673,.575,0,.043],[-.632,.895,.762,0,.035],[-.425,.99,.863,0,.021],[-.152,.989,.917],[.151,.948,.884],[.413,.835,.779],[.614,.642,.602],[.762,.366,.331],[.811,0,0]],i?3:t?4:6,i?48:t?66:96,(P,z,T)=>{let u=.05*Math.exp(-((z+.377)**2/.023+P*P/.097)),p=.019*Math.exp(-((z+.3)**2/.0016+P*P/.0047)),h=((Math.abs(P)-.455)/.233)**2+((z+.115)/.231)**2,_=-.023*Math.exp(-((h-.84)**2/.29))+.012*Math.exp(-h*2);return[P,z,T+(T>.4?u+p+_:0)]}),Ou),o=[Cu(s,-1,!i),Cu(s,1,!i)],a=[],l=[],c=fi(n,Cc([[-1.556,0,0],[-1.497,.428,.374],[-1.354,.654,.569],[-1.122,.768,.662],[-.882,.76,.659],[-.637,.664,.58],[-.29,.502,.467],[-.123,.478,.451],[-.021,0,0]],t?3:5,t?34:48),xg);i||(oh(r,t?8700:25500),oh(c,t?2600:7600));let d=fi(n,new Kn(.474,.069,14,56),Au,0,-.194,0);d.rotation.x=Rc/2,d.scale.z=1.13,Ac(n,Au,0,-.256,.504,.145,.121,.061);let m=Ru(n,.101,0,-.26,.563),f=Cc([[-.872,0,0,.36],[-.852,.106,.143,.367],[-.764,.188,.212,.382],[-.603,.21,.232,.37],[-.395,.204,.219,.302],[-.18,.193,.203,.19],[.03,.164,.153,.044],[.1,0,0]],t?3:5,t?28:48),M=Cc([[-.708,0,0,0,.068],[-.702,.184,.248,0,.065],[-.654,.229,.277,0,.08],[-.53,.254,.272,0,.023],[-.34,.297,.313],[-.134,.353,.365,-.013],[0,.323,.367,-.037],[.198,0,0,-.082]],t?3:6,t?32:64,(P,z,T)=>{let u=Math.exp(-(((Math.abs(P)-.063)*92)**2));return[P,z,T-.016*u*nn.smoothstep(T,.25,.342)*nn.smoothstep(-z,.563,.639)]});for(let P of[-1,1]){let z=Ii(n,P*.507,-.302,.025);z.scale.x=P;let T=Ii(z);fi(T,f,_g);for(let h=-1;h<=1;h++)Ac(T,rh,.363+h*.104,-.813+Math.abs(h)*.023,.032-.014*Math.abs(h),.077,.083,.145);Ac(T,rh,.24,-.711,.159,.077,.095,.064),a.push(T);let u=Ii(n,P*.383,-1.287,-.007);u.scale.x=P;let p=Ii(u);fi(p,M,yg),Ac(p,rh,0,-.697,.019,.124,.021,.11),l.push(p)}let b=Ii(n,.207,-1.047,-.493),E=fi(b,Mg(),Zi("ao-=.24*(1.-smoothstep(.25,.935,p.x));"));i||oh(E,t?1330:5e3);let S=Ru(b,.368,1.539,.91,-.427);function g(P,z,T,u,p,h){Du.value.set(z*.094,-T*.075);let _=1-nn.smoothstep(Math.abs(P%4.76-4.611),.031,.13);for(let v=0;v<2;v++){Lu.value.setComponent(v,1-Math.max(_,u,v?p:0));let w=Math.exp(-(((P%5.9-1.22-v*.176)/.158)**2));o[v].rotation.z=(v===0?1:-1)*(.026+.016*De(P*2.63+v*.51)+.14*w+.096*h),o[v].rotation.x=-.047+.019*De(P*2.73+v*.7)-.074*h}Uu.value=u}function R(P,z,T,u,p){let h=De(P*1.86),_=De(P*1.23),v=De(P*6.12),w=nn.smoothstep(u,.12,.62),U=p===1?u:0,B=p===3?u:0,Z=p===2?u:0;g(P,z,T,p===1?w:0,p===2?w:0,u),n.rotation.set(-.028+.015*h,.034*_,.087+.021*_+.069*Z),c.scale.y=1+.008*h,s.position.y=.704+.009*h,s.rotation.set(.013+T*.101+.014*De(P*1.86-.36)+.086*U,-.043+z*.147-.031*_,-.154+.026*De(P*1.86-.5)-.185*Z-.055*U),a[0].rotation.set(-.59-.177*U,-.062,1.25+.082*h+U*(.545+.201*v)-.17*B,"ZXY"),a[1].rotation.set(-.293-.127*Z,-.064,.155+.064*_+.538*Z+.49*B,"ZXY"),l[0].rotation.set(-.635+.114*De(P*1.86-.67)-.154*U,0,.171+.071*_),l[1].rotation.set(.485-.149*De(P*1.86-.67)+.127*U,0,.161-.064*_),b.rotation.set(.057*h,-.072+.062*De(P*1.68-.32),.086*De(P*1.64-.49)-.028),S.rotation.z=.224+.109*De(P*1.71-.52),S.rotation.y=.227*De(P*1.49),m.rotation.z=-n.rotation.z*.61}let x=nn.smoothstep,y=Yi(),C=Yi(),D=Yi(),N=new de,O=0,A=0,I=0,F=0,X=0;function H(P,z,T,u,p,h=.016,_=0,v=0,w=0){Pu.value=x(Math.min(p-4.8,20.25-p),0,2.9);let U=_/Math.max(.001,h),B=x(U,4.1,10),Z=1-Math.exp(-15*h);A+=((z?1:0)-A)*Z,I+=((T?1:0)-I)*(1-Math.exp(-7*h)),F+=((u?1:0)-F)*Z,X+=(x(v,.001,.315)-X)*Z,O+=z?Math.min(2.06,_*2*Rc/(1.87+B*.83)):h*11*A;let G=Math.max(I,X),$=A*(1-G),nt=De(O)*$,ot=po(O)*$,xt=De(P*2.04),Nt=F*(1-po(8*P))*.5,Xt=De(P*4.77);g(P,.046*nt,-.067*ot,x(F,.37,.91),0,Nt+G*.5),n.rotation.set(.082*$+.28*I+X*w*.011,.063*nt,.012*xt*(1-$)+.031*nt+.031*I*Xt+.046*Nt),n.position.set(.044*nt,.068*ot*ot+.087*Nt,.144*$),c.scale.y=1+.007*xt-.018*$*(1-ot*ot),s.position.y=.704+.009*xt,s.rotation.set(-.031-.054*$-.105*I+.028*De(2*O-.48)*$+.015*xt,.062*De(P*1.32)*(1-A)-.072*nt,-.035*xt*(1-$)-.024*ot);for(let q=0;q<2;q++){let dt=q?1:-1,ft=dt*nt,lt=Math.max(0,dt*ot);a[q].rotation.set(-.08-dt*.018*xt+ft*(.549+.163*B)+.1*I,0,.045+.026*xt+.039*$+I*(1.09+.084*Xt)+X*.47+F*(.906+.215*De(9*P))),l[q].position.y=0,l[q].position.z=.095*ft,l[q].rotation.set(-ft*(.536+.116*B)+.225*lt+.48*I+X*(.206+dt*.24),0,.034+.061*G)}if(i){n.updateMatrix();for(let q=0;q<2;q++){let dt=l[q];dt.parent.updateMatrix(),dt.updateMatrix();let ft=N.multiplyMatrices(n.matrix,dt.parent.matrix).multiply(dt.matrix);y.set(0,-.669,-.185).applyMatrix4(ft),C.set(0,-.715,.058).applyMatrix4(ft),D.set(0,-.669,.308).applyMatrix4(ft);let lt=Math.min(y.y,C.y,D.y)+.963/.485,at=.227*Math.max(0,(q?1:-1)*ot)**2;dt.position.y=(at+.061*Nt-lt)*(1-G)/Math.max(.1,ft.elements[5])}}b.rotation.set(.09*ot,.03+.205*De(P*2.18-.38)-.122*nt,.064*De(P*2.67)+.094*$),S.rotation.set(.037*xt,.24*De(P*2.14-.6),.225+.149*xt),m.rotation.z=-.08*nt}return i&&(e.scale.setScalar(.485),e.position.y=.963),{actor:e,pose:R,walk:H}}var mo=new J;function Wn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;mo.copy(t),mo[n]=0,mo.normalize();let c=.5*o/(o+a),d=1-mo.angleTo(i)/l;return Math.sign(mo[e])===1?d*c:a/(o+a)+c+c*(1-d)}var Ic=class i extends Hn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new J,c=new J,d=new J(t,e,n).divideScalar(2).subScalar(r),m=this.attributes.position.array,f=this.attributes.normal.array,M=this.attributes.uv.array,b=m.length/6,E=new J,S=.5/o;for(let g=0,R=0;g<m.length;g+=3,R+=2)switch(l.fromArray(m,g),c.copy(l),c.x-=Math.sign(c.x)*S,c.y-=Math.sign(c.y)*S,c.z-=Math.sign(c.z)*S,c.normalize(),m[g+0]=d.x*Math.sign(l.x)+c.x*r,m[g+1]=d.y*Math.sign(l.y)+c.y*r,m[g+2]=d.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/b)){case 0:E.set(1,0,0),M[R+0]=Wn(E,c,"z","y",r,n),M[R+1]=1-Wn(E,c,"y","z",r,e);break;case 1:E.set(-1,0,0),M[R+0]=1-Wn(E,c,"z","y",r,n),M[R+1]=1-Wn(E,c,"y","z",r,e);break;case 2:E.set(0,1,0),M[R+0]=1-Wn(E,c,"x","z",r,t),M[R+1]=Wn(E,c,"z","x",r,n);break;case 3:E.set(0,-1,0),M[R+0]=1-Wn(E,c,"x","z",r,t),M[R+1]=1-Wn(E,c,"z","x",r,n);break;case 4:E.set(0,0,1),M[R+0]=1-Wn(E,c,"x","y",r,t),M[R+1]=1-Wn(E,c,"y","x",r,e);break;case 5:E.set(0,0,-1),M[R+0]=Wn(E,c,"x","y",r,t),M[R+1]=1-Wn(E,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var ku=[1,1,1.2,1.35,1.1,.8,1.25,1,.75,1.4,1.15,1.25,.85,1,.95,1.05,1.1,.75,1.05,.85,1.2,.95,1.1,.75,.85,1,.8,.75,1.05,1.45,.95,.9,1,1.2,1.3,1.05,1.15,1.15,.9,1.15,.95,1.25,1.15,.8,1,1.1,1.15,1.15,.9,1,1.05,.8,.95,1,.85,1,1.05,1.1,1,1.05,1,1.05,1.2,.95,1.3],Bu=["fff2d9 b6b8c1 fbe8cd 253f74 2089cd 6edcff","d4dfef ff7625 fff9f0 f5751e 207cc7 ff9128","ff5938 342737 ae2531 392b37 f2911a ffc228","8295af 4de4ed 485e84 c8dbeb 1ebdd5 37e9ff","272339 a773e7 2d2144 8464d3 4afaf6 9a63ff","e74e9a 77ffb5 faf6df 37d7bf 6654c9 57ffcd","425cd5 f3e226 d9ee36 334eaa 48a0fa ffff4f","a96543 f6d384 743827 db974c cf7926 ffc144","ded3f2 94e7fc ebf7ff 58acdb 4287e1 75ddff","ffebbf e23829 dc3028 ffbe38 d58329 ffe254","f9fbff 396db1 3162a5 e4f4fc 2477c7 5abafa","838b96 95cb86 293635 719858 48b77f 55e2be","f5b543 ef4323 c62620 ffce33 9b4c25 ffd543","ffca9b 36446c c67535 394772 354791 f78b38","ffeeb0 c7c0b9 c5e5c8 fff2d7 d6a82c ffea8b","f36256 ffe7d3 d43530 ffa041 df8625 ffdd61","bfdfc0 8f5031 91a883 41604b 67a05f 68efbd","ffa4bd fff5db fff3e0 ed4568 c64273 ff4c71","ffdc79 995427 b16a39 fffbf3 c06422 ffcb43","9ce4ea fff9b9 54bccc fffaf0 1dc3dd 77ecff","eab071 934528 233665 ece4c8 9f531e ffac34","642e2d f3cb87 651934 f9e5cb d29b33 ffe7ad","f6ab2b a85828 e99b45 ffe0a7 d57416 ffd83f","fff4e3 2e473a 486650 ffe1cc 637936 ffc460","d9acf2 5b3149 9660b8 fce5f5 8051bc e8a5ff","86cf99 fff4cf 577952 e2c077 398565 65ffc5","b3e5ff 596aa7 82abd8 dab6ff 7076cb 82e8ff","ac5733 e73321 426b32 9eca59 a16025 ff8f21","ff8676 166264 f1c787 327b7a 2e9ca3 43f8f7","fff9f3 a6c8e8 97bdeb ffffff 6db7f1 78ccff","84a6ca ffd958 283d67 fff0d5 2e73cf ffc83e","e6c59e 4a8c51 759452 a22d31 428f43 fb8399","ffdb43 7bb04c 6eab38 ffe18d 9b5725 ffc33f","293a84 fcc958 27336b e1aa47 e5a831 ffdf45","196042 dbdced 8a9ba6 b81d34 d79a33 96f4d4","ece7ff 4f326d 36204f 9b65b7 5e3ac6 b678ff","861d43 f2a483 5c254a e9a77e a25ed7 ff806e","fffdf9 f3dda6 fff8e8 e9be72 5b9dcc fff3ae","982449 322135 3a213a c54064 b73783 f447ef","c1c4d9 7560bc 4d4893 ebebff 467adc 91dbfe","58c4a0 c36931 663625 bc7146 bf7329 9bff75","414459 c9fa34 201e33 b6ff45 79d844 b1ff50","f952a7 331841 251834 b539ad 9256cf ee34d9","ffdb35 4275d0 ffb92e 347fde 266cd5 6dd7ff","efd9b0 b55535 bd6245 f8d295 b16e32 ffb650","90bbc9 b96532 49719c c4dae0 346daf fead47","d5192a fffff6 ba1d22 fcd375 2c74da ff6d19","ffccd3 b67758 ff89ab fff0ef a2573e ffd0df","edaaf3 7fdcfe fbb7da 9de6f6 6558cb 7bf0ff","b5a2dd 52458c 675ea7 b687fd 7766bb 8ddeff","fae2a0 53b599 64c7ae fbf0c6 208e7d 64efbe","f0c99d b87849 ba814e fffff6 689648 f3b242","bb805a fff1c5 cc8e5d fff2d6 ad531c fcd488","d5e9f2 80dad3 ffffff 78b8de 4198ea 70ebff","ffb986 9e8ec6 f19a6f ffeacf 9f5332 ee987a","ce9660 6f9055 75945b f5bb5e 41984c 81f685","ab9a87 e2ad51 b36b24 ffdaa3 b77020 ffc939","f5e8cc 38527a 202d59 f8ecd6 1e77bd 77cafa","dfcca2 547456 709d76 fff6d7 469458 94d499","8296bd fea469 e5cda4 557197 356ad6 ffc858","c48046 61342a 826044 93233b c06a26 ffaf22","367356 ffd15d 244e38 e3ac5a d79d34 ffce3c","2c2838 d33140 231d33 ab2146 2786c7 ff5259","a2a9bc f3ae33 263c75 ffc632 d8a429 ffd456","226084 ff8228 f2efe2 304f69 239acb ffa634"].map(i=>i.split(" ")),ut=Math.PI,Jt=2*ut,{sin:Y,cos:W}=Math,ve="fffaf2",on="fff0cd",oe="ffba3e",Xe="291d37",qu="db3232",Pc="ff91a3";var Vu="68ca98",ch="78342c",lh=new Map,wn=(i,t)=>(lh.has(i)||lh.set(i,t()),lh.get(i)),hh=new Map,gt=i=>typeof i!="string"?i:(hh.has(i)||hh.set(i,new Kt("#"+i)),hh.get(i)),Fe=(i,t=1.85)=>gt(i).clone().multiplyScalar(t),an=(i,t=.4)=>gt(i).clone().lerp(gt(ve),t),hr=(i,t=.46)=>gt(i).clone().multiplyScalar(t),Yu=new Fn({vertexColors:!0,roughness:.84,metalness:0});Yu.name="Nebubu / spun cotton";var we=new Kt(1.95,1.95,1.96),Xn=i=>new J(...i),go=new J,cr=new J,fh=new de,Gu=new ie,Sg=new Ze,Tg=new J,wg=new sn,Eg=new J(0,1,0),uh=wn("cube",()=>new Hn(1,1,1)),Ag=new Ic(1,1,1,1,.086),Cg=new cs({name:"Nebubu / starlight glass",vertexColors:!0,toneMapped:!1}),Rg=new un({name:"Nebubu / portrait nap",vertexColors:!0,vertexShader:`
    attribute float surface;
    varying float fabric;
    varying vec3 dye, point, nView;
    void main(){
      fabric=surface;
      dye=color;
      point=position;
      nView=normalMatrix*normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying float fabric;
    varying vec3 dye, point, nView;
    float nap(vec3 p) {
      p=fract(p*vec3(.1031,.103,.0973));
      p+=dot(p,p.yzx+33.33);
      return fract((p.x+p.y)*p.z);
    }
    void main(){
      vec3 N=normalize(nView);
      float edge=1.-clamp(N.z,0.,1.);
      float fur=step(2.5,fabric);
      float silver=float(fabric>.5&&fabric<1.5);
      float key=dot(N,normalize(vec3(-.596,.913,.815)));
      float beam=smoothstep(-.81,1.03,key);
      vec3 shade=mix(vec3(.396,.339,.417),vec3(1.031,1.001,.957),beam);
      vec3 result=dye*shade;
      float rim=pow(max(0.,dot(N,normalize(vec3(1.,.58,-.1)))),3.9);
      float highlight=pow(max(0.,dot(N,normalize(vec3(-.413,.53,1.)))),mix(22.,52.,silver));
      result+=vec3(.59,.759,1.)*pow(edge,2.6)*(.051+.158*fur);
      result+=vec3(1.,.808,.568)*rim*.342;
      result+=vec3(.046,.064,.112)*smoothstep(.23,1.,-N.y)*(.31+.69*edge);
      result+=vec3(1.,.904,.786)*highlight*(.046+.18*silver);
      // Band-limit the fibre pattern at grazing incidence and on small screens.
      float grain=clamp(.003/max(.0008,length(fwidth(point))),0.,1.);
      vec3 thread=point*vec3(479.,168.,479.);
      thread.y+=2.5*sin(point.x*48.+point.z*22.);
      float textureA=nap(floor(thread))-.5;
      float textureB=nap(floor(point*vec3(237.,222.,258.)))-.5;
      float satin=.46+.54*highlight;
      float fibre=mix(textureA,textureB,.39);
      float cloth=(1.-fur)*(1.-silver);
      float weave=sin(point.y*960.+sin(point.x*118.))*sin((point.x+point.z)*900.);
      result+=(sqrt(dye)+.06)*grain*(fibre*(.048+.194*fur)+.06*cloth*weave*satin);
      float fuzz=nap(floor(thread*vec3(.37,.45,.41)))-.5;
      result+=fur*dye*(.065*fuzz+.032*sin(point.y*289.+16.*textureB))*sqrt(grain);
      result+=fur*dye*.157*smoothstep(.22,.85,edge)*smoothstep(-.4,.6,key);
      result+=silver*vec3(.315,.268,.218)*pow(abs(N.y*.87-N.z*.449),18.);
      if(fabric>1.5&&fabric<2.5)result=dye;
      gl_FragColor=vec4(max(vec3(0.),result),1.);
      #include <colorspace_fragment>
    }`}),Ms=new Kt(1,1,1),Zu=i=>Math.max(0,Math.min(1,i)),he=(i,t,e)=>nn.smoothstep(i,t,e);function xe(i,t,e,n=3,s=!1){let r=[],o=[],a=[];for(let c=0;c<=t;c++)for(let d=0;d<=i;d++){let[m,f,M,b=Ms]=e(d/i,c/t);if(r.push(m,f,M),a.push(b.r,b.g,b.b),d&&c){let E=r.length/3-1,S=E-i-2,g=S+1,R=E-1;s?o.push(S,R,g,g,R,E):o.push(S,g,R,g,E,R)}}let l=new Te;return l.setAttribute("position",new ee(r,3)),l.setAttribute("color",new ee(a,3)),l.setIndex(o),l.computeVertexNormals(),l.userData.surface=n,l}function Ae(i,t,e,n=3){let s=xe(i,t,(r,o)=>e((r-.5)*Jt,o),n);return Ju(s,i,t)}function Ju(i,t,e){let n=i.attributes.normal;for(let s=0;s<=e;s++){let r=s*(t+1),o=r+t,a=new J().fromBufferAttribute(n,r).add(cr.fromBufferAttribute(n,o)).normalize();n.setXYZ(r,...a),n.setXYZ(o,...a)}return i}function ui(i,t,e,n=3){return xe(i,t.length-1,(s,r)=>{let o=t[Math.round(r*(t.length-1))],a=s*Jt;return e(o*W(a),o*Y(a),o,a)},n,!0)}function Lt(i,t,e=Ms){i.add(t,e,0,0,0),t.dispose()}function En(i,t,e,n,s,r,o,a,l=0){let c=i.detail?r>.11?24:14:r>.11?12:8;i.add(wn("cotton"+c,()=>{let d=new en(1,c,Math.floor(c*.625));return d.userData.surface=3,d}),t,e,n,s,r,o,a,l)}var dh=class{constructor(t,e=[0,0,0],n=!1){this.detail=n,this.surfaces=[],this.name=t,this.origin=e,this.p=[],this.n=[],this.c=[],this.i=[]}add(t,e,n,s,r,o=1,a=1,l=1,c=0,d=0,m=0){let f=c?.isQuaternion?c:Sg.setFromEuler(wg.set(m,d,c));fh.compose(Tg.set(n-this.origin[0],s-this.origin[1],r-this.origin[2]),f,go.set(o,a,l)),Gu.getNormalMatrix(fh);let M=this.p.length/3,b=gt(e),{position:E,normal:S,color:g}=t.attributes,R=t.userData.surface??(e===we||b.r>1.02||b.g>1.02||b.b>1.02?2:e===oe?1:0),x=t.index?.array;for(let y=0;y<E.count;y++){go.fromBufferAttribute(E,y).applyMatrix4(fh),cr.fromBufferAttribute(S,y).applyMatrix3(Gu).normalize(),this.p.push(go.x,go.y,go.z),this.n.push(cr.x,cr.y,cr.z);let C=this.detail||this.name==="Glints"||R===2?1:.949+.051*cr.y;this.detail&&this.surfaces.push(R),this.c.push(b.r*C*(g?g.getX(y):1),b.g*C*(g?g.getY(y):1),b.b*C*(g?g.getZ(y):1))}for(let y=0;y<(x?.length??E.count);y++)this.i.push((x?x[y]:y)+M)}ball(t,e,n,s,r,o=r,a=r,l=0,c=10,d=0,m=0){this.detail?c=Math.max(c,r>=.31?36:r>=.092?20:r>=.035?13:10):c=Math.min(c,r>=.14?14:r>.063?9:7),this.add(wn("o"+c,()=>new en(1,c,Math.max(5,c*.625|0))),t,e,n,s,r,o,a,l,d,m)}box(t,e,n,s,r,o,a,l=0,c=0,d=0){this.add(this.detail?Ag:uh,t,e,n,s,r,o,a,l,c,d)}cup(t,e,n,s,r,o,a,l=0,c=14,d=0){this.detail&&c>7?c=Math.max(c,Math.max(r,o)>.15?36:15):this.detail||(c=Math.min(c,Math.max(r,o)>.12?14:9)),this.add(wn("c"+[r,o,c],()=>new ai(o,r,1,c)),t,e,n,s,1,a,1,l,0,d)}loop(t,e,n,s,r,o=.018,a=0,l=0,c=1){let d=this.detail;this.add(wn("r"+[r,o,d],()=>new Kn(r,o,d?8:5,d?r>.35?52:r>.11?32:21:r>.35?22:12)),t,e,n,s,1,c,1,l,0,a)}rod(t,e,n,s,r=s){let o=Xn(n).sub(Xn(e)),a=o.length(),l=new Ze().setFromUnitVectors(Eg,o.normalize());this.cup(t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,r,a,l,8)}tube(t,e,n,s=12,r=6){this.detail?(s=Math.max(Math.round(s*1.58),16),r=Math.max(r,8)):(s=Math.min(s,9),r=Math.min(r,5));let o=new Ei(new Nn(e.map(Xn)),s,n,r,!1);this.add(o,t,0,0,0),o.dispose()}star(t,e,n,s,r,o=0){let a=wn("four-point",()=>{let l=[],c=[];for(let m=0;m<8;m++){let f=m%2?.355:1;l.push(W(m*ut/4)*f,Y(m*ut/4)*f*1.18,0),c.push(m,(m+1)%8,8,(m+1)%8,m,9)}l.push(0,0,.46,0,0,-.46);let d=new Te;return d.setAttribute("position",new ee(l,3)),d.setIndex(c),d.computeVertexNormals(),d});this.add(a,t,e,n,s,r,r,r,o)}mesh(t){let e=new Te;for(let[s,r]of[["position",this.p],["normal",this.n],["color",this.c]])e.setAttribute(s,new ee(r,3));e.setIndex(this.i),this.detail&&e.setAttribute("surface",new ee(this.surfaces,1));let n=new Re(e,this.name==="Glints"?Cg:this.detail?Rg:Yu);return n.name=this.name,n.position.set(...this.origin),t?.add(n),n}},Ig=typeof matchMedia=="function"&&matchMedia("(pointer:coarse), (max-width: 760px)").matches;function $u(i,t,e,n,s=!1){if(!i.detail)return;let{position:r,normal:o,color:a}=t.attributes,l=t.index.array,c=r.array,d=o.array,m=a.array,f=3711,M=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296,b=new J,E=new J,S=new J,g=new Kt,R=Ig?Math.floor(.42*e):e;for(let x=0;x<R;x++){let y=3*Math.floor(M()*l.length/3),C=l[y]*3,D=l[y+1]*3,N=l[y+2]*3,O=M(),A=(1-O)*M(),I=1-O-A,F=(z,T)=>z[C+T]*O+z[D+T]*A+z[N+T]*I;if(b.set(F(c,0),F(c,1),F(c,2)),s&&b.z>.16&&Math.abs(b.x)<.423&&b.y<1.516&&b.y>.985)continue;E.set(F(d,0),F(d,1),F(d,2)).normalize(),S.set(M()-.5,M()-.5,M()-.5).cross(E).normalize(),g.setRGB(F(m,0),F(m,1),F(m,2));let X=i.p.length/3,H=.0011+.0011*M(),P=n*(.31+.69*M());b.x-=i.origin[0],b.y-=i.origin[1],b.z-=i.origin[2];for(let z=0;z<3;z++){let T=z===2?H*(M()-.5):z===0?H:-H,u=z===2?P:-83e-5;i.p.push(b.x+S.x*T+E.x*u,b.y+S.y*T+(E.y-.31)*u,b.z+S.z*T+E.z*u),i.n.push(E.x,E.y,E.z);let p=z===2?1.19:.94;i.c.push(g.r*p,g.g*p,g.b*p),i.surfaces.push(3)}i.i.push(X,X+1,X+2)}}var lr=1.286;function Pg(i,t,e,n,s){let[r,o,,,a]=t,l=e.detail,c=i===37?.564:.534,d=.465,m=.463,f=gt(r),M=gt(o),b=[14,17,24].includes(i),E=[5,8,12,14,15,16,17,18,22,23,24,25,26,29,32,35,37,38,43,47,48,49,50,51,52,53,54,55,56,58,62].includes(i),S=[2,11,21,31,38,41,46].includes(i),g=[15,17,23,51].includes(i),R=hr(r,.275),x=[0,1,2,7,8,10,14,15,18,25,32,34,40,50,56,57,58,61,64].includes(i)?"ff894e":"f8838e",y=h=>Math.sqrt(Math.max(0,1-h*h))*(1-.112*h),C=(h,_)=>.024*Math.exp(-((h/.163)**2+((_-1.151)/.104)**2)),D=(h,_)=>m*Math.sqrt(Math.max(0,y((_-lr)/d)**2-(h/c)**2))+C(h,_),N=l?88:28,O=Ms.clone(),A=Ae(N,l?58:20,(h,_)=>{let v=Y((_-.5)*3.139),w=y(v),U=w*Y(h),B=w*W(h),Z=U*c,G=lr+v*d,$=.99-.31*he(-v,.58,1)-.132*he(-B,.15,.9)-.114*he(v,.57,.96);if(O.copy(f),B>0){let nt=(Z/.157)**2+((G-1.145)/.122)**2,ot=Math.hypot((Math.abs(Z)-.208)/.129,(G-1.263)/.14);O.lerp(gt("fff3d7"),(g?.87:.105)*(1-he(nt,.34,1.39))),O.multiplyScalar(1-([16,24,29].includes(i)?.027:.185)*Math.exp(-(((ot-.97)*4.25)**2)))}return[Z,G,B*m+(B>0?C(Z,G):0),O.multiplyScalar($)]}),I=[9,14,29,37,40,44,48,52].includes(i);$u(e,A,I?13100:7900,I?.014:.008,!0),Lt(e,A);let F={1:"e59870",2:"28212a",3:"42aec8",4:"60418d",5:"72ea9a",6:"c9ad35",7:"583220",8:"9abedf",9:"ad4322",10:"364e85",11:"524134",12:"c76226",13:"394676",15:"f99c73",16:"76432d",18:"9e5126",19:"87a0ac",20:"693226",21:"281922",22:"b45926",23:"454d39",25:"ffbf9d",26:"3a4686",28:"21576b",29:"4d709d",30:"ecc27e",31:"2b604b",32:"5f8b43",33:"d59b33",34:"c5afb7",35:"583850",36:"781a30",37:"d9a58b",38:"231832",39:"545484",40:"aa5a35",41:"393343",42:"3a1d59",43:"2a519b",44:"cf7650",45:"d9926b",46:"f4dfd5",47:"dc8d93",48:"71d1e1",49:"654889",51:"bc7456",52:"6a3926",55:"325b39",56:"dc7c39",57:"252e52",58:"ab7433",59:"af7248",60:"703c24",61:"eca650",62:"cb3764",63:"d78a3f",64:"ec7831"},X=F[i]?gt(F[i]):R;for(let h of[-1,1]){if(b||i===6&&h===1){let ct=i===14?.32:i===24?.174:.147,Et=i===14?1.419:1.589,Ct=i===14?.27:i===6?.94:.681;En(e,r,h*.462,Et-.016,.068,.132,ct,.123,h*Ct),En(e,i===14?an(r,.117):hr(r,.848),h*.485,Et-.031,.119,.101,ct*.868,.065,h*Ct),i===14&&En(e,o,h*.552,Et-.303,.075,.11,.111,.099)}else if(![11,27,50,53].includes(i)){let ct=i===22,Et=i===29||i===37,Ct=i===51,V=i===54,L=i===35||i===62,K=h*(L?.419:Ct?.381:V?.42:i===45||i===59?.403:.357),et=Ec(h,l,f,X,ct),pt=L?.203:Ct?.351:Et?.212:ct?.161:V?.179:i===59?.257:.281;e.add(et,Ms,K,L?1.509:V?1.48:Et?1.591:Ct?1.608:1.575,-.049,Ct?.205:Et?.131:ct?.147:.163,pt,Ct?.156:ct?.115:.133,-h*(L?.362:V?1.02:ct?.28:Ct?.104:.039),h*.094,-.045),et.dispose()}let _=S?.605:E?.317:.409,v=l?[.001,.42,.78,.923,1]:[.001,.68,1];Lt(e,ui(l?36:16,v,(ct,Et)=>{let Ct=h*(.19-Et*.013)+ct*.047,V=1.457+Et*.031+h*ct*.044*_;return[Ct,V,D(Ct,V)+.006,M]})),Lt(e,ui(l?42:18,l?[.001,.32,.55,.66,.746,.83,.947,1]:[.001,.56,.71,.93,1],(ct,Et,Ct)=>{let V=h*.341+.088*ct,L=1.139+Et*.048+.006*ct*h,K=f.clone().lerp(gt(x),.886*(1-he(Ct,.179,.993))).multiplyScalar(.948);return[V,L,D(V,L)+.006,K]}));for(let ct=0;ct<2;ct++)Lt(e,ui(l?24:12,v,(Et,Ct)=>{let V=h*(ct?1.279:1.378)+(ct?.153:.231)*Et,L=1.225-.081*ct+Ct*(ct?.028:.039)+Et*.012*h,K=y((L-lr)/d);return[(c+.005)*K*Y(V),L,(m+.005)*K*W(V),M]}));let w=i===36&&h===-1?"ffb32e":i===4&&h===1?"9754ed":a,U=h*.208,B=1.265,Z=E?.125:.122,G=S?.117:E?.136:.129,$=ct=>B+(S?ct*h*.015:0),nt=(ct,Et)=>{let Ct=U+Z*ct,V=$(ct)+G*Et;return[Ct,V,D(Ct,V)+(l?.003:.008)+.0045*Math.max(0,1-ct*ct-Et*Et)]},ot=h===1&&[5,12,17,35,38,62].includes(i)||[16,24,29].includes(i),xt=[4,38,41,62].includes(i)?"ab89be":Xe,Nt=(ct,Et=!1)=>{let Ct=gt(xt);Lt(ct,xe(l?28:14,2,(V,L)=>{let K=2*V-1,et=Math.abs(K),pt=!Et&&E&&h*K>.81,rt=U+.11*K,Ut=.015*Math.sqrt(Math.max(1e-4,1-ph(et,.81,1))),bt=B-.009+(Et?-1:1)*.049*(1-(K/.91)**2)+(pt?.033*((et-.81)/.19)**2:0)+(2*L-1)*Ut;return[rt,bt,D(rt,bt)+(l?.003:.008),Ct]},0))};if(Nt(s,!0),ot){Nt(n,i===29);continue}let Xt=gt(w),q=Xt.clone().multiplyScalar(.141).lerp(gt("150e28"),.6),dt=Xt.clone().multiplyScalar(.052).lerp(gt("100b23"),.67),ft=Xt.clone().multiplyScalar(1.4).lerp(gt("fff8cd"),.239),lt=Xt.clone().lerp(gt("bcdcff"),.294),at=Xt.clone();Lt(n,ui(l?72:24,l?[1e-4,.13,.243,.332,.411,.487,.54,.62,.693,.753,.827,.871,.896,.926,.965,.989,1]:[1e-4,.263,.432,.58,.696,.801,.88,.928,1],(ct,Et,Ct,V)=>{let L=nt(ct,Et),K=S?.701+ct*h*.383:i===49?.423-ct*h*.11:i===54?.227+ct*h*.041:1,et=he(-Et+.188*Ct,-.38,.887),pt=Math.hypot(ct,Et-.154);at.copy(q).lerp(Xt,et**2).lerp(ft,he(-Et,.35,.85)*.68);let rt=1+(.099+.062*Y(3*V))*Y(24*V+Y(V)*3)*he(Ct,.46,.83);if(at.multiplyScalar(rt),at.lerp(dt,(1-he(pt,.582,.694))*.93),at.lerp(lt,.226*Math.exp(-(((ct+.22)/.553)**2+((Et-.47)/.344)**2))),at.lerp(lt,.508*Math.exp(-(((ct-.52)/.36)**2+((Et-.258)/.249)**2))),at.lerp(gt("130d27"),he(Ct,.841,.962)),Ct>.875&&-ct*h>.409&&at.lerp(gt(ve),.78*he(Ct,.872,.975)*Zu(-ct*h+.031)*he(-Et,-.22,.398)),Et>K-.124){let Ut=Math.min(Et,K+.046*(Et+1));L.splice(0,3,...nt(ct,Ut)),at.lerp(gt("1e102a"),he(Et,K-.14,K))}return[...L,at]},2));let _t=(ct,Et,Ct,V=!1)=>{let L=Ct/Z;Lt(n,ui(V?8:l?20:10,[1e-4,1],(K,et,pt,rt)=>{let Ut=V&&Math.round(rt*4/ut)%2?.35:1,bt=nt(ct+K*L*Ut,Et+et*Ct*Ut*(V?1.16:.965)/G);return bt[2]+=l?.00165:.0036,[...bt,we]},2))};_t(-.298,S?.15:i===54?.073:.412,S?.021:.025),_t(.37,S?.092:i===54?.09:.247,.009),l&&_t(-.507,.062,.0052),_t(.287,-.456,.021,!0),_t(-.396,-.59,.012,!0)}let P=xe(l?108:48,l?20:8,(h,_)=>{let v=h*Jt,U=(.687+(.191+.111*W(10*v))*Math.max(0,W(v))+.049*W(v*6)+.16*Math.max(0,-W(v)))*(_+.001)/1.001,B=.689*Y(v)*Y(U),Z=W(v)*Y(U),G=Math.sqrt(1-B*B-Z*Z),$=1-.112*G;return[(c+.005)*B*$,lr+(d+.005)*G,(m+.005)*Z*$,M]},3,!0);if(Lt(e,P),[2,8,9,12,18,19,28,32,38,42].includes(i))for(let h of[!1,!0]){let _=gt(h?"ff8991":"4c1d2c");Lt(e,ui(l?32:14,[.001,.47,1],(v,w)=>{let U=(h?.043:.059)*v,B=(h?1.085:1.102)+(h?.026:.054)*w;return[U,B,D(U,B)+(h?.011:.007),_]},0))}let u=[[-.078,1.145],[-.061,1.125],[-.032,1.121],[0,1.142],[.032,1.121],[.061,1.125],[.078,1.145]].map(([h,_])=>[h,_,D(h,_)+.0055]);e.tube(i===4||i===62?"dbc6ee":Xe,u,.0095,14,6);for(let h of[0,u.length-1])e.ball(Xe,...u[h],.0095);let p=D(0,1.18);e.ball(["f8a888","f3a795","eb9174"][i%3],0,1.18,p+.005,.029,.018,.018,0,12),l&&e.ball("ffddca",-.008,1.187,p+.02,.008,.004,.004)}function Dg(i,t,e,n,s,r,o){let a=i>=25;if(a&&i<=44){let F=["88c89a 8ed09c","90d9ee d7c3ff","8a4d2a 854727","fae1b6 267a79","93b5d2 aec7dd","253b63 152c51","d6ab79 e5bc8e","fff9e0 82b64e","141e56 bd9044","237450 438550","30234a 7964c1","691731 7f1c36","fff6da f7e0a7","382037 451a33","473d79 949dbf","58bb96 67c699","20202d 282839","23172e 21152f","ffca1a 457fd8","d99357 f8dda1"][i-25].split(" ");t=[...t],t[2]=F[0],t[3]=F[1]}let[l,c,d,m,f,M]=t,b=[10,11,13,14,15,16,17,26,33,37,39,47,48,52,53,60].includes(i),E=[1,2,3,5,6,28,30,34,41,43].includes(i),S=[4,7,9,12,22].includes(i),g=gt(i&&!S?d:l),R=g.clone(),x=n.detail,y=!a&&!S&&i&&![18,21,23,24].includes(i)&&!b,C=gt(m),D=an(m,.195),N=F=>Math.sqrt(Math.max(0,1-F*F))*(1-.101*F-.16*he(-F,.42,1)),O=[-.999,-.958,-.837,-.681,-.585,-.539,-.493,-.413,-.315,-.298,-.27,-.17,.039,.25,.48,.62,.751,.893,.983,.999];if(x)for(let F=O.length-1;F>0;F--)O.splice(F,0,(O[F]+O[F-1])/2);Lt(n,Ae(x?56:24,O.length-1,(F,X)=>{let H=O[Math.round(X*(O.length-1))],P=N(H),z=y?he(H,-.585,-.539)*(1-he(H,-.298,-.27)):0,T=.878+.122*he(H,-1,-.46)-.359*he(H,.258,.842);return R.copy(g).lerp(C,z).lerp(D,z*(1-he(H,-.54,-.49))).multiplyScalar(T),[(.35*P+.008*z)*Y(F),.564+.372*H,(.298*P+.008*z)*W(F),R]},0));let A=(F,X)=>{let H=N((X-.564)/.372);return .298*Math.sqrt(Math.max(0,H*H-(F/.35)**2))},I=(F,X,H,P,z)=>{let T=[X,H,P].map(([u,p])=>[u,p,A(u,p)+z*.37]);n.tube(F,T,z,10,6),n.ball(F,...T[0],z),n.ball(F,...T[2],z)};if(!a){if(!i)n.ball(c,0,.5,.265,.2,.216,.054,0,16);else if(b){let F=[14,17,26,37,47,48,53].includes(i),X=i===17||i===47?.036:0,H=(P,z,T,u,p,h,_,v=0)=>{let w=gt(u),U=gt(p),B=w.clone(),Z=[0,.047,.096,.13,.18,.252,.404,.65,.86,1];Lt(n,Ae(F?x?100:40:x?72:32,Z.length-1,($,nt)=>{let ot=Z[Math.round((Z.length-1)*nt)],xt=1-ot,Nt=W(h*$+v),Xt=(.298+(z-.298)*xt**1.41+_*xt*Nt)*(1-.086*he(ot,.65,1)),q=1-he(ot,.095,.14);return B.copy(w).lerp(U,q).multiplyScalar(.891+.101*Nt*xt-.24*ot**5),[Xt*Y($),P+T*ot+xt*(.011-.011*Nt),Xt*W($),B]},0))};if(H(.224,.424+X,.413,d,F?on:m,F?10:8,F?.029:.012),F&&(H(.318,.426+X,.245,i===17?l:an(d,.25),on,10,.031,ut*.68),H(.423,.372+X,.143,i===17?on:d,m,10,.028),x))for(let P=0;P<20;P++){let z=P*ut/10,T=W(10*z+ut*.68),u=.431+X+.032*T;n.ball(on,u*Y(z),.333+.011*(1-T),u*W(z),.0165)}if(i===17)for(let P of[-1,1])I(Pc,[P*.156,.808],[P*.118,.665],[P*.12,.522],.018);else for(let P of[-1,1])I(P>0?m:an(m,.3),[P*.171,.812],[P*.029,.686],[-P*.139,.55],.032)}else if(!S){if([1,2,3,6,8,19].includes(i))for(let F of[-1,1]){let X=F*.125,H=.526;I(m,[F*.18,.775],[F*.157,.635],[X,H],.037),n.ball(oe,X,H,A(X,H)+.046,.028)}y&&(n.box(oe,0,.41,.29,.099,.073,.028),x&&n.box(hr(m,.68),0,.41,.303,.056,.037,.008))}}if(x&&[10,11,13].includes(i)){let F=i===10?"eff8ff":i===11?"e8e1cb":"203e6b";for(let X of[-1,1]){let H=[[.163,.802],[.089,.705],[.006,.626],[-.113,.554]].map(([P,z])=>[P*X,z,A(P,z)+.033]);n.tube(F,H,.014)}}!a&&[0,1,2,6,8,10,11,14].includes(i)&&(n.ball(m,0,.859,0,.319,.069,.275,0,18),n.loop(an(m,.126),0,.83,0,.277,.017,ut/2,0,.925),n.ball(i?oe:m,0,.812,.278,.089,.09,.04,0,14),n.star(an(M,.475),0,.812,.322,.071));for(let F of[-1,1]){let X=F<0?s:r,H=F<0?o[0]:o[1],P=i?m:c,z=i===46,T=[1,2,3,30,41,46].includes(i),u={4:l,7:l,12:l,15:l,18:l,19:ve,21:on,22:l,23:ve}[i],p=gt(u||(i?d:l)),h=gt(z?qu:T?m:l),_=p.clone(),v=[4,7,8,12,18,22,27,37,48,50,51].includes(i);if(Lt(X,Ae(x?30:14,x?36:14,(B,Z)=>{let G=Y((Z-.5)*3.135),$=Math.sqrt(1-G*G)*(.142-.018*G),nt=i&&G>-.241?1:0,ot=u===l?0:he(G,-.332,-.258)*(1-he(G,-.185,-.107)),xt=z?1.12:v?.936:1,Nt=Y(B)*$*xt,Xt=.254*G,q=_.copy(h).lerp(p,nt).lerp(gt(P),ot).multiplyScalar(.896+.104*he(G,-1,-.34));return[F*.352+Nt*.935-F*Xt*.358,.605+Xt*.935+Nt*.358*F,.042-.049*G+W(B)*$*xt,q]},T?0:3)),!z){let B=T?an(m,.29):an(l,.132);for(let Z of[-1,0,1]){let G=F*.413+.052*Z,$=.408+Math.abs(Z)*.013+F*Z*.012;En(X,B,G,$,.127,.048,.047,.052)}if(x){let Z=T?hr(m,.647):an("ff8c8a",.21);X.ball(Z,F*.408,.466,.192,.041,.028,.009,F*.31);for(let G of[-1,0,1])X.ball(Z,F*.413+.05*G,.406+.015*Math.abs(G)+F*.01*G,.173,.014,.015,.007)}}let w=gt(E?m:l),U=gt(E?Xe:c);if(Lt(H,Ae(x?36:14,x?32:13,(B,Z)=>{let G=Y((Z-.5)*3.139),$=Math.sqrt(1-G*G)*(.126-.016*G),nt=Y(B)*$,ot=W(B)*$+.026-.031*G,xt=Math.exp(-(((nt*F-.078)/.049)**2+((G-.03)/.25)**2)),Nt=_.copy(w).lerp(U,[33,34,39,42].includes(i)?0:Zu(xt)*he(ot,.039,.109));return[F*.166+nt,.207+.193*G,ot,Nt.multiplyScalar(1-.168*he(G,.158,.812))]},E?0:3)),En(H,E?m:l,F*.165,.095,.049,.138,.095,.161),[25,32].includes(i)){let B=i===25?"bcac79":"7aa347";H.ball(B,F*.17,.262,.011,.162,.145,.155,0,12),H.cup(an(B,.2),F*.17,.166,.028,.149,.149,.058)}if(i===28){H.ball("176466",F*.165,.063,.153,.148,.054,.309,0,14);for(let B=-1;B<=1;B++)H.rod("ffdfaa",[F*.165+B*.039,.098,.159],[F*.165+B*.102,.059,.428-.05*Math.abs(B)],.014,.025);H.loop("2b928c",F*.166,.22,.02,.13,.019,ut/2)}else if([30,41,42,43].includes(i)){let B={30:"152443",41:"aaca26",42:"301c43",43:"4d90ea"}[i];if(H.ball(B,F*.165,.039,.064,.149,.039,.178,0,14),H.ball(m,F*.165,.107,.117,.139,.08,.125,0,14),H.loop(i===30?ve:B,F*.166,.197,.027,.123,.023,ut/2),H.cup(m,F*.166,.179,.027,.126,.13,.058),x&&[41,42].includes(i))for(let Z of[.123,.151])H.rod(B,[F*.165-.056,Z,.217],[F*.165+.056,Z,.217],.009)}else if(E&&!a){if(H.ball(Xe,F*.165,.036,.058,.143,.035,.168,0,14),H.ball(d,F*.165,.102,.143,.129,.067,.093,0,14),H.loop(d,F*.166,.232,.018,.125,.012,ut/2),x)for(let B of[.145,.181])H.rod(an(m,.63),[F*.165-.06,B,.164],[F*.165+.06,B,.164],.01)}else{let B=an(l,.109);for(let Z of[-1,0,1])En(H,B,F*.164+Z*.063,.071,.177-.016*Math.abs(Z),.052,.053,.05)}}}function Lg(i,t,e,n,s,r,o){let[a,l,c,d,m,f]=t,M=Fe(f),b=[-1,1],E=(x,y)=>{e.cup(x,.06,1.932,-.024,.267,.316,.447,-.124),e.ball(x,.036,1.735,0,.5,.053,.403,-.124,16),e.cup(y,.045,1.802,-.021,.277,.29,.094,-.124),e.star(oe,.108,1.81,.268,.064)},S=(x,y,C,D)=>{for(let N=0;N<6;N++){let O=Jt*N/6;e.ball(D,x+.073*W(O),y+.073*Y(O),C,.056,.066,.056,O)}e.ball(oe,x,y,C+.045,.062)},g=(x,y=.804)=>{for(let C of b)n.ball(x,C*.081,y,.34,.088,.069,.045,-C*.37);n.ball(an(x),0,y,.387,.053)},R=(x,y=.46,C=.615,D=.26)=>{r.ball(x,y,C,D,.121,.128,.12),r.cup(an(x),y,C+.128,D,.059,.045,.129),r.ball(oe,y,C+.202,D,.059,.024,.059),r.star(we,y,C,D+.127,.053)};if(!i){n.star(f,0,.824,-.275,.084);return}if(i<25){let y=function(P,z,T,u,p,h,_=h,v=h,w=0,U=0,B=0){let Z=x?h>.072?16:9:7;P.add(wn("beadA"+Z,()=>new en(1,Z,Z>12?10:6)),z,T,u,p,h,_,v,w,U,B)},C=function(P,z,T,u,p,h,_,v,w=0,U=0,B=0){P.add(uh,z,T,u,p,h,_,v,w,U,B)},D=function(P,z,T,u=.006,p=12){let h=new Ei(new Nn(T.map(Xn)),p,u,5,!1);P.add(h,z,0,0,0),h.dispose()},N=function(P,z,T,u,p,h,_=.007,v=1,w=1,U=0,B=0,Z=0){let G=x?h>.14?36:20:14,$=_/h,nt=wn("loopA"+[G,$],()=>new Kn(1,$,6,G)),ot=new Ze().setFromEuler(new sn(U,Z,B,"ZYX"));P.add(nt,z,T,u,p,h*v,h*w,h,ot)},O=function(P,z,T,u,p,h=0,_=1,v=0){let w=Ae(x?36:14,p.length-1,(U,B)=>{let[Z,G,$]=p[Math.round(B*(p.length-1))];return[G*Y(U),Z,G*W(U)*_,gt($)]},h);P.add(w,Ms,z,T,u,1,1,1,v),w.dispose()},A=function(P,z,T,u,p=.022,h=.005){let _=new Vi;T.forEach(([w,U],B)=>B?_.lineTo(w,U):_.moveTo(w,U)),_.closePath();let v=new fs(_,{depth:p,bevelSize:h,bevelThickness:h,bevelEnabled:x,bevelSegments:2});P.add(v,z,0,0,u),v.dispose()},I=function(P,z,T,u,p,h,_=10){N(P,z,T,u,p,.77*h,h*.127),N(P,z,T,u,p,.23*h,h*.083);for(let v=0;v<_;v++){let w=Jt*v/_;C(P,z,T+h*.896*W(w),u+h*.896*Y(w),p,.237*h,.18*h,.21*h,w),v%2===0&&C(P,z,T+h*.45*W(w),u+h*.45*Y(w),p,.52*h,.09*h,.1*h,w)}},F=function(P,z,T,u,p,h=.87,_=null){let v=Ae(x?48:20,2,(w,U)=>[u*Y(w),T+(U-.5)*p,h*u*W(w),gt(z)],0);if(Lt(P,v),_)for(let w of b)N(P,_,0,T+w*.5*p,0,u,.005,1,h,ut/2)},X=function(P,z,T){for(let u of b){let p=u<0?s:r;O(p,u*.35,.6,.043,[[-.127,.138,z],[-.18,.194,z],[-.18,.215,T],[-.154,.212,T],[-.148,.21,P],[.065,.144,P],[.13,.131,P],[.188,.087,P]],0,.985,u*.344),x&&N(p,T,u*.386,.494,.043,.2,.004,1,1,ut/2,u*.344)}},H=function(P,z,T=.011){let u=(z-.564)/.372,p=Math.sqrt(Math.max(0,1-u*u))*(1-.101*u-.16*he(-u,.42,1));return[(.35*p+T)*Y(P),z,(.298*p+T)*W(P)]},x=e.detail;switch(i){case 1:{let P="a1afbe",z="516178";for(let T of b){e.ball(P,T*.558,1.285,-.036,.072,.127,.137),N(e,"d4f1ff",T*.567,1.285,-.036,.116,.012,1,1,0,0,ut/2);let u=T<0?s:r;if(N(u,d,T*.309,.711,.035,.133,.023,1,1,ut/2,T*.355),N(u,P,T*.387,.513,.068,.144,.016,1,1,ut/2,T*.355),x){N(u,"f6ffff",T*.357,.589,.05,.145,.009,1,1,ut/2,T*.355),n.ball(P,T*.271,.716,-.19,.079,.115,.084),D(n,P,[[T*.24,.688,-.259],[T*.32,.581,-.232],[T*.321,.345,-.176],[T*.205,.337,-.307]],.025),D(n,"c1ccdb",[[T*.055,.744,.261],[T*.067,.625,.295],[T*.066,.47,.293]],.005);for(let p=0;p<3;p++)C(n,p===0?d:"75879c",T*.103,.647-.041*p,-.433,.098,.014,.011)}}n.box(P,0,.58,-.303,.393,.398,.213),x&&n.box("eff5ff",0,.588,-.418,.313,.354,.048),O(n,0,.841,0,[[-.06,.32,d],[-.036,.361,d],[-.023,.369,P],[0,.397,z],[.019,.408,"eefaff"]],1),n.star("99571d",0,.596,.322,.119,.18),n.star(oe,0,.598,.338,.103,.18),x&&n.star("ffec86",0,.609,.359,.047,.18);break}case 2:{e.ball(c,0,1.527,-.129,.555,.403,.411,0,18);for(let u of b)if(e.ball(c,u*.497,1.362,-.077,.092,.207,.167,-u*.16),e.ball(d,u*.554,1.314,-.071,.044,.084,.088),D(e,d,[[u*.547,1.283,.068],[u*.431,1.496,.211],[u*.36,1.657,.196]],.039),x){N(e,"c65c37",u*.588,1.314,-.071,.048,.009,1,1,0,0,ut/2);let p=u===1?r:s;for(let h=0;h<3;h++)p.star(oe,u*(.354+h*.019),.727-h*.061,.162,.022);n.star(oe,u*.149,.41,.286,.024)}let P=xe(x?10:5,x?32:14,(u,p)=>{let h=(u-.5)*.158,_=Math.sqrt(1-(h/.555)**2),v=.543+2.626*p;return[h,1.527+.408*_*Y(v),-.129+.417*_*W(v),gt(Math.abs(u-.5)>.46?"bd853e":d)]},0);Lt(e,P);let z=(u,p)=>{let h=u/.354;return[u,1.579+.069*Math.exp(-h*h*30)+.153*p-.056*h*h,.389-.153*h*h-.079*p]},T=xe(x?42:12,x?6:2,(u,p)=>{let h=(2*u-1)*.354,_=x&&Math.abs(Math.abs(h)-.17)<.014;return[...z(h,p),gt(_?"ffd276":p>.66?"973c1f":"ed862e")]},1);Lt(e,T);for(let u of[0,1])D(e,Xe,Array.from({length:15},(p,h)=>z((h-7)*.0506,u)),.019,26);for(let u of b)e.rod(Xe,z(u*.354,0),z(u*.354,1),.025);N(n,d,0,.54,.359,.243,.037);for(let u of b)n.rod(d,[0,.536,.358],[u*.241,.587,.36],.026),N(n,c,u*.23,.547,.358,.048,.011,1,1,ut/2);n.rod(d,[0,.523,.361],[0,.303,.36],.029),n.ball(c,0,.537,.381,.086,.086,.045),N(n,"bc7437",0,.537,.419,.057,.008);break}case 3:{let P="a7bbc8",z="627482",T="d9e8ed";for(let u of b){let p=u===1?r:s;n.ball(z,u*.349,.708,0,.164,.128,.183),n.ball(P,u*.347,.735,0,.161,.107,.189),N(n,l,u*.351,.684,0,.156,.008,1,1.19,ut/2,u*.18),O(p,u*.375,.522,.052,[[-.097,.133,z],[-.077,.155,T],[.067,.159,P],[.128,.132,z]],1,1,u*.35),e.rod(l,[u*.52,1.465,-.093],[u*.622,1.673,-.172],.06,.012),e.ball(P,u*.524,1.33,-.024,.085,.183,.15),N(e,z,u*.599,1.329,-.024,.104,.024,1,1.063,0,0,ut/2),x&&(N(e,M,u*.616,1.329,-.024,.086,.009,1,1.063,0,0,ut/2),p.box(l,u*.444,.521,.209,.034,.093,.013,u*.3),D(n,M,[[u*.284,.646,.23],[u*.174,.557,.337],[u*.14,.433,.341]],.009),n.rod(z,[u*.263,.525,.244],[u*.161,.454,.303],.012))}if(A(n,P,[[-.234,.693],[-.202,.779],[0,.734],[.202,.779],[.234,.693],[.116,.531],[0,.491],[-.116,.531]],.272,.046),n.star(z,0,.638,.336,.139),n.star(M,0,.638,.364,.115),n.star(we,0,.638,.417,.055),N(e,l,.206,1.285,.464,.142,.01),x){N(e,"ccfcff",.207,1.285,.467,.11,.003);for(let u of b)C(e,M,.224,1.285+.153*u,.452,.331,.009,.014);e.rod(l,[.392,1.435,.452],[.438,1.168,.362],.009),e.rod(l,[.438,1.168,.362],[.56,1.292,.092],.015),N(e,l,.39,1.302,.431,.044,.006)}break}case 4:{for(let P=0;P<(x?3:1);P++)N(e,P===1?"baa8de":"67607f",0,1.39,-.297,.753+.026*P,.008,1,1.02,.16*P,.066*P);for(let P of b){e.star(M,P*.747,1.226,-.268,.043),n.rod(c,[P*.105,.763,-.071],[P*.575,1.03,-.25],.134,.017);let z="9e82df",T=(p,h)=>{let _=.118+.423*p+.375*p*h;return[P*_,.855+.173*p-.657*h+.091*W(1.65*p*Jt)*h,-.172-.239*h-.099*Y(p*ut)+.066*W(3*ut*p)*h]},u=xe(x?36:12,x?14:4,(p,h)=>[...T(p,h),gt(c).clone().lerp(gt(d),.53*p+.118*Y(7*ut*p))],0,P===1);if(Lt(n,u),x){let p=xe(28,8,(h,_)=>{let[v,w,U]=T(h,_);return[v,w,U-.006,gt(c)]},0,P<0);Lt(n,p),D(n,z,Array.from({length:14},(h,_)=>T(_/13,1)),.008,28);for(let h=0;h<23;h++){let[_,v,w]=T(.21+h*7%23/30,.13+h*13%23/29);n.star(h%4===0?we:d,_,v,w+.007,h%4===0?.018:.009)}}}O(n,0,.785,-.134,[[0,.253,c],[.084,.449,c],[.238,.58,c],[.249,.586,d]],0,.656);break}case 5:{for(let u of b){C(e,Xe,u*.207,1.423,.441,.384,.041,.038),C(e,Xe,u*.38,1.321,.451,.037,.205,.035),C(e,Xe,u*.051,1.321,.451,.038,.205,.038),C(e,"795577",u*.217,1.132,.447,.258,.019,.022);for(let p of b)C(e,Xe,u*.217+p*.129,1.177,.452,.024,.078,.022);e.rod(Xe,[u*.384,1.415,.443],[u*.516,1.362,-.013],.022),x&&(C(e,"e5deff",u*.309,1.323,.453,.014,.106,.013,-.24),C(e,"e5deff",u*.278,1.343,.454,.011,.064,.012,-.24),C(n,Xe,u*.219,.461,.252,.077,.024,.021,-u*.91))}C(e,Xe,0,1.385,.447,.086,.042,.038),n.rod("48404a",[0,.757,.263],[0,.405,.317],.014);for(let u of b){C(n,Xe,-.133,.583,.304,u>0?.055:.145,u>0?.145:.055,.016);for(let p=0;p<2;p++)C(n,(p?1:-1)===u?l:Pc,-.133+.035*u*(1-p),.583+.035*u*p,.321,.036,.036,.018),y(n,[oe,"4bd1ea",Pc,l][p+(u+1)],.14+.055*u*(1-p),.588+.052*u*p,.294,.025)}let P=.492,z=.571,T=.26;if(y(r,a,.426,.503,.147,.075,.071,.079),r.box("46ccb6",P,z,T,.206,.206,.206,0,.603),x)for(let u of[-.968,.603]){for(let p of b){let h=(_,v)=>[P+_*W(u)+.106*Y(u),z+v,T+.106*W(u)-_*Y(u)];r.rod(M,h(p*.074,-.073),h(p*.074,.073),.008),r.rod(M,h(-.074,p*.073),h(.074,p*.073),.008)}r.star(we,P+.109*Y(u),z,T+.109*W(u),.049)}break}case 6:{let P="222849",z="718cce",T="dff442",u=(p,h,_=0)=>{let v=2*p-1,w=2*h-1;return[v*.72+.031*w,.036+.095*v**4+.058*v+.048*w+_,.032-.249*w*(1-.31*v**8)]};Lt(n,xe(x?39:15,4,(p,h)=>[...u(p,h),gt(P)],1)),Lt(n,xe(x?39:15,4,(p,h)=>[...u(p,h,-.055),gt(z)],1,!0));for(let p of b){let h=p>0?1:0;D(n,z,Array.from({length:15},(v,w)=>u(w/14,h,-.024)),.03,24),D(n,M,Array.from({length:15},(v,w)=>u(w/14,h-.08*p,.006)),.008,24),n.rod(z,u(h,0,-.023),u(h,1,-.023),.028),n.ball(P,p*.437,-.006+p*.036,.022,.143,.079,.133),n.ball(M,p*.437,-.041+p*.036,.022,.112,.053,.127);let _=p>0?r:s;N(_,d,p*.372,.543,.059,.144,.018,1,1,ut/2,p*.355),n.ball(P,p*.169,.714,.249,.111,.124,.072,.32*p),N(n,"577bad",p*.171,.711,.302,.082,.009),x&&(N(n,T,p*.171,.711,.314,.055,.005),_.rod(M,[p*.277,.73,.131],[p*.376,.571,.201],.014),n.rod("77eaf5",[p*.205,.549,.265],[p*.293,.63,.178],.015),N(n,T,p*.436,-.065+p*.036,.026,.106,.011,1,1,ut/2))}n.rod(d,[-.061,.756,.274],[.055,.422,.32],.018),D(n,P,[[-.186,.74,.191],[0,.877,-.273],[.186,.74,.191]],.04,29);break}case 7:{let P="c99045",z="ffdf84",T="522e23";Lt(n,Ae(x?48:16,x?16:7,(u,p)=>{let h=.341+.492*p+.034*W(7*u)*(1-p);return[...H(u,h,.019),gt(c).clone().multiplyScalar(.88+.072*W(9*u))]},0)),F(n,T,.444,.364,.07,.857,P);for(let u of b){let p=[H(0,.637,.034),H(.483*u,.701,.032),H(.872*u,.805,.034)];if(D(n,T,p,.033),x){D(n,P,p.map(([h,_,v])=>[h,_,v+.031]),.005);for(let h=0;h<5;h++){let _=(h+1)*.093;y(n,z,...H(u*_,.368-.012*h,.021),.005)}}}for(let u of b)if(e.ball(T,u*.204,1.656,.242,.145,.128,.061,-u*.247),e.ball("9b653f",u*.204,1.666,.29,.111,.093,.037,-u*.247),N(e,P,u*.204,1.663,.301,.127,.02,1,.863,-.395,-u*.247),D(e,T,[[u*.316,1.634,.238],[u*.432,1.518,.173],[u*.516,1.423,.031],[u*.493,1.405,-.144]],.035),n.box(T,u*.186,.45,.259,.147,.133,.045,0,u*.53),x){N(e,z,u*.204,1.672,.316,.096,.006,1,.863,-.326,-u*.247),y(e,"ffcf93",u*.194-.027,1.701,.317,.031,.017,.008,.35),e.box(P,u*.416,1.542,.199,.041,.064,.045,-u*.61),n.rod(P,[u*.259,.397,.212],[u*.259,.483,.219],.011),I(n,P,u*.207,.652,.261,.052,8);for(let p=0;p<3;p++){let h=u*(.15+.033*p);n.rod(p===2?P:"c5c5bd",[h,.51,.253],[h+.01,.566+.016*(p%2),.257],.009),N(n,P,h+.01,.572+.016*(p%2),.258,.015,.005)}}e.rod(P,[-.088,1.667,.308],[.088,1.667,.308],.023),n.box(P,0,.454,.324,.102,.082,.025),C(n,T,0,.454,.342,.063,.042,.012),x&&I(n,z,0,.715,.283,.083),I(s,P,-.471,.605,.22,.109,12),y(s,a,-.44,.51,.154,.075,.087,.082),r.rod(P,[.285,.251,.217],[.65,.539,.198],.038);for(let u of b){let p=u>0?.653:.283,h=u>0?.541:.248;D(r,P,[[p+u*.079,h-u*.016,.208],[p+u*.043,h-u*.048,.208],[p-u*.028,h-u*.035,.208],[p-u*.058,h+u*.033,.208],[p-u*.015,h+u*.084,.208]],.026)}y(r,a,.44,.411,.206,.09,.069,.075);break}case 8:{let P="c4efff",z="97bfd8";D(e,z,[[-.511,1.362,.117],[-.329,1.68,.057],[0,1.773,.047],[.329,1.68,.057],[.511,1.362,.117]],.019,30);for(let u of b)if(e.rod(z,[u*.098,1.73,0],[u*.185,2.026,0],.012),N(e,P,u*.161,1.95,0,.091,.009,1,1,ut/2,-u*.335),e.star(M,u*.19,2.056,0,.05),e.ball(l,u*.495,1.357,.103,.045,.081,.043),x&&e.rod(l,[u*.454,1.479,.096],[u*.516,1.389,.077],.012),n.star(we,u*.215,.412,.248,.031),x){e.rod(l,[u*.103,1.734,0],[u*.234,1.975,0],.006),n.rod(d,[u*.233,.74,.174],[u*.167,.487,.297],.014);for(let p=0;p<3;p++){let h=p*.067;D(e,Fe("9af7ff",1.25),[[u*(.574+h),1.269-.054*p,-.023],[u*(.616+h),1.381,0],[u*(.595+h),1.506+.054*p,.014]],.009)}}let T=(u,p)=>[.472+u+.1*p,.605+p,.319-.17*u];for(let u of b)r.rod(P,T(.236*u,-.215),T(.236*u,.215),.009),r.rod(P,T(-.236,u*.215),T(.236,u*.215),.009);for(let u=1;u<=(x?4:2);u++)N(r,M,.472,.605,.319,u*.039,.004,1,1,0,0,.17);r.rod(P,T(-.13,-.102),T(.128,.095),.005),r.rod(P,T(-.101,.128),T(.085,-.144),.005),r.star(we,...T(.155,.144),.032),r.star(we,...T(-.166,-.132),.027);break}case 9:{let P="e4ae61",z="fff0cc",T="ffe194";for(let u=0;u<(x?28:15);u++){let p=-.48+(ut+.96)*u/(x?27:14),h=.516*W(p),_=1.34+.427*Y(p),v=.069+.052*Y(p),w=.061*Y(u*13);if(y(e,u%3?z:"f4d49e",h,_,v,.143,.122,.161,p+.31*Y(u*2)),x&&y(e,u%2?on:z,h*.997,_-.029,v-.145,.145,.108,.119,p+ut*.38),x)for(let U=-1;U<=1;U++){let B=.025*U;y(e,U===1?z:on,h+B*W(p),_+B*Y(p),v+.07+w,.101,.042,.066,p+ut*.25+.065*U)}}for(let u of b){let p=u<0?s:r;N(p,oe,u*.378,.526,.07,.148,.019,1,1,ut/2,u*.35);let h=(_,v)=>{let w=.055+1.391*_+.394*(1-v),U=.411-.188*v+.046*Y(ut*v)+.015*W(8*w);return[u*U*Y(w),.364+.421*v+.042*Y(ut*_),U*W(w)]};Lt(n,xe(x?24:10,x?16:5,(_,v)=>[...h(_,v),gt(c)],0,u<0));for(let _ of[0,1]){let v=Array.from({length:15},(w,U)=>_?h(.017,U/14):h(U/14,.011));D(n,oe,v,.013,24)}if(D(n,P,[[u*.026,.716,.348],[u*.193,.512,.325],[u*.437,.337,.254],[u*.567,.284,.281]],.026),x){for(let _ of[.221,.569])for(let v of b){let w=Array.from({length:18},(U,B)=>{let Z=B/17*Jt*1.2,G=.021+.05*B/17,[$,nt,ot]=h((_<.5?.292:.314)+v*(.068+G*W(Z)),_+G*Y(Z));return[$+u*.008,nt,ot+.006]});D(n,T,w,.005,22)}D(n,T,Array.from({length:14},(_,v)=>h(v/13,.072)),.004)}}n.ball(oe,0,.698,.346,.109,.117,.103),N(n,P,0,.689,.346,.109,.009,1,1,ut/2),C(n,"683a22",0,.645,.438,.015,.052,.012),y(n,ch,0,.633,.435,.018,.016,.009),x&&y(n,"fff4a9",-.034,.741,.437,.02,.011,.006,.26);break}case 10:{let P="244d96",z="7bace4",T="f1f9ff";if(X(T,P,P),O(s,-.452,.523,.21,[[-.046,.001,P],[-.044,.082,P],[-.023,.085,T],[.016,.117,T],[.084,.121,T],[.127,.105,z],[.159,.057,P],[.193,.042,T],[.228,.04,T],[.248,.066,P],[.261,.058,P],[.251,.032,z],[.221,.025,P]]),y(s,a,-.408,.467,.211,.092,.065,.088),N(s,P,-.452,.52,.21,.109,.007,1,1,ut/2),N(s,P,-.452,.637,.21,.112,.007,1,1,ut/2),F(n,P,.537,.352,.061,.899,T),x){for(let u=0;u<8;u++){let p=u*ut/4;y(s,P,-.452+.12*Y(p),.585,.21+.12*W(p),.017,.039,.017,.44),y(n,T,.361*Y(p),.533,.328*W(p),.023)}for(let u=-3;u<=3;u++){let p=u*.353;for(let h=0;h<3;h++){let _=Array.from({length:10},(v,w)=>{let U=ut*w/9,B=.023+(.041+.018*h)*Y(U),Z=p+.173*W(U),G=.418-B*.417+.012*W(8*Z);return[G*Y(Z),.244+B+.011*(1-W(8*Z)),G*W(Z)]});D(n,h===1?z:T,_,h===1?.005:.008)}u%2===0&&n.star(T,.383*Y(p),.398,.383*W(p),.029)}for(let u of b)n.rod(T,[u*.173,.522,.288],[u*.171,.428,.325],.006),y(n,P,u*.171,.403,.331,.032),N(n,T,u*.171,.401,.332,.033,.004,1,1,ut/2)}break}case 11:{let P="bea06a",z="876239",T="94512a",u=(p,h,_=!1)=>{let v=p*Jt,w=1-h,U=.039+.722*h,B=1.615+.398*w**1.153-.095*U*Y(v)-(_?.026:0);return[U*Y(v),B,U*W(v)-.032]};for(let p of[!1,!0]){let h=xe(x?96:25,x?24:7,(_,v)=>{let w=Math.round(_*96),U=Math.round(v*24);return[...u(_,v,p),gt(p?z:P).clone().multiplyScalar(x?.88+.134*W(ut*(w+U)):1)]},0,!p);Lt(e,h)}if(N(e,z,0,1.603,-.032,.759,.024,1,1,ut/2,-.095),x){for(let p=1;p<9;p++){let h=p*.109,_=.039+.722*h;N(e,z,0,1.615+.398*(1-h)**1.153,-.032,_,.004,1,1,ut/2,-.095)}for(let p=0;p<22;p++){let h=Array.from({length:8},(_,v)=>u(p/22,v/7));D(e,p%2?z:"e4c98d",h,.005,8)}}e.ball(z,0,2.012,-.032,.052,.019,.052),e.ball(z,0,1.739,-.028,.24,.09,.241),F(n,"88a761",.529,.358,.091,.892,"d7ddb3");for(let p of b)N(p<0?s:r,"d7d8cf",p*.379,.541,.057,.15,.039,1,1,ut/2,p*.35);if(A(s,T,[[-.746,.089],[-.725,.177],[-.382,.53],[-.321,.485],[-.663,.127]],.186,.051),y(s,a,-.407,.473,.195,.07,.059,.076),s.rod("704525",[-.362,.502,.213],[-.189,.706,.231],.035),s.rod(ch,[-.461,.579,.217],[-.271,.408,.213],.039),x){s.rod("ce915b",[-.387,.472,.248],[-.712,.135,.248],.006);for(let p of[[-.208,.68,.269],[-.415,.537,.25]])s.star(Vu,...p,.021)}break}case 12:{let P="ffdf76",z="cb8127",T="ffda75",u=(w,U)=>{let B=.295+.492*U+.192*Math.abs(w)*(1-U);return H(w*(1.148-.428*U),B,.016)};Lt(n,xe(x?32:12,x?24:8,(w,U)=>[...u(w*2-1,U),gt(c)],0)),e.cup(oe,0,1.785,.012,.113,.17,.103),e.ball(P,0,1.834,.014,.11,.08,.097);for(let w of b)if(e.ball(oe,w*.133,1.826,.017,.051,.104,.087,-w*.754),D(n,T,Array.from({length:13},(U,B)=>u(w*B/12,.006)),.009),D(n,T,Array.from({length:13},(U,B)=>u(w*.991,B/12)),.009),x)for(let U=0;U<17;U++){let[B,Z,G]=u(w*.921,U/17);y(n,"e48836",B,Z,G+.002,.005)}let p=.478,h=.304,_=.233,v=(w,U)=>{let B=w*Jt,Z=.081/Math.max(Math.abs(W(B)),Math.abs(Y(B))),G=Z+(.246-Z)*U;return[p+G*W(B),h+G*Y(B)]};for(let w of b)Lt(r,xe(x?48:16,1,(U,B)=>[...v(U,B),_+.022*w,gt(oe)],1,w>0)),C(r,P,p+w*.083,h,_,.014,.172,.064),C(r,P,p,h+w*.083,_,.172,.014,.064);if(N(r,z,p,h,_,.244,.024),N(r,P,p,h,_+.02,.235,.012),y(r,a,.417,.51,.224,.089,.067,.081),x){for(let w=0;w<4;w++){let U=ut*.5*w;N(n,T,.045*Y(U),.659+.045*W(U),.303,.03,.009)}n.cup(oe,0,.508,.333,.032,.014,.153);for(let w of b)N(n,P,w*.14,.501,.291,.031,.008),n.star(oe,w*.188,.492,.267,.028)}break}case 13:{let P="233967",z="f69342",T="9a492b";X(c,P,P),F(n,P,.526,.355,.054,.9,"f2c59a"),y(r,a,.418,.47,.154,.066,.065,.066),r.rod(ch,[.39,.417,.148],[.865,1.014,.159],.019),r.rod(Xe,[.834,.968,.158],[.834,.854,.158],.009),r.ball(z,.834,.674,.159,.159,.188,.159),r.ball(Fe("ffb032",1.3),.834,.652,.173,.153,.144,.153);for(let u of[.504,.837])r.cup(T,.834,u,.159,.077,.077,.038);if(r.cup("c9572f",.834,.399,.159,.034,.01,.137),r.star(Fe("ffd559"),.834,.661,.326,.052),x){for(let u=-4;u<=4;u++){let p=.16*Math.sqrt(1-(u*.19)**2);N(r,"cf6031",.834,.674+.0356*u,.159,p,.004,1,1,ut/2)}for(let u of[-.682,.499,1.186]){let p=.355+.03*Y(6*u),h=.395;for(let _=0;_<7;_++){let v=_*2.4;y(n,"1b253a",h*Y(u)+.049*W(v),p+.042*Y(v),h*W(u)-.023*W(v),.008+.003*(_%3))}y(n,"1b253a",h*Y(u),p,h*W(u),.034,.038,.025)}for(let u of b)y(u<0?s:r,P,u*.379,.617,.223,.023,.021,.022)}break}case 14:{let P="acd3ad",z="e0ebbe";for(let T of b){for(let p=0;p<5;p++){let h=p*Jt/5;y(e,p%2?on:"ffd07b",T*.405+.034*W(h),1.623+.034*Y(h),.186,.027)}y(e,oe,T*.405,1.623,.204,.021);let u=new Nn([[T*.157,.767,-.178],[T*.751,1.415,-.212],[T*.727,.873,-.239],[T*.537,.488,-.293],[T*.815,.228,-.254]].map(Xn));for(let p of x?[!1,!0]:[!0]){let h=xe(x?48:18,3,(_,v)=>{let w=u.getPoint(_),U=u.getTangent(_),B=.106*(v-.5)*(.79+.47*Y(_*11.7)**2);return[w.x+B*U.y,w.y-B*U.x,w.z+.043*Y(_*Jt*2+v)+(p?0:.002),gt(v===0?P:"f7f0dd")]},0,p);Lt(n,h)}}y(r,a,.402,.478,.199,.081,.072,.089),O(r,.445,.46,.266,[[0,.012,P],[.012,.101,P],[.04,.097,z],[.069,.149,P],[.164,.186,P],[.178,.19,z],[.177,.161,P],[.071,.083,P]]),r.rod(z,[.419,.53,.267],[.589,.836,.269],.039,.026),r.ball("f2e1ac",.594,.851,.269,.045),x&&N(r,"e7f1dd",.445,.629,.266,.188,.008,1,1,ut/2);break}case 15:{let P="f9ae86",z="e1472f";for(let T of b){let u=[[T*.426,1.769],[T*.641,1.866],[T*.611,1.746],[T*.641,1.671],[T*.477,1.591]];if(A(e,P,u,.016,.017),x)for(let v of[1,2,3])e.rod("ffdca3",[T*.433,1.602,.049],[...u[v],.049],.006);let p=T*.757,h=T>0?.47:1.337;y(n,on,p,h,-.018,.109,.052,.065,T*.71),y(n,z,p+T*.033,h+.03,.018,.064,.048,.05,T*.71),y(n,Xe,p+T*.066,h+.051,.066,.009);for(let v of b)y(n,P,p-T*(.104+v*.023),h-.1+v*.014,0,.024,.078,.021,-T*.58+v*.55);let _=T>0?r:s;O(_,T*.362,.578,.05,[[-.103,.125,P],[-.077,.168,"f7b7a5"],[.027,.139,"f5a898"],[.109,.169,"ffe4d0"],[.132,.129,z]],0,1,T*.35)}if(x)for(let T=0;T<4;T++)for(let u=-4;u<5;u++){let p=(u+T%2*.5)*.305;D(n,"ffd38d",Array.from({length:9},(h,_)=>{let v=p+.159*W(_*ut/8),w=.275+.065*T-.034*Y(_*ut/8),U=.43-.435*(w-.251)+.012*W(8*v);return[U*Y(v),w,U*W(v)]}),.005,9)}break}case 16:{let P="6e9578",z="c4d3b2";X("d6c5a2","6c8969",P);for(let T of[-1,0,1])e.ball("689238",-.478-.04*(T+1),1.586-.061*T,.12,.032,.108,.024,.846+T*.42);if(O(n,0,.45,.376,[[-.02,.01,P],[0,.103,P],[.029,.1,P],[.05,.135,z],[.15,.198,P],[.171,.205,z],[.169,.17,"634329"],[.19,.144,z],[.216,.079,P],[.221,.013,P]],1),n.ball(P,0,.68,.377,.037,.026,.037),x){for(let T=0;T<14;T++){let u=Jt*T/14;y(s,T%2?"946740":"ba8b52",-.412+.123*Y(u),.431+.038*Y(u),.079+.123*W(u),.029)}D(n,"e7ead3",[[.018,.666,.374],[.098,.755,.352],[.037,.806,.332]],.006)}break}case 17:{let P="ca1c3b",z="a01b38",T="fff7de",u="ffdc88",p=Ae(x?56:21,x?23:9,(v,w)=>{let U=ut*(w-.5)*.999,B=W(U)*(1-.151*Y(U));return[.345*B*Y(v),.177*Y(U),.292*B*W(v),gt(z).clone().lerp(gt(P),he(w,.246,.53))]},1);e.add(p,Ms,.093,1.73,.058,1,1,1,-.215),p.dispose(),N(e,z,.077,1.654,.058,.336,.013,1,.85,ut/2,-.215);let h=(v,w)=>{let U=W(w)*(1-.151*Y(w)),B=.345*U*Y(v),Z=.177*Y(w);return[.093+B*.977+Z*.213,1.73+Z*.977-B*.213,.058+.292*U*W(v)]},_=x?17:10;for(let v=0;v<_;v++){let w=v*Jt/_;y(e,u,...h(w,.078),.008,.014,.009,-.215),x&&y(e,u,...h(w+ut/_,.583),.008,.014,.009,-.215)}for(let v=0;v<4;v++){let w=Jt*v/4;y(e,"56792c",.128+.05*Y(w),1.902,.057+.05*W(w),.038,.027,.081,.225,w)}if(e.rod("477329",[.13,1.875,.051],[.194,1.978,.037],.023,.017),x){D(e,"ff9a9d",[h(-.666,.383),h(-.518,.446),h(-.375,.448)],.009),y(e,"ffe3d7",...h(-.301,.455),.015,.013,.01);for(let v=0;v<48;v++){let w=Jt*v/48,U=W(10*w),B=.457+.029*U;y(n,T,B*Y(w),.226+.012*(1-U),B*W(w),.032,.023,.032)}for(let v of b){let w=v<0?s:r;for(let U=0;U<12;U++){let B=Jt*U/12;y(w,v*Y(B)>0?T:"ffcfbe",v*.324+.131*Y(B),.68+.044*v*Y(B),.022+.13*W(B),.04,.025,.038)}}}for(let v of[.672,.568])n.ball(P,0,v,.31,.032,.038,.029),N(n,"ec9f90",0,v,.319,.036,.005),x&&y(n,T,-.01,v+.012,.34,.007);break}case 18:{let P="8e3a1b",z="ffc358",T="ba7041",u="bac4cf";O(e,0,1.776,0,[[-.083,.165,ve],[-.06,.183,ve],[.047,.181,ve],[.06,.193,"e3e4e9"],[.087,.191,ve]]);for(let w=0;w<8;w++){let U=Jt*w/8;y(e,ve,.128*Y(U),1.948,.127*W(U),.131,.149,.124)}e.ball(ve,0,1.97,0,.163,.15,.162);let p=(w,U)=>{let B=(w*2-1)*(.792-.078*U),Z=.207+.274*U+.052*(1-U)*Math.abs(w*2-1)**8,G=.207+.117*Math.sin(U*ut*.5);return[(G+.064)*Y(B),Z,G*W(B)]};Lt(n,xe(x?22:12,8,(w,U)=>[...p(w,U),gt(ve)],0));for(let w of[0,1])D(n,T,Array.from({length:11},(U,B)=>p(B/10,w)),.012,12),D(n,T,Array.from({length:11},(U,B)=>p(w,B/10)),.012,12);F(n,T,.481,.365,.035,.867);let h=.527,_=.57,v=.224;O(r,h,_,v,[[0,.01,u],[.011,.186,u],[.038,.216,"e7ebf3"],[.028,.116,u],[.024,.002,u]],1),O(r,h,_,v,[[.021,.145,z],[.042,.148,z],[.159,.112,z],[.183,.114,P],[.196,.106,P],[.199,.001,P]],1),y(r,a,.432,.516,.189,.093,.091,.115),s.rod(u,[-.375,.339,.16],[-.58,.672,.182],.024);for(let w=0;w<(x?7:3);w++){let U=Jt*w/7;D(s,"a0a0a5",[[-.58,.672,.182],[-.659+.048*W(U),.806+.029*W(U),.183+.057*Y(U)],[-.744+.088*W(U),.94+.051*W(U),.192+.103*Y(U)],[-.783,1.007,.197]],.007,18)}if(x){for(let w of b)y(r,P,h+.066*w,_+.157,v+.097,.021,w>0?.043:.028,.012);for(let w of[0,1])y(n,oe,.031,.558+w*.095,.306,.016);N(s,"515960",-.567,.65,.181,.026,.006,1,1,ut/2,.521)}break}case 19:{let P="e4ffff",z="56cfd4",T="ffe77c",u=w=>[.033+.096*Y(Jt*w)+.043*w,1.75+.208*w+.063*(1-W(Jt*w)),.059+.04*Y(ut*w)],p=[...Array.from({length:20},(w,U)=>u(U/19)),[.157,2.063,.045]];if(D(e,P,p,.023,45),x)for(let w=0;w<19;w+=2)e.rod(z,p[w],p[w+1],.024);e.ball(T,-.407,1.514,.237,.091,.091,.027),N(e,"ffc645",-.407,1.514,.26,.084,.009);for(let w=0;w<8;w++){let U=w*ut/4;e.rod(P,[-.407,1.514,.266],[-.407+.077*W(U),1.514+.077*Y(U),.266],.004)}let h=.462,_=.397,v=.258;O(r,h,_,v,[[0,.002,P],[.006,.108,P],[.038,.116,"bbecff"],[.07,.11,"78cee5"],[.274,.132,"63c8de"],[.293,.132,"99f1f3"],[.302,.129,"befffe"],[.305,.001,"7addf2"]],1),N(r,"b4d9df",h,_+.36,v,.14,.009,1,1,ut/2);for(let w of b)r.rod(P,[h+w*.108,_+.042,v],[h+w*.14,_+.36,v],.006);if(r.star("c8fbff",h-.023,_+.151,v+.126,.052),x){for(let w=0;w<14;w++){let U=w*1.927,B=.073+.185*(w*7%13)/13,Z=.107+.074*B;N(r,P,h+Z*Y(U),_+B,v+Z*W(U),.009+.006*(w%2),.0035,1,1,0,0,U),U%Jt<ut&&N(n,"c8f1ff",.19*Y(U),.566+.115*W(U),.31,.009+.005*(w%3),.0035)}for(let w=0;w<4;w++)N(r,"b5eff8",h+.027*w,_+.391+.064*w,v,.019+.006*(w%2),.004);D(r,"dcfcff",[[h-.048,_+.038,v+.104],[h-.048,_+.204,v+.116],[h-.049,_+.35,v+.126]],.006)}break}case 20:{let P="ae6530",z="252e54",T="fff8e4",u=Ae(x?64:21,4,(v,w)=>{let U=1.477+.107*w,B=(U-1.286)/.465,Z=Math.sqrt(1-B*B)*(1-.112*B);return[(.535*Z+.018)*Y(v),U,(.465*Z+.017)*W(v),gt(T)]},0);Lt(e,u);for(let v of b)y(e,T,-.454,1.529+v*.053,-.22,.137,.05,.037,-v*.637);let p=.41,h=.431;O(n,0,p,h,[[0,.001,d],[.005,.141,d],[.031,.14,ve],[.076,.194,ve],[.128,.243,ve],[.167,.263,z],[.182,.267,z],[.192,.262,T],[.205,.266,z],[.207,.249,z],[.189,.246,T],[.179,.001,P]]),y(n,P,0,.607,h,.249,.014,.249),n.ball(T,-.116,.634,.485,.075,.023,.091,-.28,12,0,.37),y(n,"ef8b35",-.12,.666,.486,.041,.016,.05),y(n,T,.111,.634,.51,.06,.026,.068);let _=(v,w)=>{let U=v*.925,B=.328+.022*(1-w);return[B*Y(U),.218+.244*w,B*W(U)*.88]};if(Lt(n,xe(x?36:14,3,(v,w)=>[..._(2*v-1,w),gt(z)],0)),x){for(let v=0;v<3;v++)for(let w=-2;w<3;w++)for(let U of[.026,.047]){let B=Array.from({length:9},(Z,G)=>{let $=G*ut/8,[nt,ot,xt]=_(w*.36+v%2*.109+U*3.45*W($),.06+v*.287+U*4.03*Y($));return[nt,ot,xt+.004]});D(n,T,B,.0034,8)}for(let v=0;v<4;v++)D(n,"ffcd73",Array.from({length:24},(w,U)=>[.064*Y(U*.881)+.017*v,.634+.002*v,h-.029+.122*W(U*.552)]),.006,26),N(n,"89b350",-.058+.029*v,.649,.349,.019,.007,1,1,ut/2);D(n,"eb7a92",Array.from({length:18},(v,w)=>[.11+.0021*w*Y(w*.611),.661,.51+.0021*w*W(w*.611)]),.005,22),D(n,"e4d9cd",[[.178,.642,.356],[.121,.72,.35],[.175,.799,.328]],.007)}break}case 21:{let P="562e24",z="d69a4d",T="c2c0bc";g(on);for(let p of b)y(n,c,p*.079,.531,.288,.099,.168,.039,-p*.19),D(n,"b47854",[[p*.131,.698,.277],[p*.157,.55,.293],[p*.144,.422,.254]],.006);for(let p=-2;p<=2;p++)y(n,"fff5de",.027*p,.722,.343,.023,.079,.022,p*.108);r.rod(T,[.394,.33,.219],[.548,.741,.249],.017),r.ball(T,.561,.794,.259,.059,.108,.026,-.36,14,.25),y(r,"827277",.561,.798,.279,.047,.086,.012,-.36),s.box("462626",-.455,.517,.232,.434,.093,.263,.014,.022);for(let p of b)s.rod(z,[-.666,.554,.228+p*.126],[-.24,.554,.228+p*.126],.005);if(y(s,a,-.433,.462,.192,.084,.072,.091),x){for(let p=0;p<4;p++)y(n,oe,0,.626-.057*p,.311,.017);D(r,on,[[.549,.728,.279],[.528,.809,.287],[.567,.867,.281]],.006)}for(let p=0;p<6;p++){let h=-.455+(p%3-1)*.136,_=.234+(p<3?-.069:.069);if(y(s,p%2?"824934":P,h,.605,_,.068),x)for(let v=0;v<4;v++)C(s,v===0?oe:"bc8768",h+.029*Y(v*2.43),.662+.009*W(v*.942),_+.026*W(v*2.43),.017,.019,.016,v)}break}case 22:{let P="e6b877",z="ffe4ae",T="d97c21",u=(p,h)=>{let _=.285+.234*(1-h)**1.243+.014*W(p*9);return[_*Y(p),.45+.371*h+.021*W(9*p)*(1-h),_*W(p)*.871]};Lt(n,Ae(x?72:26,x?13:5,(p,h)=>[...u(p,h),gt(P).clone().multiplyScalar(.926+.058*W(9*p))],0));for(let p of b)D(n,T,Array.from({length:18},(h,_)=>u(p*_*ut/17,.016)),.017,42);if(n.box("ffda59",0,.727,.308,.131,.129,.091,-.071,.15,.025),x){for(let p=0;p<29;p++){let h=Jt*p/29;if(D(n,z,Array.from({length:8},(_,v)=>u(h,v/7)),.009,8),p%4===2){let[_,v,w]=u(h,.021);y(n,T,_,v-.028,w,.02,.059,.02)}}for(let p=0;p<6;p++)D(n,z,Array.from({length:40},(h,_)=>u(_*Jt/39,.105+p*.151)),.008,62)}O(n,0,.115,.438,[[0,.002,"bb7125"],[.029,.153,"d88e38"],[.12,.218,"e9a348"],[.124,.218,z],[.239,.225,z],[.243,.226,P],[.33,.207,P],[.393,.15,P],[.408,.167,z],[.442,.183,z],[.446,.129,P],[.415,.123,"bd5b17"],[.409,.001,T]],1),x&&N(n,"ffeccc",0,.559,.438,.164,.009,1,1,ut/2);break}case 23:{let P="304637",z="b42e27";A(e,P,[[-.221,1.68],[0,1.962],[.221,1.68]],.031,.124),e.ball("c4392f",0,1.787,.179,.056);let T=(p,h)=>{let _=.382+.013*(1-h)**1.2-.032*h*h;return[_*Y(p),.229+.486*h,_*W(p)*.889]},u=xe(x?72:22,x?44:12,(p,h)=>{let _=(p*2-1)*(.62+.611*(1-h)),v=gt("fffdf1").clone(),w=Math.floor(_*7.8)%2!==0,U=Math.floor(h*11)%2===1;return v.lerp(gt(P),w&&U?.999:w||U?.775:0),[...T(_,h),v]},0);Lt(n,u);for(let p of b)n.rod(P,[p*.129,.692,.279],[p*.181,.83,.166],.02);D(n,z,[[.223,.831,.124],[.191,.72,.255],[.081,.581,.352],[-.237,.401,.298],[-.383,.362,.203]],.023),n.box(z,-.363,.336,.196,.227,.207,.162,-.115,-.48),n.box("d24636",-.351,.381,.257,.223,.112,.086,-.115,-.48),x&&n.ball(oe,-.341,.361,.311,.016),r.rod("ad6940",[.284,.329,.217],[.544,.76,.235],.024),r.ball("b67b4e",.578,.824,.235,.074,.118,.039,-.577),y(r,"99592f",.575,.822,.263,.052,.083,.021,-.577),y(r,a,.408,.501,.209,.085,.101,.061);break}case 24:{let P="c190e9",z="ead6ff";for(let h of b)for(let _=0;_<3;_++){let v=h*(.369+.035*_),w=1.671-.05*_;y(e,l,v,w,.165,.036),x&&y(e,on,v-.009,w+.009,.202,.007)}for(let h=0;h<7;h++){let _=(h-3)*.413;y(n,l,.349*Y(_),.428+.064*(h%2),.313*W(_),.044)}for(let h=0;h<12;h++){let _=Jt*h/12;y(n,"fff1e5",.31*Y(_),.781,.278*W(_),.092,.078,.075)}let T=[.128,.164,.378],u=[.846,1.752,.378],p=(h,_=0)=>[T[0]+h*(u[0]-T[0])-.913*_,T[1]+h*(u[1]-T[1])+.41*_,T[2]];for(let h of[!1,!0]){let _=h?.092:.097,v=xe(x?22:12,6,(w,U)=>{let B=ut-.581+ut*1.37*w,[Z,G,$]=p(U,_*W(B));return[Z,G,$+_*Y(B),gt(P).clone().lerp(gt(z),.45+.36*W(B*2.75))]},1,h);Lt(r,v)}for(let h of[0,1])N(r,z,...p(h),.097,.012,1,1,ut/2,-.424);for(let h=0;h<5;h++){let[_,v,w]=p(.077+h*.093);y(r,"b678d8",_,v,w,.069),x&&y(r,z,_-.018,v+.021,w+.058,.016)}for(let h of b)r.rod(z,p(0,h*.095),p(1,h*.095),.008);y(r,a,.388,.579,.29,.102,.089,.122);break}}return}if(i<45){let x=e.detail,y=(u,p,h,_,v,w,U=w,B=w,Z=0,G=0,$=0,nt=8)=>{let ot=x?nt:6;u.add(wn("bead"+ot,()=>new en(1,ot,Math.max(4,ot*.58|0))),p,h,_,v,w,U,B,Z,G,$)},C=(u,p,h,_=.008,v=9,w=5)=>{let U=new Ei(new Nn(h.map(Xn)),x?v:Math.max(4,v>>1),_,x?w:4,!1);Lt(u,U,p)},D=(u,p,h,_,v,w,U,B=.011,Z=!1)=>{let G=x?28:16,$=x?6:4;u.add(wn("b-ring"+[G,w,B],()=>new Kn(w,B,$,G)),p,h,_,v,1,U/w,1,0,0,Z?ut/2:0)},N=(u,p,h,_,v,w,U,B,Z=0,G=0,$=0)=>u.add(uh,p,h,_,v,w,U,B,Z,G,$),O=(u,p,h,_,v,w,U,B,Z)=>{let G=new Ze().setFromUnitVectors(new J(0,0,1),Xn(w).normalize());y(u,p,h,_,v,U,B,Z,G,0,0,16)},A=(u,p,h,_,v,w,U=0)=>{let B=wn("b-gem",()=>new Gi(1,0));u.add(B,p,h,_,v,w,w,w,U,.23,.17)},I=(u,p,h,_,v,w,U=0,B=0,Z=null)=>{let G=x?[0,.025,.047,.074,.112,.181,.26,.34,.45,.57,.7,.86,.946,1]:[0,.07,.164,.49,.77,1],$=gt(u),nt=gt(p),ot=$.clone();Lt(n,Ae(x?88:28,G.length-1,(xt,Nt)=>{let Xt=G[Math.round(Nt*(G.length-1))],q=W(10*xt),dt=[27,31,36].includes(i)?.031:0,ft=[25,29,32,41,44].includes(i)?.125:0,lt=v+(w-v)*Xt+B*(1-Xt)*q+dt*Y(Xt*ut)-ft*(1-he(Xt,0,.16)),at=typeof U=="function"?U(xt):U*W(xt)**2,wt=h+(_-h)*Xt-(1-Xt)*(at+.29*B*q),_t=Z?Z(xt,Xt):$;return ot.copy(_t).lerp(nt,1-he(Xt,.049,.087)).multiplyScalar(.96+q*B*5*(1-Xt)-.15*Xt**7),[lt*Y(xt),wt,lt*.894*W(xt),ot]},0))},F=(u,p,h,_,v,w,U=0)=>{let B=xe(x?20:10,2,(Z,G)=>{let $=1.19+Z*(Jt-2.38),nt=W($)+.624*(1-G)*Y(ut*Z),ot=Y($);return[p+v*(nt*W(U)-ot*Y(U)),h+v*(ot*W(U)+nt*Y(U)),_+.007*Y(ut*G)]},1,!0);Lt(u,B,w)},X=(u,p,h,_,v,w)=>{if(y(u,w,p,h,_,v,v,.015,0,0,0,12),x)for(let U of b)y(u,hr(w,.26),p+U*v*.331,h,_+.014,v*.157,v*.19,.004)},H=(u,p)=>{I(u,u,.229,.604,.377,.364,0,.002),n.ball(u,0,.583,.247,.209,.166,.077),y(n,u,0,.309,.02,.32,.102,.256,0,0,0,19);for(let h of b)C(n,an(u,.18),[[h*.179,.858,-.047],[h*.206,.809,.138],[h*.162,.704,.256],[h*.139,.641,.309]],.041,12,7),X(n,h*.138,.65,.33,.042,p)},P=(u,p,h,_=.161,v=.564,w=1.006)=>{let U=(B,Z,G=0)=>{let $=.252+w*(1-Z)**.584,nt=$+B*(Jt-2*$),ot=.027*W(nt*7),xt=.247+(v-.247+ot)*(1-Z)**.853+.066*Y(Z*ut)-G;return[xt*Y(nt),_+(.869-_)*Z-.027*W(nt*7)*(1-Z),-.052+xt*.863*W(nt)]};for(let B of[!1,!0])Lt(n,xe(x?62:20,x?15:6,(Z,G)=>{let $=gt(B?p:u).clone().multiplyScalar(.93+.079*W(Z*14*ut));return[...U(Z,G,B?.011:0),$]},0,B));for(let B of[0,1])C(n,h,Array.from({length:11},(Z,G)=>U(B,G/10)),.013,16);return x&&C(n,h,Array.from({length:32},(B,Z)=>U(Z/31,0)),.011,47),D(n,u,0,.803,0,.302,.257,.044,!0),U},z=(u,p,h,_=.016)=>{let v=(h-1.286)/.465,w=Math.sqrt(Math.max(.001,1-v*v))*(1-.112*v);return[u*p,h,.463*Math.sqrt(Math.max(.001,w*w-(p/.534)**2))+_]},T=(u,p,h=.153,_=.014)=>{C(e,p,Array.from({length:27},(v,w)=>{let U=w*Jt/26;return z(u,.208+h*Y(U),1.265+.158*W(U),.032)}),_,34,7)};switch(i){case 25:{H("bba873","bd8340"),e.rod("409c66",[0,1.691,0],[0,1.868,0],.018,.012);for(let h of b)e.ball("4cc783",h*.087,1.907,.006,.122,.054,.061,h*.598),x&&C(e,"9ce899",[[0,1.858,.037],[h*.096,1.916,.063],[h*.157,1.956,.041]],.006);let u=gt("cc8d48"),p=gt("ffe69e");if(Lt(n,Ae(x?84:20,x?28:6,(h,_)=>{let v=Y(ut*11*_+.78*Y(14*h+ut*6*_)),w=.175+.068*_+.008*v;return[w*Y(h),.34+.216*_,.399+w*.751*W(h),u.clone().lerp(p,.316+.289*v)]},0)),D(n,"ab6a34",0,.555,.399,.245,.185,.022,!0),D(n,"f1c785",0,.567,.399,.247,.185,.014,!0),x)for(let h=0;h<32;h++){let _=h*ut/16;y(n,"ffda8b",.245*Y(_),.566,.399+.185*W(_),.012,.015,.024,.23,_)}for(let h of b)C(n,"a46e3e",[[h*.191,.514,.397],[h*.232,.504,.38],[h*.254,.485,.364]],.019);y(n,"bb7339",0,.54,.399,.218,.043,.155);for(let h=-2;h<=2;h++){let _=h*.084,v=.638-.014*h*h,w=.476-.019*h*h;y(n,"e88824",_,v-.009,w-.024,.072,.069,.066),n.star(Fe(h%2?"ffdf42":"ffd74f",1.37),_,v,w+.037,.079,.19*h),x&&y(n,we,_-.013,v+.013,w+.074,.011)}break}case 26:{let u=gt("7aceff"),p=gt("f2aff1"),h=gt("f0fbff"),_=(v,w)=>u.clone().lerp(p,.45+.32*W(v*4+w*6)).lerp(h,.31+.21*W(v*3-w*4));Lt(e,Ae(x?80:28,x?30:11,(v,w)=>{let U=w*ut*.5,B=1-w,Z=.603*W(U)+B**8*(.055+.014*W(9*v)),G=1.543+.574*Y(U)-B**5*(.092-.124*W(v)-.052*W(5*v)),$=_(v,w).lerp(h,w**2*.72).lerp(p,(1-he(w,0,.07))*.7);return[Z*Y(v),G,Z*.943*W(v),$]},1)),I("77c9fb","dfbdf3",.163,.886,.518,.249,v=>.073*(1-W(v))-.019*W(v*5),.055,_),D(n,"b894d1",0,.823,0,.32,.31,.026,!0);for(let v of b)e.tube("9ae3f7",[[v*.573,1.575,.061],[v*.606,1.154,.091],[v*.726,.833,.012],[v*.597,.561,-.082],[v*.728,.349,-.012]],.018),C(e,"e6c3f1",[[v*.477,1.541,-.189],[v*.482,1.127,-.289],[v*.644,.743,-.202],[v*.835,.571,-.263],[v*.822,.374,-.187]],.016,19),x&&C(e,"e9fdff",[[v*.52,1.554,.286],[v*.528,1.24,.277],[v*.629,.947,.239],[v*.532,.729,.236],[v*.653,.608,.187]],.009,19);if(x){C(e,we,[[-.39,1.887,.353],[-.263,2.012,.269],[-.18,2.05,.239]],.016),e.ball(we,.256,1.954,.348,.052,.032,.013,0,10,.58,-.71);for(let v=0;v<17;v++){let w=v*.91,U=.23+v*43%13*.047,B=.519+(.249-.519)*U+.055*(1-U)*W(10*w);n.star(we,B*Y(w),.163+.72*U-(1-U)*(.073*(1-W(w))-.019*W(5*w)),.9*B*W(w),v%3?.013:.024,.11*v)}}break}case 27:{let u=gt("ffe7c2"),p=gt("c3855b");Lt(e,Ae(x?120:32,5,(h,_)=>{let v=.746-.428*_,w=W((x?30:10)*h)*(1-_);return[v*Y(h),1.477+.067*_-.009*w,.89*v*W(h),u.clone().lerp(p,.36-.26*w)]},0)),Lt(e,Ae(x?64:22,x?24:10,(h,_)=>{let v=(_-.057)*1.666,w=.752*W(v);return[w*Y(h),1.542+.646*Y(v),.889*w*W(h),gt("c02520").clone().lerp(gt("ee4730"),_)]},0));for(let h=0;h<12;h++){let _=h*Jt/12+h%3*.14-.17,v=.306+.182*(h*7%4),w=.752*W(v);O(e,"fff2d8",w*Y(_),1.545+.646*Y(v),.889*w*W(_),[Y(_)*W(v),Y(v)*1.16,W(_)*W(v)*1.12],.092,.077,.012)}if(e.ball(on,0,2.184,0,.078,.011,.078),x)for(let h=0;h<6;h++){let _=h*ut/3+.68,v=1.093+h%2*.104,w=.752*W(v);O(e,"fff2d8",w*Y(_),1.545+.646*Y(v),.889*w*W(_),[Y(_)*W(v),Y(v)*1.16,W(_)*W(v)*1.12],.079,.074,.011)}I("58853f","84a847",.508,.89,.469,.248,.162,.009),C(n,"754425",[[.195,.851,.164],[.071,.675,.326],[-.176,.555,.368],[-.316,.446,.287]],.032),n.box("8a4729",-.323,.391,.179,.194,.189,.131,.112,-.522),n.box("a25932",-.329,.416,.229,.206,.098,.063,.112,-.522),X(n,-.373,.409,.26,.021,oe),r.rod("592e21",[.38,.362,.231],[.545,.687,.273],.033,.026),r.rod(oe,[.51,.617,.259],[.546,.69,.274],.039,.036),D(r,"aa7537",.63,.821,.275,.166,.179,.032),D(r,"ffe2a3",.63,.821,.294,.15,.159,.011),x&&C(r,we,[[.53,.877,.301],[.559,.917,.302],[.598,.937,.302]],.011);break}case 28:{e.ball("1c716c",0,1.606,.306,.344,.117,.074,0,18);for(let u of b){e.ball("408d94",u*.129,1.639,.351,.151,.072,.059,-.112*u,13),C(e,"12675f",[[u*.279,1.577,.26],[u*.481,1.439,.141],[u*.51,1.386,-.076],[u*.338,1.372,-.361]],.037);let p=u*.157;if(n.cup("256b69",p,.591,-.335,.112,.112,.481),y(n,"65b3b6",p,.83,-.335,.113,.087,.113),y(n,"15565f",p,.351,-.335,.113,.067,.113),n.cup("ab763d",p,.903,-.335,.044,.044,.064),C(n,"12585c",[[p,.895,-.324],[u*.302,.851,-.146],[u*.266,.756,.095],[u*.221,.64,.223]],.037),x)for(let h of[.472,.733])D(n,"caa36a",p,h,-.335,.113,.113,.014,!0)}e.tube("be8b50",[[-.282,1.636,.358],[-.21,1.703,.375],[0,1.729,.409],[.21,1.703,.375],[.282,1.636,.358],[.214,1.561,.374],[.118,1.557,.398],[0,1.606,.413],[-.118,1.557,.398],[-.214,1.561,.374],[-.282,1.636,.358]],.018,24),n.cup("ad783d",0,.83,0,.286,.347,.119);for(let u of[.779,.87])D(n,"f1ce89",0,u,0,u>.8?.319:.293,.286,.022,!0);if(C(n,"216662",[[0,.417,.302],[0,.623,.298],[0,.77,.246]],.024),D(n,"176461",0,.429,0,.363,.301,.038,!0),x)for(let u=-2;u<=2;u++)y(n,"f9df97",.314*Y(u*.513),.824,.301*W(u*.513),.015);break}case 29:{for(let u=0;u<=12;u++){let p=u*ut/12;y(e,"fff9ec",.453*W(p),1.413+.31*Y(p),.043,.116,.103,.124,0,0,0,14)}for(let u of b){let p=Array.from({length:18},(h,_)=>{let v=.41+_*.487,w=.138-.0068*_;return[u*(.534+w*Y(v)),1.531+w*W(v),.162+_*.0043]});if(e.tube("e1ceb8",p,.046,28),x)for(let h=0;h<9;h++)y(e,"f2ebdd",...p[h],.061,.061,.056)}I("92b5d6","6e98c5",.287,.876,.353,.275,.014,.009);for(let u=0;u<13;u++){let p=u*Jt/13;y(n,"fffdf8",.297*Y(p),.824-.048*W(p),.282*W(p),.115,.103,.122,0,0,0,15)}n.rod("fffadf",[0,.788,.364],[0,.655,.359],.014),n.cup("fcf6ed",0,.524,.349,.089,.036,.147),n.ball(ve,0,.651,.355,.073);for(let u of b)y(n,Xe,u*.028,.652,.419,.007);if(y(n,"ffb02e",0,.632,.426,.013),x)for(let u=-6;u<=6;u++){let p=u*.22,h=.349+.009*W(p*10);C(n,"b0cfe9",[[h*Y(p),.372,.896*h*W(p)],[.358*Y(p),.46,.296*W(p)],[.325*Y(p),.65,.288*W(p)]],.007,5)}break}case 30:{if(e.ball(c,0,1.32,-.114,.586,.533,.497,0,18),C(e,"f6f5ef",Array.from({length:31},(u,p)=>{let h=p*Jt/30;return[.509*Y(h),1.29+.43*W(h),.145+.043*W(h)]}),.068,65,10),x)for(let u=0;u<16;u++){let p=u*Jt/16;y(e,"fcf8ef",.506*Y(p),1.29+.43*W(p),.158+.04*W(p),.139,.071,.072,-p,0,0,16)}for(let u of[.773,.841])D(n,"edb743",0,u,0,.347,.328,.048,!0);n.ball("fff6e6",0,.492,.235,.218,.216,.074);for(let u of b)y(n,"1f3354",u*.367,.596,-.159,.113,.276,.124,u*.627,0,0,16);if(r.ball("e0f5ff",.297,.519,.333,.168),x)for(let u=0;u<12;u++){let p=u*2.36,h=.133*Math.sqrt((u+1)/12);n.star(we,.297+h*W(p),.519+h*Y(p),.336+Math.sqrt(.168**2-h*h),.016)}break}case 31:{S(.179,1.775,.079,"d62974");for(let u=0;u<7;u++)y(e,"ff559c",.169+.075*Y(u*.897),1.811,.067+.065*W(u*.897),.035,.082,.03,-.72*Y(u*.897));I("85975c","b2b579",.467,.877,.483,.25,u=>.2*Math.max(0,1-Math.abs(Y(u))),.009),I("a33a2e","f06744",.763,.892,.366,.283,u=>.13*Math.max(0,1-Math.abs(Y(u))),.004);for(let u of b)C(n,"ebc581",[[u*.311,.851,.093],[u*.117,.778,.311],[0,.732,.345],[u*.053,.655,.359]],.013);if(y(n,"d0925d",0,.731,.348,.033),n.ball("754526",0,.563,-.322,.297,.292,.116),x)for(let u=-4;u<=4;u++)for(let p=0;p<2;p++){let h=u*.336+p*.149,_=.224+p*.224,v=.483-.233*_+.031*Y(ut*_)+.009*(1-_)*W(h*10),w=.467+.41*_-.2*(1-_)*(1-Math.abs(Y(h)));y(n,"edd591",v*Y(h),w,.897*v*W(h),.014)}break}case 32:{H("74a23f","d9ae31");for(let u=0;u<16;u++){let p=u*ut/8;y(e,u%2?"e99e21":"ffcb38",.565*W(p),1.352+.522*Y(p),.022*(u%2),.201,.126,.097,p,0,0,20)}e.loop("ffcb47",0,1.301,.14,.518,.041,0,0,.923),r.ball("d99112",.485,.569,.333,.171,.175,.109);for(let u=0;u<10;u++){let p=u*ut/5;r.rod("ffc13c",[.485+.131*Y(p),.569+.131*W(p),.351],[.485+.218*Y(p),.569+.218*W(p),.351],.053,.011)}r.rod("dea525",[.576,.547,.31],[.821,.727,.293],.054,.026),r.rod(oe,[.812,.721,.293],[.868,.763,.289],.034,.076),D(r,"f2b020",.317,.574,.245,.116,.117,.021),r.ball(Fe("ffe46b",1.43),.485,.569,.409,.135,.135,.047),D(r,oe,.485,.569,.415,.145,.145,.017);break}case 33:{let u="141d55",p="ffdb85",h=[[0,1.654,0,.431],[-.011,1.718,0,.408],[-.024,1.825,0,.365],[-.063,1.95,0,.298],[-.143,2.073,0,.244],[-.244,2.145,0,.179],[-.377,2.155,0,.114],[-.506,2.081,0,.065],[-.63,1.916,0,.003]],_=new Nn(h.map(B=>Xn(B.slice(0,3)))),v=(B,Z)=>{let G=Z*(h.length-1),$=Math.min(h.length-2,Math.floor(G)),nt=G-$,ot=(h[$][3]*(1-nt)+h[$+1][3]*nt)*(1+.023*W(B*7)),xt=_.getPoint(Z),Nt=_.getTangent(Z);return[xt.x+ot*Y(B)*Nt.y,xt.y-ot*Y(B)*Nt.x,xt.z+ot*W(B)]};Lt(e,Ae(x?48:20,x?52:16,(B,Z)=>[...v(B,Z),gt(Z>.09&&Z<.157?"28336c":u)],0));let w=(B,Z)=>{let G=.328+.399*Z;return[G*Y(B),1.65+.154*G*Y(B)+.031*W(3*B)*Z+.027*Z*Z,.92*G*W(B)]};for(let B of[!1,!0])Lt(e,xe(x?68:24,x?12:4,(Z,G)=>{let[$,nt,ot]=w(Z*Jt,G);return[$,nt-(B?.041:0),ot,gt(B?"13173c":"172059")]},0,!B));C(e,u,Array.from({length:35},(B,Z)=>w(Z*Jt/34,1)),.026,63,7),F(e,.061,1.945,.319,.063,p,-.58);let U=P(u,"203369","ebb955",.104,.631,.495);if(x){for(let B of b)for(let Z=1;Z<=5;Z++){let G=B<0?.982:.018,[$,nt,ot]=U(G,Z*.122);n.star(oe,$,nt,ot+.021,Z%3?.021:.034,.23*Z)}for(let B=0;B<44;B++){let Z=B*2.409,G=.178+.574*(B*17%43)/43,[$,nt,ot]=v(Z,G);e.star(B%4?oe:p,$,nt,ot+.007,.014+B%3*.008,.23*B)}for(let B=0;B<20;B++){let Z=B*2.399,G=w(Z,.46+.401*(B%3)/2);e.star(p,G[0],G[1]-.046,G[2],.017,.15)}}e.star(oe,-.625,1.894,.003,.047),n.star(Fe(oe),0,.793,.305,.082);for(let B of b){let Z=-.415+B*.105,G=.582,$=.274+.022*B,nt=.454*B;N(s,"9f7430",Z,G,$,.235,.273,.061,0,-nt,-.22),N(s,"f5dda6",Z,G+.005,$+.018,.221,.262,.059,0,-nt,-.22),N(s,u,Z,G+.005,$+.054,.218,.265,.012,0,-nt,-.22),x&&s.star(p,Z,G+.011,$+.077,.042,.21*B)}s.rod("d5a64c",[-.415,.448,.251],[-.415,.714,.309],.022),y(s,u,-.409,.466,.208,.095,.08,.082,0,0,0,14),r.rod("d9a64b",[.381,.265,.186],[.629,.959,.264],.027,.021),r.star(Fe("ffe15e"),.643,1.011,.262,.138,-.237),A(r,"fffabb",.643,1.011,.286,.069);break}case 34:{let u="cbd0d0",p="67707c",h="cdaa60";P("ac1d31","d84442","c62433",.233,.647,1.358);for(let v of b){let w=[[v*.196,1.584,.217],[v*.244,1.739,.212],[v*.294,1.835,.177],[v*.253,1.932,.141],[v*.246,2.022,.193]];for(let U=0;U<4;U++)e.rod(U%2?"ded2aa":"baa578",w[U],w[U+1],.094-.02*U,U===3?.003:.072-.019*U),U<3&&y(e,"c0ad87",...w[U+1],.074-.019*U,.048-.008*U,.073-.019*U);y(n,p,v*.313,.727,.039,.177,.101,.192,-v*.284,0,0,19),y(n,u,v*.311,.766,.049,.175,.115,.193,-v*.284,0,0,20),y(n,qu,v*.207,.83,.167,.044),C(n,"858d98",[[0,.428,.348],[v*.153,.472,.316],[v*.319,.56,.19]],.014),C(n,"f5f2df",[[0,.461,.354],[v*.147,.503,.323],[v*.321,.585,.19]],.012)}I(u,"e2e4df",.518,.848,.391,.301,.097,.003);let _=(v,w,U)=>{let B=.192*(.057+.94*Math.sin(Math.pow(w,.765)*1.58)),Z=2*v-1;return[-.321+Z*B,.231+.561*w+.072*w*(1-Z*Z),U+.052*(1-Z*Z)]};for(let v of[!1,!0])Lt(n,xe(x?20:8,x?16:6,(w,U)=>{let B=_(w,U,v?.218:.27),Z=w<.107||w>.893||U<.114||U>.918;return[...B,gt(v||Z?"dae0e1":"176545")]},1,v));for(let v of[0,1])C(n,u,Array.from({length:10},(w,U)=>_(v,U/9,.253)),.026,16);C(n,u,Array.from({length:9},(v,w)=>_(w/8,1,.248)),.028),C(n,"e8e8e1",[[0,.767,.298],[0,.674,.323],[0,.466,.354]],.009,9);for(let v of b)y(n,"bcc7ca",v*.155,.706,.264,.051,.072,.021,-.367*v),y(n,"cf474a",v*.155,.713,.286,.026,.028,.013),C(n,"8c939c",[[v*.178,.755,.269],[v*.089,.698,.306],[0,.665,.327]],.011,7);n.rod(p,[-.364,.524,.014],[-.326,.533,.273],.048),n.star(ve,-.326,.621,.339,.149,.055),A(n,u,-.326,.621,.36,.067),r.rod("8d6131",[.372,.335,.224],[.521,.679,.229],.028),r.rod(h,[.379,.731,.228],[.669,.604,.228],.027),A(r,"ffcb5c",.516,.669,.232,.052);for(let v of b)r.rod(v>0?"fff0ba":"ecd691",[.52+v*.025,.675,.226],[.81,1.344,.227],.043,.004);A(r,h,.375,.336,.224,.04);break}case 35:{E("352043","6843a9"),P("744cbc","bba5fd","b286e3",.144,.632,1.024),T(-1,"f4f2ff",.154,.021),C(e,"d2cef1",[[-.369,1.253,.357],[-.433,1.093,.279],[-.498,1.206,.203],[-.524,1.314,.078]],.009,16);for(let u of b)C(n,"704b96",[[u*.176,.81,.164],[u*.113,.688,.259],[0,.559,.305]],.043),y(n,"f9f0ff",u*.066,.762,.291,.091,.054,.043,-.272*u);A(n,"9360eb",0,.744,.336,.049);for(let u=0;u<2;u++)X(n,0,.55-u*.085,.306,.022,oe);for(let u of b){let p=u>0?.483:-.357,h=u>0?.638:.568,_=.242,v=u>0?r:s;y(v,a,u*.396,.467,.188,.097,.068,.08,0,0,0,13),N(v,"fffdfb",p,h,_,.23,.309,.027,-.153*u),A(v,"9952ff",p,h,_+.023,.052),v.star(we,p,h,_+.069,.027)}break}case 36:{let u="491c39",p="f9b76c";I(u,p,.409,.882,.463,.268,_=>.124*Math.abs(W(_)),.01,(_,v)=>{let w=.188*Math.cos(18*_+v*17)**42+.122*Math.cos(18*_-v*17)**42;return gt("461933").clone().lerp(gt("f7a65e"),w)});for(let _=0;_<(x?32:16);_++){let v=_*Jt/(x?32:16),w=.391-.123*Math.abs(W(v));y(n,"e8a651",.463*Y(v),w-.026,.414*W(v),.028,.038,.017,0,v),x&&C(n,"f2cb77",[[.436*Y(v),w+.056,.393*W(v)],[.454*Y(v),w+.031,.402*W(v)],[.463*Y(v),w,.414*W(v)]],.006,5)}let h=Array.from({length:26},(_,v)=>{let w=(v/25-.5)*ut;return[.531*Y(w),1.207+.493*W(w),.098+.139*W(w)]});C(e,"79416c",h,.048,38,9);for(let _ of b)C(e,"79416c",[[_*.53,1.214,.102],[_*.547,1.034,.081],[_*.558,.934,.046]],.046),C(e,p,[[_*.5,1.61,.051],[_*.55,1.552,.126],[_*.544,1.437,.122]],.005),e.star(p,_*.544,1.43,.122,.032);if(x)for(let _=2;_<24;_+=2){let[v,w,U]=h[_];e.star(p,v,w,U+.049,.023,.2*_)}for(let _=-1;_<=1;_++){let v=.324+_*.264,w=.667-.024*_*_,U=.477-.073*_*_;if(N(r,p,v,w,U,.221,.324,.023,-_*.103),N(r,u,v,w,U+.014,.206,.307,.012,-_*.103),x&&D(r,"b98368",v,w,U+.022,.086,.126,.005),_<0)F(r,v,w,U+.026,.073,p,-.4);else if(_===0)r.star(Fe(p),v,w,U+.031,.078,.09);else{y(r,p,v,w,U+.023,.043,.043,.007);for(let B=0;B<8;B++){let Z=B*ut/4;r.rod(p,[v+.052*Y(Z),w+.052*W(Z),U+.026],[v+.078*Y(Z),w+.078*W(Z),U+.026],.006,.001)}}}break}case 37:{D(e,Fe("ffe49a"),0,2.027,0,.268,.221,.012,!0),e.star(oe,0,2.03,.228,.082),I("fff4d6","dfbe6a",.216,.88,.474,.241,.008,.019);for(let u of b){for(let p=0;p<6;p++){let h=u*(.631+.023*p),_=1.044-.086*p;y(n,p%2?"fff9ed":"f8ecd8",h,_,-.316,.108,.471-p*.03,.082,-u*(.724+p*.122),0,0,18),y(n,"fffefa",u*(.432+.033*p),.993-.054*p,-.234,.091,.321-p*.026,.087,-u*(.709+p*.116),0,0,14)}if(y(n,"fff3db",u*.364,.526,.116,.128,.169,.134,-.254*u,0,0,20),C(n,"dfb870",[[u*.124,.761,.221],[u*.149,.551,.312],[u*.224,.281,.367]],.009,11),x)for(let p=0;p<3;p++)n.star("e5b568",u*(.239+.062*p),.353+.018*p,.34-.047*p,.022)}for(let u=0;u<18;u++){let p=u*ut/9;y(n,"fffdf9",.317*Y(p),.798-.038*W(p),.292*W(p),.099,.112,.106,.23*Y(p),0,0,16)}n.star("ecba56",0,.667,.365,.099),y(n,Fe("fff6d9"),0,.667,.342,.053);break}case 38:{for(let u of b){let p=[[u*.226,1.613,.133],[u*.264,1.723,.179],[u*.371,1.818,.166],[u*.388,1.919,.086]];for(let h=0;h<3;h++){let _=.106-h*.033;e.rod(h%2?"24162b":"382332",p[h],p[h+1],_,h===2?.001:_-.027),h!==2&&y(e,"2d1c27",...p[h+1],_-.019)}for(let h of[!1,!0])Lt(n,xe(x?42:14,5,(_,v)=>{let w=.201+.522*_,U=.433+.11*Math.abs(Y(3*ut*_))-.042*_,B=.879+.122*Y(ut*_)-.44*_;return[u*w,U+(B-U)*v,-.194-.151*Y(ut*_)-(h?.016:0),gt(h?"2a1a29":"4b2537")]},0,h===u>0));C(n,Xe,[[u*.197,.871,-.193],[u*.446,.795,-.337],[u*.723,.439,-.191]],.021),C(n,"6f2950",[[u*.167,.812,.201],[u*.114,.678,.258],[0,.582,.296]],.036)}g("771e4c",.762);for(let u=0;u<2;u++)X(n,0,.52-.088*u,.307,.018,"ac6d80");if(A(r,"b556fb",.478,.631,.362,.306,.167),x){let p=wn("b-die",()=>new Gi(1,0)).attributes.position,h=new sn(.17,.23,.167),_=new Set;for(let v=0;v<p.count;v++){let w=v%3===2?v-2:v+1,U=$=>new J().fromBufferAttribute(p,$).applyEuler(h).multiplyScalar(.307).add(Xn([.478,.631,.362])).toArray(),B=U(v),Z=U(w),G=[B.join(),Z.join()].sort().join("|");_.has(G)||C(r,"e7a9fe",[B,Z],.004,2,4),_.add(G)}}break}case 39:{let u="dfebfb",p="9377d8";T(1,u,.146,.022),T(1,p,.17,.01);let h=["86dcff","dad4ff","9764db","91cdf5"];for(let _=0;_<9;_++){let v=-1.47+_*.431,w=.208+.172*W(v),U=1.274+.168*Y(v),[B,,Z]=z(1,w,U,.059);A(e,h[_%4],B,U,Z,.028+_%3*.006)}for(let _=0;_<4;_++){let[v,w,U]=z(1,.288+_*.058,1.423+.039*_,.039);e.star(an(h[_],.31),v,w,U,.092-.014*_,-.511)}P("3b3272","aab2ca","dad7fc",.098,.512,.99),I("8585a2","e9e7f9",.257,.787,.393,.3,.025,.004),D(n,"e0dfe9",0,.464,0,.386,.336,.026,!0),C(n,"372e69",[[-.365,.302,.185],[-.104,.535,.319],[.216,.816,.196]],.076,15,8),C(n,"d6d6f5",[[-.361,.337,.241],[-.097,.572,.383],[.227,.812,.278]],.021,15),A(n,ve,.226,.792,.293,.067),r.cup("b5edff",.526,.94,.239,.164,.001,.268,0,4),r.cup("b194dd",.526,.666,.239,.001,.164,.28,0,4);for(let _=0;_<4;_++){let v=_*ut/2,w=[.526+.165*Y(v),.806,.239+.165*W(v)];for(let U of[1.073,.528])C(r,h[_],[[.526,U,.239],w],.007,2,4)}r.star(we,.521,.878,.377,.036);break}case 40:{for(let u of b){let p=u*.173;e.ball("946d3e",p,1.609,.305,.161,.144,.076,0,16),e.ball("53665c",p,1.614,.344,.144,.121,.051,0,14),D(e,"d19554",p,1.614,.382,.135,.113,.016),C(e,"79412c",[[u*.302,1.602,.292],[u*.445,1.437,.201],[u*.517,1.344,-.083]],.036),x&&C(e,"ffdfb4",[[p-.094,1.626,.394],[p-.05,1.669,.399],[p-.018,1.677,.399]],.008),C(n,"834e32",[[u*.197,.843,.121],[u*.14,.722,.254],[-u*.038,.585,.333],[-u*.231,.472,.273]],.032),y(n,oe,u*.124,.716,.285,.022)}e.rod("a16735",[-.078,1.612,.306],[.078,1.612,.31],.027);for(let u of b)for(let p=0;p<3;p++)e.rod("56b28b",[u*.414,1.694-.051*p,-.039],[u*(.495+.038*p),1.851-.089*p,.007],.044,.003);if(I("6e3f32","aa693f",.216,.71,.422,.314,.029,.003),y(n,"895334",0,.333,.345,.123,.081,.021,0,0,0,16),C(n,"e99f67",[[-.127,.376,.351],[0,.339,.374],[.127,.376,.351]],.006,9),x)for(let u=-7;u<=7;u++){let p=u*.175;y(n,"ce8954",.419*Y(p),.235-.026*W(p)**2,.369*W(p),.012,.005,.01)}D(n,"74422c",0,.495,0,.387,.336,.033,!0);for(let u=0;u<6;u++){let p=(u-2.5)*.462,h=.393*Y(p),_=.348*W(p),v=.461+.021*W(5*p),w=["ff9a2e","ffb636","a764df","53adfb","4ae7e6","b7fc48"][u];y(n,w,h,v,_,.064,.069,.063,0,0,0,14),n.cup("97603b",h,v+.068,_,.026,.025,.047),D(n,"d9ad6a",h,v+.061,_,.034,.034,.009,!0),x&&y(n,we,h-.019,v+.014,_+.06,.008)}R("61d596",.475,.576,.279);for(let u=0;u<6;u++)r.star(Fe("c4fff6"),.483+.041*Y(u*1.71),.854+.046*u,.273,.017+.006*(u%3),.31*u);r.ball(we,.425,.637,.376,.018);break}case 41:{let u="21202b",p="bcf42e",h="e631bd";e.ball("191922",0,1.657,-.043,.503,.267,.459,0,17),e.ball("21202c",-.092,1.598,-.399,.471,.039,.391,.134,16),e.ball(u,0,1.917,-.031,.044,.016,.047),e.ball(p,0,1.674,.41,.129,.061,.032),N(e,"383742",0,1.63,.441,.299,.043,.023);for(let v of b){for(let w=0;w<3;w++)e.rod("22212d",[v*(.403+.018*w),1.816-.019*w,.021],[v*(.452+.061*w),2.018-.047*w,.011],.037,.002);if(x){C(e,"3b3b43",[[v*.266,1.603,.346],[v*.218,1.748,.342],[v*.197,1.862,.197],[0,1.918,-.023]],.005);for(let w=1;w<4;w++)y(e,"181827",v*.033*w,1.634,.458,.008)}}I(u,"261e32",.306,.864,.405,.27,.005,.008),D(n,"191826",0,.829,0,.3,.268,.062,!0),n.ball(u,0,.724,-.248,.391,.238,.157);for(let v of b)C(n,"16131d",[[v*.069,.84,.316],[v*.083,.706,.292],[v*.097,.544,.306]],.013);let _=(v,w,U,B,Z,G)=>{if(y(v,G,w,U,B,Z*.734,Z,.013,.287),x)for(let $=0;$<9;$++){let nt=$*Jt/9,ot=Z*(1.28+.69*Y(61*$));C(v,G,[[w,U,B],[w+Y(nt)*ot*.76,U+W(nt)*ot*.85,B+.002],[w+Y(nt)*ot,U+W(nt)*ot,B-.004]],Z*($%3?.095:.153),4,4),y(v,G,w+Y(nt)*ot*1.16,U+W(nt)*ot*1.13,B,Z*.125)}};_(n,.116,.437,.329,.073,h),_(n,-.129,.49,.327,.043,p),_(s,-.379,.637,.174,.056,h),_(r,.369,.646,.173,.042,p),C(n,p,[[-.051,.786,.318],[.002,.774,.333],[.008,.624,.302]],.014),C(n,p,[[-.038,.777,.322],[-.038,.715,.31],[-.028,.667,.296]],.009),s.cup("91c21b",-.475,.599,.239,.105,.105,.347,.116),s.cup(Xe,-.5,.798,.239,.093,.053,.068);for(let v of b)D(s,"ff39cc",-.475-v*.021,.599+v*.171,.239,.105,.105,.017,!0);s.cup("ec49ac",-.507,.843,.239,.036,.036,.043),s.ball("c7f72b",-.505,.85,.276,.017,.012,.008),x&&C(s,"d4eb54",[[-.405,.473,.322],[-.428,.602,.333],[-.442,.749,.342]],.008);break}case 42:{let u=Fe("3aeaff"),p=Fe("f937ce"),h="271936";C(e,"6697d1",[[-.526,1.392,0],[-.457,1.689,.012],[0,1.889,.007],[.457,1.689,.012],[.526,1.392,0]],.036,29,7);for(let _ of b){e.ball(h,_*.546,1.326,.036,.128,.221,.191),C(e,u,Array.from({length:25},(U,B)=>[_*(.568-.011*W(B*ut/12)),1.326+.212*Y(B*ut/12),.036+.193*W(B*ut/12)]),.016,28);for(let U=0;U<3;U++){let B=[.154,.115,.073][U],Z=_*(.636+.024*U);C(e,[u,"c557eb",p][U],Array.from({length:23},(G,$)=>{let nt=$*ut/11;return[Z-.033*_*W(nt),1.326+B*1.117*Y(nt),.034+B*W(nt)]}),U===0?.018:.012,30)}C(e,"8f4d98",[[_*.509,1.383,.17],[_*.321,1.401,.386],[0,1.396,.464]],.012),C(e,"a154a7",[[_*.503,1.294,.18],[_*.419,1.17,.309],[_*.189,1.104,.416],[0,1.199,.477]],.009);let v=gt("4ff6fe"),w=gt("ffa8f3");if(Lt(n,xe(x?21:8,x?30:8,(U,B)=>{let Z=(.246+B*.211+U*1.821)*_,G=.379-.067*B**2,$=v.clone().lerp(w,.5+.49*Y(B*13+3*U));return[G*Y(Z),.341+.516*B,.87*G*W(Z),$]},1,_<0)),y(_<0?s:r,a,_*.313,.553,.269,.114,.072,.147,.043,0,0,15),x)for(let U=0;U<14;U++){let B=U/13,Z=.245+.211*B,G=.383-.067*B*B;N(n,ve,_*G*Y(Z),.346+.493*B,.87*G*W(Z),.024,.014,.016)}}n.box("33284a",0,.436,.383,1.044,.102,.396,0,0,.203),N(n,"28203d",0,.208,.286,.085,.374,.073),N(n,"17152c",0,.031,.286,.203,.038,.231),N(n,"bc6fd8",0,.216,.326,.012,.322,.012);for(let _ of b){let v=_*.286;n.cup("191631",v,.513,.398,.177,.177,.038,0,28,.203),C(n,u,Array.from({length:22},(w,U)=>{let B=U*Jt/21;return[v+.162*Y(B),.532-.033*W(B),.398+.159*W(B)]}),.009,26),n.cup("ee40d0",v,.532,.398,.053,.053,.017,0,16,.203);for(let w=0;w<3;w++)N(n,w===1?u:p,_*(.411+.036*w),.46,.496,.025,.018,.033,0,0,.203)}for(let _=-1;_<=1;_++)N(n,"0c081b",_*.039,.496,.369,.011,.017,.245,0,0,.203),N(n,_===0?p:u,_*.039,.506+_*.012,.363-_*.041,.032,.022,.037,0,0,.203);N(n,"ab61c4",0,.41,.59,.988,.018,.012);break}case 43:{let u="90bed9",p="d2edfb";e.ball("ffca1b",0,1.312,-.142,.569,.518,.469,0,19),e.loop("f2c62a",0,1.283,.166,.497,.05,0,0,.886),e.loop("ffef9f",0,1.292,.184,.501,.014,0,0,.889),I("ffc81b","fce37c",.221,.88,.413,.243,0,.011,(v,w)=>{let U=Math.max(0,Y(5*v+w*.46))**26;return gt("ffc212").clone().lerp(gt("fff7c5"),.448*U)}),C(n,"d59210",[[0,.739,.243],[0,.476,.321],[0,.259,.371]],.009);for(let v=0;v<3;v++)X(n,.037,.391+.126*v,.361-.031*v,.027,"ffdc51");let _=(v,w)=>{let U=Y(w*1.426);return[-.736+.635*U*Y(v),2.181-.298*(1-W(w*1.426))+.106*Y(v)*U-.046*Math.cos(8*v)*U**7,-.063+.632*U*W(v)]};s.rod("a4bccc",[-.473,.442,.18],[-.735,2.186,-.063],.016),C(s,d,[[-.404,.521,.209],[-.396,.412,.221],[-.437,.39,.21],[-.477,.438,.181],[-.489,.56,.155]],.032),Lt(s,xe(x?64:32,x?12:5,(v,w)=>{let U=Jt*v,B=.41+.38*W(U*8);return[..._(U,w),gt(u).clone().lerp(gt(p),B)]},1,!0));for(let v=0;v<8;v++){let w=v*ut/4;C(s,"789bbe",Array.from({length:11},(U,B)=>_(w,B/10)),.009,15),y(s,"5a89ac",..._(w,1),.018,.033,.018)}s.ball("629ac6",-.736,2.191,-.063,.026,.058,.026),C(s,p,Array.from({length:49},(v,w)=>_(w*Jt/48,1)),.009,57);break}case 44:{let u=["a6aa80","cf8151","e5a643","e19d87","ffe3b4","bb623c"].map(gt);I("cc945c","8c976b",.243,.841,.391,.287,.011,.003,(h,_)=>{let v=Math.floor((h+ut)*16/Jt),w=Math.floor(_*4.01);return u[(v+w*2+(w===2?1:0))%6].clone().multiplyScalar(.971+.067*W(h*48))});for(let h of b){let _=h<0?s:r;Lt(_,Ae(x?32:12,x?24:8,(v,w)=>{let U=w*.31-.144,B=.151*Y(v),Z=w<.115?gt("ce7947"):u[(Math.floor((v+ut)*8/Jt)+Math.floor(3*w)*2)%6];return[h*.354+B*.935-h*U*.358,.615+U*.935+B*.358*h,.051-.19*U+.151*W(v),Z]},0))}D(n,"dec191",0,.811,0,.31,.271,.07,!0),C(n,"ffe4b1",[[0,.793,.271],[0,.523,.32],[0,.252,.35]],.034);for(let h=0;h<3;h++){let _=.376+h*.142,v=.366-h*.016;if(y(n,"ad6138",0,_,v,.061,.025,.023,.07),x)for(let w of b)y(n,"7b4928",w*.019,_,v+.026,.006)}if(C(n,"f1d4aa",[[-.208,.834,.13],[-.152,.697,.282],[.096,.529,.341],[.266,.428,.296]],.016,15),x)for(let h=-10;h<=10;h++){let _=h*.207;C(n,"e2c697",[[.379*Y(_),.336,.341*W(_)],[.351*Y(_),.5,.312*W(_)],[.309*Y(_),.724,.278*W(_)]],.004,6)}if(n.ball("d7aa70",.273,.437,.302,.126,.135,.089),x){for(let h=-3;h<=3;h++){let _=h*.162;C(n,"ffe4b2",Array.from({length:10},(v,w)=>{let U=(w/9-.5)*2.51;return[.273+.127*(Y(U)*.69+W(U)*Y(_)*.73),.437+.132*(Y(U)*.73-W(U)*Y(_)*.69),.302+.09*W(U)*W(_)]}),.007,12)}for(let h=-5;h<=5;h++){let _=h*.257;C(n,"f6d59e",[[.316*Y(_),.746,.271*W(_)],[.381*Y(_),.795,.338*W(_)],[.344*Y(_),.87,.293*W(_)]],.011,8)}}break}}return}{let x=n.detail,y=(T,u,p,h,_,v,w=v,U=v,B=0,Z=0,G=0)=>{T.add(wn("tailor-c-gem",()=>new en(1,9,6)),u,p,h,_,v,w,U,B,Z,G)},C=(T,u,p,h,_=.006,v=6)=>{if(x)for(let w=0;w<v;w++){let U=B=>p.map((Z,G)=>Z+(h[G]-Z)*B/v);T.rod(u,U(w+.06),U(w+.59),_)}},D=(T,u,p,h=null,_=!1)=>{let v=Ae(x?56:18,u.length-1,(w,U)=>{let[B,Z,G,$=0,nt=0]=u[Math.round(U*(u.length-1))],ot=h?h(w,U,B):p;return[nt+Z*Y(w),B,$+G*W(w),gt(ot)]},_?3:0);Lt(T,v)},N=(T,u=.303,p=.027,h=null,_=!1)=>{let w=Ae(x?h?96:44:18,x?h?46:20:9,(U,B)=>{let Z=u+B*(.863-u),G=(Z-.564)/.372,$=Math.sqrt(1-G*G)*(1-.101*G-.16*he(-G,.42,1)),nt=.021+p*(1-B)**2+Math.max(0,.317-Z)*1.08,ot=($*.351+nt)*Y(U),xt=($*.301+nt)*W(U),Nt=h?h(U,ot,Z,B):T;return[ot,Z,xt,gt(Nt).clone().multiplyScalar(.954+.053*W(U)-.166*B**5)]},_?3:0);Lt(n,w)},O=(T,u,p=0)=>{for(let[h,_]of[[s,-1],[r,1]]){let v=Ae(x?22:11,x?24:8,(w,U)=>{let B=Y((U*.702-.21)*ut),Z=Math.sqrt(1-B*B)*(.15-.019*B),G=Y(w)*Z,$=.259*B,nt=U<.145?u:T,ot=p*(W(9*w)+W(32*U));return[_*.352+G*.935-_*$*.358,.605+$*.935+G*.358*_,.042-.049*B+W(w)*Z,gt(nt).clone().multiplyScalar(1+ot)]},p?3:0);Lt(h,v)}},A=(T,u,p,h,_=.08)=>{let v=u<0?-1:1,w=i===62?"f3ebdf":a;T.ball(w,(u+.413*v)*.5,(p+.459)*.5,(h+.162)*.5,_*1.1,_*.99,_+.023),T.ball(w,u,p,h,_,_*.89,_*.88),x&&y(T,an(w,.18),u-.052*v,p+.047,h+.056,_*.55,_*.47,_*.53,-v*.417)},I=(T,u,p=.156)=>{for(let h of b){let _=o[h<0?0:1];D(_,[[p,.126,.141,.029,h*.165],[p+.016,.157,.163,.025,h*.165],[p+.053,.159,.162,.024,h*.165],[.256,.147,.158,.018,h*.165],[.355,.129,.137,.005,h*.16]],T,(v,w)=>w<.47?u:T)}},F=(T,u,p)=>{for(let h of b){let _=o[h<0?0:1];if(_.ball(u,h*.165,.037,.079,.15,.036,.168,0,12),_.ball(T,h*.165,.086,.086,.148,.089,.171,0,14),x){for(let v of b)_.rod(p,[.165*h+.061*v,.204,.145],[.165*h-.044*v,.126,.22],.009);_.loop(p,.165*h,.191,.033,.124,.01,ut/2,0,1.08)}}},X=(T,u=ve,p=oe)=>{for(let h of b){let _=xe(x?13:5,x?18:6,(v,w)=>{let U=h*v*(.022+.213*w),B=.487+.37*w,Z=(B-.564)/.372,G=.335*Math.sqrt(Math.max(.013,(1-Z*Z)*(1-.101*Z)**2-(U/.38)**2)),$=.036*Math.sin((v-.63)*ut/.37),nt=v<.638?u:T;return[U,B,G+.054+(v>.638?$:0),gt(nt).clone().multiplyScalar(1-.18*he(v,.69,1))]},0,h<0);Lt(n,_),x&&n.tube(p,[[.018*h,.512,.387],[.092*h,.687,.363],[.152*h,.811,.26]],.006)}},H=(T,u)=>{for(let p of b)n.ball(T,p*.08,.773,.292,.084,.066,.046,-p*.24),x&&n.rod(hr(T,.52),[p*.032,.776,.326],[p*.105,.795,.326],.008);n.ball(u,0,.776,.335,.041,.051,.034)},P=(T,u=.161)=>{for(let p of b)if(e.tube(T,Array.from({length:27},(h,_)=>{let v=Jt*_/26,w=p*.211+u*W(v);return[w,1.262+u*Y(v),.479-.53*w*w]}),.014,23),e.rod(T,[p*(.209+u),1.278,.405],[p*.527,1.288,.121],.011),x){for(let h of[1.79,2.04,2.29])y(e,we,p*.211+u*W(h),1.262+u*Y(h),.486-.53*(p*.211+u*W(h))**2,.009);e.tube(T,[[p*.527,1.288,.121],[p*.549,1.274,-.017],[p*.517,1.246,-.133]],.009)}e.tube(T,[[-.063,1.27,.465],[0,1.292,.482],[.063,1.27,.465]],.012)},z=(T,u,p)=>{for(let h of b)if(n.box(T,h*.143,.548,.435,.314,.366,.049,0,-h*.35),n.box(u,h*.148,.552,.402,.286,.354,.059,0,-h*.35),x){for(let _ of[-1,1])n.rod(p,[h*.032,.553+_*.157,.433],[h*.281,.553+_*.157,.516],.005);n.rod(p,[h*.281,.396,.516],[h*.281,.71,.516],.005);for(let _=0;_<4;_++)n.rod("c6a88d",[.293*h,.419+.043*_,.427],[.293*h,.422+.043*_,.451],.003)}n.cup(T,0,.547,.408,.037,.037,.386);for(let h of[.39,.694])n.loop(p,0,h,.408,.038,.005,ut/2);n.star(p,.153,.55,.472,.073),x&&n.box(T,.018,.328,.367,.047,.11,.013,.11)};switch(i){case 45:{let T="6c93b6",u="e9c8a0",p="a66a40";D(e,[[1.564,.367,.302],[1.56,.607,.535],[1.586,.616,.546],[1.685,.461,.413],[1.71,.453,.402],[1.849,.416,.389],[1.898,.36,.327],[1.909,.241,.235],[1.902,.001,.001]],T,(h,_)=>_>.319&&_<.634?c:T),I(T,"93b6d1",.133),N(T,.31,.054),O(T,"bbd2df"),X(p,on,u);for(let h of b)n.rod("593427",[h*.198,.824,.171],[h*.164,.512,.38],.021),x&&(n.box(c,h*.24,.398,.269,.124,.115,.022,.032,-h*.68),C(n,u,[h*.178,.35,.322],[h*.28,.35,.255],.004,4),n.star(h===1?Pc:oe,.248*h,.55,.269,.046),n.star(h===1?Vu:"ba9aca",.291*h,.47,.235,.032));n.box("323145",0,.477,.387,.398,.236,.145),n.box(p,0,.474,.451,.4,.153,.035);for(let h of[.377,.577])n.box("c9d2d6",0,h,.389,.408,.042,.156);n.loop("44465c",0,.477,.493,.098,.024),n.ball("101532",0,.477,.494,.089,.089,.047),n.loop("e4d8bf",0,.477,.524,.089,.009),y(n,we,-.03,.51,.538,.016),x&&(n.box("232332",.133,.567,.47,.082,.038,.011),n.cup("343044",-.133,.608,.388,.038,.038,.026),n.loop("496095",0,.477,.53,.048,.006),e.loop(u,0,1.683,0,.467,.006,ut/2,0,.92),e.tube(u,[[-.466,1.68,-.01],[-.345,1.668,.299],[0,1.67,.43],[.347,1.668,.299],[.468,1.68,-.011]],.005));break}case 46:{D(e,[[1.459,.493,.429],[1.471,.495,.43],[1.55,.439,.376],[1.581,.398,.345]],ve),N(a,.329,.031),D(n,[[.237,.337,.275],[.251,.371,.311],[.28,.375,.316],[.412,.393,.341],[.444,.397,.347],[.509,.39,.342]],c,(T,u)=>u>=.7?"efac34":u<.32||Math.abs(W(T))<.17?ve:"d71726"),n.box("efab37",0,.459,.352,.154,.103,.027),n.star("fff192",0,.459,.375,.046);for(let[T,u]of[[s,-1],[r,1]])T.ball("b81b32",u*.407,.524,.179,.178,.189,.164),T.ball("d92732",u*.345,.703,.037,.137,.122,.131),T.ball("e81934",u*.43,.513,.235,.173,.18,.159,u*.17),T.ball("bc1128",u*.297,.481,.251,.084,.114,.093,u*.44),T.ball(ve,u*.366,.659,.109,.17,.077,.167,u*.324),x&&(T.tube("961731",[[u*.525,.399,.221],[u*.582,.464,.247],[u*.597,.56,.233],[u*.514,.666,.189]],.008),T.loop("d88a30",u*.376,.662,.104,.147,.009,ut/2,u*.32),T.star("fff6ce",u*.381,.645,.265,.036),y(T,"ff686d",u*.478,.585,.369,.037,.015,.006,-u*.467),n.rod("ffe197",[u*.103,.459,.322],[u*.261,.459,.236],.009));break}case 47:{for(let T of b){for(let u of b)e.ball(u>0?"ffadbe":"ffe1e3",T*.375+u*.039,1.694,.149,.037,.085,.035,-u*.81);e.ball("ffdae6",T*.375,1.692,.181,.032);for(let u of x?b:[1]){let p=xe(3,x?24:8,(h,_)=>{let v=(h-.5)*.034;return[T*(.377+.276*_+.047*Y(5*_)+.036*u*_+v),1.676-.411*_+.042*u*_+.025*Y(_*6),.156+.142*Y(3*_)+v*W(_*6),gt(u===1?"fcabc1":"ffd2cd")]});p.setIndex([...p.index.array,...Array.from(p.index.array).reverse()]),Lt(e,p)}}F("f7adba","e390aa","ffe6ea"),N("ffc2cc",.425),O(a,"ffd7da");for(let T=0;T<(x?3:2);T++){let u=["ffded9","ffe9d3","f595af"][T],p=Ae(x?96:32,x?12:5,(h,_)=>{let v=W(13*h+.71*T),w=.323+(.239-.014*T)*(1-_)+(.045+.01*T)*v*(1-_);return[w*Y(h),.239+.068*T+_*(.306-.064*T)+.025*v*(1-_),w*W(h),gt(_<.088?"fff4e9":u).clone().multiplyScalar(.94+.121*v)]},0);Lt(n,p)}if(n.loop("da7498",0,.539,0,.372,.015,ut/2,0,.913),H("ffadc3","fff2cb"),x)for(let T=-2;T<=2;T++)n.star("fff6cd",T*.086,.695-.026*Math.abs(T),.314-.009*T*T,.022);break}case 48:{for(let h of b){let _=h*.466;if(En(e,"d196e2",_,1.689,-.107,.244,.227,.188),x)for(let v=0;v<9;v++)En(e,v%2?"deb2ed":"d39fe0",_+.138*W(Jt*v/9),1.694+.137*Y(Jt*v/9),-.096,.109,.103,.149);e.star("f7cef9",h*.39,1.652,.148,.076,h*.29),e.star("99f3fe",h*.383,1.655,.176,.043),n.tube("f48fc3",[[.149*h,.798,.232],[.16*h,.663,.308],[.174*h,.518,.325]],.021),n.star("80d5eb",.174*h,.554,.353,.052)}F("e6b7f3","a486cf","94d6f6"),N("fff0bc",.42),O("fff0bf","e697b1");for(let h=0;h<2;h++)n.star(h?"98e5ef":"e9aac7",0,.635+h*.071,.339-h*.025,.025);let T=["ffa6d1","c29df1","c1eeef","fff4c1","f6a3d5","bfeadb"];Lt(n,Ae(x?104:36,x?18:7,(h,_)=>{let v=(_-.5)*ut,w=W(h*12),U=.327+.124*W(v)+.026*w,B=T[Math.floor((h/Jt+.5)*12)%6];return[U*Y(h),.383+.169*Y(v)+.013*w,U*W(h),gt(B).clone().multiplyScalar(.91+.145*w)]},0)),A(r,.422,.478,.235),r.rod("db84d2",[.414,.441,.218],[.53,.995,.271],.014),r.loop("96eaf5",.545,1.046,.271,.093,.016),r.star("fcdb95",.545,1.046,.285,.078);let u=.225,p=ui(x?50:22,[.001,.6,.82,.923,.982,1],(h,_,v,w)=>{let U=gt(T[Math.floor(w/Jt*6)%6]).clone().lerp(gt("fff0ef"),1-v**4);return[.827+h*u,1.229+_*u,.258+.187*Math.sqrt(1-v*v),U]},0);Lt(r,p),r.loop("ffa9da",.827,1.229,.258,u,.008),r.ball("e9d2e8",.827,1.229,.252,.22,.22,.156),y(r,we,.731,1.341,.414,.057,.037,.016,.51),x&&(y(r,we,.673,1.274,.405,.02),r.star(we,.924,1.141,.431,.051));break}case 49:{let T="a396d1",u="d2beed";if(N(T,.298,.034,null,!0),O(T,u,.042),I(T,u,.105),n.loop(u,0,.798,0,.255,.041,ut/2),e.tube("ffeeae",[[.336,1.742,.141],[.27,1.699,.194],[.262,1.637,.224],[.313,1.597,.24],[.379,1.605,.224]],.029),x){for(let p=0;p<15;p++){let h=Jt*p*.382;n.star("655795",.367*Y(h),.384+p%3*.114,.327*W(h),.033+.012*(p%2),h)}for(let[p,h]of[[s,-1],[r,1]])for(let _=0;_<3;_++)p.star("655795",h*(.359+.065*Y(2*_)),.62+.06*W(2*_),.19,.028)}for(let p of b)Lt(n,ui(x?64:24,x?[.001,.27,.47,.66,.8,.91,1]:[.001,.55,.82,1],(h,_,v,w)=>{let U=.255*(1+.179*W(4*w+.731));return[h*U,.536+p*_*U,.437+p*.151*Math.sqrt(1-v*v),gt("a9dfff").clone().lerp(gt("ffdbfa"),.932*(1-v))]},3));if(x)for(let[p,h]of[[.066,.591],[-.082,.493],[-.041,.668]])n.star(we,p,h,.587,.025);break}case 50:{let T="74cbb8";Lt(e,xe(x?64:22,x?28:11,(u,p)=>{let h=Jt*u,_=1.017+2.122*p;return[.619*W(h)*Y(_),1.303+.556*Y(h)*Y(_),-.029+.549*W(_),gt(T).clone().multiplyScalar(.82+.174*W(2*p))]},3,!0)),e.loop(T,0,1.298,.254,.509,.065,0,0,.887),En(e,T,0,1.774,.168,.419,.136,.254);for(let u of b)e.ball(ve,u*.215,1.805,.328,.077,.072,.067),e.ball("153931",u*.215,1.81,.38,.046),y(e,we,u*.202,1.83,.418,.013),y(e,"356658",u*.072,1.777,.416,.018,.012,.012);for(let u=-2;u<=2;u++)e.cup(on,u*.112,1.617-.009*u*u,.367-.011*u*u,.013,.048,.092);for(let u=0;u<5;u++)e.cup("ffc767",0,1.99-.121*u,-.079-.14*u,.111,.028,.172,0,9,-u*.33);for(let u=0;u<2;u++)n.cup("ffcd71",0,.666-.197*u,-.354,.097,.018,.164,0,8,-1.32);I(T,T,.125),N(T,.326,.005,null,!0),Lt(n,xe(x?18:8,x?34:11,(u,p)=>{let h=2*p-1,_=(u*2-1)*Math.sqrt(1-h*h),v=.553+h*.258,w=_*.205,U=.358-.078*_*_-.098*h*h;return[w,v,U,gt(Math.cos(7.51*h)>.361?"7acca9":"ffefcd")]},3));break}case 51:{let T="cf9b65",u="855434",p="f7e6c7";n.box(T,0,.342,0,.949,.659,.744),n.box("784a2e",0,.659,0,.946,.043,.742);for(let h of b)if(n.box("ddad70",h*.578,.607,0,.282,.024,.744,-h*.433),n.box("eac184",0,.6,h*.503,.929,.026,.324,0,0,h*.473),n.box(p,h*.27,.121,.373,.094,.215,.013),n.star(h>0?"ffc155":"efb6ce",h*.27,.111,.387,.036),x){n.rod(u,[-.45,.523,h*.651],[.454,.523,h*.651],.008);for(let _=0;_<11;_++)y(n,"f6d7a5",-.411+.082*_,.529,h*.65,.025,.006,.006);n.box(p,h*.336,.606,.518,.166,.012,.119,.01,-h*.22,.474),n.star(h>0?"efc0cf":"ffd15c",h*.338,.608,.534,.04,.32),C(n,"be814d",[h*.455,.082,.374],[h*.455,.478,.374],.003,11)}N("d99465",.684,.15,(h,_,v,w)=>{let U=Math.cos(16*h)>.05,B=w>.5;return U===B?"e1bb93":U?"b77a50":"f5e5cf"},!0);break}case 52:{let T="ffebc8",u=(_,v)=>{let w=Math.cos(_*9)>.09,U=Y(v*25)>.04;return w&&U?"ac6b3a":w||U?"d19764":"f5d5a7"},h=Ae(x?96:24,x?47:10,(_,v)=>{let w=.083+.829*v,U=.44+.062*(1-v)+.031*W(_*7+.8)+.014*Y(19*v);return[U*Y(_),w,(U-.054)*W(_),gt(v<.084||Math.abs(_)<.125?T:u(_,w))]},3);Lt(n,h),En(e,"c98e55",0,1.257,-.159,.602,.606,.439),e.loop(T,0,1.24,.054,.538,.058,0,0,1.05);for(let _ of b)n.tube(T,[[_*.031,.083,.442],[_*.026,.512,.42],[_*.082,.836,.332],[_*.389,.895,.247],[_*.479,1.086,.115]],.042);if(x)for(let _=0;_<39;_++){let v=Jt*_/39;W(v)<.76&&y(e,_%2?T:"eac8a4",.555*Y(v),1.24+.548*W(v),.077,.053,.046,.053)}O("bb845a",T,.056),n.cup("a26a41",0,.511,.486,.131,.164,.26),n.loop("f0c597",0,.641,.486,.161,.013,ut/2),n.loop("a26a41",.155,.512,.483,.075,.021),n.ball("5d2e20",0,.632,.489,.15,.022,.147);for(let _=0;_<(x?9:3);_++)y(n,_%3?ve:"f7c3b6",.099*Y(_*2.39),.657,.475+.1*W(_*2.39),.028,.022,.024);break}case 53:{let T="f7f5ed",u="6fb7d9";En(e,T,0,1.728,-.055,.551,.321,.463);for(let p of b)e.tube(T,[[p*.511,1.495,.066],[p*.362,1.706,.251],[p*.112,1.836,.298],[-p*.191,1.927,.127],[-p*.342,1.818,-.187]],.103),x&&(e.tube("e1e2e7",[[p*.491,1.519,.136],[p*.34,1.725,.339],[p*.121,1.85,.397],[-p*.173,1.944,.217]],.011),e.tube("ffffff",[[p*.451,1.547,.198],[p*.323,1.724,.346],[p*.092,1.864,.391]],.013));N(T,.211,.127,(p,h,_)=>gt(T).clone().multiplyScalar(.931+.052*W(p*42)*W(_*212)),!0),O(T,"e1e6e7",.032);for(let p of b)n.tube("fffdf7",[[p*.199,.835,.145],[p*.134,.719,.293],[0,.549,.339],[-p*.088,.462,.341]],.044),n.box(u,p*.058,.39,.371,.06,.24,.035,p*.209);n.loop(u,0,.524,0,.373,.036,ut/2,0,.94),n.ball(u,0,.528,.39,.077,.052,.038),A(r,.442,.473,.256,.091),r.ball("ffcb2b",.475,.579,.278,.159,.095,.109),r.ball("ffce36",.508,.69,.304,.103),r.ball("ff7631",.534,.666,.393,.057,.019,.042);for(let p of b)y(r,Xe,.527+p*.037,.712,.388,.015),y(r,we,.522+p*.037,.718,.4,.005);x&&r.ball("ffdc52",.393,.582,.359,.061,.048,.029,-.34);break}case 54:{N("f59663",.297,.039,p=>W(20*p)>.1?"e88351":"ffba89",!0),O("f29b6a","ffccb0",.06),e.tube("f7ddd8",Array.from({length:17},(p,h)=>{let _=.814+h*(Jt-1.628)/16;return[.434*Y(_),1.557-.055*Y(_),.349*W(_)]}),.022,21);for(let p of b){let h=ui(x?44:18,x?[.001,.31,.52,.68,.84,.93,.961,1]:[.001,.7,.937,1],(_,v,w)=>{let U=p*.137+.217*_,B=1.613+.121*v-.248*U,Z=.359-.964*U*U+.047*(1-w*w);return[U,B,Z,gt(w>.953?"d69fc9":W(30*(U-.03*v))>.13?"ffdfeb":"c1dcb8")]},3);Lt(e,h),e.ball("dbbbdb",p*.141,1.615-p*.034,.273,.207,.12,.084,-.224)}A(r,.456,.477,.243);let T=.456,u=.512;r.ball("81bba2",T,u,.319,.216,.22,.097),r.ball("fff1d1",T,u,.387,.18,.18,.043),r.loop("d8ce9e",T,u,.413,.178,.011);for(let p of b)r.rod("846f48",[T+p*.089,u+.156,.318],[T+p*.133,u+.22,.318],.013),r.ball("a8d5ac",T+p*.129,.701,.318,.082,.045,.069,-p*.529),r.rod("986742",[T+p*.107,u-.142,.327],[T+p*.142,u-.213,.329],.016);if(x){for(let p=0;p<12;p++)y(r,"754c34",T+.141*Y(ut*p/6),u+.141*W(ut*p/6),.418,.008);r.tube("b98950",[[T-.063,.7,.318],[T,.789,.318],[T+.063,.7,.318]],.012)}r.rod("6d4d3f",[T,u,.433],[T-.079,.579,.431],.01),r.rod("6d4d3f",[T,u,.434],[T+.112,.591,.431],.009),y(r,oe,T,u,.446,.013);break}case 55:{let T="809762";if(N(T,.331,.043,(p,h,_)=>gt(T).clone().multiplyScalar(.91+.084*W(32*p+1.36*Y(_*28))),!0),O(T,"aab57d",.071),n.loop("788758",0,.811,0,.256,.044,ut/2),x)for(let p=0;p<36;p++)y(n,"8ba36e",.26*W(p*ut/18),.811,.26*Y(p*ut/18),.035,.046,.039);let u="a5dbb2";for(let[p,h]of[[.345,.169],[.369,.183],[.712,.145],[.732,.147]])n.loop(u,0,p,.437,h,.015,ut/2);for(let p of b)n.tube(u,[[.157*p,.35,.43],[.184*p,.41,.43],[.184*p,.626,.43],[.131*p,.692,.43],[.138*p,.73,.43]],.014),x&&n.tube("edfff8",[[.137*p,.597,.562],[.137*p,.632,.548],[.118*p,.661,.523]],.006);n.cup("c6e6c1",0,.352,.437,.179,.174,.023),n.cup("d1e9c5",0,.721,.437,.134,.128,.022);for(let p=-1;p<=1;p++){let h=.058*p,_=.533+.067*p,v=.471-.036*p;if(n.box(p===0?"fff0b5":"ffdbb5",h,_,v,.167,.105,.023,.265*p),x)for(let w of b)n.rod("c89663",[h+.076*w,_+.044+.02*w*p,v+.012],[h,_-.009,v+.013],.004);n.star(Fe("fff7a4"),h,_,v+.024,.024)}n.star(Fe("ffc341"),.047,.409,.54,.042);break}case 56:{let T="bf762c";N(T,.344,.04,p=>gt(T).clone().multiplyScalar(.884+.123*W(40*p)),!0),O(T,"ce8c47",.065),n.loop("b56a27",0,.822,0,.261,.042,ut/2),P("6e4328",.174),z("f2d6a8","ffedcb","d4a977");let u=-.682;n.cup("ca8f42",u,.059,.21,.157,.132,.044),n.cup("edb85b",u,.241,.21,.024,.021,.354),n.ball(Fe("ffde7c"),u,.398,.209,.076),D(n,[[.411,.223,.223,.21,u],[.439,.222,.222,.21,u],[.53,.192,.192,.21,u],[.599,.128,.128,.21,u],[.633,.055,.055,.21,u],[.634,.001,.001,.21,u]],"ffbe36"),n.loop("fff28e",u,.413,.21,.218,.014,ut/2),y(n,"a96b25",u,.642,.21,.025,.019,.025);break}case 57:{if(I("24355a","24355a",.106),N("24355a",.301),O("f6f5f0","fffef6"),X("243658","faf8f4","405483"),n.box("293b75",0,.699,.38,.064,.224,.039),n.star(Fe("70edff"),0,.748,.41,.056),n.box("1a2a4a",0,.533,.437,.604,.382,.047,0,0,-.205),n.box("344f7c",0,.539,.459,.57,.342,.018,0,0,-.205),x)for(let u=-2;u<=2;u++)n.rod("516894",[u*.092,.416,.498],[u*.092,.673,.45],.002),n.rod("516894",[-.24,.537+u*.054,.484-u*.011],[.24,.537+u*.054,.484-u*.011],.002);let T=[[-.205,.459,.508],[-.084,.565,.492],[.016,.486,.508],[.191,.634,.476]];for(let u=1;u<4;u++)n.rod(Fe("a7f5ff"),T[u-1],T[u],.016);n.rod(Fe("bdffff"),[.144,.598,.49],[.219,.659,.469],.048,.002),n.box("233352",0,.435,.338,.496,.227,.025,0,0,.59);break}case 58:{let T="769968";N(T,.354,.056,u=>gt(T).clone().multiplyScalar(.914+.104*W(28*u)),!0),O("f1e6c8","e1cca0",.048),X(T,"ffefd6","b8c9a1"),H("628152","9eb48b"),P("bf9d57",.168),z("58734f","f7ebc9",Fe("adffbf")),n.star("acf8bc",.017,.306,.392,.039);break}case 59:{let T="83add7",u="f3d9b4";En(e,T,.058,1.763,-.013,.509,.213,.455,-.302),e.ball("617caa",0,1.709,0,.448,.099,.406,-.222,14),e.ball("5e83b7",.138,1.971,-.026,.031,.061,.03,-.514),N(u,.228,.102),O("bdc6de",u);for(let h of b)n.rod("d9b286",[h*.198,.837,.157],[h*.169,.628,.316],.031),y(n,"5991b6",.167*h,.661,.337,.034,.034,.012);n.box("f1d2ae",0,.45,.374,.276,.139,.027),C(n,"b28563",[-.128,.394,.392],[.128,.394,.392],.004,8);let p=["d873a6","7ca4e7","ffbf45","67c5b6","b499db"];if(x)for(let h=0;h<17;h++){let _=.249*Y(h*13.19),v=.292+.317*(h%7)/7,w=Math.abs(_)<.135&&v>.38&&v<.516?.386:.368-1.02*_*_-.29*(v-.46)**2;y(n,p[h%5],_,v,w,.013+.009*(h%3),.018,.013,.49*h,-1.67*_)}if(A(s,-.43,.484,.231),A(r,.416,.489,.281),s.rod("b88146",[-.374,.365,.217],[-.659,1.105,.224],.023,.031),s.rod("c89761",[-.613,.988,.224],[-.679,1.146,.224],.035,.042),s.ball("efb862",-.703,1.211,.224,.047,.104,.049,.392),s.star(Fe("ffda8e"),-.745,1.308,.231,.064),x)for(let h=0;h<4;h++)s.star(p[h],-.763+.054*Y(h*1.38),1.37+h*.045,.228,.02);r.ball("d59750",.489,.554,.342,.245,.143,.05,.357,14,0,.196),y(r,"895130",.37,.544,.366,.044,.034,.022);for(let h=0;h<5;h++){let _=-2.16+.981*h;y(r,p[h],.504+.149*W(_),.551+.087*Y(_)+.046*W(_),.384,.037,.026,.018,.265)}break}case 60:{let T=(h,_)=>{let v=W(31*h),w=W(96*_);return v<-.66||w<-.65?"654332":v<.19!=w<.19?"94653e":"b58b57"},u=Ae(x?96:24,x?32:10,(h,_)=>{let v=.325*W(_*1.568),w=1.681+.276*Y(_*1.56);return[v*Y(h),w,.107+v*W(h),gt(T(h,w))]},0);Lt(e,u),e.ball("75462b",0,1.684,.333,.321,.035,.187,0,16,0,.161);for(let h of b)e.ball("946d47",h*.292,1.73,.089,.053,.133,.168,.408*h),e.loop("64412c",h*.047,1.978,.12,.049,.011,0,h*.41,.62);N(c,.205,.095,(h,_,v)=>T(h,v)),O("856040","efe0ba",.05);let p=Ae(x?96:24,x?29:9,(h,_)=>{let v=.495-.263*_,w=.54+.308*_+.046*W(h*3);return[v*Y(h),w,v*.836*W(h),gt(_<.062?"63432b":T(h,w))]},0);Lt(n,p),X("875f38",on,"513524"),H("a22739","822335");for(let h=0;h<3;h++)y(n,"503026",.044,.34+h*.085,.343,.016);A(r,.45,.47,.255),r.loop("ba823f",.609,.893,.288,.184,.026),r.loop("fbe3a6",.609,.893,.304,.168,.011),r.rod("744127",[.402,.341,.22],[.548,.726,.283],.034),r.rod(oe,[.527,.68,.281],[.556,.735,.283],.04),x&&r.tube("fff7da",[[.463,.903,.306],[.498,.982,.306],[.567,1.031,.306]],.008);break}case 61:{let T="286146",u="885034";D(e,[[1.586,.365,.375],[1.62,.367,.377],[1.693,.383,.379],[1.708,.388,.378],[1.834,.403,.367],[1.875,.389,.336],[1.932,.318,.264],[1.958,.001,.001]],T,(p,h)=>h>.128&&h<.398?"efe0ad":T),e.ball("184431",0,1.619,.265,.393,.031,.234,0,16,0,.202),e.loop("17422e",0,1.803,0,.402,.011,ut/2,0,.915),N(T,.327,.039,(p,h,_)=>_<.354?"f6d998":T),O("f7ebc6",T),n.tube("efdcb5",[[0,.36,.319],[0,.544,.337],[0,.725,.295],[.04,.819,.219]],.012),n.loop("d1bb8d",0,.794,0,.253,.017,ut/2);for(let p=0;p<3;p++)y(n,"ffd059",.035,.52+p*.09,.339-p*.012,.015);n.tube(u,[[-.256,.827,.071],[-.14,.701,.307],[.085,.549,.373],[.242,.427,.31],[.332,.457,.092],[.306,.511,-.188],[-.11,.732,-.284],[-.256,.827,.071]],.032),n.box("824225",.245,.402,.346,.344,.266,.148,-.184),n.box("a5603b",.252,.439,.439,.356,.13,.049,-.185),n.star(oe,.253,.413,.475,.054);for(let p=-1;p<=1;p++){let h=.221+.083*p,_=.567+p*.022,v=.335-p*.021;if(n.box(on,h,_,v,.153,.17,.019,-.308*p),x)for(let w of b)n.rod("dbb276",[h+.068*w,_+.079-p*.024*w,v+.012],[h,_+.012,v+.012],.005);n.star(oe,h,_+.012,v+.023,.021)}C(n,"d9a46d",[.092,.421,.463],[.415,.36,.463],.004,9);break}case 62:{let T="181526";D(e,[[1.705,.218,.209,0,.021],[1.72,.422,.367,0,.032],[1.753,.419,.354,0,.037],[1.774,.259,.236,0,.04],[1.863,.261,.237,0,.051],[1.877,.262,.239,0,.055],[2.128,.291,.269,0,.085],[2.149,.304,.274,0,.089],[2.152,.001,.001,0,.09]],T,(h,_)=>_>.34&&_<.59?"c11a40":T),N(T,.328,.018),O(T,ve);let u=xe(x?52:19,x?23:8,(h,_)=>{let v=(h-.5)*3.45,w=.336+.296*(1-_)**1.23+.032*W(10*v)*(1-_);return[w*Y(v),.151+.669*_+.047*W(v*4)*(1-_),-w*.75*W(v)-.074,gt(Math.abs(v)>1.55?T:"a11332")]});Lt(n,u);let p=u.clone();p.translate(0,0,-.019),p.setIndex(Array.from(p.index.array).reverse()),p.computeVertexNormals(),Lt(n,p,gt(T)),X(T,ve,"514454"),H(ve,"d8d2be");for(let h=0;h<3;h++)y(n,T,0,.552+h*.058,.369-h*.007,.012);A(s,-.446,.489,.239),s.rod("613322",[-.411,.344,.223],[-.597,.982,.233],.021),s.rod("c5c4be",[-.583,.93,.233],[-.621,1.061,.233],.023),s.rod("d8c6ae",[-.389,.264,.222],[-.42,.366,.222],.022);for(let h=0;h<(x?6:3);h++){let _=(h/(x?5:2)-.5)*2.279,v=-.442-.355*W(_),w=.963+.639*Y(_),U=.164+.082*Y(_);s.box("e5c89c",v,w,U,.139,.195,.013,-_*.68),x&&s.box("6e4360",v,w,U+.009,.124,.176,.005,-_*.68),s.star("fff1cf",v,w,U+.017,.044,-_*.68)}break}case 63:{N("2c4279",.279,.056),O(c,ve),X("263968",ve,"1c2e57"),e.rod("fcbd42",[.381,1.765,.129],[.334,1.669,.167],.032,.013),e.rod("fcbd42",[.343,1.672,.167],[.425,1.691,.143],.029,.018),e.rod("fcbd42",[.414,1.699,.144],[.355,1.577,.224],.025,.004),n.box("1d3466",0,.629,.394,.073,.23,.022);for(let T=0;T<3;T++)n.box("ffd054",0,.564+T*.062,.407,.075,.021,.013,.539);for(let T of b)n.box("203163",T*.211,.435,.28,.126,.019,.032,0,-T*.614),y(n,"dba232",0,.423+.054*T,.365,.016);if(n.loop("dfac4a",.184,.561,.306,.059,.006),n.star("ffd970",.184,.563,.321,.043),A(s,-.44,.538,.233,.098),s.box(Fe("56dfff"),-.506,.735,.242,.254,.323,.021,.26),s.box("4cbde8",-.506,.746,.255,.222,.292,.009,.26),s.star(we,-.506,.746,.266,.081,.242),x)for(let T of b)s.star("abfaff",-.506+.072*T,.746-.086*T,.268,.018);break}case 64:{let T="f38129",u="31526a",p=Ae(x?56:18,x?22:9,(h,_)=>{let v=.494*W(_*1.568);return[v*Y(h),1.578+.381*Y(_*1.56),v*.978*W(h),gt(T)]},0);Lt(e,p),e.ball("f88f27",0,1.596,.102,.514,.048,.479,0,16);for(let h of b)e.tube("cc581d",[[h*.129,1.639,.459],[h*.136,1.843,.318],[h*.096,1.953,0],[h*.091,1.832,-.337],[h*.144,1.611,-.45]],.013);e.ball("81432d",0,1.734,.443,.094,.092,.031),e.star("fff2b4",0,1.734,.478,.067),I(u,"71848c",.145),F(u,"1b3441","6f9ca5"),N("f5f2e6",.29,.028,(h,_,v)=>v<.449?u:"f4f1ed"),O("f5f5e9","cfdeeb"),X("d8e4e5","f4f5ef","859ca6"),n.loop(u,0,.454,0,.357,.033,ut/2,0,.927),n.box("9eaeaf",0,.457,.351,.106,.081,.028),n.box("293d4a",0,.458,.368,.073,.042,.019);for(let h of b)n.tube(u,[[h*.216,.805,.116],[h*.179,.684,.287],[h*.179,.48,.31]],.027),n.box(u,h*.292,.371,.187,.121,.16,.123),x&&(n.box("aac4c8",h*.179,.612,.324,.063,.052,.021),n.rod(T,[h*.304,.431,.21],[h*.316,.558,.206],.013));n.rod("3b87c9",[-.473,.257,-.327],[.438,1.165,-.394],.091);for(let h of[.14,.188,.5,.71,.8,.85,.94]){if(!x&&h!==.14&&h!==.85)continue;let _=v=>[-.473+.911*v,.257+.908*v,-.327-.067*v];n.rod(h===.188||h===.8?u:"99dff6",_(h),_(h+.018),.092)}A(r,.467,.498,.224,.094),r.cup("806344",.524,.628,.27,.043,.238,.157),r.ball("d8b867",.524,.707,.269,.244,.04,.239);for(let h=-1;h<=1;h++){let _=.524+h*.105,v=.831-.036*Math.abs(h);r.cup("c5a96f",_,v,.273,.051,.041,.198-.057*Math.abs(h),0,6),r.cup("fff1a9",_,v+.125-.025*Math.abs(h),.273,.064,.002,.099,0,6),x&&(r.box("6e5037",_,v,.318,.021,.047,.012),r.star(Fe("fff5b2"),_,v+.19-.022*Math.abs(h),.275,h?.016:.031))}break}}return}}var Hu=new un({name:"Nebubu / glass",transparent:!0,depthWrite:!1,vertexShader:`
    varying vec3 N;
    void main(){
      N=normalMatrix*normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec3 N;
    void main(){
      vec3 n=normalize(N);
      float rim=pow(1.-max(0.,n.z),2.28);
      float slash=exp(-dot((n.xy-vec2(-.521,.59))*vec2(6.,8.),(n.xy-vec2(-.521,.59))*vec2(6.,8.)));
      float pin=exp(-dot(n.xy-vec2(-.344,.618),n.xy-vec2(-.344,.618))*616.);
      float arc=smoothstep(.848,.886,length(n.xy))*(1.-smoothstep(.886,.909,length(n.xy)))*smoothstep(.02,.59,n.y);
      vec3 tint=mix(vec3(.446,.799,1.),vec3(1.,.952,.938),slash+pin+arc);
      gl_FragColor=vec4(tint,.026+.61*rim+.726*slash+.92*pin+.48*arc);
      #include <colorspace_fragment>
    }`});function Ug(i){let t=new Re(new en(1,64,44),Hu);t.name="Astro / visor",t.renderOrder=2,t.scale.set(.634,.662,.618),t.position.set(0,.066,0),i.add(t);for(let e of[-1,1]){let n=new Re(new en(1,32,20),Hu);n.name="Astro / ear cover",n.renderOrder=2,n.scale.set(.194,.314,.173),n.rotation.z=-.372*e,n.position.set(e*.363,.327,-.051),i.add(n)}}var xo;function Ng(i,t){if(!xo){let s=new Uint8Array(16384);for(let r=0;r<4096;r++){let o=((r%64-31.5)/31.5)**2+((Math.floor(r/64)-31.5)/31.5)**2;s.set([255,255,255,Math.round(255*Math.exp(-5.75*o)*(1-he(o,.75,1)))],r*4)}xo=new Js(s,64,64,Tn),xo.magFilter=Ln,xo.needsUpdate=!0}let e=new ls(wn("halo"+t,()=>new Bi({map:xo,color:gt(t),blending:ps,transparent:!0,depthWrite:!1,opacity:.68})));e.scale.setScalar(.824),e.position.set(-.959,.662,-.548),i.add(e)}var ju=new WeakMap;function Ku(i=0,t=!1){if(!Bu[i])throw new RangeError("Unknown Nebubu id "+i);let e=new Ye;e.name="NBB-"+String(i).padStart(2,"0");let n=new Ye;n.name="Puppet",e.add(n),n.scale.setScalar(ku[i]);let s=(T,u)=>new dh(T,u,t),r=Bu[i],o=s("Face",[0,lr,0]),a=s("Glints",[0,1.279,0]),l=s("Smile",[0,1.279,0]),c=s("Coat"),d=[-1,1].map(T=>s("Paw "+T,[T*.266,.778,0])),m=[-1,1].map(T=>s("Shoe "+T,[T*.185,.284,0])),f=s("Plume",[0,.4,-.193]);Pg(i,r,o,a,l),Dg(i,r,o,c,d[0],d[1],m),Lg(i,r,o,c,d[0],d[1],m);let[M,,,,,b]=r,E=new Nn([[0,.418,-.215],[-.223,.321,-.509],[-.543,.398,-.789],[-.728,.568,-.824],[-.703,.833,-.716],[-.811,1.029,-.722],[-.955,1.062,-.773]].map(Xn)),S=t?46:21,g=t?22:10,R=E.computeFrenetFrames(S,!1),x=gt(M),y=gt(b),C=[9,14,29,37,48].includes(i),D=xe(g,S,(T,u)=>{let p=Math.round(u*S),h=T*Jt,_=(C?.156:.119)*(.76+.48*Y(ut*u))*(1-.52*he(u,.893,1)),v=E.getPointAt(u);return v.addScaledVector(R.normals[p],W(h)*_),v.addScaledVector(R.binormals[p],Y(h)*_),[...v,x.clone().lerp(y,he(u,.782,1)*.629)]});Ju(D,g,S),$u(f,D,C?2670:1860,C?.017:.009),Lt(f,D);let N=-.959,O=1.062,A=-.773,I=y.clone().multiplyScalar(1.74),F=y.clone().multiplyScalar(.67);for(let T of[-1,1]){let u=ui(8,[.001,.197,.616,.828,1],(p,h,_,v)=>{let w=Math.round(v*4/ut),U=w%2?.39:1,B=(1-_)*.095,Z=.201*p*U,G=(w+8)%3===0?I.clone():y.clone();return G.lerp(F,.12+.303*_).lerp(Ms,(1-he(_,.123,.622))*.92),[N+.929*Z-.37*B*T,O+.208*h*U*T,A+.929*B*T+.37*Z,G]},2);Lt(f,u)}if([8,10,12,19,21,24,27,32,34,36,38,39,40].includes(i)){let T=[1,2,3,7,41,46].includes(i)?r[3]:M;En(d[1],T,.394,.452,.21,.092,.083,.13,-.172),En(d[1],T,.338,.491,.265,.044,.056,.064)}let X=o.mesh(n);t&&i===1&&Ug(X);let H=a.mesh(X),P=l.mesh(X);if(H.position.sub(X.position),P.position.sub(X.position),t){let T=H.geometry.attributes.position,u=T.clone();for(let p=0;p<T.count;p++){let h=T.getX(p),_=1.251-.038*(1-((Math.abs(h)-.208)/.127)**2),v=(_-lr)/.465,w=Math.sqrt(1-v*v)*(1-.112*v),U=.463*Math.sqrt(Math.max(0,w*w-(h/(i===37?.564:.534))**2));u.setXYZ(p,h,_-1.279,U+.006)}H.geometry.morphAttributes.position=[u],H.updateMorphTargets()}let z=f.mesh(n);return t&&Ng(z,b),ju.set(e,{frame:n,head:X,eyes:H,blink:P,body:c.mesh(n),tail:z,detail:t,grips:[Xu(i,-1),Xu(i,1)],arms:d.map(T=>T.mesh(n)),feet:m.map(T=>T.mesh(n)),num:i,scale:ku[i]}),mh(e,0,!1,"idle"),e}var Fg=new Map([[2,[.24,.538,.347]],[16,[.253,.49,.321]],[20,[.25,.49,.321]],[22,[.255,.487,.313]],[25,[.238,.503,.382]],[29,[.109,.633,.293]],[49,[.26,.49,.342]],[51,[.238,.73,.477]],[52,[.192,.493,.345]],[55,[.202,.489,.361]],[56,[.253,.474,.354]],[57,[.238,.492,.352]],[58,[.261,.476,.354]]]),Wu=new Set([9,18,21,23,24,33,34,35,42]),Qu=new Set([5,10,11,28,41,43,59,62,63]),td=new Set([7,8,12,13,14,19,27,30,31,32,33,36,38,39,40,48,53,54,59,60,64]);function Xu(i,t){let e=Fg.get(i);if(!e)return null;let n=Xn([t*.147,-.324,.101]),s=Xn([t*(e[0]-.266),e[1]-.778,e[2]]),r=new Ze().setFromUnitVectors(n.clone().normalize(),s.clone().normalize()),o=s.sub(n.applyQuaternion(r));return{q:r,offset:o}}var ph=nn.smoothstep;function mh(i,t,e=!1,n="idle",s=!1,r=1){let o=ju.get(i);if(!o)return;let{head:a,arms:l,num:c,grips:d,frame:m,feet:f,scale:M}=o,b=n==="wave"?r:0;zg(o,t,e,n,s,b);let E=t+c*1.864,S=Y(E*2.1);(d[0]||Wu.has(c))&&(a.rotation.x+=b*(.077+.055*Y(E*3.14)),a.rotation.z-=.053*b);for(let g=0;g<2;g++){let R=g?1:-1,x=l[g],y=d[g];if(y)x.position.set(.266*R,.778,0).add(y.offset),x.quaternion.copy(y.q);else if(Wu.has(c)||(g?td:Qu).has(c)){let C=n==="work"&&s;x.position.z=0,x.rotation.z=nn.clamp(x.rotation.z*.26,-.115,.115),x.rotation.x=C?-.135+.28*x.rotation.x:-.057+.033*S+.055*x.rotation.x}}if(c===47&&!e&&n!=="sleep"&&!s){let g=.5+.5*Y(E*1.68);l[0].rotation.set(-.16,0,-.74-.198*g),l[1].rotation.set(-.11,0,.93+.756*g),f[1].rotation.z=.69*g,f[1].position.y+=.076*g,m.rotation.z=.072*(1-g),m.position.y+=M*.017*g}s&&Og(o,t,e?"walk":n)}function Og(i,t,e){if(i.joints||(i.joints=[i.head,...i.arms,...i.feet,i.tail,i.frame].map(s=>({node:s,from:s.position.clone(),rot:s.quaternion.clone(),last:s.position.clone(),orientation:s.quaternion.clone()})),i.lastHeight=i.fromHeight=i.frame.scale.y,i.state=e,i.changed=t-1),e!==i.state){i.state=e,i.changed=t,i.fromHeight=i.lastHeight;for(let s of i.joints)s.from.copy(s.last),s.rot.copy(s.orientation)}let n=ph(t-i.changed,0,.232);i.lastHeight=i.frame.scale.y=nn.lerp(i.fromHeight,i.frame.scale.y,n);for(let s of i.joints)n<1&&(s.node.position.lerp(s.from,1-n),s.node.quaternion.slerp(s.rot,1-n)),s.last.copy(s.node.position),s.orientation.copy(s.node.quaternion)}function zg(i,t,e,n,s,r){let{frame:o,head:a,eyes:l,blink:c,arms:d,feet:m,tail:f,num:M,scale:b}=i,E=n==="sleep"&&!e,S=n==="work",g=n==="dance",R=t+M*1.864,x=R*(g?8.5:10.25),y=Y(x),C=Y(R*(E?1.55:2.65)),D=Y(R*1.7),N=(R+1.52)%(3.16+M%6*.162),O=Math.min(N,3.16+M%6*.162-N),A=E?1:1-ph(O,.039,.136);l.visible=A<.885,c.visible=!l.visible,l.morphTargetInfluences&&(l.morphTargetInfluences[0]=A);let I=e?.044*y*y:g?.102*y*y:E?0:.004*(1+C);o.position.y=b*I,o.scale.y=b*(E?.866+.016*C:1+.005*C),o.rotation.y=e?.052*y:.014*D,o.rotation.z=E?.061:g?.089*y:e?.025*y:0,a.rotation.z=E?.103:g?-.105*y:.032*D+.081*r,a.rotation.x=E?.177:S?.085+.057*Y(R*5):e?.016:-.033+.023*C,a.rotation.y=e?-.039*y:.085*Y(R*1.246),f.rotation.x=.085*Y(R*2.08-.3),f.rotation.z=E?.253:.108*Y(R*2.47-.51),f.rotation.y=.085*W(R*1.82);let F=Qu.has(M)&&!td.has(M)?1:0;for(let Z=0;Z<2;Z++){let G=Z?1:-1,$=m[Z],nt=d[Z],ot=e&&M!==6?y*G:0,xt=e&&M!==6?Math.max(0,W(x)*G):0;$.position.y=.284+.096*xt*xt-.057*ot*ot+(M===6?.041+.014*G:g?.04*Math.max(0,y*G):0),$.position.z=.046*ot,$.rotation.set(-.49*ot+.127*xt,0,.016*G*xt);let Nt=Z===F?r:0,Xt=e?.448*y*G:S?-.518+.245*Y(R*5+G):-.094+.044*D;nt.position.set(G*.266,.778,.069*Nt),nt.rotation.x=Xt+(-.424-Xt)*Nt,nt.rotation.z=G*((1-Nt)*(g?.519+.353*y:E?-.211:.034*C)+Nt*(1.178+.162*Y(R*6.53)))}if(!s||!S||e||!M)return;let X=R*(1.32+.073*(M%7)),H=Y(X),P=W(X),z=R*(3.62+.179*(M%11)),T=Y(z),u=W(z),p=(.5+.5*u)**3,h=(.5-.5*H)**3,_=.34,v=.34,w=0,U=0,B=0;switch(a.rotation.x=.11+.034*H,M){case 2:B=.069*H,_=.86-.14*P,v=.86+.14*P,a.rotation.y=.31*Y(X+.45),a.rotation.z=-B*.7;break;case 3:case 34:case 50:_=.41+.32*T,v=.41-.32*T,B=.045*T,m[0].position.y+=.06*Math.max(0,T),m[1].position.y+=.06*Math.max(0,-T),a.rotation.x=.12+.064*u*u;break;case 6:B=.082*H,w=.54+.19*P,U=.54-.19*P,_=.16+.23*H,v=.16-.23*H,o.scale.y-=b*.046*H*H,a.rotation.y=.33*P,f.rotation.z=.41*H;break;case 9:_=.71-.39*p,v=.72-.41*(.5+.5*T)**3,w=.19*(1-p),U=.14*(1-T),o.scale.y-=b*(.034*p+.042*h),a.rotation.x=.07+.15*p+.16*h,B=.045*H;break;case 7:case 11:case 14:case 33:v=.54+.27*u-.16*p,U=.21+.16*T,_=.35+.13*T,B=-.039*T,a.rotation.x=.11+.09*p,a.rotation.y=.16+.07*H;break;case 16:case 19:case 24:case 52:v=.22+.49*h,_=.38+.27*h,U=.105*P,a.rotation.y=.14+.095*h,a.rotation.x=.21-.17*h,a.rotation.z=-.077*h;break;case 17:case 20:case 25:case 32:_=.62+.27*T,v=_+.041*u,o.scale.y-=b*.026*(1+u),a.rotation.x=.19+.068*u;break;case 18:case 22:case 23:case 40:_=.54+.043*H,v=.59+.23*T,U=.035+.19*u,a.rotation.y=.17+.08*u,a.rotation.x=.19+.057*T;break;case 10:case 13:case 21:case 27:case 43:case 53:_=.54+.099*P,v=.22+.071*H,w=.113-.11*H,B=.029*H,a.rotation.z=-.075*H;break;case 26:case 28:case 29:case 35:case 37:w=U=.41+.32*P,_=v=.18+.23*H,o.position.y+=b*.044*(1+H),a.rotation.x=-.066+.064*P,f.rotation.x=.24*P;break;case 4:case 12:case 36:case 38:case 39:case 48:case 62:v=.48+.27*T,_=.54-.16*T,U=.18+.18*u,a.rotation.x=.056-.151*Y(z-.46),a.rotation.y=.18*H;break;case 41:case 59:case 64:v=.58+.19*P+.071*T,U=.19+.24*H+.057*u,_=.43+.073*H,a.rotation.y=.16+.15*Y(X-.26),a.rotation.z=.087*P;break;case 42:_=.71+.18*Y(2*z),v=.61+.14*T,w=.112*u,U=.087*H,a.rotation.x=.12+.136*p,B=.048*T;break;case 45:case 60:_=.52+.31*h,v=.47+.38*h,a.rotation.y=.33*P*(1-h),a.rotation.z=.099*h,a.rotation.x=.038+.141*h+.043*h*p,o.scale.y-=b*.03*h;break;case 46:_=.46+.57*(.5+.5*T)**3,v=.46+.57*(.5-.5*T)**3,B=.059*T,a.rotation.y=.124*u,o.position.y+=b*.032*u*u;break;case 47:w=.94+.46*H,U=.94-.46*H,_=.14+.16*P,v=.14-.16*P,B=.061*H,a.rotation.z=.13*H,m[1].position.y+=.092*h,m[1].position.z+=.13*h,m[1].rotation.x=.47*h;break;case 49:case 51:w=U=.08+.89*h,_=v=.14+.18*h,a.rotation.x=.19-.31*h,o.scale.y+=b*.032*h;break;case 56:case 57:case 58:case 63:_=.61+.04*P,v=.53+.26*h,a.rotation.x=.246+.028*T-.098*h,a.rotation.y=.162*H,U=.11*h;break;case 5:case 44:case 54:_=.67+.128*Y(z*1.6),v=.65-.127*Y(z*1.6+.46),a.rotation.x=.19+.047*u,w=U=-.066+.035*T;break;case 1:case 8:case 15:case 30:case 31:case 55:case 61:a.rotation.y=.35*H,a.rotation.x=.047-.115*P,_=.29+.27*h,w=.095+.62*h,v=.33+.12*H,B=.034*P;break}d[0].rotation.x=-_,d[1].rotation.x=-v,d[0].rotation.z-=w,d[1].rotation.z+=U,o.rotation.z=B}var Ht=Math.PI,vn=Ht*2,{sin:ce,cos:_e}=Math,Gt=16775132,Le=16769958,ht=16760394,Ue=14386746,Ke=11692864,cn=4731717,fe=8537155,ne=15289158,di=12464470,An=16749483,Ji=16761007,Qe=16218704,Zt=2636649,Ve=4417973,je=9821951,qn=5028593,bo=5979260,zn=11503851,Ne=2253667,Ge=4302192,$i=10214500,fr=8511679,We=4743296,pn=-16766068,me=-16774319,Qt=-6942719,ni=-16741011,ed=3045245,kg=new Fn({name:"Enamel",vertexColors:!0,roughness:.78,metalness:.025}),Bg=new Fn({name:"Lamplight",vertexColors:!0,roughness:.48,emissive:16766348,emissiveIntensity:.38}),gh=new Map,xh=new Map;function Ss(i,t){return xh.has(i)||xh.set(i,t()),xh.get(i)}var Vg=new Hn,Gg=Ss("pearl",()=>new en(1,10,6)),Hg=Ss("disc",()=>new en(1,18,9)),Wg=Ss("seed",()=>new en(1,7,4));function rd(i){let t=[],e=[],n=i.length;for(let r of[.5,-.5])for(let[o,a]of i)t.push(o,a,r);t.push(0,0,.5,0,0,-.5);for(let r=0;r<n;r++){let o=(r+1)%n,a=t.length/3;e.push(2*n,r,o,2*n+1,n+o,n+r);for(let l of[r,n+r,n+o,o])t.push(t[l*3],t[l*3+1],t[l*3+2]);e.push(a,a+1,a+2,a,a+2,a+3)}let s=new Te;return s.setAttribute("position",new ee(t,3)),s.setIndex(e),s.computeVertexNormals(),s}var Xg=rd(Array.from({length:8},(i,t)=>[_e(t*Ht/4)*(t%2?.35:1),ce(t*Ht/4)*(t%2?.4:1.15)]));function od(i){let t=[0,1].map(()=>({pos:[],col:[],norm:[],idx:[]})),e=new de,n=new de,s=new ie,r=new Ze,o=new sn,a=new J,l=new J,c=new J(0,1,0);function d(y,C,D,N,O,A,I,F,X=0,H=0,P=0){gh.has(C)||gh.set(C,new Kt(Math.abs(C)));let z=gh.get(C),T=t[C<0?1:0],u=T.pos.length/3;typeof X=="number"?r.setFromEuler(o.set(X,H,P)):r.copy(X),e.compose(a.set(D,N,O),r,l.set(A,I,F)).premultiply(n),s.getNormalMatrix(e);let{position:p,normal:h}=y.attributes;for(let _=0;_<p.count;_++)a.fromBufferAttribute(p,_).applyMatrix4(e),T.pos.push(a.x,a.y,a.z),a.fromBufferAttribute(h,_).applyNormalMatrix(s),T.norm.push(a.x,a.y,a.z),T.col.push(z.r,z.g,z.b);for(let _ of y.index.array)T.idx.push(u+_)}function m(y,C,D,N,O=0,A=1,I=0,F=0){let X=n.clone();n.multiply(e.compose(a.set(y,C,D),r.setFromEuler(o.set(F,O,I)),l.setScalar(A))),N(),n.copy(X)}function f(y,C,D,N,O,A,I,F=0,X=0,H=0){d(Vg,y,C,D,N,O,A,I,H,X,F)}function M(y,C,D,N,O,A=O,I=O,F=0,X=0,H=0){d(Math.max(O,A,I)>.85?Hg:Math.max(O,A,I)<.121?Wg:Gg,y,C,D,N,O,A,I,H,X,F)}function b(y,C,D,N,O,A,I,F=.15,X=0,H=0,P=0){F=Math.min(F,O/2-1e-4,A/2-1e-4);let z=Ss("round"+[O,A,F].join("/"),()=>{let T=[];for(let u=0;u<4;u++)for(let p=0;p<=3;p++){let h=(u+p/3)*Ht/2;T.push([(u===0||u===3?1:-1)*(O*.5-F)+F*_e(h),(u<2?1:-1)*(A*.5-F)+F*ce(h)])}return rd(T)});d(z,y,C,D,N,1,1,I,P,H,X)}function E(y,C,D,N,O,A=0,I=0,F=0){d(Xg,y,C,D,N,O,O,O*.27,F,I,A)}function S(y,C,D,N,O,A,I=O,F=12,X=0,H=0,P=0){let z=+(I/O).toFixed(4);d(Ss("pipe"+[F,z],()=>new ai(z,1,1,F)),y,C,D,N,O,A,O,P,H,X)}function g(y,C,D,N,O,A,I=0,F=0,X=0){let H=+(A/O).toFixed(3);d(Ss("ring"+H,()=>new Kn(1,H,5,18)),y,C,D,N,O,O,O,X,F,I)}function R(y,C,D,N,O,A,I,F=.036,X=7){a.set(O-C,A-D,I-N);let H=a.length();r.setFromUnitVectors(c,a.normalize());let P=Ss("stick"+X,()=>new ai(1,1,1,X));d(P,y,(C+O)/2,(D+A)/2,(N+I)/2,F,H,F,r)}function x(){let y=new Ye;return y.name=i,t.forEach(({pos:C,col:D,norm:N,idx:O},A)=>{if(!O.length)return;let I=new Te;I.setAttribute("position",new ee(C,3)),I.setAttribute("color",new ee(D,3)),I.setAttribute("normal",new ee(N,3)),I.setIndex(O),I.computeBoundingSphere();let F=new Re(I,A?Bg:kg);F.name=i+(A?" \u2022 lights":" \u2022 shell"),F.castShadow=F.receiveShadow=!A,y.add(F)}),y}return{local:m,box:f,rect:b,oval:M,pipe:S,rim:g,stick:R,star:E,build:x}}function yh(i,t){let{oval:e,rim:n,box:s}=i;e(Gt,0,0,0,.51,.51,.11),n(t,0,0,.055,.49,.064);for(let r=0;r<12;r++)s(Ue,.37*ce(r*Ht/6),.37*_e(r*Ht/6),.13,.043,r%3?.06:.11,.04,-r*Ht/6);s(Zt,-.085,.074,.161,.226,.055,.054,-.73),s(Zt,.123,.107,.164,.33,.048,.05,.72),e(t,0,0,.2,.056)}function Ts(i,t,e,n,s=ne,r=1){i.local(t,e,n,()=>{i.oval(s,0,0,0,.214,.273,.214);for(let o of[-1,1])i.pipe(ht,0,o*.233,0,.119,.067);i.pipe(ht,0,-.335,0,.04,.137),i.star(me,0,0,.207,.079)},0,r)}function _o(i,t,e,n,s,r=An){i.local(t,e,n,()=>{for(let o=0;o<6;o++){let a=o*Ht/3;i.oval(r,.23*_e(a),.23*ce(a),0,.224,.133,.136,a)}i.oval(ht,0,0,.114,.187,.187,.094)},0,s)}function ad(i,t){let{oval:e,pipe:n,box:s,star:r,rim:o}=i;n(Gt,0,0,0,.279,.71,.267),n(t,0,.481,0,.276,.34,.044),e(t,0,.619,0,.062,.094,.062),n(Zt,0,-.365,0,.205,.172,.165),n(ht,0,-.457,0,.219,.039);for(let a of[-1,1])s(t,a*.298,-.222,0,.132,.377,.112,.34*a);e(Zt,0,.076,.246,.136,.136,.066),o(ht,0,.076,.28,.136,.024),r(Qt,0,.076,.31,.079)}function Uc(i,t=Gt){i.oval(t,-.296,-.084,.04,.327,.232,.289),i.oval(t,.271,-.09,.031,.34,.245,.316),i.oval(t,0,.047,0,.36,.345,.375)}function qg(i,t,e=!0){i.pipe(t,0,-.026,0,.291,.596,.416,16),i.rim(Le,0,.265,0,.406,.032,0,0,Ht/2),i.pipe(cn,0,.275,0,.38,.016),e&&i.rim(t,.38,.006,.016,.179,.05),i.star(ht,0,-.04,.355,.132)}function vh(i,t){i.oval(t,0,0,0,.459,.29,.233),i.pipe(t,-.469,0,0,.25,.36,.044,3,-Ht/2),i.oval(Zt,.24,.06,.203,.053),i.oval(ne,.094,.228,0,.16,.073,.147),i.oval(ne,-.18,-.042,.186,.103,.073,.041)}function yo(i,t,e,n,s){for(let r of[-1,1])i.oval(r<0?Ge:$i,t+r*.209*s,e+.08*s,n,.256*s,.113*s,.146*s,r*.5)}function nd(i,t){i.box(Gt,0,0,0,1,.625,.256);for(let e of[-1,1])i.stick(t,0,-.072,.165,e*.49,.282,.165,.024),i.stick(t,e*.144,.037,.14,e*.49,-.271,.14,.023);i.star(ne,0,-.051,.217,.134)}function ei(i,t,e){let{local:n,box:s,rect:r,pipe:o,oval:a,stick:l,rim:c,star:d}=i,m=f=>{for(let M of[-1,1])f(M)};switch(t){case 1:ad(i,Qe);break;case 2:m(f=>n(f*.228,.033,0,()=>{s(cn,0,0,0,.435,.821,.064);for(let M=0;M<4;M++)for(let b=0;b<2;b++)(M+b)%2&&s(Gt,(b-.5)*.214,(M-1.5)*.204,.044,.211,.201,.044);s(ht,-f*.213,-.083,0,.042,1.062,.063)},0,1,-.49*f));break;case 3:r(We,0,0,0,.95,.742,.453,.183),r(Zt,0,.058,.235,.792,.342,.065,.143),m(f=>{r(Qt,f*.2,.079,.287,.204,.089,.021,.042),s(qn,f*.494,0,0,.137,.264,.305)}),l(We,0,.213,0,0,.639,0,.041),a(ne,0,.65,0,.088);break;case 4:a(2563653,0,0,0,.389),c(-14128895,0,0,0,.55,.065,.39,0,1.162),c(zn,0,0,0,.648,.021,.39,0,1.162);break;case 5:r(di,0,0,0,1.286,.744,.29,.296),r(Zt,0,0,.137,.605,.55,.06,.067),s(Qt,-.071,.023,.173,.201,.21,.048),s(Qt,.045,-.095,.173,.201,.067,.048),s(Gt,-.441,0,.187,.246,.086,.064),s(Gt,-.441,0,.187,.085,.248,.064),a(ht,.401,-.05,.172,.067),a(je,.524,.051,.171,.072);break;case 6:n(0,0,0,()=>{r(Ve,0,0,0,1.295,.23,.415,.114),s(Qt,0,0,.22,1.134,.046,.031),m(f=>{a(ht,f*.411,-.157,.11,.11),a(ht,f*.411,-.157,-.11,.11)}),d(ht,0,.176,.228,.187)},0,1,.414);break;case 7:c(ht,0,0,0,.358,.122);for(let f=0;f<9;f++)s(Ue,.474*_e(f*vn/9),.474*ce(f*vn/9),0,.223,.145,.165,f*vn/9);d(Qt,0,0,.141,.198);break;case 8:n(-.04,.05,0,()=>{o(je,0,0,0,.196,.36,.577),o(Zt,0,.178,0,.538,.023),c(Qt,0,.205,0,.539,.04,0,0,Ht/2),o(ht,0,.298,0,.043,.48),a(ne,0,.543,0,.109)},0,1,-.55,.532);break;case 9:a(ne,0,-.021,0,.534,.431,.305),m(f=>{a(ht,f*.239,.088,.22,.253),a(Gt,f*.239,.089,.299,.188),a(cn,f*.214,.084,.443,.1)}),a(Ji,0,-.142,.357,.097),a(Gt,0,-.31,.245,.303,.113,.089),d(ht,0,.365,.307,.182);break;case 10:a(Gt,0,-.127,0,.391,.378,.391),o(Gt,0,.275,0,.239,.423,.123),o(Ve,0,.492,0,.228,.07),c(Ve,0,-.259,0,.358,.042,0,0,Ht/2),d(Ve,0,-.093,.387,.173);break;case 11:case 34:m(f=>n(0,0,f*.076,()=>{s(ht,0,-.249,0,.537,.083,.123),s(fe,0,-.431,0,.107,.41,.114),s(je,0,.165,0,.146,.742,.102),o(Gt,0,.579,0,.112,.205,.009,4)},0,1,f*.785)),t===34&&(a(Ne,0,-.034,.176,.374,.428,.147),d(ht,0,0,.332,.224));break;case 12:a(ht,0,0,0,.341),o(Ue,0,-.162,0,.326,.382,.624,8),m(f=>a(ht,f*.406,.023,0,.272,.127,.29,f*.502));break;case 13:Ts(i,0,0,0,ne,1.72);break;case 14:case 49:a(ht,0,0,0,.467,.467,.137),t===14?(a(Gt,0,-.136,.14,.283,.224,.104),m(f=>{a(Gt,f*.093,.128,.138,.085,.257,.077,-.172*f),a(cn,f*.107,-.105,.235,.029)})):(a(bo,.129,.143,.085,.371,.362,.117),d(me,.309,.156,.255,.184));break;case 15:vh(i,Gt);break;case 16:a(fr,0,-.043,0,.431,.36,.359),c(Ge,-.366,.015,0,.209,.061),o(fr,.411,.058,0,.14,.462,.094,10,-.727),a(Ne,0,.276,0,.306,.074,.306),a(ht,0,.361,0,.081),d(Gt,0,-.068,.353,.143);break;case 17:a(ne,0,0,0,.439,.452,.392),o(ne,0,-.292,0,.086,.5,.394);for(let f=0;f<6;f++)a(Le,.194*(f%3-1)+.047*(f%2),.14-.278*Math.floor(f/3),.369,.029,.041,.039);yo(i,0,.423,0,1);break;case 18:o(ht,0,-.039,0,.547,.603,.382,18),o(fe,0,.282,0,.417,.11,.39,18),a(Gt,0,.353,0,.193,.107,.187),a(ne,.047,.479,0,.116);break;case 19:case 24:if(o(t===19?je:zn,0,-.092,0,.279,.795,.354,16),a(Gt,0,.312,0,.388,.149,.372),o(t===19?ne:cn,.167,.44,0,.05,.591,.05,9,-.364),t===19)a(ht,-.213,.331,.22,.236,.236,.067),d(me,-.213,.332,.289,.143);else for(let f=0;f<5;f++)a(cn,.218*_e(f*2.27),-.31+.067*ce(f*2.27),.263,.059);break;case 20:o(ne,0,-.165,0,.29,.455,.567,20),c(Le,0,.078,0,.523,.053,0,0,Ht/2),a(ht,0,.08,0,.451,.135,.409),a(Gt,-.138,.206,.135,.183,.202,.086),a(ht,-.139,.19,.229,.114,.126,.048);for(let f=0;f<2;f++)s(fe,.234+f*.126,.351,0,.056,.764,.056,-.432-f*.112);break;case 21:case 52:qg(i,t===21?fe:Ji);for(let f=0;f<3;f++)a(Gt,(f-1)*.185,.352,.026,.112,.095,.108);break;case 22:r(Ue,0,0,0,.905,.81,.293,.115);for(let f=0;f<4;f++)s(ht,(f-1.5)*.246,0,.15,.068,.812,.048),s(ht,0,(f-1.5)*.217,.154,.901,.068,.046);s(Le,.141,.113,.19,.245,.244,.062,.223);break;case 23:r(Gt,0,-.092,0,.971,.669,.412,.296),a(Gt,0,.16,0,.358,.341,.238),s(Ne,0,-.226,.207,.378,.425,.051);break;case 25:o(Ue,0,-.206,0,.226,.446,.32),o(Ke,0,.032,0,.361,.105),o(Ge,0,.223,0,.049,.353),yo(i,0,.276,0,1.11);break;case 26:case 43:if(a(t===26?je:ht,0,.087,0,.54,.361,.541),t===26)for(let f=-2;f<3;f++)o(f%2?qn:Qt,f*.171,-.278,0,.048,.542+f%2*.116,.048,7,-f*.127);else o(Ve,0,-.118,0,.049,.832),a(Ve,0,.498,0,.061),c(Ve,.101,-.5,0,.109,.045);break;case 27:a(Le,0,-.241,0,.23,.356,.211),a(ne,0,.155,0,.569,.348,.563);for(let f=-1;f<=1;f++)a(Gt,f*.281,.213-f*f*.096,.457-f*f*.036,.102);break;case 28:c(ne,0,0,0,.396,.13);for(let f=0;f<4;f++)s(Gt,.394*_e(f*Ht/2),.394*ce(f*Ht/2),0,.274,.133,.258,f*Ht/2);break;case 29:Uc(i),d(ht,.355,.281,.073,.201);break;case 30:for(let f=0;f<6;f++){let M=f*Ht/3;s(Qt,.237*_e(M),.237*ce(M),0,.631,.081,.081,M),s(je,.345*_e(M),.345*ce(M),0,.17,.176,.136,M+Ht/4)}break;case 31:a(Ge,0,0,0,.207,.519,.22),m(f=>{a(Ge,f*.192,-.074,0,.276,.099,.115),a(Ge,f*.393,.071,0,.097,.246,.117)}),_o(i,.043,.489,.076,.423);break;case 32:_o(i,0,0,0,1.244,ht),a(fe,0,0,.168,.23,.23,.138);break;case 33:c(ht,0,.039,0,.461,.056),d(Qt,0,.047,.037,.36),a(zn,.391,.325,.119,.099);break;case 35:case 62:o(Zt,0,.056,0,.325,.663,.399),o(di,0,-.171,0,.357,.154,.376),o(cn,0,-.309,0,.551,.091),t===35?d(me,0,.071,.378,.176):m(f=>a(Gt,f*.159,.501,0,.109,.229,.138,-.293*f));break;case 36:for(let f=-1;f<2;f++)n(.273*f,.053-f*f*.111,-f*f*.096,()=>{r(ht,0,0,0,.468,.739,.067,.039),s(di,0,0,.047,.389,.647,.043),d(me,0,0,.087,.18)},0,1,-.39*f);break;case 37:m(f=>{for(let M=0;M<3;M++)a(Gt,(.246+.038*M)*f,.133-M*.116,0,.381-.035*M,.078,.115,f*(.678-M*.208))}),d(ht,0,0,.148,.249),c(ht,0,.465,0,.211,.034,0,0,Ht/2);break;case 38:n(0,0,0,()=>{r(ne,0,0,0,.815,.809,.584,.114);for(let f=0;f<5;f++)a(Gt,(f===4?0:f%2-.5)*.477,(f===4?0:Math.floor(f/2)-.5)*.477,.297,.059)},-.312,1,.321,.15);break;case 39:o(zn,0,-.167,0,.005,.798,.454,5),o(Qt,0,.371,0,.454,.289,.211,5);break;case 40:a(6677660,0,-.116,0,.414,.414,.398),o(fr,0,.396,0,.177,.379,.159),o(ht,0,.538,0,.242,.108),o(Ke,0,.652,0,.137,.142),d(me,0,-.11,.406,.181);break;case 41:for(let f=-1;f<2;f++)n(f*.298,.044-.106*f*f,-.156*f*f,()=>{o([An,$i,ht][f+1],0,-.094,0,.169,.731),o(We,0,.312,0,.166,.116,.079),o(cn,0,.417,0,.063,.114)},0,1,-f*.286);break;case 42:a(Zt,0,0,0,.523,.523,.087);for(let f of[.272,.344,.414])c(We,0,0,.069,f,.012);a(ni,0,0,.116,.157,.157,.039),s(ht,.339,.13,.148,.047,.497,.038,-.356);break;case 44:a(Ji,0,0,0,.435);for(let f=-1;f<2;f++)c(ne,0,0,0,.44,.025,-.597,.388*f,.366);m(f=>{s(Ue,f*.215,.177,0,.044,1.02,.059,-f*.455),a(ht,f*.433,.624,0,.068)});break;case 45:r(Ve,0,0,0,1.039,.711,.431,.098),s(Zt,0,.389,0,.411,.178,.304),a(Zt,0,0,.273,.275,.275,.165),c(ht,0,0,.337,.249,.037),a(Qt,.089,.123,.431,.055),s(Gt,.375,.211,.221,.125,.081,.063);break;case 46:m(f=>n(f*.242,.063,0,()=>{a(ne,0,.127,0,.267,.287,.231),a(ne,-.184,-.041,.134,.112,.157,.12),s(ne,0,-.168,0,.336,.341,.359),s(Gt,0,-.287,0,.384,.132,.378)},0,1,-f*.281));break;case 47:m(f=>{a(An,f*.229,.142,0,.351,.213,.165,f*.452),s(di,f*.129,-.195,0,.151,.578,.112,.43*f)}),a(ht,0,0,.084,.149);break;case 48:for(let[f,M,b,E]of[[-.21,-.061,.356,zn],[.245,.18,.298,An],[.254,-.244,.207,je]])a(E,f,M,0,b),a(me,f-b*.288,M+b*.42,b*.851,.052);break;case 50:a(Ge,-.113,0,0,.439,.296,.204),a(fr,.22,.115,.016,.321,.236,.207),a(Zt,.25,.175,.22,.042);for(let f=0;f<3;f++)o($i,-.436+f*.164,.317,0,.108,.266,.008,5);break;case 51:s(Ue,0,-.048,0,.863,.645,.627),s(Le,0,-.047,.318,.153,.648,.039),m(f=>s(Ke,f*.427,.342,0,.428,.056,.633,-f*.359)),d(me,0,0,.368,.217);break;case 53:a(ht,0,-.137,0,.483,.297,.297),a(ht,.219,.189,0,.275),a(Qe,.485,.125,.068,.193,.084,.127),a(cn,.26,.248,.25,.033),a(Le,-.146,-.115,.263,.209,.121,.078,.12);break;case 54:yh(i,ne),m(f=>a(Qe,f*.355,.41,0,.218,.113,.12,-.54*f));break;case 55:r(Ge,0,0,0,.917,.749,.521,.223),s(cn,0,.117,.286,.529,.056,.042),n(0,-.104,.287,()=>nd(i,Ue),0,.393);break;case 56:o(ht,0,-.333,0,.261,.08,.258),o(fe,0,-.058,0,.037,.495),o(pn,0,.249,0,.389,.393,.195),a(Le,0,.478,0,.073);break;case 57:for(let f=0;f<3;f++)o(ht,(f-1)*.329,-.247+f*.116,0,.166,.383+.229*f);l($i,-.537,.071,.153,.511,.522,.153,.057),d(me,.466,.517,.17,.147);break;case 58:r(Ge,0,0,0,.748,.961,.346,.085),s(Le,-.258,0,.175,.04,.91,.025),s(ht,.241,.09,.184,.075,.779,.046),d(ht,-.024,0,.229,.175);break;case 59:a(Ke,0,0,0,.543,.383,.123,.483);for(let f=0;f<5;f++)a([ne,ht,Ge,qn,An][f],.363*_e(f*vn/5),.229*ce(f*vn/5),.123,.083);s(fe,.127,.017,.215,.069,1.117,.056,-.721),a(Qt,.51,.467,.217,.087,.159,.092,-.715);break;case 60:a(je,-.14,.126,0,.352,.352,.079),c(Ue,-.14,.126,0,.364,.041),s(cn,.296,-.342,0,.119,.584,.107,.72),d(me,-.193,.134,.085,.153);break;case 61:nd(i,ne);break;case 63:m(f=>{s(Ve,f*.292,0,0,.568,.793,.151,-f*.156),s(Gt,f*.261,.032,.097,.512,.757,.081,-f*.156)}),d(ht,0,.061,.163,.159);break;case 64:a(Qe,0,.059,0,.463,.409,.454),a(ht,0,-.127,.042,.541,.084,.557),s(ht,0,.233,.05,.071,.536,.425),d(me,0,.076,.485,.143);break;default:d(e,0,0,0,.531)}}function Nc(i,t,e,n,s,r,o,a=fe,l=!1){let{box:c,rect:d}=i,m=l?s/2:.096;d(a,t,e,n,s+.176,r+.168,.123,m),d(o,t,e,n+.068,s,r,.065,m*.86),c(Gt,t,e,n+.107,s-.017,.048,.049),c(Gt,t,e,n+.107,.053,r-.016,.049),d(a,t,e-r*.5-.086,n+.021,s+.282,.11,.236,.039)}function vo(i,t,e,n,s,r,o=fe){i.oval(r,t,e,n,s,s,.092),i.rim(o,t,e,n+.029,s,.058),i.star(me,t,e,n+.112,s*.506)}function id(i,t,e,n,s,r,o){i.box(o,t,e,n,s,.227,.309),i.box(Ue,t,e+.102,n,s+.053,.057,.34);for(let a=-1;a<2;a++){let l=t+a*s*.318;i.oval(a%2?$i:Ge,l,e+.197,n,.192,.148,.168,a*.39),i.oval(a%2?r:ht,l,e+.264,n+.105,.085),i.oval(a%2?Gt:An,l+.092,e+.222,n+.125,.066)}}function sd(i,t,e,n,s,r,o=Gt,a=9,l=.445){i.local(t,e,n,()=>{let c=s/a;for(let d=0;d<a;d++){let m=c*(d-(a-1)/2),f=d%2?o:r;i.box(f,m,.072,0,c+.003,.093,l,0,0,.321),i.oval(f,m,0,l*.473,c*.505,.128,.065)}})}function Lc(i,t,e,n,s=fe,r=Ue,o=1){i.local(t,e,n,()=>{i.rect(s,0,0,0,.471,1.204,.433,.021);for(let a of[-1,0,1])i.box(r,0,.292+a*.161,0,.484,.066,.462);i.box(r,0,.608,0,.589,.151,.584),i.box(cn,0,.686,0,.419,.022,.398)},0,o)}function Yg(i,t,e,n,s,r,o){let{local:a,box:l,pipe:c,oval:d,stick:m}=i;l(r,0,n-.045,0,t*.888,.171,e*.86);for(let f of[-1,1])a(0,n,0,()=>{l(o,0,-.091,e*.421,t*.955,.126,.192);let M=s*.906,b=e*.461,E=[[0,1],[.32,.38],[.75,.058],[1,.004]];for(let S=0;S<3;S++){let[g,R]=E[S],[x,y]=E[S+1],C=Math.hypot((x-g)*b,(R-y)*M),D=Math.atan2((R-y)*M,(x-g)*b),N=(R+y)*.5*M,O=(x+g)*.5*b;l(r,0,N,O,t,.119,C+.075,0,0,D);for(let A=-6;A<=6;A++){let I=A*t*.0795;m(Math.abs(A)===6?o:r,I,M*R+.056,b*g,I,M*y+.056,b*x,.036),S===2&&d(A%3===0?o:r,I,M*y+.018,b*x+.041,.069)}}for(let S of[-1,1])m(o,S*t*.471,.048,b*.891,S*t*.511,.293,b*1.062,.076),d(o,S*t*.511,.303,b*1.062,.091)},f>0?0:Ht);m(o,-t*.5,n+s*.951,0,t*.5,n+s*.951,0,.089,8);for(let f of[-1,1])m(o,f*t*.391,n+s*.933,0,f*t*.501,n+s*1.135,0,.087);l(r,0,n+s*.176,0,t*.914,s*.341,e*.338),l(r,0,n+s*.447,0,t*.916,s*.431,e*.15),c(o,0,n+s,0,.124,.248,.065,8)}function Zg(i,t,e,n,s,r,o,a){let{box:l,stick:c}=i,d=Math.atan2(s,t*.5);for(let m=0;m<14;m++)l(o,0,n+s*((m+.5)/14),0,t*.905*(1-m/14),s/14+.009,e*.868);for(let m of[-1,1]){l(r,t*.252*m,n+s*.5,0,Math.hypot(s,t*.505)+.06,.17,e,-m*d);for(let f=0;f<5;f++){let M=(f+.5)*.2;l(f%2===0?a:r,m*t*.5*M,n+s*(1-M)+.094,0,Math.hypot(s,t*.5)*.216,.092,e+.007,-m*(d-.081))}for(let f of[-1,1])l(Le,t*.251*m,n+s*.5+.061,e*.497*f,Math.hypot(s,t*.5)+.125,.143,.129,-m*d),c(r,m*t*.472,n+.053,e*.423*f,m*t*.344,n-.324,e*.423*f,.057)}c(r,0,n+s+.123,-e*.515,0,n+s+.123,e*.515,.122,10)}var Jg=[[Qe,ne,qn,zn,An,ht,Ue,fr],[ne,Ve,Ne,Ue,di,We,Qe,Ge],[ne,ht,qn,10046008,7816004,Ue,Ne,zn],[Ge,7315421,ne,Qe,je,6928085,7581002,ht],[4872097,Ne,8942794,10434139,14986315,9320549,5993929,4361321],[2152365,16736424,16301628,Qe,qn,ne,An,12682224],[zn,Ge,Ke,14785640,je,Ji,5669980,Ue],[Ve,Ne,Qe,Ke,Ge,di,5535144,2459790]],Dc=[16772565,16774108,16770278,16768676,12904175,16765374,12379863,15848956];function $g(i,t,e,n,s){let{box:r,rect:o,pipe:a,rim:l,stick:c,star:d,oval:m}=i,f=1.619,M=t===0||t===5?Qt:t===4?me:pn,b=t===0?Zt:t===1?fe:t===2?Ne:t===3?fe:t===4?bo:t===5?We:t===6?e:5650506,E=[We,fe,fe,Ke,Zt,Zt,Ke,fe][t];if(o(E,0,1.091,f+.063,1.214,2.149,.161,.576),o(t===5?n:Le,0,1.097,f+.124,1.089,2.001,.156,.523),o(b,0,1.071,f+.209,.946,1.9,.112,.466),o(b,0,.386,f+.212,.946,.604,.116,.018),t===1||t===7||t===2){for(let x=-2;x<3;x++)r(cn,x*.178,.579,f+.274,.014,.839,.021);r(Ue,0,.241,f+.291,.938,.092,.054)}vo(i,0,1.488,f+.291,.297,M,t===5?n:ht),m(ht,.347,.915,f+.327,.064,.06,.053),o(E,0,.084,1.803,1.463,.157,.579,.072),o(Le,0,.171,1.909,1.335,.054,.439,.024);for(let x of[-1,1]){let y=x*1.192;if(t===0||t===3)if(vo(i,y,1.364,f+.111,.408,M,t===0?e:Ke),t===0)for(let C=-1;C<=1;C++)o(C?e:Qt,y+.247*C,.642,f+.085,.184,.096,.14,.044);else id(i,y,.705,f+.178,.884,n,fe);else if(t===5){o(Zt,y,1.357,f+.069,.892,1.48,.109,.11);for(let C of[-1,1]){let D=1.354+C*.351,N=C<0?.262:.157;m(We,y,D,f+.151,N+.036,N+.036,.097),l(C<0?n:Qt,y,D,f+.202,N,.035),m(cn,y,D,f+.209,N*.51,N*.51,.074)}r(n,y,2.298,f+.12,.816,.088,.12)}else{if(Nc(i,y,1.347,f+.076,.718,t===4?1.254:1.045,M,E,t===4||t===6||t===7),t===1){for(let C of[-1,1])r(E,y+.163*C,1.399,f+.19,.029,.986,.03);Ts(i,y*.765,2.154,f+.258,n,.716)}(t===2||t===6||t===7)&&id(i,y,.621,f+.194,.917,n,e),t===4&&(m(ht,y,2.162,f+.149,.14),d(Qt,y,2.155,f+.298,.126))}}t===2&&sd(i,0,2.312,1.858,3.682,n,Gt,13,.563),t===6&&sd(i,0,2.332,1.897,1.674,n,Gt,7,.423),(t===5||t===0)&&(r(E,0,2.231,f+.179,1.582,.143,.462),o(t===0?Qt:ni,0,2.238,f+.411,1.478,.048,.043,.016)),t===1&&r(ht,0,2.306,f+.165,1.828,.086,.203);let S=t===2?3.207:t===5?3.198:t===1?3.102:t===3?3.052:t===4?3.211:3.205,g=t===0?Zt:t===5?1650250:t===4?3351120:t===7?2377049:t===3?2644051:t===1?7683130:6897998,R=t===3||t===4?.235:0;m(g,0,S,1.843+R,.857,.821,.166),l(t===5?Qt:ht,0,S,1.973+R,.803,.066),i.local(0,S,2.01+R,()=>ei(i,s,n),0,1.018)}function jg(i,t,e,n,s,r,o){let{local:a,box:l,rect:c,oval:d,pipe:m,stick:f}=i,M=[We,fe,fe,Ke,Zt,Zt,Ke,fe][t];if(c(n,0,o*.5,0,3.688,o,3.258,t===0||t===6?.41:.12),c(r,0,.184,0,3.815,.363,3.366,.131),c(M,0,.397,0,3.815,.098,3.356,.033),c(r,0,o-.12,0,3.82,.258,3.41,.089),t!==0&&t!==6)for(let b of[-1.789,1.789])for(let E of[-1.604,1.604])l(M,b,o*.51,E,.157,o*.978,.142),l(Ue,b,o-.407,E,.222,.154,.217);for(let b of[-Ht/2,Ht/2,Ht])a(0,0,0,()=>{let E=b===Ht?1.667:1.864;for(let S of[-1,1]){let g=S*.722;t===0||t===3?vo(i,g,1.434,E+.027,.364,t===0?Qt:pn,M):Nc(i,g,1.423,E,.656,o*.327,t===5?Qt:pn,M,t===4||t===7),(t===2||t===6)&&l(s,g,2.107,E+.067,.923,.098,.211)}if((t===1||t===7)&&l(M,0,1.424,E,.147,o*.746,.15),t===5){l(Zt,0,2.479,E,3.081,.449,.072);for(let S=0;S<12;S++)l(S%3?s:Qt,(S-5.5)*.238,2.396,E+.062,.139,.096+.24*Math.abs(_e(e+S*1.63)),.079)}},b)}function Kg(i,t,e,n){let{box:s,rect:r,pipe:o,rim:a,oval:l,stick:c}=i;r(Zt,0,n+.02,0,4.052,.331,3.687,.135),r(e,0,n+.202,0,3.925,.11,3.58,.044),l(t%2?We:Ve,0,n+.223,0,1.692,.869,1.631),a(Gt,0,n+.406,0,1.631,.119,0,0,Ht/2),a(Qt,0,n+.633,0,1.463,.051,0,0,Ht/2),o(Zt,0,n+1.008,0,.558,.257,.511);for(let m of[-1,1]){let f=m*1.636;o(Gt,f,n*.489,1.36,.265,n*.934,.253),o(e,f,n*.682,1.36,.271,.523),o(Zt,f,n*.327,1.36,.279,.135),s(Qt,f*1.14,1.001,1.408,.054,.691,.053);let M=f*.831,b=-.792;r(Zt,M,n+.765,b,.723,1.187,.104,.073,m*.141,0,-1.144);for(let E=-2;E<=2;E++)s(Ve,M,n+.838+.073*E,b+.058-.19*E,.599,.152,.093,0,0,-1.159)}let d=t%2?1:-1;t===0||t===2||t===7?i.local(.222,n+1.618,0,()=>ad(i,e),0,.77):(c(We,0,n+.94,0,0,n+1.762,0,.062),l(Qt,0,n+1.79,0,.118),a(e,0,n+1.396,0,.467,.059,.25*d,0,1.043),t%2&&a(qn,0,n+1.396,0,.612,.033,-.34,0,1.194))}function Qg(i,t,e,n){let{box:s,stick:r,pipe:o,star:a}=i,l=[3240057,Ve,3438184,ne,Zt,6388651,11879750,2783072][t],c=t===1?Ve:12206647;for(let d of[-1,1])o(c,d*1.733,n*.5,1.664,.115,n,.118,10),o(ht,d*1.733,.444,1.664,.153,.167),Ts(i,d*1.714,2.087,1.913,e,.92),r(ht,d*1.714,2.31,1.913,d*1.714,n-.056,1.913,.017);if(s(c,0,n-.202,1.732,3.904,.29,.188),Yg(i,4.21,4.021,n+.163,1.327,l,ht),a(ht,0,n+1.839,0,.306),t%3===0)for(let d of[-1,1])o(c,d*1.716,n+1.584,0,.093,.323,.049)}function t3(i,t,e,n){let{rect:s,pipe:r,oval:o,rim:a,star:l}=i;s(e,0,n+.156,0,4.118,.398,3.741,.151),s(Gt,0,n+.386,0,4.228,.24,3.908,.109);for(let c of[-1,1]){for(let d=-5;d<=5;d++)o(Gt,d*.365,n+.286,c*1.803,.212,.19+.059*_e(d*4+t),.21);for(let d=-4;d<=4;d++)o(Gt,c*1.965,n+.286,d*.388,.203,.22,.214)}if(t%2===0){r(Ji,0,n+.694,0,1.517,.469,1.426,20),r(Gt,0,n+.94,0,1.501,.167,1.501,20);for(let c=0;c<10;c++){let d=c*vn/10;o((c+t)%2?e:Gt,1.18*_e(d),n+1.135,1.18*ce(d),.21,.224,.214)}i.local(0,n+1.483,0,()=>ei(i,t+17,e),0,1.132)}else{if(o(e,0,n+.461,0,1.804,.817,1.66),o(Le,0,n+1.072,0,1.117,.268,1.072),t===1)return;o(ne,0,n+1.377,0,.374),e3(i,0,n+1.579,0)}}function e3(i,t,e,n){i.stick(Ne,t,e,n,t+.121,e+.371,n,.037),i.oval(Ge,t+.286,e+.308,n,.216,.088,.11,.31)}function n3(i,t,e,n){let{oval:s,pipe:r,rim:o,stick:a}=i,l=[1,3,5].includes(t);for(let c of[-1,1])if(r(fe,1.743*c,1.339,1.669,.161,2.678,.102,7),a(Ke,1.747*c,1.871,1.671,1.29*c,2.633,1.671,.082),!l)yo(i,1.669*c,2.101,1.813,.761);else for(let d of[0,1,2])s(d%2?Qt:je,c*(1.693+.072*ce(d*3.6)),.618+d*.245,1.911,.102-.017*d);if(t===2||t===1){s(e,0,n+.177,0,2.34,1.393,2.094),s(Le,0,n-.179,0,2.204,.391,1.974);for(let c=0;c<12;c++){let d=c*vn/12;s(t===1?Qt:Gt,1.875*ce(d),n+.972,1.671*_e(d),.217,.183,.254)}t===1?o(je,0,n+.281,0,2.198,.053,0,0,Ht/2):s(Gt,0,n+1.536,0,.523,.088,.422)}else{for(let c=0;c<3;c++){let d=2.21-c*.452;r(c%2===0?e:l?qn:Ge,0,n+.218+c*.451,0,d,.621,d*.732,12),c===0&&o(Le,0,n-.086,0,2.154,.061,0,0,Ht/2)}s(e,0,n+1.387,0,1.151,.294,1.111),t===4?i.local(0,n+1.925,0,()=>Uc(i),0,1.204):l?i.local(0,n+2.004,0,()=>vh(i,Qe),0,1.318):(yo(i,0,n+1.801,0,1.667),_o(i,.027,n+1.94,.175,1.017,t===7?ht:An))}}function _h(i,t,e,n,s,r,o,a){i.pipe(a,t,e+s*.5,n,r,s,r*.899,10),i.pipe(ht,t,e+s,n,r*1.131,r*.147,r*1.103,10),i.pipe(o,t,e+s+r*.897,n,r*1.281,r*1.897,.029,12),i.oval(ht,t,e+s+1.87*r,n,.101),i.oval(pn,t,e+s*.691,n+r*.92,r*.346,r*.628,.072)}function i3(i,t,e,n){let{oval:s,pipe:r,rim:o,star:a}=i,l=[Zt,Ne,bo,di,Ve,5317971,4083603,3961684][t],c=t%2===0?1:-1;for(let d of[-1,1])_h(i,d*1.712,0,1.118,n+(d===c?.704:.167),.449,l,e),_h(i,d*1.702,0,-1.111,n+.31,.471,l,e);r(l,0,n+.372,0,2.223,.851,1.116,10),o(ht,0,n+.013,0,2.103,.056,0,0,Ht/2),r(e,0,n+1.028,0,1.062,.547,.893,10);for(let d=0;d<8;d++)s(pn,.946*ce(d*Ht/4),n+1.036,.946*_e(d*Ht/4),.123,.211,.095);r(l,0,n+1.843,0,1.228,1.202,.068,12),r(ht,0,n+1.755,0,.832,.068,.797,12),a(me,0,n+2.602,0,.224)}function s3(i,t,e,n){let{box:s,rect:r,oval:o,rim:a,star:l,stick:c}=i;s(Zt,0,n+.178,0,4.136,.677,3.717),r(e,0,n+.486,0,4.211,.19,3.828,.074);for(let m=0;m<13;m++)r(m%2?e:Qt,(m-6)*.293,n+.188,1.878,.175,.131+.247*Math.abs(ce(m*1.49+t)),.064,.046);let d=t%2===0?-1:1;for(let m of[-1,1]){r(e,1.807*m,1.573,1.692,.152,2.799,.149,.06),r(Qt,1.799*m,1.573,1.78,.065,2.638,.036,.03);let f=1.374*m,M=n+.981+(d===m?.313:0);r(cn,f,M,0,.98,M-n+.398,1.047,.109),o(We,f,M,.552,.319,.319,.114),a(d===m?Qt:ni,f,M,.63,.302,.038),o(Zt,f,M,.697,.146,.146,.072)}for(let m=0;m<5;m++){let f=n+1.069+.351*Math.abs(ce(t*2.41+m*1.537));s(m%2?e:fr,(m-2)*.326,f-.183,-.573,.257,2*(f-n-.734),.378)}i.local(0,n+1.402,.248,()=>ei(i,41+t,e),0,1.19)}function r3(i,t,e,n){let{oval:s,rect:r,pipe:o,rim:a,star:l}=i;r(e,0,n+.19,0,3.992,.638,3.591,.284),s(e,0,n+.366,0,2.184,1.022,1.894);for(let c=0;c<17;c++){let d=vn*c/17;s(Gt,1.897*ce(d),n+.224+.048*ce(c*1.668),1.717*_e(d),.419,.355,.433)}for(let c=0;c<10;c++){let d=vn*c/10;s(c%2?Le:Gt,1.309*ce(d),n+1.101,1.059*_e(d),.133)}Lc(i,t%2?1.212:-1.212,n+1.085,-.426,di,Le,.894),i.local(.062,n+1.477,.063,()=>Uc(i),0,1.124),l(me,.215,n+1.966,.047,.295,-.302)}function o3(i,t,e,n){let s=[Zt,Ne,Qe,11425604,1536357,Zt,5002641,We][t],r=[Ve,Ge,ne,fe,2855798,bo,Ve,5542057][t];Zg(i,4.197,3.831,n+.191,1.223+.079*(t%3),s,e,r),Lc(i,(t%2?1:-1)*1.073,n+1.197,-.849,fe,Ue,1.14);for(let o of[-1,1]){for(let a=0;a<4;a++)i.box(Le,1.816*o,1.017+a*.414,1.651,.201,.16,.171);i.box(s,o*1.192,2.137,1.77,.964,.115,.317,0,0,.189)}t%2===0?i.star(ht,0,n+1.733,0,.186):i.oval(ht,0,n+1.598,0,.121)}var a3=[Kg,Qg,t3,n3,i3,s3,r3,o3];function cd(i){if(!Number.isInteger(i)||i<1||i>64)throw new RangeError("Expected address 1..64");let t=i-1>>3,e=(i-1)%8,n=Jg[t][e],s=od("NBB-"+String(i).padStart(2,"0")+" \u2022 Home"),r=[14872307,Gt,Dc[e],Dc[(e+1)%8],Dc[(e+2)%8],3888242,Dc[e],16768443][t],o=[We,e===1?Ve:ne,n,Ke,n,Zt,n,n][t],a=[2.796,2.723,2.694,2.822,2.91,2.842,2.781,2.976][t]+e%3*.05;return jg(s,t,e,r,n,o,a),a3[t](s,e,n,a),$g(s,t,o,n,i),x3(s,i,e,t,n,a),s.build()}function c3(i){for(let t=0;t<3;t++){let e=3.07-t*.664,n=1.069+1.841*t;i.pipe(t%2?Le:An,0,n,0,e,1.917,e,24),i.pipe(Gt,0,n+.891,0,e+.136,.346,e+.136,24);for(let s=0;s<16;s++){let r=vn*s/16;i.oval(Gt,_e(r)*e,n+.775,ce(r)*e,.297,.352,.278),i.oval(s%2?ne:Gt,_e(r)*(e-.304),n+1.242,ce(r)*(e-.304),.206,.287,.186)}}i.local(0,6.667,0,()=>ei(i,17,ne),0,2.182);for(let t=0;t<8;t++)i.local(0,0,0,()=>{t%2?vo(i,0,1.033,3.065,.464,pn,Ue):(i.rect(fe,0,.981,3.004,1.166,1.659,.16,.519),i.rect(Ne,0,.963,3.105,1.052,1.487,.073,.506),i.star(me,0,1.217,3.172,.298),i.oval(ht,.352,.866,3.182,.056))},t*vn/8)}var l3=[h3,f3,c3,u3,d3,p3,m3,g3];function ld(i){let t=od("Beacon "+(i+1));return t.pipe(Ue,0,.079,0,3.241,.158,3.218,36),t.pipe(Le,0,.158,0,3.115,.104,3.115,36),l3[i](t),t.build()}function h3(i){let{pipe:t,local:e,oval:n,rim:s,star:r,rect:o,box:a}=i;t(Zt,0,.508,0,3.091,.609,2.92,32),t(Qt,0,.687,0,3.066,.065,3.016,32),t(We,0,.854,0,2.896,.239,2.752,32);for(let l=0;l<16;l++){let c=l*vn/16;a(l%4?ht:Qt,2.513*ce(c),.995,2.513*_e(c),l%4?.162:.37,.058,.392,0,c)}for(let[l,c,d,m,f]of[[We,1.018,.668,1.466,1.038],[Qe,.948,1.038,1.951,.606],[Gt,1.14,1.055,4.226,3.981],[Zt,1.112,1.104,4.359,.374],[ht,1.137,1.137,3.945,.09],[Qe,1.069,1.072,6.17,.219],[Gt,1.062,.787,6.708,1.039],[Qe,.797,.248,7.99,1.587],[ht,.25,.078,8.938,.41],[Zt,.065,.059,9.395,.701]])t(l,0,m,0,c,f,d,24);n(pn,0,9.82,0,.16);for(let l=0;l<4;l++)e(0,0,0,()=>{n(Zt,0,5.327,1.015,.548,.548,.2),s(ht,0,5.327,1.088,.539,.064),n(qn,0,5.327,1.108,.411,.411,.151),r(Qt,0,5.327,1.291,.244),o(We,0,2.867,1.087,.873,1.318,.191,.342);for(let c of[0,1,2])o(Qt,0,2.579+.28*c,1.195,.586,.077,.022,.031)},l*Ht/2),e(0,0,0,()=>{t(We,0,1.267,1.417,.544,.584,.332),t(Qe,0,2.688,1.417,.474,2.385,.438),t(Gt,0,3.994,1.417,.442,.431,.361),t(Qe,0,4.44,1.417,.366,.563,.047),a(Zt,0,2.04,1.885,.176,2.26,.497,0,0,-.27),a(qn,0,1.972,2.144,.181,1.839,.115,0,0,-.274)},(l+.5)*Ht/2);s(qn,0,6.818,0,2.557,.064,0,.319,1.984),n(ht,2.424,6.818,-.799,.31),r(me,-2.424,6.818,.799,.438)}function f3(i){let{pipe:t,local:e,box:n,rect:s,star:r,oval:o,stick:a}=i;t(fe,0,.33,0,3.003,.268,2.914,12),t(Ue,0,.499,0,2.908,.131,2.781,12);for(let l=0;l<3;l++){let c=1.571-.32*l,d=c*2,m=[.563,3.88,6.33][l],f=[2.46,1.627,1.418][l];n(Le,0,m+f*.5,0,d,f,d);for(let M=0;M<4;M++)e(0,m,0,()=>{for(let S of[-1,1]){let g=S*(c-.104);t(ne,g,f*.48,c,.149,f,.152),t(ht,g,f-.188,c,.203,.127),l===0&&(Ts(i,1.646*S,f-.457,1.828,ne,1.358),a(ht,1.646*S,f-.472,1.828,1.646*S,f,1.828,.036))}if(l===0){s(fe,0,1.051,c+.038,1.766,2.102,.166,.683),s(ne,0,1.033,c+.129,1.622,1.923,.111,.627),n(fe,0,.994,c+.194,.073,1.984,.061);for(let S of[-1,1])o(ht,S*.17,.863,c+.246,.093),r(me,S*.454,1.441,c+.202,.218)}else{let S=l===1?2:1;for(let g=0;g<S;g++)Nc(i,(g-(S-1)*.5)*.774,f*.499,c,.48,f*.638,pn,fe)}if(l>0){n(fe,0,.039,c+.135,2*c+.49,.164,.452),n(ne,0,.45,c+.307,2*c+.637,.089,.09);for(let S=0;S<7;S++)n(ne,(S-3)*(c+.227)/3,.276,c+.302,.08,.51,.08)}let b=c+.596;for(let S=0;S<3;S++){let g=[.98,.641,.326,.087],R=[0,.037,.243,.749],x=g[S],y=g[S+1],C=R[S],D=R[S+1],N=Math.hypot((x-y)*b,D-C),O=Math.atan2(D-C,(x-y)*b);n(S===0?2188916:Ne,0,f+(C+D)*.5,(x+y)*b*.5,2*x*b,.143,N+.09,0,0,O);for(let A=-4;A<5;A++){let I=A*.246;a(A===4||A===-4?ht:2390400,I*x*b,f+C+.075,x*b,I*y*b,f+D+.075,y*b,.041)}}n(ht,0,f-.033,b*.984,b*1.999,.115,.114);let E=b*.988;a(ht,E*.846,f,E*.846,E+.082,f+.304,E+.082,.083),o(ht,E+.092,f+.33,E+.092,.103)},M*Ht/2)}t(ht,0,8.844,0,.334,.657,.088),t(ne,0,9.09,0,.082,.624,.038),o(ht,0,9.276,0,.162),r(me,0,9.798,0,.471),r(ht,0,9.798,0,.471,0,Ht/2)}function u3(i){let{local:t,pipe:e,box:n,oval:s,stick:r,rim:o,star:a}=i,l=4377312;e(Ne,0,.47,0,3.001,.588,3.178,28),e(ht,0,.743,0,3.189,.071,3.211,28),e(l,0,.823,0,3.089,.145,3.115,28),o(Gt,0,.874,0,3.163,.133,0,0,Ht/2),e(Ge,0,1.528,0,1.511,1.42,.743,16);for(let c=0;c<12;c++)t(0,0,0,()=>{let d=.968+c%3*.193,m=[An,Qe,ht][c%3];s(m,0,d+.123,1.644,.103,.814,.126);for(let f of[-1,1])s(m,.162*f,d+.291,1.666,.333,.097,.108,f*.262),s(m,.401*f,d+.534,1.661,.101,.328,.092);c%2===0&&(s($i,-.095,1.002,2.451,.554,.094,.437),_o(i,-.103,1.141,2.58,.843,Ji))},c*Ht/6);e(Ne,0,2.367,0,1.022,.574,2.113,20),e(l,0,2.659,0,2.094,.134,2.095,20),o(ht,0,2.69,0,2.11,.111,0,0,Ht/2),e(Ge,0,3.226,0,.836,1.173,.478,14),e(Ne,0,3.922,0,.503,.403,1.294,16),e(l,0,4.142,0,1.293,.131,1.306,16),o(Le,0,4.187,0,1.283,.088,0,0,Ht/2);for(let c=0;c<8;c++)t(0,0,0,()=>{if(c%2)for(let[d,m]of[[2.68,2.134],[4.18,1.296]]){let f=m,M=d;for(let b=1;b<7;b++){let E=m+.738*b/6,S=d+.118*b-.0678*b*b;r(b%2?je:l,0,M,f,0,S,E,.077),f=E,M=S}s(Qt,0,M,f,.132,.202,.125)}else t(0,3.106,1.232,()=>vh(i,c%4===0?Qe:ht),0,.972,.354),a(me,0,.482,3.123,.221)},c*Ht/4);for(let c=-4;c<=4;c++)s(c%2?Ji:An,.796*ce(c*.363),5.124-.088*Math.abs(c),-.48,.374,1.233,.355,-c*.249);s(Gt,0,4.858,.226,.629),a(Qt,0,5.045,.846,.223);for(let c=0;c<6;c++)s(c%2?Qt:je,_e(2*c)*.473,6.149+.21*c,ce(c)*.529,.133+.075*ce(c))}function d3(i){let{local:t,pipe:e,rim:n,star:s,oval:r,stick:o}=i;e(Zt,0,.445,0,2.992,.511,2.676,12),e(bo,0,2.451,0,2.103,3.59,1.691,12);for(let a of[.64,3.684,4.094])e(ht,0,a,0,a<1?2.684:1.857,.127,void 0,12);for(let a=0;a<8;a++)t(0,0,0,()=>{a%2===0?(i.rect(4862062,0,1.997,1.942,1.537,2.72,.302,.711),i.rect(zn,0,1.916,2.04,1.361,2.535,.234,.666),i.rect(Zt,0,1.916,2.1,1.231,2.394,.218,.616),s(Qt,0,2.135,2.231,.501),r(ht,0,1.279,2.291,.091)):(_h(i,0,.429,2.063,3.93,.772,Ve,7819416),n(ht,0,3.691,2.063,.804,.07,0,0,Ht/2),s(me,0,6.147,2.062,.305))},a*Ht/4);e(Zt,0,4.893,0,1.966,1.57,.162,18);for(let a=0;a<4;a++)e(a%2?ht:Ve,0,4.345+a*.295,0,1.936-.35*a,.113,1.815-.35*a,18);e(ht,0,5.664,0,.243,.922,.116,16),n(ht,0,7.344,0,2.078,.096,0,.449,-.313),n(zn,0,7.344,0,1.911,.098,-.53,.277,1.238),n(ht,0,7.344,0,1.656,.071,1.437,1.028,.694),e(7068659,0,6.912,0,.027,1.393,.837,6),e(zn,0,7.991,0,.837,.768,.232,6),r(me,1.695,6.172,-.361,.194),r(Qt,-1.373,8.932,.302,.168);for(let a of[0,Ht/2])s(me,0,9.804,0,.389,0,a)}function p3(i){let{pipe:t,local:e,box:n,rect:s,rim:r,oval:o,star:a}=i;t(Zt,0,.417,0,3.057,.503,3.03,20),t(ni,0,.592,0,3.065,.057,3.065,20);for(let l=0;l<24;l++)e(0,0,0,()=>{n(l%3===0?Qt:Gt,0,.743,2.511,.481,.156,.867),l%3&&n(Zt,.277,.851,2.317,.177,.172,.47)},l*vn/24);s(2503252,0,2.144,0,4.546,2.82,2.64,.374);for(let l of[0,Ht])e(0,0,0,()=>{for(let c of[-1,1]){let d=c*1.218;o(cn,d,2.059,1.347,.934,.933,.117);for(let m of[0,1,2])r([ni,We,Qt][m],d,2.059,1.438,.884-m*.263,.06);o(Ve,d,2.059,1.478,.339,.339,.231),a(me,d,2.059,1.729,.243)}for(let c=-6;c<=6;c++)n(c%2?Qt:ni,c*.264,3.232,1.362,.207,.093+.196*Math.abs(ce(c*1.771)),.077);o(Zt,0,5.093,.041,1.855,1.855,.246),r(ni,0,5.093,.097,1.893,.077);for(let c=0;c<4;c++)r(We,0,5.093,.266,1.601-c*.189,.024);o(di,0,5.093,.269,.755,.755,.074),a(me,0,5.093,.347,.507)},l);for(let l=0;l<18;l++){let c=l*Ht/18,d=(l+1)*Ht/18;i.stick(2800303,2.217*_e(c),5.247+2.472*ce(c),0,2.217*_e(d),5.247+2.472*ce(d),0,.177,9)}for(let l of[-1,1])s(cn,l*2.173,5.12,0,.667,1.772,1.327,.319),s(An,l*2.511,5.119,0,.359,1.287,.939,.17),s(Qt,l*2.231,5.12,.679,.104,1.219,.063,.05),e(l*2.313,2.146,0,()=>{for(let c=0;c<7;c++)n(c%2?ni:Qt,(c-3)*.255,0,0,.117,.49+1.318*Math.abs(ce(c*1.624)),.122)},l*Ht/2)}function m3(i){let{pipe:t,local:e,oval:n,stick:s,star:r,rim:o}=i;t(6841005,0,.842,0,2.793,1.322,2.971,24),o(ht,0,.613,0,2.874,.073,0,0,Ht/2);for(let a=0;a<10;a++)e(0,0,0,()=>{n(a%3?zn:je,0,1.398,2.707,.697,.619,.542),r(me,0,1.433,3.233,.203,.226)},a*vn/10);n(16763594,0,1.619,0,2.948,.468,2.943);for(let a=0;a<12;a++)e(0,0,0,()=>{n(Gt,0,2.127+.132*_e(a),2.249,.844,.562,.764)},a*Ht/6);for(let a=0;a<23;a++){let l=1.159+a*4.112/22,c=.082+.819*ce(a*Ht/22);n(a<2||a>21?pn:ht,2.201*_e(l),4.898+2.2*ce(l),0,c,c,c*.864)}r(me,.651,5.237,0,.79,-.176),r(ht,.652,5.237,0,.791,-.176,Ht/2),s(ht,.851,6.93,0,.713,5.817,0,.044);for(let a of[-1,1])e(a*.544,2.828,a*.753,()=>Uc(i),a<0?Ht:0,2.23),r(me,a*1.662,3.504,a*.887,.371),n(je,a*1.581,7.283,a*.35,.148);r(me,-.133,7.578,0,.293)}function g3(i){let{pipe:t,box:e,oval:n,star:s,stick:r,local:o,rim:a}=i;for(let[l,c,d,m]of[[fe,4.226,.597,.812],[Le,3.98,2.443,3.414],[Ne,4.26,4.177,.387],[ht,4.336,4.357,.148],[Ke,3.461,5.547,2.36],[Zt,3.814,6.754,.214]])e(l,0,d,0,c,m,c);for(let l=0;l<4;l++)o(0,0,0,()=>{i.rect(fe,0,2.014,1.998,1.309,2.657,.206,.649),i.rect(pn,0,1.965,2.113,1.113,2.428,.056,.55),i.rect(Ne,0,1.383,2.164,1.078,1.437,.062,.093),vo(i,0,2.306,2.223,.297,pn,ht),s(ht,0,3.61,2.077,.294);for(let c of[-1,1])Nc(i,c*1.231,2.339,2.058,.546,1.836,pn,Ne,!0),t(fe,c*1.87,2.409,1.948,.123,3.394),t(ht,c*1.87,3.836,1.948,.183,.228),t(Ne,c*1.563,5.525,1.691,.134,2.266);e(Ne,0,3.322,2.211,1.655,.142,.727,0,0,.339),o(0,5.518,1.823,()=>yh(i,Zt),0,1.842),l===0&&e(ht,0,6.934,0,3.772,.144,3.779)},l*Ht/2);t(Zt,0,7.155,0,2.226,.328,1.987,16),n(3830931,0,7.296,0,1.894,1.786,1.897);for(let l=0;l<10;l++){let c=vn*l/10;for(let d=0;d<8;d++){let m=d*Ht/16,f=(d+1)*Ht/16;r(ht,1.941*_e(m)*ce(c),7.27+1.817*ce(m),1.941*_e(m)*_e(c),1.941*_e(f)*ce(c),7.27+1.817*ce(f),1.941*_e(f)*_e(c),.035)}}t(ht,0,9.041,0,.335,.227,.212),t(fe,0,9.538,0,.067,.89),s(me,0,10.014,0,.494),s(ht,0,10.014,0,.494,0,Ht/2)}function x3(i,t,e,n,s,r){let{local:o,oval:a,pipe:l,rect:c,box:d,rim:m,star:f,stick:M}=i,b=e%2?-1:1;function E(g,R,x,y,C){l(fe,g,x+y/2,R,.041,y),a(ht,g,x+y,R,.078),C&&d(C,g-.273*b,x+y-.285,R,.546,.357,.045,.105*b)}function S(g,R,x,y,C){l(y,g,.221*x,R,.174*x,.44*x,.26*x),l(Ue,g,.412*x,R,.277*x,.081*x),C&&(yo(i,g,.558*x,R,.564*x),a(Ge,g,.69*x,R-.093*x,.126*x,.293*x,.093*x,b*.36))}if(n===0){for(let g of[-1,1]){c(Zt,g*1.841,1.977,-.028,.982,.243,.134,.103,0,Ht/2);for(let R=0;R<3;R++)d(R===e%3?s:Qt,1.914*g,1.987,.289*(R-1),.044,.093,.201);d(We,1.831*g,.657,.041,.189,.206,2.501)}if(t===2){E(1.08,.731,r+.25,1.48);for(let g=0;g<4;g++)for(let R=0;R<3;R++)d((g+R)%2?Zt:Gt,1.18+.163*g,r+1.291+.144*R,.73,.163,.144,.055)}else if(t===5)for(let g=0;g<7;g++)d([Qt,ne,ht,Ge][g%4],1.411-.176*(g%4),r+.591+.173*Math.floor(g/4),1.107,.174,.174,.173);else t===7?(Lc(i,1.163,.976+r,.012,fe,ht,.724),Lc(i,.894,.961+r,.351,Ke,ht,.551)):t===8&&o(-.923,r+.856,.537,()=>ei(i,8,s),0,.663)}if(n===1)if(t===11||t===16){for(let g=0;g<3;g++){let R=2.024*b,x=1.542-g*.243,y=1.464+.181*(g%2)+.348*ce(g);l(Ne,R,y*.5,x,.063,y);for(let C=0;C<3;C++)l($i,R,y*(.21+.342*C),x,.076,.052);for(let C of[-1,1])a(Ge,R+C*.073,y-.076,x+.123*C,.068,.231,.074,C*.594)}S(2.013*b,1.256,1.012,Ke)}else if(t===9||t===12)for(let g of[-1,1])l(ne,1.557*g,.428,1.917,.199,.48),l(ht,1.557*g,.646,1.917,.212,.079),l(ht,1.557*g,.227,1.917,.214,.071),d(fe,1.557*g,.116,1.917,.358,.214,.367),a(Le,1.557*g,.686,1.917,.187,.045,.184);else if(t===10)o(-1.531,.381,1.879,()=>ei(i,t,s),0,.729),o(-1.182,.251,1.998,()=>ei(i,t,s),0,.483);else for(let g of[-1,1])E(g*1.467,0,r+1.128,.659),t===14?f(pn,g*1.467,r+1.787,0,.209):Ts(i,g*1.467,r+1.629,0,t===13?ne:Qe,.842);if(n===2){let g=b*1.241;d(fe,g,.304,1.889,.861,.599,.42),d(Le,g,.618,1.889,.972,.077,.453);for(let R=-1;R<2;R++){let x=g+R*.25;if(t===17||t===18||t===22||t===21)for(let y=0;y<3;y++)a(y%2?Gt:[Ji,s,Ue][R+1],x,.698+y*.066,1.987,.114,.046,.122);else o(x,.784,1.971,()=>ei(i,t,s),0,.211)}t===18&&o(0,r+1.083,0,()=>{d(Ke,0,.598,0,.936,1.087,.939);for(let R=0;R<4;R++)o(0,0,0,()=>o(0,.625,.472,()=>yh(i,ed),0,.774),R*Ht/2);d(ht,0,1.141,0,1.173,.104,1.163),l(ed,0,1.471,0,.832,.617,.096,4,0,Ht/4),f(me,0,1.817,0,.138)},0,1)}if(n===3)if(t===26||t===28||t===30){for(let g=0;g<4;g++){let R=-1.534+g*.179,x=.089+g*.113;a(g%2?je:7789260,R,x,1.933,.087),a(me,R+.021,x+.031,2.01,.023)}for(let g of[-1,1])M(Ne,1.77*g,.17,-1.502,1.77*g,.174,1.515,.062)}else if(S(1.472*b,1.938,.813,Ke,!0),t===27)for(let g of[-1,1])o(1.196*b+g*.116,.19,1.997,()=>ei(i,27,s),0,.312);else t===31?o(1.476*b,.833,1.952,()=>ei(i,31,s),0,.78):_o(i,1.447*b,.71,1.987,.462,s);if(n===4){for(let g of[-1,1]){l(ht,g*1.71,.235,1.112,.48,.094,.483),l(Ue,g*1.71,r-.854,1.112,.442,.088,.445);for(let R=0;R<3;R++){let x=g*(1.28+R*.168),y=.548+.272*(R%2);l(R%2===0?zn:je,x,y*.46,1.878,.139,y*.913,.142,6),l(R%2===0?ni:Qt,x,y*.914,1.878,.141,.238,.002,6)}}if((t===33||t===37||t===39)&&m(ht,0,r+2.23,0,.689,.046,0,0,1.082),t===34||t===36)for(let g of[-1,1])E(g*1.709,1.124,r+.596+(g===-b?.534:0),.872,ne)}if(n===5){let g=1.451*b;if(t===41)for(let R=0;R<5;R++)d([An,$i,je,ht,ne][R],g-.248*b+R*b*.113,.284,1.884,.083,.076+.316*Math.abs(_e(R)),.103),f(R%2?ni:Qt,1.998*b,1.537+.118*ce(R),-.596+R*.304,.136+R*.024,0,Ht/2);else if(t===42||t===46)for(let R of[-1,1])l(Zt,R*1.941,.591,1.812,.122,1.112),l(s,R*1.941,1.168,1.812,.142,.069),a(qn,R*1.941,1.299,1.812,.146);else c(s,0,.093,2.098,1.138,.071,.054,.029),f(ni,g,.304,1.715,.172);d(Zt,0,r+.664,.192,1.029,.238,1.11),d(s,0,r+.797,.192,.971,.04,1.04),l(We,0,r+1.123,.166,.078,.632)}if(n===6){let g=-1.72*b;t===55||t===51?(d(Ke,g,.376,1.887,.114,.751,.124),o(g,.893,1.878,()=>ei(i,t,s),0,.461)):(S(g,1.935,.91,s,!0),Ts(i,g,1.127,1.924,pn,.518));for(let R=0;R<7;R++){let x=(R-3)*.523,y=r-.17-.148*ce(R*.524);f(R%2?ht:me,x,y,1.914,R%2?.096:.081),l(Ue,x,y+.199,1.914,.012,.372)}}if(n===7){for(let g of[-1,1])d(fe,1.755*g,1.499,1.781,.076,1.911,.086),d(ht,1.755*g,2.397,1.911,.058,.06,.352),Ts(i,1.755*g,2.184,2.044,pn,.613);if(t===61)o(1.456,.631,1.926,()=>{l(Ne,0,-.083,0,.171,1.086),l(ne,0,.327,0,.205,.514),a(ne,0,.586,0,.24,.159,.239),d(Zt,0,.389,.2,.215,.052,.013)});else if(t===57||t===63||t===58)for(let g=0;g<4;g++)d([Ne,di,ht,Ve][g],1.364*b,.072+g*.143,1.941,.468,.143,.299,0,ce(g*3.74)*.183)}}var Mo=i=>document.getElementById(i),{sin:ln,cos:pi,PI:ur}=Math,dr=2*ur,hd=matchMedia("(prefers-reduced-motion: reduce)"),So=nn.clamp,Fc={dx:0,dy:0};window.addEventListener("pointermove",i=>{i.pointerType==="mouse"&&(Fc.dx=So((i.clientX/innerWidth-.64)*2,-1,1),Fc.dy=So(i.clientY/innerHeight*2-1,-1,1))});function fd(i,t){let e=new Qs(16772823,2.3*t),n=new Qs(16768241,2.5*t);e.position.set(-4,6,4),n.position.set(3,2,-4),i.add(e,n,new so(15661823,15257065,1.85*t))}function ud(i,t,e){let n=i.querySelector("canvas"),s=n.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!s){n.tabIndex=-1,i.id==="actor"&&document.dispatchEvent(new Event("nebubustatic"));return}let r=new Tc({canvas:n,context:s,alpha:!0,antialias:!0}),o=new kr,a=new ds,l=!0,c=1,d=0,m=0,f=null,M=0,b=!1,E=0,S=0,g={yaw:0,vel:0,pitch:0,dirty:!0,active:!1},R=()=>{g.dirty=!0};function x(){let A=i.clientWidth,I=i.clientHeight;if(!A||!I)return;let F=Math.min(Math.max(devicePixelRatio,1.2),2,Math.sqrt(147e4/(A*I)))*c;r.setPixelRatio(F),r.setSize(A,I,!1);let X=e/2;Object.assign(a,{left:-X*A/I,right:X*A/I,top:X,bottom:-X,near:.01,far:320}),a.updateProjectionMatrix(),R()}x();let y=t(o,a,g);new ResizeObserver(x).observe(i),new IntersectionObserver(([A])=>{l=A.isIntersecting,R()}).observe(i);function D(){y.tap(),R()}n.addEventListener("pointerdown",A=>{!A.isPrimary||A.button!==0||(f={x:A.clientX,y:A.clientY,prior:A.clientX},M=g.yaw,b=!1,g.active=!0,g.vel=0,n.setPointerCapture(A.pointerId))}),n.addEventListener("pointermove",A=>{!f||!A.isPrimary||(Math.abs(A.clientX-f.x)+Math.abs(A.clientY-f.y)>6&&(b=!0),b&&(g.vel=So((A.clientX-f.prior)*.005,-.11,.11),g.yaw=M+(A.clientX-f.x)*5.9/n.clientWidth,g.pitch=So((A.clientY-f.y)*.0035,-.31,.33),f.prior=A.clientX,R()))});function N(A){!f||!A.isPrimary||(f=null,g.active=!1,R(),A.type==="pointerup"&&!b&&D())}n.addEventListener("pointerup",N),n.addEventListener("pointercancel",N),n.addEventListener("keydown",A=>{let I=A.key==="ArrowRight"?1:A.key==="ArrowLeft"?-1:0;I&&(g.yaw+=I*.45,R(),A.preventDefault()),(A.key==="Enter"||A.key===" ")&&(D(),A.preventDefault()),A.key==="Home"&&(g.yaw=0,R(),A.preventDefault())}),n.addEventListener("webglcontextlost",A=>{A.preventDefault(),i.classList.remove("ready")}),n.addEventListener("webglcontextrestored",()=>{R()}),hd.addEventListener?.("change",R);function O(A){if(requestAnimationFrame(O),!l||document.hidden||document.querySelector("dialog[open]")){m=A;return}let I=hd.matches;if(I&&!g.dirty)return;let F=Math.min(.066,(A-m)*.001);!g.dirty&&F<1/61||(m=A,I||(d+=F),!f&&!I&&(g.yaw+=g.vel*F*60,g.vel*=Math.exp(-F*6),g.pitch*=Math.exp(-F*5)),y.update(d,F,I),r.render(o,a),g.dirty=!1,i.classList.contains("ready")||i.classList.add("ready"),++E>8&&F>.05&&++S>14&&c>.69?(c*=.8,x(),S=0):F<.035&&(S=Math.max(0,S-1)))}return requestAnimationFrame(O),y}function _3(){let i=new Vi;i.moveTo(0,1.01),i.bezierCurveTo(.24,1.01,.18,.27,.81,.19),i.bezierCurveTo(1.1,.13,1.1,-.13,.81,-.19),i.bezierCurveTo(.18,-.27,.24,-1.01,0,-1.01),i.bezierCurveTo(-.24,-1.01,-.18,-.27,-.81,-.19),i.bezierCurveTo(-1.1,-.13,-1.1,.13,-.81,.19),i.bezierCurveTo(-.18,.27,-.24,1.01,0,1.01);let t=new fs(i,{depth:.22,bevelEnabled:!0,bevelThickness:.16,bevelSize:.075,bevelSegments:5,curveSegments:7});return t.center(),t}function y3(i,t,e){t.position.z=12,fd(i,1);let n=zu(),s=new Ye,r=new Map,o=[];i.add(s),s.add(n.actor);let a=_3(),l=new Fn({color:16758027,roughness:.305,emissive:16750601,emissiveIntensity:.23}),c=new Fn({color:16775388,roughness:.25});for(let[x,y,C,D,N,O]of[[-1.94,1.43,-.2,.173,-.23,0],[1.44,1.52,-.34,.115,.05,1],[1.79,-1.28,1,.214,-.15,0],[-1.78,-1.23,0,.089,.18,1],[1.98,.926,0,.062,.21,0],[-2.09,1.03,.2,.071,.12,1]]){let A=new Re(a,O?c:l);i.add(A),A.scale.set(D,D*1.21,D),o.push({mesh:A,x,y,z:C,r:D,a:N})}let d=-15,m=0,f=0,M=0,b=0,E=0,S=[];for(let x=0;x<19;x++){let y=new Re(a,x%3?l:c);y.visible=!1,i.add(y),S.push(y)}function g(){m=m%3+1,d=M,e.dirty=!0,document.dispatchEvent(new CustomEvent("nebubuhello",{detail:m}))}function R(x){if(x===f){e.yaw=0,g();return}if(f=x,s.clear(),!x)s.add(n.actor);else{if(!r.has(x)){let y=Ku(x,!0),C=new Ye,D=new Gn().setFromObject(y,!0),N=3.5/(D.max.y-D.min.y);if(y.scale.setScalar(N),y.position.y=-1.75-D.min.y*N,C.add(y),r.size>=5){let O=r.keys().next().value;r.get(O).traverse(A=>{A.isMesh&&A.geometry.dispose()}),r.delete(O)}r.set(x,C)}s.add(r.get(x))}e.pitch=e.vel=e.yaw=0,g()}return document.addEventListener("nebubuswap",x=>R(x.detail)),{tap:g,update(x,y,C){M=x;let D=x-d,N=C||D>1.16?0:ln(ur*D/1.16);if(b+=(Fc.dx-b)*.122,E+=(Fc.dy-E)*.122,!e.active&&!C&&Math.abs(e.vel)<.011){let O=Math.round(e.yaw/dr)*dr;e.yaw+=(O-e.yaw)*(1-Math.exp(-1.5*y))}if(s.rotation.set(e.pitch+.028*E,e.yaw-.235+.046*b+.026*ln(x*1.6)+(m===3&&N?dr*(1-pi(ur*D/1.16))*.5:0),.018*ln(x*1.87)),s.position.set(f?.074:-.108,.075*ln(x*2.08)+N*(f?.045:.149),0),!f)n.pose(x,b,E,N,m);else{let O=x%6.6,A=nn.smoothstep(Math.min(O,2.4-O),0,.54);mh(r.get(f).children[0],x,!1,"wave",!1,Math.max(A,N))}o.forEach(({mesh:O,x:A,y:I,z:F,a:X},H)=>{O.position.set(A+.074*ln(x+H)+b*.14,I+.09*ln(x*1.85+H)+E*.096,F),O.rotation.set(.09,.31*ln(x+H)+X*.8,X+.19*pi(x+H))}),S.forEach((O,A)=>{if(O.visible=N>.008,!O.visible)return;let I=A*2.4,F=1+(1.35+A%3*.31)*(1-(1-D/1.16)**3);O.position.set(F*pi(I),F*ln(I),1.5),O.rotation.z=I+x*2,O.scale.setScalar((.034+.025*(A%3))*N)})}}}if(document.querySelector("#actor"))try{ud(Mo("actor"),y3,5.13)}catch(i){document.dispatchEvent(new Event("nebubustatic")),console.warn("3D unavailable",i)}function v3(i){let t=new Ye,e=[7920102,8898420,16360622,7264155,12163298,8243647,12568319,9362107][i],n=[3374286,14565431,15489379,1286033,8346326,3629261,10053326,4682930][i],s=new Gi(1,1),r=new Fn({roughness:.72}),o=[];function a(m,f,M,b,E,S,g){let R=new de().compose(new J(m,f,M),new Ze,new J(b,E,S));o.push([R,g])}function l(m,f,M,b,E){let S=new Re(new ai(m,f,M,80),new Fn({color:E}));S.position.y=b,t.add(S)}l(14,12.97,1.5,-1.48,n),l(14.27,14,.3,-.835,16565081),l(14.4,14.32,.79,-.44,e),l(12.1,12.1,.081,-.035,16769980),l(7.67,7.67,.083,-.013,e),l(7.49,7.49,.075,.013,16764291),l(7.22,7.22,.091,.034,16773067);let c=ld(i);c.scale.setScalar(1.58),t.add(c);for(let m=0;m<8;m++){let f=(m+.5)*dr/8,M=ln(f),b=pi(f),E=cd(i*8+m+1);E.position.set(10.16*M,0,10.16*b),E.rotation.y=f+(b>0?0:ur),E.scale.setScalar(.946),t.add(E);for(let S=-1;S<=1;S++){let g=m*ur/4+S*.079,R=ln(g)*(11.45+S*1.42),x=pi(g)*(11.45+S*1.42),y=S!==0?1.22:1.65,C=S===0?2.83:1.77;a(R,C*.5,x,.244,C*.52,.238,10312007),a(R,C,x,y,y*1.18,y,S%2===0?n:m%2?7587925:3784348);for(let D=0;D<6;D++){let N=D*ur/3;a(R+.82*y*ln(N),C+.48*y,x+.82*y*pi(N),.222,.24,.24,D%2?16772501:16775115)}}}for(let m=0;m<72;m++){let f=m*dr/72,M=ln(f),b=pi(f);if(a(M*13.67,.05,b*13.67,.86,.68+.36*ln(f*11),.88,m%4?e:9621617),m%2===0&&a(M*13.86,.79,b*13.86,.257,.291,.257,m%3?16773064:16761368),m%3===0){let E=m%5*.35+2;a(M*10.9,-2,b*10.9,2.03,E,1.89,[3835331,7374556,9810925,4815292][m%4])}if(m%12===1)for(let E=-1;E<=1;E++)a(M*(14.16+.13*pi(E))+.36*E*b,-1.73,b*(14.16+.13*pi(E))-.36*E*M,.308,E===0?3.8:2.68,.29,E?5424383:10939387)}for(let m=0;m<14;m++){let f=m*dr/14;a(7*ln(f),-4,7*pi(f),4,2+ln(f),4,m%2?9551092:7511260)}a(0,-4.42,0,6,3.17,6,8173558);let d=new Gr(s,r,o.length);return o.forEach(([m,f],M)=>{d.setMatrixAt(M,m),d.setColorAt(M,new Kt(f))}),t.add(d),t}function b3(i,t,e){fd(i,.969);let n=new Map,s=-1,r=0,o=-2,a,l=!1;function c(d){if(d!==s){if(a&&i.remove(a),s=d,!n.has(d)){if(n.size>=3){let m=n.keys().next().value;n.get(m).traverse(f=>{f.isInstancedMesh&&f.dispose(),f.geometry?.dispose(),f.material&&!f.material.vertexColors&&f.material.dispose()}),n.delete(m)}n.set(d,v3(d))}a=n.get(d),i.add(a),e.yaw=0,e.pitch=0,e.dirty=!0,e.vel=0,l=!1,o=r}}return c(+Mo("planet").dataset.island),document.addEventListener("nebubuisle",d=>c(d.detail)),t.position.set(0,34,55),t.lookAt(0,2,0),{tap(){l=!l},update(d,m,f){r=d;let M=f?1:1-Math.pow(1-So((d-o)*1.67,0,1),3);a.rotation.y=e.yaw+ln(d*.328)*.286+.106+.89*(1-M),a.rotation.x=e.pitch,a.position.y=ln(d*1.78)*.26,a.scale.setScalar((.86+.14*M)*(l?1.21:1));let b=l?1.085:1;Math.abs(t.zoom-b)>1e-4&&(t.zoom+=(b-t.zoom)*(f?1:1-Math.exp(-m*7)),t.updateProjectionMatrix())}}}var dd=new IntersectionObserver(([i])=>{if(i.isIntersecting){dd.disconnect();try{ud(Mo("planet"),b3,26.8)}catch(t){console.warn("Island preview unavailable",t)}}},{rootMargin:"100px"});Mo("planet")&&dd.observe(Mo("planet"));})();
