var Uh=[[6,3,"T2\u3000\u51FA\u53D1\u5927\u5385",[-56.5,146.5,.86,.155,1.76],[-46.1,140.7,.435,.243,2.19]],[5,3,"H \u5C9B\u3000\u56FD\u5185\u503C\u673A",[-48.3,124.5,.411,.115,1.76],[-48.6,105.9,.956,.109,1.72]],[5,3,"\u5929\u7A7A\u821E\u53F0",[-7,55,.365,.314,1.81],[4.2,44.8,-.15,.827,2.52]],[4,3,"45 \u53F7\u95E8\u3000\u96E8\u591C",[-21.7,152.3,2.457,.084,1.75],[-15.9,160.1,2.93,.103,1.68]],[4,4,"\u56DB\u5C42\u3000\u9910\u996E\u5E73\u53F0",[78.2,-15.54,.57,.134,1.68],[83.18,-18.01,.22,.242,1.7]],[5,1,"\u5230\u8FBE\u3000\u884C\u674E\u63D0\u53D6",[-132.2,52.2,.723,.086,1.93],[-124.6,47.64,-.13,.037,1.68]],[6,2,"\u897F\u4E94\u6307\u5ECA\u3000B253",[-512.68,163.54,2.79,.035,1.76],[-510.87,175.1,3.153,.122,1.71]]],Fh=Uh.reduce((s,e)=>s+e[0],0);function Oh(s){for(let[e,t,n,i,r]of Uh){if(s<e){let a=s/e,o=.35*a+.65*a*a*(3-2*a);return[t,n,Math.min(1,s/.37,(e-s)/.37),...i.map((l,c)=>l+(r[c]-l)*o)]}s-=e}}var vu=0,el=1,Mu=2;var tl=1,bu=2,Bn=3,An=0,Ot=1,Bt=2,ci=0,ki=1,nl=2,il=3,sl=4,Su=5,bi=100,Tu=101,wu=102,Eu=103,Au=104,Ru=200,Cu=201,Iu=202,Pu=203,Da=204,Na=205,Lu=206,Du=207,Nu=208,Uu=209,Fu=210,Ou=211,Bu=212,ku=213,zu=214,ja=0,Qa=1,eo=2,zi=3,to=4,no=5,io=6,so=7,rl=0,Vu=1,Hu=2,li=0,Gu=1,Wu=2,Xu=3,qu=4,Yu=5,Ku=6,Zu=7,Gc="attached",Ju="detached",al=300,Qi=301,es=302,ro=303,ao=304,qr=306,Si=1e3,Ln=1001,Is=1002,Nt=1003,oo=1004;var ts=1005;var qt=1006,Gs=1007;var Cn=1008;var In=1009,ol=1010,cl=1011,Ws=1012,co=1013,Ei=1014,xn=1015,Ai=1016,lo=1017,ho=1018,Xs=1020,ll=35902,hl=35899,ul=1021,fl=1022,an=1023,Ps=1026,qs=1027,uo=1028,fo=1029,dl=1030,po=1031;var mo=1033,Yr=33776,Kr=33777,Zr=33778,Jr=33779,go=35840,xo=35841,yo=35842,_o=35843,vo=36196,Mo=37492,bo=37496,So=37808,To=37809,wo=37810,Eo=37811,Ao=37812,Ro=37813,Co=37814,Io=37815,Po=37816,Lo=37817,Do=37818,No=37819,Uo=37820,Fo=37821,Oo=36492,Bo=36494,ko=36495,zo=36283,Vo=36284,Ho=36285,Go=36286;var Vi=2300,Hi=2301,La=2302,Wc=2400,Xc=2401,qc=2402,$u=2500;var pl=0,$r=1,Ys=2,ju=3200,Qu=3201;var ml=0,ef=1,hi="",wt="srgb",Ut="srgb-linear",vr="linear",tt="srgb";var Bi=7680;var Yc=519,tf=512,nf=513,sf=514,gl=515,rf=516,af=517,of=518,cf=519,Ua=35044,xl=35048;var yl="300 es",wn=2e3,Mr=2001;var ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bh=1234567,yr=Math.PI/180,Gi=180/Math.PI;function En(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[s&255]+Vt[s>>8&255]+Vt[s>>16&255]+Vt[s>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function We(s,e,t){return Math.max(e,Math.min(t,s))}function _l(s,e){return(s%e+e)%e}function Ud(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Fd(s,e,t){return s!==e?(t-s)/(e-s):0}function _r(s,e,t){return(1-t)*s+t*e}function Od(s,e,t,n){return _r(s,e,1-Math.exp(-t*n))}function Bd(s,e=1){return e-Math.abs(_l(s,e*2)-e)}function kd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function zd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Vd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Hd(s,e){return s+Math.random()*(e-s)}function Gd(s){return s*(.5-Math.random())}function Wd(s){s!==void 0&&(Bh=s);let e=Bh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xd(s){return s*yr}function qd(s){return s*Gi}function Yd(s){return(s&s-1)===0&&s!==0}function Kd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Zd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Jd(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Tn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function et(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var jr={DEG2RAD:yr,RAD2DEG:Gi,generateUUID:En,clamp:We,euclideanModulo:_l,mapLinear:Ud,inverseLerp:Fd,lerp:_r,damp:Od,pingpong:Bd,smoothstep:kd,smootherstep:zd,randInt:Vd,randFloat:Hd,randFloatSpread:Gd,seededRandom:Wd,degToRad:Xd,radToDeg:qd,isPowerOfTwo:Yd,ceilPowerOfTwo:Kd,floorPowerOfTwo:Zd,setQuaternionFromProperEuler:Jd,normalize:et,denormalize:Tn},He=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==p||h!==g){let m=1-o,d=l*f+c*p+h*g+u*x,T=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let E=Math.sqrt(S),A=Math.atan2(E,d*T);m=Math.sin(m*A)/E,o=Math.sin(o*A)/E}let M=o*T;if(l=l*m+f*M,c=c*m+p*M,h=h*m+g*M,u=u*m+x*M,m===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-o*p,e[t+2]=c*g+h*p+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),p=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gc.copy(this).projectOnVector(e),this.sub(gc)}reflect(e){return this.sub(gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gc=new N,kh=new mn,Fe=class s{constructor(e,t,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=i[0],m=i[3],d=i[6],T=i[1],S=i[4],M=i[7],E=i[2],A=i[5],I=i[8];return r[0]=a*x+o*T+l*E,r[3]=a*m+o*S+l*A,r[6]=a*d+o*M+l*I,r[1]=c*x+h*T+u*E,r[4]=c*m+h*S+u*A,r[7]=c*d+h*M+u*I,r[2]=f*x+p*T+g*E,r[5]=f*m+p*S+g*A,r[8]=f*d+p*M+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=t*u+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=f*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(xc.makeScale(e,t)),this}rotate(e){return this.premultiply(xc.makeRotation(-e)),this}translate(e,t){return this.premultiply(xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xc=new Fe;function vl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ls(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function lf(){let s=Ls("canvas");return s.style.display="block",s}var zh={};function Ds(s){s in zh||(zh[s]=!0,console.warn(s))}function hf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Vh=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $d(){let s={enabled:!0,workingColorSpace:Ut,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===tt&&(i.r=ti(i.r),i.g=ti(i.g),i.b=ti(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tt&&(i.r=Cs(i.r),i.g=Cs(i.g),i.b=Cs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hi?vr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ds("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ds("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ut]:{primaries:e,whitePoint:n,transfer:vr,toXYZ:Vh,fromXYZ:Hh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:n,transfer:tt,toXYZ:Vh,fromXYZ:Hh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),s}var Ye=$d();function ti(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ms,Fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ms===void 0&&(ms=Ls("canvas")),ms.width=e.width,ms.height=e.height;let i=ms.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ls("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ti(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ti(t[n]/255)*255):t[n]=ti(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jd=0,Ns=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(yc(i[a].image)):r.push(yc(i[a]))}else r=yc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function yc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Fa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qd=0,_c=new N,Et=class s extends ni{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Ln,i=Ln,r=qt,a=Cn,o=an,l=In,c=s.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=En(),this.name="",this.source=new Ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==al)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Si:e.x=e.x-Math.floor(e.x);break;case Ln:e.x=e.x<0?0:1;break;case Is:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Si:e.y=e.y-Math.floor(e.y);break;case Ln:e.y=e.y<0?0:1;break;case Is:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Et.DEFAULT_IMAGE=null;Et.DEFAULT_MAPPING=al;Et.DEFAULT_ANISOTROPY=1;var Ke=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(p+1)/2,E=(d+1)/2,A=(h+f)/4,I=(u+x)/4,P=(g+m)/4;return S>M&&S>E?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=A/n,r=I/n):M>E?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=A/i,r=P/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=I/r,i=P/r),this.set(n,i,r,t),this}let T=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-x)/T,this.z=(f-h)/T,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oa=class extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ke(0,0,e,t),this.scissorTest=!1,this.viewport=new Ke(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Et(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ns(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Oa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},br=class extends Et{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ba=class extends Et{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hr),la.subVectors(this.max,hr),gs.subVectors(e.a,hr),xs.subVectors(e.b,hr),ys.subVectors(e.c,hr),mi.subVectors(xs,gs),gi.subVectors(ys,xs),Ni.subVectors(gs,ys);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Ni.z,Ni.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Ni.z,0,-Ni.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Ni.y,Ni.x,0];return!vc(t,gs,xs,ys,la)||(t=[1,0,0,0,1,0,0,0,1],!vc(t,gs,xs,ys,la))?!1:(ha.crossVectors(mi,gi),t=[ha.x,ha.y,ha.z],vc(t,gs,xs,ys,la))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zn=[new N,new N,new N,new N,new N,new N,new N,new N],Mn=new N,ca=new rn,gs=new N,xs=new N,ys=new N,mi=new N,gi=new N,Ni=new N,hr=new N,la=new N,ha=new N,Ui=new N;function vc(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ui.fromArray(s,r);let o=i.x*Math.abs(Ui.x)+i.y*Math.abs(Ui.y)+i.z*Math.abs(Ui.z),l=e.dot(Ui),c=t.dot(Ui),h=n.dot(Ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var e0=new rn,ur=new N,Mc=new N,Zt=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):e0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);let t=ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ur,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(Mc)),this.expandByPoint(ur.copy(e.center).sub(Mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jn=new N,bc=new N,ua=new N,xi=new N,Sc=new N,fa=new N,Tc=new N,Wi=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){bc.copy(e).add(t).multiplyScalar(.5),ua.copy(t).sub(e).normalize(),xi.copy(this.origin).sub(bc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ua),o=xi.dot(this.direction),l=-xi.dot(ua),c=xi.lengthSq(),h=Math.abs(1-a*a),u,f,p,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(bc).addScaledVector(ua,f),p}intersectSphere(e,t){Jn.subVectors(e.center,this.origin);let n=Jn.dot(this.direction),i=Jn.dot(Jn)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,n,i,r){Sc.subVectors(t,e),fa.subVectors(n,e),Tc.crossVectors(Sc,fa);let a=this.direction.dot(Tc),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;xi.subVectors(this.origin,e);let l=o*this.direction.dot(fa.crossVectors(xi,fa));if(l<0)return null;let c=o*this.direction.dot(Sc.cross(xi));if(c<0||l+c>a)return null;let h=-o*xi.dot(Tc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class s{constructor(e,t,n,i,r,a,o,l,c,h,u,f,p,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,f,p,g,x,m)}set(e,t,n,i,r,a,o,l,c,h,u,f,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),a=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f-x*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(t0,e,n0)}lookAt(e,t,n){let i=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),yi.crossVectors(n,tn),yi.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),yi.crossVectors(n,tn)),yi.normalize(),da.crossVectors(tn,yi),i[0]=yi.x,i[4]=da.x,i[8]=tn.x,i[1]=yi.y,i[5]=da.y,i[9]=tn.y,i[2]=yi.z,i[6]=da.z,i[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],T=n[3],S=n[7],M=n[11],E=n[15],A=i[0],I=i[4],P=i[8],b=i[12],y=i[1],R=i[5],L=i[9],B=i[13],k=i[2],z=i[6],W=i[10],J=i[14],H=i[3],ne=i[7],re=i[11],_e=i[15];return r[0]=a*A+o*y+l*k+c*H,r[4]=a*I+o*R+l*z+c*ne,r[8]=a*P+o*L+l*W+c*re,r[12]=a*b+o*B+l*J+c*_e,r[1]=h*A+u*y+f*k+p*H,r[5]=h*I+u*R+f*z+p*ne,r[9]=h*P+u*L+f*W+p*re,r[13]=h*b+u*B+f*J+p*_e,r[2]=g*A+x*y+m*k+d*H,r[6]=g*I+x*R+m*z+d*ne,r[10]=g*P+x*L+m*W+d*re,r[14]=g*b+x*B+m*J+d*_e,r[3]=T*A+S*y+M*k+E*H,r[7]=T*I+S*R+M*z+E*ne,r[11]=T*P+S*L+M*W+E*re,r[15]=T*b+S*B+M*J+E*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*l*u-i*c*u-r*o*f+n*c*f+i*o*p-n*l*p)+x*(+t*l*p-t*c*f+r*a*f-i*a*p+i*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+d*(-i*o*h-t*l*u+t*o*f+i*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],T=u*m*c-x*f*c+x*l*p-o*m*p-u*l*d+o*f*d,S=g*f*c-h*m*c-g*l*p+a*m*p+h*l*d-a*f*d,M=h*x*c-g*u*c+g*o*p-a*x*p-h*o*d+a*u*d,E=g*u*l-h*x*l-g*o*f+a*x*f+h*o*m-a*u*m,A=t*T+n*S+i*M+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return e[0]=T*I,e[1]=(x*f*r-u*m*r-x*i*p+n*m*p+u*i*d-n*f*d)*I,e[2]=(o*m*r-x*l*r+x*i*c-n*m*c-o*i*d+n*l*d)*I,e[3]=(u*l*r-o*f*r-u*i*c+n*f*c+o*i*p-n*l*p)*I,e[4]=S*I,e[5]=(h*m*r-g*f*r+g*i*p-t*m*p-h*i*d+t*f*d)*I,e[6]=(g*l*r-a*m*r-g*i*c+t*m*c+a*i*d-t*l*d)*I,e[7]=(a*f*r-h*l*r+h*i*c-t*f*c-a*i*p+t*l*p)*I,e[8]=M*I,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*d-t*u*d)*I,e[10]=(a*x*r-g*o*r+g*n*c-t*x*c-a*n*d+t*o*d)*I,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*I,e[12]=E*I,e[13]=(h*x*i-g*u*i+g*n*f-t*x*f-h*n*m+t*u*m)*I,e[14]=(g*o*i-a*x*i-g*n*l+t*x*l+a*n*m-t*o*m)*I,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*f+t*o*f)*I,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,g=r*u,x=a*h,m=a*u,d=o*u,T=l*c,S=l*h,M=l*u,E=n.x,A=n.y,I=n.z;return i[0]=(1-(x+d))*E,i[1]=(p+M)*E,i[2]=(g-S)*E,i[3]=0,i[4]=(p-M)*A,i[5]=(1-(f+d))*A,i[6]=(m+T)*A,i[7]=0,i[8]=(g+S)*I,i[9]=(m-T)*I,i[10]=(1-(f+x))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=_s.set(i[0],i[1],i[2]).length(),a=_s.set(i[4],i[5],i[6]).length(),o=_s.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],bn.copy(this);let c=1/r,h=1/a,u=1/o;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,t.setFromRotationMatrix(bn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=wn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),p=(n+i)/(n-i),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===wn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Mr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=wn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),p=-(n+i)/(n-i),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===wn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Mr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_s=new N,bn=new De,t0=new N(0,0,0),n0=new N(1,1,1),yi=new N,da=new N,tn=new N,Gh=new De,Wh=new mn,Rn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},i0=0,Xh=new N,vs=new mn,$n=new De,pa=new N,fr=new N,s0=new N,r0=new mn,qh=new N(1,0,0),Yh=new N(0,1,0),Kh=new N(0,0,1),Zh={type:"added"},a0={type:"removed"},Ms={type:"childadded",child:null},wc={type:"childremoved",child:null},at=class s extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new N,t=new Rn,n=new mn,i=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new Fe}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(qh,e)}rotateY(e){return this.rotateOnAxis(Yh,e)}rotateZ(e){return this.rotateOnAxis(Kh,e)}translateOnAxis(e,t){return Xh.copy(e).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qh,e)}translateY(e){return this.translateOnAxis(Yh,e)}translateZ(e){return this.translateOnAxis(Kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pa.copy(e):pa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(fr,pa,this.up):$n.lookAt(pa,fr,this.up),this.quaternion.setFromRotationMatrix($n),i&&($n.extractRotation(i.matrixWorld),vs.setFromRotationMatrix($n),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zh),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(a0),wc.child=e,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zh),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,s0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,r0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};at.DEFAULT_UP=new N(0,1,0);at.DEFAULT_MATRIX_AUTO_UPDATE=!0;at.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new N,jn=new N,Ec=new N,Qn=new N,bs=new N,Ss=new N,Jh=new N,Ac=new N,Rc=new N,Cc=new N,Ic=new Ke,Pc=new Ke,Lc=new Ke,Mi=class s{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Sn.subVectors(e,t),i.cross(Sn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Sn.subVectors(i,t),jn.subVectors(n,t),Ec.subVectors(e,t);let a=Sn.dot(Sn),o=Sn.dot(jn),l=Sn.dot(Ec),c=jn.dot(jn),h=jn.dot(Ec),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(a,Qn.y),l.addScaledVector(o,Qn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Ic.setScalar(0),Pc.setScalar(0),Lc.setScalar(0),Ic.fromBufferAttribute(e,t),Pc.fromBufferAttribute(e,n),Lc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Ic,r.x),a.addScaledVector(Pc,r.y),a.addScaledVector(Lc,r.z),a}static isFrontFacing(e,t,n,i){return Sn.subVectors(n,t),jn.subVectors(e,t),Sn.cross(jn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Sn.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;bs.subVectors(i,n),Ss.subVectors(r,n),Ac.subVectors(e,n);let l=bs.dot(Ac),c=Ss.dot(Ac);if(l<=0&&c<=0)return t.copy(n);Rc.subVectors(e,i);let h=bs.dot(Rc),u=Ss.dot(Rc);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(bs,a);Cc.subVectors(e,r);let p=bs.dot(Cc),g=Ss.dot(Cc);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ss,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Jh.subVectors(r,i),o=(u-h)/(u-h+(p-g)),t.copy(i).addScaledVector(Jh,o);let d=1/(m+x+f);return a=x*d,o=f*d,t.copy(n).addScaledVector(bs,a).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Dc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ye.workingColorSpace){if(e=_l(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Dc(a,r,e+1/3),this.g=Dc(a,r,e),this.b=Dc(a,r,e-1/3)}return Ye.colorSpaceToWorking(this,i),this}setStyle(e,t=wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=uf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return Ye.workingToColorSpace(Ht.copy(this),e),Math.round(We(Ht.r*255,0,255))*65536+Math.round(We(Ht.g*255,0,255))*256+Math.round(We(Ht.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(Ht.copy(this),t);let n=Ht.r,i=Ht.g,r=Ht.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=wt){Ye.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,i=Ht.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(ma);let n=_r(_i.h,ma.h,t),i=_r(_i.s,ma.s,t),r=_r(_i.l,ma.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new Te;Te.NAMES=uf;var o0=0,Jt=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=En(),this.name="",this.type="Material",this.blending=ki,this.side=An,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=Na,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(n.blending=this.blending),this.side!==An&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Da&&(n.blendSrc=this.blendSrc),this.blendDst!==Na&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yt=class extends Jt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Mt=new N,ga=new He,c0=0,bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ua,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array),i=et(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array),i=et(i,this.array),r=et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ua&&(e.usage=this.usage),e}};var Tr=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wr=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},l0=0,dn=new De,Nc=new at,Ts=new N,nn=new rn,dr=new rn,Lt=new N,St=class s extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vl(e)?wr:Tr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return Nc.lookAt(e),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(nn.min,dr.min),nn.expandByPoint(Lt),Lt.addVectors(nn.max,dr.max),nn.expandByPoint(Lt)):(nn.expandByPoint(dr.min),nn.expandByPoint(dr.max))}nn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Lt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Lt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Lt.fromBufferAttribute(o,c),l&&(Ts.fromBufferAttribute(e,c),Lt.add(Ts)),i=Math.max(i,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new N,l[P]=new N;let c=new N,h=new N,u=new N,f=new He,p=new He,g=new He,x=new N,m=new N;function d(P,b,y){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[P].add(x),o[b].add(x),o[y].add(x),l[P].add(m),l[b].add(m),l[y].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,b=T.length;P<b;++P){let y=T[P],R=y.start,L=y.count;for(let B=R,k=R+L;B<k;B+=3)d(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new N,M=new N,E=new N,A=new N;function I(P){E.fromBufferAttribute(i,P),A.copy(E);let b=o[P];S.copy(b),S.sub(E.multiplyScalar(E.dot(b))).normalize(),M.crossVectors(A,b);let R=M.dot(l[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,R)}for(let P=0,b=T.length;P<b;++P){let y=T[P],R=y.start,L=y.count;for(let B=R,k=R+L;B<k;B+=3)I(e.getX(B+0)),I(e.getX(B+1)),I(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new bt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$h=new De,Fi=new Wi,xa=new Zt,jh=new N,ya=new N,_a=new N,va=new N,Uc=new N,Ma=new N,Qh=new N,ba=new N,dt=class extends at{constructor(e=new St,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Uc.fromBufferAttribute(u,e),a?Ma.addScaledVector(Uc,h):Ma.addScaledVector(Uc.sub(t),h))}t.add(Ma)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),Fi.copy(e.ray).recast(e.near),!(xa.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(xa,jh)===null||Fi.origin.distanceToSquared(jh)>(e.far-e.near)**2))&&($h.copy(r).invert(),Fi.copy(e.ray).applyMatrix4($h),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=T,E=S;M<E;M+=3){let A=o.getX(M),I=o.getX(M+1),P=o.getX(M+2);i=Sa(this,d,e,n,c,h,u,A,I,P),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let T=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);i=Sa(this,a,e,n,c,h,u,T,S,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=T,E=S;M<E;M+=3){let A=M,I=M+1,P=M+2;i=Sa(this,d,e,n,c,h,u,A,I,P),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let T=m,S=m+1,M=m+2;i=Sa(this,a,e,n,c,h,u,T,S,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function h0(s,e,t,n,i,r,a,o){let l;if(e.side===Ot?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===An,o),l===null)return null;ba.copy(o),ba.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ba);return c<t.near||c>t.far?null:{distance:c,point:ba.clone(),object:s}}function Sa(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,ya),s.getVertexPosition(l,_a),s.getVertexPosition(c,va);let h=h0(s,e,t,n,ya,_a,va,Qh);if(h){let u=new N;Mi.getBarycoord(Qh,ya,_a,va,u),i&&(h.uv=Mi.getInterpolatedAttribute(i,o,l,c,u,new He)),r&&(h.uv1=Mi.getInterpolatedAttribute(r,o,l,c,u,new He)),a&&(h.normal=Mi.getInterpolatedAttribute(a,o,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new N,materialIndex:0};Mi.getNormal(ya,_a,va,f.normal),h.face=f,h.barycoord=u}return h}var Ti=class s extends St{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2));function g(x,m,d,T,S,M,E,A,I,P,b){let y=M/I,R=E/P,L=M/2,B=E/2,k=A/2,z=I+1,W=P+1,J=0,H=0,ne=new N;for(let re=0;re<W;re++){let _e=re*R-B;for(let pe=0;pe<z;pe++){let $e=pe*y-L;ne[x]=$e*T,ne[m]=_e*S,ne[d]=k,c.push(ne.x,ne.y,ne.z),ne[x]=0,ne[m]=0,ne[d]=A>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(pe/I),u.push(1-re/P),J+=1}}for(let re=0;re<P;re++)for(let _e=0;_e<I;_e++){let pe=f+_e+z*re,$e=f+_e+z*(re+1),Ve=f+(_e+1)+z*(re+1),ze=f+(_e+1)+z*re;l.push(pe,$e,ze),l.push($e,Ve,ze),H+=6}o.addGroup(p,H,b),p+=H,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ns(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Gt(s){let e={};for(let t=0;t<s.length;t++){let n=ns(s[t]);for(let i in n)e[i]=n[i]}return e}function u0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ml(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var Wo={clone:ns,merge:Gt},f0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends Jt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f0,this.fragmentShader=d0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=u0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Er=class extends at{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vi=new N,eu=new He,tu=new He,_t=class extends Er{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gi*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,eu,tu),t.subVectors(tu,eu)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ws=-90,Es=1,ka=class extends at{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _t(ws,Es,e,t);i.layers=this.layers,this.add(i);let r=new _t(ws,Es,e,t);r.layers=this.layers,this.add(r);let a=new _t(ws,Es,e,t);a.layers=this.layers,this.add(a);let o=new _t(ws,Es,e,t);o.layers=this.layers,this.add(o);let l=new _t(ws,Es,e,t);l.layers=this.layers,this.add(l);let c=new _t(ws,Es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ar=class extends Et{constructor(e=[],t=Qi,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},za=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ar(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ti(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ot,blending:ci});r.uniforms.tEquirect.value=t;let a=new dt(i,r),o=t.minFilter;return t.minFilter===Cn&&(t.minFilter=qt),new ka(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},sn=class extends at{constructor(){super(),this.isGroup=!0,this.type="Group"}},p0={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(p0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Rr=class extends at{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ua,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Xt=new N,Os=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Tn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Tn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Tn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Tn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array),i=et(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array),i=et(i,this.array),r=et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var nu=new N,iu=new Ke,su=new Ke,m0=new N,ru=new De,Ta=new N,Fc=new Zt,au=new De,Oc=new Wi,Cr=class extends dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gc,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ta),this.boundingBox.expandByPoint(Ta)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ta),this.boundingSphere.expandByPoint(Ta)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fc.copy(this.boundingSphere),Fc.applyMatrix4(i),e.ray.intersectsSphere(Fc)!==!1&&(au.copy(i).invert(),Oc.copy(e.ray).applyMatrix4(au),!(this.boundingBox!==null&&Oc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Oc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ke,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ju?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;iu.fromBufferAttribute(i.attributes.skinIndex,e),su.fromBufferAttribute(i.attributes.skinWeight,e),nu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=su.getComponent(r);if(a!==0){let o=iu.getComponent(r);ru.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(m0.copy(nu).applyMatrix4(ru),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Bs=class extends at{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ir=class extends Et{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Nt,h=Nt,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ou=new De,g0=new De,Pr=class s{constructor(e=[],t=[]){this.uuid=En(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:g0;ou.multiplyMatrices(o,t[r]),ou.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ir(t,e,e,an,xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Bs),this.bones.push(a),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},wi=class extends bt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},As=new De,cu=new De,wa=[],lu=new rn,x0=new De,pr=new dt,mr=new Zt,Xi=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,x0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),lu.copy(e.boundingBox).applyMatrix4(As),this.boundingBox.union(lu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),mr.copy(e.boundingSphere).applyMatrix4(As),this.boundingSphere.union(mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),e.ray.intersectsSphere(mr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,As),cu.multiplyMatrices(n,As),pr.matrixWorld=cu,pr.raycast(e,wa);for(let a=0,o=wa.length;a<o;a++){let l=wa[a];l.instanceId=r,l.object=this,t.push(l)}wa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ir(new Float32Array(i*this.count),i,this.count,uo,xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bc=new N,y0=new N,_0=new Fe,pn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Bc.subVectors(n,t).cross(y0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Bc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_0.getNormalMatrix(e),i=this.coplanarPoint(Bc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oi=new Zt,v0=new He(.5,.5),Ea=new N,ks=class{constructor(e=new pn,t=new pn,n=new pn,i=new pn,r=new pn,a=new pn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],x=r[9],m=r[10],d=r[11],T=r[12],S=r[13],M=r[14],E=r[15];if(i[0].setComponents(c-a,p-h,d-g,E-T).normalize(),i[1].setComponents(c+a,p+h,d+g,E+T).normalize(),i[2].setComponents(c+o,p+u,d+x,E+S).normalize(),i[3].setComponents(c-o,p-u,d-x,E-S).normalize(),n)i[4].setComponents(l,f,m,M).normalize(),i[5].setComponents(c-l,p-f,d-m,E-M).normalize();else if(i[4].setComponents(c-l,p-f,d-m,E-M).normalize(),t===wn)i[5].setComponents(c+l,p+f,d+m,E+M).normalize();else if(t===Mr)i[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){Oi.center.set(0,0,0);let t=v0.distanceTo(e.center);return Oi.radius=.7071067811865476+t,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ea.x=i.normal.x>0?e.max.x:e.min.x,Ea.y=i.normal.y>0?e.max.y:e.min.y,Ea.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zs=class extends Jt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Va=new N,Ha=new N,hu=new De,gr=new Wi,Aa=new Zt,kc=new N,uu=new N,qi=class extends at{constructor(e=new St,t=new zs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Va.fromBufferAttribute(t,i-1),Ha.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Va.distanceTo(Ha);e.setAttribute("lineDistance",new xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(i),Aa.radius+=r,e.ray.intersectsSphere(Aa)===!1)return;hu.copy(i).invert(),gr.copy(e.ray).applyMatrix4(hu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){let d=h.getX(x),T=h.getX(x+1),S=Ra(this,e,gr,l,d,T,x);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),d=Ra(this,e,gr,l,x,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){let d=Ra(this,e,gr,l,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=Ra(this,e,gr,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ra(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Va.fromBufferAttribute(o,i),Ha.fromBufferAttribute(o,r),t.distanceSqToSegment(Va,Ha,kc,uu)>n)return;kc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(kc);if(!(c<e.near||c>e.far))return{distance:c,point:uu.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var fu=new N,du=new N,Lr=class extends qi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)fu.fromBufferAttribute(t,i),du.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+fu.distanceTo(du);e.setAttribute("lineDistance",new xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Dr=class extends qi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Vs=class extends Jt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pu=new De,Kc=new Wi,Ca=new Zt,Ia=new N,Nr=class extends at{constructor(e=new St,t=new Vs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(i),Ca.radius+=r,e.ray.intersectsSphere(Ca)===!1)return;pu.copy(i).invert(),Kc.copy(e.ray).applyMatrix4(pu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,x=p;g<x;g++){let m=c.getX(g);Ia.fromBufferAttribute(u,m),mu(Ia,m,l,i,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,x=p;g<x;g++)Ia.fromBufferAttribute(u,g),mu(Ia,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mu(s,e,t,n,i,r,a){let o=Kc.distanceSqToPoint(s);if(o<t){let l=new N;Kc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Yi=class extends Et{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ur=class extends Et{constructor(e,t,n=Ei,i,r,a,o=Nt,l=Nt,c,h=Ps,u=1){if(h!==Ps&&h!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fr=class extends Et{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Or=class s extends St{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,x=[],m=n/2,d=0;T(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(p,2));function T(){let M=new N,E=new N,A=0,I=(t-e)/n;for(let P=0;P<=r;P++){let b=[],y=P/r,R=y*(t-e)+e;for(let L=0;L<=i;L++){let B=L/i,k=B*l+o,z=Math.sin(k),W=Math.cos(k);E.x=R*z,E.y=-y*n+m,E.z=R*W,u.push(E.x,E.y,E.z),M.set(z,I,W).normalize(),f.push(M.x,M.y,M.z),p.push(B,1-y),b.push(g++)}x.push(b)}for(let P=0;P<i;P++)for(let b=0;b<r;b++){let y=x[b][P],R=x[b+1][P],L=x[b+1][P+1],B=x[b][P+1];(e>0||b!==0)&&(h.push(y,R,B),A+=3),(t>0||b!==r-1)&&(h.push(R,L,B),A+=3)}c.addGroup(d,A,0),d+=A}function S(M){let E=g,A=new He,I=new N,P=0,b=M===!0?e:t,y=M===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let R=g;for(let L=0;L<=i;L++){let k=L/i*l+o,z=Math.cos(k),W=Math.sin(k);I.x=b*W,I.y=m*y,I.z=b*z,u.push(I.x,I.y,I.z),f.push(0,y,0),A.x=z*.5+.5,A.y=W*.5*y+.5,p.push(A.x,A.y),g++}for(let L=0;L<i;L++){let B=E+L,k=R+L;M===!0?h.push(k,k+1,B):h.push(k+1,k,B),P+=3}c.addGroup(d,P,M===!0?1:2),d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ki=class s extends St{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,f=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let T=d*f-a;for(let S=0;S<c;S++){let M=S*u-r;g.push(M,-T,0),x.push(0,0,1),m.push(S/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let T=0;T<o;T++){let S=T+c*d,M=T+c*(d+1),E=T+1+c*(d+1),A=T+1+c*d;p.push(S,M,A),p.push(M,E,A)}this.setIndex(p),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zi=class s extends St{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,f=new N,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let T=[],S=d/n,M=0;d===0&&a===0?M=.5/t:d===n&&l===Math.PI&&(M=-.5/t);for(let E=0;E<=t;E++){let A=E/t;u.x=-e*Math.cos(i+A*r)*Math.sin(a+S*o),u.y=e*Math.cos(a+S*o),u.z=e*Math.sin(i+A*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(A+M,1-S),T.push(c++)}h.push(T)}for(let d=0;d<n;d++)for(let T=0;T<t;T++){let S=h[d][T+1],M=h[d][T],E=h[d+1][T],A=h[d+1][T+1];(d!==0||a>0)&&p.push(S,M,A),(d!==n-1||l<Math.PI)&&p.push(M,E,A)}this.setIndex(p),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ii=class extends Jt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$t=class extends ii{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new He(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ga=class extends Jt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wa=class extends Jt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Pa(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function M0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function b0(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function gu(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function ff(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var si=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xa=class extends si{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wc,endingEnd:Wc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xc:r=e,o=2*t-n;break;case qc:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xc:a=e,l=2*n-t;break;case qc:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,T=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,S=(-1-p)*m+(1.5+p)*x+.5*g,M=p*m-p*x;for(let E=0;E!==o;++E)r[E]=d*a[h+E]+T*a[c+E]+S*a[l+E]+M*a[u+E];return r}},qa=class extends si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Ya=class extends si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},jt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pa(t,this.TimeBufferType),this.values=Pa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Pa(e.times,Array),values:Pa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vi:t=this.InterpolantFactoryMethodDiscrete;break;case Hi:t=this.InterpolantFactoryMethodLinear;break;case La:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vi;case this.InterpolantFactoryMethodLinear:return Hi;case this.InterpolantFactoryMethodSmooth:return La}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&M0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===La,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};jt.prototype.ValueTypeName="";jt.prototype.TimeBufferType=Float32Array;jt.prototype.ValueBufferType=Float32Array;jt.prototype.DefaultInterpolation=Hi;var ri=class extends jt{constructor(e,t,n){super(e,t,n)}};ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=Vi;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Br=class extends jt{constructor(e,t,n,i){super(e,t,n,i)}};Br.prototype.ValueTypeName="color";var Nn=class extends jt{constructor(e,t,n,i){super(e,t,n,i)}};Nn.prototype.ValueTypeName="number";var Ka=class extends si{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Un=class extends jt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}};Un.prototype.ValueTypeName="quaternion";Un.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends jt{constructor(e,t,n){super(e,t,n)}};ai.prototype.ValueTypeName="string";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Vi;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Fn=class extends jt{constructor(e,t,n,i){super(e,t,n,i)}};Fn.prototype.ValueTypeName="vector";var kr=class{constructor(e="",t=-1,n=[],i=$u){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=En(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(T0(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(jt.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=b0(l);l=gu(l,1,h),c=gu(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Nn(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,p,g,x){if(p.length!==0){let m=[],d=[];ff(p,m,d,g),m.length!==0&&x.push(new u(f,m,d))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)p[f[g].morphTargets[x]]=-1;for(let x in p){let m=[],d=[];for(let T=0;T!==f[g].morphTargets.length;++T){let S=f[g];m.push(S.time),d.push(S.morphTarget===x?1:0)}i.push(new Nn(".morphTargetInfluence["+x+"]",m,d))}l=p.length*a}else{let p=".bones["+t[u].name+"]";n(Fn,p+".position",f,"pos",i),n(Un,p+".quaternion",f,"rot",i),n(Fn,p+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function S0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Nn;case"vector":case"vector2":case"vector3":case"vector4":return Fn;case"color":return Br;case"quaternion":return Un;case"bool":case"boolean":return ri;case"string":return ai}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function T0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=S0(s.type);if(s.times===void 0){let t=[],n=[];ff(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Dn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Za=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},df=new Za,On=class{constructor(e){this.manager=e!==void 0?e:df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};On.DEFAULT_MATERIAL_NAME="__DEFAULT";var ei={},Zc=class extends Error{constructor(e,t){super(e),this.response=t}},Hs=class extends On{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Dn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ei[e]!==void 0){ei[e].push({onLoad:t,onProgress:n,onError:i});return}ei[e]=[],ei[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ei[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0,x=0,m=new ReadableStream({start(d){T();function T(){u.read().then(({done:S,value:M})=>{if(S)d.close();else{x+=M.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let A=0,I=h.length;A<I;A++){let P=h[A];P.onProgress&&P.onProgress(E)}d.enqueue(M),T()}},S=>{d.error(S)})}}});return new Response(m)}else throw new Zc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Dn.add(`file:${e}`,c);let h=ei[e];delete ei[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=ei[e];if(h===void 0)throw this.manager.itemError(e),c;delete ei[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rs=new WeakMap,Ja=class extends On{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Dn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Rs.get(a);u===void 0&&(u=[],Rs.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=Ls("img");function l(){h(),t&&t(this);let u=Rs.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}Rs.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),Dn.remove(`image:${e}`);let f=Rs.get(this)||[];for(let p=0;p<f.length;p++){let g=f[p];g.onError&&g.onError(u)}Rs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Dn.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var zr=class extends On{constructor(e){super(e)}load(e,t,n,i){let r=new Et,a=new Ja(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ji=class extends at{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vr=class extends Ji{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zc=new De,xu=new N,yu=new N,Hr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;xu.setFromMatrixPosition(e.matrixWorld),t.position.copy(xu),yu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yu),t.updateMatrixWorld(),zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Jc=class extends Hr{constructor(){super(new _t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Gi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Gr=class extends Ji{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.target=new at,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Jc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},_u=new De,xr=new N,Vc=new N,$c=class extends Hr{constructor(){super(new _t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new He(4,2),this._viewportCount=6,this._viewports=[new Ke(2,1,1,1),new Ke(0,1,1,1),new Ke(3,1,1,1),new Ke(1,1,1,1),new Ke(3,0,1,1),new Ke(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xr.setFromMatrixPosition(e.matrixWorld),n.position.copy(xr),Vc.copy(n.position),Vc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Vc),n.updateMatrixWorld(),i.makeTranslation(-xr.x,-xr.y,-xr.z),_u.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_u,n.coordinateSystem,n.reversedDepth)}},Wr=class extends Ji{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new $c}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},$i=class extends Er{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jc=class extends Hr{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ji=class extends Ji{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.target=new at,this.shadow=new jc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var oi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Hc=new WeakMap,Xr=class extends On{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Dn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(Hc.has(a)===!0)i&&i(Hc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Dn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Hc.set(l,c),Dn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Dn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var $a=class extends _t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var bl="\\[\\]\\.:\\/",w0=new RegExp("["+bl+"]","g"),Sl="[^"+bl+"]",E0="[^"+bl.replace("\\.","")+"]",A0=/((?:WC+[\/:])*)/.source.replace("WC",Sl),R0=/(WCOD+)?/.source.replace("WCOD",E0),C0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sl),I0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sl),P0=new RegExp("^"+A0+R0+C0+I0+"$"),L0=["material","materials","bones","map"],Qc=class{constructor(e,t,n){let i=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(w0,"")}static parseTrackName(e){let t=P0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);L0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=Qc;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F3=new Float32Array(1);function Tl(s,e,t,n){let i=D0(n);switch(t){case ul:return s*e;case uo:return s*e/i.components*i.byteLength;case fo:return s*e/i.components*i.byteLength;case dl:return s*e*2/i.components*i.byteLength;case po:return s*e*2/i.components*i.byteLength;case fl:return s*e*3/i.components*i.byteLength;case an:return s*e*4/i.components*i.byteLength;case mo:return s*e*4/i.components*i.byteLength;case Yr:case Kr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Zr:case Jr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xo:case _o:return Math.max(s,16)*Math.max(e,8)/4;case go:case yo:return Math.max(s,8)*Math.max(e,8)/2;case vo:case Mo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case bo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case So:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case To:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case wo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Co:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Io:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Po:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Do:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case No:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Oo:case Bo:case ko:return Math.ceil(s/4)*Math.ceil(e/4)*16;case zo:case Vo:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ho:case Go:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D0(s){switch(s){case In:case ol:return{byteLength:1,components:1};case Ws:case cl:case Ai:return{byteLength:2,components:1};case lo:case ho:return{byteLength:2,components:4};case Ei:case co:case xn:return{byteLength:4,components:1};case ll:case hl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Of(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function U0(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var F0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O0=`#ifdef USE_ALPHAHASH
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
#endif`,B0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H0=`#ifdef USE_AOMAP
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
#endif`,G0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W0=`#ifdef USE_BATCHING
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
#endif`,X0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z0=`#ifdef USE_IRIDESCENCE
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
#endif`,J0=`#ifdef USE_BUMPMAP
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rp=`#define PI 3.141592653589793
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
} // validated`,ap=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,op=`vec3 transformedNormal = objectNormal;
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
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sp=`#ifdef USE_GRADIENTMAP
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
}`,Tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ap=`uniform bool receiveShadow;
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
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dp=`PhysicalMaterial material;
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
#endif`,Np=`struct PhysicalMaterial {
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
}`,Up=`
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xp=`#if defined( USE_POINTS_UV )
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
#endif`,qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zp=`#if defined( USE_MORPHCOLORS )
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
#endif`,$p=`#ifdef USE_MORPHTARGETS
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
#endif`,jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,s1=`#ifdef USE_NORMALMAP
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
#endif`,r1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v1=`float getShadowMask() {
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
}`,M1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b1=`#ifdef USE_SKINNING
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
#endif`,S1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T1=`#ifdef USE_SKINNING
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
#endif`,w1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,I1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F1=`uniform sampler2D t2D;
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`#include <common>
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
}`,H1=`#if DEPTH_PACKING == 3200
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
}`,G1=`#define DISTANCE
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
}`,W1=`#define DISTANCE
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`uniform float scale;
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
}`,K1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,J1=`uniform vec3 diffuse;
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
}`,$1=`#define LAMBERT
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
}`,j1=`#define LAMBERT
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
}`,Q1=`#define MATCAP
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
}`,em=`#define MATCAP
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
}`,tm=`#define NORMAL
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
}`,nm=`#define NORMAL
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
}`,im=`#define PHONG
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
}`,sm=`#define PHONG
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
}`,rm=`#define STANDARD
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
}`,am=`#define STANDARD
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
}`,om=`#define TOON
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
}`,cm=`#define TOON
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
}`,lm=`uniform float size;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,fm=`uniform vec3 color;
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
}`,dm=`uniform float rotation;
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
}`,pm=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:F0,alphahash_pars_fragment:O0,alphamap_fragment:B0,alphamap_pars_fragment:k0,alphatest_fragment:z0,alphatest_pars_fragment:V0,aomap_fragment:H0,aomap_pars_fragment:G0,batching_pars_vertex:W0,batching_vertex:X0,begin_vertex:q0,beginnormal_vertex:Y0,bsdfs:K0,iridescence_fragment:Z0,bumpmap_pars_fragment:J0,clipping_planes_fragment:$0,clipping_planes_pars_fragment:j0,clipping_planes_pars_vertex:Q0,clipping_planes_vertex:ep,color_fragment:tp,color_pars_fragment:np,color_pars_vertex:ip,color_vertex:sp,common:rp,cube_uv_reflection_fragment:ap,defaultnormal_vertex:op,displacementmap_pars_vertex:cp,displacementmap_vertex:lp,emissivemap_fragment:hp,emissivemap_pars_fragment:up,colorspace_fragment:fp,colorspace_pars_fragment:dp,envmap_fragment:pp,envmap_common_pars_fragment:mp,envmap_pars_fragment:gp,envmap_pars_vertex:xp,envmap_physical_pars_fragment:Rp,envmap_vertex:yp,fog_vertex:_p,fog_pars_vertex:vp,fog_fragment:Mp,fog_pars_fragment:bp,gradientmap_pars_fragment:Sp,lightmap_pars_fragment:Tp,lights_lambert_fragment:wp,lights_lambert_pars_fragment:Ep,lights_pars_begin:Ap,lights_toon_fragment:Cp,lights_toon_pars_fragment:Ip,lights_phong_fragment:Pp,lights_phong_pars_fragment:Lp,lights_physical_fragment:Dp,lights_physical_pars_fragment:Np,lights_fragment_begin:Up,lights_fragment_maps:Fp,lights_fragment_end:Op,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:kp,logdepthbuf_pars_vertex:zp,logdepthbuf_vertex:Vp,map_fragment:Hp,map_pars_fragment:Gp,map_particle_fragment:Wp,map_particle_pars_fragment:Xp,metalnessmap_fragment:qp,metalnessmap_pars_fragment:Yp,morphinstance_vertex:Kp,morphcolor_vertex:Zp,morphnormal_vertex:Jp,morphtarget_pars_vertex:$p,morphtarget_vertex:jp,normal_fragment_begin:Qp,normal_fragment_maps:e1,normal_pars_fragment:t1,normal_pars_vertex:n1,normal_vertex:i1,normalmap_pars_fragment:s1,clearcoat_normal_fragment_begin:r1,clearcoat_normal_fragment_maps:a1,clearcoat_pars_fragment:o1,iridescence_pars_fragment:c1,opaque_fragment:l1,packing:h1,premultiplied_alpha_fragment:u1,project_vertex:f1,dithering_fragment:d1,dithering_pars_fragment:p1,roughnessmap_fragment:m1,roughnessmap_pars_fragment:g1,shadowmap_pars_fragment:x1,shadowmap_pars_vertex:y1,shadowmap_vertex:_1,shadowmask_pars_fragment:v1,skinbase_vertex:M1,skinning_pars_vertex:b1,skinning_vertex:S1,skinnormal_vertex:T1,specularmap_fragment:w1,specularmap_pars_fragment:E1,tonemapping_fragment:A1,tonemapping_pars_fragment:R1,transmission_fragment:C1,transmission_pars_fragment:I1,uv_pars_fragment:P1,uv_pars_vertex:L1,uv_vertex:D1,worldpos_vertex:N1,background_vert:U1,background_frag:F1,backgroundCube_vert:O1,backgroundCube_frag:B1,cube_vert:k1,cube_frag:z1,depth_vert:V1,depth_frag:H1,distanceRGBA_vert:G1,distanceRGBA_frag:W1,equirect_vert:X1,equirect_frag:q1,linedashed_vert:Y1,linedashed_frag:K1,meshbasic_vert:Z1,meshbasic_frag:J1,meshlambert_vert:$1,meshlambert_frag:j1,meshmatcap_vert:Q1,meshmatcap_frag:em,meshnormal_vert:tm,meshnormal_frag:nm,meshphong_vert:im,meshphong_frag:sm,meshphysical_vert:rm,meshphysical_frag:am,meshtoon_vert:om,meshtoon_frag:cm,points_vert:lm,points_frag:hm,shadow_vert:um,shadow_frag:fm,sprite_vert:dm,sprite_frag:pm},ae={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},kn={basic:{uniforms:Gt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Gt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Te(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Gt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Gt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Gt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Te(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Gt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Gt([ae.points,ae.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Gt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Gt([ae.common,ae.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Gt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Gt([ae.sprite,ae.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:Gt([ae.common,ae.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:Gt([ae.lights,ae.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};kn.physical={uniforms:Gt([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var Xo={r:0,b:0,g:0},is=new Rn,mm=new De;function gm(s,e,t,n,i,r,a){let o=new Te(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function x(S){let M=!1,E=g(S);E===null?d(o,l):E&&E.isColor&&(d(E,1),M=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,M){let E=g(M);E&&(E.isCubeTexture||E.mapping===qr)?(h===void 0&&(h=new dt(new Ti(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:ns(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),is.copy(M.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mm.makeRotationFromEuler(is)),h.material.toneMapped=Ye.getTransfer(E.colorSpace)!==tt,(u!==E||f!==E.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,p=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new dt(new Ki(2,2),new Ft({name:"BackgroundMaterial",uniforms:ns(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(E.colorSpace)!==tt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=E,f=E.version,p=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,M){S.getRGB(Xo,Ml(s)),n.buffers.color.setClear(Xo.r,Xo.g,Xo.b,M,a)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),l=M,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(o,l)},render:x,addToRenderList:m,dispose:T}}function xm(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(y,R,L,B,k){let z=!1,W=u(B,L,R);r!==W&&(r=W,c(r.object)),z=p(y,B,L,k),z&&g(y,B,L,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(y,R,L,B),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,R,L){let B=L.wireframe===!0,k=n[y.id];k===void 0&&(k={},n[y.id]=k);let z=k[R.id];z===void 0&&(z={},k[R.id]=z);let W=z[B];return W===void 0&&(W=f(l()),z[B]=W),W}function f(y){let R=[],L=[],B=[];for(let k=0;k<t;k++)R[k]=0,L[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:B,object:y,attributes:{},index:null}}function p(y,R,L,B){let k=r.attributes,z=R.attributes,W=0,J=L.getAttributes();for(let H in J)if(J[H].location>=0){let re=k[H],_e=z[H];if(_e===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(_e=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(_e=y.instanceColor)),re===void 0||re.attribute!==_e||_e&&re.data!==_e.data)return!0;W++}return r.attributesNum!==W||r.index!==B}function g(y,R,L,B){let k={},z=R.attributes,W=0,J=L.getAttributes();for(let H in J)if(J[H].location>=0){let re=z[H];re===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(re=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(re=y.instanceColor));let _e={};_e.attribute=re,re&&re.data&&(_e.data=re.data),k[H]=_e,W++}r.attributes=k,r.attributesNum=W,r.index=B}function x(){let y=r.newAttributes;for(let R=0,L=y.length;R<L;R++)y[R]=0}function m(y){d(y,0)}function d(y,R){let L=r.newAttributes,B=r.enabledAttributes,k=r.attributeDivisors;L[y]=1,B[y]===0&&(s.enableVertexAttribArray(y),B[y]=1),k[y]!==R&&(s.vertexAttribDivisor(y,R),k[y]=R)}function T(){let y=r.newAttributes,R=r.enabledAttributes;for(let L=0,B=R.length;L<B;L++)R[L]!==y[L]&&(s.disableVertexAttribArray(L),R[L]=0)}function S(y,R,L,B,k,z,W){W===!0?s.vertexAttribIPointer(y,R,L,k,z):s.vertexAttribPointer(y,R,L,B,k,z)}function M(y,R,L,B){x();let k=B.attributes,z=L.getAttributes(),W=R.defaultAttributeValues;for(let J in z){let H=z[J];if(H.location>=0){let ne=k[J];if(ne===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(ne=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(ne=y.instanceColor)),ne!==void 0){let re=ne.normalized,_e=ne.itemSize,pe=e.get(ne);if(pe===void 0)continue;let $e=pe.buffer,Ve=pe.type,ze=pe.bytesPerElement,Y=Ve===s.INT||Ve===s.UNSIGNED_INT||ne.gpuType===co;if(ne.isInterleavedBufferAttribute){let Z=ne.data,ue=Z.stride,Ce=ne.offset;if(Z.isInstancedInterleavedBuffer){for(let me=0;me<H.locationSize;me++)d(H.location+me,Z.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let me=0;me<H.locationSize;me++)m(H.location+me);s.bindBuffer(s.ARRAY_BUFFER,$e);for(let me=0;me<H.locationSize;me++)S(H.location+me,_e/H.locationSize,Ve,re,ue*ze,(Ce+_e/H.locationSize*me)*ze,Y)}else{if(ne.isInstancedBufferAttribute){for(let Z=0;Z<H.locationSize;Z++)d(H.location+Z,ne.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Z=0;Z<H.locationSize;Z++)m(H.location+Z);s.bindBuffer(s.ARRAY_BUFFER,$e);for(let Z=0;Z<H.locationSize;Z++)S(H.location+Z,_e/H.locationSize,Ve,re,_e*ze,_e/H.locationSize*Z*ze,Y)}}else if(W!==void 0){let re=W[J];if(re!==void 0)switch(re.length){case 2:s.vertexAttrib2fv(H.location,re);break;case 3:s.vertexAttrib3fv(H.location,re);break;case 4:s.vertexAttrib4fv(H.location,re);break;default:s.vertexAttrib1fv(H.location,re)}}}}T()}function E(){P();for(let y in n){let R=n[y];for(let L in R){let B=R[L];for(let k in B)h(B[k].object),delete B[k];delete R[L]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;let R=n[y.id];for(let L in R){let B=R[L];for(let k in B)h(B[k].object),delete B[k];delete R[L]}delete n[y.id]}function I(y){for(let R in n){let L=n[R];if(L[y.id]===void 0)continue;let B=L[y.id];for(let k in B)h(B[k].object),delete B[k];delete L[y.id]}}function P(){b(),a=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function ym(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function _m(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(I){return!(I!==an&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let P=I===Ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==In&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==xn&&!P)}function l(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),T=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:E,maxSamples:A}}function vm(s){let e=this,t=null,n=0,i=!1,r=!1,a=new pn,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||i;return i=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let T=r?0:n,S=T*4,M=d.clippingState||null;l.value=M,M=h(g,f,S,p);for(let E=0;E!==S;++E)M[E]=t[E];d.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,T=f.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,M=p;S!==x;++S,M+=4)a.copy(u[S]).applyMatrix4(T,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Mm(s){let e=new WeakMap;function t(a,o){return o===ro?a.mapping=Qi:o===ao&&(a.mapping=es),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ro||o===ao)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new za(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Zs=4,pf=[.125,.215,.35,.446,.526,.582],as=20,wl=new $i,mf=new Te,El=null,Al=0,Rl=0,Cl=!1,rs=(1+Math.sqrt(5))/2,Ks=1/rs,gf=[new N(-rs,Ks,0),new N(rs,Ks,0),new N(-Ks,0,rs),new N(Ks,0,rs),new N(0,rs,-Ks),new N(0,rs,Ks),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],bm=new N,Ko=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=bm}=r;El=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(El,Al,Rl),this._renderer.xr.enabled=Cl,e.scissorTest=!1,qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qi||e.mapping===es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),El=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:Ai,format:an,colorSpace:Ut,depthBuffer:!1},i=xf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sm(r)),this._blurMaterial=Tm(r,e,t)}return i}_compileMaterial(e){let t=new dt(this._lodPlanes[0],e);this._renderer.compile(t,wl)}_sceneToCubeUV(e,t,n,i,r){let l=new _t(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(mf),u.toneMapping=li,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Yt({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1}),m=new dt(new Ti,x),d=!1,T=e.background;T?T.isColor&&(x.color.copy(T),e.background=null,d=!0):(x.color.copy(mf),d=!0);for(let S=0;S<6;S++){let M=S%3;M===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):M===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let E=this._cubeSize;qo(i,M*E,S>2?E:0,E,E),u.setRenderTarget(i),d&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Qi||e.mapping===es;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yf());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new dt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;qo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,wl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=gf[(i-r-1)%gf.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new dt(this._lodPlanes[i],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*as-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):as;m>as&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${as}`);let d=[],T=0;for(let I=0;I<as;++I){let P=I/x,b=Math.exp(-P*P/2);d.push(b),I===0?T+=b:I<m&&(T+=2*b)}for(let I=0;I<d.length;I++)d[I]=d[I]/T;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;let M=this._sizeLods[i],E=3*M*(i>S-Zs?i-S+Zs:0),A=4*(this._cubeSize-M);qo(t,E,A,3*M,2*M),l.setRenderTarget(t),l.render(u,wl)}};function Sm(s){let e=[],t=[],n=[],i=s,r=s-Zs+1+pf.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let l=1/o;a>s-Zs?l=pf[a-s+Zs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,T=new Float32Array(x*g*p),S=new Float32Array(m*g*p),M=new Float32Array(d*g*p);for(let A=0;A<p;A++){let I=A%3*2/3-1,P=A>2?0:-1,b=[I,P,0,I+2/3,P,0,I+2/3,P+1,0,I,P,0,I+2/3,P+1,0,I,P+1,0];T.set(b,x*g*A),S.set(f,m*g*A);let y=[A,A,A,A,A,A];M.set(y,d*g*A)}let E=new St;E.setAttribute("position",new bt(T,x)),E.setAttribute("uv",new bt(S,m)),E.setAttribute("faceIndex",new bt(M,d)),e.push(E),i>Zs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xf(s,e,t){let n=new gn(s,e,t);return n.texture.mapping=qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qo(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Tm(s,e,t){let n=new Float32Array(as),i=new N(0,1,0);return new Ft({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:kl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function yf(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function _f(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function kl(){return`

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
	`}function wm(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ro||l===ao,h=l===Qi||l===es;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Ko(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&i(p)?(t===null&&(t=new Ko(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Em(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ds("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Am(s,e,t,n){let i={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete i[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)e.update(f[p],s.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let T=p.array;x=p.version;for(let S=0,M=T.length;S<M;S+=3){let E=T[S+0],A=T[S+1],I=T[S+2];f.push(E,A,A,I,I,E)}}else if(g!==void 0){let T=g.array;x=g.version;for(let S=0,M=T.length/3-1;S<M;S+=3){let E=S+0,A=S+1,I=S+2;f.push(E,A,A,I,I,E)}}else return;let m=new(vl(f)?wr:Tr)(f,1);m.version=x;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Rm(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){s.drawElements(n,p,r,f*a),t.update(p,n,1)}function c(f,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,f*a,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function u(f,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,g);let d=0;for(let T=0;T<g;T++)d+=p[T]*x[T];t.update(d,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Cm(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Im(s,e,t){let n=new WeakMap,i=new Ke;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let b=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let A=new Float32Array(M*E*4*u),I=new br(A,M,E,u);I.type=xn,I.needsUpdate=!0;let P=S*4;for(let y=0;y<u;y++){let R=m[y],L=d[y],B=T[y],k=M*E*4*y;for(let z=0;z<R.count;z++){let W=z*P;p===!0&&(i.fromBufferAttribute(R,z),A[k+W+0]=i.x,A[k+W+1]=i.y,A[k+W+2]=i.z,A[k+W+3]=0),g===!0&&(i.fromBufferAttribute(L,z),A[k+W+4]=i.x,A[k+W+5]=i.y,A[k+W+6]=i.z,A[k+W+7]=0),x===!0&&(i.fromBufferAttribute(B,z),A[k+W+8]=i.x,A[k+W+9]=i.y,A[k+W+10]=i.z,A[k+W+11]=B.itemSize===4?i.w:1)}}f={count:u,texture:I,size:new He(M,E)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Pm(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Bf=new Et,vf=new Ur(1,1),kf=new br,zf=new Ba,Vf=new Ar,Mf=[],bf=[],Sf=new Float32Array(16),Tf=new Float32Array(9),wf=new Float32Array(4);function $s(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Mf[i];if(r===void 0&&(r=new Float32Array(i),Mf[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function At(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Rt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Jo(s,e){let t=bf[e];t===void 0&&(t=new Int32Array(e),bf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Lm(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Dm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;s.uniform2fv(this.addr,e),Rt(t,e)}}function Nm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;s.uniform3fv(this.addr,e),Rt(t,e)}}function Um(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;s.uniform4fv(this.addr,e),Rt(t,e)}}function Fm(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,n))return;wf.set(n),s.uniformMatrix2fv(this.addr,!1,wf),Rt(t,n)}}function Om(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,n))return;Tf.set(n),s.uniformMatrix3fv(this.addr,!1,Tf),Rt(t,n)}}function Bm(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,n))return;Sf.set(n),s.uniformMatrix4fv(this.addr,!1,Sf),Rt(t,n)}}function km(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function zm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;s.uniform2iv(this.addr,e),Rt(t,e)}}function Vm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;s.uniform3iv(this.addr,e),Rt(t,e)}}function Hm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;s.uniform4iv(this.addr,e),Rt(t,e)}}function Gm(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Wm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;s.uniform2uiv(this.addr,e),Rt(t,e)}}function Xm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;s.uniform3uiv(this.addr,e),Rt(t,e)}}function qm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;s.uniform4uiv(this.addr,e),Rt(t,e)}}function Ym(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(vf.compareFunction=gl,r=vf):r=Bf,t.setTexture2D(e||r,i)}function Km(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||zf,i)}function Zm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Vf,i)}function Jm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||kf,i)}function $m(s){switch(s){case 5126:return Lm;case 35664:return Dm;case 35665:return Nm;case 35666:return Um;case 35674:return Fm;case 35675:return Om;case 35676:return Bm;case 5124:case 35670:return km;case 35667:case 35671:return zm;case 35668:case 35672:return Vm;case 35669:case 35673:return Hm;case 5125:return Gm;case 36294:return Wm;case 36295:return Xm;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return Zm;case 36289:case 36303:case 36311:case 36292:return Jm}}function jm(s,e){s.uniform1fv(this.addr,e)}function Qm(s,e){let t=$s(e,this.size,2);s.uniform2fv(this.addr,t)}function e2(s,e){let t=$s(e,this.size,3);s.uniform3fv(this.addr,t)}function t2(s,e){let t=$s(e,this.size,4);s.uniform4fv(this.addr,t)}function n2(s,e){let t=$s(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function i2(s,e){let t=$s(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function s2(s,e){let t=$s(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function r2(s,e){s.uniform1iv(this.addr,e)}function a2(s,e){s.uniform2iv(this.addr,e)}function o2(s,e){s.uniform3iv(this.addr,e)}function c2(s,e){s.uniform4iv(this.addr,e)}function l2(s,e){s.uniform1uiv(this.addr,e)}function h2(s,e){s.uniform2uiv(this.addr,e)}function u2(s,e){s.uniform3uiv(this.addr,e)}function f2(s,e){s.uniform4uiv(this.addr,e)}function d2(s,e,t){let n=this.cache,i=e.length,r=Jo(t,i);At(n,r)||(s.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Bf,r[a])}function p2(s,e,t){let n=this.cache,i=e.length,r=Jo(t,i);At(n,r)||(s.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||zf,r[a])}function m2(s,e,t){let n=this.cache,i=e.length,r=Jo(t,i);At(n,r)||(s.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Vf,r[a])}function g2(s,e,t){let n=this.cache,i=e.length,r=Jo(t,i);At(n,r)||(s.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||kf,r[a])}function x2(s){switch(s){case 5126:return jm;case 35664:return Qm;case 35665:return e2;case 35666:return t2;case 35674:return n2;case 35675:return i2;case 35676:return s2;case 5124:case 35670:return r2;case 35667:case 35671:return a2;case 35668:case 35672:return o2;case 35669:case 35673:return c2;case 5125:return l2;case 36294:return h2;case 36295:return u2;case 36296:return f2;case 35678:case 36198:case 36298:case 36306:case 35682:return d2;case 35679:case 36299:case 36307:return p2;case 35680:case 36300:case 36308:case 36293:return m2;case 36289:case 36303:case 36311:case 36292:return g2}}var Pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$m(t.type)}},Ll=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=x2(t.type)}},Dl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Il=/(\w+)(\])?(\[|\.)?/g;function Ef(s,e){s.seq.push(e),s.map[e.id]=e}function y2(s,e,t){let n=s.name,i=n.length;for(Il.lastIndex=0;;){let r=Il.exec(n),a=Il.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Ef(t,c===void 0?new Pl(o,s,e):new Ll(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Dl(o),Ef(t,u)),t=u}}}var Js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);y2(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Af(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var _2=37297,v2=0;function M2(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Rf=new Fe;function b2(s){Ye._getMatrix(Rf,Ye.workingColorSpace,s);let e=`mat3( ${Rf.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(s)){case vr:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Cf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+M2(s.getShaderSource(e),o)}else return r}function S2(s,e){let t=b2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function T2(s,e){let t;switch(e){case Gu:t="Linear";break;case Wu:t="Reinhard";break;case Xu:t="Cineon";break;case qu:t="ACESFilmic";break;case Ku:t="AgX";break;case Zu:t="Neutral";break;case Yu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yo=new N;function w2(){Ye.getLuminanceCoefficients(Yo);let s=Yo.x.toFixed(4),e=Yo.y.toFixed(4),t=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function A2(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function R2(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Qr(s){return s!==""}function If(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var C2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nl(s){return s.replace(C2,P2)}var I2=new Map;function P2(s,e){let t=ke[e];if(t===void 0){let n=I2.get(e);if(n!==void 0)t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Nl(t)}var L2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lf(s){return s.replace(L2,D2)}function D2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Df(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function N2(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===tl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===bu?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Bn&&(e="SHADOWMAP_TYPE_VSM"),e}function U2(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qi:case es:e="ENVMAP_TYPE_CUBE";break;case qr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function F2(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case es:e="ENVMAP_MODE_REFRACTION";break}return e}function O2(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case rl:e="ENVMAP_BLENDING_MULTIPLY";break;case Vu:e="ENVMAP_BLENDING_MIX";break;case Hu:e="ENVMAP_BLENDING_ADD";break}return e}function B2(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function k2(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=N2(t),c=U2(t),h=F2(t),u=O2(t),f=B2(t),p=E2(t),g=A2(r),x=i.createProgram(),m,d,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qr).join(`
`),d.length>0&&(d+=`
`)):(m=[Df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),d=[Df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?ke.tonemapping_pars_fragment:"",t.toneMapping!==li?T2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,S2("linearToOutputTexel",t.outputColorSpace),w2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qr).join(`
`)),a=Nl(a),a=If(a,t),a=Pf(a,t),o=Nl(o),o=If(o,t),o=Pf(o,t),a=Lf(a),o=Lf(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=T+m+a,M=T+d+o,E=Af(i,i.VERTEX_SHADER,S),A=Af(i,i.FRAGMENT_SHADER,M);i.attachShader(x,E),i.attachShader(x,A),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function I(R){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(x)||"",B=i.getShaderInfoLog(E)||"",k=i.getShaderInfoLog(A)||"",z=L.trim(),W=B.trim(),J=k.trim(),H=!0,ne=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,E,A);else{let re=Cf(i,E,"vertex"),_e=Cf(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+re+`
`+_e)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(W===""||J==="")&&(ne=!1);ne&&(R.diagnostics={runnable:H,programLog:z,vertexShader:{log:W,prefix:m},fragmentShader:{log:J,prefix:d}})}i.deleteShader(E),i.deleteShader(A),P=new Js(i,x),b=R2(i,x)}let P;this.getUniforms=function(){return P===void 0&&I(this),P};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,_2)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=v2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}var z2=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fl(e),t.set(e,n)),n}},Fl=class{constructor(e){this.id=z2++,this.code=e,this.usedTimes=0}};function V2(s,e,t,n,i,r,a){let o=new Sr,l=new Ul,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,R,L,B){let k=L.fog,z=B.geometry,W=b.isMeshStandardMaterial?L.environment:null,J=(b.isMeshStandardMaterial?t:e).get(b.envMap||W),H=J&&J.mapping===qr?J.image.height:null,ne=g[b.type];b.precision!==null&&(p=i.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let re=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,_e=re!==void 0?re.length:0,pe=0;z.morphAttributes.position!==void 0&&(pe=1),z.morphAttributes.normal!==void 0&&(pe=2),z.morphAttributes.color!==void 0&&(pe=3);let $e,Ve,ze,Y;if(ne){let je=kn[ne];$e=je.vertexShader,Ve=je.fragmentShader}else $e=b.vertexShader,Ve=b.fragmentShader,l.update(b),ze=l.getVertexShaderID(b),Y=l.getFragmentShaderID(b);let Z=s.getRenderTarget(),ue=s.state.buffers.depth.getReversed(),Ce=B.isInstancedMesh===!0,me=B.isBatchedMesh===!0,Ge=!!b.map,zt=!!b.matcap,C=!!J,ut=!!b.aoMap,Ue=!!b.lightMap,Pe=!!b.bumpMap,xe=!!b.normalMap,ft=!!b.displacementMap,ye=!!b.emissiveMap,Be=!!b.metalnessMap,Pt=!!b.roughnessMap,vt=b.anisotropy>0,w=b.clearcoat>0,_=b.dispersion>0,O=b.iridescence>0,q=b.sheen>0,$=b.transmission>0,X=vt&&!!b.anisotropyMap,Se=w&&!!b.clearcoatMap,ie=w&&!!b.clearcoatNormalMap,ve=w&&!!b.clearcoatRoughnessMap,Me=O&&!!b.iridescenceMap,ee=O&&!!b.iridescenceThicknessMap,le=q&&!!b.sheenColorMap,Ie=q&&!!b.sheenRoughnessMap,be=!!b.specularMap,oe=!!b.specularColorMap,Oe=!!b.specularIntensityMap,D=$&&!!b.transmissionMap,te=$&&!!b.thicknessMap,se=!!b.gradientMap,fe=!!b.alphaMap,j=b.alphaTest>0,K=!!b.alphaHash,ge=!!b.extensions,Ne=li;b.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ne=s.toneMapping);let ot={shaderID:ne,shaderType:b.type,shaderName:b.name,vertexShader:$e,fragmentShader:Ve,defines:b.defines,customVertexShaderID:ze,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:me,batchingColor:me&&B._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&B.instanceColor!==null,instancingMorph:Ce&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ut,alphaToCoverage:!!b.alphaToCoverage,map:Ge,matcap:zt,envMap:C,envMapMode:C&&J.mapping,envMapCubeUVHeight:H,aoMap:ut,lightMap:Ue,bumpMap:Pe,normalMap:xe,displacementMap:f&&ft,emissiveMap:ye,normalMapObjectSpace:xe&&b.normalMapType===ef,normalMapTangentSpace:xe&&b.normalMapType===ml,metalnessMap:Be,roughnessMap:Pt,anisotropy:vt,anisotropyMap:X,clearcoat:w,clearcoatMap:Se,clearcoatNormalMap:ie,clearcoatRoughnessMap:ve,dispersion:_,iridescence:O,iridescenceMap:Me,iridescenceThicknessMap:ee,sheen:q,sheenColorMap:le,sheenRoughnessMap:Ie,specularMap:be,specularColorMap:oe,specularIntensityMap:Oe,transmission:$,transmissionMap:D,thicknessMap:te,gradientMap:se,opaque:b.transparent===!1&&b.blending===ki&&b.alphaToCoverage===!1,alphaMap:fe,alphaTest:j,alphaHash:K,combine:b.combine,mapUv:Ge&&x(b.map.channel),aoMapUv:ut&&x(b.aoMap.channel),lightMapUv:Ue&&x(b.lightMap.channel),bumpMapUv:Pe&&x(b.bumpMap.channel),normalMapUv:xe&&x(b.normalMap.channel),displacementMapUv:ft&&x(b.displacementMap.channel),emissiveMapUv:ye&&x(b.emissiveMap.channel),metalnessMapUv:Be&&x(b.metalnessMap.channel),roughnessMapUv:Pt&&x(b.roughnessMap.channel),anisotropyMapUv:X&&x(b.anisotropyMap.channel),clearcoatMapUv:Se&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ie&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:le&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&x(b.sheenRoughnessMap.channel),specularMapUv:be&&x(b.specularMap.channel),specularColorMapUv:oe&&x(b.specularColorMap.channel),specularIntensityMapUv:Oe&&x(b.specularIntensityMap.channel),transmissionMapUv:D&&x(b.transmissionMap.channel),thicknessMapUv:te&&x(b.thicknessMap.channel),alphaMapUv:fe&&x(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(xe||vt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!z.attributes.uv&&(Ge||fe),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:B.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:pe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ne,decodeVideoTexture:Ge&&b.map.isVideoTexture===!0&&Ye.getTransfer(b.map.colorSpace)===tt,decodeVideoTextureEmissive:ye&&b.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(b.emissiveMap.colorSpace)===tt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Bt,flipSided:b.side===Ot,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ge&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&b.extensions.multiDraw===!0||me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot}function d(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)y.push(R),y.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(T(y,b),S(y,b),y.push(s.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function T(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function S(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function M(b){let y=g[b.type],R;if(y){let L=kn[y];R=Wo.clone(L.uniforms)}else R=b.uniforms;return R}function E(b,y){let R;for(let L=0,B=h.length;L<B;L++){let k=h[L];if(k.cacheKey===y){R=k,++R.usedTimes;break}}return R===void 0&&(R=new k2(s,y,b,r),h.push(R)),R}function A(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function I(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:E,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:P}}function H2(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function G2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Nf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Uf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,f,p,g,x,m){let d=s[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),e++,d}function o(u,f,p,g,x,m){let d=a(u,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):t.push(d)}function l(u,f,p,g,x,m){let d=a(u,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||G2),n.length>1&&n.sort(f||Nf),i.length>1&&i.sort(f||Nf)}function h(){for(let u=e,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function W2(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Uf,s.set(n,[a])):i>=r.length?(a=new Uf,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function X2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Te};break;case"SpotLight":t={position:new N,direction:new N,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function q2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Y2=0;function K2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Z2(s){let e=new X2,t=q2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let i=new N,r=new De,a=new De;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,T=0,S=0,M=0,E=0,A=0,I=0;c.sort(K2);for(let b=0,y=c.length;b<y;b++){let R=c[b],L=R.color,B=R.intensity,k=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*B,u+=L.g*B,f+=L.b*B;else if(R.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(R.sh.coefficients[W],B);I++}else if(R.isDirectionalLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,H=t.get(R);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=R.shadow.matrix,T++}n.directional[p]=W,p++}else if(R.isSpotLight){let W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(L).multiplyScalar(B),W.distance=k,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[x]=W;let J=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,J.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[x]=J.matrix,R.castShadow){let H=t.get(R);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=z,M++}x++}else if(R.isRectAreaLight){let W=e.get(R);W.color.copy(L).multiplyScalar(B),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=W,m++}else if(R.isPointLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let J=R.shadow,H=t.get(R);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=W,g++}else if(R.isHemisphereLight){let W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(B),W.groundColor.copy(R.groundColor).multiplyScalar(B),n.hemi[d]=W,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==T||P.numPointShadows!==S||P.numSpotShadows!==M||P.numSpotMaps!==E||P.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,P.directionalLength=p,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=T,P.numPointShadows=S,P.numSpotShadows=M,P.numSpotMaps=E,P.numLightProbes=I,n.version=Y2++)}function l(c,h){let u=0,f=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,T=c.length;d<T;d++){let S=c[d];if(S.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),u++}else if(S.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Ff(s){let e=new Z2(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function J2(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Ff(s),e.set(i,[o])):r>=a.length?(o=new Ff(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var $2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j2=`uniform sampler2D shadow_pass;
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
}`;function Q2(s,e,t){let n=new ks,i=new He,r=new He,a=new Ke,o=new Ga({depthPacking:Qu}),l=new Wa,c={},h=t.maxTextureSize,u={[An]:Ot,[Ot]:An,[Bt]:Bt},f=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:$2,fragmentShader:j2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new St;g.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new dt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tl;let d=this.type;this.render=function(A,I,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=s.getRenderTarget(),y=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),L=s.state;L.setBlending(ci),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let B=d!==Bn&&this.type===Bn,k=d===Bn&&this.type!==Bn;for(let z=0,W=A.length;z<W;z++){let J=A[z],H=J.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let ne=H.getFrameExtents();if(i.multiply(ne),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ne.x),i.x=r.x*ne.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ne.y),i.y=r.y*ne.y,H.mapSize.y=r.y)),H.map===null||B===!0||k===!0){let _e=this.type!==Bn?{minFilter:Nt,magFilter:Nt}:{};H.map!==null&&H.map.dispose(),H.map=new gn(i.x,i.y,_e),H.map.texture.name=J.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let re=H.getViewportCount();for(let _e=0;_e<re;_e++){let pe=H.getViewport(_e);a.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),L.viewport(a),H.updateMatrices(J,_e),n=H.getFrustum(),M(I,P,H.camera,J,this.type)}H.isPointLightShadow!==!0&&this.type===Bn&&T(H,P),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(b,y,R)};function T(A,I){let P=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new gn(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(I,null,P,f,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(I,null,P,p,x,null)}function S(A,I,P,b){let y=null,R=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)y=R;else if(y=P.isPointLight===!0?l:o,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let L=y.uuid,B=I.uuid,k=c[L];k===void 0&&(k={},c[L]=k);let z=k[B];z===void 0&&(z=y.clone(),k[B]=z,I.addEventListener("dispose",E)),y=z}if(y.visible=I.visible,y.wireframe=I.wireframe,b===Bn?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:u[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=s.properties.get(y);L.light=P}return y}function M(A,I,P,b,y){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Bn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let B=e.update(A),k=A.material;if(Array.isArray(k)){let z=B.groups;for(let W=0,J=z.length;W<J;W++){let H=z[W],ne=k[H.materialIndex];if(ne&&ne.visible){let re=S(A,ne,b,y);A.onBeforeShadow(s,A,I,P,B,re,H),s.renderBufferDirect(P,null,B,re,A,H),A.onAfterShadow(s,A,I,P,B,re,H)}}}else if(k.visible){let z=S(A,k,b,y);A.onBeforeShadow(s,A,I,P,B,z,null),s.renderBufferDirect(P,null,B,z,A,null),A.onAfterShadow(s,A,I,P,B,z,null)}}let L=A.children;for(let B=0,k=L.length;B<k;B++)M(L[B],I,P,b,y)}function E(A){A.target.removeEventListener("dispose",E);for(let P in c){let b=c[P],y=A.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var e3={[ja]:Qa,[eo]:io,[to]:so,[zi]:no,[Qa]:ja,[io]:eo,[so]:to,[no]:zi};function t3(s,e){function t(){let D=!1,te=new Ke,se=null,fe=new Ke(0,0,0,0);return{setMask:function(j){se!==j&&!D&&(s.colorMask(j,j,j,j),se=j)},setLocked:function(j){D=j},setClear:function(j,K,ge,Ne,ot){ot===!0&&(j*=Ne,K*=Ne,ge*=Ne),te.set(j,K,ge,Ne),fe.equals(te)===!1&&(s.clearColor(j,K,ge,Ne),fe.copy(te))},reset:function(){D=!1,se=null,fe.set(-1,0,0,0)}}}function n(){let D=!1,te=!1,se=null,fe=null,j=null;return{setReversed:function(K){if(te!==K){let ge=e.get("EXT_clip_control");K?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),te=K;let Ne=j;j=null,this.setClear(Ne)}},getReversed:function(){return te},setTest:function(K){K?Z(s.DEPTH_TEST):ue(s.DEPTH_TEST)},setMask:function(K){se!==K&&!D&&(s.depthMask(K),se=K)},setFunc:function(K){if(te&&(K=e3[K]),fe!==K){switch(K){case ja:s.depthFunc(s.NEVER);break;case Qa:s.depthFunc(s.ALWAYS);break;case eo:s.depthFunc(s.LESS);break;case zi:s.depthFunc(s.LEQUAL);break;case to:s.depthFunc(s.EQUAL);break;case no:s.depthFunc(s.GEQUAL);break;case io:s.depthFunc(s.GREATER);break;case so:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}fe=K}},setLocked:function(K){D=K},setClear:function(K){j!==K&&(te&&(K=1-K),s.clearDepth(K),j=K)},reset:function(){D=!1,se=null,fe=null,j=null,te=!1}}}function i(){let D=!1,te=null,se=null,fe=null,j=null,K=null,ge=null,Ne=null,ot=null;return{setTest:function(je){D||(je?Z(s.STENCIL_TEST):ue(s.STENCIL_TEST))},setMask:function(je){te!==je&&!D&&(s.stencilMask(je),te=je)},setFunc:function(je,Kn,Pn){(se!==je||fe!==Kn||j!==Pn)&&(s.stencilFunc(je,Kn,Pn),se=je,fe=Kn,j=Pn)},setOp:function(je,Kn,Pn){(K!==je||ge!==Kn||Ne!==Pn)&&(s.stencilOp(je,Kn,Pn),K=je,ge=Kn,Ne=Pn)},setLocked:function(je){D=je},setClear:function(je){ot!==je&&(s.clearStencil(je),ot=je)},reset:function(){D=!1,te=null,se=null,fe=null,j=null,K=null,ge=null,Ne=null,ot=null}}}let r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,T=null,S=null,M=null,E=null,A=null,I=new Te(0,0,0),P=0,b=!1,y=null,R=null,L=null,B=null,k=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,J=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=J>=2);let ne=null,re={},_e=s.getParameter(s.SCISSOR_BOX),pe=s.getParameter(s.VIEWPORT),$e=new Ke().fromArray(_e),Ve=new Ke().fromArray(pe);function ze(D,te,se,fe){let j=new Uint8Array(4),K=s.createTexture();s.bindTexture(D,K),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ge=0;ge<se;ge++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(te,0,s.RGBA,1,1,fe,0,s.RGBA,s.UNSIGNED_BYTE,j):s.texImage2D(te+ge,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,j);return K}let Y={};Y[s.TEXTURE_2D]=ze(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=ze(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=ze(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=ze(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(s.DEPTH_TEST),a.setFunc(zi),Pe(!1),xe(el),Z(s.CULL_FACE),ut(ci);function Z(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function ue(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Ce(D,te){return u[D]!==te?(s.bindFramebuffer(D,te),u[D]=te,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=te),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=te),!0):!1}function me(D,te){let se=p,fe=!1;if(D){se=f.get(te),se===void 0&&(se=[],f.set(te,se));let j=D.textures;if(se.length!==j.length||se[0]!==s.COLOR_ATTACHMENT0){for(let K=0,ge=j.length;K<ge;K++)se[K]=s.COLOR_ATTACHMENT0+K;se.length=j.length,fe=!0}}else se[0]!==s.BACK&&(se[0]=s.BACK,fe=!0);fe&&s.drawBuffers(se)}function Ge(D){return g!==D?(s.useProgram(D),g=D,!0):!1}let zt={[bi]:s.FUNC_ADD,[Tu]:s.FUNC_SUBTRACT,[wu]:s.FUNC_REVERSE_SUBTRACT};zt[Eu]=s.MIN,zt[Au]=s.MAX;let C={[Ru]:s.ZERO,[Cu]:s.ONE,[Iu]:s.SRC_COLOR,[Da]:s.SRC_ALPHA,[Fu]:s.SRC_ALPHA_SATURATE,[Nu]:s.DST_COLOR,[Lu]:s.DST_ALPHA,[Pu]:s.ONE_MINUS_SRC_COLOR,[Na]:s.ONE_MINUS_SRC_ALPHA,[Uu]:s.ONE_MINUS_DST_COLOR,[Du]:s.ONE_MINUS_DST_ALPHA,[Ou]:s.CONSTANT_COLOR,[Bu]:s.ONE_MINUS_CONSTANT_COLOR,[ku]:s.CONSTANT_ALPHA,[zu]:s.ONE_MINUS_CONSTANT_ALPHA};function ut(D,te,se,fe,j,K,ge,Ne,ot,je){if(D===ci){x===!0&&(ue(s.BLEND),x=!1);return}if(x===!1&&(Z(s.BLEND),x=!0),D!==Su){if(D!==m||je!==b){if((d!==bi||M!==bi)&&(s.blendEquation(s.FUNC_ADD),d=bi,M=bi),je)switch(D){case ki:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nl:s.blendFunc(s.ONE,s.ONE);break;case il:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case sl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ki:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case il:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}T=null,S=null,E=null,A=null,I.set(0,0,0),P=0,m=D,b=je}return}j=j||te,K=K||se,ge=ge||fe,(te!==d||j!==M)&&(s.blendEquationSeparate(zt[te],zt[j]),d=te,M=j),(se!==T||fe!==S||K!==E||ge!==A)&&(s.blendFuncSeparate(C[se],C[fe],C[K],C[ge]),T=se,S=fe,E=K,A=ge),(Ne.equals(I)===!1||ot!==P)&&(s.blendColor(Ne.r,Ne.g,Ne.b,ot),I.copy(Ne),P=ot),m=D,b=!1}function Ue(D,te){D.side===Bt?ue(s.CULL_FACE):Z(s.CULL_FACE);let se=D.side===Ot;te&&(se=!se),Pe(se),D.blending===ki&&D.transparent===!1?ut(ci):ut(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let fe=D.stencilWrite;o.setTest(fe),fe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ye(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):ue(s.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(D){y!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),y=D)}function xe(D){D!==vu?(Z(s.CULL_FACE),D!==R&&(D===el?s.cullFace(s.BACK):D===Mu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ue(s.CULL_FACE),R=D}function ft(D){D!==L&&(W&&s.lineWidth(D),L=D)}function ye(D,te,se){D?(Z(s.POLYGON_OFFSET_FILL),(B!==te||k!==se)&&(s.polygonOffset(te,se),B=te,k=se)):ue(s.POLYGON_OFFSET_FILL)}function Be(D){D?Z(s.SCISSOR_TEST):ue(s.SCISSOR_TEST)}function Pt(D){D===void 0&&(D=s.TEXTURE0+z-1),ne!==D&&(s.activeTexture(D),ne=D)}function vt(D,te,se){se===void 0&&(ne===null?se=s.TEXTURE0+z-1:se=ne);let fe=re[se];fe===void 0&&(fe={type:void 0,texture:void 0},re[se]=fe),(fe.type!==D||fe.texture!==te)&&(ne!==se&&(s.activeTexture(se),ne=se),s.bindTexture(D,te||Y[D]),fe.type=D,fe.texture=te)}function w(){let D=re[ne];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _(){try{s.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function O(){try{s.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{s.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{s.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{s.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{s.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{s.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(){try{s.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{s.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{s.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(D){$e.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),$e.copy(D))}function Ie(D){Ve.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Ve.copy(D))}function be(D,te){let se=c.get(te);se===void 0&&(se=new WeakMap,c.set(te,se));let fe=se.get(D);fe===void 0&&(fe=s.getUniformBlockIndex(te,D.name),se.set(D,fe))}function oe(D,te){let fe=c.get(te).get(D);l.get(te)!==fe&&(s.uniformBlockBinding(te,fe,D.__bindingPointIndex),l.set(te,fe))}function Oe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ne=null,re={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,T=null,S=null,M=null,E=null,A=null,I=new Te(0,0,0),P=0,b=!1,y=null,R=null,L=null,B=null,k=null,$e.set(0,0,s.canvas.width,s.canvas.height),Ve.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:ue,bindFramebuffer:Ce,drawBuffers:me,useProgram:Ge,setBlending:ut,setMaterial:Ue,setFlipSided:Pe,setCullFace:xe,setLineWidth:ft,setPolygonOffset:ye,setScissorTest:Be,activeTexture:Pt,bindTexture:vt,unbindTexture:w,compressedTexImage2D:_,compressedTexImage3D:O,texImage2D:Me,texImage3D:ee,updateUBOMapping:be,uniformBlockBinding:oe,texStorage2D:ie,texStorage3D:ve,texSubImage2D:q,texSubImage3D:$,compressedTexSubImage2D:X,compressedTexSubImage3D:Se,scissor:le,viewport:Ie,reset:Oe}}function n3(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,_){return p?new OffscreenCanvas(w,_):Ls("canvas")}function x(w,_,O){let q=1,$=vt(w);if(($.width>O||$.height>O)&&(q=O/Math.max($.width,$.height)),q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let X=Math.floor(q*$.width),Se=Math.floor(q*$.height);u===void 0&&(u=g(X,Se));let ie=_?g(X,Se):u;return ie.width=X,ie.height=Se,ie.getContext("2d").drawImage(w,0,0,X,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+X+"x"+Se+")."),ie}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),w;return w}function m(w){return w.generateMipmaps}function d(w){s.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(w,_,O,q,$=!1){if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let X=_;if(_===s.RED&&(O===s.FLOAT&&(X=s.R32F),O===s.HALF_FLOAT&&(X=s.R16F),O===s.UNSIGNED_BYTE&&(X=s.R8)),_===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(X=s.R8UI),O===s.UNSIGNED_SHORT&&(X=s.R16UI),O===s.UNSIGNED_INT&&(X=s.R32UI),O===s.BYTE&&(X=s.R8I),O===s.SHORT&&(X=s.R16I),O===s.INT&&(X=s.R32I)),_===s.RG&&(O===s.FLOAT&&(X=s.RG32F),O===s.HALF_FLOAT&&(X=s.RG16F),O===s.UNSIGNED_BYTE&&(X=s.RG8)),_===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(X=s.RG8UI),O===s.UNSIGNED_SHORT&&(X=s.RG16UI),O===s.UNSIGNED_INT&&(X=s.RG32UI),O===s.BYTE&&(X=s.RG8I),O===s.SHORT&&(X=s.RG16I),O===s.INT&&(X=s.RG32I)),_===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(X=s.RGB8UI),O===s.UNSIGNED_SHORT&&(X=s.RGB16UI),O===s.UNSIGNED_INT&&(X=s.RGB32UI),O===s.BYTE&&(X=s.RGB8I),O===s.SHORT&&(X=s.RGB16I),O===s.INT&&(X=s.RGB32I)),_===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),O===s.UNSIGNED_INT&&(X=s.RGBA32UI),O===s.BYTE&&(X=s.RGBA8I),O===s.SHORT&&(X=s.RGBA16I),O===s.INT&&(X=s.RGBA32I)),_===s.RGB&&(O===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),_===s.RGBA){let Se=$?vr:Ye.getTransfer(q);O===s.FLOAT&&(X=s.RGBA32F),O===s.HALF_FLOAT&&(X=s.RGBA16F),O===s.UNSIGNED_BYTE&&(X=Se===tt?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function M(w,_){let O;return w?_===null||_===Ei||_===Xs?O=s.DEPTH24_STENCIL8:_===xn?O=s.DEPTH32F_STENCIL8:_===Ws&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ei||_===Xs?O=s.DEPTH_COMPONENT24:_===xn?O=s.DEPTH_COMPONENT32F:_===Ws&&(O=s.DEPTH_COMPONENT16),O}function E(w,_){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Nt&&w.minFilter!==qt?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function A(w){let _=w.target;_.removeEventListener("dispose",A),P(_),_.isVideoTexture&&h.delete(_)}function I(w){let _=w.target;_.removeEventListener("dispose",I),y(_)}function P(w){let _=n.get(w);if(_.__webglInit===void 0)return;let O=w.source,q=f.get(O);if(q){let $=q[_.__cacheKey];$.usedTimes--,$.usedTimes===0&&b(w),Object.keys(q).length===0&&f.delete(O)}n.remove(w)}function b(w){let _=n.get(w);s.deleteTexture(_.__webglTexture);let O=w.source,q=f.get(O);delete q[_.__cacheKey],a.memory.textures--}function y(w){let _=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(_.__webglFramebuffer[q]))for(let $=0;$<_.__webglFramebuffer[q].length;$++)s.deleteFramebuffer(_.__webglFramebuffer[q][$]);else s.deleteFramebuffer(_.__webglFramebuffer[q]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[q])}else{if(Array.isArray(_.__webglFramebuffer))for(let q=0;q<_.__webglFramebuffer.length;q++)s.deleteFramebuffer(_.__webglFramebuffer[q]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let q=0;q<_.__webglColorRenderbuffer.length;q++)_.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[q]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let O=w.textures;for(let q=0,$=O.length;q<$;q++){let X=n.get(O[q]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(O[q])}n.remove(w)}let R=0;function L(){R=0}function B(){let w=R;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),R+=1,w}function k(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function z(w,_){let O=n.get(w);if(w.isVideoTexture&&Be(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&O.__version!==w.version){let q=w.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,w,_);return}}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+_)}function W(w,_){let O=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){Y(O,w,_);return}t.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+_)}function J(w,_){let O=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){Y(O,w,_);return}t.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+_)}function H(w,_){let O=n.get(w);if(w.version>0&&O.__version!==w.version){Z(O,w,_);return}t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+_)}let ne={[Si]:s.REPEAT,[Ln]:s.CLAMP_TO_EDGE,[Is]:s.MIRRORED_REPEAT},re={[Nt]:s.NEAREST,[oo]:s.NEAREST_MIPMAP_NEAREST,[ts]:s.NEAREST_MIPMAP_LINEAR,[qt]:s.LINEAR,[Gs]:s.LINEAR_MIPMAP_NEAREST,[Cn]:s.LINEAR_MIPMAP_LINEAR},_e={[tf]:s.NEVER,[cf]:s.ALWAYS,[nf]:s.LESS,[gl]:s.LEQUAL,[sf]:s.EQUAL,[of]:s.GEQUAL,[rf]:s.GREATER,[af]:s.NOTEQUAL};function pe(w,_){if(_.type===xn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===qt||_.magFilter===Gs||_.magFilter===ts||_.magFilter===Cn||_.minFilter===qt||_.minFilter===Gs||_.minFilter===ts||_.minFilter===Cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,ne[_.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,ne[_.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,ne[_.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,re[_.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,re[_.minFilter]),_.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,_e[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Nt||_.minFilter!==ts&&_.minFilter!==Cn||_.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");s.texParameterf(w,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function $e(w,_){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",A));let q=_.source,$=f.get(q);$===void 0&&($={},f.set(q,$));let X=k(_);if(X!==w.__cacheKey){$[X]===void 0&&($[X]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),$[X].usedTimes++;let Se=$[w.__cacheKey];Se!==void 0&&($[w.__cacheKey].usedTimes--,Se.usedTimes===0&&b(_)),w.__cacheKey=X,w.__webglTexture=$[X].texture}return O}function Ve(w,_,O){return Math.floor(Math.floor(w/O)/_)}function ze(w,_,O,q){let X=w.updateRanges;if(X.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,_.width,_.height,O,q,_.data);else{X.sort((ee,le)=>ee.start-le.start);let Se=0;for(let ee=1;ee<X.length;ee++){let le=X[Se],Ie=X[ee],be=le.start+le.count,oe=Ve(Ie.start,_.width,4),Oe=Ve(le.start,_.width,4);Ie.start<=be+1&&oe===Oe&&Ve(Ie.start+Ie.count-1,_.width,4)===oe?le.count=Math.max(le.count,Ie.start+Ie.count-le.start):(++Se,X[Se]=Ie)}X.length=Se+1;let ie=s.getParameter(s.UNPACK_ROW_LENGTH),ve=s.getParameter(s.UNPACK_SKIP_PIXELS),Me=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,_.width);for(let ee=0,le=X.length;ee<le;ee++){let Ie=X[ee],be=Math.floor(Ie.start/4),oe=Math.ceil(Ie.count/4),Oe=be%_.width,D=Math.floor(be/_.width),te=oe,se=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Oe),s.pixelStorei(s.UNPACK_SKIP_ROWS,D),t.texSubImage2D(s.TEXTURE_2D,0,Oe,D,te,se,O,q,_.data)}w.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ie),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ve),s.pixelStorei(s.UNPACK_SKIP_ROWS,Me)}}function Y(w,_,O){let q=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(q=s.TEXTURE_3D);let $=$e(w,_),X=_.source;t.bindTexture(q,w.__webglTexture,s.TEXTURE0+O);let Se=n.get(X);if(X.version!==Se.__version||$===!0){t.activeTexture(s.TEXTURE0+O);let ie=Ye.getPrimaries(Ye.workingColorSpace),ve=_.colorSpace===hi?null:Ye.getPrimaries(_.colorSpace),Me=_.colorSpace===hi||ie===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let ee=x(_.image,!1,i.maxTextureSize);ee=Pt(_,ee);let le=r.convert(_.format,_.colorSpace),Ie=r.convert(_.type),be=S(_.internalFormat,le,Ie,_.colorSpace,_.isVideoTexture);pe(q,_);let oe,Oe=_.mipmaps,D=_.isVideoTexture!==!0,te=Se.__version===void 0||$===!0,se=X.dataReady,fe=E(_,ee);if(_.isDepthTexture)be=M(_.format===qs,_.type),te&&(D?t.texStorage2D(s.TEXTURE_2D,1,be,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,be,ee.width,ee.height,0,le,Ie,null));else if(_.isDataTexture)if(Oe.length>0){D&&te&&t.texStorage2D(s.TEXTURE_2D,fe,be,Oe[0].width,Oe[0].height);for(let j=0,K=Oe.length;j<K;j++)oe=Oe[j],D?se&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,oe.width,oe.height,le,Ie,oe.data):t.texImage2D(s.TEXTURE_2D,j,be,oe.width,oe.height,0,le,Ie,oe.data);_.generateMipmaps=!1}else D?(te&&t.texStorage2D(s.TEXTURE_2D,fe,be,ee.width,ee.height),se&&ze(_,ee,le,Ie)):t.texImage2D(s.TEXTURE_2D,0,be,ee.width,ee.height,0,le,Ie,ee.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){D&&te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,be,Oe[0].width,Oe[0].height,ee.depth);for(let j=0,K=Oe.length;j<K;j++)if(oe=Oe[j],_.format!==an)if(le!==null)if(D){if(se)if(_.layerUpdates.size>0){let ge=Tl(oe.width,oe.height,_.format,_.type);for(let Ne of _.layerUpdates){let ot=oe.data.subarray(Ne*ge/oe.data.BYTES_PER_ELEMENT,(Ne+1)*ge/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,Ne,oe.width,oe.height,1,le,ot)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,oe.width,oe.height,ee.depth,le,oe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,be,oe.width,oe.height,ee.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?se&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,oe.width,oe.height,ee.depth,le,Ie,oe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,j,be,oe.width,oe.height,ee.depth,0,le,Ie,oe.data)}else{D&&te&&t.texStorage2D(s.TEXTURE_2D,fe,be,Oe[0].width,Oe[0].height);for(let j=0,K=Oe.length;j<K;j++)oe=Oe[j],_.format!==an?le!==null?D?se&&t.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,oe.width,oe.height,le,oe.data):t.compressedTexImage2D(s.TEXTURE_2D,j,be,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?se&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,oe.width,oe.height,le,Ie,oe.data):t.texImage2D(s.TEXTURE_2D,j,be,oe.width,oe.height,0,le,Ie,oe.data)}else if(_.isDataArrayTexture)if(D){if(te&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,be,ee.width,ee.height,ee.depth),se)if(_.layerUpdates.size>0){let j=Tl(ee.width,ee.height,_.format,_.type);for(let K of _.layerUpdates){let ge=ee.data.subarray(K*j/ee.data.BYTES_PER_ELEMENT,(K+1)*j/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,ee.width,ee.height,1,le,Ie,ge)}_.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,le,Ie,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,be,ee.width,ee.height,ee.depth,0,le,Ie,ee.data);else if(_.isData3DTexture)D?(te&&t.texStorage3D(s.TEXTURE_3D,fe,be,ee.width,ee.height,ee.depth),se&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,le,Ie,ee.data)):t.texImage3D(s.TEXTURE_3D,0,be,ee.width,ee.height,ee.depth,0,le,Ie,ee.data);else if(_.isFramebufferTexture){if(te)if(D)t.texStorage2D(s.TEXTURE_2D,fe,be,ee.width,ee.height);else{let j=ee.width,K=ee.height;for(let ge=0;ge<fe;ge++)t.texImage2D(s.TEXTURE_2D,ge,be,j,K,0,le,Ie,null),j>>=1,K>>=1}}else if(Oe.length>0){if(D&&te){let j=vt(Oe[0]);t.texStorage2D(s.TEXTURE_2D,fe,be,j.width,j.height)}for(let j=0,K=Oe.length;j<K;j++)oe=Oe[j],D?se&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,le,Ie,oe):t.texImage2D(s.TEXTURE_2D,j,be,le,Ie,oe);_.generateMipmaps=!1}else if(D){if(te){let j=vt(ee);t.texStorage2D(s.TEXTURE_2D,fe,be,j.width,j.height)}se&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,le,Ie,ee)}else t.texImage2D(s.TEXTURE_2D,0,be,le,Ie,ee);m(_)&&d(q),Se.__version=X.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Z(w,_,O){if(_.image.length!==6)return;let q=$e(w,_),$=_.source;t.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+O);let X=n.get($);if($.version!==X.__version||q===!0){t.activeTexture(s.TEXTURE0+O);let Se=Ye.getPrimaries(Ye.workingColorSpace),ie=_.colorSpace===hi?null:Ye.getPrimaries(_.colorSpace),ve=_.colorSpace===hi||Se===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Me=_.isCompressedTexture||_.image[0].isCompressedTexture,ee=_.image[0]&&_.image[0].isDataTexture,le=[];for(let K=0;K<6;K++)!Me&&!ee?le[K]=x(_.image[K],!0,i.maxCubemapSize):le[K]=ee?_.image[K].image:_.image[K],le[K]=Pt(_,le[K]);let Ie=le[0],be=r.convert(_.format,_.colorSpace),oe=r.convert(_.type),Oe=S(_.internalFormat,be,oe,_.colorSpace),D=_.isVideoTexture!==!0,te=X.__version===void 0||q===!0,se=$.dataReady,fe=E(_,Ie);pe(s.TEXTURE_CUBE_MAP,_);let j;if(Me){D&&te&&t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,Oe,Ie.width,Ie.height);for(let K=0;K<6;K++){j=le[K].mipmaps;for(let ge=0;ge<j.length;ge++){let Ne=j[ge];_.format!==an?be!==null?D?se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,0,0,Ne.width,Ne.height,be,Ne.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,Oe,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,0,0,Ne.width,Ne.height,be,oe,Ne.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge,Oe,Ne.width,Ne.height,0,be,oe,Ne.data)}}}else{if(j=_.mipmaps,D&&te){j.length>0&&fe++;let K=vt(le[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,fe,Oe,K.width,K.height)}for(let K=0;K<6;K++)if(ee){D?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,le[K].width,le[K].height,be,oe,le[K].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Oe,le[K].width,le[K].height,0,be,oe,le[K].data);for(let ge=0;ge<j.length;ge++){let ot=j[ge].image[K].image;D?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,0,0,ot.width,ot.height,be,oe,ot.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,Oe,ot.width,ot.height,0,be,oe,ot.data)}}else{D?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,be,oe,le[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Oe,be,oe,le[K]);for(let ge=0;ge<j.length;ge++){let Ne=j[ge];D?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,0,0,be,oe,Ne.image[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ge+1,Oe,be,oe,Ne.image[K])}}}m(_)&&d(s.TEXTURE_CUBE_MAP),X.__version=$.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function ue(w,_,O,q,$,X){let Se=r.convert(O.format,O.colorSpace),ie=r.convert(O.type),ve=S(O.internalFormat,Se,ie,O.colorSpace),Me=n.get(_),ee=n.get(O);if(ee.__renderTarget=_,!Me.__hasExternalTextures){let le=Math.max(1,_.width>>X),Ie=Math.max(1,_.height>>X);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?t.texImage3D($,X,ve,le,Ie,_.depth,0,Se,ie,null):t.texImage2D($,X,ve,le,Ie,0,Se,ie,null)}t.bindFramebuffer(s.FRAMEBUFFER,w),ye(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,$,ee.__webglTexture,0,ft(_)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,$,ee.__webglTexture,X),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ce(w,_,O){if(s.bindRenderbuffer(s.RENDERBUFFER,w),_.depthBuffer){let q=_.depthTexture,$=q&&q.isDepthTexture?q.type:null,X=M(_.stencilBuffer,$),Se=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=ft(_);ye(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie,X,_.width,_.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,X,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,X,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Se,s.RENDERBUFFER,w)}else{let q=_.textures;for(let $=0;$<q.length;$++){let X=q[$],Se=r.convert(X.format,X.colorSpace),ie=r.convert(X.type),ve=S(X.internalFormat,Se,ie,X.colorSpace),Me=ft(_);O&&ye(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me,ve,_.width,_.height):ye(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me,ve,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,ve,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function me(w,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(_.depthTexture);q.__renderTarget=_,(!q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),z(_.depthTexture,0);let $=q.__webglTexture,X=ft(_);if(_.depthTexture.format===Ps)ye(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0);else if(_.depthTexture.format===qs)ye(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Ge(w){let _=n.get(w),O=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let q=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),q){let $=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,q.removeEventListener("dispose",$)};q.addEventListener("dispose",$),_.__depthDisposeCallback=$}_.__boundDepthTexture=q}if(w.depthTexture&&!_.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let q=w.texture.mipmaps;q&&q.length>0?me(_.__webglFramebuffer[0],w):me(_.__webglFramebuffer,w)}else if(O){_.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[q]),_.__webglDepthbuffer[q]===void 0)_.__webglDepthbuffer[q]=s.createRenderbuffer(),Ce(_.__webglDepthbuffer[q],w,!1);else{let $=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,X)}}else{let q=w.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),Ce(_.__webglDepthbuffer,w,!1);else{let $=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,X)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function zt(w,_,O){let q=n.get(w);_!==void 0&&ue(q.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&Ge(w)}function C(w){let _=w.texture,O=n.get(w),q=n.get(_);w.addEventListener("dispose",I);let $=w.textures,X=w.isWebGLCubeRenderTarget===!0,Se=$.length>1;if(Se||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=_.version,a.memory.textures++),X){O.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[ie]=[];for(let ve=0;ve<_.mipmaps.length;ve++)O.__webglFramebuffer[ie][ve]=s.createFramebuffer()}else O.__webglFramebuffer[ie]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let ie=0;ie<_.mipmaps.length;ie++)O.__webglFramebuffer[ie]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(Se)for(let ie=0,ve=$.length;ie<ve;ie++){let Me=n.get($[ie]);Me.__webglTexture===void 0&&(Me.__webglTexture=s.createTexture(),a.memory.textures++)}if(w.samples>0&&ye(w)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ie=0;ie<$.length;ie++){let ve=$[ie];O.__webglColorRenderbuffer[ie]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[ie]);let Me=r.convert(ve.format,ve.colorSpace),ee=r.convert(ve.type),le=S(ve.internalFormat,Me,ee,ve.colorSpace,w.isXRRenderTarget===!0),Ie=ft(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie,le,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ie,s.RENDERBUFFER,O.__webglColorRenderbuffer[ie])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),Ce(O.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),pe(s.TEXTURE_CUBE_MAP,_);for(let ie=0;ie<6;ie++)if(_.mipmaps&&_.mipmaps.length>0)for(let ve=0;ve<_.mipmaps.length;ve++)ue(O.__webglFramebuffer[ie][ve],w,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve);else ue(O.__webglFramebuffer[ie],w,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(_)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ie=0,ve=$.length;ie<ve;ie++){let Me=$[ie],ee=n.get(Me),le=s.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(le=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(le,ee.__webglTexture),pe(le,Me),ue(O.__webglFramebuffer,w,Me,s.COLOR_ATTACHMENT0+ie,le,0),m(Me)&&d(le)}t.unbindTexture()}else{let ie=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ie=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ie,q.__webglTexture),pe(ie,_),_.mipmaps&&_.mipmaps.length>0)for(let ve=0;ve<_.mipmaps.length;ve++)ue(O.__webglFramebuffer[ve],w,_,s.COLOR_ATTACHMENT0,ie,ve);else ue(O.__webglFramebuffer,w,_,s.COLOR_ATTACHMENT0,ie,0);m(_)&&d(ie),t.unbindTexture()}w.depthBuffer&&Ge(w)}function ut(w){let _=w.textures;for(let O=0,q=_.length;O<q;O++){let $=_[O];if(m($)){let X=T(w),Se=n.get($).__webglTexture;t.bindTexture(X,Se),d(X),t.unbindTexture()}}}let Ue=[],Pe=[];function xe(w){if(w.samples>0){if(ye(w)===!1){let _=w.textures,O=w.width,q=w.height,$=s.COLOR_BUFFER_BIT,X=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=n.get(w),ie=_.length>1;if(ie)for(let Me=0;Me<_.length;Me++)t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let ve=w.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Me=0;Me<_.length;Me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),ie){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Se.__webglColorRenderbuffer[Me]);let ee=n.get(_[Me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ee,0)}s.blitFramebuffer(0,0,O,q,0,0,O,q,$,s.NEAREST),l===!0&&(Ue.length=0,Pe.length=0,Ue.push(s.COLOR_ATTACHMENT0+Me),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Ue.push(X),Pe.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Pe)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ie)for(let Me=0;Me<_.length;Me++){t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,Se.__webglColorRenderbuffer[Me]);let ee=n.get(_[Me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,ee,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let _=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function ft(w){return Math.min(i.maxSamples,w.samples)}function ye(w){let _=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Be(w){let _=a.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function Pt(w,_){let O=w.colorSpace,q=w.format,$=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==Ut&&O!==hi&&(Ye.getTransfer(O)===tt?(q!==an||$!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),_}function vt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=L,this.setTexture2D=z,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=H,this.rebindTextures=zt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ye}function i3(s,e){function t(n,i=hi){let r,a=Ye.getTransfer(i);if(n===In)return s.UNSIGNED_BYTE;if(n===lo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ho)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ll)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===hl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===ol)return s.BYTE;if(n===cl)return s.SHORT;if(n===Ws)return s.UNSIGNED_SHORT;if(n===co)return s.INT;if(n===Ei)return s.UNSIGNED_INT;if(n===xn)return s.FLOAT;if(n===Ai)return s.HALF_FLOAT;if(n===ul)return s.ALPHA;if(n===fl)return s.RGB;if(n===an)return s.RGBA;if(n===Ps)return s.DEPTH_COMPONENT;if(n===qs)return s.DEPTH_STENCIL;if(n===uo)return s.RED;if(n===fo)return s.RED_INTEGER;if(n===dl)return s.RG;if(n===po)return s.RG_INTEGER;if(n===mo)return s.RGBA_INTEGER;if(n===Yr||n===Kr||n===Zr||n===Jr)if(a===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===go||n===xo||n===yo||n===_o)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vo||n===Mo||n===bo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vo||n===Mo)return a===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===So||n===To||n===wo||n===Eo||n===Ao||n===Ro||n===Co||n===Io||n===Po||n===Lo||n===Do||n===No||n===Uo||n===Fo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===So)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===To)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ao)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ro)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Co)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Io)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Po)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Do)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===No)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oo||n===Bo||n===ko)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oo)return a===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zo||n===Vo||n===Ho||n===Go)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var s3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r3=`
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

}`,Ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ft({vertexShader:s3,fragmentShader:r3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bl=class extends ni{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Ol,d={},T=t.getContextAttributes(),S=null,M=null,E=[],A=[],I=new He,P=null,b=new _t;b.viewport=new Ke;let y=new _t;y.viewport=new Ke;let R=[b,y],L=new $a,B=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Z=E[Y];return Z===void 0&&(Z=new Us,E[Y]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(Y){let Z=E[Y];return Z===void 0&&(Z=new Us,E[Y]=Z),Z.getGripSpace()},this.getHand=function(Y){let Z=E[Y];return Z===void 0&&(Z=new Us,E[Y]=Z),Z.getHandSpace()};function z(Y){let Z=A.indexOf(Y.inputSource);if(Z===-1)return;let ue=E[Z];ue!==void 0&&(ue.update(Y.inputSource,Y.frame,c||a),ue.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",J);for(let Y=0;Y<E.length;Y++){let Z=A[Y];Z!==null&&(A[Y]=null,E[Y].disconnect(Z))}B=null,k=null,m.reset();for(let Y in d)delete d[Y];e.setRenderTarget(S),p=null,f=null,u=null,i=null,M=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",W),i.addEventListener("inputsourceschange",J),T.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Ce=null,me=null;T.depth&&(me=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=T.stencil?qs:Ps,Ce=T.stencil?Xs:Ei);let Ge={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ge),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new gn(f.textureWidth,f.textureHeight,{format:an,type:In,depthTexture:new Ur(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ue={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ue),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new gn(p.framebufferWidth,p.framebufferHeight,{format:an,type:In,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ze.setContext(i),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(Y){for(let Z=0;Z<Y.removed.length;Z++){let ue=Y.removed[Z],Ce=A.indexOf(ue);Ce>=0&&(A[Ce]=null,E[Ce].disconnect(ue))}for(let Z=0;Z<Y.added.length;Z++){let ue=Y.added[Z],Ce=A.indexOf(ue);if(Ce===-1){for(let Ge=0;Ge<E.length;Ge++)if(Ge>=A.length){A.push(ue),Ce=Ge;break}else if(A[Ge]===null){A[Ge]=ue,Ce=Ge;break}if(Ce===-1)break}let me=E[Ce];me&&me.connect(ue)}}let H=new N,ne=new N;function re(Y,Z,ue){H.setFromMatrixPosition(Z.matrixWorld),ne.setFromMatrixPosition(ue.matrixWorld);let Ce=H.distanceTo(ne),me=Z.projectionMatrix.elements,Ge=ue.projectionMatrix.elements,zt=me[14]/(me[10]-1),C=me[14]/(me[10]+1),ut=(me[9]+1)/me[5],Ue=(me[9]-1)/me[5],Pe=(me[8]-1)/me[0],xe=(Ge[8]+1)/Ge[0],ft=zt*Pe,ye=zt*xe,Be=Ce/(-Pe+xe),Pt=Be*-Pe;if(Z.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Pt),Y.translateZ(Be),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),me[10]===-1)Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let vt=zt+Be,w=C+Be,_=ft-Pt,O=ye+(Ce-Pt),q=ut*C/w*vt,$=Ue*C/w*vt;Y.projectionMatrix.makePerspective(_,O,q,$,vt,w),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function _e(Y,Z){Z===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Z.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let Z=Y.near,ue=Y.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),L.near=y.near=b.near=Z,L.far=y.far=b.far=ue,(B!==L.near||k!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,k=L.far),L.layers.mask=Y.layers.mask|6,b.layers.mask=L.layers.mask&3,y.layers.mask=L.layers.mask&5;let Ce=Y.parent,me=L.cameras;_e(L,Ce);for(let Ge=0;Ge<me.length;Ge++)_e(me[Ge],Ce);me.length===2?re(L,b,y):L.projectionMatrix.copy(b.projectionMatrix),pe(Y,L,Ce)};function pe(Y,Z,ue){ue===null?Y.matrix.copy(Z.matrixWorld):(Y.matrix.copy(ue.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Z.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Gi*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Y){return d[Y]};let $e=null;function Ve(Y,Z){if(h=Z.getViewerPose(c||a),g=Z,h!==null){let ue=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ce=!1;ue.length!==L.cameras.length&&(L.cameras.length=0,Ce=!0);for(let C=0;C<ue.length;C++){let ut=ue[C],Ue=null;if(p!==null)Ue=p.getViewport(ut);else{let xe=u.getViewSubImage(f,ut);Ue=xe.viewport,C===0&&(e.setRenderTargetTextures(M,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(M))}let Pe=R[C];Pe===void 0&&(Pe=new _t,Pe.layers.enable(C),Pe.viewport=new Ke,R[C]=Pe),Pe.matrix.fromArray(ut.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(ut.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),C===0&&(L.matrix.copy(Pe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ce===!0&&L.cameras.push(Pe)}let me=i.enabledFeatures;if(me&&me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let C=u.getDepthInformation(ue[0]);C&&C.isValid&&C.texture&&m.init(C,i.renderState)}if(me&&me.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let C=0;C<ue.length;C++){let ut=ue[C].camera;if(ut){let Ue=d[ut];Ue||(Ue=new Fr,d[ut]=Ue);let Pe=u.getCameraImage(ut);Ue.sourceTexture=Pe}}}}for(let ue=0;ue<E.length;ue++){let Ce=A[ue],me=E[ue];Ce!==null&&me!==void 0&&me.update(Ce,Z,c||a)}$e&&$e(Y,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let ze=new Of;ze.setAnimationLoop(Ve),this.setAnimationLoop=function(Y){$e=Y},this.dispose=function(){}}},ss=new Rn,a3=new De;function o3(s,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Ml(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,T,S,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,T,S):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ot&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ot&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let T=e.get(d),S=T.envMap,M=T.envMapRotation;S&&(m.envMap.value=S,ss.copy(M),ss.x*=-1,ss.y*=-1,ss.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),m.envMapRotation.value.setFromMatrix4(a3.makeRotationFromEuler(ss)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,T,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*T,m.scale.value=S*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,T){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ot&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let T=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function c3(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,S){let M=S.program;n.uniformBlockBinding(T,M)}function c(T,S){let M=i[T.id];M===void 0&&(g(T),M=h(T),i[T.id]=M,T.addEventListener("dispose",m));let E=S.program;n.updateUBOMapping(T,E);let A=e.render.frame;r[T.id]!==A&&(f(T),r[T.id]=A)}function h(T){let S=u();T.__bindingPointIndex=S;let M=s.createBuffer(),E=T.__size,A=T.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,E,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,M),M}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let S=i[T.id],M=T.uniforms,E=T.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let A=0,I=M.length;A<I;A++){let P=Array.isArray(M[A])?M[A]:[M[A]];for(let b=0,y=P.length;b<y;b++){let R=P[b];if(p(R,A,b,E)===!0){let L=R.__offset,B=Array.isArray(R.value)?R.value:[R.value],k=0;for(let z=0;z<B.length;z++){let W=B[z],J=x(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,L+k,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,k),k+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(T,S,M,E){let A=T.value,I=S+"_"+M;if(E[I]===void 0)return typeof A=="number"||typeof A=="boolean"?E[I]=A:E[I]=A.clone(),!0;{let P=E[I];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return E[I]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(T){let S=T.uniforms,M=0,E=16;for(let I=0,P=S.length;I<P;I++){let b=Array.isArray(S[I])?S[I]:[S[I]];for(let y=0,R=b.length;y<R;y++){let L=b[y],B=Array.isArray(L.value)?L.value:[L.value];for(let k=0,z=B.length;k<z;k++){let W=B[k],J=x(W),H=M%E,ne=H%J.boundary,re=H+ne;M+=ne,re!==0&&E-re<J.storage&&(M+=E-re),L.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=J.storage}}}let A=M%E;return A>0&&(M+=E-A),T.__size=M,T.__cache={},this}function x(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function m(T){let S=T.target;S.removeEventListener("dispose",m);let M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function d(){for(let T in i)s.deleteBuffer(i[T]);a=[],i={},r={}}return{bind:l,update:c,dispose:d}}var Zo=class{constructor(e={}){let{canvas:t=lf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,T=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,E=!1;this._outputColorSpace=wt;let A=0,I=0,P=null,b=-1,y=null,R=new Ke,L=new Ke,B=null,k=new Te(0),z=0,W=t.width,J=t.height,H=1,ne=null,re=null,_e=new Ke(0,0,W,J),pe=new Ke(0,0,W,J),$e=!1,Ve=new ks,ze=!1,Y=!1,Z=new De,ue=new N,Ce=new Ke,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function zt(){return P===null?H:1}let C=n;function ut(v,U){return t.getContext(v,U)}try{let v={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",j,!1),C===null){let U="webgl2";if(C=ut(U,v),C===null)throw ut(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Ue,Pe,xe,ft,ye,Be,Pt,vt,w,_,O,q,$,X,Se,ie,ve,Me,ee,le,Ie,be,oe,Oe;function D(){Ue=new Em(C),Ue.init(),be=new i3(C,Ue),Pe=new _m(C,Ue,e,be),xe=new t3(C,Ue),Pe.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),ft=new Cm(C),ye=new H2,Be=new n3(C,Ue,xe,ye,Pe,be,ft),Pt=new Mm(M),vt=new wm(M),w=new U0(C),oe=new xm(C,w),_=new Am(C,w,ft,oe),O=new Pm(C,_,w,ft),ee=new Im(C,Pe,Be),ie=new vm(ye),q=new V2(M,Pt,vt,Ue,Pe,oe,ie),$=new o3(M,ye),X=new W2,Se=new J2(Ue),Me=new gm(M,Pt,vt,xe,O,p,l),ve=new Q2(M,O,Pe),Oe=new c3(C,ft,Pe,xe),le=new ym(C,Ue,ft),Ie=new Rm(C,Ue,ft),ft.programs=q.programs,M.capabilities=Pe,M.extensions=Ue,M.properties=ye,M.renderLists=X,M.shadowMap=ve,M.state=xe,M.info=ft}D();let te=new Bl(M,C);this.xr=te,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let v=Ue.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Ue.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(v){v!==void 0&&(H=v,this.setSize(W,J,!1))},this.getSize=function(v){return v.set(W,J)},this.setSize=function(v,U,V=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=v,J=U,t.width=Math.floor(v*H),t.height=Math.floor(U*H),V===!0&&(t.style.width=v+"px",t.style.height=U+"px"),this.setViewport(0,0,v,U)},this.getDrawingBufferSize=function(v){return v.set(W*H,J*H).floor()},this.setDrawingBufferSize=function(v,U,V){W=v,J=U,H=V,t.width=Math.floor(v*V),t.height=Math.floor(U*V),this.setViewport(0,0,v,U)},this.getCurrentViewport=function(v){return v.copy(R)},this.getViewport=function(v){return v.copy(_e)},this.setViewport=function(v,U,V,G){v.isVector4?_e.set(v.x,v.y,v.z,v.w):_e.set(v,U,V,G),xe.viewport(R.copy(_e).multiplyScalar(H).round())},this.getScissor=function(v){return v.copy(pe)},this.setScissor=function(v,U,V,G){v.isVector4?pe.set(v.x,v.y,v.z,v.w):pe.set(v,U,V,G),xe.scissor(L.copy(pe).multiplyScalar(H).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(v){xe.setScissorTest($e=v)},this.setOpaqueSort=function(v){ne=v},this.setTransparentSort=function(v){re=v},this.getClearColor=function(v){return v.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(v=!0,U=!0,V=!0){let G=0;if(v){let F=!1;if(P!==null){let Q=P.texture.format;F=Q===mo||Q===po||Q===fo}if(F){let Q=P.texture.type,ce=Q===In||Q===Ei||Q===Ws||Q===Xs||Q===lo||Q===ho,de=Me.getClearColor(),he=Me.getClearAlpha(),Re=de.r,Le=de.g,we=de.b;ce?(g[0]=Re,g[1]=Le,g[2]=we,g[3]=he,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=Re,x[1]=Le,x[2]=we,x[3]=he,C.clearBufferiv(C.COLOR,0,x))}else G|=C.COLOR_BUFFER_BIT}U&&(G|=C.DEPTH_BUFFER_BIT),V&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",j,!1),Me.dispose(),X.dispose(),Se.dispose(),ye.dispose(),Pt.dispose(),vt.dispose(),O.dispose(),oe.dispose(),Oe.dispose(),q.dispose(),te.dispose(),te.removeEventListener("sessionstart",Pn),te.removeEventListener("sessionend",Ch),Li.stop()};function se(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let v=ft.autoReset,U=ve.enabled,V=ve.autoUpdate,G=ve.needsUpdate,F=ve.type;D(),ft.autoReset=v,ve.enabled=U,ve.autoUpdate=V,ve.needsUpdate=G,ve.type=F}function j(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function K(v){let U=v.target;U.removeEventListener("dispose",K),ge(U)}function ge(v){Ne(v),ye.remove(v)}function Ne(v){let U=ye.get(v).programs;U!==void 0&&(U.forEach(function(V){q.releaseProgram(V)}),v.isShaderMaterial&&q.releaseShaderCache(v))}this.renderBufferDirect=function(v,U,V,G,F,Q){U===null&&(U=me);let ce=F.isMesh&&F.matrixWorld.determinant()<0,de=Cd(v,U,V,G,F);xe.setMaterial(G,ce);let he=V.index,Re=1;if(G.wireframe===!0){if(he=_.getWireframeAttribute(V),he===void 0)return;Re=2}let Le=V.drawRange,we=V.attributes.position,qe=Le.start*Re,nt=(Le.start+Le.count)*Re;Q!==null&&(qe=Math.max(qe,Q.start*Re),nt=Math.min(nt,(Q.start+Q.count)*Re)),he!==null?(qe=Math.max(qe,0),nt=Math.min(nt,he.count)):we!=null&&(qe=Math.max(qe,0),nt=Math.min(nt,we.count));let yt=nt-qe;if(yt<0||yt===1/0)return;oe.setup(F,G,de,V,he);let lt,st=le;if(he!==null&&(lt=w.get(he),st=Ie,st.setIndex(lt)),F.isMesh)G.wireframe===!0?(xe.setLineWidth(G.wireframeLinewidth*zt()),st.setMode(C.LINES)):st.setMode(C.TRIANGLES);else if(F.isLine){let Ee=G.linewidth;Ee===void 0&&(Ee=1),xe.setLineWidth(Ee*zt()),F.isLineSegments?st.setMode(C.LINES):F.isLineLoop?st.setMode(C.LINE_LOOP):st.setMode(C.LINE_STRIP)}else F.isPoints?st.setMode(C.POINTS):F.isSprite&&st.setMode(C.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))st.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ee=F._multiDrawStarts,mt=F._multiDrawCounts,Ze=F._multiDrawCount,Qt=he?w.get(he).bytesPerElement:1,ps=ye.get(G).currentProgram.getUniforms();for(let en=0;en<Ze;en++)ps.setValue(C,"_gl_DrawID",en),st.render(Ee[en]/Qt,mt[en])}else if(F.isInstancedMesh)st.renderInstances(qe,yt,F.count);else if(V.isInstancedBufferGeometry){let Ee=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,mt=Math.min(V.instanceCount,Ee);st.renderInstances(qe,yt,mt)}else st.render(qe,yt)};function ot(v,U,V){v.transparent===!0&&v.side===Bt&&v.forceSinglePass===!1?(v.side=Ot,v.needsUpdate=!0,oa(v,U,V),v.side=An,v.needsUpdate=!0,oa(v,U,V),v.side=Bt):oa(v,U,V)}this.compile=function(v,U,V=null){V===null&&(V=v),d=Se.get(V),d.init(U),S.push(d),V.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),v!==V&&v.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();let G=new Set;return v.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let Q=F.material;if(Q)if(Array.isArray(Q))for(let ce=0;ce<Q.length;ce++){let de=Q[ce];ot(de,V,F),G.add(de)}else ot(Q,V,F),G.add(Q)}),d=S.pop(),G},this.compileAsync=function(v,U,V=null){let G=this.compile(v,U,V);return new Promise(F=>{function Q(){if(G.forEach(function(ce){ye.get(ce).currentProgram.isReady()&&G.delete(ce)}),G.size===0){F(v);return}setTimeout(Q,10)}Ue.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let je=null;function Kn(v){je&&je(v)}function Pn(){Li.stop()}function Ch(){Li.start()}let Li=new Of;Li.setAnimationLoop(Kn),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(v){je=v,te.setAnimationLoop(v),v===null?Li.stop():Li.start()},te.addEventListener("sessionstart",Pn),te.addEventListener("sessionend",Ch),this.render=function(v,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(U),U=te.getCamera()),v.isScene===!0&&v.onBeforeRender(M,v,U,P),d=Se.get(v,S.length),d.init(U),S.push(d),Z.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ve.setFromProjectionMatrix(Z,wn,U.reversedDepth),Y=this.localClippingEnabled,ze=ie.init(this.clippingPlanes,Y),m=X.get(v,T.length),m.init(),T.push(m),te.enabled===!0&&te.isPresenting===!0){let Q=M.xr.getDepthSensingMesh();Q!==null&&pc(Q,U,-1/0,M.sortObjects)}pc(v,U,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ne,re),Ge=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Ge&&Me.addToRenderList(m,v),this.info.render.frame++,ze===!0&&ie.beginShadows();let V=d.state.shadowsArray;ve.render(V,v,U),ze===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,F=m.transmissive;if(d.setupLights(),U.isArrayCamera){let Q=U.cameras;if(F.length>0)for(let ce=0,de=Q.length;ce<de;ce++){let he=Q[ce];Ph(G,F,v,he)}Ge&&Me.render(v);for(let ce=0,de=Q.length;ce<de;ce++){let he=Q[ce];Ih(m,v,he,he.viewport)}}else F.length>0&&Ph(G,F,v,U),Ge&&Me.render(v),Ih(m,v,U);P!==null&&I===0&&(Be.updateMultisampleRenderTarget(P),Be.updateRenderTargetMipmap(P)),v.isScene===!0&&v.onAfterRender(M,v,U),oe.resetDefaultState(),b=-1,y=null,S.pop(),S.length>0?(d=S[S.length-1],ze===!0&&ie.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function pc(v,U,V,G){if(v.visible===!1)return;if(v.layers.test(U.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(U);else if(v.isLight)d.pushLight(v),v.castShadow&&d.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Ve.intersectsSprite(v)){G&&Ce.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Z);let ce=O.update(v),de=v.material;de.visible&&m.push(v,ce,de,V,Ce.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Ve.intersectsObject(v))){let ce=O.update(v),de=v.material;if(G&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ce.copy(v.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Ce.copy(ce.boundingSphere.center)),Ce.applyMatrix4(v.matrixWorld).applyMatrix4(Z)),Array.isArray(de)){let he=ce.groups;for(let Re=0,Le=he.length;Re<Le;Re++){let we=he[Re],qe=de[we.materialIndex];qe&&qe.visible&&m.push(v,ce,qe,V,Ce.z,we)}}else de.visible&&m.push(v,ce,de,V,Ce.z,null)}}let Q=v.children;for(let ce=0,de=Q.length;ce<de;ce++)pc(Q[ce],U,V,G)}function Ih(v,U,V,G){let F=v.opaque,Q=v.transmissive,ce=v.transparent;d.setupLightsView(V),ze===!0&&ie.setGlobalState(M.clippingPlanes,V),G&&xe.viewport(R.copy(G)),F.length>0&&aa(F,U,V),Q.length>0&&aa(Q,U,V),ce.length>0&&aa(ce,U,V),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Ph(v,U,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[G.id]===void 0&&(d.state.transmissionRenderTarget[G.id]=new gn(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?Ai:In,minFilter:Cn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let Q=d.state.transmissionRenderTarget[G.id],ce=G.viewport||R;Q.setSize(ce.z*M.transmissionResolutionScale,ce.w*M.transmissionResolutionScale);let de=M.getRenderTarget(),he=M.getActiveCubeFace(),Re=M.getActiveMipmapLevel();M.setRenderTarget(Q),M.getClearColor(k),z=M.getClearAlpha(),z<1&&M.setClearColor(16777215,.5),M.clear(),Ge&&Me.render(V);let Le=M.toneMapping;M.toneMapping=li;let we=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),d.setupLightsView(G),ze===!0&&ie.setGlobalState(M.clippingPlanes,G),aa(v,V,G),Be.updateMultisampleRenderTarget(Q),Be.updateRenderTargetMipmap(Q),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let nt=0,yt=U.length;nt<yt;nt++){let lt=U[nt],st=lt.object,Ee=lt.geometry,mt=lt.material,Ze=lt.group;if(mt.side===Bt&&st.layers.test(G.layers)){let Qt=mt.side;mt.side=Ot,mt.needsUpdate=!0,Lh(st,V,G,Ee,mt,Ze),mt.side=Qt,mt.needsUpdate=!0,qe=!0}}qe===!0&&(Be.updateMultisampleRenderTarget(Q),Be.updateRenderTargetMipmap(Q))}M.setRenderTarget(de,he,Re),M.setClearColor(k,z),we!==void 0&&(G.viewport=we),M.toneMapping=Le}function aa(v,U,V){let G=U.isScene===!0?U.overrideMaterial:null;for(let F=0,Q=v.length;F<Q;F++){let ce=v[F],de=ce.object,he=ce.geometry,Re=ce.group,Le=ce.material;Le.allowOverride===!0&&G!==null&&(Le=G),de.layers.test(V.layers)&&Lh(de,U,V,he,Le,Re)}}function Lh(v,U,V,G,F,Q){v.onBeforeRender(M,U,V,G,F,Q),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),F.onBeforeRender(M,U,V,G,v,Q),F.transparent===!0&&F.side===Bt&&F.forceSinglePass===!1?(F.side=Ot,F.needsUpdate=!0,M.renderBufferDirect(V,U,G,F,v,Q),F.side=An,F.needsUpdate=!0,M.renderBufferDirect(V,U,G,F,v,Q),F.side=Bt):M.renderBufferDirect(V,U,G,F,v,Q),v.onAfterRender(M,U,V,G,F,Q)}function oa(v,U,V){U.isScene!==!0&&(U=me);let G=ye.get(v),F=d.state.lights,Q=d.state.shadowsArray,ce=F.state.version,de=q.getParameters(v,F.state,Q,U,V),he=q.getProgramCacheKey(de),Re=G.programs;G.environment=v.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(v.isMeshStandardMaterial?vt:Pt).get(v.envMap||G.environment),G.envMapRotation=G.environment!==null&&v.envMap===null?U.environmentRotation:v.envMapRotation,Re===void 0&&(v.addEventListener("dispose",K),Re=new Map,G.programs=Re);let Le=Re.get(he);if(Le!==void 0){if(G.currentProgram===Le&&G.lightsStateVersion===ce)return Nh(v,de),Le}else de.uniforms=q.getUniforms(v),v.onBeforeCompile(de,M),Le=q.acquireProgram(de,he),Re.set(he,Le),G.uniforms=de.uniforms;let we=G.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(we.clippingPlanes=ie.uniform),Nh(v,de),G.needsLights=Pd(v),G.lightsStateVersion=ce,G.needsLights&&(we.ambientLightColor.value=F.state.ambient,we.lightProbe.value=F.state.probe,we.directionalLights.value=F.state.directional,we.directionalLightShadows.value=F.state.directionalShadow,we.spotLights.value=F.state.spot,we.spotLightShadows.value=F.state.spotShadow,we.rectAreaLights.value=F.state.rectArea,we.ltc_1.value=F.state.rectAreaLTC1,we.ltc_2.value=F.state.rectAreaLTC2,we.pointLights.value=F.state.point,we.pointLightShadows.value=F.state.pointShadow,we.hemisphereLights.value=F.state.hemi,we.directionalShadowMap.value=F.state.directionalShadowMap,we.directionalShadowMatrix.value=F.state.directionalShadowMatrix,we.spotShadowMap.value=F.state.spotShadowMap,we.spotLightMatrix.value=F.state.spotLightMatrix,we.spotLightMap.value=F.state.spotLightMap,we.pointShadowMap.value=F.state.pointShadowMap,we.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Le,G.uniformsList=null,Le}function Dh(v){if(v.uniformsList===null){let U=v.currentProgram.getUniforms();v.uniformsList=Js.seqWithValue(U.seq,v.uniforms)}return v.uniformsList}function Nh(v,U){let V=ye.get(v);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Cd(v,U,V,G,F){U.isScene!==!0&&(U=me),Be.resetTextureUnits();let Q=U.fog,ce=G.isMeshStandardMaterial?U.environment:null,de=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ut,he=(G.isMeshStandardMaterial?vt:Pt).get(G.envMap||ce),Re=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Le=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),we=!!V.morphAttributes.position,qe=!!V.morphAttributes.normal,nt=!!V.morphAttributes.color,yt=li;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(yt=M.toneMapping);let lt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,st=lt!==void 0?lt.length:0,Ee=ye.get(G),mt=d.state.lights;if(ze===!0&&(Y===!0||v!==y)){let Wt=v===y&&G.id===b;ie.setState(G,v,Wt)}let Ze=!1;G.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==mt.state.version||Ee.outputColorSpace!==de||F.isBatchedMesh&&Ee.batching===!1||!F.isBatchedMesh&&Ee.batching===!0||F.isBatchedMesh&&Ee.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ee.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ee.instancing===!1||!F.isInstancedMesh&&Ee.instancing===!0||F.isSkinnedMesh&&Ee.skinning===!1||!F.isSkinnedMesh&&Ee.skinning===!0||F.isInstancedMesh&&Ee.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ee.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ee.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ee.instancingMorph===!1&&F.morphTexture!==null||Ee.envMap!==he||G.fog===!0&&Ee.fog!==Q||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==ie.numPlanes||Ee.numIntersection!==ie.numIntersection)||Ee.vertexAlphas!==Re||Ee.vertexTangents!==Le||Ee.morphTargets!==we||Ee.morphNormals!==qe||Ee.morphColors!==nt||Ee.toneMapping!==yt||Ee.morphTargetsCount!==st)&&(Ze=!0):(Ze=!0,Ee.__version=G.version);let Qt=Ee.currentProgram;Ze===!0&&(Qt=oa(G,U,F));let ps=!1,en=!1,lr=!1,gt=Qt.getUniforms(),un=Ee.uniforms;if(xe.useProgram(Qt.program)&&(ps=!0,en=!0,lr=!0),G.id!==b&&(b=G.id,en=!0),ps||y!==v){xe.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),gt.setValue(C,"projectionMatrix",v.projectionMatrix),gt.setValue(C,"viewMatrix",v.matrixWorldInverse);let Kt=gt.map.cameraPosition;Kt!==void 0&&Kt.setValue(C,ue.setFromMatrixPosition(v.matrixWorld)),Pe.logarithmicDepthBuffer&&gt.setValue(C,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&gt.setValue(C,"isOrthographic",v.isOrthographicCamera===!0),y!==v&&(y=v,en=!0,lr=!0)}if(F.isSkinnedMesh){gt.setOptional(C,F,"bindMatrix"),gt.setOptional(C,F,"bindMatrixInverse");let Wt=F.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),gt.setValue(C,"boneTexture",Wt.boneTexture,Be))}F.isBatchedMesh&&(gt.setOptional(C,F,"batchingTexture"),gt.setValue(C,"batchingTexture",F._matricesTexture,Be),gt.setOptional(C,F,"batchingIdTexture"),gt.setValue(C,"batchingIdTexture",F._indirectTexture,Be),gt.setOptional(C,F,"batchingColorTexture"),F._colorsTexture!==null&&gt.setValue(C,"batchingColorTexture",F._colorsTexture,Be));let fn=V.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&ee.update(F,V,Qt),(en||Ee.receiveShadow!==F.receiveShadow)&&(Ee.receiveShadow=F.receiveShadow,gt.setValue(C,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(un.envMap.value=he,un.flipEnvMap.value=he.isCubeTexture&&he.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(un.envMapIntensity.value=U.environmentIntensity),en&&(gt.setValue(C,"toneMappingExposure",M.toneMappingExposure),Ee.needsLights&&Id(un,lr),Q&&G.fog===!0&&$.refreshFogUniforms(un,Q),$.refreshMaterialUniforms(un,G,H,J,d.state.transmissionRenderTarget[v.id]),Js.upload(C,Dh(Ee),un,Be)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Js.upload(C,Dh(Ee),un,Be),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&gt.setValue(C,"center",F.center),gt.setValue(C,"modelViewMatrix",F.modelViewMatrix),gt.setValue(C,"normalMatrix",F.normalMatrix),gt.setValue(C,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Wt=G.uniformsGroups;for(let Kt=0,mc=Wt.length;Kt<mc;Kt++){let Di=Wt[Kt];Oe.update(Di,Qt),Oe.bind(Di,Qt)}}return Qt}function Id(v,U){v.ambientLightColor.needsUpdate=U,v.lightProbe.needsUpdate=U,v.directionalLights.needsUpdate=U,v.directionalLightShadows.needsUpdate=U,v.pointLights.needsUpdate=U,v.pointLightShadows.needsUpdate=U,v.spotLights.needsUpdate=U,v.spotLightShadows.needsUpdate=U,v.rectAreaLights.needsUpdate=U,v.hemisphereLights.needsUpdate=U}function Pd(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(v,U,V){let G=ye.get(v);G.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),ye.get(v.texture).__webglTexture=U,ye.get(v.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,U){let V=ye.get(v);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0};let Ld=C.createFramebuffer();this.setRenderTarget=function(v,U=0,V=0){P=v,A=U,I=V;let G=!0,F=null,Q=!1,ce=!1;if(v){let he=ye.get(v);if(he.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(C.FRAMEBUFFER,null),G=!1;else if(he.__webglFramebuffer===void 0)Be.setupRenderTarget(v);else if(he.__hasExternalTextures)Be.rebindTextures(v,ye.get(v.texture).__webglTexture,ye.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let we=v.depthTexture;if(he.__boundDepthTexture!==we){if(we!==null&&ye.has(we)&&(v.width!==we.image.width||v.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(v)}}let Re=v.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ce=!0);let Le=ye.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Le[U])?F=Le[U][V]:F=Le[U],Q=!0):v.samples>0&&Be.useMultisampledRTT(v)===!1?F=ye.get(v).__webglMultisampledFramebuffer:Array.isArray(Le)?F=Le[V]:F=Le,R.copy(v.viewport),L.copy(v.scissor),B=v.scissorTest}else R.copy(_e).multiplyScalar(H).floor(),L.copy(pe).multiplyScalar(H).floor(),B=$e;if(V!==0&&(F=Ld),xe.bindFramebuffer(C.FRAMEBUFFER,F)&&G&&xe.drawBuffers(v,F),xe.viewport(R),xe.scissor(L),xe.setScissorTest(B),Q){let he=ye.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,he.__webglTexture,V)}else if(ce){let he=U;for(let Re=0;Re<v.textures.length;Re++){let Le=ye.get(v.textures[Re]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Re,Le.__webglTexture,V,he)}}else if(v!==null&&V!==0){let he=ye.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,he.__webglTexture,V)}b=-1},this.readRenderTargetPixels=function(v,U,V,G,F,Q,ce,de=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=ye.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ce!==void 0&&(he=he[ce]),he){xe.bindFramebuffer(C.FRAMEBUFFER,he);try{let Re=v.textures[de],Le=Re.format,we=Re.type;if(!Pe.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(we)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=v.width-G&&V>=0&&V<=v.height-F&&(v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+de),C.readPixels(U,V,G,F,be.convert(Le),be.convert(we),Q))}finally{let Re=P!==null?ye.get(P).__webglFramebuffer:null;xe.bindFramebuffer(C.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(v,U,V,G,F,Q,ce,de=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=ye.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ce!==void 0&&(he=he[ce]),he)if(U>=0&&U<=v.width-G&&V>=0&&V<=v.height-F){xe.bindFramebuffer(C.FRAMEBUFFER,he);let Re=v.textures[de],Le=Re.format,we=Re.type;if(!Pe.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,qe),C.bufferData(C.PIXEL_PACK_BUFFER,Q.byteLength,C.STREAM_READ),v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+de),C.readPixels(U,V,G,F,be.convert(Le),be.convert(we),0);let nt=P!==null?ye.get(P).__webglFramebuffer:null;xe.bindFramebuffer(C.FRAMEBUFFER,nt);let yt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await hf(C,yt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,qe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Q),C.deleteBuffer(qe),C.deleteSync(yt),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,U=null,V=0){let G=Math.pow(2,-V),F=Math.floor(v.image.width*G),Q=Math.floor(v.image.height*G),ce=U!==null?U.x:0,de=U!==null?U.y:0;Be.setTexture2D(v,0),C.copyTexSubImage2D(C.TEXTURE_2D,V,0,0,ce,de,F,Q),xe.unbindTexture()};let Dd=C.createFramebuffer(),Nd=C.createFramebuffer();this.copyTextureToTexture=function(v,U,V=null,G=null,F=0,Q=null){Q===null&&(F!==0?(Ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=F,F=0):Q=0);let ce,de,he,Re,Le,we,qe,nt,yt,lt=v.isCompressedTexture?v.mipmaps[Q]:v.image;if(V!==null)ce=V.max.x-V.min.x,de=V.max.y-V.min.y,he=V.isBox3?V.max.z-V.min.z:1,Re=V.min.x,Le=V.min.y,we=V.isBox3?V.min.z:0;else{let fn=Math.pow(2,-F);ce=Math.floor(lt.width*fn),de=Math.floor(lt.height*fn),v.isDataArrayTexture?he=lt.depth:v.isData3DTexture?he=Math.floor(lt.depth*fn):he=1,Re=0,Le=0,we=0}G!==null?(qe=G.x,nt=G.y,yt=G.z):(qe=0,nt=0,yt=0);let st=be.convert(U.format),Ee=be.convert(U.type),mt;U.isData3DTexture?(Be.setTexture3D(U,0),mt=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Be.setTexture2DArray(U,0),mt=C.TEXTURE_2D_ARRAY):(Be.setTexture2D(U,0),mt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);let Ze=C.getParameter(C.UNPACK_ROW_LENGTH),Qt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),ps=C.getParameter(C.UNPACK_SKIP_PIXELS),en=C.getParameter(C.UNPACK_SKIP_ROWS),lr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,lt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,lt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Re),C.pixelStorei(C.UNPACK_SKIP_ROWS,Le),C.pixelStorei(C.UNPACK_SKIP_IMAGES,we);let gt=v.isDataArrayTexture||v.isData3DTexture,un=U.isDataArrayTexture||U.isData3DTexture;if(v.isDepthTexture){let fn=ye.get(v),Wt=ye.get(U),Kt=ye.get(fn.__renderTarget),mc=ye.get(Wt.__renderTarget);xe.bindFramebuffer(C.READ_FRAMEBUFFER,Kt.__webglFramebuffer),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,mc.__webglFramebuffer);for(let Di=0;Di<he;Di++)gt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ye.get(v).__webglTexture,F,we+Di),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ye.get(U).__webglTexture,Q,yt+Di)),C.blitFramebuffer(Re,Le,ce,de,qe,nt,ce,de,C.DEPTH_BUFFER_BIT,C.NEAREST);xe.bindFramebuffer(C.READ_FRAMEBUFFER,null),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(F!==0||v.isRenderTargetTexture||ye.has(v)){let fn=ye.get(v),Wt=ye.get(U);xe.bindFramebuffer(C.READ_FRAMEBUFFER,Dd),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,Nd);for(let Kt=0;Kt<he;Kt++)gt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,fn.__webglTexture,F,we+Kt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,fn.__webglTexture,F),un?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Wt.__webglTexture,Q,yt+Kt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Wt.__webglTexture,Q),F!==0?C.blitFramebuffer(Re,Le,ce,de,qe,nt,ce,de,C.COLOR_BUFFER_BIT,C.NEAREST):un?C.copyTexSubImage3D(mt,Q,qe,nt,yt+Kt,Re,Le,ce,de):C.copyTexSubImage2D(mt,Q,qe,nt,Re,Le,ce,de);xe.bindFramebuffer(C.READ_FRAMEBUFFER,null),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else un?v.isDataTexture||v.isData3DTexture?C.texSubImage3D(mt,Q,qe,nt,yt,ce,de,he,st,Ee,lt.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(mt,Q,qe,nt,yt,ce,de,he,st,lt.data):C.texSubImage3D(mt,Q,qe,nt,yt,ce,de,he,st,Ee,lt):v.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Q,qe,nt,ce,de,st,Ee,lt.data):v.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Q,qe,nt,lt.width,lt.height,st,lt.data):C.texSubImage2D(C.TEXTURE_2D,Q,qe,nt,ce,de,st,Ee,lt);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ze),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Qt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ps),C.pixelStorei(C.UNPACK_SKIP_ROWS,en),C.pixelStorei(C.UNPACK_SKIP_IMAGES,lr),Q===0&&U.generateMipmaps&&C.generateMipmap(mt),xe.unbindTexture()},this.initRenderTarget=function(v){ye.get(v).__webglFramebuffer===void 0&&Be.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Be.setTextureCube(v,0):v.isData3DTexture?Be.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Be.setTexture2DArray(v,0):Be.setTexture2D(v,0),xe.unbindTexture()},this.resetState=function(){A=0,I=0,P=null,xe.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};function Hf(s){let e=new Vr(16775659,9543611,1.73),t=new ji(16774364,1.78);t.position.set(6,9,3),s.add(e,t);function n(y,R=new ii({roughness:.71})){let L=new Xi(y,R,3500);return L.frustumCulled=!1,L.count=0,L.instanceMatrix.setUsage(xl),s.add(L),L}let i=n(new Zi(.5,10,7)),r=n(new Ti),a=n(new Or(.43,.52,1,9)),o=n(new Ki,new Yt({transparent:!0,opacity:.43,depthWrite:!1})),l=document.createElement("canvas");l.width=l.height=64;let c=l.getContext("2d"),h=c.createRadialGradient(32,32,1,32,32,32);h.addColorStop(0,"#010715"),h.addColorStop(.6,"#01071577"),h.addColorStop(1,"#01071500"),c.fillStyle=h,c.fillRect(0,0,64,64),o.material.map=new Yi(l);let u=new at,f=new at,p=new Te,g=new De,x=new N,m=new N(0,1,0);function d(y,R,L,B,k,z,W,J,H=0,ne=0){let re=y.count++;u.position.set(L,B,k),u.rotation.set(H,0,ne),u.scale.set(z,W,J),u.updateMatrix(),y.setMatrixAt(re,g.multiplyMatrices(f.matrix,u.matrix)),y.setColorAt(re,p.set(R))}function T(y,R,L,B,k,z,W,J){let H=a.count++;u.position.set((R+k)/2,(L+z)/2,(B+W)/2),x.set(k-R,z-L,W-B),u.scale.set(J,x.length()+J*.22,J),u.quaternion.setFromUnitVectors(m,x.normalize()),u.updateMatrix(),a.setMatrixAt(H,g.multiplyMatrices(f.matrix,u.matrix)),a.setColorAt(H,p.set(y))}function S(y,R,L,B,k=1){f.position.set(y,R,L),f.rotation.y=B,f.scale.setScalar(k),f.updateMatrix()}function M(y,R,L,B){d(r,y,R,.37,L,.41,.59,.264);for(let k of[-1,1]){d(r,2236969,R,.37,L+k*.132,.377,.58,.012),d(r,y,R,.37,L+k*.137,.354,.552,.014);for(let z=-2;z<=2;z++)d(r,y,R+.068*z,.37,L+k*.144,.018,.48,.01);d(a,1645352,R+k*.149,.041,L,.082,.083,.082),B&&d(a,9476011,R+.07*k,.763,L,.014,.216,.014)}d(r,2171179,R,B?.877:.683,L,.184,.034,.036),d(r,15787736,R+.08,.597,L-.15,.063,.129,.01)}let E=[2372939,15507576,2303026,14540250,15655113,8012608,5263964,4678006,11776162,2763568,4020302],A=[8401974,6976128,2374740,2696755,9265984,5202534];function I(y,R,L,B,k){let z=E[y%E.length],W=[1777705,4081752,2898e3,7891033][y%4],J=[12092260,14726036,14594198][y%3],H=y%4?2170141:4338217,ne=y%2,re=Math.sin(k),_e=.034*Math.cos(k*2),pe=.904+_e,$e=y%7===2;S(R,0,L,B,.935+y*17%13/100),d(o,1316897,0,.018,0,1.27,1.75,1,-Math.PI/2),d(i,W,0,pe,0,.347,.278,.225),d(a,z,0,pe+.275,-.012,.385-ne*.044,.481,.252,.043),d(i,z,0,pe+.458,-.026,.457-ne*.05,.165,.23),$e&&d(a,z,0,.89,0,.42,.426,.308),d(a,J,0,pe+.557,-.027,.111,.157,.116),d(i,J,0,pe+.71,-.05,.173,.233,.199),d(i,H,0,pe+.771,-.02,.194,.164,.216),d(i,H,0,pe+.708,.033,.178,.177,.119),ne&&d(i,H,0,pe+.61,.075,.195,.33,.12,-.31),d(i,J,0,pe+.691,-.146,.032,.047,.026);for(let Ve of[-1,1]){d(i,3351080,.036*Ve,pe+.724,-.14,.024,.009,.006),d(i,J,.085*Ve,pe+.694,-.027,.026,.047,.03);let ze=Ve*.088,Y=Ve*re*.292,Z=Math.max(0,Ve*Math.cos(k)),ue=.49+Z*.052,Ce=Y*.49-.065-Z*.111;T(W,ze,pe,0,ze,ue,Ce,.162),T(W,ze,ue,Ce,ze,.101+.143*Z,Y,.123),d(i,y%4===1?14211026:1447970,ze,.066+.146*Z,Y-.038,.12,.107,.271,Z*-.45);let me=Ve<0?-.205*re:.172,Ge=Ve*.233;T(z,Ve*(.178-ne*.021),pe+.442,-.027,Ge,pe+.168,me*.6,.122),T(z,Ge,pe+.168,me*.6,Ve*.264,pe-.051,me-.074,.097),d(i,J,Ve*.264,pe-.07,me-.074,.078,.132,.087)}y%3!==1&&(d(r,2369845,0,pe+.262,.149,.308,.41,.123),d(i,3290692,0,pe+.266,.193,.311,.41,.125)),y%4!==0&&M(A[y%6],.331,.19,!0)}let P=[];for(let y=0;y<12;y++){for(let R=0;R<3;R++)P.push([3,-192.5+y*35+R*1.5-1.5,58,-192.5+y*35+R*1.5-1.5,145]);P.push([3,-210,139+y*.38,210,139+y*.38]),P.push([3,-206,30+y*1.6,201,30+y*1.6]),P.push([1,-211,60+.5*y,210,60+.5*y]),P.push([4,-215,-17.5+y*.31,215,-17.5+y*.31]);for(let R of[2,3]){let L=R===2?-1:1;P.push([R,L*370,153.5+y*.34,L*517,153.5+y*.34]),P.push([R,L*370,501+y*.34,L*515,501+y*.34]),P.push([R,L*(291+y*.24),190,L*(291+y*.24),457])}}let b=[i,a,r,o];return function(R,L,B,k){for(let z of b)z.count=0;if(P.forEach(([z,W,J,H,ne],re)=>{if(R!==z)return;let _e=Math.hypot(H-W,ne-J),pe=(B*(1.15+re%6*.051)/_e+re*.618033)%2,$e=1-Math.abs(1-pe),Ve=W+(H-W)*$e,ze=J+(ne-J)*$e;Math.hypot(L.x-Ve,L.z-ze)>67||I(re,Ve,ze,Math.atan2(W-H,J-ne)+(pe>1?Math.PI:0),B*(4.38+.14*(re%6))+re*2)}),R===1&&!k){let z=Math.sin(B*.49)*.87;S(-125+3.77*Math.sin(z),.59,40+3.77*Math.cos(z),z),M(15500578,0,0,!1)}for(let z of b)z.instanceMatrix.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0)}}function zl(s,e){if(e===pl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ys||e===$r){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ys)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var jo=class extends On{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Yl(t)}),this.register(function(t){return new Kl(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new Jl(t)}),this.register(function(t){return new $l(t)}),this.register(function(t){return new jl(t)}),this.register(function(t){return new Ql(t)}),this.register(function(t){return new ql(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new Zl(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new Wl(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new oh(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=oi.extractUrlBase(e);a=oi.resolveURL(c,this.path)}else a=oi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Hs(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Yf){try{a[Xe.KHR_BINARY_GLTF]=new ch(e)}catch(u){i&&i(u);return}r=JSON.parse(a[Xe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new mh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Xe.KHR_MATERIALS_UNLIT:a[u]=new Xl;break;case Xe.KHR_DRACO_MESH_COMPRESSION:a[u]=new lh(r,this.dracoLoader);break;case Xe.KHR_TEXTURE_TRANSFORM:a[u]=new hh;break;case Xe.KHR_MESH_QUANTIZATION:a[u]=new uh;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function l3(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Xe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Wl=class{constructor(e){this.parser=e,this.name=Xe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Te(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Ut);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ji(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Wr(h),c.distance=u;break;case"spot":c=new Gr(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),zn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Xl=class{constructor(){this.name=Xe.KHR_MATERIALS_UNLIT}getMaterialType(){return Yt}extendParams(e,t,n){let i=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ut),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,wt))}return Promise.all(i)}},ql=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Yl=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new He(o,o)}return Promise.all(r)}},Kl=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Zl=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Jl=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Ut)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,wt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},$l=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},jl=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(o[0],o[1],o[2],Ut),Promise.all(r)}},Ql=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},eh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(o[0],o[1],o[2],Ut),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,wt)),Promise.all(r)}},th=class{constructor(e){this.parser=e,this.name=Xe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},nh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:$t}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},ih=class{constructor(e){this.parser=e,this.name=Xe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},sh=class{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},rh=class{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},ah=class{constructor(e){this.name=Xe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,f,i.mode,i.filter),p})})}else return null}},oh=class{constructor(e){this.name=Xe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==yn.TRIANGLES&&c.mode!==yn.TRIANGLE_STRIP&&c.mode!==yn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,p=[];for(let g of u){let x=new De,m=new N,d=new mn,T=new N(1,1,1),S=new Xi(g.geometry,g.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&d.fromBufferAttribute(l.ROTATION,M),l.SCALE&&T.fromBufferAttribute(l.SCALE,M),S.setMatrixAt(M,x.compose(m,d,T));for(let M in l)if(M==="_COLOR_0"){let E=l[M];S.instanceColor=new wi(E.array,E.itemSize,E.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,l[M]);at.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),p.push(S)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Yf="glTF",ea=12,Gf={JSON:1313821514,BIN:5130562},ch=class{constructor(e){this.name=Xe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ea),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Yf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ea,r=new DataView(e,ea),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Gf.JSON){let c=new Uint8Array(e,ea+a,o);this.content=n.decode(c)}else if(l===Gf.BIN){let c=ea+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},lh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Xe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=dh[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=dh[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],p=js[f.componentType];c[u]=p.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(p){for(let g in p.attributes){let x=p.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(p)},o,c,Ut,f)})})}},hh=class{constructor(){this.name=Xe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},uh=class{constructor(){this.name=Xe.KHR_MESH_QUANTIZATION}},Qo=class extends si{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,f=u*u,p=f*u,g=e*c,x=g-c,m=-2*p+3*f,d=p-f,T=1-m,S=d-f+u;for(let M=0;M!==o;M++){let E=a[x+M+o],A=a[x+M+l]*h,I=a[g+M+o],P=a[g+M]*h;r[M]=T*E+S*A+m*I+d*P}return r}},h3=new mn,fh=class extends Qo{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return h3.fromArray(r).normalize().toArray(r),r}},yn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wf={9728:Nt,9729:qt,9984:oo,9985:Gs,9986:ts,9987:Cn},Xf={33071:Ln,33648:Is,10497:Si},Vl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},dh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ri={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},u3={CUBICSPLINE:void 0,LINEAR:Hi,STEP:Vi},Hl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function f3(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ii({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:An})),s.DefaultMaterial}function os(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function zn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function d3(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function p3(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function m3(s){let e,t=s.extensions&&s.extensions[Xe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Gl(t.attributes):e=s.indices+":"+Gl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Gl(s.targets[n]);return e}function Gl(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ph(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function g3(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var x3=new De,mh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new l3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new zr(this.options.manager):this.textureLoader=new Xr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Hs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return os(r,o,i),zn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Xe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(oi.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Vl[i.type],o=js[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new bt(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Vl[i.type],c=js[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(p&&p!==u){let d=Math.floor(f/p),T="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,S=t.cache.get(T);S||(x=new c(o,d*p,i.count*p/h),S=new Fs(x,p/h),t.cache.add(T,S)),m=new Os(S,l,f%p/h,g)}else o===null?x=new c(i.count*l):x=new c(o,f,i.count*l),m=new bt(x,l,g);if(i.sparse!==void 0){let d=Vl.SCALAR,T=js[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,E=new T(a[1],S,i.sparse.count*d),A=new c(a[2],M,i.sparse.count*l);o!==null&&(m=new bt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let I=0,P=E.length;I<P;I++){let b=E[I];if(m.setX(b,A[I*l]),l>=2&&m.setY(b,A[I*l+1]),l>=3&&m.setZ(b,A[I*l+2]),l>=4&&m.setW(b,A[I*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Wf[f.magFilter]||qt,h.minFilter=Wf[f.minFilter]||Cn,h.wrapS=Xf[f.wrapS]||Si,h.wrapT=Xf[f.wrapT]||Si,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Nt&&h.minFilter!==qt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Et(x);m.needsUpdate=!0,f(m)}),t.load(oi.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),zn(u,a),u.userData.mimeType=a.mimeType||g3(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Xe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Xe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Xe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Vs,Jt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new zs,Jt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ii}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Xe.KHR_MATERIALS_UNLIT]){let u=i[Xe.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Te(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Ut),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,wt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Bt);let h=r.alphaMode||Hl.OPAQUE;if(h===Hl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Hl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Yt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new He(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Yt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Yt){let u=r.emissiveFactor;o.emissive=new Te().setRGB(u[0],u[1],u[2],Ut)}return r.emissiveTexture!==void 0&&a!==Yt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,wt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),zn(u,r),t.associations.set(u,{materials:e}),r.extensions&&os(i,u,r),u})}createUniqueName(e){let t=rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Xe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return qf(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=m3(c),u=i[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[Xe.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=qf(new St,c,t),i[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?f3(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let x=h[p],m=a[p],d,T=c[p];if(m.mode===yn.TRIANGLES||m.mode===yn.TRIANGLE_STRIP||m.mode===yn.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new Cr(x,T):new dt(x,T),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===yn.TRIANGLE_STRIP?d.geometry=zl(d.geometry,$r):m.mode===yn.TRIANGLE_FAN&&(d.geometry=zl(d.geometry,Ys));else if(m.mode===yn.LINES)d=new Lr(x,T);else if(m.mode===yn.LINE_STRIP)d=new qi(x,T);else if(m.mode===yn.LINE_LOOP)d=new Dr(x,T);else if(m.mode===yn.POINTS)d=new Nr(x,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&p3(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),zn(d,r),m.extensions&&os(i,d,m),t.assignFinalMaterial(d),u.push(d)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&os(i,u[0],r),u[0];let f=new sn;r.extensions&&os(i,f,r),t.associations.set(f,{meshes:e});for(let p=0,g=u.length;p<g;p++)f.add(u[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new _t(jr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new $i(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),zn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new De;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Pr(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let p=i.channels[u],g=i.samplers[p.sampler],x=p.target,m=x.node,d=i.parameters!==void 0?i.parameters[g.input]:g.input,T=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",d)),l.push(this.getDependency("accessor",T)),c.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],p=u[1],g=u[2],x=u[3],m=u[4],d=[];for(let S=0,M=f.length;S<M;S++){let E=f[S],A=p[S],I=g[S],P=x[S],b=m[S];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let y=n._createAnimationTracks(E,A,I,P,b);if(y)for(let R=0;R<y.length;R++)d.push(y[R])}let T=new kr(r,void 0,d);return zn(T,i),T})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,x3)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Bs:c.length>1?h=new sn:c.length===1?h=c[0]:h=new at,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),zn(h,r),r.extensions&&os(n,h,r),r.matrix!==void 0){let u=new De;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new sn;n.name&&(r.name=i.createUniqueName(n.name)),zn(r,n),n.extensions&&os(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,p]of i.associations)(f instanceof Jt||f instanceof Et)&&u.set(f,p);return h.traverse(f=>{let p=i.associations.get(f);p!=null&&u.set(f,p)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];Ri[r.path]===Ri.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(Ri[r.path]){case Ri.weights:c=Nn;break;case Ri.rotation:c=Un;break;case Ri.translation:case Ri.scale:c=Fn;break;default:switch(n.itemSize){case 1:c=Nn;break;case 2:case 3:default:c=Fn;break}break}let h=i.interpolation!==void 0?u3[i.interpolation]:Hi,u=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let g=new c(l[f]+"."+Ri[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ph(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Un?fh:Qo;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function y3(s,e,t){let n=e.attributes,i=new rn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),o.normalized){let h=ph(js[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new N,l=new N;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let x=ph(js[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Zt;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function qf(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=dh[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Ye.workingColorSpace!==Ut&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ye.workingColorSpace}" not supported.`),zn(s,e),y3(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?d3(s,e.targets,t):s})}var Vn={version:"T2Walk-2",surveyed:!1,axis:"x east, y south; floor local z zero",maps:{"1":[[[[268.74,-142.24],[268.7,-141.94],[268.88,-141.7],[298.01,-124.65],[299,-122.93],[299,564.6],[299.21,565.1],[299.66,565.47],[300,566.59],[300.08,572.85],[311.2,565.35],[312.33,565],[315.6,565],[315.88,564.88],[316,564.6],[316,563.12],[316.87,561.47],[359.49,532.35],[360.62,532],[535.6,532],[535.88,531.88],[536,531.6],[536,478.4],[535.88,478.12],[535.6,478],[360.62,478],[359.49,477.65],[316.87,448.53],[316,446.88],[316,217.12],[316.87,215.47],[359.49,186.35],[360.62,186],[535.6,186],[535.88,185.88],[536,185.6],[536,132.4],[535.88,132.12],[535.6,132],[360.62,132],[359.49,131.65],[316.87,102.53],[316,100.88],[316,-110.64],[316.47,-111.93],[317.66,-112.61],[319.42,-112.26],[319.66,-112.44],[413.34,-272.51],[415.06,-273.5],[530.6,-273.5],[530.88,-273.62],[531,-273.9],[531,-332.1],[530.88,-332.38],[530.6,-332.5],[380.62,-332.5],[379.81,-332.04],[268.74,-142.24]]],[[[-228,126],[-226.59,126.59],[-226,128],[-226,163.6],[-225.88,163.88],[-225.6,164],[-83,164],[-81.59,164.59],[-81,166],[-81,181.6],[-80.88,181.88],[-80.6,182],[80.6,182],[80.88,181.88],[81,181.6],[81,166],[81.59,164.59],[83,164],[225.6,164],[225.88,163.88],[226,163.6],[226,128],[226.59,126.59],[228,126],[247.6,126],[247.88,125.88],[248,125.6],[248,-17.6],[247.88,-17.88],[247.6,-18],[-247.6,-18],[-247.88,-17.88],[-248,-17.6],[-248,125.6],[-247.88,125.88],[-247.6,126],[-228,126]]],[[[-415.06,-273.5],[-413.34,-272.51],[-319.66,-112.44],[-319.42,-112.26],[-317.66,-112.61],[-316.47,-111.93],[-316,-110.64],[-316,100.88],[-316.87,102.53],[-359.49,131.65],[-360.62,132],[-535.6,132],[-535.88,132.12],[-536,132.4],[-536,185.6],[-535.88,185.88],[-535.6,186],[-360.62,186],[-359.49,186.35],[-316.87,215.47],[-316,217.12],[-316,446.88],[-316.87,448.53],[-359.49,477.65],[-360.62,478],[-535.6,478],[-535.88,478.12],[-536,478.4],[-536,531.6],[-535.88,531.88],[-535.6,532],[-360.62,532],[-359.49,532.35],[-316.87,561.47],[-316,563.12],[-316,564.6],[-315.88,564.88],[-315.6,565],[-312.33,565],[-311.2,565.35],[-300.08,572.85],[-300,566.59],[-299.66,565.47],[-299.21,565.1],[-299,564.6],[-299,-122.93],[-298.01,-124.65],[-268.88,-141.7],[-268.7,-141.94],[-268.74,-142.24],[-379.81,-332.04],[-380.62,-332.5],[-530.6,-332.5],[-530.88,-332.38],[-531,-332.1],[-531,-273.9],[-530.88,-273.62],[-530.6,-273.5],[-415.06,-273.5]]]],"2":[[[[-319.66,-112.44],[-319.42,-112.26],[-317.66,-112.61],[-316.47,-111.93],[-316,-110.64],[-316,100.88],[-316.87,102.53],[-359.49,131.65],[-360.62,132],[-535.6,132],[-535.88,132.12],[-536,132.4],[-536,185.6],[-535.88,185.88],[-535.6,186],[-360.62,186],[-359.49,186.35],[-316.87,215.47],[-316,217.12],[-316,446.88],[-316.87,448.53],[-359.49,477.65],[-360.62,478],[-535.6,478],[-535.88,478.12],[-536,478.4],[-536,531.6],[-535.88,531.88],[-535.6,532],[-360.62,532],[-359.49,532.35],[-316.87,561.47],[-316,563.12],[-316,565.6],[-315.88,565.88],[-315.6,566],[-310.86,566],[-309.73,566.35],[-300.3,572.79],[-300.08,572.85],[-300,572.63],[-300,568],[-299.41,566.59],[-298,566],[-284.4,566],[-284.12,565.88],[-284,565.6],[-284,78],[-283.41,76.59],[-282,76],[-224.4,76],[-224.12,75.88],[-224,75.6],[-224,-5],[-223.41,-6.41],[-222,-7],[-27,-7],[-25.59,-6.41],[-25,-5],[-25,54],[-25.59,55.41],[-27,56],[-97.6,56],[-97.88,56.12],[-98,56.4],[-98,82.6],[-97.88,82.88],[-97.6,83],[-66,83],[-64.59,83.59],[-64,85],[-64,143],[-64.59,144.41],[-66,145],[-104.6,145],[-104.88,145.12],[-105,145.4],[-105,163.6],[-104.88,163.88],[-104.6,164],[104.6,164],[104.88,163.88],[105,163.6],[105,145.4],[104.88,145.12],[104.6,145],[66,145],[64.59,144.41],[64,143],[64,85],[64.59,83.59],[66,83],[97.6,83],[97.88,82.88],[98,82.6],[98,56.4],[97.88,56.12],[97.6,56],[27,56],[25.59,55.41],[25,54],[25,-5],[25.59,-6.41],[27,-7],[222,-7],[223.41,-6.41],[224,-5],[224,75.6],[224.12,75.88],[224.4,76],[282,76],[283.41,76.59],[284,78],[284,565.6],[284.12,565.88],[284.4,566],[298,566],[299.41,566.59],[300,568],[300,572.63],[300.08,572.85],[300.3,572.79],[309.73,566.35],[310.86,566],[315.6,566],[315.88,565.88],[316,565.6],[316,563.12],[316.87,561.47],[359.49,532.35],[360.62,532],[535.6,532],[535.88,531.88],[536,531.6],[536,478.4],[535.88,478.12],[535.6,478],[360.62,478],[359.49,477.65],[316.87,448.53],[316,446.88],[316,217.12],[316.87,215.47],[359.49,186.35],[360.62,186],[535.6,186],[535.88,185.88],[536,185.6],[536,132.4],[535.88,132.12],[535.6,132],[360.62,132],[359.49,131.65],[316.87,102.53],[316,100.88],[316,-110.64],[316.47,-111.93],[317.66,-112.61],[319.42,-112.26],[319.66,-112.44],[413.34,-272.51],[415.06,-273.5],[530.6,-273.5],[530.88,-273.62],[531,-273.9],[531,-332.1],[530.88,-332.38],[530.6,-332.5],[380.62,-332.5],[379.81,-332.04],[277.96,-157.99],[276.23,-157],[-276.23,-157],[-277.96,-157.99],[-379.81,-332.04],[-380.62,-332.5],[-530.6,-332.5],[-530.88,-332.38],[-531,-332.1],[-531,-273.9],[-530.88,-273.62],[-530.6,-273.5],[-415.06,-273.5],[-413.34,-272.51],[-319.66,-112.44]],[[16,-28],[14.59,-28.59],[14,-30],[14,-117],[14.59,-118.41],[16,-119],[222,-119],[223.41,-118.41],[224,-117],[224,-30],[223.41,-28.59],[222,-28],[16,-28]],[[-52,85],[-51.41,83.59],[-50,83],[50,83],[51.41,83.59],[52,85],[52,143],[51.41,144.41],[50,145],[-50,145],[-51.41,144.41],[-52,143],[-52,85]],[[-16,-119],[-14.59,-118.41],[-14,-117],[-14,-30],[-14.59,-28.59],[-16,-28],[-222,-28],[-223.41,-28.59],[-224,-30],[-224,-117],[-223.41,-118.41],[-222,-119],[-16,-119]]]],"3":[[[[300.08,572.85],[309.73,566.35],[310.86,566],[315.6,566],[315.88,565.88],[316,565.6],[316,563.12],[316.87,561.47],[359.49,532.35],[360.62,532],[535.6,532],[535.88,531.88],[536,531.6],[536,478.4],[535.88,478.12],[535.6,478],[360.62,478],[359.49,477.65],[316.87,448.53],[316,446.88],[316,217.12],[316.87,215.47],[359.49,186.35],[360.62,186],[535.6,186],[535.88,185.88],[536,185.6],[536,132.4],[535.88,132.12],[535.6,132],[360.62,132],[359.49,131.65],[316.87,102.53],[316,100.88],[316,-110.64],[316.47,-111.93],[317.66,-112.61],[319.42,-112.26],[319.66,-112.44],[413.34,-272.51],[415.06,-273.5],[530.6,-273.5],[530.88,-273.62],[531,-273.9],[531,-332.1],[530.88,-332.38],[530.6,-332.5],[380.62,-332.5],[379.81,-332.04],[276.79,-155.99],[275.06,-155],[-315.6,-155],[-315.88,-154.88],[-316,-154.6],[-316,170.6],[-315.88,170.88],[-315.6,171],[-279.4,171],[-279.12,170.88],[-279,170.6],[-279,73],[-278.41,71.59],[-277,71],[-240,71],[-238.59,71.59],[-238,73],[-238,166.6],[-237.88,166.88],[-237.6,167],[237.6,167],[237.88,166.88],[238,166.6],[238,73],[238.59,71.59],[240,71],[282,71],[283.41,71.59],[284,73],[284,565.6],[284.12,565.88],[284.4,566],[298,566],[299.41,566.59],[300,568],[300.08,572.85]]]],"4":[[[[283.1,-157.99],[281.37,-157],[-305.6,-157],[-305.88,-156.88],[-306,-156.6],[-306,-142],[-306.59,-140.59],[-308,-140],[-309.6,-140],[-309.88,-139.88],[-310,-139.6],[-310,12.6],[-309.88,12.88],[-309.6,13],[-290,13],[-288.59,13.59],[-288,15],[-288,17.6],[-287.88,17.88],[-287.6,18],[248,18],[249.41,18.59],[250,20],[250,59.6],[250.12,59.88],[250.4,60],[309.6,60],[309.88,59.88],[310,59.6],[310,-111.35],[310.79,-112.94],[311.47,-113.46],[362.07,-199.77],[362.11,-200.07],[361.93,-200.32],[322.07,-223.68],[321.77,-223.72],[321.53,-223.54],[283.1,-157.99]],[[248,-119],[249.41,-118.41],[250,-117],[250,-34],[249.41,-32.59],[248,-32],[-273,-32],[-274.41,-32.59],[-275,-34],[-275,-117],[-274.41,-118.41],[-273,-119],[248,-119]]]]},obstacles:{"1":[[-520,-320,.873,.873,0],[-520,-288,.873,.873,0],[-520,160,.873,.873,0],[-520,480,.873,.873,0],[-520,512,.873,.873,0],[-488,-320,.873,.873,0],[-488,-288,.873,.873,0],[-488,160,.873,.873,0],[-488,480,.873,.873,0],[-488,512,.873,.873,0],[-456,-320,.873,.873,0],[-456,-288,.873,.873,0],[-456,160,.873,.873,0],[-456,480,.873,.873,0],[-456,512,.873,.873,0],[-424,-320,.873,.873,0],[-424,-288,.873,.873,0],[-424,480,.873,.873,0],[-424,512,.873,.873,0],[-392,-320,.873,.873,0],[-392,-288,.873,.873,0],[-392,-256,.873,.873,0],[-392,160,.873,.873,0],[-392,480,.873,.873,0],[-392,512,.873,.873,0],[-360,-288,.873,.873,0],[-360,-256,.873,.873,0],[-360,-224,.873,.873,0],[-360,-192,.873,.873,0],[-360,160,.873,.873,0],[-360,480,.873,.873,0],[-360,512,.873,.873,0],[-328,-224,.873,.873,0],[-328,-192,.873,.873,0],[-328,-160,.873,.873,0],[-328,128,.873,.873,0],[-328,160,.873,.873,0],[-328,192,.873,.873,0],[-328,480,.873,.873,0],[-328,512,.873,.873,0],[-328,544,.873,.873,0],[-296,-160,.873,.873,0],[-296,-128,.873,.873,0],[312,-192,.873,.873,0],[312,-160,.873,.873,0],[312,-128,.873,.873,0],[312,-96,.873,.873,0],[312,-64,.873,.873,0],[312,-32,.873,.873,0],[312,0,.873,.873,0],[312,32,.873,.873,0],[312,64,.873,.873,0],[312,96,.873,.873,0],[312,128,.873,.873,0],[312,160,.873,.873,0],[312,192,.873,.873,0],[312,224,.873,.873,0],[312,256,.873,.873,0],[312,288,.873,.873,0],[312,320,.873,.873,0],[312,352,.873,.873,0],[312,384,.873,.873,0],[312,416,.873,.873,0],[312,448,.873,.873,0],[312,480,.873,.873,0],[312,512,.873,.873,0],[312,544,.873,.873,0],[344,-256,.873,.873,0],[344,-224,.873,.873,0],[344,-192,.873,.873,0],[344,-160,.873,.873,0],[344,128,.873,.873,0],[344,160,.873,.873,0],[344,192,.873,.873,0],[344,480,.873,.873,0],[344,512,.873,.873,0],[376,-320,.873,.873,0],[376,-288,.873,.873,0],[376,-256,.873,.873,0],[376,-224,.873,.873,0],[376,160,.873,.873,0],[376,480,.873,.873,0],[376,512,.873,.873,0],[408,-320,.873,.873,0],[408,-288,.873,.873,0],[408,160,.873,.873,0],[408,480,.873,.873,0],[408,512,.873,.873,0],[440,-320,.873,.873,0],[440,-288,.873,.873,0],[440,160,.873,.873,0],[440,480,.873,.873,0],[440,512,.873,.873,0],[472,-320,.873,.873,0],[472,-288,.873,.873,0],[472,160,.873,.873,0],[472,480,.873,.873,0],[472,512,.873,.873,0],[504,-320,.873,.873,0],[504,-288,.873,.873,0],[504,160,.873,.873,0],[504,480,.873,.873,0],[504,512,.873,.873,0],[-35,68,5,3,0],[35,68,5,3,0],[-422,159,5,3,0],[422,159,5,3,0],[-436,149,5,1.2,0],[-439.3,149,.33,1.4,0],[-432.7,149,.33,1.4,0],[-441.8,154.6,3.78,.73,3.142],[-441.8,157.8,3.78,.73,3.142],[-430.2,154.6,3.78,.73,3.142],[-430.2,157.8,3.78,.73,3.142],[-472,149,5,1.2,0],[-475.3,149,.33,1.4,0],[-468.7,149,.33,1.4,0],[-477.8,154.6,3.78,.73,3.142],[-477.8,157.8,3.78,.73,3.142],[-466.2,154.6,3.78,.73,3.142],[-466.2,157.8,3.78,.73,3.142],[-508,149,5,1.2,0],[-511.3,149,.33,1.4,0],[-504.7,149,.33,1.4,0],[-513.8,154.6,3.78,.73,3.142],[-513.8,157.8,3.78,.73,3.142],[-502.2,154.6,3.78,.73,3.142],[-502.2,157.8,3.78,.73,3.142],[436,149,5,1.2,0],[432.7,149,.33,1.4,0],[439.3,149,.33,1.4,0],[430.2,154.6,3.78,.73,3.142],[430.2,157.8,3.78,.73,3.142],[441.8,154.6,3.78,.73,3.142],[441.8,157.8,3.78,.73,3.142],[472,149,5,1.2,0],[468.7,149,.33,1.4,0],[475.3,149,.33,1.4,0],[466.2,154.6,3.78,.73,3.142],[466.2,157.8,3.78,.73,3.142],[477.8,154.6,3.78,.73,3.142],[477.8,157.8,3.78,.73,3.142],[-205,23,9.08,43.13,0],[-205,-6,.912,.912,0],[-205,56,.912,.912,0],[-205,95,.912,.912,0],[-205,128,.912,.912,0],[-205,79,3.78,.73,0],[-208,79,1.083,1.083,0],[-205,119,15,7,3.142],[-185,23,9.08,43.13,0],[-185,-6,.912,.912,0],[-185,56,.912,.912,0],[-185,95,.912,.912,0],[-185,128,.912,.912,0],[-165,23,9.08,43.13,0],[-165,-6,.912,.912,0],[-165,56,.912,.912,0],[-165,95,.912,.912,0],[-165,128,.912,.912,0],[-145,23,9.08,43.13,0],[-145,-6,.912,.912,0],[-145,56,.912,.912,0],[-145,95,.912,.912,0],[-145,128,.912,.912,0],[-145,79,3.78,.73,0],[-148,79,1.083,1.083,0],[-145,119,15,7,3.142],[-125,23,9.08,43.13,0],[-125,-6,.912,.912,0],[-125,56,.912,.912,0],[-125,95,.912,.912,0],[-125,128,.912,.912,0],[-105,23,9.08,43.13,0],[-105,-6,.912,.912,0],[-105,56,.912,.912,0],[-105,95,.912,.912,0],[-105,128,.912,.912,0],[-85,23,9.08,43.13,0],[-85,-6,.912,.912,0],[-85,56,.912,.912,0],[-85,95,.912,.912,0],[-85,128,.912,.912,0],[-85,79,3.78,.73,0],[-88,79,1.083,1.083,0],[-85,119,15,7,3.142],[-65,23,9.08,43.13,0],[-65,-6,.912,.912,0],[-65,56,.912,.912,0],[-65,95,.912,.912,0],[-65,128,.912,.912,0],[-45,23,9.08,43.13,0],[-45,-6,.912,.912,0],[-45,56,.912,.912,0],[-45,95,.912,.912,0],[-45,128,.912,.912,0],[-25,23,9.08,43.13,0],[-25,-6,.912,.912,0],[-25,56,.912,.912,0],[-25,95,.912,.912,0],[-25,128,.912,.912,0],[-25,79,3.78,.73,0],[-28,79,1.083,1.083,0],[-25,119,15,7,3.142],[-5,23,9.08,43.13,0],[25,23,9.08,43.13,0],[25,-6,.912,.912,0],[25,56,.912,.912,0],[25,95,.912,.912,0],[25,128,.912,.912,0],[45,23,9.08,43.13,0],[45,-6,.912,.912,0],[45,56,.912,.912,0],[45,95,.912,.912,0],[45,128,.912,.912,0],[45,79,3.78,.73,0],[42,79,1.083,1.083,0],[45,119,15,7,3.142],[65,23,9.08,43.13,0],[65,-6,.912,.912,0],[65,56,.912,.912,0],[65,95,.912,.912,0],[65,128,.912,.912,0],[85,23,9.08,43.13,0],[85,-6,.912,.912,0],[85,56,.912,.912,0],[85,95,.912,.912,0],[85,128,.912,.912,0],[105,23,9.08,43.13,0],[105,-6,.912,.912,0],[105,56,.912,.912,0],[105,95,.912,.912,0],[105,128,.912,.912,0],[105,79,3.78,.73,0],[102,79,1.083,1.083,0],[105,119,15,7,3.142],[125,23,9.08,43.13,0],[125,-6,.912,.912,0],[125,56,.912,.912,0],[125,95,.912,.912,0],[125,128,.912,.912,0],[145,23,9.08,43.13,0],[145,-6,.912,.912,0],[145,56,.912,.912,0],[145,95,.912,.912,0],[145,128,.912,.912,0],[165,23,9.08,43.13,0],[165,-6,.912,.912,0],[165,56,.912,.912,0],[165,95,.912,.912,0],[165,128,.912,.912,0],[165,79,3.78,.73,0],[162,79,1.083,1.083,0],[165,119,15,7,3.142],[185,23,9.08,43.13,0],[185,-6,.912,.912,0],[185,56,.912,.912,0],[185,95,.912,.912,0],[185,128,.912,.912,0],[205,23,9.08,43.13,0],[205,-6,.912,.912,0],[205,56,.912,.912,0],[205,95,.912,.912,0],[205,128,.912,.912,0]],"2":[[-520,160,.873,.873,0],[-520,480,.873,.873,0],[-488,-320,.873,.873,0],[-488,-288,.873,.873,0],[-488,160,.873,.873,0],[-488,480,.873,.873,0],[-488,512,.873,.873,0],[-456,-288,.873,.873,0],[-456,160,.873,.873,0],[-456,512,.873,.873,0],[-424,-288,.873,.873,0],[-424,512,.873,.873,0],[-392,-288,.873,.873,0],[-392,-256,.873,.873,0],[-392,160,.873,.873,0],[-392,480,.873,.873,0],[-392,512,.873,.873,0],[-360,-288,.873,.873,0],[-360,-256,.873,.873,0],[-360,-224,.873,.873,0],[-360,-192,.873,.873,0],[-360,160,.873,.873,0],[-360,480,.873,.873,0],[-360,512,.873,.873,0],[-328,-224,.873,.873,0],[-328,-192,.873,.873,0],[-328,-160,.873,.873,0],[-328,128,.873,.873,0],[-328,160,.873,.873,0],[-328,192,.873,.873,0],[-328,480,.873,.873,0],[-328,512,.873,.873,0],[-328,544,.873,.873,0],[-296,-160,.873,.873,0],[-296,-128,.873,.873,0],[-296,-96,.873,.873,0],[-296,-64,.873,.873,0],[-296,-32,.873,.873,0],[-296,0,.873,.873,0],[-296,32,.873,.873,0],[-296,64,.873,.873,0],[-296,96,.873,.873,0],[-296,128,.873,.873,0],[-296,192,.873,.873,0],[-296,224,.873,.873,0],[-296,256,.873,.873,0],[-296,288,.873,.873,0],[-296,320,.873,.873,0],[-296,352,.873,.873,0],[-296,384,.873,.873,0],[-296,416,.873,.873,0],[-296,448,.873,.873,0],[-296,480,.873,.873,0],[-296,544,.873,.873,0],[-264,-128,.873,.873,0],[-264,-64,.873,.873,0],[-264,-32,.873,.873,0],[-264,0,.873,.873,0],[-264,32,.873,.873,0],[-264,64,.873,.873,0],[-232,-128,.873,.873,0],[-200,-128,.873,.873,0],[-168,-128,.873,.873,0],[-136,-128,.873,.873,0],[-104,-128,.873,.873,0],[-72,-128,.873,.873,0],[-40,-128,.873,.873,0],[-8,-128,.873,.873,0],[24,-128,.873,.873,0],[56,-128,.873,.873,0],[88,-128,.873,.873,0],[120,-128,.873,.873,0],[152,-128,.873,.873,0],[184,-128,.873,.873,0],[216,-128,.873,.873,0],[248,-128,.873,.873,0],[280,-128,.873,.873,0],[280,-96,.873,.873,0],[280,-64,.873,.873,0],[280,-32,.873,.873,0],[280,0,.873,.873,0],[280,32,.873,.873,0],[280,64,.873,.873,0],[312,-192,.873,.873,0],[312,-160,.873,.873,0],[312,-128,.873,.873,0],[312,-96,.873,.873,0],[312,-64,.873,.873,0],[312,-32,.873,.873,0],[312,0,.873,.873,0],[312,32,.873,.873,0],[312,64,.873,.873,0],[312,96,.873,.873,0],[312,128,.873,.873,0],[312,160,.873,.873,0],[312,192,.873,.873,0],[312,224,.873,.873,0],[312,256,.873,.873,0],[312,288,.873,.873,0],[312,320,.873,.873,0],[312,352,.873,.873,0],[312,384,.873,.873,0],[312,416,.873,.873,0],[312,448,.873,.873,0],[312,480,.873,.873,0],[312,512,.873,.873,0],[312,544,.873,.873,0],[344,-256,.873,.873,0],[344,-224,.873,.873,0],[344,-192,.873,.873,0],[344,-160,.873,.873,0],[344,128,.873,.873,0],[344,160,.873,.873,0],[344,192,.873,.873,0],[344,480,.873,.873,0],[344,512,.873,.873,0],[376,-320,.873,.873,0],[376,-288,.873,.873,0],[376,-256,.873,.873,0],[376,-224,.873,.873,0],[376,160,.873,.873,0],[376,480,.873,.873,0],[376,512,.873,.873,0],[408,-320,.873,.873,0],[408,-288,.873,.873,0],[408,160,.873,.873,0],[408,480,.873,.873,0],[408,512,.873,.873,0],[440,-320,.873,.873,0],[440,-288,.873,.873,0],[440,160,.873,.873,0],[440,480,.873,.873,0],[440,512,.873,.873,0],[472,-320,.873,.873,0],[472,-288,.873,.873,0],[472,160,.873,.873,0],[472,480,.873,.873,0],[472,512,.873,.873,0],[504,-320,.873,.873,0],[504,-288,.873,.873,0],[504,160,.873,.873,0],[504,480,.873,.873,0],[504,512,.873,.873,0],[-303,218,3,70,0],[-297,218,3,70,0],[-303,310,3,70,0],[-297,310,3,70,0],[-303,402,3,70,0],[-297,402,3,70,0],[297,218,3,70,0],[303,218,3,70,0],[297,310,3,70,0],[303,310,3,70,0],[297,402,3,70,0],[303,402,3,70,0],[-270,-102,5,3,0],[-35,68,5,3,0],[35,68,5,3,0],[-422,159,5,3,0],[-414,180,5,1.2,3.142],[-410.7,180,.33,1.4,3.142],[-417.3,180,.33,1.4,3.142],[-408.2,174.4,3.78,.73,6.283],[-408.2,171.2,3.78,.73,6.283],[-419.8,174.4,3.78,.73,6.283],[-419.8,171.2,3.78,.73,6.283],[-461,180,5,1.2,3.142],[-457.7,180,.33,1.4,3.142],[-464.3,180,.33,1.4,3.142],[-455.2,174.4,3.78,.73,6.283],[-455.2,171.2,3.78,.73,6.283],[-466.8,174.4,3.78,.73,6.283],[-466.8,171.2,3.78,.73,6.283],[-511,180,5,1.2,3.142],[-507.7,180,.33,1.4,3.142],[-514.3,180,.33,1.4,3.142],[-505.2,174.4,3.78,.73,6.283],[-505.2,171.2,3.78,.73,6.283],[-516.8,174.4,3.78,.73,6.283],[-516.8,171.2,3.78,.73,6.283],[-528,168,5,1.2,-1.571],[-528,171.3,.33,1.4,-1.571],[-528,164.7,.33,1.4,-1.571],[-522.4,173.8,3.78,.73,1.571],[-519.2,173.8,3.78,.73,1.571],[-522.4,162.2,3.78,.73,1.571],[-519.2,162.2,3.78,.73,1.571],[-528,152,5,1.2,-1.571],[-528,155.3,.33,1.4,-1.571],[-528,148.7,.33,1.4,-1.571],[-522.4,157.8,3.78,.73,1.571],[-519.2,157.8,3.78,.73,1.571],[-522.4,146.2,3.78,.73,1.571],[-519.2,146.2,3.78,.73,1.571],[-528,142,5,1.2,-1.571],[-528,145.3,.33,1.4,-1.571],[-528,138.7,.33,1.4,-1.571],[-522.4,147.8,3.78,.73,1.571],[-519.2,147.8,3.78,.73,1.571],[-522.4,136.2,3.78,.73,1.571],[-519.2,136.2,3.78,.73,1.571],[-509,138,5,1.2,0],[-512.3,138,.33,1.4,0],[-505.7,138,.33,1.4,0],[-514.8,143.6,3.78,.73,3.142],[-514.8,146.8,3.78,.73,3.142],[-503.2,143.6,3.78,.73,3.142],[-503.2,146.8,3.78,.73,3.142],[-459,138,5,1.2,0],[-462.3,138,.33,1.4,0],[-455.7,138,.33,1.4,0],[-464.8,143.6,3.78,.73,3.142],[-464.8,146.8,3.78,.73,3.142],[-453.2,143.6,3.78,.73,3.142],[-453.2,146.8,3.78,.73,3.142],[-412,138,5,1.2,0],[-415.3,138,.33,1.4,0],[-408.7,138,.33,1.4,0],[-417.8,143.6,3.78,.73,3.142],[-417.8,146.8,3.78,.73,3.142],[-406.2,143.6,3.78,.73,3.142],[-406.2,146.8,3.78,.73,3.142],[-373,138,5,1.2,0],[-376.3,138,.33,1.4,0],[-369.7,138,.33,1.4,0],[-378.8,143.6,3.78,.73,3.142],[-378.8,146.8,3.78,.73,3.142],[-367.2,143.6,3.78,.73,3.142],[-367.2,146.8,3.78,.73,3.142],[-421,526,5,1.2,3.142],[-417.7,526,.33,1.4,3.142],[-424.3,526,.33,1.4,3.142],[-415.2,520.4,3.78,.73,6.283],[-415.2,517.2,3.78,.73,6.283],[-426.8,520.4,3.78,.73,6.283],[-426.8,517.2,3.78,.73,6.283],[-457,526,5,1.2,3.142],[-453.7,526,.33,1.4,3.142],[-460.3,526,.33,1.4,3.142],[-451.2,520.4,3.78,.73,6.283],[-451.2,517.2,3.78,.73,6.283],[-462.8,520.4,3.78,.73,6.283],[-462.8,517.2,3.78,.73,6.283],[-507,526,5,1.2,3.142],[-503.7,526,.33,1.4,3.142],[-510.3,526,.33,1.4,3.142],[-501.2,520.4,3.78,.73,6.283],[-501.2,517.2,3.78,.73,6.283],[-512.8,520.4,3.78,.73,6.283],[-512.8,517.2,3.78,.73,6.283],[-526,511,5,1.2,-1.571],[-526,514.3,.33,1.4,-1.571],[-526,507.7,.33,1.4,-1.571],[-520.4,516.8,3.78,.73,1.571],[-517.2,516.8,3.78,.73,1.571],[-520.4,505.2,3.78,.73,1.571],[-517.2,505.2,3.78,.73,1.571],[-526,497,5,1.2,-1.571],[-526,500.3,.33,1.4,-1.571],[-526,493.7,.33,1.4,-1.571],[-520.4,502.8,3.78,.73,1.571],[-517.2,502.8,3.78,.73,1.571],[-520.4,491.2,3.78,.73,1.571],[-517.2,491.2,3.78,.73,1.571],[-509,484,5,1.2,0],[-512.3,484,.33,1.4,0],[-505.7,484,.33,1.4,0],[-514.8,489.6,3.78,.73,3.142],[-514.8,492.8,3.78,.73,3.142],[-503.2,489.6,3.78,.73,3.142],[-503.2,492.8,3.78,.73,3.142],[-464,484,5,1.2,0],[-467.3,484,.33,1.4,0],[-460.7,484,.33,1.4,0],[-469.8,489.6,3.78,.73,3.142],[-469.8,492.8,3.78,.73,3.142],[-458.2,489.6,3.78,.73,3.142],[-458.2,492.8,3.78,.73,3.142],[-425,484,5,1.2,0],[-428.3,484,.33,1.4,0],[-421.7,484,.33,1.4,0],[-430.8,489.6,3.78,.73,3.142],[-430.8,492.8,3.78,.73,3.142],[-419.2,489.6,3.78,.73,3.142],[-419.2,492.8,3.78,.73,3.142],[-370,484,5,1.2,0],[-373.3,484,.33,1.4,0],[-366.7,484,.33,1.4,0],[-375.8,489.6,3.78,.73,3.142],[-375.8,492.8,3.78,.73,3.142],[-364.2,489.6,3.78,.73,3.142],[-364.2,492.8,3.78,.73,3.142],[-202,-151,5,1.2,0],[-205.3,-151,.33,1.4,0],[-198.7,-151,.33,1.4,0],[-207.8,-145.4,3.78,.73,3.142],[-207.8,-142.2,3.78,.73,3.142],[-196.2,-145.4,3.78,.73,3.142],[-196.2,-142.2,3.78,.73,3.142],[-124,-151,5,1.2,0],[-127.3,-151,.33,1.4,0],[-120.7,-151,.33,1.4,0],[-129.8,-145.4,3.78,.73,3.142],[-129.8,-142.2,3.78,.73,3.142],[-118.2,-145.4,3.78,.73,3.142],[-118.2,-142.2,3.78,.73,3.142],[-61,-151,5,1.2,0],[-64.3,-151,.33,1.4,0],[-57.7,-151,.33,1.4,0],[-66.8,-145.4,3.78,.73,3.142],[-66.8,-142.2,3.78,.73,3.142],[-55.2,-145.4,3.78,.73,3.142],[-55.2,-142.2,3.78,.73,3.142],[61,-151,5,1.2,0],[57.7,-151,.33,1.4,0],[64.3,-151,.33,1.4,0],[55.2,-145.4,3.78,.73,3.142],[55.2,-142.2,3.78,.73,3.142],[66.8,-145.4,3.78,.73,3.142],[66.8,-142.2,3.78,.73,3.142],[124,-151,5,1.2,0],[120.7,-151,.33,1.4,0],[127.3,-151,.33,1.4,0],[118.2,-145.4,3.78,.73,3.142],[118.2,-142.2,3.78,.73,3.142],[129.8,-145.4,3.78,.73,3.142],[129.8,-142.2,3.78,.73,3.142],[202,-151,5,1.2,0],[198.7,-151,.33,1.4,0],[205.3,-151,.33,1.4,0],[196.2,-145.4,3.78,.73,3.142],[196.2,-142.2,3.78,.73,3.142],[207.8,-145.4,3.78,.73,3.142],[207.8,-142.2,3.78,.73,3.142],[-309,48,5,1.2,-1.571],[-309,51.3,.33,1.4,-1.571],[-309,44.7,.33,1.4,-1.571],[-303.4,53.8,3.78,.73,1.571],[-300.2,53.8,3.78,.73,1.571],[-303.4,42.2,3.78,.73,1.571],[-300.2,42.2,3.78,.73,1.571],[-309,9,5,1.2,-1.571],[-309,12.3,.33,1.4,-1.571],[-309,5.7,.33,1.4,-1.571],[-303.4,14.8,3.78,.73,1.571],[-300.2,14.8,3.78,.73,1.571],[-303.4,3.2,3.78,.73,1.571],[-300.2,3.2,3.78,.73,1.571],[-309,-31,5,1.2,-1.571],[-309,-27.7,.33,1.4,-1.571],[-309,-34.3,.33,1.4,-1.571],[-303.4,-25.2,3.78,.73,1.571],[-300.2,-25.2,3.78,.73,1.571],[-303.4,-36.8,3.78,.73,1.571],[-300.2,-36.8,3.78,.73,1.571],[-309,-73,5,1.2,-1.571],[-309,-69.7,.33,1.4,-1.571],[-309,-76.3,.33,1.4,-1.571],[-303.4,-67.2,3.78,.73,1.571],[-300.2,-67.2,3.78,.73,1.571],[-303.4,-78.8,3.78,.73,1.571],[-300.2,-78.8,3.78,.73,1.571],[-448,-282,5,1.2,3.142],[-444.7,-282,.33,1.4,3.142],[-451.3,-282,.33,1.4,3.142],[-442.2,-287.6,3.78,.73,6.283],[-442.2,-290.8,3.78,.73,6.283],[-453.8,-287.6,3.78,.73,6.283],[-453.8,-290.8,3.78,.73,6.283],[-501,-282,5,1.2,3.142],[-497.7,-282,.33,1.4,3.142],[-504.3,-282,.33,1.4,3.142],[-495.2,-287.6,3.78,.73,6.283],[-495.2,-290.8,3.78,.73,6.283],[-506.8,-287.6,3.78,.73,6.283],[-506.8,-290.8,3.78,.73,6.283],[-524,-288,5,1.2,-1.571],[-524,-284.7,.33,1.4,-1.571],[-524,-291.3,.33,1.4,-1.571],[-518.4,-282.2,3.78,.73,1.571],[-515.2,-282.2,3.78,.73,1.571],[-518.4,-293.8,3.78,.73,1.571],[-515.2,-293.8,3.78,.73,1.571],[-524,-298,5,1.2,-1.571],[-524,-294.7,.33,1.4,-1.571],[-524,-301.3,.33,1.4,-1.571],[-518.4,-292.2,3.78,.73,1.571],[-515.2,-292.2,3.78,.73,1.571],[-518.4,-303.8,3.78,.73,1.571],[-515.2,-303.8,3.78,.73,1.571],[-524,-309,5,1.2,-1.571],[-524,-305.7,.33,1.4,-1.571],[-524,-312.3,.33,1.4,-1.571],[-518.4,-303.2,3.78,.73,1.571],[-515.2,-303.2,3.78,.73,1.571],[-518.4,-314.8,3.78,.73,1.571],[-515.2,-314.8,3.78,.73,1.571],[-524,-320,5,1.2,-1.571],[-524,-316.7,.33,1.4,-1.571],[-524,-323.3,.33,1.4,-1.571],[-518.4,-314.2,3.78,.73,1.571],[-515.2,-314.2,3.78,.73,1.571],[-518.4,-325.8,3.78,.73,1.571],[-515.2,-325.8,3.78,.73,1.571],[-509,-325,5,1.2,0],[-512.3,-325,.33,1.4,0],[-505.7,-325,.33,1.4,0],[-514.8,-319.4,3.78,.73,3.142],[-514.8,-316.2,3.78,.73,3.142],[-503.2,-319.4,3.78,.73,3.142],[-503.2,-316.2,3.78,.73,3.142],[-464,-325,5,1.2,0],[-467.3,-325,.33,1.4,0],[-460.7,-325,.33,1.4,0],[-469.8,-319.4,3.78,.73,3.142],[-469.8,-316.2,3.78,.73,3.142],[-458.2,-319.4,3.78,.73,3.142],[-458.2,-316.2,3.78,.73,3.142],[-420,-325,5,1.2,0],[-423.3,-325,.33,1.4,0],[-416.7,-325,.33,1.4,0],[-425.8,-319.4,3.78,.73,3.142],[-425.8,-316.2,3.78,.73,3.142],[-414.2,-319.4,3.78,.73,3.142],[-414.2,-316.2,3.78,.73,3.142],[-398,-325,5,1.2,0],[-401.3,-325,.33,1.4,0],[-394.7,-325,.33,1.4,0],[-403.8,-319.4,3.78,.73,3.142],[-403.8,-316.2,3.78,.73,3.142],[-392.2,-319.4,3.78,.73,3.142],[-392.2,-316.2,3.78,.73,3.142],[-311,195,5,1.2,3.142],[-307.7,195,.33,1.4,3.142],[-314.3,195,.33,1.4,3.142],[-305.2,189.4,3.78,.73,6.283],[-305.2,186.2,3.78,.73,6.283],[-316.8,189.4,3.78,.73,6.283],[-316.8,186.2,3.78,.73,6.283],[-313,429,5,1.2,-1.571],[-313,432.3,.33,1.4,-1.571],[-313,425.7,.33,1.4,-1.571],[-307.4,434.8,3.78,.73,1.571],[-304.2,434.8,3.78,.73,1.571],[-307.4,423.2,3.78,.73,1.571],[-304.2,423.2,3.78,.73,1.571],[-348,-171,5,1.2,-1.571],[-348,-167.7,.33,1.4,-1.571],[-348,-174.3,.33,1.4,-1.571],[-342.4,-165.2,3.78,.73,1.571],[-339.2,-165.2,3.78,.73,1.571],[-342.4,-176.8,3.78,.73,1.571],[-339.2,-176.8,3.78,.73,1.571],[-373,-216,5,1.2,-1.571],[-373,-212.7,.33,1.4,-1.571],[-373,-219.3,.33,1.4,-1.571],[-367.4,-210.2,3.78,.73,1.571],[-364.2,-210.2,3.78,.73,1.571],[-367.4,-221.8,3.78,.73,1.571],[-364.2,-221.8,3.78,.73,1.571],[-373,-299,5,1.2,1.571],[-373,-302.3,.33,1.4,1.571],[-373,-295.7,.33,1.4,1.571],[-378.6,-304.8,3.78,.73,4.712],[-381.8,-304.8,3.78,.73,4.712],[-378.6,-293.2,3.78,.73,4.712],[-381.8,-293.2,3.78,.73,4.712],[-342,-252,5,1.2,1.571],[-342,-255.3,.33,1.4,1.571],[-342,-248.7,.33,1.4,1.571],[-347.6,-257.8,3.78,.73,4.712],[-350.8,-257.8,3.78,.73,4.712],[-347.6,-246.2,3.78,.73,4.712],[-350.8,-246.2,3.78,.73,4.712],[-306,-188,5,1.2,1.571],[-306,-191.3,.33,1.4,1.571],[-306,-184.7,.33,1.4,1.571],[-311.6,-193.8,3.78,.73,4.712],[-314.8,-193.8,3.78,.73,4.712],[-311.6,-182.2,3.78,.73,4.712],[-314.8,-182.2,3.78,.73,4.712],[-243,-124,15,7,3.142],[-161,-124,15,7,3.142],[-96,-124,15,7,3.142],[-25,-124,15,7,3.142],[-393,159,1.083,1.083,0],[-465,159,5,.61,0],[-505,159,1.083,1.083,0],[-350,159,15,7,-1.571],[-393,505,1.083,1.083,0],[-465,505,5,.61,0],[-505,505,1.083,1.083,0],[-350,505,15,7,-1.571],[-393,-303,1.083,1.083,0],[-465,-303,5,.61,0],[-505,-303,1.083,1.083,0],[-350,-235,15,7,-1.571],[350,159,15,7,1.571],[350,505,15,7,1.571],[350,-235,15,7,1.571],[-68,60,15,7,0],[71,60,15,7,0],[-9,-78,.931,.931,0],[9,-78,.931,.931,0],[-9,-40,.931,.931,0],[9,-40,.931,.931,0],[-9,0,.931,.931,0],[9,0,.931,.931,0],[-9,38,.931,.931,0],[9,38,.931,.931,0]],"3":[[-296,-128,.873,.873,0],[-296,-96,.873,.873,0],[-296,-64,.873,.873,0],[-296,-32,.873,.873,0],[-296,0,.873,.873,0],[-296,32,.873,.873,0],[-296,64,.873,.873,0],[-296,96,.873,.873,0],[-296,128,.873,.873,0],[-296,160,.873,.873,0],[-264,-128,.873,.873,0],[-264,-64,.873,.873,0],[-264,-32,.873,.873,0],[-264,0,.873,.873,0],[-264,32,.873,.873,0],[-264,64,.873,.873,0],[-232,-128,.873,.873,0],[-200,-128,.873,.873,0],[-168,-128,.873,.873,0],[-136,-128,.873,.873,0],[-104,-128,.873,.873,0],[-72,-128,.873,.873,0],[-40,-128,.873,.873,0],[-8,-128,.873,.873,0],[24,-128,.873,.873,0],[56,-128,.873,.873,0],[88,-128,.873,.873,0],[120,-128,.873,.873,0],[152,-128,.873,.873,0],[184,-128,.873,.873,0],[216,-128,.873,.873,0],[248,-128,.873,.873,0],[280,-128,.873,.873,0],[280,-96,.873,.873,0],[280,-64,.873,.873,0],[280,-32,.873,.873,0],[280,0,.873,.873,0],[280,32,.873,.873,0],[280,64,.873,.873,0],[312,-192,.873,.873,0],[312,-160,.873,.873,0],[312,-128,.873,.873,0],[312,-96,.873,.873,0],[312,-32,.873,.873,0],[312,0,.873,.873,0],[312,32,.873,.873,0],[312,64,.873,.873,0],[312,96,.873,.873,0],[312,128,.873,.873,0],[312,160,.873,.873,0],[312,192,.873,.873,0],[312,224,.873,.873,0],[312,256,.873,.873,0],[312,288,.873,.873,0],[312,320,.873,.873,0],[312,352,.873,.873,0],[312,384,.873,.873,0],[312,416,.873,.873,0],[312,448,.873,.873,0],[312,480,.873,.873,0],[312,512,.873,.873,0],[312,544,.873,.873,0],[344,-256,.873,.873,0],[344,-224,.873,.873,0],[344,-192,.873,.873,0],[344,-160,.873,.873,0],[344,128,.873,.873,0],[344,160,.873,.873,0],[344,192,.873,.873,0],[344,480,.873,.873,0],[344,512,.873,.873,0],[376,-288,.873,.873,0],[376,-256,.873,.873,0],[376,-224,.873,.873,0],[376,160,.873,.873,0],[376,480,.873,.873,0],[376,512,.873,.873,0],[408,-288,.873,.873,0],[408,160,.873,.873,0],[408,480,.873,.873,0],[408,512,.873,.873,0],[440,-320,.873,.873,0],[440,-288,.873,.873,0],[440,160,.873,.873,0],[440,480,.873,.873,0],[440,512,.873,.873,0],[472,160,.873,.873,0],[472,480,.873,.873,0],[472,512,.873,.873,0],[504,-288,.873,.873,0],[504,160,.873,.873,0],[504,512,.873,.873,0],[297,218,3,70,0],[303,218,3,70,0],[297,310,3,70,0],[303,310,3,70,0],[297,402,3,70,0],[303,402,3,70,0],[0,5,5,3,0],[-270,-102,5,3,0],[267,-102,5,3,0],[328,-185,5,3,0],[422,159,5,3,0],[391,180,5,1.2,3.142],[394.3,180,.33,1.4,3.142],[387.7,180,.33,1.4,3.142],[396.8,174.4,3.78,.73,6.283],[396.8,171.2,3.78,.73,6.283],[385.2,174.4,3.78,.73,6.283],[385.2,171.2,3.78,.73,6.283],[449,180,5,1.2,3.142],[452.3,180,.33,1.4,3.142],[445.7,180,.33,1.4,3.142],[454.8,174.4,3.78,.73,6.283],[454.8,171.2,3.78,.73,6.283],[443.2,174.4,3.78,.73,6.283],[443.2,171.2,3.78,.73,6.283],[503,180,5,1.2,3.142],[506.3,180,.33,1.4,3.142],[499.7,180,.33,1.4,3.142],[508.8,174.4,3.78,.73,6.283],[508.8,171.2,3.78,.73,6.283],[497.2,174.4,3.78,.73,6.283],[497.2,171.2,3.78,.73,6.283],[526,159,5,1.2,1.571],[526,155.7,.33,1.4,1.571],[526,162.3,.33,1.4,1.571],[520.4,153.2,3.78,.73,4.712],[517.2,153.2,3.78,.73,4.712],[520.4,164.8,3.78,.73,4.712],[517.2,164.8,3.78,.73,4.712],[503,138,5,1.2,0],[499.7,138,.33,1.4,0],[506.3,138,.33,1.4,0],[497.2,143.6,3.78,.73,3.142],[497.2,146.8,3.78,.73,3.142],[508.8,143.6,3.78,.73,3.142],[508.8,146.8,3.78,.73,3.142],[449,138,5,1.2,0],[445.7,138,.33,1.4,0],[452.3,138,.33,1.4,0],[443.2,143.6,3.78,.73,3.142],[443.2,146.8,3.78,.73,3.142],[454.8,143.6,3.78,.73,3.142],[454.8,146.8,3.78,.73,3.142],[391,138,5,1.2,0],[387.7,138,.33,1.4,0],[394.3,138,.33,1.4,0],[385.2,143.6,3.78,.73,3.142],[385.2,146.8,3.78,.73,3.142],[396.8,143.6,3.78,.73,3.142],[396.8,146.8,3.78,.73,3.142],[384,526,5,1.2,3.142],[387.3,526,.33,1.4,3.142],[380.7,526,.33,1.4,3.142],[389.8,520.4,3.78,.73,6.283],[389.8,517.2,3.78,.73,6.283],[378.2,520.4,3.78,.73,6.283],[378.2,517.2,3.78,.73,6.283],[426,526,5,1.2,3.142],[429.3,526,.33,1.4,3.142],[422.7,526,.33,1.4,3.142],[431.8,520.4,3.78,.73,6.283],[431.8,517.2,3.78,.73,6.283],[420.2,520.4,3.78,.73,6.283],[420.2,517.2,3.78,.73,6.283],[466,526,5,1.2,3.142],[469.3,526,.33,1.4,3.142],[462.7,526,.33,1.4,3.142],[471.8,520.4,3.78,.73,6.283],[471.8,517.2,3.78,.73,6.283],[460.2,520.4,3.78,.73,6.283],[460.2,517.2,3.78,.73,6.283],[503,526,5,1.2,3.142],[506.3,526,.33,1.4,3.142],[499.7,526,.33,1.4,3.142],[508.8,520.4,3.78,.73,6.283],[508.8,517.2,3.78,.73,6.283],[497.2,520.4,3.78,.73,6.283],[497.2,517.2,3.78,.73,6.283],[526,512,5,1.2,1.571],[526,508.7,.33,1.4,1.571],[526,515.3,.33,1.4,1.571],[520.4,506.2,3.78,.73,4.712],[517.2,506.2,3.78,.73,4.712],[520.4,517.8,3.78,.73,4.712],[517.2,517.8,3.78,.73,4.712],[526,498,5,1.2,1.571],[526,494.7,.33,1.4,1.571],[526,501.3,.33,1.4,1.571],[520.4,492.2,3.78,.73,4.712],[517.2,492.2,3.78,.73,4.712],[520.4,503.8,3.78,.73,4.712],[517.2,503.8,3.78,.73,4.712],[503,484,5,1.2,0],[499.7,484,.33,1.4,0],[506.3,484,.33,1.4,0],[497.2,489.6,3.78,.73,3.142],[497.2,492.8,3.78,.73,3.142],[508.8,489.6,3.78,.73,3.142],[508.8,492.8,3.78,.73,3.142],[452,484,5,1.2,0],[448.7,484,.33,1.4,0],[455.3,484,.33,1.4,0],[446.2,489.6,3.78,.73,3.142],[446.2,492.8,3.78,.73,3.142],[457.8,489.6,3.78,.73,3.142],[457.8,492.8,3.78,.73,3.142],[389,484,5,1.2,0],[385.7,484,.33,1.4,0],[392.3,484,.33,1.4,0],[383.2,489.6,3.78,.73,3.142],[383.2,492.8,3.78,.73,3.142],[394.8,489.6,3.78,.73,3.142],[394.8,492.8,3.78,.73,3.142],[309,18,5,1.2,1.571],[309,14.7,.33,1.4,1.571],[309,21.3,.33,1.4,1.571],[303.4,12.2,3.78,.73,4.712],[300.2,12.2,3.78,.73,4.712],[303.4,23.8,3.78,.73,4.712],[300.2,23.8,3.78,.73,4.712],[309,-17,5,1.2,1.571],[309,-20.3,.33,1.4,1.571],[309,-13.7,.33,1.4,1.571],[303.4,-22.8,3.78,.73,4.712],[300.2,-22.8,3.78,.73,4.712],[303.4,-11.2,3.78,.73,4.712],[300.2,-11.2,3.78,.73,4.712],[309,-56,5,1.2,1.571],[309,-59.3,.33,1.4,1.571],[309,-52.7,.33,1.4,1.571],[303.4,-61.8,3.78,.73,4.712],[300.2,-61.8,3.78,.73,4.712],[303.4,-50.2,3.78,.73,4.712],[300.2,-50.2,3.78,.73,4.712],[422,-282,5,1.2,3.142],[425.3,-282,.33,1.4,3.142],[418.7,-282,.33,1.4,3.142],[427.8,-287.6,3.78,.73,6.283],[427.8,-290.8,3.78,.73,6.283],[416.2,-287.6,3.78,.73,6.283],[416.2,-290.8,3.78,.73,6.283],[467,-282,5,1.2,3.142],[470.3,-282,.33,1.4,3.142],[463.7,-282,.33,1.4,3.142],[472.8,-287.6,3.78,.73,6.283],[472.8,-290.8,3.78,.73,6.283],[461.2,-287.6,3.78,.73,6.283],[461.2,-290.8,3.78,.73,6.283],[524,-290,5,1.2,1.571],[524,-293.3,.33,1.4,1.571],[524,-286.7,.33,1.4,1.571],[518.4,-295.8,3.78,.73,4.712],[515.2,-295.8,3.78,.73,4.712],[518.4,-284.2,3.78,.73,4.712],[515.2,-284.2,3.78,.73,4.712],[524,-302,5,1.2,1.571],[524,-305.3,.33,1.4,1.571],[524,-298.7,.33,1.4,1.571],[518.4,-307.8,3.78,.73,4.712],[515.2,-307.8,3.78,.73,4.712],[518.4,-296.2,3.78,.73,4.712],[515.2,-296.2,3.78,.73,4.712],[524,-315,5,1.2,1.571],[524,-318.3,.33,1.4,1.571],[524,-311.7,.33,1.4,1.571],[518.4,-320.8,3.78,.73,4.712],[518.4,-309.2,3.78,.73,4.712],[515.2,-309.2,3.78,.73,4.712],[511,-323,5,1.2,0],[507.7,-323,.33,1.4,0],[514.3,-323,.33,1.4,0],[505.2,-317.4,3.78,.73,3.142],[505.2,-314.2,3.78,.73,3.142],[516.8,-317.4,3.78,.73,3.142],[516.8,-314.2,3.78,.73,3.142],[489,-325,5,1.2,0],[485.7,-325,.33,1.4,0],[492.3,-325,.33,1.4,0],[483.2,-319.4,3.78,.73,3.142],[483.2,-316.2,3.78,.73,3.142],[494.8,-319.4,3.78,.73,3.142],[494.8,-316.2,3.78,.73,3.142],[467,-325,5,1.2,0],[463.7,-325,.33,1.4,0],[470.3,-325,.33,1.4,0],[461.2,-319.4,3.78,.73,3.142],[461.2,-316.2,3.78,.73,3.142],[472.8,-319.4,3.78,.73,3.142],[472.8,-316.2,3.78,.73,3.142],[429,-325,5,1.2,0],[425.7,-325,.33,1.4,0],[432.3,-325,.33,1.4,0],[423.2,-319.4,3.78,.73,3.142],[423.2,-316.2,3.78,.73,3.142],[434.8,-319.4,3.78,.73,3.142],[434.8,-316.2,3.78,.73,3.142],[400,-325,5,1.2,0],[396.7,-325,.33,1.4,0],[403.3,-325,.33,1.4,0],[394.2,-319.4,3.78,.73,3.142],[394.2,-316.2,3.78,.73,3.142],[405.8,-319.4,3.78,.73,3.142],[405.8,-316.2,3.78,.73,3.142],[380,-314,5,1.2,-1.571],[380,-310.7,.33,1.4,-1.571],[380,-317.3,.33,1.4,-1.571],[385.6,-308.2,3.78,.73,1.571],[388.8,-308.2,3.78,.73,1.571],[385.6,-319.8,3.78,.73,1.571],[388.8,-319.8,3.78,.73,1.571],[-210,69,1.911,1.911,0],[-210,122,1.911,1.911,0],[-175,69,1.911,1.911,0],[-175,122,1.911,1.911,0],[-140,69,1.911,1.911,0],[-140,122,1.911,1.911,0],[-105,69,1.911,1.911,0],[-105,122,1.911,1.911,0],[-70,69,1.911,1.911,0],[-70,122,1.911,1.911,0],[-35,69,1.911,1.911,0],[-35,122,1.911,1.911,0],[0,69,1.911,1.911,0],[0,122,1.911,1.911,0],[35,69,1.911,1.911,0],[35,122,1.911,1.911,0],[70,69,1.911,1.911,0],[70,122,1.911,1.911,0],[105,69,1.911,1.911,0],[105,122,1.911,1.911,0],[140,69,1.911,1.911,0],[140,122,1.911,1.911,0],[175,69,1.911,1.911,0],[175,122,1.911,1.911,0],[210,69,1.911,1.911,0],[210,122,1.911,1.911,0],[-228,-83,1.086,1.086,0],[-228,-24,1.086,1.086,0],[-228,11,1.086,1.086,0],[-228,148,1.63,1.63,0],[-180,-83,1.086,1.086,0],[-180,-24,1.086,1.086,0],[-180,11,1.086,1.086,0],[-180,148,1.63,1.63,0],[-138,-83,1.086,1.086,0],[-138,-24,1.086,1.086,0],[-138,11,1.086,1.086,0],[-138,148,1.63,1.63,0],[-89,-83,1.086,1.086,0],[-89,-24,1.086,1.086,0],[-89,11,1.086,1.086,0],[-89,148,1.63,1.63,0],[-37,-83,1.086,1.086,0],[-37,-24,1.086,1.086,0],[-37,11,1.086,1.086,0],[-37,148,1.63,1.63,0],[37,-83,1.086,1.086,0],[37,-24,1.086,1.086,0],[37,11,1.086,1.086,0],[37,148,1.63,1.63,0],[89,-83,1.086,1.086,0],[89,-24,1.086,1.086,0],[89,11,1.086,1.086,0],[89,148,1.63,1.63,0],[138,-83,1.086,1.086,0],[138,-24,1.086,1.086,0],[138,11,1.086,1.086,0],[138,148,1.63,1.63,0],[180,-83,1.086,1.086,0],[180,-24,1.086,1.086,0],[180,11,1.086,1.086,0],[180,148,1.63,1.63,0],[228,-83,1.086,1.086,0],[228,-24,1.086,1.086,0],[228,11,1.086,1.086,0],[228,148,1.63,1.63,0],[-210,94.5,10.4,65.6,0],[-202.9,112,.14,14,0],[-200.9,112,.14,14,0],[-198.9,112,.14,14,0],[-202.4,81,.14,13,0],[-199.7,81,.14,13,0],[-217.1,112,.14,14,0],[-219.1,112,.14,14,0],[-221.1,112,.14,14,0],[-217.6,81,.14,13,0],[-220.3,81,.14,13,0],[-211.95,129.5,.78,.85,0],[-210.65,129.5,.78,.85,0],[-209.35,129.5,.78,.85,0],[-208.05,129.5,.78,.85,0],[-214.9,129.45,1.178,1.178,0],[-205.1,129.45,1.178,1.178,0],[-210,60,5,.61,0],[-175,94.5,10.4,65.6,0],[-167.9,112,.14,14,0],[-165.9,112,.14,14,0],[-163.9,112,.14,14,0],[-167.4,81,.14,13,0],[-164.7,81,.14,13,0],[-182.1,112,.14,14,0],[-184.1,112,.14,14,0],[-186.1,112,.14,14,0],[-182.6,81,.14,13,0],[-185.3,81,.14,13,0],[-176.95,129.5,.78,.85,0],[-175.65,129.5,.78,.85,0],[-174.35,129.5,.78,.85,0],[-173.05,129.5,.78,.85,0],[-179.9,129.45,1.178,1.178,0],[-170.1,129.45,1.178,1.178,0],[-140,94.5,10.4,65.6,0],[-132.9,112,.14,14,0],[-130.9,112,.14,14,0],[-128.9,112,.14,14,0],[-132.4,81,.14,13,0],[-129.7,81,.14,13,0],[-147.1,112,.14,14,0],[-149.1,112,.14,14,0],[-151.1,112,.14,14,0],[-147.6,81,.14,13,0],[-150.3,81,.14,13,0],[-141.95,129.5,.78,.85,0],[-140.65,129.5,.78,.85,0],[-139.35,129.5,.78,.85,0],[-138.05,129.5,.78,.85,0],[-144.9,129.45,1.178,1.178,0],[-135.1,129.45,1.178,1.178,0],[-140,60,5,.61,0],[-105,94.5,10.4,65.6,0],[-97.9,112,.14,14,0],[-95.9,112,.14,14,0],[-93.9,112,.14,14,0],[-97.4,81,.14,13,0],[-94.7,81,.14,13,0],[-112.1,112,.14,14,0],[-114.1,112,.14,14,0],[-116.1,112,.14,14,0],[-112.6,81,.14,13,0],[-115.3,81,.14,13,0],[-106.95,129.5,.78,.85,0],[-105.65,129.5,.78,.85,0],[-104.35,129.5,.78,.85,0],[-103.05,129.5,.78,.85,0],[-109.9,129.45,1.178,1.178,0],[-100.1,129.45,1.178,1.178,0],[-70,94.5,10.4,65.6,0],[-62.9,112,.14,14,0],[-60.9,112,.14,14,0],[-58.9,112,.14,14,0],[-62.4,81,.14,13,0],[-59.7,81,.14,13,0],[-77.1,112,.14,14,0],[-79.1,112,.14,14,0],[-81.1,112,.14,14,0],[-77.6,81,.14,13,0],[-80.3,81,.14,13,0],[-71.95,129.5,.78,.85,0],[-70.65,129.5,.78,.85,0],[-69.35,129.5,.78,.85,0],[-68.05,129.5,.78,.85,0],[-74.9,129.45,1.178,1.178,0],[-65.1,129.45,1.178,1.178,0],[-70,60,5,.61,0],[-35,94.5,10.4,65.6,0],[-27.9,112,.14,14,0],[-25.9,112,.14,14,0],[-23.9,112,.14,14,0],[-27.4,81,.14,13,0],[-24.7,81,.14,13,0],[-42.1,112,.14,14,0],[-44.1,112,.14,14,0],[-46.1,112,.14,14,0],[-42.6,81,.14,13,0],[-45.3,81,.14,13,0],[-36.95,129.5,.78,.85,0],[-35.65,129.5,.78,.85,0],[-34.35,129.5,.78,.85,0],[-33.05,129.5,.78,.85,0],[-39.9,129.45,1.178,1.178,0],[-30.1,129.45,1.178,1.178,0],[0,94.5,10.4,65.6,0],[7.1,112,.14,14,0],[9.1,112,.14,14,0],[11.1,112,.14,14,0],[7.6,81,.14,13,0],[10.3,81,.14,13,0],[-7.1,112,.14,14,0],[-9.1,112,.14,14,0],[-11.1,112,.14,14,0],[-7.6,81,.14,13,0],[-10.3,81,.14,13,0],[-1.95,129.5,.78,.85,0],[-.65,129.5,.78,.85,0],[.65,129.5,.78,.85,0],[1.95,129.5,.78,.85,0],[-4.9,129.45,1.178,1.178,0],[4.9,129.45,1.178,1.178,0],[0,60,5,.61,0],[35,94.5,10.4,65.6,0],[42.1,112,.14,14,0],[44.1,112,.14,14,0],[46.1,112,.14,14,0],[42.6,81,.14,13,0],[45.3,81,.14,13,0],[27.9,112,.14,14,0],[25.9,112,.14,14,0],[23.9,112,.14,14,0],[27.4,81,.14,13,0],[24.7,81,.14,13,0],[33.05,129.5,.78,.85,0],[34.35,129.5,.78,.85,0],[35.65,129.5,.78,.85,0],[36.95,129.5,.78,.85,0],[30.1,129.45,1.178,1.178,0],[39.9,129.45,1.178,1.178,0],[70,94.5,10.4,65.6,0],[77.1,112,.14,14,0],[79.1,112,.14,14,0],[81.1,112,.14,14,0],[77.6,81,.14,13,0],[80.3,81,.14,13,0],[62.9,112,.14,14,0],[60.9,112,.14,14,0],[58.9,112,.14,14,0],[62.4,81,.14,13,0],[59.7,81,.14,13,0],[68.05,129.5,.78,.85,0],[69.35,129.5,.78,.85,0],[70.65,129.5,.78,.85,0],[71.95,129.5,.78,.85,0],[65.1,129.45,1.178,1.178,0],[74.9,129.45,1.178,1.178,0],[70,60,5,.61,0],[105,94.5,10.4,65.6,0],[112.1,112,.14,14,0],[114.1,112,.14,14,0],[116.1,112,.14,14,0],[112.6,81,.14,13,0],[115.3,81,.14,13,0],[97.9,112,.14,14,0],[95.9,112,.14,14,0],[93.9,112,.14,14,0],[97.4,81,.14,13,0],[94.7,81,.14,13,0],[103.05,129.5,.78,.85,0],[104.35,129.5,.78,.85,0],[105.65,129.5,.78,.85,0],[106.95,129.5,.78,.85,0],[100.1,129.45,1.178,1.178,0],[109.9,129.45,1.178,1.178,0],[140,94.5,10.4,65.6,0],[147.1,112,.14,14,0],[149.1,112,.14,14,0],[151.1,112,.14,14,0],[147.6,81,.14,13,0],[150.3,81,.14,13,0],[132.9,112,.14,14,0],[130.9,112,.14,14,0],[128.9,112,.14,14,0],[132.4,81,.14,13,0],[129.7,81,.14,13,0],[138.05,129.5,.78,.85,0],[139.35,129.5,.78,.85,0],[140.65,129.5,.78,.85,0],[141.95,129.5,.78,.85,0],[135.1,129.45,1.178,1.178,0],[144.9,129.45,1.178,1.178,0],[140,60,5,.61,0],[175,94.5,10.4,65.6,0],[182.1,112,.14,14,0],[184.1,112,.14,14,0],[186.1,112,.14,14,0],[182.6,81,.14,13,0],[185.3,81,.14,13,0],[167.9,112,.14,14,0],[165.9,112,.14,14,0],[163.9,112,.14,14,0],[167.4,81,.14,13,0],[164.7,81,.14,13,0],[173.05,129.5,.78,.85,0],[174.35,129.5,.78,.85,0],[175.65,129.5,.78,.85,0],[176.95,129.5,.78,.85,0],[170.1,129.45,1.178,1.178,0],[179.9,129.45,1.178,1.178,0],[210,94.5,10.4,65.6,0],[217.1,112,.14,14,0],[219.1,112,.14,14,0],[221.1,112,.14,14,0],[217.6,81,.14,13,0],[220.3,81,.14,13,0],[202.9,112,.14,14,0],[200.9,112,.14,14,0],[198.9,112,.14,14,0],[202.4,81,.14,13,0],[199.7,81,.14,13,0],[208.05,129.5,.78,.85,0],[209.35,129.5,.78,.85,0],[210.65,129.5,.78,.85,0],[211.95,129.5,.78,.85,0],[205.1,129.45,1.178,1.178,0],[214.9,129.45,1.178,1.178,0],[210,60,5,.61,0],[-224,166,10,.32,0],[-153,166,10,.32,0],[-118,166,10,.32,0],[-49,166,10,.32,0],[-14,166,10,.32,0],[58,166,10,.32,0],[93,166,10,.32,0],[198,166,10,.32,0],[-185.5,154,5,.61,0],[-113.5,154,5,.61,0],[-29.5,154,5,.61,0],[44.5,154,5,.61,0],[128.5,154,5,.61,0],[200.5,154,5,.61,0],[-210,21,15,7,0],[-175,21,15,7,0],[-140,21,15,7,0],[-70,21,15,7,0],[70,21,15,7,0],[105,21,15,7,0],[175,21,15,7,0],[210,21,15,7,0],[-11,25,5.04,.73,0],[-7.6,25,1.083,1.083,0],[-23,25,5.04,.73,0],[-19.6,25,1.083,1.083,0],[-35,25,5.04,.73,0],[-31.6,25,1.083,1.083,0],[11,25,5.04,.73,0],[14.4,25,1.083,1.083,0],[23,25,5.04,.73,0],[26.4,25,1.083,1.083,0],[35,25,5.04,.73,0],[38.4,25,1.083,1.083,0],[-134.38,-45,.23,.91,0],[-132.62,-45,.23,.91,0],[-131.41,-45,1.601,6,0],[-131.95,-36,.14,9,0],[-129.88,-45,.23,.91,0],[-128.12,-45,.23,.91,0],[-126.91,-45,1.601,6,0],[-127.45,-36,.14,9,0],[-125.38,-45,.23,.91,0],[-123.62,-45,.23,.91,0],[-122.41,-45,1.601,6,0],[-122.95,-36,.14,9,0],[-120.88,-45,.23,.91,0],[-119.12,-45,.23,.91,0],[-117.91,-45,1.601,6,0],[-118.45,-36,.14,9,0],[-116.38,-45,.23,.91,0],[-114.62,-45,.23,.91,0],[-113.41,-45,1.601,6,0],[-113.95,-36,.14,9,0],[-111.88,-45,.23,.91,0],[-110.12,-45,.23,.91,0],[-108.91,-45,1.601,6,0],[-109.45,-36,.14,9,0],[-107.38,-45,.23,.91,0],[-105.62,-45,.23,.91,0],[-104.41,-45,1.601,6,0],[-104.95,-36,.14,9,0],[-102.88,-45,.23,.91,0],[-101.12,-45,.23,.91,0],[-99.91,-45,1.601,6,0],[-100.45,-36,.14,9,0],[-98.38,-45,.23,.91,0],[-96.62,-45,.23,.91,0],[-95.41,-45,1.601,6,0],[-95.95,-36,.14,9,0],[-93.88,-45,.23,.91,0],[-92.12,-45,.23,.91,0],[-90.91,-45,1.601,6,0],[-91.45,-36,.14,9,0],[-89.38,-45,.23,.91,0],[-87.62,-45,.23,.91,0],[-86.41,-45,1.601,6,0],[-86.95,-36,.14,9,0],[115.62,-45,.23,.91,0],[117.38,-45,.23,.91,0],[118.59,-45,1.601,6,0],[118.05,-36,.14,9,0],[120.12,-45,.23,.91,0],[121.88,-45,.23,.91,0],[123.09,-45,1.601,6,0],[122.55,-36,.14,9,0],[124.62,-45,.23,.91,0],[126.38,-45,.23,.91,0],[127.59,-45,1.601,6,0],[127.05,-36,.14,9,0],[129.12,-45,.23,.91,0],[130.88,-45,.23,.91,0],[132.09,-45,1.601,6,0],[131.55,-36,.14,9,0],[133.62,-45,.23,.91,0],[135.38,-45,.23,.91,0],[136.59,-45,1.601,6,0],[136.05,-36,.14,9,0],[138.12,-45,.23,.91,0],[139.88,-45,.23,.91,0],[141.09,-45,1.601,6,0],[140.55,-36,.14,9,0],[142.62,-45,.23,.91,0],[144.38,-45,.23,.91,0],[145.59,-45,1.601,6,0],[145.05,-36,.14,9,0],[147.12,-45,.23,.91,0],[148.88,-45,.23,.91,0],[150.09,-45,1.601,6,0],[149.55,-36,.14,9,0],[151.62,-45,.23,.91,0],[153.38,-45,.23,.91,0],[154.59,-45,1.601,6,0],[154.05,-36,.14,9,0],[156.12,-45,.23,.91,0],[157.88,-45,.23,.91,0],[159.09,-45,1.601,6,0],[158.55,-36,.14,9,0],[160.62,-45,.23,.91,0],[162.38,-45,.23,.91,0],[163.59,-45,1.601,6,0],[163.05,-36,.14,9,0],[-226,-45,178,.35,0],[14,-45,198,.35,0],[240,-45,150,.35,0],[-250,-78,15,7,0],[-190,-78,15,7,0],[-50,-78,15,7,0],[0,-78,15,7,0],[50,-78,15,7,0],[230,-78,15,7,0],[267,-78,15,7,0],[-243,-124,15,7,3.142],[-161,-124,15,7,3.142],[-96,-124,15,7,3.142],[-25,-124,15,7,3.142],[29,-124,15,7,3.142],[95,-124,15,7,3.142],[165,-124,15,7,3.142],[237,-124,15,7,3.142],[393,159,1.083,1.083,0],[465,159,5,.61,0],[505,159,1.083,1.083,0],[350,159,15,7,1.571],[393,505,1.083,1.083,0],[465,505,5,.61,0],[505,505,1.083,1.083,0],[350,505,15,7,1.571],[393,-303,1.083,1.083,0],[465,-303,5,.61,0],[505,-303,1.083,1.083,0],[350,-235,15,7,1.571]],"4":[[-296,-128,.873,.873,0],[-296,-96,.873,.873,0],[-296,-64,.873,.873,0],[-296,-32,.873,.873,0],[-296,0,.873,.873,0],[-264,-128,.873,.873,0],[-264,0,.873,.873,0],[-232,-128,.873,.873,0],[-200,-128,.873,.873,0],[-168,-128,.873,.873,0],[-136,-128,.873,.873,0],[-104,-128,.873,.873,0],[-72,-128,.873,.873,0],[-40,-128,.873,.873,0],[-8,-128,.873,.873,0],[24,-128,.873,.873,0],[56,-128,.873,.873,0],[88,-128,.873,.873,0],[120,-128,.873,.873,0],[152,-128,.873,.873,0],[184,-128,.873,.873,0],[216,-128,.873,.873,0],[248,-128,.873,.873,0],[280,-128,.873,.873,0],[280,-96,.873,.873,0],[280,-64,.873,.873,0],[280,-32,.873,.873,0],[280,0,.873,.873,0],[280,32,.873,.873,0],[312,-192,.873,.873,0],[312,-128,.873,.873,0],[344,-192,.873,.873,0],[0,5,5,3,0],[267,-102,5,3,0],[328,-185,5,3,0],[202,-151,5,1.2,0],[198.7,-151,.33,1.4,0],[205.3,-151,.33,1.4,0],[196.2,-145.4,3.78,.73,3.142],[196.2,-142.2,3.78,.73,3.142],[207.8,-145.4,3.78,.73,3.142],[207.8,-142.2,3.78,.73,3.142],[124,-151,5,1.2,0],[120.7,-151,.33,1.4,0],[127.3,-151,.33,1.4,0],[118.2,-145.4,3.78,.73,3.142],[118.2,-142.2,3.78,.73,3.142],[129.8,-145.4,3.78,.73,3.142],[129.8,-142.2,3.78,.73,3.142],[61,-151,5,1.2,0],[57.7,-151,.33,1.4,0],[64.3,-151,.33,1.4,0],[55.2,-145.4,3.78,.73,3.142],[55.2,-142.2,3.78,.73,3.142],[66.8,-145.4,3.78,.73,3.142],[66.8,-142.2,3.78,.73,3.142],[-61,-151,5,1.2,0],[-64.3,-151,.33,1.4,0],[-57.7,-151,.33,1.4,0],[-66.8,-145.4,3.78,.73,3.142],[-66.8,-142.2,3.78,.73,3.142],[-55.2,-145.4,3.78,.73,3.142],[-55.2,-142.2,3.78,.73,3.142],[-124,-151,5,1.2,0],[-127.3,-151,.33,1.4,0],[-120.7,-151,.33,1.4,0],[-129.8,-145.4,3.78,.73,3.142],[-129.8,-142.2,3.78,.73,3.142],[-118.2,-145.4,3.78,.73,3.142],[-118.2,-142.2,3.78,.73,3.142],[-202,-151,5,1.2,0],[-205.3,-151,.33,1.4,0],[-198.7,-151,.33,1.4,0],[-207.8,-145.4,3.78,.73,3.142],[-207.8,-142.2,3.78,.73,3.142],[-196.2,-145.4,3.78,.73,3.142],[-196.2,-142.2,3.78,.73,3.142],[321,-158,5,1.2,1.571],[321,-161.3,.33,1.4,1.571],[321,-154.7,.33,1.4,1.571],[315.4,-163.8,3.78,.73,4.712],[312.2,-163.8,3.78,.73,4.712],[315.4,-152.2,3.78,.73,4.712],[312.2,-152.2,3.78,.73,4.712],[335,-204,5,1.2,0],[331.7,-204,.33,1.4,0],[338.3,-204,.33,1.4,0],[329.2,-198.4,3.78,.73,3.142],[329.2,-195.2,3.78,.73,3.142],[340.8,-198.4,3.78,.73,3.142],[340.8,-195.2,3.78,.73,3.142],[-243,-124,15,7,3.142],[-161,-124,15,7,3.142],[-96,-124,15,7,3.142],[-25,-124,15,7,3.142],[29,-124,15,7,3.142],[95,-124,15,7,3.142],[165,-124,15,7,3.142],[237,-124,15,7,3.142],[-231,-26,15,7,0],[-231,-12,.989,.989,0],[-237,-6,1.6,1.6,0],[-238.22,-6,.65,.65,0],[-235.78,-6,.65,.65,0],[-237,4,1.6,1.6,0],[-238.22,4,.65,.65,0],[-235.78,4,.65,.65,0],[-237,12,1.6,1.6,0],[-238.22,12,.65,.65,0],[-235.78,12,.65,.65,0],[-231,-6,1.6,1.6,0],[-232.22,-6,.65,.65,0],[-229.78,-6,.65,.65,0],[-231,4,1.6,1.6,0],[-232.22,4,.65,.65,0],[-229.78,4,.65,.65,0],[-231,12,1.6,1.6,0],[-232.22,12,.65,.65,0],[-229.78,12,.65,.65,0],[-225,-6,1.6,1.6,0],[-226.22,-6,.65,.65,0],[-223.78,-6,.65,.65,0],[-225,4,1.6,1.6,0],[-226.22,4,.65,.65,0],[-223.78,4,.65,.65,0],[-225,12,1.6,1.6,0],[-226.22,12,.65,.65,0],[-223.78,12,.65,.65,0],[-210,-26,15,7,0],[-210,-12,.989,.989,0],[-216,-6,1.6,1.6,0],[-217.22,-6,.65,.65,0],[-214.78,-6,.65,.65,0],[-216,4,1.6,1.6,0],[-217.22,4,.65,.65,0],[-214.78,4,.65,.65,0],[-216,12,1.6,1.6,0],[-217.22,12,.65,.65,0],[-214.78,12,.65,.65,0],[-210,-6,1.6,1.6,0],[-211.22,-6,.65,.65,0],[-208.78,-6,.65,.65,0],[-210,4,1.6,1.6,0],[-211.22,4,.65,.65,0],[-208.78,4,.65,.65,0],[-210,12,1.6,1.6,0],[-211.22,12,.65,.65,0],[-208.78,12,.65,.65,0],[-204,-6,1.6,1.6,0],[-205.22,-6,.65,.65,0],[-202.78,-6,.65,.65,0],[-204,4,1.6,1.6,0],[-205.22,4,.65,.65,0],[-202.78,4,.65,.65,0],[-204,12,1.6,1.6,0],[-205.22,12,.65,.65,0],[-202.78,12,.65,.65,0],[-189,-26,15,7,0],[-189,-12,.989,.989,0],[-195,-6,1.6,1.6,0],[-196.22,-6,.65,.65,0],[-193.78,-6,.65,.65,0],[-195,4,1.6,1.6,0],[-196.22,4,.65,.65,0],[-193.78,4,.65,.65,0],[-195,12,1.6,1.6,0],[-196.22,12,.65,.65,0],[-193.78,12,.65,.65,0],[-189,-6,1.6,1.6,0],[-190.22,-6,.65,.65,0],[-187.78,-6,.65,.65,0],[-189,4,1.6,1.6,0],[-190.22,4,.65,.65,0],[-187.78,4,.65,.65,0],[-189,12,1.6,1.6,0],[-190.22,12,.65,.65,0],[-187.78,12,.65,.65,0],[-183,-6,1.6,1.6,0],[-184.22,-6,.65,.65,0],[-181.78,-6,.65,.65,0],[-183,4,1.6,1.6,0],[-184.22,4,.65,.65,0],[-181.78,4,.65,.65,0],[-183,12,1.6,1.6,0],[-184.22,12,.65,.65,0],[-181.78,12,.65,.65,0],[-181,7,1.083,1.083,0],[-168,-26,15,7,0],[-168,-12,.989,.989,0],[-174,-6,1.6,1.6,0],[-175.22,-6,.65,.65,0],[-172.78,-6,.65,.65,0],[-174,4,1.6,1.6,0],[-175.22,4,.65,.65,0],[-172.78,4,.65,.65,0],[-174,12,1.6,1.6,0],[-175.22,12,.65,.65,0],[-172.78,12,.65,.65,0],[-168,-6,1.6,1.6,0],[-169.22,-6,.65,.65,0],[-166.78,-6,.65,.65,0],[-168,4,1.6,1.6,0],[-169.22,4,.65,.65,0],[-166.78,4,.65,.65,0],[-168,12,1.6,1.6,0],[-169.22,12,.65,.65,0],[-166.78,12,.65,.65,0],[-162,-6,1.6,1.6,0],[-163.22,-6,.65,.65,0],[-160.78,-6,.65,.65,0],[-162,4,1.6,1.6,0],[-163.22,4,.65,.65,0],[-160.78,4,.65,.65,0],[-162,12,1.6,1.6,0],[-163.22,12,.65,.65,0],[-160.78,12,.65,.65,0],[-147,-26,15,7,0],[-147,-12,.989,.989,0],[-153,-6,1.6,1.6,0],[-154.22,-6,.65,.65,0],[-151.78,-6,.65,.65,0],[-153,4,1.6,1.6,0],[-154.22,4,.65,.65,0],[-151.78,4,.65,.65,0],[-153,12,1.6,1.6,0],[-154.22,12,.65,.65,0],[-151.78,12,.65,.65,0],[-147,-6,1.6,1.6,0],[-148.22,-6,.65,.65,0],[-145.78,-6,.65,.65,0],[-147,4,1.6,1.6,0],[-148.22,4,.65,.65,0],[-145.78,4,.65,.65,0],[-147,12,1.6,1.6,0],[-148.22,12,.65,.65,0],[-145.78,12,.65,.65,0],[-141,-6,1.6,1.6,0],[-142.22,-6,.65,.65,0],[-139.78,-6,.65,.65,0],[-141,4,1.6,1.6,0],[-142.22,4,.65,.65,0],[-139.78,4,.65,.65,0],[-141,12,1.6,1.6,0],[-142.22,12,.65,.65,0],[-139.78,12,.65,.65,0],[-126,-26,15,7,0],[-126,-12,.989,.989,0],[-132,-6,1.6,1.6,0],[-133.22,-6,.65,.65,0],[-130.78,-6,.65,.65,0],[-132,4,1.6,1.6,0],[-133.22,4,.65,.65,0],[-130.78,4,.65,.65,0],[-132,12,1.6,1.6,0],[-133.22,12,.65,.65,0],[-130.78,12,.65,.65,0],[-126,-6,1.6,1.6,0],[-127.22,-6,.65,.65,0],[-124.78,-6,.65,.65,0],[-126,4,1.6,1.6,0],[-127.22,4,.65,.65,0],[-124.78,4,.65,.65,0],[-126,12,1.6,1.6,0],[-127.22,12,.65,.65,0],[-124.78,12,.65,.65,0],[-120,-6,1.6,1.6,0],[-121.22,-6,.65,.65,0],[-118.78,-6,.65,.65,0],[-120,4,1.6,1.6,0],[-121.22,4,.65,.65,0],[-118.78,4,.65,.65,0],[-120,12,1.6,1.6,0],[-121.22,12,.65,.65,0],[-118.78,12,.65,.65,0],[-118,7,1.083,1.083,0],[-105,-26,15,7,0],[-105,-12,.989,.989,0],[-111,-6,1.6,1.6,0],[-112.22,-6,.65,.65,0],[-109.78,-6,.65,.65,0],[-111,4,1.6,1.6,0],[-112.22,4,.65,.65,0],[-109.78,4,.65,.65,0],[-111,12,1.6,1.6,0],[-112.22,12,.65,.65,0],[-109.78,12,.65,.65,0],[-105,-6,1.6,1.6,0],[-106.22,-6,.65,.65,0],[-103.78,-6,.65,.65,0],[-105,4,1.6,1.6,0],[-106.22,4,.65,.65,0],[-103.78,4,.65,.65,0],[-105,12,1.6,1.6,0],[-106.22,12,.65,.65,0],[-103.78,12,.65,.65,0],[-99,-6,1.6,1.6,0],[-100.22,-6,.65,.65,0],[-97.78,-6,.65,.65,0],[-99,4,1.6,1.6,0],[-100.22,4,.65,.65,0],[-97.78,4,.65,.65,0],[-99,12,1.6,1.6,0],[-100.22,12,.65,.65,0],[-97.78,12,.65,.65,0],[-84,-26,15,7,0],[-84,-12,.989,.989,0],[-90,-6,1.6,1.6,0],[-91.22,-6,.65,.65,0],[-88.78,-6,.65,.65,0],[-90,4,1.6,1.6,0],[-91.22,4,.65,.65,0],[-88.78,4,.65,.65,0],[-90,12,1.6,1.6,0],[-91.22,12,.65,.65,0],[-88.78,12,.65,.65,0],[-84,-6,1.6,1.6,0],[-85.22,-6,.65,.65,0],[-82.78,-6,.65,.65,0],[-84,4,1.6,1.6,0],[-85.22,4,.65,.65,0],[-82.78,4,.65,.65,0],[-84,12,1.6,1.6,0],[-85.22,12,.65,.65,0],[-82.78,12,.65,.65,0],[-78,-6,1.6,1.6,0],[-79.22,-6,.65,.65,0],[-76.78,-6,.65,.65,0],[-78,4,1.6,1.6,0],[-79.22,4,.65,.65,0],[-76.78,4,.65,.65,0],[-78,12,1.6,1.6,0],[-79.22,12,.65,.65,0],[-76.78,12,.65,.65,0],[-63,-26,15,7,0],[-63,-12,.989,.989,0],[-69,-6,1.6,1.6,0],[-70.22,-6,.65,.65,0],[-67.78,-6,.65,.65,0],[-69,4,1.6,1.6,0],[-70.22,4,.65,.65,0],[-67.78,4,.65,.65,0],[-69,12,1.6,1.6,0],[-70.22,12,.65,.65,0],[-67.78,12,.65,.65,0],[-63,-6,1.6,1.6,0],[-64.22,-6,.65,.65,0],[-61.78,-6,.65,.65,0],[-63,4,1.6,1.6,0],[-64.22,4,.65,.65,0],[-61.78,4,.65,.65,0],[-63,12,1.6,1.6,0],[-64.22,12,.65,.65,0],[-61.78,12,.65,.65,0],[-57,-6,1.6,1.6,0],[-58.22,-6,.65,.65,0],[-55.78,-6,.65,.65,0],[-57,4,1.6,1.6,0],[-58.22,4,.65,.65,0],[-55.78,4,.65,.65,0],[-57,12,1.6,1.6,0],[-58.22,12,.65,.65,0],[-55.78,12,.65,.65,0],[-55,7,1.083,1.083,0],[-42,-26,15,7,0],[-42,-12,.989,.989,0],[-48,-6,1.6,1.6,0],[-49.22,-6,.65,.65,0],[-46.78,-6,.65,.65,0],[-48,4,1.6,1.6,0],[-49.22,4,.65,.65,0],[-46.78,4,.65,.65,0],[-48,12,1.6,1.6,0],[-49.22,12,.65,.65,0],[-46.78,12,.65,.65,0],[-42,-6,1.6,1.6,0],[-43.22,-6,.65,.65,0],[-40.78,-6,.65,.65,0],[-42,4,1.6,1.6,0],[-43.22,4,.65,.65,0],[-40.78,4,.65,.65,0],[-42,12,1.6,1.6,0],[-43.22,12,.65,.65,0],[-40.78,12,.65,.65,0],[-36,-6,1.6,1.6,0],[-37.22,-6,.65,.65,0],[-34.78,-6,.65,.65,0],[-36,4,1.6,1.6,0],[-37.22,4,.65,.65,0],[-34.78,4,.65,.65,0],[-36,12,1.6,1.6,0],[-37.22,12,.65,.65,0],[-34.78,12,.65,.65,0],[-21,-26,15,7,0],[-21,-12,.989,.989,0],[-27,-6,1.6,1.6,0],[-28.22,-6,.65,.65,0],[-25.78,-6,.65,.65,0],[-27,4,1.6,1.6,0],[-28.22,4,.65,.65,0],[-25.78,4,.65,.65,0],[-27,12,1.6,1.6,0],[-28.22,12,.65,.65,0],[-25.78,12,.65,.65,0],[-21,-6,1.6,1.6,0],[-22.22,-6,.65,.65,0],[-19.78,-6,.65,.65,0],[-21,4,1.6,1.6,0],[-22.22,4,.65,.65,0],[-19.78,4,.65,.65,0],[-21,12,1.6,1.6,0],[-22.22,12,.65,.65,0],[-19.78,12,.65,.65,0],[-15,-6,1.6,1.6,0],[-16.22,-6,.65,.65,0],[-13.78,-6,.65,.65,0],[-15,4,1.6,1.6,0],[-16.22,4,.65,.65,0],[-13.78,4,.65,.65,0],[-15,12,1.6,1.6,0],[-16.22,12,.65,.65,0],[-13.78,12,.65,.65,0],[0,-26,15,7,0],[21,-26,15,7,0],[21,-12,.989,.989,0],[15,-6,1.6,1.6,0],[13.78,-6,.65,.65,0],[16.22,-6,.65,.65,0],[15,4,1.6,1.6,0],[13.78,4,.65,.65,0],[16.22,4,.65,.65,0],[15,12,1.6,1.6,0],[13.78,12,.65,.65,0],[16.22,12,.65,.65,0],[21,-6,1.6,1.6,0],[19.78,-6,.65,.65,0],[22.22,-6,.65,.65,0],[21,4,1.6,1.6,0],[19.78,4,.65,.65,0],[22.22,4,.65,.65,0],[21,12,1.6,1.6,0],[19.78,12,.65,.65,0],[22.22,12,.65,.65,0],[27,-6,1.6,1.6,0],[25.78,-6,.65,.65,0],[28.22,-6,.65,.65,0],[27,4,1.6,1.6,0],[25.78,4,.65,.65,0],[28.22,4,.65,.65,0],[27,12,1.6,1.6,0],[25.78,12,.65,.65,0],[28.22,12,.65,.65,0],[42,-26,15,7,0],[42,-12,.989,.989,0],[36,-6,1.6,1.6,0],[34.78,-6,.65,.65,0],[37.22,-6,.65,.65,0],[36,4,1.6,1.6,0],[34.78,4,.65,.65,0],[37.22,4,.65,.65,0],[36,12,1.6,1.6,0],[34.78,12,.65,.65,0],[37.22,12,.65,.65,0],[42,-6,1.6,1.6,0],[40.78,-6,.65,.65,0],[43.22,-6,.65,.65,0],[42,4,1.6,1.6,0],[40.78,4,.65,.65,0],[43.22,4,.65,.65,0],[42,12,1.6,1.6,0],[40.78,12,.65,.65,0],[43.22,12,.65,.65,0],[48,-6,1.6,1.6,0],[46.78,-6,.65,.65,0],[49.22,-6,.65,.65,0],[48,4,1.6,1.6,0],[46.78,4,.65,.65,0],[49.22,4,.65,.65,0],[48,12,1.6,1.6,0],[46.78,12,.65,.65,0],[49.22,12,.65,.65,0],[63,-26,15,7,0],[63,-12,.989,.989,0],[57,-6,1.6,1.6,0],[55.78,-6,.65,.65,0],[58.22,-6,.65,.65,0],[57,4,1.6,1.6,0],[55.78,4,.65,.65,0],[58.22,4,.65,.65,0],[57,12,1.6,1.6,0],[55.78,12,.65,.65,0],[58.22,12,.65,.65,0],[63,-6,1.6,1.6,0],[61.78,-6,.65,.65,0],[64.22,-6,.65,.65,0],[63,4,1.6,1.6,0],[61.78,4,.65,.65,0],[64.22,4,.65,.65,0],[63,12,1.6,1.6,0],[61.78,12,.65,.65,0],[64.22,12,.65,.65,0],[69,-6,1.6,1.6,0],[67.78,-6,.65,.65,0],[70.22,-6,.65,.65,0],[69,4,1.6,1.6,0],[67.78,4,.65,.65,0],[70.22,4,.65,.65,0],[69,12,1.6,1.6,0],[67.78,12,.65,.65,0],[70.22,12,.65,.65,0],[71,7,1.083,1.083,0],[84,-26,15,7,0],[84,-12,.989,.989,0],[78,-6,1.6,1.6,0],[76.78,-6,.65,.65,0],[79.22,-6,.65,.65,0],[78,4,1.6,1.6,0],[76.78,4,.65,.65,0],[79.22,4,.65,.65,0],[78,12,1.6,1.6,0],[76.78,12,.65,.65,0],[79.22,12,.65,.65,0],[84,-6,1.6,1.6,0],[82.78,-6,.65,.65,0],[85.22,-6,.65,.65,0],[84,4,1.6,1.6,0],[82.78,4,.65,.65,0],[85.22,4,.65,.65,0],[84,12,1.6,1.6,0],[82.78,12,.65,.65,0],[85.22,12,.65,.65,0],[90,-6,1.6,1.6,0],[88.78,-6,.65,.65,0],[91.22,-6,.65,.65,0],[90,4,1.6,1.6,0],[88.78,4,.65,.65,0],[91.22,4,.65,.65,0],[90,12,1.6,1.6,0],[88.78,12,.65,.65,0],[91.22,12,.65,.65,0],[105,-26,15,7,0],[105,-12,.989,.989,0],[99,-6,1.6,1.6,0],[97.78,-6,.65,.65,0],[100.22,-6,.65,.65,0],[99,4,1.6,1.6,0],[97.78,4,.65,.65,0],[100.22,4,.65,.65,0],[99,12,1.6,1.6,0],[97.78,12,.65,.65,0],[100.22,12,.65,.65,0],[105,-6,1.6,1.6,0],[103.78,-6,.65,.65,0],[106.22,-6,.65,.65,0],[105,4,1.6,1.6,0],[103.78,4,.65,.65,0],[106.22,4,.65,.65,0],[105,12,1.6,1.6,0],[103.78,12,.65,.65,0],[106.22,12,.65,.65,0],[111,-6,1.6,1.6,0],[109.78,-6,.65,.65,0],[112.22,-6,.65,.65,0],[111,4,1.6,1.6,0],[109.78,4,.65,.65,0],[112.22,4,.65,.65,0],[111,12,1.6,1.6,0],[109.78,12,.65,.65,0],[112.22,12,.65,.65,0],[126,-26,15,7,0],[126,-12,.989,.989,0],[120,-6,1.6,1.6,0],[118.78,-6,.65,.65,0],[121.22,-6,.65,.65,0],[120,4,1.6,1.6,0],[118.78,4,.65,.65,0],[121.22,4,.65,.65,0],[120,12,1.6,1.6,0],[118.78,12,.65,.65,0],[121.22,12,.65,.65,0],[126,-6,1.6,1.6,0],[124.78,-6,.65,.65,0],[127.22,-6,.65,.65,0],[126,4,1.6,1.6,0],[124.78,4,.65,.65,0],[127.22,4,.65,.65,0],[126,12,1.6,1.6,0],[124.78,12,.65,.65,0],[127.22,12,.65,.65,0],[132,-6,1.6,1.6,0],[130.78,-6,.65,.65,0],[133.22,-6,.65,.65,0],[132,4,1.6,1.6,0],[130.78,4,.65,.65,0],[133.22,4,.65,.65,0],[132,12,1.6,1.6,0],[130.78,12,.65,.65,0],[133.22,12,.65,.65,0],[134,7,1.083,1.083,0],[147,-26,15,7,0],[147,-12,.989,.989,0],[141,-6,1.6,1.6,0],[139.78,-6,.65,.65,0],[142.22,-6,.65,.65,0],[141,4,1.6,1.6,0],[139.78,4,.65,.65,0],[142.22,4,.65,.65,0],[141,12,1.6,1.6,0],[139.78,12,.65,.65,0],[142.22,12,.65,.65,0],[147,-6,1.6,1.6,0],[145.78,-6,.65,.65,0],[148.22,-6,.65,.65,0],[147,4,1.6,1.6,0],[145.78,4,.65,.65,0],[148.22,4,.65,.65,0],[147,12,1.6,1.6,0],[145.78,12,.65,.65,0],[148.22,12,.65,.65,0],[153,-6,1.6,1.6,0],[151.78,-6,.65,.65,0],[154.22,-6,.65,.65,0],[153,4,1.6,1.6,0],[151.78,4,.65,.65,0],[154.22,4,.65,.65,0],[153,12,1.6,1.6,0],[151.78,12,.65,.65,0],[154.22,12,.65,.65,0],[168,-26,15,7,0],[168,-12,.989,.989,0],[162,-6,1.6,1.6,0],[160.78,-6,.65,.65,0],[163.22,-6,.65,.65,0],[162,4,1.6,1.6,0],[160.78,4,.65,.65,0],[163.22,4,.65,.65,0],[162,12,1.6,1.6,0],[160.78,12,.65,.65,0],[163.22,12,.65,.65,0],[168,-6,1.6,1.6,0],[166.78,-6,.65,.65,0],[169.22,-6,.65,.65,0],[168,4,1.6,1.6,0],[166.78,4,.65,.65,0],[169.22,4,.65,.65,0],[168,12,1.6,1.6,0],[166.78,12,.65,.65,0],[169.22,12,.65,.65,0],[174,-6,1.6,1.6,0],[172.78,-6,.65,.65,0],[175.22,-6,.65,.65,0],[174,4,1.6,1.6,0],[172.78,4,.65,.65,0],[175.22,4,.65,.65,0],[174,12,1.6,1.6,0],[172.78,12,.65,.65,0],[175.22,12,.65,.65,0],[189,-26,15,7,0],[189,-12,.989,.989,0],[183,-6,1.6,1.6,0],[181.78,-6,.65,.65,0],[184.22,-6,.65,.65,0],[183,4,1.6,1.6,0],[181.78,4,.65,.65,0],[184.22,4,.65,.65,0],[183,12,1.6,1.6,0],[181.78,12,.65,.65,0],[184.22,12,.65,.65,0],[189,-6,1.6,1.6,0],[187.78,-6,.65,.65,0],[190.22,-6,.65,.65,0],[189,4,1.6,1.6,0],[187.78,4,.65,.65,0],[190.22,4,.65,.65,0],[189,12,1.6,1.6,0],[187.78,12,.65,.65,0],[190.22,12,.65,.65,0],[195,-6,1.6,1.6,0],[193.78,-6,.65,.65,0],[196.22,-6,.65,.65,0],[195,4,1.6,1.6,0],[193.78,4,.65,.65,0],[196.22,4,.65,.65,0],[195,12,1.6,1.6,0],[193.78,12,.65,.65,0],[196.22,12,.65,.65,0],[197,7,1.083,1.083,0],[210,-26,15,7,0],[210,-12,.989,.989,0],[204,-6,1.6,1.6,0],[202.78,-6,.65,.65,0],[205.22,-6,.65,.65,0],[204,4,1.6,1.6,0],[202.78,4,.65,.65,0],[205.22,4,.65,.65,0],[204,12,1.6,1.6,0],[202.78,12,.65,.65,0],[205.22,12,.65,.65,0],[210,-6,1.6,1.6,0],[208.78,-6,.65,.65,0],[211.22,-6,.65,.65,0],[210,4,1.6,1.6,0],[208.78,4,.65,.65,0],[211.22,4,.65,.65,0],[210,12,1.6,1.6,0],[208.78,12,.65,.65,0],[211.22,12,.65,.65,0],[216,-6,1.6,1.6,0],[214.78,-6,.65,.65,0],[217.22,-6,.65,.65,0],[216,4,1.6,1.6,0],[214.78,4,.65,.65,0],[217.22,4,.65,.65,0],[216,12,1.6,1.6,0],[214.78,12,.65,.65,0],[217.22,12,.65,.65,0],[231,-26,15,7,0],[231,-12,.989,.989,0],[225,-6,1.6,1.6,0],[223.78,-6,.65,.65,0],[226.22,-6,.65,.65,0],[225,4,1.6,1.6,0],[223.78,4,.65,.65,0],[226.22,4,.65,.65,0],[225,12,1.6,1.6,0],[223.78,12,.65,.65,0],[226.22,12,.65,.65,0],[231,-6,1.6,1.6,0],[229.78,-6,.65,.65,0],[232.22,-6,.65,.65,0],[231,4,1.6,1.6,0],[229.78,4,.65,.65,0],[232.22,4,.65,.65,0],[231,12,1.6,1.6,0],[229.78,12,.65,.65,0],[232.22,12,.65,.65,0],[237,-6,1.6,1.6,0],[235.78,-6,.65,.65,0],[238.22,-6,.65,.65,0],[237,4,1.6,1.6,0],[235.78,4,.65,.65,0],[238.22,4,.65,.65,0],[237,12,1.6,1.6,0],[235.78,12,.65,.65,0],[238.22,12,.65,.65,0],[-147,16,5,.61,3.142],[-68,16,5,.61,3.142],[78,16,5,.61,3.142],[147,16,5,.61,3.142]]},spots:[{f:1,t:"lift",n:"\u56FD\u5185\u884C\u674E\u63D0\u53D6\u7535\u68AF",x:-35,y:69.69,a:0,to:2},{f:1,t:"lift",n:"\u56FD\u9645\u884C\u674E\u63D0\u53D6\u7535\u68AF",x:35,y:69.69,a:0,to:2},{f:1,t:"lift",n:"\u897F\u4E94\u6307\u5ECA\u7535\u68AF",x:-422,y:160.69,a:0,to:2},{f:1,t:"lift",n:"\u4E1C\u4E94\u6307\u5ECA\u7535\u68AF",x:422,y:160.69,a:0,to:3},{f:1,t:"gate",n:"B50",x:-436,y:149.61,a:0},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-441.8,y:154.6,a:3.1416},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-441.8,y:157.8,a:3.1416},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-430.2,y:154.6,a:3.1416},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-430.2,y:157.8,a:3.1416},{f:1,t:"gate",n:"B51",x:-472,y:149.61,a:0},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-477.8,y:154.6,a:3.1416},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-477.8,y:157.8,a:3.1416},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-466.2,y:154.6,a:3.1416},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-466.2,y:157.8,a:3.1416},{f:1,t:"gate",n:"B52",x:-508,y:149.61,a:0},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-513.8,y:154.6,a:3.1416},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-513.8,y:157.8,a:3.1416},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-502.2,y:154.6,a:3.1416},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-502.2,y:157.8,a:3.1416},{f:1,t:"gate",n:"A50",x:436,y:149.61,a:0},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:430.2,y:154.6,a:3.1416},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:430.2,y:157.8,a:3.1416},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:441.8,y:154.6,a:3.1416},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:441.8,y:157.8,a:3.1416},{f:1,t:"gate",n:"A51",x:472,y:149.61,a:0},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:466.2,y:154.6,a:3.1416},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:466.2,y:157.8,a:3.1416},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:477.8,y:154.6,a:3.1416},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:477.8,y:157.8,a:3.1416},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:-303,y:183,a:3.1416,end:255},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:-303,y:253,a:0,end:181},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:-297,y:183,a:3.1416,end:255},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:-297,y:253,a:0,end:181},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:-303,y:275,a:3.1416,end:347},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:-303,y:345,a:0,end:273},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:-297,y:275,a:3.1416,end:347},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:-297,y:345,a:0,end:273},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:-303,y:367,a:3.1416,end:439},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:-303,y:437,a:0,end:365},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:-297,y:367,a:3.1416,end:439},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:-297,y:437,a:0,end:365},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:297,y:183,a:3.1416,end:255},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:297,y:253,a:0,end:181},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:303,y:183,a:3.1416,end:255},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:303,y:253,a:0,end:181},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:297,y:275,a:3.1416,end:347},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:297,y:345,a:0,end:273},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:303,y:275,a:3.1416,end:347},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:303,y:345,a:0,end:273},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:297,y:367,a:3.1416,end:439},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:297,y:437,a:0,end:365},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:303,y:367,a:3.1416,end:439},{f:2,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:303,y:437,a:0,end:365},{f:2,t:"lift",n:"\u56FD\u5185\u5019\u673A\u533A\u7535\u68AF",x:-270,y:-100.31,a:0,to:3},{f:2,t:"lift",n:"\u56FD\u5185\u884C\u674E\u63D0\u53D6\u7535\u68AF",x:-35,y:69.69,a:0,to:1},{f:2,t:"lift",n:"\u56FD\u9645\u884C\u674E\u63D0\u53D6\u7535\u68AF",x:35,y:69.69,a:0,to:1},{f:2,t:"lift",n:"\u897F\u4E94\u6307\u5ECA\u7535\u68AF",x:-422,y:160.69,a:0,to:1},{f:2,t:"gate",n:"B251",x:-414,y:179.39,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-408.2,y:174.4,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-408.2,y:171.2,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-419.8,y:174.4,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-419.8,y:171.2,a:6.2832},{f:2,t:"gate",n:"B252",x:-461,y:179.39,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-455.2,y:174.4,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-455.2,y:171.2,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-466.8,y:174.4,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-466.8,y:171.2,a:6.2832},{f:2,t:"gate",n:"B253",x:-511,y:179.39,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-505.2,y:174.4,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-505.2,y:171.2,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-516.8,y:174.4,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-516.8,y:171.2,a:6.2832},{f:2,t:"gate",n:"B254",x:-527.39,y:168,a:-1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-522.4,y:173.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-519.2,y:173.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-522.4,y:162.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-519.2,y:162.2,a:1.5708},{f:2,t:"gate",n:"B255",x:-527.39,y:152,a:-1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-522.4,y:157.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-519.2,y:157.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-522.4,y:146.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-519.2,y:146.2,a:1.5708},{f:2,t:"gate",n:"B256",x:-527.39,y:142,a:-1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-522.4,y:147.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-519.2,y:147.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-522.4,y:136.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-519.2,y:136.2,a:1.5708},{f:2,t:"gate",n:"B257",x:-509,y:138.61,a:0},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-514.8,y:143.6,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-514.8,y:146.8,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-503.2,y:143.6,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-503.2,y:146.8,a:3.1416},{f:2,t:"gate",n:"B258",x:-459,y:138.61,a:0},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-464.8,y:143.6,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-464.8,y:146.8,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-453.2,y:143.6,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-453.2,y:146.8,a:3.1416},{f:2,t:"gate",n:"B259",x:-412,y:138.61,a:0},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-417.8,y:143.6,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-417.8,y:146.8,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-406.2,y:143.6,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-406.2,y:146.8,a:3.1416},{f:2,t:"gate",n:"B260",x:-373,y:138.61,a:0},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-378.8,y:143.6,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-378.8,y:146.8,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-367.2,y:143.6,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-367.2,y:146.8,a:3.1416},{f:2,t:"gate",n:"B238",x:-421,y:525.39,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-415.2,y:520.4,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-415.2,y:517.2,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-426.8,y:520.4,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-426.8,y:517.2,a:6.2832},{f:2,t:"gate",n:"B239",x:-457,y:525.39,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-451.2,y:520.4,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-451.2,y:517.2,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-462.8,y:520.4,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-462.8,y:517.2,a:6.2832},{f:2,t:"gate",n:"B240",x:-507,y:525.39,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-501.2,y:520.4,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-501.2,y:517.2,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-512.8,y:520.4,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-512.8,y:517.2,a:6.2832},{f:2,t:"gate",n:"B241",x:-525.39,y:511,a:-1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-520.4,y:516.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-517.2,y:516.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-520.4,y:505.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-517.2,y:505.2,a:1.5708},{f:2,t:"gate",n:"B242",x:-525.39,y:497,a:-1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-520.4,y:502.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-517.2,y:502.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-520.4,y:491.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-517.2,y:491.2,a:1.5708},{f:2,t:"gate",n:"B243",x:-509,y:484.61,a:0},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-514.8,y:489.6,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-514.8,y:492.8,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-503.2,y:489.6,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-503.2,y:492.8,a:3.1416},{f:2,t:"gate",n:"B244",x:-464,y:484.61,a:0},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-469.8,y:489.6,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-469.8,y:492.8,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-458.2,y:489.6,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-458.2,y:492.8,a:3.1416},{f:2,t:"gate",n:"B245",x:-425,y:484.61,a:0},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-430.8,y:489.6,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-430.8,y:492.8,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-419.2,y:489.6,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-419.2,y:492.8,a:3.1416},{f:2,t:"gate",n:"B246",x:-370,y:484.61,a:0},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-375.8,y:489.6,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-375.8,y:492.8,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-364.2,y:489.6,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-364.2,y:492.8,a:3.1416},{f:2,t:"gate",n:"B173",x:-202,y:-150.39,a:0},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-207.8,y:-145.4,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-207.8,y:-142.2,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-196.2,y:-145.4,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-196.2,y:-142.2,a:3.1416},{f:2,t:"gate",n:"B172",x:-124,y:-150.39,a:0},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-129.8,y:-145.4,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-129.8,y:-142.2,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-118.2,y:-145.4,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-118.2,y:-142.2,a:3.1416},{f:2,t:"gate",n:"B171",x:-61,y:-150.39,a:0},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-66.8,y:-145.4,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-66.8,y:-142.2,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-55.2,y:-145.4,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-55.2,y:-142.2,a:3.1416},{f:2,t:"gate",n:"B170",x:61,y:-150.39,a:0},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:55.2,y:-145.4,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:55.2,y:-142.2,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:66.8,y:-145.4,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:66.8,y:-142.2,a:3.1416},{f:2,t:"gate",n:"B169",x:124,y:-150.39,a:0},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:118.2,y:-145.4,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:118.2,y:-142.2,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:129.8,y:-145.4,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:129.8,y:-142.2,a:3.1416},{f:2,t:"gate",n:"B168",x:202,y:-150.39,a:0},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:196.2,y:-145.4,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:196.2,y:-142.2,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:207.8,y:-145.4,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:207.8,y:-142.2,a:3.1416},{f:2,t:"gate",n:"B261",x:-308.39,y:48,a:-1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-303.4,y:53.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-300.2,y:53.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-303.4,y:42.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-300.2,y:42.2,a:1.5708},{f:2,t:"gate",n:"B262",x:-308.39,y:9,a:-1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-303.4,y:14.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-300.2,y:14.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-303.4,y:3.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-300.2,y:3.2,a:1.5708},{f:2,t:"gate",n:"B263",x:-308.39,y:-31,a:-1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-303.4,y:-25.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-300.2,y:-25.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-303.4,y:-36.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-300.2,y:-36.8,a:1.5708},{f:2,t:"gate",n:"B264",x:-308.39,y:-73,a:-1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-303.4,y:-67.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-300.2,y:-67.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-303.4,y:-78.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-300.2,y:-78.8,a:1.5708},{f:2,t:"gate",n:"B267",x:-448,y:-282.61,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-442.2,y:-287.6,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-442.2,y:-290.8,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-453.8,y:-287.6,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-453.8,y:-290.8,a:6.2832},{f:2,t:"gate",n:"B268",x:-501,y:-282.61,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-495.2,y:-287.6,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-495.2,y:-290.8,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-506.8,y:-287.6,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-506.8,y:-290.8,a:6.2832},{f:2,t:"gate",n:"B269",x:-523.39,y:-288,a:-1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-518.4,y:-282.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-515.2,y:-282.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-518.4,y:-293.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-515.2,y:-293.8,a:1.5708},{f:2,t:"gate",n:"B270",x:-523.39,y:-298,a:-1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-518.4,y:-292.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-515.2,y:-292.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-518.4,y:-303.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-515.2,y:-303.8,a:1.5708},{f:2,t:"gate",n:"B271",x:-523.39,y:-309,a:-1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-518.4,y:-303.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-515.2,y:-303.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-518.4,y:-314.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-515.2,y:-314.8,a:1.5708},{f:2,t:"gate",n:"B272",x:-523.39,y:-320,a:-1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-518.4,y:-314.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-515.2,y:-314.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-518.4,y:-325.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-515.2,y:-325.8,a:1.5708},{f:2,t:"gate",n:"B273",x:-509,y:-324.39,a:0},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-514.8,y:-319.4,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-514.8,y:-316.2,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-503.2,y:-319.4,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-503.2,y:-316.2,a:3.1416},{f:2,t:"gate",n:"B274",x:-464,y:-324.39,a:0},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-469.8,y:-319.4,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-469.8,y:-316.2,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-458.2,y:-319.4,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-458.2,y:-316.2,a:3.1416},{f:2,t:"gate",n:"B275",x:-420,y:-324.39,a:0},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-425.8,y:-319.4,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-425.8,y:-316.2,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-414.2,y:-319.4,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-414.2,y:-316.2,a:3.1416},{f:2,t:"gate",n:"B276",x:-398,y:-324.39,a:0},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-403.8,y:-319.4,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-403.8,y:-316.2,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-392.2,y:-319.4,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-392.2,y:-316.2,a:3.1416},{f:2,t:"gate",n:"B250",x:-311,y:194.39,a:3.1416},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-305.2,y:189.4,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-305.2,y:186.2,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-316.8,y:189.4,a:6.2832},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-316.8,y:186.2,a:6.2832},{f:2,t:"gate",n:"B247",x:-312.39,y:429,a:-1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-307.4,y:434.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-304.2,y:434.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-307.4,y:423.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-304.2,y:423.2,a:1.5708},{f:2,t:"gate",n:"B265",x:-347.39,y:-171,a:-1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-342.4,y:-165.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-339.2,y:-165.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-342.4,y:-176.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-339.2,y:-176.8,a:1.5708},{f:2,t:"gate",n:"B266",x:-372.39,y:-216,a:-1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-367.4,y:-210.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-364.2,y:-210.2,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-367.4,y:-221.8,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-364.2,y:-221.8,a:1.5708},{f:2,t:"gate",n:"B277",x:-373.61,y:-299,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-378.6,y:-304.8,a:4.7124},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-381.8,y:-304.8,a:4.7124},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-378.6,y:-293.2,a:4.7124},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-381.8,y:-293.2,a:4.7124},{f:2,t:"gate",n:"B278",x:-342.61,y:-252,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-347.6,y:-257.8,a:4.7124},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-350.8,y:-257.8,a:4.7124},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-347.6,y:-246.2,a:4.7124},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-350.8,y:-246.2,a:4.7124},{f:2,t:"gate",n:"B279",x:-306.61,y:-188,a:1.5708},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-311.6,y:-193.8,a:4.7124},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-314.8,y:-193.8,a:4.7124},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-311.6,y:-182.2,a:4.7124},{f:2,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-314.8,y:-182.2,a:4.7124},{f:3,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:297,y:183,a:3.1416,end:255},{f:3,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:297,y:253,a:0,end:181},{f:3,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:303,y:183,a:3.1416,end:255},{f:3,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:303,y:253,a:0,end:181},{f:3,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:297,y:275,a:3.1416,end:347},{f:3,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:297,y:345,a:0,end:273},{f:3,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:303,y:275,a:3.1416,end:347},{f:3,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:303,y:345,a:0,end:273},{f:3,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:297,y:367,a:3.1416,end:439},{f:3,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:297,y:437,a:0,end:365},{f:3,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:303,y:367,a:3.1416,end:439},{f:3,t:"walkway",n:"\u81EA\u52A8\u6B65\u9053",x:303,y:437,a:0,end:365},{f:3,t:"lift",n:"\u9910\u996E\u5E73\u53F0\u7535\u68AF",x:0,y:6.69,a:0,to:4},{f:3,t:"lift",n:"\u56FD\u5185\u5019\u673A\u533A\u7535\u68AF",x:-270,y:-100.31,a:0,to:2},{f:3,t:"lift",n:"\u5317\u6307\u5ECA\u7535\u68AF",x:267,y:-100.31,a:0,to:4},{f:3,t:"lift",n:"\u4E1C\u516D\u6307\u5ECA\u7535\u68AF",x:328,y:-183.31,a:0,to:4},{f:3,t:"lift",n:"\u4E1C\u4E94\u6307\u5ECA\u7535\u68AF",x:422,y:160.69,a:0,to:1},{f:3,t:"gate",n:"A145",x:391,y:179.39,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:396.8,y:174.4,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:396.8,y:171.2,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:385.2,y:174.4,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:385.2,y:171.2,a:6.2832},{f:3,t:"gate",n:"A146",x:449,y:179.39,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:454.8,y:174.4,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:454.8,y:171.2,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:443.2,y:174.4,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:443.2,y:171.2,a:6.2832},{f:3,t:"gate",n:"A147",x:503,y:179.39,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:508.8,y:174.4,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:508.8,y:171.2,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:497.2,y:174.4,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:497.2,y:171.2,a:6.2832},{f:3,t:"gate",n:"A148",x:525.39,y:159,a:1.5708},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:520.4,y:153.2,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:517.2,y:153.2,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:520.4,y:164.8,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:517.2,y:164.8,a:4.7124},{f:3,t:"gate",n:"A149",x:503,y:138.61,a:0},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:497.2,y:143.6,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:497.2,y:146.8,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:508.8,y:143.6,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:508.8,y:146.8,a:3.1416},{f:3,t:"gate",n:"A150",x:449,y:138.61,a:0},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:443.2,y:143.6,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:443.2,y:146.8,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:454.8,y:143.6,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:454.8,y:146.8,a:3.1416},{f:3,t:"gate",n:"A151",x:391,y:138.61,a:0},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:385.2,y:143.6,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:385.2,y:146.8,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:396.8,y:143.6,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:396.8,y:146.8,a:3.1416},{f:3,t:"gate",n:"A135",x:384,y:525.39,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:389.8,y:520.4,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:389.8,y:517.2,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:378.2,y:520.4,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:378.2,y:517.2,a:6.2832},{f:3,t:"gate",n:"A136",x:426,y:525.39,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:431.8,y:520.4,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:431.8,y:517.2,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:420.2,y:520.4,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:420.2,y:517.2,a:6.2832},{f:3,t:"gate",n:"A137",x:466,y:525.39,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:471.8,y:520.4,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:471.8,y:517.2,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:460.2,y:520.4,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:460.2,y:517.2,a:6.2832},{f:3,t:"gate",n:"A138",x:503,y:525.39,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:508.8,y:520.4,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:508.8,y:517.2,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:497.2,y:520.4,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:497.2,y:517.2,a:6.2832},{f:3,t:"gate",n:"A139",x:525.39,y:512,a:1.5708},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:520.4,y:506.2,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:517.2,y:506.2,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:520.4,y:517.8,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:517.2,y:517.8,a:4.7124},{f:3,t:"gate",n:"A140",x:525.39,y:498,a:1.5708},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:520.4,y:492.2,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:517.2,y:492.2,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:520.4,y:503.8,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:517.2,y:503.8,a:4.7124},{f:3,t:"gate",n:"A141",x:503,y:484.61,a:0},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:497.2,y:489.6,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:497.2,y:492.8,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:508.8,y:489.6,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:508.8,y:492.8,a:3.1416},{f:3,t:"gate",n:"A142",x:452,y:484.61,a:0},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:446.2,y:489.6,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:446.2,y:492.8,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:457.8,y:489.6,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:457.8,y:492.8,a:3.1416},{f:3,t:"gate",n:"A143",x:389,y:484.61,a:0},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:383.2,y:489.6,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:383.2,y:492.8,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:394.8,y:489.6,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:394.8,y:492.8,a:3.1416},{f:3,t:"gate",n:"A152",x:308.39,y:18,a:1.5708},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:303.4,y:12.2,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:300.2,y:12.2,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:303.4,y:23.8,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:300.2,y:23.8,a:4.7124},{f:3,t:"gate",n:"A153",x:308.39,y:-17,a:1.5708},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:303.4,y:-22.8,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:300.2,y:-22.8,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:303.4,y:-11.2,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:300.2,y:-11.2,a:4.7124},{f:3,t:"gate",n:"A154",x:308.39,y:-56,a:1.5708},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:303.4,y:-61.8,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:300.2,y:-61.8,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:303.4,y:-50.2,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:300.2,y:-50.2,a:4.7124},{f:3,t:"gate",n:"B156",x:422,y:-282.61,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:427.8,y:-287.6,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:427.8,y:-290.8,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:416.2,y:-287.6,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:416.2,y:-290.8,a:6.2832},{f:3,t:"gate",n:"B157",x:467,y:-282.61,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:472.8,y:-287.6,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:472.8,y:-290.8,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:461.2,y:-287.6,a:6.2832},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:461.2,y:-290.8,a:6.2832},{f:3,t:"gate",n:"B158",x:523.39,y:-290,a:1.5708},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:518.4,y:-295.8,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:515.2,y:-295.8,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:518.4,y:-284.2,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:515.2,y:-284.2,a:4.7124},{f:3,t:"gate",n:"B159",x:523.39,y:-302,a:1.5708},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:518.4,y:-307.8,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:515.2,y:-307.8,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:518.4,y:-296.2,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:515.2,y:-296.2,a:4.7124},{f:3,t:"gate",n:"B160",x:523.39,y:-315,a:1.5708},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:518.4,y:-320.8,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:518.4,y:-309.2,a:4.7124},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:515.2,y:-309.2,a:4.7124},{f:3,t:"gate",n:"B161",x:511,y:-322.39,a:0},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:505.2,y:-317.4,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:505.2,y:-314.2,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:516.8,y:-317.4,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:516.8,y:-314.2,a:3.1416},{f:3,t:"gate",n:"B162",x:489,y:-324.39,a:0},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:483.2,y:-319.4,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:483.2,y:-316.2,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:494.8,y:-319.4,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:494.8,y:-316.2,a:3.1416},{f:3,t:"gate",n:"B163",x:467,y:-324.39,a:0},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:461.2,y:-319.4,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:461.2,y:-316.2,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:472.8,y:-319.4,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:472.8,y:-316.2,a:3.1416},{f:3,t:"gate",n:"B164",x:429,y:-324.39,a:0},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:423.2,y:-319.4,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:423.2,y:-316.2,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:434.8,y:-319.4,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:434.8,y:-316.2,a:3.1416},{f:3,t:"gate",n:"B165",x:400,y:-324.39,a:0},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:394.2,y:-319.4,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:394.2,y:-316.2,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:405.8,y:-319.4,a:3.1416},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:405.8,y:-316.2,a:3.1416},{f:3,t:"gate",n:"B166",x:380.61,y:-314,a:-1.5708},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:385.6,y:-308.2,a:1.5708},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:388.8,y:-308.2,a:1.5708},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:385.6,y:-319.8,a:1.5708},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:388.8,y:-319.8,a:1.5708},{f:4,t:"lift",n:"\u9910\u996E\u5E73\u53F0\u7535\u68AF",x:0,y:6.69,a:0,to:3},{f:4,t:"lift",n:"\u5317\u6307\u5ECA\u7535\u68AF",x:267,y:-100.31,a:0,to:3},{f:4,t:"lift",n:"\u4E1C\u516D\u6307\u5ECA\u7535\u68AF",x:328,y:-183.31,a:0,to:3},{f:4,t:"gate",n:"A168",x:202,y:-150.39,a:0},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:196.2,y:-145.4,a:3.1416},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:196.2,y:-142.2,a:3.1416},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:207.8,y:-145.4,a:3.1416},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:207.8,y:-142.2,a:3.1416},{f:4,t:"gate",n:"A169",x:124,y:-150.39,a:0},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:118.2,y:-145.4,a:3.1416},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:118.2,y:-142.2,a:3.1416},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:129.8,y:-145.4,a:3.1416},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:129.8,y:-142.2,a:3.1416},{f:4,t:"gate",n:"A170",x:61,y:-150.39,a:0},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:55.2,y:-145.4,a:3.1416},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:55.2,y:-142.2,a:3.1416},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:66.8,y:-145.4,a:3.1416},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:66.8,y:-142.2,a:3.1416},{f:4,t:"gate",n:"A171",x:-61,y:-150.39,a:0},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-66.8,y:-145.4,a:3.1416},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-66.8,y:-142.2,a:3.1416},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-55.2,y:-145.4,a:3.1416},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-55.2,y:-142.2,a:3.1416},{f:4,t:"gate",n:"A172",x:-124,y:-150.39,a:0},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-129.8,y:-145.4,a:3.1416},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-129.8,y:-142.2,a:3.1416},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-118.2,y:-145.4,a:3.1416},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-118.2,y:-142.2,a:3.1416},{f:4,t:"gate",n:"A173",x:-202,y:-150.39,a:0},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-207.8,y:-145.4,a:3.1416},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-207.8,y:-142.2,a:3.1416},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-196.2,y:-145.4,a:3.1416},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-196.2,y:-142.2,a:3.1416},{f:4,t:"gate",n:"B155",x:320.39,y:-158,a:1.5708},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:315.4,y:-163.8,a:4.7124},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:312.2,y:-163.8,a:4.7124},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:315.4,y:-152.2,a:4.7124},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:312.2,y:-152.2,a:4.7124},{f:4,t:"gate",n:"B167",x:335,y:-203.39,a:0},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:329.2,y:-198.4,a:3.1416},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:329.2,y:-195.2,a:3.1416},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:340.8,y:-198.4,a:3.1416},{f:4,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:340.8,y:-195.2,a:3.1416},{f:3,t:"check",n:"C \u5C9B 01 \u53F7\u67DC\u53F0",x:-204.78,y:69.2,a:-1.5708},{f:3,t:"check",n:"C \u5C9B 02 \u53F7\u67DC\u53F0",x:-204.78,y:73.8,a:-1.5708},{f:3,t:"check",n:"C \u5C9B 03 \u53F7\u67DC\u53F0",x:-204.78,y:78.4,a:-1.5708},{f:3,t:"check",n:"C \u5C9B 04 \u53F7\u67DC\u53F0",x:-204.78,y:83,a:-1.5708},{f:3,t:"check",n:"C \u5C9B 05 \u53F7\u67DC\u53F0",x:-204.78,y:87.6,a:-1.5708},{f:3,t:"check",n:"C \u5C9B 06 \u53F7\u67DC\u53F0",x:-204.78,y:92.2,a:-1.5708},{f:3,t:"check",n:"C \u5C9B 07 \u53F7\u67DC\u53F0",x:-204.78,y:96.8,a:-1.5708},{f:3,t:"check",n:"C \u5C9B 08 \u53F7\u67DC\u53F0",x:-204.78,y:101.4,a:-1.5708},{f:3,t:"check",n:"C \u5C9B 09 \u53F7\u67DC\u53F0",x:-204.78,y:106,a:-1.5708},{f:3,t:"check",n:"C \u5C9B 10 \u53F7\u67DC\u53F0",x:-204.78,y:110.6,a:-1.5708},{f:3,t:"check",n:"C \u5C9B 11 \u53F7\u67DC\u53F0",x:-204.78,y:115.2,a:-1.5708},{f:3,t:"check",n:"C \u5C9B 12 \u53F7\u67DC\u53F0",x:-204.78,y:119.8,a:-1.5708},{f:3,t:"check",n:"C \u5C9B 01 \u53F7\u67DC\u53F0",x:-215.22,y:69.2,a:1.5708},{f:3,t:"check",n:"C \u5C9B 02 \u53F7\u67DC\u53F0",x:-215.22,y:73.8,a:1.5708},{f:3,t:"check",n:"C \u5C9B 03 \u53F7\u67DC\u53F0",x:-215.22,y:78.4,a:1.5708},{f:3,t:"check",n:"C \u5C9B 04 \u53F7\u67DC\u53F0",x:-215.22,y:83,a:1.5708},{f:3,t:"check",n:"C \u5C9B 05 \u53F7\u67DC\u53F0",x:-215.22,y:87.6,a:1.5708},{f:3,t:"check",n:"C \u5C9B 06 \u53F7\u67DC\u53F0",x:-215.22,y:92.2,a:1.5708},{f:3,t:"check",n:"C \u5C9B 07 \u53F7\u67DC\u53F0",x:-215.22,y:96.8,a:1.5708},{f:3,t:"check",n:"C \u5C9B 08 \u53F7\u67DC\u53F0",x:-215.22,y:101.4,a:1.5708},{f:3,t:"check",n:"C \u5C9B 09 \u53F7\u67DC\u53F0",x:-215.22,y:106,a:1.5708},{f:3,t:"check",n:"C \u5C9B 10 \u53F7\u67DC\u53F0",x:-215.22,y:110.6,a:1.5708},{f:3,t:"check",n:"C \u5C9B 11 \u53F7\u67DC\u53F0",x:-215.22,y:115.2,a:1.5708},{f:3,t:"check",n:"C \u5C9B 12 \u53F7\u67DC\u53F0",x:-215.22,y:119.8,a:1.5708},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-211.95,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-210.65,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-209.35,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-208.05,y:129.87,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-210,y:60.25,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-210,y:59.75,a:3.1416},{f:3,t:"check",n:"D \u5C9B 01 \u53F7\u67DC\u53F0",x:-169.78,y:69.2,a:-1.5708},{f:3,t:"check",n:"D \u5C9B 02 \u53F7\u67DC\u53F0",x:-169.78,y:73.8,a:-1.5708},{f:3,t:"check",n:"D \u5C9B 03 \u53F7\u67DC\u53F0",x:-169.78,y:78.4,a:-1.5708},{f:3,t:"check",n:"D \u5C9B 04 \u53F7\u67DC\u53F0",x:-169.78,y:83,a:-1.5708},{f:3,t:"check",n:"D \u5C9B 05 \u53F7\u67DC\u53F0",x:-169.78,y:87.6,a:-1.5708},{f:3,t:"check",n:"D \u5C9B 06 \u53F7\u67DC\u53F0",x:-169.78,y:92.2,a:-1.5708},{f:3,t:"check",n:"D \u5C9B 07 \u53F7\u67DC\u53F0",x:-169.78,y:96.8,a:-1.5708},{f:3,t:"check",n:"D \u5C9B 08 \u53F7\u67DC\u53F0",x:-169.78,y:101.4,a:-1.5708},{f:3,t:"check",n:"D \u5C9B 09 \u53F7\u67DC\u53F0",x:-169.78,y:106,a:-1.5708},{f:3,t:"check",n:"D \u5C9B 10 \u53F7\u67DC\u53F0",x:-169.78,y:110.6,a:-1.5708},{f:3,t:"check",n:"D \u5C9B 11 \u53F7\u67DC\u53F0",x:-169.78,y:115.2,a:-1.5708},{f:3,t:"check",n:"D \u5C9B 12 \u53F7\u67DC\u53F0",x:-169.78,y:119.8,a:-1.5708},{f:3,t:"check",n:"D \u5C9B 01 \u53F7\u67DC\u53F0",x:-180.22,y:69.2,a:1.5708},{f:3,t:"check",n:"D \u5C9B 02 \u53F7\u67DC\u53F0",x:-180.22,y:73.8,a:1.5708},{f:3,t:"check",n:"D \u5C9B 03 \u53F7\u67DC\u53F0",x:-180.22,y:78.4,a:1.5708},{f:3,t:"check",n:"D \u5C9B 04 \u53F7\u67DC\u53F0",x:-180.22,y:83,a:1.5708},{f:3,t:"check",n:"D \u5C9B 05 \u53F7\u67DC\u53F0",x:-180.22,y:87.6,a:1.5708},{f:3,t:"check",n:"D \u5C9B 06 \u53F7\u67DC\u53F0",x:-180.22,y:92.2,a:1.5708},{f:3,t:"check",n:"D \u5C9B 07 \u53F7\u67DC\u53F0",x:-180.22,y:96.8,a:1.5708},{f:3,t:"check",n:"D \u5C9B 08 \u53F7\u67DC\u53F0",x:-180.22,y:101.4,a:1.5708},{f:3,t:"check",n:"D \u5C9B 09 \u53F7\u67DC\u53F0",x:-180.22,y:106,a:1.5708},{f:3,t:"check",n:"D \u5C9B 10 \u53F7\u67DC\u53F0",x:-180.22,y:110.6,a:1.5708},{f:3,t:"check",n:"D \u5C9B 11 \u53F7\u67DC\u53F0",x:-180.22,y:115.2,a:1.5708},{f:3,t:"check",n:"D \u5C9B 12 \u53F7\u67DC\u53F0",x:-180.22,y:119.8,a:1.5708},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-176.95,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-175.65,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-174.35,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-173.05,y:129.87,a:0},{f:3,t:"check",n:"E \u5C9B 01 \u53F7\u67DC\u53F0",x:-134.78,y:69.2,a:-1.5708},{f:3,t:"check",n:"E \u5C9B 02 \u53F7\u67DC\u53F0",x:-134.78,y:73.8,a:-1.5708},{f:3,t:"check",n:"E \u5C9B 03 \u53F7\u67DC\u53F0",x:-134.78,y:78.4,a:-1.5708},{f:3,t:"check",n:"E \u5C9B 04 \u53F7\u67DC\u53F0",x:-134.78,y:83,a:-1.5708},{f:3,t:"check",n:"E \u5C9B 05 \u53F7\u67DC\u53F0",x:-134.78,y:87.6,a:-1.5708},{f:3,t:"check",n:"E \u5C9B 06 \u53F7\u67DC\u53F0",x:-134.78,y:92.2,a:-1.5708},{f:3,t:"check",n:"E \u5C9B 07 \u53F7\u67DC\u53F0",x:-134.78,y:96.8,a:-1.5708},{f:3,t:"check",n:"E \u5C9B 08 \u53F7\u67DC\u53F0",x:-134.78,y:101.4,a:-1.5708},{f:3,t:"check",n:"E \u5C9B 09 \u53F7\u67DC\u53F0",x:-134.78,y:106,a:-1.5708},{f:3,t:"check",n:"E \u5C9B 10 \u53F7\u67DC\u53F0",x:-134.78,y:110.6,a:-1.5708},{f:3,t:"check",n:"E \u5C9B 11 \u53F7\u67DC\u53F0",x:-134.78,y:115.2,a:-1.5708},{f:3,t:"check",n:"E \u5C9B 12 \u53F7\u67DC\u53F0",x:-134.78,y:119.8,a:-1.5708},{f:3,t:"check",n:"E \u5C9B 01 \u53F7\u67DC\u53F0",x:-145.22,y:69.2,a:1.5708},{f:3,t:"check",n:"E \u5C9B 02 \u53F7\u67DC\u53F0",x:-145.22,y:73.8,a:1.5708},{f:3,t:"check",n:"E \u5C9B 03 \u53F7\u67DC\u53F0",x:-145.22,y:78.4,a:1.5708},{f:3,t:"check",n:"E \u5C9B 04 \u53F7\u67DC\u53F0",x:-145.22,y:83,a:1.5708},{f:3,t:"check",n:"E \u5C9B 05 \u53F7\u67DC\u53F0",x:-145.22,y:87.6,a:1.5708},{f:3,t:"check",n:"E \u5C9B 06 \u53F7\u67DC\u53F0",x:-145.22,y:92.2,a:1.5708},{f:3,t:"check",n:"E \u5C9B 07 \u53F7\u67DC\u53F0",x:-145.22,y:96.8,a:1.5708},{f:3,t:"check",n:"E \u5C9B 08 \u53F7\u67DC\u53F0",x:-145.22,y:101.4,a:1.5708},{f:3,t:"check",n:"E \u5C9B 09 \u53F7\u67DC\u53F0",x:-145.22,y:106,a:1.5708},{f:3,t:"check",n:"E \u5C9B 10 \u53F7\u67DC\u53F0",x:-145.22,y:110.6,a:1.5708},{f:3,t:"check",n:"E \u5C9B 11 \u53F7\u67DC\u53F0",x:-145.22,y:115.2,a:1.5708},{f:3,t:"check",n:"E \u5C9B 12 \u53F7\u67DC\u53F0",x:-145.22,y:119.8,a:1.5708},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-141.95,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-140.65,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-139.35,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-138.05,y:129.87,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-140,y:60.25,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-140,y:59.75,a:3.1416},{f:3,t:"check",n:"F \u5C9B 01 \u53F7\u67DC\u53F0",x:-99.78,y:69.2,a:-1.5708},{f:3,t:"check",n:"F \u5C9B 02 \u53F7\u67DC\u53F0",x:-99.78,y:73.8,a:-1.5708},{f:3,t:"check",n:"F \u5C9B 03 \u53F7\u67DC\u53F0",x:-99.78,y:78.4,a:-1.5708},{f:3,t:"check",n:"F \u5C9B 04 \u53F7\u67DC\u53F0",x:-99.78,y:83,a:-1.5708},{f:3,t:"check",n:"F \u5C9B 05 \u53F7\u67DC\u53F0",x:-99.78,y:87.6,a:-1.5708},{f:3,t:"check",n:"F \u5C9B 06 \u53F7\u67DC\u53F0",x:-99.78,y:92.2,a:-1.5708},{f:3,t:"check",n:"F \u5C9B 07 \u53F7\u67DC\u53F0",x:-99.78,y:96.8,a:-1.5708},{f:3,t:"check",n:"F \u5C9B 08 \u53F7\u67DC\u53F0",x:-99.78,y:101.4,a:-1.5708},{f:3,t:"check",n:"F \u5C9B 09 \u53F7\u67DC\u53F0",x:-99.78,y:106,a:-1.5708},{f:3,t:"check",n:"F \u5C9B 10 \u53F7\u67DC\u53F0",x:-99.78,y:110.6,a:-1.5708},{f:3,t:"check",n:"F \u5C9B 11 \u53F7\u67DC\u53F0",x:-99.78,y:115.2,a:-1.5708},{f:3,t:"check",n:"F \u5C9B 12 \u53F7\u67DC\u53F0",x:-99.78,y:119.8,a:-1.5708},{f:3,t:"check",n:"F \u5C9B 01 \u53F7\u67DC\u53F0",x:-110.22,y:69.2,a:1.5708},{f:3,t:"check",n:"F \u5C9B 02 \u53F7\u67DC\u53F0",x:-110.22,y:73.8,a:1.5708},{f:3,t:"check",n:"F \u5C9B 03 \u53F7\u67DC\u53F0",x:-110.22,y:78.4,a:1.5708},{f:3,t:"check",n:"F \u5C9B 04 \u53F7\u67DC\u53F0",x:-110.22,y:83,a:1.5708},{f:3,t:"check",n:"F \u5C9B 05 \u53F7\u67DC\u53F0",x:-110.22,y:87.6,a:1.5708},{f:3,t:"check",n:"F \u5C9B 06 \u53F7\u67DC\u53F0",x:-110.22,y:92.2,a:1.5708},{f:3,t:"check",n:"F \u5C9B 07 \u53F7\u67DC\u53F0",x:-110.22,y:96.8,a:1.5708},{f:3,t:"check",n:"F \u5C9B 08 \u53F7\u67DC\u53F0",x:-110.22,y:101.4,a:1.5708},{f:3,t:"check",n:"F \u5C9B 09 \u53F7\u67DC\u53F0",x:-110.22,y:106,a:1.5708},{f:3,t:"check",n:"F \u5C9B 10 \u53F7\u67DC\u53F0",x:-110.22,y:110.6,a:1.5708},{f:3,t:"check",n:"F \u5C9B 11 \u53F7\u67DC\u53F0",x:-110.22,y:115.2,a:1.5708},{f:3,t:"check",n:"F \u5C9B 12 \u53F7\u67DC\u53F0",x:-110.22,y:119.8,a:1.5708},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-106.95,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-105.65,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-104.35,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-103.05,y:129.87,a:0},{f:3,t:"check",n:"G \u5C9B 01 \u53F7\u67DC\u53F0",x:-64.78,y:69.2,a:-1.5708},{f:3,t:"check",n:"G \u5C9B 02 \u53F7\u67DC\u53F0",x:-64.78,y:73.8,a:-1.5708},{f:3,t:"check",n:"G \u5C9B 03 \u53F7\u67DC\u53F0",x:-64.78,y:78.4,a:-1.5708},{f:3,t:"check",n:"G \u5C9B 04 \u53F7\u67DC\u53F0",x:-64.78,y:83,a:-1.5708},{f:3,t:"check",n:"G \u5C9B 05 \u53F7\u67DC\u53F0",x:-64.78,y:87.6,a:-1.5708},{f:3,t:"check",n:"G \u5C9B 06 \u53F7\u67DC\u53F0",x:-64.78,y:92.2,a:-1.5708},{f:3,t:"check",n:"G \u5C9B 07 \u53F7\u67DC\u53F0",x:-64.78,y:96.8,a:-1.5708},{f:3,t:"check",n:"G \u5C9B 08 \u53F7\u67DC\u53F0",x:-64.78,y:101.4,a:-1.5708},{f:3,t:"check",n:"G \u5C9B 09 \u53F7\u67DC\u53F0",x:-64.78,y:106,a:-1.5708},{f:3,t:"check",n:"G \u5C9B 10 \u53F7\u67DC\u53F0",x:-64.78,y:110.6,a:-1.5708},{f:3,t:"check",n:"G \u5C9B 11 \u53F7\u67DC\u53F0",x:-64.78,y:115.2,a:-1.5708},{f:3,t:"check",n:"G \u5C9B 12 \u53F7\u67DC\u53F0",x:-64.78,y:119.8,a:-1.5708},{f:3,t:"check",n:"G \u5C9B 01 \u53F7\u67DC\u53F0",x:-75.22,y:69.2,a:1.5708},{f:3,t:"check",n:"G \u5C9B 02 \u53F7\u67DC\u53F0",x:-75.22,y:73.8,a:1.5708},{f:3,t:"check",n:"G \u5C9B 03 \u53F7\u67DC\u53F0",x:-75.22,y:78.4,a:1.5708},{f:3,t:"check",n:"G \u5C9B 04 \u53F7\u67DC\u53F0",x:-75.22,y:83,a:1.5708},{f:3,t:"check",n:"G \u5C9B 05 \u53F7\u67DC\u53F0",x:-75.22,y:87.6,a:1.5708},{f:3,t:"check",n:"G \u5C9B 06 \u53F7\u67DC\u53F0",x:-75.22,y:92.2,a:1.5708},{f:3,t:"check",n:"G \u5C9B 07 \u53F7\u67DC\u53F0",x:-75.22,y:96.8,a:1.5708},{f:3,t:"check",n:"G \u5C9B 08 \u53F7\u67DC\u53F0",x:-75.22,y:101.4,a:1.5708},{f:3,t:"check",n:"G \u5C9B 09 \u53F7\u67DC\u53F0",x:-75.22,y:106,a:1.5708},{f:3,t:"check",n:"G \u5C9B 10 \u53F7\u67DC\u53F0",x:-75.22,y:110.6,a:1.5708},{f:3,t:"check",n:"G \u5C9B 11 \u53F7\u67DC\u53F0",x:-75.22,y:115.2,a:1.5708},{f:3,t:"check",n:"G \u5C9B 12 \u53F7\u67DC\u53F0",x:-75.22,y:119.8,a:1.5708},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-71.95,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-70.65,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-69.35,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-68.05,y:129.87,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-70,y:60.25,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-70,y:59.75,a:3.1416},{f:3,t:"check",n:"H \u5C9B 01 \u53F7\u67DC\u53F0",x:-29.78,y:69.2,a:-1.5708},{f:3,t:"check",n:"H \u5C9B 02 \u53F7\u67DC\u53F0",x:-29.78,y:73.8,a:-1.5708},{f:3,t:"check",n:"H \u5C9B 03 \u53F7\u67DC\u53F0",x:-29.78,y:78.4,a:-1.5708},{f:3,t:"check",n:"H \u5C9B 04 \u53F7\u67DC\u53F0",x:-29.78,y:83,a:-1.5708},{f:3,t:"check",n:"H \u5C9B 05 \u53F7\u67DC\u53F0",x:-29.78,y:87.6,a:-1.5708},{f:3,t:"check",n:"H \u5C9B 06 \u53F7\u67DC\u53F0",x:-29.78,y:92.2,a:-1.5708},{f:3,t:"check",n:"H \u5C9B 07 \u53F7\u67DC\u53F0",x:-29.78,y:96.8,a:-1.5708},{f:3,t:"check",n:"H \u5C9B 08 \u53F7\u67DC\u53F0",x:-29.78,y:101.4,a:-1.5708},{f:3,t:"check",n:"H \u5C9B 09 \u53F7\u67DC\u53F0",x:-29.78,y:106,a:-1.5708},{f:3,t:"check",n:"H \u5C9B 10 \u53F7\u67DC\u53F0",x:-29.78,y:110.6,a:-1.5708},{f:3,t:"check",n:"H \u5C9B 11 \u53F7\u67DC\u53F0",x:-29.78,y:115.2,a:-1.5708},{f:3,t:"check",n:"H \u5C9B 12 \u53F7\u67DC\u53F0",x:-29.78,y:119.8,a:-1.5708},{f:3,t:"check",n:"H \u5C9B 01 \u53F7\u67DC\u53F0",x:-40.22,y:69.2,a:1.5708},{f:3,t:"check",n:"H \u5C9B 02 \u53F7\u67DC\u53F0",x:-40.22,y:73.8,a:1.5708},{f:3,t:"check",n:"H \u5C9B 03 \u53F7\u67DC\u53F0",x:-40.22,y:78.4,a:1.5708},{f:3,t:"check",n:"H \u5C9B 04 \u53F7\u67DC\u53F0",x:-40.22,y:83,a:1.5708},{f:3,t:"check",n:"H \u5C9B 05 \u53F7\u67DC\u53F0",x:-40.22,y:87.6,a:1.5708},{f:3,t:"check",n:"H \u5C9B 06 \u53F7\u67DC\u53F0",x:-40.22,y:92.2,a:1.5708},{f:3,t:"check",n:"H \u5C9B 07 \u53F7\u67DC\u53F0",x:-40.22,y:96.8,a:1.5708},{f:3,t:"check",n:"H \u5C9B 08 \u53F7\u67DC\u53F0",x:-40.22,y:101.4,a:1.5708},{f:3,t:"check",n:"H \u5C9B 09 \u53F7\u67DC\u53F0",x:-40.22,y:106,a:1.5708},{f:3,t:"check",n:"H \u5C9B 10 \u53F7\u67DC\u53F0",x:-40.22,y:110.6,a:1.5708},{f:3,t:"check",n:"H \u5C9B 11 \u53F7\u67DC\u53F0",x:-40.22,y:115.2,a:1.5708},{f:3,t:"check",n:"H \u5C9B 12 \u53F7\u67DC\u53F0",x:-40.22,y:119.8,a:1.5708},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-36.95,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-35.65,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-34.35,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-33.05,y:129.87,a:0},{f:3,t:"check",n:"J \u5C9B 01 \u53F7\u67DC\u53F0",x:5.22,y:69.2,a:-1.5708},{f:3,t:"check",n:"J \u5C9B 02 \u53F7\u67DC\u53F0",x:5.22,y:73.8,a:-1.5708},{f:3,t:"check",n:"J \u5C9B 03 \u53F7\u67DC\u53F0",x:5.22,y:78.4,a:-1.5708},{f:3,t:"check",n:"J \u5C9B 04 \u53F7\u67DC\u53F0",x:5.22,y:83,a:-1.5708},{f:3,t:"check",n:"J \u5C9B 05 \u53F7\u67DC\u53F0",x:5.22,y:87.6,a:-1.5708},{f:3,t:"check",n:"J \u5C9B 06 \u53F7\u67DC\u53F0",x:5.22,y:92.2,a:-1.5708},{f:3,t:"check",n:"J \u5C9B 07 \u53F7\u67DC\u53F0",x:5.22,y:96.8,a:-1.5708},{f:3,t:"check",n:"J \u5C9B 08 \u53F7\u67DC\u53F0",x:5.22,y:101.4,a:-1.5708},{f:3,t:"check",n:"J \u5C9B 09 \u53F7\u67DC\u53F0",x:5.22,y:106,a:-1.5708},{f:3,t:"check",n:"J \u5C9B 10 \u53F7\u67DC\u53F0",x:5.22,y:110.6,a:-1.5708},{f:3,t:"check",n:"J \u5C9B 11 \u53F7\u67DC\u53F0",x:5.22,y:115.2,a:-1.5708},{f:3,t:"check",n:"J \u5C9B 12 \u53F7\u67DC\u53F0",x:5.22,y:119.8,a:-1.5708},{f:3,t:"check",n:"J \u5C9B 01 \u53F7\u67DC\u53F0",x:-5.22,y:69.2,a:1.5708},{f:3,t:"check",n:"J \u5C9B 02 \u53F7\u67DC\u53F0",x:-5.22,y:73.8,a:1.5708},{f:3,t:"check",n:"J \u5C9B 03 \u53F7\u67DC\u53F0",x:-5.22,y:78.4,a:1.5708},{f:3,t:"check",n:"J \u5C9B 04 \u53F7\u67DC\u53F0",x:-5.22,y:83,a:1.5708},{f:3,t:"check",n:"J \u5C9B 05 \u53F7\u67DC\u53F0",x:-5.22,y:87.6,a:1.5708},{f:3,t:"check",n:"J \u5C9B 06 \u53F7\u67DC\u53F0",x:-5.22,y:92.2,a:1.5708},{f:3,t:"check",n:"J \u5C9B 07 \u53F7\u67DC\u53F0",x:-5.22,y:96.8,a:1.5708},{f:3,t:"check",n:"J \u5C9B 08 \u53F7\u67DC\u53F0",x:-5.22,y:101.4,a:1.5708},{f:3,t:"check",n:"J \u5C9B 09 \u53F7\u67DC\u53F0",x:-5.22,y:106,a:1.5708},{f:3,t:"check",n:"J \u5C9B 10 \u53F7\u67DC\u53F0",x:-5.22,y:110.6,a:1.5708},{f:3,t:"check",n:"J \u5C9B 11 \u53F7\u67DC\u53F0",x:-5.22,y:115.2,a:1.5708},{f:3,t:"check",n:"J \u5C9B 12 \u53F7\u67DC\u53F0",x:-5.22,y:119.8,a:1.5708},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-1.95,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:-.65,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:.65,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:1.95,y:129.87,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:0,y:60.25,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-0,y:59.75,a:3.1416},{f:3,t:"check",n:"K \u5C9B 01 \u53F7\u67DC\u53F0",x:40.22,y:69.2,a:-1.5708},{f:3,t:"check",n:"K \u5C9B 02 \u53F7\u67DC\u53F0",x:40.22,y:73.8,a:-1.5708},{f:3,t:"check",n:"K \u5C9B 03 \u53F7\u67DC\u53F0",x:40.22,y:78.4,a:-1.5708},{f:3,t:"check",n:"K \u5C9B 04 \u53F7\u67DC\u53F0",x:40.22,y:83,a:-1.5708},{f:3,t:"check",n:"K \u5C9B 05 \u53F7\u67DC\u53F0",x:40.22,y:87.6,a:-1.5708},{f:3,t:"check",n:"K \u5C9B 06 \u53F7\u67DC\u53F0",x:40.22,y:92.2,a:-1.5708},{f:3,t:"check",n:"K \u5C9B 07 \u53F7\u67DC\u53F0",x:40.22,y:96.8,a:-1.5708},{f:3,t:"check",n:"K \u5C9B 08 \u53F7\u67DC\u53F0",x:40.22,y:101.4,a:-1.5708},{f:3,t:"check",n:"K \u5C9B 09 \u53F7\u67DC\u53F0",x:40.22,y:106,a:-1.5708},{f:3,t:"check",n:"K \u5C9B 10 \u53F7\u67DC\u53F0",x:40.22,y:110.6,a:-1.5708},{f:3,t:"check",n:"K \u5C9B 11 \u53F7\u67DC\u53F0",x:40.22,y:115.2,a:-1.5708},{f:3,t:"check",n:"K \u5C9B 12 \u53F7\u67DC\u53F0",x:40.22,y:119.8,a:-1.5708},{f:3,t:"check",n:"K \u5C9B 01 \u53F7\u67DC\u53F0",x:29.78,y:69.2,a:1.5708},{f:3,t:"check",n:"K \u5C9B 02 \u53F7\u67DC\u53F0",x:29.78,y:73.8,a:1.5708},{f:3,t:"check",n:"K \u5C9B 03 \u53F7\u67DC\u53F0",x:29.78,y:78.4,a:1.5708},{f:3,t:"check",n:"K \u5C9B 04 \u53F7\u67DC\u53F0",x:29.78,y:83,a:1.5708},{f:3,t:"check",n:"K \u5C9B 05 \u53F7\u67DC\u53F0",x:29.78,y:87.6,a:1.5708},{f:3,t:"check",n:"K \u5C9B 06 \u53F7\u67DC\u53F0",x:29.78,y:92.2,a:1.5708},{f:3,t:"check",n:"K \u5C9B 07 \u53F7\u67DC\u53F0",x:29.78,y:96.8,a:1.5708},{f:3,t:"check",n:"K \u5C9B 08 \u53F7\u67DC\u53F0",x:29.78,y:101.4,a:1.5708},{f:3,t:"check",n:"K \u5C9B 09 \u53F7\u67DC\u53F0",x:29.78,y:106,a:1.5708},{f:3,t:"check",n:"K \u5C9B 10 \u53F7\u67DC\u53F0",x:29.78,y:110.6,a:1.5708},{f:3,t:"check",n:"K \u5C9B 11 \u53F7\u67DC\u53F0",x:29.78,y:115.2,a:1.5708},{f:3,t:"check",n:"K \u5C9B 12 \u53F7\u67DC\u53F0",x:29.78,y:119.8,a:1.5708},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:33.05,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:34.35,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:35.65,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:36.95,y:129.87,a:0},{f:3,t:"check",n:"L \u5C9B 01 \u53F7\u67DC\u53F0",x:75.22,y:69.2,a:-1.5708},{f:3,t:"check",n:"L \u5C9B 02 \u53F7\u67DC\u53F0",x:75.22,y:73.8,a:-1.5708},{f:3,t:"check",n:"L \u5C9B 03 \u53F7\u67DC\u53F0",x:75.22,y:78.4,a:-1.5708},{f:3,t:"check",n:"L \u5C9B 04 \u53F7\u67DC\u53F0",x:75.22,y:83,a:-1.5708},{f:3,t:"check",n:"L \u5C9B 05 \u53F7\u67DC\u53F0",x:75.22,y:87.6,a:-1.5708},{f:3,t:"check",n:"L \u5C9B 06 \u53F7\u67DC\u53F0",x:75.22,y:92.2,a:-1.5708},{f:3,t:"check",n:"L \u5C9B 07 \u53F7\u67DC\u53F0",x:75.22,y:96.8,a:-1.5708},{f:3,t:"check",n:"L \u5C9B 08 \u53F7\u67DC\u53F0",x:75.22,y:101.4,a:-1.5708},{f:3,t:"check",n:"L \u5C9B 09 \u53F7\u67DC\u53F0",x:75.22,y:106,a:-1.5708},{f:3,t:"check",n:"L \u5C9B 10 \u53F7\u67DC\u53F0",x:75.22,y:110.6,a:-1.5708},{f:3,t:"check",n:"L \u5C9B 11 \u53F7\u67DC\u53F0",x:75.22,y:115.2,a:-1.5708},{f:3,t:"check",n:"L \u5C9B 12 \u53F7\u67DC\u53F0",x:75.22,y:119.8,a:-1.5708},{f:3,t:"check",n:"L \u5C9B 01 \u53F7\u67DC\u53F0",x:64.78,y:69.2,a:1.5708},{f:3,t:"check",n:"L \u5C9B 02 \u53F7\u67DC\u53F0",x:64.78,y:73.8,a:1.5708},{f:3,t:"check",n:"L \u5C9B 03 \u53F7\u67DC\u53F0",x:64.78,y:78.4,a:1.5708},{f:3,t:"check",n:"L \u5C9B 04 \u53F7\u67DC\u53F0",x:64.78,y:83,a:1.5708},{f:3,t:"check",n:"L \u5C9B 05 \u53F7\u67DC\u53F0",x:64.78,y:87.6,a:1.5708},{f:3,t:"check",n:"L \u5C9B 06 \u53F7\u67DC\u53F0",x:64.78,y:92.2,a:1.5708},{f:3,t:"check",n:"L \u5C9B 07 \u53F7\u67DC\u53F0",x:64.78,y:96.8,a:1.5708},{f:3,t:"check",n:"L \u5C9B 08 \u53F7\u67DC\u53F0",x:64.78,y:101.4,a:1.5708},{f:3,t:"check",n:"L \u5C9B 09 \u53F7\u67DC\u53F0",x:64.78,y:106,a:1.5708},{f:3,t:"check",n:"L \u5C9B 10 \u53F7\u67DC\u53F0",x:64.78,y:110.6,a:1.5708},{f:3,t:"check",n:"L \u5C9B 11 \u53F7\u67DC\u53F0",x:64.78,y:115.2,a:1.5708},{f:3,t:"check",n:"L \u5C9B 12 \u53F7\u67DC\u53F0",x:64.78,y:119.8,a:1.5708},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:68.05,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:69.35,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:70.65,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:71.95,y:129.87,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:70,y:60.25,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:70,y:59.75,a:3.1416},{f:3,t:"check",n:"M \u5C9B 01 \u53F7\u67DC\u53F0",x:110.22,y:69.2,a:-1.5708},{f:3,t:"check",n:"M \u5C9B 02 \u53F7\u67DC\u53F0",x:110.22,y:73.8,a:-1.5708},{f:3,t:"check",n:"M \u5C9B 03 \u53F7\u67DC\u53F0",x:110.22,y:78.4,a:-1.5708},{f:3,t:"check",n:"M \u5C9B 04 \u53F7\u67DC\u53F0",x:110.22,y:83,a:-1.5708},{f:3,t:"check",n:"M \u5C9B 05 \u53F7\u67DC\u53F0",x:110.22,y:87.6,a:-1.5708},{f:3,t:"check",n:"M \u5C9B 06 \u53F7\u67DC\u53F0",x:110.22,y:92.2,a:-1.5708},{f:3,t:"check",n:"M \u5C9B 07 \u53F7\u67DC\u53F0",x:110.22,y:96.8,a:-1.5708},{f:3,t:"check",n:"M \u5C9B 08 \u53F7\u67DC\u53F0",x:110.22,y:101.4,a:-1.5708},{f:3,t:"check",n:"M \u5C9B 09 \u53F7\u67DC\u53F0",x:110.22,y:106,a:-1.5708},{f:3,t:"check",n:"M \u5C9B 10 \u53F7\u67DC\u53F0",x:110.22,y:110.6,a:-1.5708},{f:3,t:"check",n:"M \u5C9B 11 \u53F7\u67DC\u53F0",x:110.22,y:115.2,a:-1.5708},{f:3,t:"check",n:"M \u5C9B 12 \u53F7\u67DC\u53F0",x:110.22,y:119.8,a:-1.5708},{f:3,t:"check",n:"M \u5C9B 01 \u53F7\u67DC\u53F0",x:99.78,y:69.2,a:1.5708},{f:3,t:"check",n:"M \u5C9B 02 \u53F7\u67DC\u53F0",x:99.78,y:73.8,a:1.5708},{f:3,t:"check",n:"M \u5C9B 03 \u53F7\u67DC\u53F0",x:99.78,y:78.4,a:1.5708},{f:3,t:"check",n:"M \u5C9B 04 \u53F7\u67DC\u53F0",x:99.78,y:83,a:1.5708},{f:3,t:"check",n:"M \u5C9B 05 \u53F7\u67DC\u53F0",x:99.78,y:87.6,a:1.5708},{f:3,t:"check",n:"M \u5C9B 06 \u53F7\u67DC\u53F0",x:99.78,y:92.2,a:1.5708},{f:3,t:"check",n:"M \u5C9B 07 \u53F7\u67DC\u53F0",x:99.78,y:96.8,a:1.5708},{f:3,t:"check",n:"M \u5C9B 08 \u53F7\u67DC\u53F0",x:99.78,y:101.4,a:1.5708},{f:3,t:"check",n:"M \u5C9B 09 \u53F7\u67DC\u53F0",x:99.78,y:106,a:1.5708},{f:3,t:"check",n:"M \u5C9B 10 \u53F7\u67DC\u53F0",x:99.78,y:110.6,a:1.5708},{f:3,t:"check",n:"M \u5C9B 11 \u53F7\u67DC\u53F0",x:99.78,y:115.2,a:1.5708},{f:3,t:"check",n:"M \u5C9B 12 \u53F7\u67DC\u53F0",x:99.78,y:119.8,a:1.5708},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:103.05,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:104.35,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:105.65,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:106.95,y:129.87,a:0},{f:3,t:"check",n:"N \u5C9B 01 \u53F7\u67DC\u53F0",x:145.22,y:69.2,a:-1.5708},{f:3,t:"check",n:"N \u5C9B 02 \u53F7\u67DC\u53F0",x:145.22,y:73.8,a:-1.5708},{f:3,t:"check",n:"N \u5C9B 03 \u53F7\u67DC\u53F0",x:145.22,y:78.4,a:-1.5708},{f:3,t:"check",n:"N \u5C9B 04 \u53F7\u67DC\u53F0",x:145.22,y:83,a:-1.5708},{f:3,t:"check",n:"N \u5C9B 05 \u53F7\u67DC\u53F0",x:145.22,y:87.6,a:-1.5708},{f:3,t:"check",n:"N \u5C9B 06 \u53F7\u67DC\u53F0",x:145.22,y:92.2,a:-1.5708},{f:3,t:"check",n:"N \u5C9B 07 \u53F7\u67DC\u53F0",x:145.22,y:96.8,a:-1.5708},{f:3,t:"check",n:"N \u5C9B 08 \u53F7\u67DC\u53F0",x:145.22,y:101.4,a:-1.5708},{f:3,t:"check",n:"N \u5C9B 09 \u53F7\u67DC\u53F0",x:145.22,y:106,a:-1.5708},{f:3,t:"check",n:"N \u5C9B 10 \u53F7\u67DC\u53F0",x:145.22,y:110.6,a:-1.5708},{f:3,t:"check",n:"N \u5C9B 11 \u53F7\u67DC\u53F0",x:145.22,y:115.2,a:-1.5708},{f:3,t:"check",n:"N \u5C9B 12 \u53F7\u67DC\u53F0",x:145.22,y:119.8,a:-1.5708},{f:3,t:"check",n:"N \u5C9B 01 \u53F7\u67DC\u53F0",x:134.78,y:69.2,a:1.5708},{f:3,t:"check",n:"N \u5C9B 02 \u53F7\u67DC\u53F0",x:134.78,y:73.8,a:1.5708},{f:3,t:"check",n:"N \u5C9B 03 \u53F7\u67DC\u53F0",x:134.78,y:78.4,a:1.5708},{f:3,t:"check",n:"N \u5C9B 04 \u53F7\u67DC\u53F0",x:134.78,y:83,a:1.5708},{f:3,t:"check",n:"N \u5C9B 05 \u53F7\u67DC\u53F0",x:134.78,y:87.6,a:1.5708},{f:3,t:"check",n:"N \u5C9B 06 \u53F7\u67DC\u53F0",x:134.78,y:92.2,a:1.5708},{f:3,t:"check",n:"N \u5C9B 07 \u53F7\u67DC\u53F0",x:134.78,y:96.8,a:1.5708},{f:3,t:"check",n:"N \u5C9B 08 \u53F7\u67DC\u53F0",x:134.78,y:101.4,a:1.5708},{f:3,t:"check",n:"N \u5C9B 09 \u53F7\u67DC\u53F0",x:134.78,y:106,a:1.5708},{f:3,t:"check",n:"N \u5C9B 10 \u53F7\u67DC\u53F0",x:134.78,y:110.6,a:1.5708},{f:3,t:"check",n:"N \u5C9B 11 \u53F7\u67DC\u53F0",x:134.78,y:115.2,a:1.5708},{f:3,t:"check",n:"N \u5C9B 12 \u53F7\u67DC\u53F0",x:134.78,y:119.8,a:1.5708},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:138.05,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:139.35,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:140.65,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:141.95,y:129.87,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:140,y:60.25,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:140,y:59.75,a:3.1416},{f:3,t:"check",n:"P \u5C9B 01 \u53F7\u67DC\u53F0",x:180.22,y:69.2,a:-1.5708},{f:3,t:"check",n:"P \u5C9B 02 \u53F7\u67DC\u53F0",x:180.22,y:73.8,a:-1.5708},{f:3,t:"check",n:"P \u5C9B 03 \u53F7\u67DC\u53F0",x:180.22,y:78.4,a:-1.5708},{f:3,t:"check",n:"P \u5C9B 04 \u53F7\u67DC\u53F0",x:180.22,y:83,a:-1.5708},{f:3,t:"check",n:"P \u5C9B 05 \u53F7\u67DC\u53F0",x:180.22,y:87.6,a:-1.5708},{f:3,t:"check",n:"P \u5C9B 06 \u53F7\u67DC\u53F0",x:180.22,y:92.2,a:-1.5708},{f:3,t:"check",n:"P \u5C9B 07 \u53F7\u67DC\u53F0",x:180.22,y:96.8,a:-1.5708},{f:3,t:"check",n:"P \u5C9B 08 \u53F7\u67DC\u53F0",x:180.22,y:101.4,a:-1.5708},{f:3,t:"check",n:"P \u5C9B 09 \u53F7\u67DC\u53F0",x:180.22,y:106,a:-1.5708},{f:3,t:"check",n:"P \u5C9B 10 \u53F7\u67DC\u53F0",x:180.22,y:110.6,a:-1.5708},{f:3,t:"check",n:"P \u5C9B 11 \u53F7\u67DC\u53F0",x:180.22,y:115.2,a:-1.5708},{f:3,t:"check",n:"P \u5C9B 12 \u53F7\u67DC\u53F0",x:180.22,y:119.8,a:-1.5708},{f:3,t:"check",n:"P \u5C9B 01 \u53F7\u67DC\u53F0",x:169.78,y:69.2,a:1.5708},{f:3,t:"check",n:"P \u5C9B 02 \u53F7\u67DC\u53F0",x:169.78,y:73.8,a:1.5708},{f:3,t:"check",n:"P \u5C9B 03 \u53F7\u67DC\u53F0",x:169.78,y:78.4,a:1.5708},{f:3,t:"check",n:"P \u5C9B 04 \u53F7\u67DC\u53F0",x:169.78,y:83,a:1.5708},{f:3,t:"check",n:"P \u5C9B 05 \u53F7\u67DC\u53F0",x:169.78,y:87.6,a:1.5708},{f:3,t:"check",n:"P \u5C9B 06 \u53F7\u67DC\u53F0",x:169.78,y:92.2,a:1.5708},{f:3,t:"check",n:"P \u5C9B 07 \u53F7\u67DC\u53F0",x:169.78,y:96.8,a:1.5708},{f:3,t:"check",n:"P \u5C9B 08 \u53F7\u67DC\u53F0",x:169.78,y:101.4,a:1.5708},{f:3,t:"check",n:"P \u5C9B 09 \u53F7\u67DC\u53F0",x:169.78,y:106,a:1.5708},{f:3,t:"check",n:"P \u5C9B 10 \u53F7\u67DC\u53F0",x:169.78,y:110.6,a:1.5708},{f:3,t:"check",n:"P \u5C9B 11 \u53F7\u67DC\u53F0",x:169.78,y:115.2,a:1.5708},{f:3,t:"check",n:"P \u5C9B 12 \u53F7\u67DC\u53F0",x:169.78,y:119.8,a:1.5708},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:173.05,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:174.35,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:175.65,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:176.95,y:129.87,a:0},{f:3,t:"check",n:"Q \u5C9B 01 \u53F7\u67DC\u53F0",x:215.22,y:69.2,a:-1.5708},{f:3,t:"check",n:"Q \u5C9B 02 \u53F7\u67DC\u53F0",x:215.22,y:73.8,a:-1.5708},{f:3,t:"check",n:"Q \u5C9B 03 \u53F7\u67DC\u53F0",x:215.22,y:78.4,a:-1.5708},{f:3,t:"check",n:"Q \u5C9B 04 \u53F7\u67DC\u53F0",x:215.22,y:83,a:-1.5708},{f:3,t:"check",n:"Q \u5C9B 05 \u53F7\u67DC\u53F0",x:215.22,y:87.6,a:-1.5708},{f:3,t:"check",n:"Q \u5C9B 06 \u53F7\u67DC\u53F0",x:215.22,y:92.2,a:-1.5708},{f:3,t:"check",n:"Q \u5C9B 07 \u53F7\u67DC\u53F0",x:215.22,y:96.8,a:-1.5708},{f:3,t:"check",n:"Q \u5C9B 08 \u53F7\u67DC\u53F0",x:215.22,y:101.4,a:-1.5708},{f:3,t:"check",n:"Q \u5C9B 09 \u53F7\u67DC\u53F0",x:215.22,y:106,a:-1.5708},{f:3,t:"check",n:"Q \u5C9B 10 \u53F7\u67DC\u53F0",x:215.22,y:110.6,a:-1.5708},{f:3,t:"check",n:"Q \u5C9B 11 \u53F7\u67DC\u53F0",x:215.22,y:115.2,a:-1.5708},{f:3,t:"check",n:"Q \u5C9B 12 \u53F7\u67DC\u53F0",x:215.22,y:119.8,a:-1.5708},{f:3,t:"check",n:"Q \u5C9B 01 \u53F7\u67DC\u53F0",x:204.78,y:69.2,a:1.5708},{f:3,t:"check",n:"Q \u5C9B 02 \u53F7\u67DC\u53F0",x:204.78,y:73.8,a:1.5708},{f:3,t:"check",n:"Q \u5C9B 03 \u53F7\u67DC\u53F0",x:204.78,y:78.4,a:1.5708},{f:3,t:"check",n:"Q \u5C9B 04 \u53F7\u67DC\u53F0",x:204.78,y:83,a:1.5708},{f:3,t:"check",n:"Q \u5C9B 05 \u53F7\u67DC\u53F0",x:204.78,y:87.6,a:1.5708},{f:3,t:"check",n:"Q \u5C9B 06 \u53F7\u67DC\u53F0",x:204.78,y:92.2,a:1.5708},{f:3,t:"check",n:"Q \u5C9B 07 \u53F7\u67DC\u53F0",x:204.78,y:96.8,a:1.5708},{f:3,t:"check",n:"Q \u5C9B 08 \u53F7\u67DC\u53F0",x:204.78,y:101.4,a:1.5708},{f:3,t:"check",n:"Q \u5C9B 09 \u53F7\u67DC\u53F0",x:204.78,y:106,a:1.5708},{f:3,t:"check",n:"Q \u5C9B 10 \u53F7\u67DC\u53F0",x:204.78,y:110.6,a:1.5708},{f:3,t:"check",n:"Q \u5C9B 11 \u53F7\u67DC\u53F0",x:204.78,y:115.2,a:1.5708},{f:3,t:"check",n:"Q \u5C9B 12 \u53F7\u67DC\u53F0",x:204.78,y:119.8,a:1.5708},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:208.05,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:209.35,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:210.65,y:129.87,a:0},{f:3,t:"check",n:"\u81EA\u52A9\u503C\u673A",x:211.95,y:129.87,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:210,y:60.25,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:210,y:59.75,a:3.1416},{f:3,t:"door",n:"41 \u53F7\u95E8",x:-224,y:165.4,a:3.1416},{f:3,t:"door",n:"42 \u53F7\u95E8",x:-153,y:165.4,a:3.1416},{f:3,t:"door",n:"43 \u53F7\u95E8",x:-118,y:165.4,a:3.1416},{f:3,t:"door",n:"44 \u53F7\u95E8",x:-49,y:165.4,a:3.1416},{f:3,t:"door",n:"45 \u53F7\u95E8",x:-14,y:165.4,a:3.1416},{f:3,t:"door",n:"46 \u53F7\u95E8",x:58,y:165.4,a:3.1416},{f:3,t:"door",n:"47 \u53F7\u95E8",x:93,y:165.4,a:3.1416},{f:3,t:"door",n:"48 \u53F7\u95E8",x:198,y:165.4,a:3.1416},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-185.5,y:154.25,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-185.5,y:153.75,a:3.1416},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-113.5,y:154.25,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-113.5,y:153.75,a:3.1416},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-29.5,y:154.25,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-29.5,y:153.75,a:3.1416},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:44.5,y:154.25,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:44.5,y:153.75,a:3.1416},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:128.5,y:154.25,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:128.5,y:153.75,a:3.1416},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:200.5,y:154.25,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:200.5,y:153.75,a:3.1416},{f:3,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:-210,y:24.44,a:0,store:"coffee"},{f:3,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:-175,y:24.44,a:0,store:"shop"},{f:3,t:"shop",n:"\u4E66\u4E0E\u65C5\u884C",x:-140,y:24.44,a:0,store:"book"},{f:3,t:"shop",n:"\u4E66\u4E0E\u65C5\u884C",x:-70,y:24.44,a:0,store:"book"},{f:3,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:70,y:24.44,a:0,store:"shop"},{f:3,t:"shop",n:"\u4E66\u4E0E\u65C5\u884C",x:105,y:24.44,a:0,store:"book"},{f:3,t:"shop",n:"\u5CAD\u5357\u8336\u70B9",x:175,y:24.44,a:0,store:"tea"},{f:3,t:"shop",n:"\u5CAD\u5357\u8336\u70B9",x:210,y:24.44,a:0,store:"tea"},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-11,y:25,a:0},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-23,y:25,a:0},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-35,y:25,a:0},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:11,y:25,a:0},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:23,y:25,a:0},{f:3,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:35,y:25,a:0},{f:3,t:"sky",n:"\u5929\u7A7A\u821E\u53F0",x:0,y:39,a:0},{f:3,t:"sec",n:"\u56FD\u5185\u5B89\u68C0",x:-133.5,y:-44.59,a:0},{f:3,t:"sec",n:"\u56FD\u5185\u5B89\u68C0",x:-129,y:-44.59,a:0},{f:3,t:"sec",n:"\u56FD\u5185\u5B89\u68C0",x:-124.5,y:-44.59,a:0},{f:3,t:"sec",n:"\u56FD\u5185\u5B89\u68C0",x:-120,y:-44.59,a:0},{f:3,t:"sec",n:"\u56FD\u5185\u5B89\u68C0",x:-115.5,y:-44.59,a:0},{f:3,t:"sec",n:"\u56FD\u5185\u5B89\u68C0",x:-111,y:-44.59,a:0},{f:3,t:"sec",n:"\u56FD\u5185\u5B89\u68C0",x:-106.5,y:-44.59,a:0},{f:3,t:"sec",n:"\u56FD\u5185\u5B89\u68C0",x:-102,y:-44.59,a:0},{f:3,t:"sec",n:"\u56FD\u5185\u5B89\u68C0",x:-97.5,y:-44.59,a:0},{f:3,t:"sec",n:"\u56FD\u5185\u5B89\u68C0",x:-93,y:-44.59,a:0},{f:3,t:"sec",n:"\u56FD\u5185\u5B89\u68C0",x:-88.5,y:-44.59,a:0},{f:3,t:"sec",n:"\u56FD\u9645\u8054\u68C0",x:116.5,y:-44.59,a:0},{f:3,t:"sec",n:"\u56FD\u9645\u8054\u68C0",x:121,y:-44.59,a:0},{f:3,t:"sec",n:"\u56FD\u9645\u8054\u68C0",x:125.5,y:-44.59,a:0},{f:3,t:"sec",n:"\u56FD\u9645\u8054\u68C0",x:130,y:-44.59,a:0},{f:3,t:"sec",n:"\u56FD\u9645\u8054\u68C0",x:134.5,y:-44.59,a:0},{f:3,t:"sec",n:"\u56FD\u9645\u8054\u68C0",x:139,y:-44.59,a:0},{f:3,t:"sec",n:"\u56FD\u9645\u8054\u68C0",x:143.5,y:-44.59,a:0},{f:3,t:"sec",n:"\u56FD\u9645\u8054\u68C0",x:148,y:-44.59,a:0},{f:3,t:"sec",n:"\u56FD\u9645\u8054\u68C0",x:152.5,y:-44.59,a:0},{f:3,t:"sec",n:"\u56FD\u9645\u8054\u68C0",x:157,y:-44.59,a:0},{f:3,t:"sec",n:"\u56FD\u9645\u8054\u68C0",x:161.5,y:-44.59,a:0},{f:3,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:-250,y:-74.56,a:0,store:"coffee"},{f:3,t:"shop",n:"\u5CAD\u5357\u8336\u70B9",x:-190,y:-74.56,a:0,store:"tea"},{f:3,t:"shop",n:"\u4E66\u4E0E\u65C5\u884C",x:-50,y:-74.56,a:0,store:"book"},{f:3,t:"shop",n:"\u4E66\u4E0E\u65C5\u884C",x:0,y:-74.56,a:0,store:"book"},{f:3,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:50,y:-74.56,a:0,store:"shop"},{f:3,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:230,y:-74.56,a:0,store:"coffee"},{f:3,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:267,y:-74.56,a:0,store:"shop"},{f:2,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:-243,y:-127.44,a:3.1416,store:"shop"},{f:2,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:-161,y:-127.44,a:3.1416,store:"coffee"},{f:2,t:"shop",n:"\u5CAD\u5357\u8336\u70B9",x:-96,y:-127.44,a:3.1416,store:"tea"},{f:2,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:-25,y:-127.44,a:3.1416,store:"coffee"},{f:2,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-465,y:159.25,a:0},{f:2,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-465,y:158.75,a:3.1416},{f:2,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:-346.56,y:159,a:-1.5708,store:"coffee"},{f:2,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-465,y:505.25,a:0},{f:2,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-465,y:504.75,a:3.1416},{f:2,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:-346.56,y:505,a:-1.5708,store:"coffee"},{f:2,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-465,y:-302.75,a:0},{f:2,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-465,y:-303.25,a:3.1416},{f:2,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:-346.56,y:-235,a:-1.5708,store:"coffee"},{f:2,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:346.56,y:159,a:1.5708,store:"coffee"},{f:2,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:346.56,y:505,a:1.5708,store:"coffee"},{f:2,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:346.56,y:-235,a:1.5708,store:"coffee"},{f:3,t:"shop",n:"\u5CAD\u5357\u8336\u70B9",x:-243,y:-127.44,a:3.1416,store:"tea"},{f:3,t:"shop",n:"\u4E66\u4E0E\u65C5\u884C",x:-161,y:-127.44,a:3.1416,store:"book"},{f:3,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:-96,y:-127.44,a:3.1416,store:"coffee"},{f:3,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:-25,y:-127.44,a:3.1416,store:"coffee"},{f:3,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:29,y:-127.44,a:3.1416,store:"shop"},{f:3,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:95,y:-127.44,a:3.1416,store:"shop"},{f:3,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:165,y:-127.44,a:3.1416,store:"shop"},{f:3,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:237,y:-127.44,a:3.1416,store:"shop"},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:465,y:159.25,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:465,y:158.75,a:3.1416},{f:3,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:346.56,y:159,a:1.5708,store:"coffee"},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:465,y:505.25,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:465,y:504.75,a:3.1416},{f:3,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:346.56,y:505,a:1.5708,store:"coffee"},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:465,y:-302.75,a:0},{f:3,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:465,y:-303.25,a:3.1416},{f:3,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:346.56,y:-235,a:1.5708,store:"coffee"},{f:4,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:-243,y:-127.44,a:3.1416,store:"shop"},{f:4,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:-161,y:-127.44,a:3.1416,store:"shop"},{f:4,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:-96,y:-127.44,a:3.1416,store:"coffee"},{f:4,t:"shop",n:"\u4E66\u4E0E\u65C5\u884C",x:-25,y:-127.44,a:3.1416,store:"book"},{f:4,t:"shop",n:"\u4E66\u4E0E\u65C5\u884C",x:29,y:-127.44,a:3.1416,store:"book"},{f:4,t:"shop",n:"\u5CAD\u5357\u8336\u70B9",x:95,y:-127.44,a:3.1416,store:"tea"},{f:4,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:165,y:-127.44,a:3.1416,store:"shop"},{f:4,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:237,y:-127.44,a:3.1416,store:"coffee"},{f:2,t:"shop",n:"\u5CAD\u5357\u8336\u70B9",x:-68,y:63.44,a:0,store:"tea"},{f:2,t:"shop",n:"\u5CAD\u5357\u8336\u70B9",x:71,y:63.44,a:0,store:"tea"},{f:1,t:"bag",n:"31 \u53F7\u8F6C\u76D8",x:-205,y:44.5,a:0,belt:31},{f:1,t:"bag",n:"31 \u53F7\u8F6C\u76D8",x:-205,y:1.5,a:3.1416,belt:31},{f:1,t:"bag",n:"31 \u53F7\u8F6C\u76D8",x:-209.55,y:22,a:1.5708,belt:31},{f:1,t:"bag",n:"31 \u53F7\u8F6C\u76D8",x:-200.45,y:22,a:-1.5708,belt:31},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-205,y:79,a:0},{f:1,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:-205,y:115.56,a:3.1416,store:"shop"},{f:1,t:"bag",n:"32 \u53F7\u8F6C\u76D8",x:-185,y:44.5,a:0,belt:32},{f:1,t:"bag",n:"32 \u53F7\u8F6C\u76D8",x:-185,y:1.5,a:3.1416,belt:32},{f:1,t:"bag",n:"32 \u53F7\u8F6C\u76D8",x:-189.55,y:22,a:1.5708,belt:32},{f:1,t:"bag",n:"32 \u53F7\u8F6C\u76D8",x:-180.45,y:22,a:-1.5708,belt:32},{f:1,t:"bag",n:"33 \u53F7\u8F6C\u76D8",x:-165,y:44.5,a:0,belt:33},{f:1,t:"bag",n:"33 \u53F7\u8F6C\u76D8",x:-165,y:1.5,a:3.1416,belt:33},{f:1,t:"bag",n:"33 \u53F7\u8F6C\u76D8",x:-169.55,y:22,a:1.5708,belt:33},{f:1,t:"bag",n:"33 \u53F7\u8F6C\u76D8",x:-160.45,y:22,a:-1.5708,belt:33},{f:1,t:"bag",n:"34 \u53F7\u8F6C\u76D8",x:-145,y:44.5,a:0,belt:34},{f:1,t:"bag",n:"34 \u53F7\u8F6C\u76D8",x:-145,y:1.5,a:3.1416,belt:34},{f:1,t:"bag",n:"34 \u53F7\u8F6C\u76D8",x:-149.55,y:22,a:1.5708,belt:34},{f:1,t:"bag",n:"34 \u53F7\u8F6C\u76D8",x:-140.45,y:22,a:-1.5708,belt:34},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-145,y:79,a:0},{f:1,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:-145,y:115.56,a:3.1416,store:"shop"},{f:1,t:"bag",n:"35 \u53F7\u8F6C\u76D8",x:-125,y:44.5,a:0,belt:35},{f:1,t:"bag",n:"35 \u53F7\u8F6C\u76D8",x:-125,y:1.5,a:3.1416,belt:35},{f:1,t:"bag",n:"35 \u53F7\u8F6C\u76D8",x:-129.55,y:22,a:1.5708,belt:35},{f:1,t:"bag",n:"35 \u53F7\u8F6C\u76D8",x:-120.45,y:22,a:-1.5708,belt:35},{f:1,t:"bag",n:"36 \u53F7\u8F6C\u76D8",x:-105,y:44.5,a:0,belt:36},{f:1,t:"bag",n:"36 \u53F7\u8F6C\u76D8",x:-105,y:1.5,a:3.1416,belt:36},{f:1,t:"bag",n:"36 \u53F7\u8F6C\u76D8",x:-109.55,y:22,a:1.5708,belt:36},{f:1,t:"bag",n:"36 \u53F7\u8F6C\u76D8",x:-100.45,y:22,a:-1.5708,belt:36},{f:1,t:"bag",n:"37 \u53F7\u8F6C\u76D8",x:-85,y:44.5,a:0,belt:37},{f:1,t:"bag",n:"37 \u53F7\u8F6C\u76D8",x:-85,y:1.5,a:3.1416,belt:37},{f:1,t:"bag",n:"37 \u53F7\u8F6C\u76D8",x:-89.55,y:22,a:1.5708,belt:37},{f:1,t:"bag",n:"37 \u53F7\u8F6C\u76D8",x:-80.45,y:22,a:-1.5708,belt:37},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-85,y:79,a:0},{f:1,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:-85,y:115.56,a:3.1416,store:"shop"},{f:1,t:"bag",n:"38 \u53F7\u8F6C\u76D8",x:-65,y:44.5,a:0,belt:38},{f:1,t:"bag",n:"38 \u53F7\u8F6C\u76D8",x:-65,y:1.5,a:3.1416,belt:38},{f:1,t:"bag",n:"38 \u53F7\u8F6C\u76D8",x:-69.55,y:22,a:1.5708,belt:38},{f:1,t:"bag",n:"38 \u53F7\u8F6C\u76D8",x:-60.45,y:22,a:-1.5708,belt:38},{f:1,t:"bag",n:"39 \u53F7\u8F6C\u76D8",x:-45,y:44.5,a:0,belt:39},{f:1,t:"bag",n:"39 \u53F7\u8F6C\u76D8",x:-45,y:1.5,a:3.1416,belt:39},{f:1,t:"bag",n:"39 \u53F7\u8F6C\u76D8",x:-49.55,y:22,a:1.5708,belt:39},{f:1,t:"bag",n:"39 \u53F7\u8F6C\u76D8",x:-40.45,y:22,a:-1.5708,belt:39},{f:1,t:"bag",n:"40 \u53F7\u8F6C\u76D8",x:-25,y:44.5,a:0,belt:40},{f:1,t:"bag",n:"40 \u53F7\u8F6C\u76D8",x:-25,y:1.5,a:3.1416,belt:40},{f:1,t:"bag",n:"40 \u53F7\u8F6C\u76D8",x:-29.55,y:22,a:1.5708,belt:40},{f:1,t:"bag",n:"40 \u53F7\u8F6C\u76D8",x:-20.45,y:22,a:-1.5708,belt:40},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:-25,y:79,a:0},{f:1,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:-25,y:115.56,a:3.1416,store:"shop"},{f:1,t:"bag",n:"41 \u53F7\u8F6C\u76D8",x:-5,y:44.5,a:0,belt:41},{f:1,t:"bag",n:"41 \u53F7\u8F6C\u76D8",x:-5,y:1.5,a:3.1416,belt:41},{f:1,t:"bag",n:"41 \u53F7\u8F6C\u76D8",x:-9.55,y:22,a:1.5708,belt:41},{f:1,t:"bag",n:"41 \u53F7\u8F6C\u76D8",x:-.45,y:22,a:-1.5708,belt:41},{f:1,t:"bag",n:"42 \u53F7\u8F6C\u76D8",x:25,y:44.5,a:0,belt:42},{f:1,t:"bag",n:"42 \u53F7\u8F6C\u76D8",x:25,y:1.5,a:3.1416,belt:42},{f:1,t:"bag",n:"42 \u53F7\u8F6C\u76D8",x:20.45,y:22,a:1.5708,belt:42},{f:1,t:"bag",n:"42 \u53F7\u8F6C\u76D8",x:29.55,y:22,a:-1.5708,belt:42},{f:1,t:"bag",n:"43 \u53F7\u8F6C\u76D8",x:45,y:44.5,a:0,belt:43},{f:1,t:"bag",n:"43 \u53F7\u8F6C\u76D8",x:45,y:1.5,a:3.1416,belt:43},{f:1,t:"bag",n:"43 \u53F7\u8F6C\u76D8",x:40.45,y:22,a:1.5708,belt:43},{f:1,t:"bag",n:"43 \u53F7\u8F6C\u76D8",x:49.55,y:22,a:-1.5708,belt:43},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:45,y:79,a:0},{f:1,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:45,y:115.56,a:3.1416,store:"shop"},{f:1,t:"bag",n:"44 \u53F7\u8F6C\u76D8",x:65,y:44.5,a:0,belt:44},{f:1,t:"bag",n:"44 \u53F7\u8F6C\u76D8",x:65,y:1.5,a:3.1416,belt:44},{f:1,t:"bag",n:"44 \u53F7\u8F6C\u76D8",x:60.45,y:22,a:1.5708,belt:44},{f:1,t:"bag",n:"44 \u53F7\u8F6C\u76D8",x:69.55,y:22,a:-1.5708,belt:44},{f:1,t:"bag",n:"45 \u53F7\u8F6C\u76D8",x:85,y:44.5,a:0,belt:45},{f:1,t:"bag",n:"45 \u53F7\u8F6C\u76D8",x:85,y:1.5,a:3.1416,belt:45},{f:1,t:"bag",n:"45 \u53F7\u8F6C\u76D8",x:80.45,y:22,a:1.5708,belt:45},{f:1,t:"bag",n:"45 \u53F7\u8F6C\u76D8",x:89.55,y:22,a:-1.5708,belt:45},{f:1,t:"bag",n:"46 \u53F7\u8F6C\u76D8",x:105,y:44.5,a:0,belt:46},{f:1,t:"bag",n:"46 \u53F7\u8F6C\u76D8",x:105,y:1.5,a:3.1416,belt:46},{f:1,t:"bag",n:"46 \u53F7\u8F6C\u76D8",x:100.45,y:22,a:1.5708,belt:46},{f:1,t:"bag",n:"46 \u53F7\u8F6C\u76D8",x:109.55,y:22,a:-1.5708,belt:46},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:105,y:79,a:0},{f:1,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:105,y:115.56,a:3.1416,store:"shop"},{f:1,t:"bag",n:"47 \u53F7\u8F6C\u76D8",x:125,y:44.5,a:0,belt:47},{f:1,t:"bag",n:"47 \u53F7\u8F6C\u76D8",x:125,y:1.5,a:3.1416,belt:47},{f:1,t:"bag",n:"47 \u53F7\u8F6C\u76D8",x:120.45,y:22,a:1.5708,belt:47},{f:1,t:"bag",n:"47 \u53F7\u8F6C\u76D8",x:129.55,y:22,a:-1.5708,belt:47},{f:1,t:"bag",n:"48 \u53F7\u8F6C\u76D8",x:145,y:44.5,a:0,belt:48},{f:1,t:"bag",n:"48 \u53F7\u8F6C\u76D8",x:145,y:1.5,a:3.1416,belt:48},{f:1,t:"bag",n:"48 \u53F7\u8F6C\u76D8",x:140.45,y:22,a:1.5708,belt:48},{f:1,t:"bag",n:"48 \u53F7\u8F6C\u76D8",x:149.55,y:22,a:-1.5708,belt:48},{f:1,t:"bag",n:"49 \u53F7\u8F6C\u76D8",x:165,y:44.5,a:0,belt:49},{f:1,t:"bag",n:"49 \u53F7\u8F6C\u76D8",x:165,y:1.5,a:3.1416,belt:49},{f:1,t:"bag",n:"49 \u53F7\u8F6C\u76D8",x:160.45,y:22,a:1.5708,belt:49},{f:1,t:"bag",n:"49 \u53F7\u8F6C\u76D8",x:169.55,y:22,a:-1.5708,belt:49},{f:1,t:"seat",n:"\u5019\u673A\u5EA7\u6905",x:165,y:79,a:0},{f:1,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:165,y:115.56,a:3.1416,store:"shop"},{f:1,t:"bag",n:"50 \u53F7\u8F6C\u76D8",x:185,y:44.5,a:0,belt:50},{f:1,t:"bag",n:"50 \u53F7\u8F6C\u76D8",x:185,y:1.5,a:3.1416,belt:50},{f:1,t:"bag",n:"50 \u53F7\u8F6C\u76D8",x:180.45,y:22,a:1.5708,belt:50},{f:1,t:"bag",n:"50 \u53F7\u8F6C\u76D8",x:189.55,y:22,a:-1.5708,belt:50},{f:1,t:"bag",n:"51 \u53F7\u8F6C\u76D8",x:205,y:44.5,a:0,belt:51},{f:1,t:"bag",n:"51 \u53F7\u8F6C\u76D8",x:205,y:1.5,a:3.1416,belt:51},{f:1,t:"bag",n:"51 \u53F7\u8F6C\u76D8",x:200.45,y:22,a:1.5708,belt:51},{f:1,t:"bag",n:"51 \u53F7\u8F6C\u76D8",x:209.55,y:22,a:-1.5708,belt:51},{f:1,t:"door",n:"49 \u53F7\u95E8",x:-200,y:157,a:3.1416},{f:1,t:"door",n:"50 \u53F7\u95E8",x:-123,y:157,a:3.1416},{f:1,t:"door",n:"51 \u53F7\u95E8",x:-57,y:157,a:3.1416},{f:1,t:"door",n:"52 \u53F7\u95E8",x:57,y:157,a:3.1416},{f:1,t:"door",n:"53 \u53F7\u95E8",x:123,y:157,a:3.1416},{f:1,t:"door",n:"54 \u53F7\u95E8",x:200,y:157,a:3.1416},{f:4,t:"shop",n:"\u5CAD\u5357\u8336\u70B9",x:-231,y:-22.56,a:0,store:"tea"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-229.79,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-229.79,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-229.79,y:12,a:1.5708},{f:4,t:"shop",n:"\u4E66\u4E0E\u65C5\u884C",x:-210,y:-22.56,a:0,store:"book"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-208.79,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-208.79,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-208.79,y:12,a:1.5708},{f:4,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:-189,y:-22.56,a:0,store:"shop"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-187.79,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-187.79,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-187.79,y:12,a:1.5708},{f:4,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:-168,y:-22.56,a:0,store:"coffee"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-166.79,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-166.79,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-166.79,y:12,a:1.5708},{f:4,t:"shop",n:"\u5CAD\u5357\u8336\u70B9",x:-147,y:-22.56,a:0,store:"tea"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-145.79,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-145.79,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-145.79,y:12,a:1.5708},{f:4,t:"shop",n:"\u4E66\u4E0E\u65C5\u884C",x:-126,y:-22.56,a:0,store:"book"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-124.79,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-124.79,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-124.79,y:12,a:1.5708},{f:4,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:-105,y:-22.56,a:0,store:"shop"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-103.79,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-103.79,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-103.79,y:12,a:1.5708},{f:4,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:-84,y:-22.56,a:0,store:"coffee"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-82.79,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-82.79,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-82.79,y:12,a:1.5708},{f:4,t:"shop",n:"\u5CAD\u5357\u8336\u70B9",x:-63,y:-22.56,a:0,store:"tea"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-61.79,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-61.79,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-61.79,y:12,a:1.5708},{f:4,t:"shop",n:"\u4E66\u4E0E\u65C5\u884C",x:-42,y:-22.56,a:0,store:"book"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-40.79,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-40.79,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-40.79,y:12,a:1.5708},{f:4,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:-21,y:-22.56,a:0,store:"shop"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-19.79,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-19.79,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:-19.79,y:12,a:1.5708},{f:4,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:0,y:-22.56,a:0,store:"coffee"},{f:4,t:"shop",n:"\u5CAD\u5357\u8336\u70B9",x:21,y:-22.56,a:0,store:"tea"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:22.21,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:22.21,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:22.21,y:12,a:1.5708},{f:4,t:"shop",n:"\u4E66\u4E0E\u65C5\u884C",x:42,y:-22.56,a:0,store:"book"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:43.21,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:43.21,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:43.21,y:12,a:1.5708},{f:4,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:63,y:-22.56,a:0,store:"shop"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:64.21,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:64.21,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:64.21,y:12,a:1.5708},{f:4,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:84,y:-22.56,a:0,store:"coffee"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:85.21,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:85.21,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:85.21,y:12,a:1.5708},{f:4,t:"shop",n:"\u5CAD\u5357\u8336\u70B9",x:105,y:-22.56,a:0,store:"tea"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:106.21,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:106.21,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:106.21,y:12,a:1.5708},{f:4,t:"shop",n:"\u4E66\u4E0E\u65C5\u884C",x:126,y:-22.56,a:0,store:"book"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:127.21,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:127.21,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:127.21,y:12,a:1.5708},{f:4,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:147,y:-22.56,a:0,store:"shop"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:148.21,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:148.21,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:148.21,y:12,a:1.5708},{f:4,t:"shop",n:"\u4E91\u95F4\u5496\u5561",x:168,y:-22.56,a:0,store:"coffee"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:169.21,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:169.21,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:169.21,y:12,a:1.5708},{f:4,t:"shop",n:"\u5CAD\u5357\u8336\u70B9",x:189,y:-22.56,a:0,store:"tea"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:190.21,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:190.21,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:190.21,y:12,a:1.5708},{f:4,t:"shop",n:"\u4E66\u4E0E\u65C5\u884C",x:210,y:-22.56,a:0,store:"book"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:211.21,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:211.21,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:211.21,y:12,a:1.5708},{f:4,t:"shop",n:"\u65C5\u884C\u7528\u54C1",x:231,y:-22.56,a:0,store:"shop"},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:232.21,y:-6,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:232.21,y:4,a:1.5708},{f:4,t:"seat",n:"\u9910\u5385\u5EA7\u4F4D",x:232.21,y:12,a:1.5708},{f:4,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-147,y:15.75,a:3.1416},{f:4,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-147,y:16.25,a:6.2832},{f:4,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-68,y:15.75,a:3.1416},{f:4,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:-68,y:16.25,a:6.2832},{f:4,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:78,y:15.75,a:3.1416},{f:4,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:78,y:16.25,a:6.2832},{f:4,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:147,y:15.75,a:3.1416},{f:4,t:"board",n:"\u822A\u73ED\u663E\u793A\u5C4F",x:147,y:16.25,a:6.2832}],lights:["lamp","light","cyan","aqua","rose","violet","gold"]};var Kf="1101946b02316d03cc19b3260d2fecda88099163beb3b6777d2b172f00829fc4",v3="/api/v2/walk/model.glb";async function Zf(s,e){let t=s.getReader(),n=new Uint8Array(50579724),i=0;try{for(;;){let{value:r,done:a}=await t.read();if(a)break;n.set(r,i),i+=r.length,e(Math.floor(100*i/50579724))}if(i!==50579724)throw Error("Incomplete model");return n.buffer}finally{t.cancel().catch(()=>{})}}async function M3(s,e){if(s.size===50579724)return s.arrayBuffer();if(!/\.html$/i.test(s.name)||s.size>16*1024*1024)throw Error("Unexpected file");let t=await s.text(),n='<script id="data" type="application/octet-stream">',i=t.indexOf(n),r=t.indexOf("<\/script>",i+n.length);if(i<0||r<0)throw Error("Missing model");let a=atob(t.slice(i+n.length,r)),o=new Uint8Array(a.length);for(let l=0;l<o.length;l++)o[l]=a.charCodeAt(l);return Zf(new Blob([o]).stream().pipeThrough(new DecompressionStream("gzip")),e)}async function Jf(s){let e=document.createElement("span");e.setAttribute("role","status");let t=document.createElement("button");t.type="button",t.className="primary",t.textContent="\u6253\u5F00\u672C\u5730\u6A21\u578B";let n=document.createElement("button");n.type="button",n.textContent="\u91CD\u65B0\u52A0\u8F7D",n.style.marginLeft="8px";let i=document.createElement("input");i.type="file",i.accept=".glb,.html",i.hidden=!0;let r=document.createElement("small");r.textContent="\u53EF\u9009 T2-interior.glb \u6216 GateMate-T2-Walk.html\uFF0C\u6587\u4EF6\u4EC5\u5728\u672C\u673A\u8BFB\u53D6\u3002",e.style.cssText="display:block;margin:0 0 16px;color:white",s.style.cssText="width:min(92vw,480px);font-size:14px;letter-spacing:.03em",s.replaceChildren(e,t,n,i,r);let a;return new Promise(o=>{async function l(c){a?.abort();let h=a=new AbortController,{signal:u}=h;n.hidden=!0;let f=c?"\u6B63\u5728\u8BFB\u53D6\u672C\u5730\u6A21\u578B":"\u6B63\u5728\u52A0\u8F7D\u767D\u4E91\u673A\u573A T2";e.textContent=f+"\u2026";let p=-1;function g(x){!u.aborted&&x!==p&&(p=x,e.textContent=f+"\u3000"+x+"%")}try{let x,m;if(c)x=await M3(c,g);else{let d=await fetch(v3,{signal:u});if(!d.ok)throw Error("Model unavailable");m=d.headers.get("ETag"),x=await Zf(d.body,g)}if(u.aborted)return;if(crypto.subtle){let d=new Uint8Array(await crypto.subtle.digest("SHA-256",x));if(Array.from(d,S=>S.toString(16).padStart(2,"0")).join("")!==Kf)throw Error("Model mismatch")}else if(m!=='"'+Kf+'"')throw Error("Secure context required");if(u.aborted)return;s.textContent="\u6B63\u5728\u51C6\u5907\u51FA\u53D1\u5927\u5385\u2026",o(x)}catch{if(u.aborted)return;n.hidden=!1,e.textContent=c?crypto.subtle?"\u65E0\u6CD5\u6821\u9A8C\u6587\u4EF6\uFF0C\u8BF7\u9009\u62E9\u539F\u7248 T2 \u6A21\u578B\u3002":"\u8BF7\u901A\u8FC7 localhost \u6216 HTTPS \u6253\u5F00\u9875\u9762\u4EE5\u6821\u9A8C\u672C\u5730\u6587\u4EF6\u3002":"\u6682\u65F6\u65E0\u6CD5\u52A0\u8F7D T2\uFF0C\u53EF\u6253\u5F00\u672C\u5730\u6A21\u578B\u6216\u91CD\u8BD5\u3002"}}t.onclick=()=>i.click(),i.onchange=()=>{let c=i.files[0];i.value="",c&&l(c)},n.onclick=()=>l(),l()})}async function xh(s,e,t){let n=await fetch("/api/v2/walk/plan",{method:"POST",signal:t,headers:{"Content-Type":"application/json"},body:JSON.stringify({...s,...e})}),i=await n.json();if(!n.ok)throw Error(i.detail||"\u6682\u65F6\u65E0\u6CD5\u89C4\u5212\u884C\u7A0B");if(i.version!=="T2Walk-358ee06")throw Error("\u5730\u56FE\u7248\u672C\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u3002");return i}var kt=s=>document.getElementById(s),gh=s=>Math.ceil(Math.abs(s)/60)+" \u5206\u949F";function ec(s){return s.kind==="lift"?s.name+" \u2192 "+s.to_floor+"F":s.kind==="gate"?s.name+" \u767B\u673A\u53E3":s.name}function $f({position:s,options:e,gates:t,begin:n,cancel:i,panel:r,active:a}){kt("content").replaceChildren(kt("plan-template").content.cloneNode(!0));let l=kt("plan-form"),c=kt("plan-result"),h=kt("begin-guide");for(let T of t){let S=new Option(T.n+"\u3000\xB7\u3000"+T.f+"F",T.n);S.disabled=s.stage>0&&T.n[0]!==e.gate[0],kt("walk-gate").add(S)}kt("walk-gate").value=e.gate,kt("walk-time").value=e.minutes_left,kt("walk-speed").value=e.speed,kt("walk-coffee").checked=e.coffee,kt("walk-from").textContent=s.floor+"F \u5F53\u524D\u4F4D\u7F6E\u3000/\u3000"+["\u5F85\u503C\u673A","\u5DF2\u503C\u673A","\u5DF2\u8FC7\u5B89\u68C0"][s.stage],kt("end-guide").hidden=!a,kt("end-guide").onclick=()=>{r.close(),i()};let u,f,p,g,x=()=>{u?.abort(),clearTimeout(g)};function m(){r.open&&c.isConnected||(r.removeEventListener("close",m),x())}r.addEventListener("close",m);async function d(){let{signal:T}=u=new AbortController;p={gate:kt("walk-gate").value,minutes_left:Number(kt("walk-time").value),speed:Number(kt("walk-speed").value),coffee:kt("walk-coffee").checked,buffer_min:e.buffer_min};try{if(f=await xh(s,p,T),T.aborted||!c.isConnected)return;let{schedule:S,steps:M}=f,E=S.status==="late"?"\u9884\u8BA1\u665A\u5230 "+gh(S.margin_s):"\u9884\u8BA1\u63D0\u524D "+Math.floor(S.margin_s/60)+" \u5206\u949F"+(S.status==="tight"?"\uFF0C\u4F59\u91CF\u4E0D\u8DB3":""),A=document.createElement("div");A.className="plan-summary "+S.status;let I=document.createElement("strong");I.textContent="PAJP\u3000"+Math.round(f.distance_m)+" m\u3000\xB7\u3000"+gh(S.elapsed_s);let P=document.createElement("span");P.textContent=E,A.append(I,P);let b=document.createElement("ol");for(let y of M){let R=document.createElement("li"),L=document.createElement("span");L.textContent=y.floor+"F\u3000"+ec(y);let B=document.createElement("span");B.textContent=Math.round(y.distance_m)+" m"+(y.service_s?"\u3000+ "+(y.service_s<60?y.service_s+" \u79D2":gh(y.service_s)):""),R.append(L,B),b.append(R)}c.replaceChildren(A,b),S.excluded.length&&c.append("\u5DF2\u7565\u8FC7\u5496\u5561\u505C\u7559\uFF0C\u4F18\u5148\u7559\u51FA\u767B\u673A\u65F6\u95F4\u3002"),h.disabled=!1}catch(S){T.aborted||(c.textContent=S.message+" \u8BF7\u68C0\u67E5\u540E\u7AEF\u540E\u91CD\u8BD5\u3002")}}l.oninput=()=>{x(),h.disabled=!0,c.textContent=l.checkValidity()?"\u6B63\u5728\u8BA1\u7B97\u8DEF\u7EBF\u2026":"\u8BF7\u8F93\u5165 0 \u81F3 1440 \u4E4B\u95F4\u7684\u6574\u6570\u5206\u949F\u3002",l.checkValidity()&&(g=setTimeout(d,130))},l.onsubmit=T=>{T.preventDefault(),!h.disabled&&(r.close(),n(f,p))},d()}function jf(s){let e=new Yt({color:16765536,transparent:!0,opacity:.92,side:Bt,depthWrite:!1}),t=new dt(new St,e);return t.renderOrder=2,t.visible=!1,s.add(t),{show(n){t.visible=n&&!!t.geometry.attributes.position},set(n){let i=[];for(let r=1;r<n.length;r++){let[a,o]=n[r-1],[l,c]=n[r],h=Math.hypot(l-a,c-o);if(h<.005)continue;let u=(l-a)/h,f=(c-o)/h,p=(T,S)=>[a+T*u-S*f,.038,o+T*f+S*u],g=p(0,-.07),x=p(0,.07),m=p(h,-.07),d=p(h,.07);i.push(...g,...x,...m,...x,...d,...m);for(let T=1;T<h;T+=3.25)i.push(...p(T,0),...p(T-.43,-.24),...p(T-.43,.24))}t.geometry.dispose(),t.geometry=new St,i.length&&t.geometry.setAttribute("position",new xt(i,3)),this.show(!0)}}}var Qs=class s extends dt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new _t;let n=this,i=t.color!==void 0?new Te(t.color):new Te(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new pn,u=new N,f=new N,p=new N,g=new De,x=new N(0,0,-1),m=new Ke,d=new N,T=new N,S=new Ke,M=new De,E=this.camera,A=new gn(r,a,{samples:c,type:Ai}),I=new Ft({name:l.name!==void 0?l.name:"unspecified",uniforms:Wo.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});I.uniforms.tDiffuse.value=A.texture,I.uniforms.color.value=i,I.uniforms.textureMatrix.value=M,this.material=I,this.onBeforeRender=function(P,b,y){if(f.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(y.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),d.subVectors(f,p),d.dot(u)>0===!0&&this.forceUpdate===!1)return;d.reflect(u).negate(),d.add(f),g.extractRotation(y.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(p),T.subVectors(f,x),T.reflect(u).negate(),T.add(f),E.position.copy(d),E.up.set(0,1,0),E.up.applyMatrix4(g),E.up.reflect(u),E.lookAt(T),E.far=y.far,E.updateMatrixWorld(),E.projectionMatrix.copy(y.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(E.projectionMatrix),M.multiply(E.matrixWorldInverse),M.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(E.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let L=E.projectionMatrix;S.x=(Math.sign(m.x)+L.elements[8])/L.elements[0],S.y=(Math.sign(m.y)+L.elements[9])/L.elements[5],S.z=-1,S.w=(1+L.elements[10])/L.elements[14],m.multiplyScalar(2/m.dot(S)),L.elements[2]=m.x,L.elements[6]=m.y,L.elements[10]=m.z+1-o,L.elements[14]=m.w,n.visible=!1;let B=P.getRenderTarget(),k=P.xr.enabled,z=P.shadowMap.autoUpdate;P.xr.enabled=!1,P.shadowMap.autoUpdate=!1,P.setRenderTarget(A),P.state.buffers.depth.setMask(!0),P.autoClear===!1&&P.clear(),P.render(b,E),P.xr.enabled=k,P.shadowMap.autoUpdate=z,P.setRenderTarget(B);let W=y.viewport;W!==void 0&&P.state.viewport(W),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),n.material.dispose()}}};Qs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var cs={value:0},tc={value:0},er={value:1},ta={value:3},nc={value:new Te(2111828)},ic=document.createElement("canvas");ic.width=ic.height=4096;var Hn=ic.getContext("2d"),rc={value:new Yi(ic)};function b3(s){Hn.resetTransform(),Hn.fillStyle="white",Hn.fillRect(0,0,4096,4096),Hn.setTransform(3.6,0,0,3.6,550*3.6,370*3.6);for(let[e,t,n,i,r]of Vn.obstacles[s]){Hn.save(),Hn.translate(e,t),Hn.rotate(r);for(let[a,o]of[[1.44,.07],[.9,.09],[.5,.14],[.25,.17],[.085,.28],[0,.32]]){let l=a*Math.min(n*1.6,i*1.6,1);Hn.fillStyle="rgba(0,0,0,"+o+")",Hn.fillRect(-n/2-l,-i/2-l,n+2*l,i+2*l)}Hn.restore()}rc.value.needsUpdate=!0}var Mh=`
uniform float day,clock,pulse,deck;
uniform vec3 sky;
uniform sampler2D ao;
float hash(vec2 p){
 vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
}
float shade(vec2 p){return texture2D(ao,vec2((p.x+550.)*3.6/4096.,1.-(p.y+370.)*3.6/4096.)).r;}
float hall(vec2 p){return float(deck==3.)*smoothstep(12.,23.,p.y)*(1.-smoothstep(230.,243.,abs(p.x)))*(1.-smoothstep(167.,182.,p.y));}
float pool(vec2 p){
 vec2 r=vec2(sin(p.x*.45),cos(p.y*.524));return pow(max(0.,1.-.53*dot(r,r)),2.);
}
vec3 lighting(vec2 p){
 float k=hall(p);
 float side=smoothstep(127.,165.,p.y)*k;
 vec3 panels=vec3(.24,.20,.16)*pool(p)+.095*sin(p.x*.145+p.y*.04);
 vec3 base=mix(vec3(.56,.69,.88),vec3(.99,.882,.69),.52+.31*cos(p.x*.18));
 base+=vec3(-.18,.12,.39)*side;
 return (base+panels)*(.85+day*.45)+day*side*vec3(.65,.69,.75);
}
`,Qf=`
attribute vec4 tint;varying vec4 col; varying vec3 P,N;varying vec2 V;
uniform float clock,pulse;
void main(){
 V=uv;col=tint;
 P=position;N=normal;
 if(tint.w>6.5) P.y+=pulse*.88*sin(clock*.9+P.x*.21+P.z*.18);
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,ed=Mh+`
varying vec4 col;varying vec3 P,N;varying vec2 V;
uniform sampler2D atlas;
void main(){
 vec3 q=P-cameraPosition;float d=length(q);vec3 view=-q/d;vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
 float t=col.w;vec3 al=col.rgb;vec3 c=al;float alpha=1.;
 float up=n.y;
 float f=pow(1.-max(0.,dot(view,n)),4.);
 vec3 r=reflect(-view,n);vec2 p=P.xz;
 float hz=hall(p);
 if(t<.5||abs(t-2.)<.4||abs(t-3.)<.4||abs(t-4.)<.4){
  if(t>2.5&&t<3.5){
   vec2 uv=vec2(P.x+P.z,P.y);al*=.92+.055*sin(uv.y*218.+2.5*sin(uv.x*3.4))+.11*hash(floor(uv*vec2(8.,147.)));
  }
  if(t>3.5){
   float rib=smoothstep(.015,.025,abs(fract(P.z*3.)-.5));
   al*=.73+.27*rib;
   al*=.82+.17*cos(P.z*1.047);
  }
  vec3 L=lighting(p);
  float contact=mix(shade(p),1.,smoothstep(0.,1.58,P.y));
  float hemi=.53+.28*up+.22*max(dot(n,normalize(vec3(.7,1.,.4))),0.)+.075*n.z;
  hemi+=.28*smoothstep(6.,25.,P.y);
  vec3 cool=vec3(.21,.32,.53);
  vec3 spec=mix(cool,vec3(.94,.83,.71),.62+.4*sin(r.x*6.))*(.32+.31*r.y);
  float win=pow(max(0.,1.-abs(r.y-.12)),10.);
  spec+=win*(.25+.74*smoothstep(-.55,-.48,sin(33.*r.x+12.*r.z+P.x*.2)))*vec3(.6,.76,1.);
  spec+=pow(max(0.,dot(r,normalize(vec3(.47,.83,-.2)))),42.)*1.2;
  c=al*L*hemi*contact+spec*(.017+.13*f)*contact;
  if(abs(t-2.)<.45)c=mix(c,spec*al*(.6+f),.59);
  c+=vec3(.1,.24,.45)*smoothstep(145.,167.,p.y)*hz*al;
  float weight=exp(-.12*abs(P.y-4.1))*float(hz>.1&&p.y<128.&&p.y>62.&&abs(mod(p.x+17.5,35.)-17.5)<6.);
  c+=al*vec3(.61,.49,.33)*weight;
 }else if(abs(t-1.)<.45){
   c=texture2D(atlas,V).rgb*1.28+vec3(.002,.003,.004);
 }else if(t>6.5){
   c=al*(pulse>0.?2.7:.085);
 }else if(t>5.5){
   vec2 uv=vec2(P.x+P.z,P.y);
   vec2 row=uv*vec2(85.,4.5);
   row.y+=clock*(2.+6.*hash(vec2(floor(row.x),1.)));
   float rain=(step(.977,hash(floor(row)))*smoothstep(.95,.18,fract(row.y))+.19*step(.96,hash(floor(uv*vec2(174.,174.)))))*(1.-day);
   c=vec3(.12,.23,.42)+vec3(.65,.73,.98)*pow(max(0.,cos(r.y*36.)),76.)+rain*.29;
   alpha=.105+.34*f+.28*rain;
 }else{c=al*(t>4.5?3.4:1.);}
 float haze=1.-exp(-.0038*max(d-7.,0.));c=mix(c,sky,haze);
 gl_FragColor=vec4(c,alpha);
 #include <colorspace_fragment>
}`,S3={uniforms:{...Qs.ReflectorShader.uniforms,ao:rc,day:cs,pulse:er,clock:tc,deck:ta,sky:nc},vertexShader:`uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 P;
 void main(){P=(modelMatrix*vec4(position,1.)).xyz;vUv=textureMatrix*vec4(position,1.);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:Mh+`
 uniform sampler2D tDiffuse;varying vec4 vUv;varying vec3 P;
 void main(){
 vec2 p=P.xz;vec3 view=cameraPosition-P;float d=length(view);
 float noise=hash(floor(p*157.));
 vec2 u=fract(p/1.2);u=min(u,1.-u);
 float edge=min(u.x,u.y);
 float tile=hash(floor(p/1.2));
 vec2 c=vUv.xy/vUv.w;
 float fade=1.-smoothstep(7.,56.,d);
 c+=vec2((noise-.5)*.001,(tile-.5)*.002+(noise-.5)*.0025);
 vec2 z=vec2(.0007,.0015+fade*.001);
 vec3 ref=texture2D(tDiffuse,c).rgb*.38;
 ref+=.155*(texture2D(tDiffuse,c+z).rgb+texture2D(tDiffuse,c-z).rgb+texture2D(tDiffuse,c+z*vec2(1.,-1.)).rgb+texture2D(tDiffuse,c-z*vec2(1.,-1.)).rgb);
 float trim=abs(mod(p.x+17.5,35.)-17.5);
 float line=1.-smoothstep(.08,.11,abs(trim-14.5));
 line=max(line,1.-smoothstep(.02,.04,abs(trim-14.25)));
 vec3 base=mix(vec3(.247,.249,.257),vec3(.052,.068,.095),line);
 base*=.89+tile*.125+fade*(noise-.5)*.28;
 base*=1.-.42*fade*(1.-smoothstep(.001,.009+fwidth(edge)*.3,edge));
 float ao1=shade(p);
 float fv=pow(1.-abs(normalize(view).y),3.);
 vec3 diffuse=base*lighting(p)*(.84+.42*day);
 vec3 outp=diffuse*ao1*ao1+ref*(.178+.27*fv)*(.56+.44*ao1);
 float glow=exp(-dot((p-vec2(0.,36.))/vec2(23.,12.),(p-vec2(0.,36.))/vec2(23.,12.)));
 outp+=vec3(.0,.13,.29)*glow*pulse*hall(p);
 gl_FragColor=vec4(mix(outp,sky,1.-exp(-.0045*max(d-14.,0.))),1.);
 #include <colorspace_fragment>
 }`},sc={day:cs,clock:tc,pulse:er,deck:ta,ao:rc,sky:nc,atlas:{value:null}},T3=new Ft({vertexShader:Qf,fragmentShader:ed,uniforms:sc,side:Bt}),w3=new Ft({vertexShader:Qf,fragmentShader:ed,uniforms:sc,side:Bt,transparent:!0,depthWrite:!1,forceSinglePass:!0}),yh={},_h={},vh={};function td(s,e){for(let i=1;i<=4;i++){let r=vh[i]=new sn;e.add(r),r.visible=!1;let a=s.scene.getObjectByName("F"+i),o=new Map;a.traverse(l=>{if(!l.isMesh)return;let c=l.material.name,h=l.geometry,u=l.userData.part||l.parent.userData.part;if(c==="stone"){_h[i]=h.clone().rotateX(Math.PI/2);return}c==="screen"&&(sc.atlas.value=l.material.map,l.material.map.anisotropy=4);let f=c==="glass"?6:u?.includes("808")?7:Vn.lights.includes(c)?5:c==="screen"?1:["steel","alum","chrome","frame"].includes(c)?2:["oak","wood","walnut"].includes(c)?3:c==="roof"?4:0,{position:p,normal:g,uv:x}=h.attributes,m=h.index.array,d=l.material.color,T=new Map;for(let S=0;S<m.length;S+=3){let M=Math.floor(p.getX(m[S])/48)+","+Math.floor(p.getZ(m[S])/48)+(f===6?"T":""),E=o.get(M);E||(E={p:[],n:[],c:[],v:[],i:[],glass:f===6},o.set(M,E));let A=T.get(M);A||(A=new Map,T.set(M,A));for(let I=S;I<S+3;I++){let P=m[I],b=A.get(P);b===void 0&&(b=E.p.length/3,A.set(P,b),E.p.push(p.getX(P),p.getY(P),p.getZ(P)),E.n.push(g.getX(P),g.getY(P),g.getZ(P)),E.c.push(d.r,d.g,d.b,f),E.v.push(x?x.getX(P):0,x?x.getY(P):0)),E.i.push(b)}}}),yh[i]=[];for(let l of o.values()){let c=new St;for(let[u,f,p]of[["position","p",3],["normal","n",3],["tint","c",4],["uv","v",2]])c.setAttribute(u,new xt(l[f],p));c.setIndex(l.i),c.computeBoundingBox();let h=new dt(c,l.glass?w3:T3);r.add(h),yh[i].push(h)}o.clear()}let t=new Qs(_h[3],{textureWidth:800,textureHeight:450,shader:S3,multisample:0});t.rotation.x=-Math.PI/2,t.renderOrder=-2,Object.assign(t.material.uniforms,{ao:rc,day:cs,clock:tc,pulse:er,deck:ta,sky:nc}),e.add(t);let n=new dt(new Zi(760,32,16),new Ft({side:Ot,depthWrite:!1,uniforms:sc,vertexShader:"varying vec3 r;void main(){r=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Mh+`varying vec3 r;
 void main(){vec3 v=normalize(r);float t=clamp(v.y*3.,0.,1.);
 vec3 b=mix(vec3(.074,.167,.32),vec3(.003,.011,.045),sqrt(t));
 b=mix(b,mix(vec3(2.,2.,1.8),vec3(.27,.63,1.24),sqrt(t)),day);
 vec2 u=v.xz/max(.006,-v.y);
 if(v.y<0.){
  b=mix(vec3(.007,.017,.044),vec3(.31,.4,.49),day)+.025*hash(floor(u*120.));
  float w=fract(u.x*.19);float h=fract(u.y*.18);
  b+=step(.981,w)*smoothstep(.79,.97,h)*vec3(.93,.61,.23);
 }
 if(abs(v.y)<.063){
  vec2 id=vec2(atan(v.x,v.z)*340.,v.y*400.);
  b+=step(.86,hash(floor(id)))*smoothstep(.34,.0,length(fract(id)-.5))*mix(vec3(2.1,1.3,.56),vec3(.65,1.4,2.),hash(floor(id)*3.))*(1.-day);
 }
 gl_FragColor=vec4(b,1.);
 #include <colorspace_fragment>
 }`}));return e.add(n),{level(i){for(let r in vh)vh[r].visible=r==i;ta.value=i,t.geometry=_h[i],t.frustumCulled=!1,b3(i)},light(){return cs.value=1-cs.value,nc.value.set(cs.value?12703201:3426399),cs.value},stage(){return er.value=1-er.value,er.value},update(i,r){tc.value=r,n.position.copy(i.position);for(let a of yh[ta.value])a.visible=a.geometry.boundingBox.distanceToPoint(i.position)<215}}}var ra=s=>document.querySelector(s),Ae=s=>ra("#"+s),ui=Ae("view"),_n=Math.PI,{sin:Wn,cos:pi,hypot:sr}=Math,Ct=new Set,on=Ae("panel"),Xn=Ae("picker"),ls=new _t(68,1,.065,1e3),hd,cr,uc,oc=new Rr,it,Je,Qe=0,It,qn,hs,ct=0,sa=!1,hn=!1;var nd=!1,na=0,id=0,ud,rr=!1,E3=null,sd,rd=0,cc="",vn=!1,dc={},fd={},us={};for(let s=1;s<=4;s++){dc[s]=Vn.spots.filter(e=>e.f===s),fd[s]=Vn.obstacles[s].map(([e,t,n,i,r])=>[e,t,n/2+.25,i/2+.25,pi(r),Wn(r)]),us[s]=new Path2D;for(let e of Vn.maps[s])for(let t of e)t.forEach(([n,i],r)=>r?us[s].lineTo(n,i):us[s].moveTo(n,i)),us[s].closePath()}var A3=document.createElement("canvas").getContext("2d");function fc(s,e,t=Qe){if(!A3.isPointInPath(us[t],s,e,"evenodd"))return!1;for(let[n,i,r,a,o,l]of fd[t]){let c=s-n,h=e-i;if(Math.abs(c*o+h*l)<r&&Math.abs(h*o-c*l)<a)return!1}return!0}function R3(s,e,t){if(fc(s,e,t))return[s,e];for(let n=.42;n<=12;n+=.42)for(let i=0;i<6.25;i+=.35)if(fc(s+n*pi(i),e+n*Wn(i),t))return[s+n*pi(i),e+n*Wn(i)]}function fs(s,e,t,n=0,i=.055){let r=R3(e,t,s);return r?(Qe!==s&&cr.level(s),di(),Qe=s,[it,Je]=r,Ae("notice").style.opacity=0,It=n,qn=i,hn=!1,E3=null,Ct.clear(),hs=null,on.close(),Xn.close(),na=0,!0):(Dt("\u8BE5\u4F4D\u7F6E\u65E0\u6CD5\u843D\u811A"),!1)}function dd(){ls.aspect=innerWidth/innerHeight,ls.updateProjectionMatrix(),uc.setPixelRatio(Math.min(1.65,devicePixelRatio,Math.sqrt(27e5/(innerWidth*innerHeight)))),uc.setSize(innerWidth,innerHeight,!1)}async function C3(){uc=new Zo({canvas:ui,antialias:!0,powerPreference:"high-performance"}),dd();let s=await Jf(Ae("progress")),e=await new jo().parseAsync(s,"");cr=td(e,oc),hd=Hf(oc),e=null,ds=jf(oc),fs(3,-49,146,.56,.18),Md&&!bd&&Dt("\u8FD9\u4E2A\u767B\u673A\u53E3\u672A\u6536\u5F55\uFF0C\u5F53\u524D\u6309 B253 \u9884\u6F14"),L3(),requestAnimationFrame(gd)}var pd=0,md,wh=1.66;function ad(){if(vn){ia();return}document.pointerLockElement&&document.exitPointerLock(),on.close(),Xn.close(),Ct.clear(),md=hn?[Qe,...bh]:[Qe,it,Je,It,qn],Sd=!!(cn||ht),di(),vn=!0,pd=performance.now(),ra(".hud").style.display="none",Ae("cinema").style.display="block"}function ia(){vn&&(vn=!1,wh=1.66,ui.style.opacity=1,Ae("cinema").style.display="none",rr=!1,ra(".hud").style.display="",fs(...md),Sd&&Ci())}function I3(s){let e=Oh(s);if(!e){ia();return}let[t,n,i,r,a,o,l,c]=e;Qe!==t&&cr.level(t),Qe=t,it=r,Je=a,It=o,qn=l,wh=c,ui.style.opacity=i,Ae("chapter").textContent=n,Ae("chapter").style.opacity=i,Ae("timeline").style.width=100*s/Fh+"%"}function gd(s){vn&&I3(Math.max(0,(s-pd)*.001));let e=Math.min((s-rd)*.001,.12);rd=s;let t=!1;if(!on.open&&!Xn.open&&!hn&&!vn){Ct.has("ArrowLeft")&&(It-=e*1.4),Ct.has("ArrowRight")&&(It+=e*1.4);let n=+Ct.has("KeyD")-Ct.has("KeyA"),i=+(Ct.has("KeyW")||Ct.has("ArrowUp"))-(Ct.has("KeyS")||Ct.has("ArrowDown")),r=e*(Ct.has("ShiftLeft")||Ct.has("ShiftRight")?6.8:2.35)/Math.max(1,sr(n,i));if(n||i){let a=(n*pi(It)+i*Wn(It))*r,o=(n*Wn(It)-i*pi(It))*r,l=Math.ceil(r/.17);for(let c=0;c<l;c++)fc(it+a/l,Je)&&(it+=a/l),fc(it,Je+o/l)&&(Je+=o/l);t=!0,id+=r*3}}ls.position.set(it,(vn?wh:hn?1.15:1.66)+(t?.025*Wn(id):0),Je),ls.rotation.set(qn,-It,0,"YXZ"),cr.update(ls,s*.001),hd(Qe,ls.position,s*.001,sa),!vn&&(s-na>110||!na)&&(P3(),na=s),uc.render(oc,ls),Ae("loading")&&(Ae("loading").remove(),ui.dataset.ready="yes"),requestAnimationFrame(gd)}function Dt(s){Ae("notice").textContent=s,Ae("notice").style.opacity=1,clearTimeout(sd),sd=setTimeout(()=>Ae("notice").style.opacity=0,3100)}var Yn={1:[["35 \u53F7\u884C\u674E\u8F6C\u76D8",-125,48.3,0,.09],["\u56FD\u9645\u884C\u674E\u63D0\u53D6",105,48,0,.1],["\u5230\u8FBE\u51FA\u53E3",-115,95,_n,.08],["\u56FD\u5185\u7535\u68AF",-35,73,0,.14],["\u4EA4\u901A\u4E2D\u5FC3\u65B9\u5411",0,134,_n,.08]],2:[["B253 \u767B\u673A\u53E3",-511,175.6,_n,.17],["\u5019\u673A\u5EA7\u6905",-505.2,172.8,_n,.03],["\u56FD\u5185\u51FA\u53D1\u7535\u68AF",-270,-97,0,.12],["\u81EA\u52A8\u6B65\u9053",-297,180,_n,.01],["\u4E2D\u8F6C\u5927\u5385",0,-17,0,.06],["\u4E0B\u884C\u81F3\u884C\u674E\u5385",-35,73,0,.16]],3:[["\u51FA\u53D1\u5927\u5385",-49,146,.56,.18],["H \u5C9B\u81EA\u52A9\u503C\u673A",-35.65,131.95,0,-.1],["\u4EBA\u5DE5\u67DC\u53F0",-43.06,92,_n/2,.23],["\u822A\u73ED\u5927\u5C4F",-29.5,157.95,0,.085],["\u56FD\u5185\u5B89\u68C0",-111,-40.3,0,.11],["\u6362\u4E58 2F \u7535\u68AF",-270,-97,0,.12],["\u5929\u7A7A\u821E\u53F0",0,42,0,.75],["\u9910\u996E\u5C42\u7535\u68AF",0,10,0,.13],["45 \u53F7\u95E8",-14,161.9,_n,.13],["\u56FD\u9645\u8054\u68C0",139,-40.2,0,.1]],4:[["\u4E91\u95F4\u5496\u5561",84,-18.7,0,.24],["\u9910\u5385\u5EA7\u4F4D",22.95,4,-_n/2,-.25],["\u4E0B\u884C\u81F3\u51FA\u53D1\u5385",0,10,0,.12],["\u5317\u6307\u5ECA",0,-142,_n/2,.075],["A168 \u767B\u673A\u53E3",202,-146.5,0,.15]]},ar=["","\u5230\u8FBE\u5C42","\u5019\u673A\u4E0E\u4E2D\u8F6C","\u51FA\u53D1\u5927\u5385","\u9910\u996E\u4E0E\u5019\u673A"];function Pi(s,e){fs(e,...s.slice(1))}function xd(s){let e=Vn.spots.find(t=>t.t==="gate"&&t.n===s);return[e.n,e.x-3.74*Wn(e.a),e.y+3.74*pi(e.a),e.a,.16]}var pt=[],lc=null,bh=null;function yd(){if(ht){let[e,t]=ht.path_xy.at(-1),n=ht.kind==="lift"?"\u6362\u4E58 "+ht.to_floor+"F \u7535\u68AF":ec(ht);return[ht.floor,[n,e,t,ht.yaw,.08]]}if(!ct)return[3,Yn[3][1]];if(ct===1)return[3,fi()];if(ct===2&&Qe===3&&it>-321&&it<284&&Je>-48.5)return[3,["\u5B89\u68C0\u540E\u533A\u57DF",fi()[1],-49,0,.04]];if(ct===2&&Qe===3&&ir()===2)return[3,Yn[3][5]];if(ct===2&&Qe===3&&ir()===4)return[3,["\u6362\u4E58 4F \u7535\u68AF",267,-97,0,.12]];if(ct===2&&ir()===1&&Qe!==1){if(!ln()&&Qe===3)return[3,Yn[3][5]];if(ln()&&Qe===3||!ln()&&Qe===2)return[Qe,["\u6362\u4E58 1F \u7535\u68AF",ln()?422:-422,164,0,.12]]}let s=xd(Tt.gate);return s[0]+=" \u767B\u673A\u53E3",[ir(),s]}function od(){let[s,e]=yd(),t=!!ht;Pi(e,s),t&&Ci()}function _d(s,e,t){let n=s.getContext("2d"),i=s.width,r=s.height,a=e?.661:2.5,o=i/2-(e?0:it)*a,l=r/2-(e?113:Je)*a;n.resetTransform(),n.clearRect(0,0,i,r),n.setTransform(a,0,0,a,o,l),n.fillStyle="#29435d",n.fill(us[t],"evenodd"),n.lineWidth=1.5/a,n.strokeStyle="#9abbd2",n.stroke(us[t]),n.fillStyle="#577189";for(let[c,h,u,f,p]of Vn.obstacles[t])!e&&(Math.abs(c-it)>90||Math.abs(h-Je)>90)||(p?(n.save(),n.translate(c,h),n.rotate(p),n.fillRect(-u/2,-f/2,u,f),n.restore()):n.fillRect(c-u/2,h-f/2,u,f));n.fillStyle="#93dae8";for(let c of dc[t])c.t==="seat"||c.t==="check"&&c.n!=="\u81EA\u52A9\u503C\u673A"||!e&&(Math.abs(c.x-it)>65||Math.abs(c.y-Je)>65)||(n.beginPath(),n.arc(c.x,c.y,(c.t==="lift"?4:2.1)/a,0,2*_n),n.fill());if(t===Qe){if(pt.length){n.strokeStyle="#ffe088",n.lineWidth=4/a,n.beginPath(),n.moveTo(it,Je);for(let c of pt)n.lineTo(...c);n.stroke()}n.save(),n.translate(it,Je),n.rotate(It),n.scale(1/a,1/a),n.fillStyle="#ffe17e40",n.beginPath(),n.moveTo(0,0),n.arc(0,0,e?45:107,-2.27,-.87),n.fill(),n.fillStyle="#ffdb65",n.strokeStyle="#0a1a29",n.lineWidth=2,n.beginPath(),n.moveTo(0,-17),n.lineTo(12,13),n.lineTo(0,8),n.lineTo(-12,13),n.closePath(),n.fill(),n.stroke(),n.restore()}if(n.resetTransform(),n.fillStyle="#fff",n.font="bold 20px sans-serif",n.textAlign="center",n.fillText("N",i/2,27),e){n.fillStyle="#daebf7",n.font="20px sans-serif";for(let[c,h,u]of[[-457,90,"\u897F\u4E94"],[458,90,"\u4E1C\u4E94"],[-457,426,"\u897F\u56DB"],[450,426,"\u4E1C\u56DB"],[-419,-235,"\u897F\u516D"],[439,-235,"\u4E1C\u516D"],[0,264,ar[t]],[0,-195,"\u5317\u6307\u5ECA"]])t===4&&h!==264&&h!==-195||t===3&&c<0||t===1&&h===-195||n.fillText(u,i/2+c*a,r/2+(h-113)*a)}}function vd(s){ud=s,Ae("levels").replaceChildren(),Ae("places").replaceChildren();for(let t=1;t<=4;t++)hc(Ae("levels"),t+"F",()=>vd(t),t===s?"on":"");Yn[s].forEach(t=>hc(Ae("places"),t[0],()=>Pi(t,s)));let e=dc[s].filter(t=>t.t==="gate").map(t=>t.n).sort();Ae("gates").innerHTML='<div class="line"><select id="choose">'+e.map(t=>"<option>"+t+"</option>").join("")+"</select></div>",e.length&&hc(ra("#gates .line"),"\u524D\u5F80\u767B\u673A\u53E3",()=>Pi(xd(Ae("choose").value),s)),Ae("mnote").textContent=s+"F\u3000"+ar[s]+"\u3000\xB7\u3000"+e.length+" \u4E2A\u767B\u673A\u53E3",_d(Ae("map"),!0,s)}function hc(s,e,t,n=""){let i=document.createElement("button");return i.className=n,i.textContent=e,i.onclick=t,s.append(i),i}function Eh(s){Ct.clear(),document.pointerLockElement&&document.exitPointerLock(),s.open||s.showModal()}function Sh(){if(Xn.open){Xn.close();return}on.close(),vd(Qe),Eh(Xn)}function tr(s,e,t=[]){Ae("content").innerHTML="<h2>"+s+"</h2>"+e+'<div class="list" id="actions"></div>',t.forEach(([n,i],r)=>hc(Ae("actions"),n,()=>{on.close(),i()},r===0?"primary":"")),Eh(on)}function Th(){let s=ln()?"\u4E1C\u4EAC":"\u4E0A\u6D77\u8679\u6865";return'<div class="ticket"><small>GATEMATE\u3000 \xB7\u3000 \u6A21\u62DF\u767B\u673A\u724C</small><b>CAN\u3000\u2708\u3000'+(ln()?"TYO":"SHA")+"</b><br>\u5E7F\u5DDE\u767D\u4E91\u3000\u3000\u3000\u3000"+s+"<div><span>"+or()+"</span><span>\u767B\u673A\u53E3 "+Tt.gate+"</span><span>\u5EA7\u4F4D 12A</span></div><small>\u8BA1\u5212\u8D77\u98DE "+Rh()+"\u3000\u3000\u3000\u4EC5\u9650\u573A\u666F\u4F53\u9A8C</small></div>"}function Gn(){let s=["\u5148\u5230 H \u5C9B\u7684\u81EA\u52A9\u673A\u6216\u4EFB\u610F\u503C\u673A\u67DC\u53F0\u9886\u53D6\u767B\u673A\u724C\u3002","\u8BF7\u524D\u5F80\u4E09\u697C"+fi()[0]+"\uFF0C\u8FDB\u884C\u6A21\u62DF\u6838\u9A8C\u3002","\u8BF7\u524D\u5F80 "+ir()+"F \u7684 "+Tt.gate+" \u767B\u673A\u53E3\u3002","\u6A21\u62DF\u767B\u673A\u6210\u529F\u3002\u53EF\u524D\u5F80\u4E00\u697C\u4F53\u9A8C\u884C\u674E\u63D0\u53D6\u3002"][ct];tr(["\u51FA\u53D1 \xB7 \u5E7F\u5DDE\u81F3"+(ln()?"\u4E1C\u4EAC":"\u4E0A\u6D77"),"\u5DF2\u503C\u673A","\u5DF2\u5B8C\u6210\u5B89\u68C0","\u5DF2\u5B8C\u6210\u767B\u673A"][ct],(ct?Th():"<p>\u4F53\u9A8C\u822A\u73ED\u3000"+or()+"\u3000\xB7\u3000"+Tt.gate+"\u3000\xB7\u3000"+Rh()+" \u8D77\u98DE</p>")+"<p>"+s+(sa?" \u5DF2\u53D6\u5230\u6A59\u8272\u884C\u674E\u7BB1\u3002":"")+(cc?" \u5DF2\u9886\u53D6"+cc+"\u3002":"")+"</p>",ct<3?[["\u524D\u5F80"+yd()[1][0],od],[ht?"\u7ED3\u675F\u6307\u5F15":"\u6B65\u884C\u6307\u5F15",Rd],["\u8DEF\u7EBF\u89C4\u5212",Ad]]:[["\u524D\u5F80 35 \u53F7\u8F6C\u76D8",()=>Pi(Yn[1][0],1)],["\u91CD\u7F6E\u4F53\u9A8C",()=>{ct=0,sa=!1,cc="",Ii=null,od()}]])}function cd(){if(hn){[it,Je,It,qn]=bh,hn=!1,Dt("\u5DF2\u8D77\u8EAB");return}let s=hs;if(!s){Dt("\u9760\u8FD1\u8BBE\u65BD\u5E76\u5C06\u89C6\u7EBF\u8F6C\u5411\u5B83");return}let e=s.n,t=(n,i,r)=>tr(n,"<p>"+i+"</p>",r);switch(s.t){case"check":if(ct)return Gn();t(e,"\u5E7F\u5DDE\u767D\u4E91 \u2192 "+(ln()?"\u4E1C\u4EAC":"\u4E0A\u6D77\u8679\u6865")+"<br>"+or()+"\u3000\xB7\u3000\u7ECF\u6D4E\u8231\u3000\xB7\u300012A \u9760\u7A97<br>"+Rh()+" \u8D77\u98DE\u3000\u3000"+ir()+"F "+Tt.gate,[["\u786E\u8BA4\u503C\u673A",()=>{let n=!!(ht||cn);ac(120),di(),ct=1,Gn(),n&&Ci()}]]);break;case"sec":e!==fi()[0]?t(e,"\u8BF7\u6301\u6A21\u62DF\u767B\u673A\u724C\u524D\u5F80"+fi()[0]+"\u3002",[["\u524D\u5F80"+fi()[0],()=>Pi(fi(),3)]]):ct?ct>1?Dt("\u767B\u673A\u724C\u5DF2\u6838\u9A8C"):tr(e+" \xB7 \u6838\u9A8C\u767B\u673A\u724C",Th(),[["\u6A21\u62DF\u6838\u9A8C",()=>{let n=!!(ht||cn);ac(360),ct=2,fs(3,fi()[1],-49,0,.04),Gn(),n&&Ci()}]]):Gn();break;case"gate":e===Tt.gate&&ct===2?tr(e+"\u3000\u6B63\u5728\u767B\u673A",Th(),[["\u626B\u63CF\u767B\u673A\u724C",()=>{ct=3,di(),Gn()}]]):t(e+"\u3000\u767B\u673A\u53E3",e!==Tt.gate?"\u8BE5\u767B\u673A\u53E3\u6682\u65E0\u4F53\u9A8C\u822A\u73ED\u3002"+or()+" \u5728 "+Tt.gate+" \u767B\u673A\u3002":ct===3?"\u5DF2\u5B8C\u6210\u6A21\u62DF\u767B\u673A\u3002":"\u8BF7\u5148\u5B8C\u6210\u503C\u673A\u53CA\u5B89\u68C0\u3002",[["\u67E5\u770B\u884C\u7A0B",Gn]]);break;case"board":tr("\u51FA\u53D1\u822A\u73ED\u3000Departures","<table>"+["21:00 GM201 \u4E0A\u6D77 "+(ln()?"B253":Tt.gate)+" \u767B\u673A","21:10 GM205 \u5317\u4EAC B243 \u767B\u673A","21:20 GM209 \u676D\u5DDE B172 \u503C\u673A","21:30 GM213 \u4E1C\u4EAC "+(ln()?Tt.gate:"A145")+" \u503C\u673A","21:40 GM217 \u6210\u90FD B259 \u503C\u673A","21:50 GM221 \u6606\u660E B267 \u503C\u673A","22:00 GM225 \u6D77\u53E3 B173 \u503C\u673A","22:10 GM229 \u65B0\u52A0\u5761 A136 \u503C\u673A","22:20 GM233 \u897F\u5B89 B241 \u503C\u673A"].map(n=>"<tr><td>"+n.split(" ").join("</td><td>")+"</td></tr>").join("")+"</table><p>\u4EC5\u4E3A\u6A21\u62DF\u6570\u636E\uFF0C\u4E0D\u63D0\u4F9B\u5B9E\u65F6\u822A\u73ED\u4FE1\u606F\u3002</p>",[["\u6211\u7684\u884C\u7A0B",Gn]]);break;case"seat":di(),bh=[it,Je,It,qn],hn=!0,it=s.x-.09*Wn(s.a),Je=s.y+.09*pi(s.a),It=s.a+_n,qn=.02,Ct.clear(),Dt("\u5DF2\u5750\u4E0B\u3000\xB7\u3000\u6309 E \u8D77\u8EAB");break;case"lift":t(e,Qe+"F\u3000"+ar[Qe]+"\u3000\u2192\u3000"+s.to+"F\u3000"+ar[s.to],[["\u4E58\u68AF\u81F3 "+s.to+"F",()=>{let n=!!(ht||cn)||ct===2;ac(45),fs(s.to,s.x,s.y+3.31,_n,.025),Dt("\u5DF2\u5230\u8FBE "+Qe+"F\u3000"+ar[Qe]),n&&Ci()}]]);break;case"shop":t(e,"\u9009\u62E9\u4E00\u4EF6\u4F53\u9A8C\u7269\u54C1\u3002\u573A\u666F\u4E2D\u4E0D\u4F1A\u4EA7\u751F\u5B9E\u9645\u8BA2\u5355\u6216\u8D39\u7528\u3002",(s.store==="coffee"?["\u62FF\u94C1","\u51B0\u7F8E\u5F0F"]:s.store==="tea"?["\u867E\u997A","\u4E4C\u9F99\u8336"]:s.store==="book"?["\u65C5\u884C\u6742\u5FD7","\u660E\u4FE1\u7247"]:["\u9888\u6795","\u884C\u674E\u724C"]).map(n=>[n,()=>{cc=n,s.store==="coffee"&&Tt.coffee&&ct===2&&(Tt.coffee=!1,ac(300),Ci()),Dt("\u5DF2\u9886\u53D6"+n+"\u3000\xB7\u3000\u53EF\u5728\u767B\u673A\u724C\u4E2D\u67E5\u770B")}]));break;case"sky":Dt(cr.stage()?"\u5929\u7A7A\u821E\u53F0\u3000\xB7\u3000\u706F\u7403\u8868\u6F14\u5DF2\u5F00\u542F":"\u5929\u7A7A\u821E\u53F0\u3000\xB7\u3000\u706F\u7403\u8868\u6F14\u5DF2\u6682\u505C");break;case"bag":s.belt!==35?t(e,"\u60A8\u7684\u6A21\u62DF\u884C\u674E\u5728 35 \u53F7\u8F6C\u76D8\u3002",[["\u524D\u5F80 35 \u53F7\u8F6C\u76D8",()=>Pi(Yn[1][0],1)]]):sa?Dt("\u884C\u674E\u5DF2\u7ECF\u9886\u53D6"):t(e,"\u884C\u674E\u6807\u8BC6 "+or()+"\u3000\xB7\u3000\u6A59\u8272\u62C9\u6746\u7BB1",[["\u786E\u8BA4\u63D0\u53D6",()=>{sa=!0,Dt("\u884C\u674E\u5DF2\u9886\u53D6\u3000\xB7\u3000\u795D\u60A8\u65C5\u9014\u6109\u5FEB")}]]);break;case"door":t(e,"\u5F53\u524D\u4E3A\u5BA4\u5185\u6F2B\u6E38\u8303\u56F4\uFF0C\u53EF\u7528\u5730\u56FE\u524D\u5F80\u5176\u4ED6\u51FA\u5165\u53E3\u3001\u503C\u673A\u5C9B\u6216\u767B\u673A\u53E3\u3002",[["\u67E5\u770B\u5730\u56FE",Sh]]);break;case"walkway":t(e,"\u53EF\u642D\u4E58\u6B65\u9053\u5230\u8FBE\u53E6\u4E00\u7AEF\u3002",[["\u524D\u5F80\u53E6\u4E00\u7AEF",()=>fs(Qe,s.x,s.end,s.a,.035)]]);break}}function P3(){let s=Math.abs(it)>279?(it<0?"\u897F":"\u4E1C")+(Je<-157?"\u516D":Je>421?"\u56DB":Je>95&&Je<215?"\u4E94":"")+"\u6307\u5ECA":Je<-116?"\u5317\u6307\u5ECA":Qe===3&&Je<-46?"\u5B89\u68C0\u540E\u533A\u57DF":Qe===3&&Math.abs(it)<43&&Je>19&&Je<55?"\u5929\u7A7A\u821E\u53F0":ar[Qe];Ae("loc").textContent="\u767D\u4E91\u673A\u573A T2\u3000"+Qe+"F \xB7 "+s,Ae("step").textContent=or()+"\u3000 /\u3000"+["\u524D\u5F80\u503C\u673A",fi()[0],Tt.gate+" \u767B\u673A","\u5DF2\u767B\u673A"][ct];let e=1/0;hs=null;for(let n of dc[Qe]){let i=n.x-it,r=n.y-Je,a=sr(i,r);if(a>({sky:12,gate:6,shop:6,board:6,seat:2.85,bag:6,sec:5,door:5}[n.t]||4.8))continue;let o=(i*Wn(It)-r*pi(It))/(a+.001);if(o<.51&&n.t!=="sky"||n.t!=="sky"&&n.t!=="seat"&&-i*Wn(n.a)+r*pi(n.a)>.28)continue;let l=a*(1.28-o);l<e&&(e=l,hs=n)}let t=hn?"\u8D77\u8EAB":hs?{check:"\u529E\u7406\u503C\u673A",gate:"\u67E5\u770B\u767B\u673A\u53E3",board:"\u67E5\u8BE2\u822A\u73ED",shop:"\u9009\u8D2D",sky:"\u5207\u6362\u706F\u5149\u8868\u6F14",seat:"\u5750\u4E0B",bag:"\u67E5\u627E\u884C\u674E",lift:"\u4E58\u68AF",door:"\u67E5\u770B\u5165\u53E3",walkway:"\u4E58\u5750",sec:"\u6838\u9A8C"}[hs.t]+"\u3000\xB7\u3000"+hs.n:"";Ae("focus").style.display=t?"block":"none",Ae("focus").innerHTML="<kbd>E</kbd>\u3000"+t,Ae("scope").style.background=t?"#ffdc78":"white",N3(),_d(Ae("radar"),!1,Qe)}function L3(){addEventListener("resize",dd);for(let t of[on,Xn])t.querySelector(".close").onclick=()=>t.close();Ae("tour").onclick=ad,Ae("end").onclick=ia,Ae("open").onclick=Ae("radar").onclick=Sh,Ae("ticket").onclick=Gn,Ae("night").onclick=()=>{nd=cr.light(),Ae("night").textContent=nd?"\u65E5\u95F4":"\u96E8\u591C"},Ae("focus").onclick=cd,Ae("route-plan").onclick=Ad,Ae("target").onclick=ld,Ae("help").onclick=()=>tr("\u6F2B\u6E38\u64CD\u4F5C","<p>W A S D \u884C\u8D70\uFF0CShift \u5FEB\u8D70\u3002\u62D6\u52A8\u753B\u9762\u73AF\u89C6\uFF0C\u5355\u51FB\u53EF\u9501\u5B9A\u9F20\u6807\uFF0CEsc \u89E3\u9664\u3002\u5C06\u89C6\u7EBF\u5BF9\u51C6\u9644\u8FD1\u7684\u8BBE\u65BD\uFF0C\u6309 E \u6216\u70B9\u51FB\u63D0\u793A\u4E92\u52A8\u3002\u89E6\u5C4F\u53EF\u7528\u5DE6\u4E0B\u89D2\u65B9\u5411\u952E\u3002</p><p>M \u6253\u5F00\u5730\u56FE\uFF0C\u6570\u5B57 1\u20134 \u5207\u6362\u697C\u5C42\u3002\u6309 H \u9690\u85CF\u754C\u9762\uFF0C\u6309 G \u5F00\u59CB\u6216\u505C\u6B62\u6307\u5F15\u3002\u70B9\u51FB\u65B9\u5411\u7BAD\u5934\u6216\u6309 R \u5BF9\u51C6\u8DEF\u7EBF\uFF0C\u6309 E \u4E92\u52A8\u3002\u5DE6\u4E0B\u89D2\u300C\u8DEF\u7EBF\u89C4\u5212\u300D\u53EF\u9009\u62E9\u767B\u673A\u53E3\u548C\u5496\u5561\u505C\u7559\u3002\u70B9\u51FB\u767B\u673A\u724C\u53EF\u76F4\u63A5\u524D\u5F80\u4E0B\u4E00\u7AD9\u3002</p><p>\u672C\u573A\u666F\u6839\u636E\u516C\u5F00\u5BFC\u89C8\u56FE\u548C\u7167\u7247\u8FD1\u4F3C\u642D\u5EFA\uFF0C\u4EC5\u4F9B\u4EA4\u4E92\u6F14\u793A\u3002\u8BF7\u52FF\u7528\u4E8E\u673A\u573A\u73B0\u573A\u5BFC\u822A\u3002</p>",[["\u4F53\u9A8C\u503C\u673A",()=>Pi(Yn[3][1],3)],["\u8FD4\u56DE\u6F2B\u6E38",()=>{}]]),Ae("map").onclick=t=>{let n=t.currentTarget.getBoundingClientRect(),i=Math.min(n.width/760,n.height/680),r=(t.clientX-n.x-n.width/2)/i/.661,a=(t.clientY-n.y-n.height/2)/i/.661+113;fs(ud,r,a)||(Ae("mnote").textContent="\u8BF7\u70B9\u51FB\u697C\u5C42\u8F6E\u5ED3\u5185\u7684\u5176\u4ED6\u4F4D\u7F6E")},document.addEventListener("keydown",t=>{if(vn){ia();return}if(!(on.open&&Ae("plan-form")&&t.target.closest("select,input"))){if(t.code==="KeyT"){ad();return}if(t.code==="KeyM"&&!t.repeat){Sh();return}if(!(Xn.open||on.open)&&(Ct.add(t.code),!t.repeat&&(t.code==="KeyE"&&cd(),t.code==="KeyG"&&Rd(),t.code==="KeyR"&&ld(),t.code==="KeyH"&&(ra(".hud").style.display=(rr=!rr)?"none":"",ds.show(!!ht&&!rr)),/^Digit[1-4]$/.test(t.code)))){let n=+t.code.at(-1);Pi(Yn[n][0],n)}}}),addEventListener("blur",()=>Ct.clear()),addEventListener("keyup",t=>Ct.delete(t.code));let s,e;ui.onpointerdown=t=>{if(vn){ia();return}document.pointerLockElement||(s=[t.clientX,t.clientY],e=0,ui.setPointerCapture(t.pointerId))},document.addEventListener("pointermove",t=>{if(!s&&!document.pointerLockElement||Xn.open||on.open)return;let n=s?t.clientX-s[0]:t.movementX,i=s?t.clientY-s[1]:t.movementY;s&&(s=[t.clientX,t.clientY],e+=Math.abs(n)+Math.abs(i)),It+=n*(s?.004:.00225),qn=jr.clamp(qn-i*(s?.004:.00225),-1.43,1.48)}),ui.onpointerup=t=>{let n=s&&e<4;s=null,n&&t.pointerType==="mouse"&&ui.requestPointerLock?.()?.catch(()=>{})},ui.onpointercancel=()=>s=null,document.querySelectorAll("[data-k]").forEach(t=>{t.onpointerdown=n=>{t.setPointerCapture(n.pointerId),Ct.add(t.dataset.k)},t.onpointerup=t.onlostpointercapture=()=>Ct.delete(t.dataset.k)})}var Ah=Vn.spots.filter(s=>s.t==="gate").sort((s,e)=>s.n.localeCompare(e.n,"en",{numeric:!0})),Md=new URLSearchParams(location.search).get("gate"),bd=Ah.find(s=>s.n===Md),Tt={gate:bd?.n||"B253",coffee:!1,speed:1.2,minutes_left:90,buffer_min:10},ht=null,cn=null,nr=null,ds,Ii=null,Sd=!1,ln=()=>Tt.gate.startsWith("A"),fi=()=>ln()?Yn[3][9]:Yn[3][4],or=()=>ln()?"GM 213":"GM 201",Rh=()=>ln()?"21:30":"21:00",ir=()=>Ah.find(s=>s.n===Tt.gate).f,Td=()=>({floor:Qe,x:it,y:Je,stage:ct});function wd(){let s=Ii===null?Tt.minutes_left:Math.max(0,Math.ceil((Ii-performance.now())/6e4));return{...Tt,minutes_left:s}}function ac(s){Ii!==null&&(Ii-=s*1e3)}function di(){cn?.abort(),cn=null,ht=null,pt=[],nr=null,Ae("target").replaceChildren(),Ae("route-name").textContent="\u8DEF\u7EBF\u89C4\u5212",ds?.show(!1)}function Ed(s,e){di(),e?(Tt=e,Ii=performance.now()+e.minutes_left*6e4):Ii===null&&(Ii=performance.now()+Tt.minutes_left*6e4),ht=s.steps[0],lc=ec(ht),nr=ht.path_xy[0],pt=ht.path_xy.slice(1),ds.set(ht.path_xy),ds.show(!rr),Ae("route-name").textContent=Tt.gate+" \xB7 "+Math.ceil(s.schedule.elapsed_s/60)+" \u5206\u949F",s.schedule.status==="late"?Dt("\u9884\u8BA1\u665A\u5230\uFF0C\u8BF7\u67E5\u770B\u8DEF\u7EBF\u89C4\u5212"):s.schedule.excluded.length&&Dt("\u4E3A\u9884\u7559\u767B\u673A\u65F6\u95F4\uFF0C\u5DF2\u7565\u8FC7\u5496\u5561\u505C\u7559"),na=0}function Ad(){if(ct===3){Gn();return}if(hn){Dt("\u8BF7\u5148\u6309 E \u8D77\u8EAB");return}Eh(on),$f({position:Td(),options:wd(),gates:Ah,panel:on,begin:Ed,cancel:di,active:!!(ht||cn)})}async function Ci(){if(vn||ct===3||hn)return;cn?.abort();let s=cn=new AbortController,e=Td();try{let t=await xh(e,wd(),s.signal);if(s.signal.aborted||vn||hn)return;Ed(t)}catch(t){s.signal.aborted||(di(),Dt(t.message||"\u8DEF\u7EBF\u8BA1\u7B97\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5"))}finally{s===cn&&(cn=null)}}function Rd(){if(ht||cn){di(),Dt("\u5DF2\u53D6\u6D88\u6B65\u884C\u6307\u5F15");return}if(ct===3){Gn();return}if(hn){Dt("\u8BF7\u5148\u6309 E \u8D77\u8EAB");return}Ci()}function ld(){ht&&(It=pt.length?Math.atan2(pt[0][0]-it,Je-pt[0][1]):ht.yaw,qn=pt.length?-.18:.035)}function D3([s,e],[t,n]){let i=t-s,r=n-e,a=Math.max(0,Math.min(1,((it-s)*i+(Je-e)*r)/(i*i+r*r||1)));return sr(it-s-a*i,Je-e-a*r)}function N3(){if(!ht||hn)return;let s=pt.length;for(;pt.length;){let[e,t]=pt[0];if(sr(it-e,Je-t)>(pt.length===1?.68:.35))break;nr=pt.shift()}if(s!==pt.length&&(ds.set([nr,...pt]),ds.show(!rr),pt.length||Dt("\u5DF2\u5230\u8FBE "+lc+"\uFF0C\u5BF9\u51C6\u8BBE\u65BD\u540E\u6309 E")),pt.length){let[e,t]=pt[0],n=Math.atan2(e-it,Je-t)-It,i=sr(e-it,t-Je);for(let a=1;a<pt.length;a++)i+=sr(pt[a][0]-pt[a-1][0],pt[a][1]-pt[a-1][1]);let r=document.createElement("b");r.textContent="\u2191",r.style.transform="rotate("+n+"rad)",Ae("target").replaceChildren(r,lc+"\u3000\xB7\u3000"+Math.ceil(i)+" m")}else Ae("target").textContent=lc+"\u3000\xB7\u3000\u5BF9\u51C6\u540E\u6309 E";!cn&&!on.open&&!Xn.open&&D3(nr,pt[0]||nr)>2.4&&Ci()}C3().catch(s=>{console.error(s.stack),Ae("progress").textContent="\u8BF7\u4F7F\u7528\u65B0\u7248 Chrome \u5E76\u542F\u7528\u786C\u4EF6\u52A0\u901F\u3002"+s.message});
/*! For license information please see walk.js.LEGAL.txt */
