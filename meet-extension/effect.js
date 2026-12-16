var n0=0,xd=1,i0=2;var bf=1,s0=2,Vi=3,ls=0,wn=1,Gi=2,as=0,yr=1,yd=2,Md=3,Sd=4,r0=5,Us=100,o0=101,a0=102,c0=103,l0=104,h0=200,u0=201,d0=202,f0=203,gl=204,_l=205,p0=206,m0=207,g0=208,_0=209,v0=210,x0=211,y0=212,M0=213,S0=214,vl=0,xl=1,yl=2,Er=3,Ml=4,Sl=5,bl=6,El=7,Ef=0,b0=1,E0=2,cs=0,w0=1,T0=2,A0=3,R0=4,C0=5,I0=6,P0=7;var wf=300,wr=301,Tr=302,wl=303,Tl=304,Ha=306,Al=1e3,Os=1001,Rl=1002,ln=1003,L0=1004;var $o=1005;var en=1006,Hc=1007;var Bs=1008;var di=1009,Tf=1010,Af=1011,po=1012,Ih=1013,ks=1014,Zn=1015,qs=1016,Ph=1017,Lh=1018,Ar=1020,Rf=35902,Cf=1021,If=1022,ui=1023,Pf=1024,Lf=1025,Mr=1026,Rr=1027,xo=1028,Dh=1029,Ga=1030,Uh=1031;var Nh=1033,xa=33776,ya=33777,Ma=33778,Sa=33779,Cl=35840,Il=35841,Pl=35842,Ll=35843,Dl=36196,Ul=37492,Nl=37496,Fl=37808,Ol=37809,Bl=37810,kl=37811,zl=37812,Vl=37813,Hl=37814,Gl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,Zl=37820,$l=37821,ba=36492,Jl=36494,Kl=36495,Df=36283,jl=36284,Ql=36285,th=36286;var Ea=2300,eh=2301,Gc=2302,bd=2400,Ed=2401,wd=2402;var D0=3200,U0=3201;var N0=0,F0=1,os="",Yn="srgb",ds="srgb-linear",Wa="linear",Se="srgb";var ir=7680;var Td=519,O0=512,B0=513,k0=514,Uf=515,z0=516,V0=517,H0=518,G0=519,Ad=35044;var Rd="300 es",Wi=2e3,wa=2001,hs=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cd=1234567,ho=Math.PI/180,mo=180/Math.PI;function Dr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[e&255]+an[e>>8&255]+an[e>>16&255]+an[e>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[n&63|128]+an[n>>8&255]+"-"+an[n>>16&255]+an[n>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function vn(e,t,n){return Math.max(t,Math.min(n,e))}function Fh(e,t){return(e%t+t)%t}function W0(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function X0(e,t,n){return e!==t?(n-e)/(t-e):0}function uo(e,t,n){return(1-n)*e+n*t}function q0(e,t,n,i){return uo(e,t,1-Math.exp(-n*i))}function Y0(e,t=1){return t-Math.abs(Fh(e,t*2)-t)}function Z0(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function $0(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function J0(e,t){return e+Math.floor(Math.random()*(t-e+1))}function K0(e,t){return e+Math.random()*(t-e)}function j0(e){return e*(.5-Math.random())}function Q0(e){e!==void 0&&(Cd=e);let t=Cd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function t1(e){return e*ho}function e1(e){return e*mo}function n1(e){return(e&e-1)===0&&e!==0}function i1(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function s1(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function r1(e,t,n,i,s){let r=Math.cos,o=Math.sin,a=r(n/2),c=o(n/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),p=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":e.set(a*h,c*u,c*d,a*l);break;case"YZY":e.set(c*d,a*h,c*u,a*l);break;case"ZXZ":e.set(c*u,c*d,a*h,a*l);break;case"XZX":e.set(a*h,c*g,c*p,a*l);break;case"YXY":e.set(c*p,a*h,c*g,a*l);break;case"ZYZ":e.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _r(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function gn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Oh={DEG2RAD:ho,RAD2DEG:mo,generateUUID:Dr,clamp:vn,euclideanModulo:Fh,mapLinear:W0,inverseLerp:X0,lerp:uo,damp:q0,pingpong:Y0,smoothstep:Z0,smootherstep:$0,randInt:J0,randFloat:K0,randFloatSpread:j0,seededRandom:Q0,degToRad:t1,radToDeg:e1,isPowerOfTwo:n1,ceilPowerOfTwo:i1,floorPowerOfTwo:s1,setQuaternionFromProperEuler:r1,normalize:gn,denormalize:_r},te=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(vn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class e{constructor(t,n,i,s,r,o,a,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l)}set(t,n,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=n,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],x=s[0],m=s[3],f=s[6],w=s[1],E=s[4],S=s[7],V=s[2],P=s[5],R=s[8];return r[0]=o*x+a*w+c*V,r[3]=o*m+a*E+c*P,r[6]=o*f+a*S+c*R,r[1]=l*x+h*w+u*V,r[4]=l*m+h*E+u*P,r[7]=l*f+h*S+u*R,r[2]=d*x+p*w+g*V,r[5]=d*m+p*E+g*P,r[8]=d*f+p*S+g*R,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return n*o*h-n*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,g=n*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*n-s*c)*x,t[5]=(s*r-a*n)*x,t[6]=p*x,t[7]=(i*c-l*n)*x,t[8]=(o*n-i*r)*x,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(Wc.makeScale(t,n)),this}rotate(t){return this.premultiply(Wc.makeRotation(-t)),this}translate(t,n){return this.premultiply(Wc.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new Zt;function Nf(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ta(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function o1(){let e=Ta("canvas");return e.style.display="block",e}var Id={};function co(e){e in Id||(Id[e]=!0,console.warn(e))}function a1(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function c1(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function l1(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ce={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===Se&&(e.r=Xi(e.r),e.g=Xi(e.g),e.b=Xi(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Se&&(e.r=Sr(e.r),e.g=Sr(e.g),e.b=Sr(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===os?Wa:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function Xi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Sr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Pd=[.64,.33,.3,.6,.15,.06],Ld=[.2126,.7152,.0722],Dd=[.3127,.329],Ud=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nd=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ce.define({[ds]:{primaries:Pd,whitePoint:Dd,transfer:Wa,toXYZ:Ud,fromXYZ:Nd,luminanceCoefficients:Ld,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:Pd,whitePoint:Dd,transfer:Se,toXYZ:Ud,fromXYZ:Nd,luminanceCoefficients:Ld,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}});var sr,nh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{sr===void 0&&(sr=Ta("canvas")),sr.width=t.width,sr.height=t.height;let i=sr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=sr}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Ta("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xi(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Xi(n[i]/255)*255):n[i]=Xi(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},h1=0,Aa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=Dr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xc(s[o].image)):r.push(Xc(s[o]))}else r=Xc(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function Xc(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?nh.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var u1=0,Tn=class e extends hs{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Os,s=Os,r=en,o=Bs,a=ui,c=di,l=e.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=Dr(),this.name="",this.source=new Aa(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Al:t.x=t.x-Math.floor(t.x);break;case Os:t.x=t.x<0?0:1;break;case Rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Al:t.y=t.y-Math.floor(t.y);break;case Os:t.y=t.y<0?0:1;break;case Rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=wf;Tn.DEFAULT_ANISOTROPY=1;var Ve=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let E=(l+1)/2,S=(p+1)/2,V=(f+1)/2,P=(h+d)/4,R=(u+x)/4,F=(g+m)/4;return E>S&&E>V?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=P/i,r=R/i):S>V?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=P/s,r=F/s):V<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(V),i=R/r,s=F/r),this.set(i,s,r,n),this}let w=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-x)/w,this.z=(d-h)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ih=class extends hs{constructor(t=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new Ve(0,0,t,n),this.scissorTest=!1,this.viewport=new Ve(0,0,t,n);let s={width:t,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Tn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let n=Object.assign({},t.texture.image);return this.texture.source=new Aa(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends ih{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Ra=class extends Tn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sh=class extends Tn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var us=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[n+0]=c,t[n+1]=l,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=d,t[n+1]=p,t[n+2]=g,t[n+3]=x;return}if(u!==x||c!==d||l!==p||h!==g){let m=1-a,f=c*d+l*p+h*g+u*x,w=f>=0?1:-1,E=1-f*f;if(E>Number.EPSILON){let V=Math.sqrt(E),P=Math.atan2(V,f*w);m=Math.sin(m*P)/V,a=Math.sin(a*P)/V}let S=a*w;if(c=c*m+d*S,l=l*m+p*S,h=h*m+g*S,u=u*m+x*S,m===1-a){let V=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=V,l*=V,h*=V,u*=V}}t[n]=c,t[n+1]=l,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[n]=a*g+h*u+c*p-l*d,t[n+1]=c*g+h*d+l*u-a*p,t[n+2]=l*g+h*p+a*d-c*u,t[n+3]=h*g-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],c=n[9],l=n[2],h=n[6],u=n[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(vn(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,c=n._y,l=n._z,h=n._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*r+n*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-n)*h)/l,d=Math.sin(n*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Fd.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Fd.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*n-r*s),u=2*(r*i-o*n);return this.x=n+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,c=n.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qc.copy(this).projectOnVector(t),this.sub(qc)}reflect(t){return this.sub(qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(vn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qc=new G,Fd=new us,zs=class{constructor(t=new G(1/0,1/0,1/0),n=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(ci.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(ci.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=ci.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(t.matrixWorld),this.union(Jo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(so),Ko.subVectors(this.max,so),rr.subVectors(t.a,so),or.subVectors(t.b,so),ar.subVectors(t.c,so),ts.subVectors(or,rr),es.subVectors(ar,or),As.subVectors(rr,ar);let n=[0,-ts.z,ts.y,0,-es.z,es.y,0,-As.z,As.y,ts.z,0,-ts.x,es.z,0,-es.x,As.z,0,-As.x,-ts.y,ts.x,0,-es.y,es.x,0,-As.y,As.x,0];return!Yc(n,rr,or,ar,Ko)||(n=[1,0,0,0,1,0,0,0,1],!Yc(n,rr,or,ar,Ko))?!1:(jo.crossVectors(ts,es),n=[jo.x,jo.y,jo.z],Yc(n,rr,or,ar,Ko))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Fi=[new G,new G,new G,new G,new G,new G,new G,new G],ci=new G,Jo=new zs,rr=new G,or=new G,ar=new G,ts=new G,es=new G,As=new G,so=new G,Ko=new G,jo=new G,Rs=new G;function Yc(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){Rs.fromArray(e,r);let a=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),c=t.dot(Rs),l=n.dot(Rs),h=i.dot(Rs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var d1=new zs,ro=new G,Zc=new G,Cr=class{constructor(t=new G,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):d1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ro.subVectors(t,this.center);let n=ro.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(ro,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ro.copy(t.center).add(Zc)),this.expandByPoint(ro.copy(t.center).sub(Zc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Oi=new G,$c=new G,Qo=new G,ns=new G,Jc=new G,ta=new G,Kc=new G,Ca=class{constructor(t=new G,n=new G(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Oi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,n),Oi.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){$c.copy(t).add(n).multiplyScalar(.5),Qo.copy(n).sub(t).normalize(),ns.copy(this.origin).sub($c);let r=t.distanceTo(n)*.5,o=-this.direction.dot(Qo),a=ns.dot(this.direction),c=-ns.dot(Qo),l=ns.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($c).addScaledVector(Qo,d),p}intersectSphere(t,n){Oi.subVectors(t.center,this.origin);let i=Oi.dot(this.direction),s=Oi.dot(Oi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,n):this.at(a,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,n,i,s,r){Jc.subVectors(n,t),ta.subVectors(i,t),Kc.crossVectors(Jc,ta);let o=this.direction.dot(Kc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,t);let c=a*this.direction.dot(ta.crossVectors(ns,ta));if(c<0)return null;let l=a*this.direction.dot(Jc.cross(ns));if(l<0||c+l>o)return null;let h=-a*ns.dot(Kc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class e{constructor(t,n,i,s,r,o,a,c,l,h,u,d,p,g,x,m){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l,h,u,d,p,g,x,m)}set(t,n,i,s,r,o,a,c,l,h,u,d,p,g,x,m){let f=this.elements;return f[0]=t,f[4]=n,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),o=1/cr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,g=a*h,x=a*u;n[0]=c*h,n[4]=-c*u,n[8]=l,n[1]=p+g*l,n[5]=d-x*l,n[9]=-a*c,n[2]=x-d*l,n[6]=g+p*l,n[10]=o*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,g=l*h,x=l*u;n[0]=d+x*a,n[4]=g*a-p,n[8]=o*l,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=p*a-g,n[6]=x+d*a,n[10]=o*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,g=l*h,x=l*u;n[0]=d-x*a,n[4]=-o*u,n[8]=g+p*a,n[1]=p+g*a,n[5]=o*h,n[9]=x-d*a,n[2]=-o*l,n[6]=a,n[10]=o*c}else if(t.order==="ZYX"){let d=o*h,p=o*u,g=a*h,x=a*u;n[0]=c*h,n[4]=g*l-p,n[8]=d*l+x,n[1]=c*u,n[5]=x*l+d,n[9]=p*l-g,n[2]=-l,n[6]=a*c,n[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,g=a*c,x=a*l;n[0]=c*h,n[4]=x-d*u,n[8]=g*u+p,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-l*h,n[6]=p*u+g,n[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,p=o*l,g=a*c,x=a*l;n[0]=c*h,n[4]=-u,n[8]=l*h,n[1]=d*u+x,n[5]=o*h,n[9]=p*u-g,n[2]=g*u-p,n[6]=a*h,n[10]=x*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(f1,t,p1)}lookAt(t,n,i){let s=this.elements;return Un.subVectors(t,n),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),is.crossVectors(i,Un),is.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),is.crossVectors(i,Un)),is.normalize(),ea.crossVectors(Un,is),s[0]=is.x,s[4]=ea.x,s[8]=Un.x,s[1]=is.y,s[5]=ea.y,s[9]=Un.y,s[2]=is.z,s[6]=ea.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],x=i[6],m=i[10],f=i[14],w=i[3],E=i[7],S=i[11],V=i[15],P=s[0],R=s[4],F=s[8],b=s[12],y=s[1],C=s[5],j=s[9],W=s[13],J=s[2],et=s[6],K=s[10],ht=s[14],X=s[3],mt=s[7],gt=s[11],Dt=s[15];return r[0]=o*P+a*y+c*J+l*X,r[4]=o*R+a*C+c*et+l*mt,r[8]=o*F+a*j+c*K+l*gt,r[12]=o*b+a*W+c*ht+l*Dt,r[1]=h*P+u*y+d*J+p*X,r[5]=h*R+u*C+d*et+p*mt,r[9]=h*F+u*j+d*K+p*gt,r[13]=h*b+u*W+d*ht+p*Dt,r[2]=g*P+x*y+m*J+f*X,r[6]=g*R+x*C+m*et+f*mt,r[10]=g*F+x*j+m*K+f*gt,r[14]=g*b+x*W+m*ht+f*Dt,r[3]=w*P+E*y+S*J+V*X,r[7]=w*R+E*C+S*et+V*mt,r[11]=w*F+E*j+S*K+V*gt,r[15]=w*b+E*W+S*ht+V*Dt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*p-i*c*p)+x*(+n*c*p-n*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+m*(+n*l*u-n*a*p-r*o*u+i*o*p+r*a*h-i*l*h)+f*(-s*a*h-n*c*u+n*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],w=u*m*l-x*d*l+x*c*p-a*m*p-u*c*f+a*d*f,E=g*d*l-h*m*l-g*c*p+o*m*p+h*c*f-o*d*f,S=h*x*l-g*u*l+g*a*p-o*x*p-h*a*f+o*u*f,V=g*u*c-h*x*c-g*a*d+o*x*d+h*a*m-o*u*m,P=n*w+i*E+s*S+r*V;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/P;return t[0]=w*R,t[1]=(x*d*r-u*m*r-x*s*p+i*m*p+u*s*f-i*d*f)*R,t[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*f+i*c*f)*R,t[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*p-i*c*p)*R,t[4]=E*R,t[5]=(h*m*r-g*d*r+g*s*p-n*m*p-h*s*f+n*d*f)*R,t[6]=(g*c*r-o*m*r-g*s*l+n*m*l+o*s*f-n*c*f)*R,t[7]=(o*d*r-h*c*r+h*s*l-n*d*l-o*s*p+n*c*p)*R,t[8]=S*R,t[9]=(g*u*r-h*x*r-g*i*p+n*x*p+h*i*f-n*u*f)*R,t[10]=(o*x*r-g*a*r+g*i*l-n*x*l-o*i*f+n*a*f)*R,t[11]=(h*a*r-o*u*r-h*i*l+n*u*l+o*i*p-n*a*p)*R,t[12]=V*R,t[13]=(h*x*s-g*u*s+g*i*d-n*x*d-h*i*m+n*u*m)*R,t[14]=(g*a*s-o*x*s-g*i*c+n*x*c+o*i*m-n*a*m)*R,t[15]=(o*u*s-h*a*s+h*i*c-n*u*c-o*i*d+n*a*d)*R,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,o=n._y,a=n._z,c=n._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,g=r*u,x=o*h,m=o*u,f=a*u,w=c*l,E=c*h,S=c*u,V=i.x,P=i.y,R=i.z;return s[0]=(1-(x+f))*V,s[1]=(p+S)*V,s[2]=(g-E)*V,s[3]=0,s[4]=(p-S)*P,s[5]=(1-(d+f))*P,s[6]=(m+w)*P,s[7]=0,s[8]=(g+E)*R,s[9]=(m-w)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,r=cr.set(s[0],s[1],s[2]).length(),o=cr.set(s[4],s[5],s[6]).length(),a=cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],li.copy(this);let l=1/r,h=1/o,u=1/a;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,n.setFromRotationMatrix(li),i.x=r,i.y=o,i.z=a,this}makePerspective(t,n,i,s,r,o,a=Wi){let c=this.elements,l=2*r/(n-t),h=2*r/(i-s),u=(n+t)/(n-t),d=(i+s)/(i-s),p,g;if(a===Wi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===wa)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=Wi){let c=this.elements,l=1/(n-t),h=1/(i-s),u=1/(o-r),d=(n+t)*l,p=(i+s)*h,g,x;if(a===Wi)g=(o+r)*u,x=-2*u;else if(a===wa)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},cr=new G,li=new qe,f1=new G(0,0,0),p1=new G(1,1,1),is=new G,ea=new G,Un=new G,Od=new qe,Bd=new us,Yi=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(vn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-vn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(vn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-vn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Od.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Od,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Bd.setFromEuler(this),this.setFromQuaternion(Bd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},m1=0,kd=new G,lr=new us,Bi=new qe,na=new G,oo=new G,g1=new G,_1=new us,zd=new G(1,0,0),Vd=new G(0,1,0),Hd=new G(0,0,1),Gd={type:"added"},v1={type:"removed"},hr={type:"childadded",child:null},jc={type:"childremoved",child:null},$n=class e extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new Yi,i=new us,s=new G(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Zt}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return lr.setFromAxisAngle(t,n),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,n){return lr.setFromAxisAngle(t,n),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(zd,t)}rotateY(t){return this.rotateOnAxis(Vd,t)}rotateZ(t){return this.rotateOnAxis(Hd,t)}translateOnAxis(t,n){return kd.copy(t).applyQuaternion(this.quaternion),this.position.add(kd.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(zd,t)}translateY(t){return this.translateOnAxis(Vd,t)}translateZ(t){return this.translateOnAxis(Hd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?na.copy(t):na.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(oo,na,this.up):Bi.lookAt(na,oo,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Bi),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gd),hr.child=t,this.dispatchEvent(hr),hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(v1),jc.child=t,this.dispatchEvent(jc),jc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gd),hr.child=t,this.dispatchEvent(hr),hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,t,g1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,_1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(n){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};$n.DEFAULT_UP=new G(0,1,0);$n.DEFAULT_MATRIX_AUTO_UPDATE=!0;$n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=new G,ki=new G,Qc=new G,zi=new G,ur=new G,dr=new G,Wd=new G,tl=new G,el=new G,nl=new G,il=new Ve,sl=new Ve,rl=new Ve,Ns=class e{constructor(t=new G,n=new G,i=new G){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),hi.subVectors(t,n),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){hi.subVectors(s,n),ki.subVectors(i,n),Qc.subVectors(t,n);let o=hi.dot(hi),a=hi.dot(ki),c=hi.dot(Qc),l=ki.dot(ki),h=ki.dot(Qc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,n,i,s,r,o,a,c){return this.getBarycoord(t,n,i,s,zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zi.x),c.addScaledVector(o,zi.y),c.addScaledVector(a,zi.z),c)}static getInterpolatedAttribute(t,n,i,s,r,o){return il.setScalar(0),sl.setScalar(0),rl.setScalar(0),il.fromBufferAttribute(t,n),sl.fromBufferAttribute(t,i),rl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(il,r.x),o.addScaledVector(sl,r.y),o.addScaledVector(rl,r.z),o}static isFrontFacing(t,n,i,s){return hi.subVectors(i,n),ki.subVectors(t,n),hi.cross(ki).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),hi.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,o,a;ur.subVectors(s,i),dr.subVectors(r,i),tl.subVectors(t,i);let c=ur.dot(tl),l=dr.dot(tl);if(c<=0&&l<=0)return n.copy(i);el.subVectors(t,s);let h=ur.dot(el),u=dr.dot(el);if(h>=0&&u<=h)return n.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),n.copy(i).addScaledVector(ur,o);nl.subVectors(t,r);let p=ur.dot(nl),g=dr.dot(nl);if(g>=0&&p<=g)return n.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),n.copy(i).addScaledVector(dr,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Wd.subVectors(r,s),a=(u-h)/(u-h+(p-g)),n.copy(s).addScaledVector(Wd,a);let f=1/(m+x+d);return o=x*f,a=d*f,n.copy(i).addScaledVector(ur,o).addScaledVector(dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},ia={h:0,s:0,l:0};function ol(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var me=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,n),this}setRGB(t,n,i,s=ce.workingColorSpace){return this.r=t,this.g=n,this.b=i,ce.toWorkingColorSpace(this,s),this}setHSL(t,n,i,s=ce.workingColorSpace){if(t=Fh(t,1),n=vn(n,0,1),i=vn(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=ol(o,r,t+1/3),this.g=ol(o,r,t),this.b=ol(o,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,n=Yn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Yn){let i=Ff[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Yn){return ce.fromWorkingColorSpace(cn.copy(this),t),Math.round(vn(cn.r*255,0,255))*65536+Math.round(vn(cn.g*255,0,255))*256+Math.round(vn(cn.b*255,0,255))}getHexString(t=Yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ce.workingColorSpace){ce.fromWorkingColorSpace(cn.copy(this),n);let i=cn.r,s=cn.g,r=cn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,n=ce.workingColorSpace){return ce.fromWorkingColorSpace(cn.copy(this),n),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=Yn){ce.fromWorkingColorSpace(cn.copy(this),t);let n=cn.r,i=cn.g,s=cn.b;return t!==Yn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+n,ss.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(ss),t.getHSL(ia);let i=uo(ss.h,ia.h,n),s=uo(ss.s,ia.s,n),r=uo(ss.l,ia.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new me;me.NAMES=Ff;var x1=0,Vs=class extends hs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=Dr(),this.name="",this.blending=yr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=_l,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ir,this.stencilZFail=ir,this.stencilZPass=ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yr&&(i.blending=this.blending),this.side!==ls&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==gl&&(i.blendSrc=this.blendSrc),this.blendDst!==_l&&(i.blendDst=this.blendDst),this.blendEquation!==Us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Td&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ir&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ir&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ir&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(n){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pa=class extends Vs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xe=new G,sa=new te,yn=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Ad,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)sa.fromBufferAttribute(this,n),sa.applyMatrix3(t),this.setXY(n,sa.x,sa.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Xe.fromBufferAttribute(this,n),Xe.applyMatrix3(t),this.setXYZ(n,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Xe.fromBufferAttribute(this,n),Xe.applyMatrix4(t),this.setXYZ(n,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Xe.fromBufferAttribute(this,n),Xe.applyNormalMatrix(t),this.setXYZ(n,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Xe.fromBufferAttribute(this,n),Xe.transformDirection(t),this.setXYZ(n,Xe.x,Xe.y,Xe.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=_r(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=gn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=_r(n,this.array)),n}setX(t,n){return this.normalized&&(n=gn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=_r(n,this.array)),n}setY(t,n){return this.normalized&&(n=gn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=_r(n,this.array)),n}setZ(t,n){return this.normalized&&(n=gn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=_r(n,this.array)),n}setW(t,n){return this.normalized&&(n=gn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=gn(n,this.array),i=gn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=gn(n,this.array),i=gn(i,this.array),s=gn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=gn(n,this.array),i=gn(i,this.array),s=gn(s,this.array),r=gn(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ad&&(t.usage=this.usage),t}};var La=class extends yn{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Da=class extends yn{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var qi=class extends yn{constructor(t,n,i){super(new Float32Array(t),n,i)}},y1=0,qn=new qe,al=new $n,fr=new G,Nn=new zs,ao=new zs,tn=new G,Mi=class e extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nf(t)?Da:La)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,n,i){return qn.makeTranslation(t,n,i),this.applyMatrix4(qn),this}scale(t,n,i){return qn.makeScale(t,n,i),this.applyMatrix4(qn),this}lookAt(t){return al.lookAt(t),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qi(i,3))}else{for(let i=0,s=n.count;i<s;i++){let r=t[i];n.setXYZ(i,r.x,r.y,r.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zs);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){let a=n[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Nn.min,ao.min),Nn.expandByPoint(tn),tn.addVectors(Nn.max,ao.max),Nn.expandByPoint(tn)):(Nn.expandByPoint(ao.min),Nn.expandByPoint(ao.max))}Nn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(tn));if(n)for(let r=0,o=n.length;r<o;r++){let a=n[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)tn.fromBufferAttribute(a,l),c&&(fr.fromBufferAttribute(t,l),tn.add(fr)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<i.count;F++)a[F]=new G,c[F]=new G;let l=new G,h=new G,u=new G,d=new te,p=new te,g=new te,x=new G,m=new G;function f(F,b,y){l.fromBufferAttribute(i,F),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,F),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),a[F].add(x),a[b].add(x),a[y].add(x),c[F].add(m),c[b].add(m),c[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let F=0,b=w.length;F<b;++F){let y=w[F],C=y.start,j=y.count;for(let W=C,J=C+j;W<J;W+=3)f(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let E=new G,S=new G,V=new G,P=new G;function R(F){V.fromBufferAttribute(s,F),P.copy(V);let b=a[F];E.copy(b),E.sub(V.multiplyScalar(V.dot(b))).normalize(),S.crossVectors(P,b);let C=S.dot(c[F])<0?-1:1;o.setXYZW(F,E.x,E.y,E.z,C)}for(let F=0,b=w.length;F<b;++F){let y=w[F],C=y.start,j=y.count;for(let W=C,J=C+j;W<J;W+=3)R(t.getX(W+0)),R(t.getX(W+1)),R(t.getX(W+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new yn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,l=new G,h=new G,u=new G;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,x),o.fromBufferAttribute(n,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=n.count;d<p;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)tn.fromBufferAttribute(t,n),tn.normalize(),t.setXYZ(n,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new yn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);n.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,i);c.push(p)}n.morphAttributes[a]=c}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(n));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(n))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(n));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xd=new qe,Cs=new Ca,ra=new Cr,qd=new G,oa=new G,aa=new G,ca=new G,cl=new G,la=new G,Yd=new G,ha=new G,En=class extends $n{constructor(t=new Mi,n=new Pa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){la.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(cl.fromBufferAttribute(u,t),o?la.addScaledVector(cl,h):la.addScaledVector(cl.sub(n),h))}n.add(la)}return n}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(ra.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(ra,qd)===null||Cs.origin.distanceToSquared(qd)>(t.far-t.near)**2))&&(Xd.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(Xd),!(i.boundingBox!==null&&Cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Cs)))}_computeIntersections(t,n,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),E=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let S=w,V=E;S<V;S+=3){let P=a.getX(S),R=a.getX(S+1),F=a.getX(S+2);s=ua(this,f,t,i,l,h,u,P,R,F),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let w=a.getX(m),E=a.getX(m+1),S=a.getX(m+2);s=ua(this,o,t,i,l,h,u,w,E,S),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),E=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let S=w,V=E;S<V;S+=3){let P=S,R=S+1,F=S+2;s=ua(this,f,t,i,l,h,u,P,R,F),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let w=m,E=m+1,S=m+2;s=ua(this,o,t,i,l,h,u,w,E,S),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function M1(e,t,n,i,s,r,o,a){let c;if(t.side===wn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===ls,a),c===null)return null;ha.copy(a),ha.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ha);return l<n.near||l>n.far?null:{distance:l,point:ha.clone(),object:e}}function ua(e,t,n,i,s,r,o,a,c,l){e.getVertexPosition(a,oa),e.getVertexPosition(c,aa),e.getVertexPosition(l,ca);let h=M1(e,t,n,i,oa,aa,ca,Yd);if(h){let u=new G;Ns.getBarycoord(Yd,oa,aa,ca,u),s&&(h.uv=Ns.getInterpolatedAttribute(s,a,c,l,u,new te)),r&&(h.uv1=Ns.getInterpolatedAttribute(r,a,c,l,u,new te)),o&&(h.normal=Ns.getInterpolatedAttribute(o,a,c,l,u,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new G,materialIndex:0};Ns.getNormal(oa,aa,ca,d.normal),h.face=d,h.barycoord=u}return h}var go=class e extends Mi{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,n,t,o,r,0),g("z","y","x",1,-1,i,n,-t,o,r,1),g("x","z","y",1,1,t,i,n,s,o,2),g("x","z","y",1,-1,t,i,-n,s,o,3),g("x","y","z",1,-1,t,n,i,s,r,4),g("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new qi(l,3)),this.setAttribute("normal",new qi(h,3)),this.setAttribute("uv",new qi(u,2));function g(x,m,f,w,E,S,V,P,R,F,b){let y=S/R,C=V/F,j=S/2,W=V/2,J=P/2,et=R+1,K=F+1,ht=0,X=0,mt=new G;for(let gt=0;gt<K;gt++){let Dt=gt*C-W;for(let Wt=0;Wt<et;Wt++){let ne=Wt*y-j;mt[x]=ne*w,mt[m]=Dt*E,mt[f]=J,l.push(mt.x,mt.y,mt.z),mt[x]=0,mt[m]=0,mt[f]=P>0?1:-1,h.push(mt.x,mt.y,mt.z),u.push(Wt/R),u.push(1-gt/F),ht+=1}}for(let gt=0;gt<F;gt++)for(let Dt=0;Dt<R;Dt++){let Wt=d+Dt+et*gt,ne=d+Dt+et*(gt+1),Z=d+(Dt+1)+et*(gt+1),ct=d+(Dt+1)+et*gt;c.push(Wt,ne,ct),c.push(ne,Z,ct),X+=6}a.addGroup(p,X,b),p+=X,d+=ht}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ir(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function _n(e){let t={};for(let n=0;n<e.length;n++){let i=Ir(e[n]);for(let s in i)t[s]=i[s]}return t}function S1(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Of(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var b1={clone:Ir,merge:_n},E1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends Vs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E1,this.fragmentShader=w1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ir(t.uniforms),this.uniformsGroups=S1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Ua=class extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Wi}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rs=new G,Zd=new te,$d=new te,xn=class extends Ua{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=mo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ho*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,n){return this.getViewBounds(t,Zd,$d),n.subVectors($d,Zd)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(ho*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,n-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},pr=-90,mr=1,rh=class extends $n{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(pr,mr,t,n);s.layers=this.layers,this.add(s);let r=new xn(pr,mr,t,n);r.layers=this.layers,this.add(r);let o=new xn(pr,mr,t,n);o.layers=this.layers,this.add(o);let a=new xn(pr,mr,t,n);a.layers=this.layers,this.add(a);let c=new xn(pr,mr,t,n);c.layers=this.layers,this.add(c);let l=new xn(pr,mr,t,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,c]=n;for(let l of n)this.remove(l);if(t===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of n)this.add(l),l.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,r),t.setRenderTarget(i,1,s),t.render(n,o),t.setRenderTarget(i,2,s),t.render(n,a),t.setRenderTarget(i,3,s),t.render(n,c),t.setRenderTarget(i,4,s),t.render(n,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(n,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Na=class extends Tn{constructor(t,n,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],n=n!==void 0?n:wr,super(t,n,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oh=class extends hn{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Na(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:en}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new go(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:Ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:as});r.uniforms.tEquirect.value=n;let o=new En(s,r),a=n.minFilter;return n.minFilter===Bs&&(n.minFilter=en),new rh(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}},ll=new G,T1=new G,A1=new Zt,Hi=class{constructor(t=new G(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=ll.subVectors(i,n).cross(T1.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(ll),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||A1.getNormalMatrix(t),s=this.coplanarPoint(ll).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Is=new Cr,da=new G,Fa=class{constructor(t=new Hi,n=new Hi,i=new Hi,s=new Hi,r=new Hi,o=new Hi){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Wi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],w=s[13],E=s[14],S=s[15];if(i[0].setComponents(c-r,d-l,m-p,S-f).normalize(),i[1].setComponents(c+r,d+l,m+p,S+f).normalize(),i[2].setComponents(c+o,d+h,m+g,S+w).normalize(),i[3].setComponents(c-o,d-h,m-g,S-w).normalize(),i[4].setComponents(c-a,d-u,m-x,S-E).normalize(),n===Wi)i[5].setComponents(c+a,d+u,m+x,S+E).normalize();else if(n===wa)i[5].setComponents(a,u,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Is.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){return Is.center.set(0,0,0),Is.radius=.7071067811865476,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(da.x=s.normal.x>0?t.max.x:t.min.x,da.y=s.normal.y>0?t.max.y:t.min.y,da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bf(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function R1(e){let t=new WeakMap;function n(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=e.createBuffer();e.bindBuffer(c,d),e.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=e.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=e.SHORT;else if(l instanceof Uint32Array)p=e.UNSIGNED_INT;else if(l instanceof Int32Array)p=e.INT;else if(l instanceof Int8Array)p=e.BYTE;else if(l instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(e.bindBuffer(l,a),u.length===0)e.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];e.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(e.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,n(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Hs=class e extends Mi{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,o=n/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=n/c,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let w=f*d-o;for(let E=0;E<l;E++){let S=E*u-r;g.push(S,-w,0),x.push(0,0,1),m.push(E/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){let E=w+l*f,S=w+l*(f+1),V=w+1+l*(f+1),P=w+1+l*f;p.push(E,S,P),p.push(S,V,P)}this.setIndex(p),this.setAttribute("position",new qi(g,3)),this.setAttribute("normal",new qi(x,3)),this.setAttribute("uv",new qi(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},C1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I1=`#ifdef USE_ALPHAHASH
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
#endif`,P1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N1=`#ifdef USE_AOMAP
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
#endif`,F1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O1=`#ifdef USE_BATCHING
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
#endif`,B1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H1=`#ifdef USE_IRIDESCENCE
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
#endif`,G1=`#ifdef USE_BUMPMAP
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
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,J1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,K1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,j1=`#define PI 3.141592653589793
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
} // validated`,Q1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,t_=`vec3 transformedNormal = objectNormal;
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
#endif`,e_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r_="gl_FragColor = linearToOutputTexel( gl_FragColor );",o_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a_=`#ifdef USE_ENVMAP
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
#endif`,c_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,l_=`#ifdef USE_ENVMAP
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
#endif`,h_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u_=`#ifdef USE_ENVMAP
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
#endif`,d_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g_=`#ifdef USE_GRADIENTMAP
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
}`,__=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y_=`uniform bool receiveShadow;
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
#endif`,M_=`#ifdef USE_ENVMAP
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
#endif`,S_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T_=`PhysicalMaterial material;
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
#endif`,A_=`struct PhysicalMaterial {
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
}`,R_=`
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
#endif`,C_=`#if defined( RE_IndirectDiffuse )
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
#endif`,I_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B_=`#if defined( USE_POINTS_UV )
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
#endif`,k_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W_=`#ifdef USE_MORPHTARGETS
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
#endif`,X_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,K_=`#ifdef USE_NORMALMAP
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
#endif`,j_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ev=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,av=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fv=`float getShadowMask() {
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
}`,pv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mv=`#ifdef USE_SKINNING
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
#endif`,gv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_v=`#ifdef USE_SKINNING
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
#endif`,vv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sv=`#ifdef USE_TRANSMISSION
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
#endif`,bv=`#ifdef USE_TRANSMISSION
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cv=`uniform sampler2D t2D;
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uv=`#include <common>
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
}`,Nv=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Fv=`#define DISTANCE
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
}`,Ov=`#define DISTANCE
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zv=`uniform float scale;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Hv=`#include <common>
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Wv=`#define LAMBERT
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
}`,Xv=`#define LAMBERT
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
}`,qv=`#define MATCAP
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
}`,Yv=`#define MATCAP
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
}`,Zv=`#define NORMAL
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
}`,$v=`#define NORMAL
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
}`,Jv=`#define PHONG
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
}`,Kv=`#define PHONG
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
}`,jv=`#define STANDARD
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
}`,Qv=`#define STANDARD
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
}`,tx=`#define TOON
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
}`,ex=`#define TOON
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
}`,nx=`uniform float size;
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,rx=`uniform vec3 color;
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
}`,ox=`uniform float rotation;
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
}`,ax=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:C1,alphahash_pars_fragment:I1,alphamap_fragment:P1,alphamap_pars_fragment:L1,alphatest_fragment:D1,alphatest_pars_fragment:U1,aomap_fragment:N1,aomap_pars_fragment:F1,batching_pars_vertex:O1,batching_vertex:B1,begin_vertex:k1,beginnormal_vertex:z1,bsdfs:V1,iridescence_fragment:H1,bumpmap_pars_fragment:G1,clipping_planes_fragment:W1,clipping_planes_pars_fragment:X1,clipping_planes_pars_vertex:q1,clipping_planes_vertex:Y1,color_fragment:Z1,color_pars_fragment:$1,color_pars_vertex:J1,color_vertex:K1,common:j1,cube_uv_reflection_fragment:Q1,defaultnormal_vertex:t_,displacementmap_pars_vertex:e_,displacementmap_vertex:n_,emissivemap_fragment:i_,emissivemap_pars_fragment:s_,colorspace_fragment:r_,colorspace_pars_fragment:o_,envmap_fragment:a_,envmap_common_pars_fragment:c_,envmap_pars_fragment:l_,envmap_pars_vertex:h_,envmap_physical_pars_fragment:M_,envmap_vertex:u_,fog_vertex:d_,fog_pars_vertex:f_,fog_fragment:p_,fog_pars_fragment:m_,gradientmap_pars_fragment:g_,lightmap_pars_fragment:__,lights_lambert_fragment:v_,lights_lambert_pars_fragment:x_,lights_pars_begin:y_,lights_toon_fragment:S_,lights_toon_pars_fragment:b_,lights_phong_fragment:E_,lights_phong_pars_fragment:w_,lights_physical_fragment:T_,lights_physical_pars_fragment:A_,lights_fragment_begin:R_,lights_fragment_maps:C_,lights_fragment_end:I_,logdepthbuf_fragment:P_,logdepthbuf_pars_fragment:L_,logdepthbuf_pars_vertex:D_,logdepthbuf_vertex:U_,map_fragment:N_,map_pars_fragment:F_,map_particle_fragment:O_,map_particle_pars_fragment:B_,metalnessmap_fragment:k_,metalnessmap_pars_fragment:z_,morphinstance_vertex:V_,morphcolor_vertex:H_,morphnormal_vertex:G_,morphtarget_pars_vertex:W_,morphtarget_vertex:X_,normal_fragment_begin:q_,normal_fragment_maps:Y_,normal_pars_fragment:Z_,normal_pars_vertex:$_,normal_vertex:J_,normalmap_pars_fragment:K_,clearcoat_normal_fragment_begin:j_,clearcoat_normal_fragment_maps:Q_,clearcoat_pars_fragment:tv,iridescence_pars_fragment:ev,opaque_fragment:nv,packing:iv,premultiplied_alpha_fragment:sv,project_vertex:rv,dithering_fragment:ov,dithering_pars_fragment:av,roughnessmap_fragment:cv,roughnessmap_pars_fragment:lv,shadowmap_pars_fragment:hv,shadowmap_pars_vertex:uv,shadowmap_vertex:dv,shadowmask_pars_fragment:fv,skinbase_vertex:pv,skinning_pars_vertex:mv,skinning_vertex:gv,skinnormal_vertex:_v,specularmap_fragment:vv,specularmap_pars_fragment:xv,tonemapping_fragment:yv,tonemapping_pars_fragment:Mv,transmission_fragment:Sv,transmission_pars_fragment:bv,uv_pars_fragment:Ev,uv_pars_vertex:wv,uv_vertex:Tv,worldpos_vertex:Av,background_vert:Rv,background_frag:Cv,backgroundCube_vert:Iv,backgroundCube_frag:Pv,cube_vert:Lv,cube_frag:Dv,depth_vert:Uv,depth_frag:Nv,distanceRGBA_vert:Fv,distanceRGBA_frag:Ov,equirect_vert:Bv,equirect_frag:kv,linedashed_vert:zv,linedashed_frag:Vv,meshbasic_vert:Hv,meshbasic_frag:Gv,meshlambert_vert:Wv,meshlambert_frag:Xv,meshmatcap_vert:qv,meshmatcap_frag:Yv,meshnormal_vert:Zv,meshnormal_frag:$v,meshphong_vert:Jv,meshphong_frag:Kv,meshphysical_vert:jv,meshphysical_frag:Qv,meshtoon_vert:tx,meshtoon_frag:ex,points_vert:nx,points_frag:ix,shadow_vert:sx,shadow_frag:rx,sprite_vert:ox,sprite_frag:ax},pt={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},yi={basic:{uniforms:_n([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:_n([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new me(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:_n([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:_n([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:_n([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new me(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:_n([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:_n([pt.points,pt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:_n([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:_n([pt.common,pt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:_n([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:_n([pt.sprite,pt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:_n([pt.common,pt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:_n([pt.lights,pt.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};yi.physical={uniforms:_n([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var fa={r:0,b:0,g:0},Ps=new Yi,cx=new qe;function lx(e,t,n,i,s,r,o){let a=new me(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(w){let E=w.isScene===!0?w.background:null;return E&&E.isTexture&&(E=(w.backgroundBlurriness>0?n:t).get(E)),E}function x(w){let E=!1,S=g(w);S===null?f(a,c):S&&S.isColor&&(f(S,1),E=!0);let V=e.xr.getEnvironmentBlendMode();V==="additive"?i.buffers.color.setClear(0,0,0,1,o):V==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(w,E){let S=g(E);S&&(S.isCubeTexture||S.mapping===Ha)?(h===void 0&&(h=new En(new go(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Ir(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(V,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ps.copy(E.backgroundRotation),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cx.makeRotationFromEuler(Ps)),h.material.toneMapped=ce.getTransfer(S.colorSpace)!==Se,(u!==S||d!==S.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,p=e.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new En(new Hs(2,2),new An({name:"BackgroundMaterial",uniforms:Ir(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ce.getTransfer(S.colorSpace)!==Se,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,p=e.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,E){w.getRGB(fa,Of(e)),i.buffers.color.setClear(fa.r,fa.g,fa.b,E,o)}return{getClearColor:function(){return a},setClearColor:function(w,E=1){a.set(w),c=E,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(a,c)},render:x,addToRenderList:m}}function hx(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(y,C,j,W,J){let et=!1,K=u(W,j,C);r!==K&&(r=K,l(r.object)),et=p(y,W,j,J),et&&g(y,W,j,J),J!==null&&t.update(J,e.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,S(y,C,j,W),J!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function c(){return e.createVertexArray()}function l(y){return e.bindVertexArray(y)}function h(y){return e.deleteVertexArray(y)}function u(y,C,j){let W=j.wireframe===!0,J=i[y.id];J===void 0&&(J={},i[y.id]=J);let et=J[C.id];et===void 0&&(et={},J[C.id]=et);let K=et[W];return K===void 0&&(K=d(c()),et[W]=K),K}function d(y){let C=[],j=[],W=[];for(let J=0;J<n;J++)C[J]=0,j[J]=0,W[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:j,attributeDivisors:W,object:y,attributes:{},index:null}}function p(y,C,j,W){let J=r.attributes,et=C.attributes,K=0,ht=j.getAttributes();for(let X in ht)if(ht[X].location>=0){let gt=J[X],Dt=et[X];if(Dt===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(Dt=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(Dt=y.instanceColor)),gt===void 0||gt.attribute!==Dt||Dt&&gt.data!==Dt.data)return!0;K++}return r.attributesNum!==K||r.index!==W}function g(y,C,j,W){let J={},et=C.attributes,K=0,ht=j.getAttributes();for(let X in ht)if(ht[X].location>=0){let gt=et[X];gt===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(gt=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(gt=y.instanceColor));let Dt={};Dt.attribute=gt,gt&&gt.data&&(Dt.data=gt.data),J[X]=Dt,K++}r.attributes=J,r.attributesNum=K,r.index=W}function x(){let y=r.newAttributes;for(let C=0,j=y.length;C<j;C++)y[C]=0}function m(y){f(y,0)}function f(y,C){let j=r.newAttributes,W=r.enabledAttributes,J=r.attributeDivisors;j[y]=1,W[y]===0&&(e.enableVertexAttribArray(y),W[y]=1),J[y]!==C&&(e.vertexAttribDivisor(y,C),J[y]=C)}function w(){let y=r.newAttributes,C=r.enabledAttributes;for(let j=0,W=C.length;j<W;j++)C[j]!==y[j]&&(e.disableVertexAttribArray(j),C[j]=0)}function E(y,C,j,W,J,et,K){K===!0?e.vertexAttribIPointer(y,C,j,J,et):e.vertexAttribPointer(y,C,j,W,J,et)}function S(y,C,j,W){x();let J=W.attributes,et=j.getAttributes(),K=C.defaultAttributeValues;for(let ht in et){let X=et[ht];if(X.location>=0){let mt=J[ht];if(mt===void 0&&(ht==="instanceMatrix"&&y.instanceMatrix&&(mt=y.instanceMatrix),ht==="instanceColor"&&y.instanceColor&&(mt=y.instanceColor)),mt!==void 0){let gt=mt.normalized,Dt=mt.itemSize,Wt=t.get(mt);if(Wt===void 0)continue;let ne=Wt.buffer,Z=Wt.type,ct=Wt.bytesPerElement,bt=Z===e.INT||Z===e.UNSIGNED_INT||mt.gpuType===Ih;if(mt.isInterleavedBufferAttribute){let st=mt.data,Ot=st.stride,kt=mt.offset;if(st.isInstancedInterleavedBuffer){for(let Ut=0;Ut<X.locationSize;Ut++)f(X.location+Ut,st.meshPerAttribute);y.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Ut=0;Ut<X.locationSize;Ut++)m(X.location+Ut);e.bindBuffer(e.ARRAY_BUFFER,ne);for(let Ut=0;Ut<X.locationSize;Ut++)E(X.location+Ut,Dt/X.locationSize,Z,gt,Ot*ct,(kt+Dt/X.locationSize*Ut)*ct,bt)}else{if(mt.isInstancedBufferAttribute){for(let st=0;st<X.locationSize;st++)f(X.location+st,mt.meshPerAttribute);y.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let st=0;st<X.locationSize;st++)m(X.location+st);e.bindBuffer(e.ARRAY_BUFFER,ne);for(let st=0;st<X.locationSize;st++)E(X.location+st,Dt/X.locationSize,Z,gt,Dt*ct,Dt/X.locationSize*st*ct,bt)}}else if(K!==void 0){let gt=K[ht];if(gt!==void 0)switch(gt.length){case 2:e.vertexAttrib2fv(X.location,gt);break;case 3:e.vertexAttrib3fv(X.location,gt);break;case 4:e.vertexAttrib4fv(X.location,gt);break;default:e.vertexAttrib1fv(X.location,gt)}}}}w()}function V(){F();for(let y in i){let C=i[y];for(let j in C){let W=C[j];for(let J in W)h(W[J].object),delete W[J];delete C[j]}delete i[y]}}function P(y){if(i[y.id]===void 0)return;let C=i[y.id];for(let j in C){let W=C[j];for(let J in W)h(W[J].object),delete W[J];delete C[j]}delete i[y.id]}function R(y){for(let C in i){let j=i[C];if(j[y.id]===void 0)continue;let W=j[y.id];for(let J in W)h(W[J].object),delete W[J];delete j[y.id]}}function F(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:b,dispose:V,releaseStatesOfGeometry:P,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function ux(e,t,n){let i;function s(l){i=l}function r(l,h){e.drawArrays(i,l,h),n.update(h,i,1)}function o(l,h,u){u!==0&&(e.drawArraysInstanced(i,l,h,u),n.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];n.update(p,i,1)}function c(l,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];n.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function dx(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==ui&&i.convert(R)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let F=R===qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==di&&i.convert(R)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Zn&&!F)}function c(R){if(R==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=n.logarithmicDepthBuffer===!0,d=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),w=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),V=g>0,P=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:S,vertexTextures:V,maxSamples:P}}function fx(e){let t=this,n=null,i=0,s=!1,r=!1,o=new Hi,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=e.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let w=r?0:i,E=w*4,S=f.clippingState||null;c.value=S,S=h(g,d,E,p);for(let V=0;V!==E;++V)S[V]=n[V];f.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let f=p+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,S=p;E!==x;++E,S+=4)o.copy(u[E]).applyMatrix4(w,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function px(e){let t=new WeakMap;function n(o,a){return a===wl?o.mapping=wr:a===Tl&&(o.mapping=Tr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===wl||a===Tl)if(t.has(o)){let c=t.get(o).texture;return n(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new oh(c.height);return l.fromEquirectangularTexture(e,o),t.set(o,l),o.addEventListener("dispose",s),n(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var _o=class extends Ua{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+n,c=s-n;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},vr=4,Jd=[.125,.215,.35,.446,.526,.582],Fs=20,hl=new _o,Kd=new me,ul=null,dl=0,fl=0,pl=!1,Ds=(1+Math.sqrt(5))/2,gr=1/Ds,jd=[new G(-Ds,gr,0),new G(Ds,gr,0),new G(-gr,0,Ds),new G(gr,0,Ds),new G(0,Ds,-gr),new G(0,Ds,gr),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Oa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100){ul=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ul,dl,fl),this._renderer.xr.enabled=pl,t.scissorTest=!1,pa(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===wr||t.mapping===Tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ul=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:en,minFilter:en,generateMipmaps:!1,type:qs,format:ui,colorSpace:ds,depthBuffer:!1},s=Qd(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qd(t,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mx(r)),this._blurMaterial=gx(r,t,n)}return s}_compileMaterial(t){let n=new En(this._lodPlanes[0],t);this._renderer.compile(n,hl)}_sceneToCubeUV(t,n,i,s){let a=new xn(90,1,n,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Kd),h.toneMapping=cs,h.autoClear=!1;let p=new Pa({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),g=new En(new go,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(Kd),x=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):w===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let E=this._cubeSize;pa(s,w*E,f>2?E:0,E,E),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===wr||t.mapping===Tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ef()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new En(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;pa(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(o,hl)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=jd[(s-r-1)%jd.length];this._blur(t,r-1,r,o,a)}n.autoClear=i}_blur(t,n,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new En(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Fs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Fs;m>Fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fs}`);let f=[],w=0;for(let R=0;R<Fs;++R){let F=R/x,b=Math.exp(-F*F/2);f.push(b),R===0?w+=b:R<m&&(w+=2*b)}for(let R=0;R<f.length;R++)f[R]=f[R]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-i;let S=this._sizeLods[s],V=3*S*(s>E-vr?s-E+vr:0),P=4*(this._cubeSize-S);pa(n,V,P,3*S,2*S),c.setRenderTarget(n),c.render(u,hl)}};function mx(e){let t=[],n=[],i=[],s=e,r=e-vr+1+Jd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);n.push(a);let c=1/a;o>e-vr?c=Jd[o-e+vr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,w=new Float32Array(x*g*p),E=new Float32Array(m*g*p),S=new Float32Array(f*g*p);for(let P=0;P<p;P++){let R=P%3*2/3-1,F=P>2?0:-1,b=[R,F,0,R+2/3,F,0,R+2/3,F+1,0,R,F,0,R+2/3,F+1,0,R,F+1,0];w.set(b,x*g*P),E.set(d,m*g*P);let y=[P,P,P,P,P,P];S.set(y,f*g*P)}let V=new Mi;V.setAttribute("position",new yn(w,x)),V.setAttribute("uv",new yn(E,m)),V.setAttribute("faceIndex",new yn(S,f)),t.push(V),s>vr&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Qd(e,t,n){let i=new hn(e,t,n);return i.texture.mapping=Ha,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function pa(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function gx(e,t,n){let i=new Float32Array(Fs),s=new G(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function tf(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function ef(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Bh(){return`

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
	`}function _x(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===wl||c===Tl,h=c===wr||c===Tr;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new Oa(e)),u=l?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(n===null&&(n=new Oa(e)),u=l?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function vx(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&co("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function xx(e,t,n,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,n.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],e.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,f=x.length;m<f;m++)t.update(x[m],e.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let w=p.array;x=p.version;for(let E=0,S=w.length;E<S;E+=3){let V=w[E+0],P=w[E+1],R=w[E+2];d.push(V,P,P,R,R,V)}}else if(g!==void 0){let w=g.array;x=g.version;for(let E=0,S=w.length/3-1;E<S;E+=3){let V=E+0,P=E+1,R=E+2;d.push(V,P,P,R,R,V)}}else return;let m=new(Nf(d)?Da:La)(d,1);m.version=x;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function yx(e,t,n){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){e.drawElements(i,p,r,d*o),n.update(p,i,1)}function l(d,p,g){g!==0&&(e.drawElementsInstanced(i,p,r,d*o,g),n.update(p,i,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];n.update(m,i,1)}function u(d,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,x,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*x[w];n.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Mx(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Sx(e,t,n){let i=new WeakMap,s=new Ve;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let S=a.attributes.position.count*E,V=1;S>t.maxTextureSize&&(V=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let P=new Float32Array(S*V*4*u),R=new Ra(P,S,V,u);R.type=Zn,R.needsUpdate=!0;let F=E*4;for(let y=0;y<u;y++){let C=m[y],j=f[y],W=w[y],J=S*V*4*y;for(let et=0;et<C.count;et++){let K=et*F;p===!0&&(s.fromBufferAttribute(C,et),P[J+K+0]=s.x,P[J+K+1]=s.y,P[J+K+2]=s.z,P[J+K+3]=0),g===!0&&(s.fromBufferAttribute(j,et),P[J+K+4]=s.x,P[J+K+5]=s.y,P[J+K+6]=s.z,P[J+K+7]=0),x===!0&&(s.fromBufferAttribute(W,et),P[J+K+8]=s.x,P[J+K+9]=s.y,P[J+K+10]=s.z,P[J+K+11]=W.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new te(S,V)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(e,"morphTargetBaseInfluence",g),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),c.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function bx(e,t,n,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:r,dispose:o}}var Ba=class extends Tn{constructor(t,n,i,s,r,o,a,c,l,h=Mr){if(h!==Mr&&h!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Mr&&(i=ks),i===void 0&&h===Rr&&(i=Ar),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=a!==void 0?a:ln,this.minFilter=c!==void 0?c:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},kf=new Tn,nf=new Ba(1,1),zf=new Ra,Vf=new sh,Hf=new Na,sf=[],rf=[],of=new Float32Array(16),af=new Float32Array(9),cf=new Float32Array(4);function Ur(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=sf[s];if(r===void 0&&(r=new Float32Array(s),sf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Je(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ke(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Xa(e,t){let n=rf[t];n===void 0&&(n=new Int32Array(t),rf[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Ex(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function wx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Je(n,t))return;e.uniform2fv(this.addr,t),Ke(n,t)}}function Tx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Je(n,t))return;e.uniform3fv(this.addr,t),Ke(n,t)}}function Ax(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Je(n,t))return;e.uniform4fv(this.addr,t),Ke(n,t)}}function Rx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Je(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ke(n,t)}else{if(Je(n,i))return;cf.set(i),e.uniformMatrix2fv(this.addr,!1,cf),Ke(n,i)}}function Cx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Je(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ke(n,t)}else{if(Je(n,i))return;af.set(i),e.uniformMatrix3fv(this.addr,!1,af),Ke(n,i)}}function Ix(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Je(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ke(n,t)}else{if(Je(n,i))return;of.set(i),e.uniformMatrix4fv(this.addr,!1,of),Ke(n,i)}}function Px(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Lx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Je(n,t))return;e.uniform2iv(this.addr,t),Ke(n,t)}}function Dx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Je(n,t))return;e.uniform3iv(this.addr,t),Ke(n,t)}}function Ux(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Je(n,t))return;e.uniform4iv(this.addr,t),Ke(n,t)}}function Nx(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Fx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Je(n,t))return;e.uniform2uiv(this.addr,t),Ke(n,t)}}function Ox(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Je(n,t))return;e.uniform3uiv(this.addr,t),Ke(n,t)}}function Bx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Je(n,t))return;e.uniform4uiv(this.addr,t),Ke(n,t)}}function kx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?(nf.compareFunction=Uf,r=nf):r=kf,n.setTexture2D(t||r,s)}function zx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||Vf,s)}function Vx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||Hf,s)}function Hx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||zf,s)}function Gx(e){switch(e){case 5126:return Ex;case 35664:return wx;case 35665:return Tx;case 35666:return Ax;case 35674:return Rx;case 35675:return Cx;case 35676:return Ix;case 5124:case 35670:return Px;case 35667:case 35671:return Lx;case 35668:case 35672:return Dx;case 35669:case 35673:return Ux;case 5125:return Nx;case 36294:return Fx;case 36295:return Ox;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Hx}}function Wx(e,t){e.uniform1fv(this.addr,t)}function Xx(e,t){let n=Ur(t,this.size,2);e.uniform2fv(this.addr,n)}function qx(e,t){let n=Ur(t,this.size,3);e.uniform3fv(this.addr,n)}function Yx(e,t){let n=Ur(t,this.size,4);e.uniform4fv(this.addr,n)}function Zx(e,t){let n=Ur(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function $x(e,t){let n=Ur(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Jx(e,t){let n=Ur(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Kx(e,t){e.uniform1iv(this.addr,t)}function jx(e,t){e.uniform2iv(this.addr,t)}function Qx(e,t){e.uniform3iv(this.addr,t)}function ty(e,t){e.uniform4iv(this.addr,t)}function ey(e,t){e.uniform1uiv(this.addr,t)}function ny(e,t){e.uniform2uiv(this.addr,t)}function iy(e,t){e.uniform3uiv(this.addr,t)}function sy(e,t){e.uniform4uiv(this.addr,t)}function ry(e,t,n){let i=this.cache,s=t.length,r=Xa(n,s);Je(i,r)||(e.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)n.setTexture2D(t[o]||kf,r[o])}function oy(e,t,n){let i=this.cache,s=t.length,r=Xa(n,s);Je(i,r)||(e.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||Vf,r[o])}function ay(e,t,n){let i=this.cache,s=t.length,r=Xa(n,s);Je(i,r)||(e.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||Hf,r[o])}function cy(e,t,n){let i=this.cache,s=t.length,r=Xa(n,s);Je(i,r)||(e.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||zf,r[o])}function ly(e){switch(e){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return Zx;case 35675:return $x;case 35676:return Jx;case 5124:case 35670:return Kx;case 35667:case 35671:return jx;case 35668:case 35672:return Qx;case 35669:case 35673:return ty;case 5125:return ey;case 36294:return ny;case 36295:return iy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return cy}}var ah=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Gx(n.type)}},ch=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=ly(n.type)}},lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,n[a.id],i)}}},ml=/(\w+)(\])?(\[|\.)?/g;function lf(e,t){e.seq.push(t),e.map[t.id]=t}function hy(e,t,n){let i=e.name,s=i.length;for(ml.lastIndex=0;;){let r=ml.exec(i),o=ml.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){lf(n,l===void 0?new ah(a,e,t):new ch(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new lh(a),lf(n,u)),n=u}}}var br=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(n,s),o=t.getUniformLocation(n,r.name);hy(r,o,this)}}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){let a=n[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in n&&i.push(o)}return i}};function hf(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var uy=37297,dy=0;function fy(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var uf=new Zt;function py(e){ce._getMatrix(uf,ce.workingColorSpace,e);let t=`mat3( ${uf.elements.map(n=>n.toFixed(4))} )`;switch(ce.getTransfer(e)){case Wa:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function df(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+fy(e.getShaderSource(t),o)}else return s}function my(e,t){let n=py(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function gy(e,t){let n;switch(t){case w0:n="Linear";break;case T0:n="Reinhard";break;case A0:n="Cineon";break;case R0:n="ACESFilmic";break;case I0:n="AgX";break;case P0:n="Neutral";break;case C0:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ma=new G;function _y(){ce.getLuminanceCoefficients(ma);let e=ma.x.toFixed(4),t=ma.y.toFixed(4),n=ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vy(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function xy(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function yy(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function lo(e){return e!==""}function ff(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pf(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var My=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(e){return e.replace(My,by)}var Sy=new Map;function by(e,t){let n=Jt[t];if(n===void 0){let i=Sy.get(t);if(i!==void 0)n=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return hh(n)}var Ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mf(e){return e.replace(Ey,wy)}function wy(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gf(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ty(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===bf?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===s0?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Vi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ay(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case wr:case Tr:t="ENVMAP_TYPE_CUBE";break;case Ha:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ry(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===Tr&&(t="ENVMAP_MODE_REFRACTION"),t}function Cy(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Ef:t="ENVMAP_BLENDING_MULTIPLY";break;case b0:t="ENVMAP_BLENDING_MIX";break;case E0:t="ENVMAP_BLENDING_ADD";break}return t}function Iy(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Py(e,t,n,i){let s=e.getContext(),r=n.defines,o=n.vertexShader,a=n.fragmentShader,c=Ty(n),l=Ay(n),h=Ry(n),u=Cy(n),d=Iy(n),p=vy(n),g=xy(r),x=s.createProgram(),m,f,w=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(lo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(lo).join(`
`),f.length>0&&(f+=`
`)):(m=[gf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),f=[gf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==cs?"#define TONE_MAPPING":"",n.toneMapping!==cs?Jt.tonemapping_pars_fragment:"",n.toneMapping!==cs?gy("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,my("linearToOutputTexel",n.outputColorSpace),_y(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(lo).join(`
`)),o=hh(o),o=ff(o,n),o=pf(o,n),a=hh(a),a=ff(a,n),a=pf(a,n),o=mf(o),a=mf(a),n.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",n.glslVersion===Rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let E=w+m+o,S=w+f+a,V=hf(s,s.VERTEX_SHADER,E),P=hf(s,s.FRAGMENT_SHADER,S);s.attachShader(x,V),s.attachShader(x,P),n.index0AttributeName!==void 0?s.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(C){if(e.debug.checkShaderErrors){let j=s.getProgramInfoLog(x).trim(),W=s.getShaderInfoLog(V).trim(),J=s.getShaderInfoLog(P).trim(),et=!0,K=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(et=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,x,V,P);else{let ht=df(s,V,"vertex"),X=df(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+j+`
`+ht+`
`+X)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(W===""||J==="")&&(K=!1);K&&(C.diagnostics={runnable:et,programLog:j,vertexShader:{log:W,prefix:m},fragmentShader:{log:J,prefix:f}})}s.deleteShader(V),s.deleteShader(P),F=new br(s,x),b=yy(s,x)}let F;this.getUniforms=function(){return F===void 0&&R(this),F};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let y=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,uy)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=dy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=V,this.fragmentShader=P,this}var Ly=0,uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new dh(t),n.set(t,i)),i}},dh=class{constructor(t){this.id=Ly++,this.code=t,this.usedTimes=0}};function Dy(e,t,n,i,s,r,o){let a=new Ia,c=new uh,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,y,C,j,W){let J=j.fog,et=W.geometry,K=b.isMeshStandardMaterial?j.environment:null,ht=(b.isMeshStandardMaterial?n:t).get(b.envMap||K),X=ht&&ht.mapping===Ha?ht.image.height:null,mt=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let gt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Dt=gt!==void 0?gt.length:0,Wt=0;et.morphAttributes.position!==void 0&&(Wt=1),et.morphAttributes.normal!==void 0&&(Wt=2),et.morphAttributes.color!==void 0&&(Wt=3);let ne,Z,ct,bt;if(mt){let fe=yi[mt];ne=fe.vertexShader,Z=fe.fragmentShader}else ne=b.vertexShader,Z=b.fragmentShader,c.update(b),ct=c.getVertexShaderID(b),bt=c.getFragmentShaderID(b);let st=e.getRenderTarget(),Ot=e.state.buffers.depth.getReversed(),kt=W.isInstancedMesh===!0,Ut=W.isBatchedMesh===!0,qt=!!b.map,jt=!!b.matcap,Fe=!!ht,L=!!b.aoMap,ze=!!b.lightMap,Kt=!!b.bumpMap,Gt=!!b.normalMap,yt=!!b.displacementMap,he=!!b.emissiveMap,St=!!b.metalnessMap,M=!!b.roughnessMap,_=b.anisotropy>0,O=b.clearcoat>0,Q=b.dispersion>0,tt=b.iridescence>0,q=b.sheen>0,Et=b.transmission>0,rt=_&&!!b.anisotropyMap,lt=O&&!!b.clearcoatMap,$t=O&&!!b.clearcoatNormalMap,ot=O&&!!b.clearcoatRoughnessMap,_t=tt&&!!b.iridescenceMap,Nt=tt&&!!b.iridescenceThicknessMap,Bt=q&&!!b.sheenColorMap,xt=q&&!!b.sheenRoughnessMap,ie=!!b.specularMap,Xt=!!b.specularColorMap,ve=!!b.specularIntensityMap,I=Et&&!!b.transmissionMap,B=Et&&!!b.thicknessMap,H=!!b.gradientMap,$=!!b.alphaMap,dt=b.alphaTest>0,it=!!b.alphaHash,Vt=!!b.extensions,Ie=cs;b.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let $e={shaderID:mt,shaderType:b.type,shaderName:b.name,vertexShader:ne,fragmentShader:Z,defines:b.defines,customVertexShaderID:ct,customFragmentShaderID:bt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ut,batchingColor:Ut&&W._colorsTexture!==null,instancing:kt,instancingColor:kt&&W.instanceColor!==null,instancingMorph:kt&&W.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?e.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ds,alphaToCoverage:!!b.alphaToCoverage,map:qt,matcap:jt,envMap:Fe,envMapMode:Fe&&ht.mapping,envMapCubeUVHeight:X,aoMap:L,lightMap:ze,bumpMap:Kt,normalMap:Gt,displacementMap:d&&yt,emissiveMap:he,normalMapObjectSpace:Gt&&b.normalMapType===F0,normalMapTangentSpace:Gt&&b.normalMapType===N0,metalnessMap:St,roughnessMap:M,anisotropy:_,anisotropyMap:rt,clearcoat:O,clearcoatMap:lt,clearcoatNormalMap:$t,clearcoatRoughnessMap:ot,dispersion:Q,iridescence:tt,iridescenceMap:_t,iridescenceThicknessMap:Nt,sheen:q,sheenColorMap:Bt,sheenRoughnessMap:xt,specularMap:ie,specularColorMap:Xt,specularIntensityMap:ve,transmission:Et,transmissionMap:I,thicknessMap:B,gradientMap:H,opaque:b.transparent===!1&&b.blending===yr&&b.alphaToCoverage===!1,alphaMap:$,alphaTest:dt,alphaHash:it,combine:b.combine,mapUv:qt&&x(b.map.channel),aoMapUv:L&&x(b.aoMap.channel),lightMapUv:ze&&x(b.lightMap.channel),bumpMapUv:Kt&&x(b.bumpMap.channel),normalMapUv:Gt&&x(b.normalMap.channel),displacementMapUv:yt&&x(b.displacementMap.channel),emissiveMapUv:he&&x(b.emissiveMap.channel),metalnessMapUv:St&&x(b.metalnessMap.channel),roughnessMapUv:M&&x(b.roughnessMap.channel),anisotropyMapUv:rt&&x(b.anisotropyMap.channel),clearcoatMapUv:lt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:$t&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:xt&&x(b.sheenRoughnessMap.channel),specularMapUv:ie&&x(b.specularMap.channel),specularColorMapUv:Xt&&x(b.specularColorMap.channel),specularIntensityMapUv:ve&&x(b.specularIntensityMap.channel),transmissionMapUv:I&&x(b.transmissionMap.channel),thicknessMapUv:B&&x(b.thicknessMap.channel),alphaMapUv:$&&x(b.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(Gt||_),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!et.attributes.uv&&(qt||$),fog:!!J,useFog:b.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ot,skinning:W.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:Dt,morphTextureStride:Wt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:qt&&b.map.isVideoTexture===!0&&ce.getTransfer(b.map.colorSpace)===Se,decodeVideoTextureEmissive:he&&b.emissiveMap.isVideoTexture===!0&&ce.getTransfer(b.emissiveMap.colorSpace)===Se,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Gi,flipSided:b.side===wn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Vt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&b.extensions.multiDraw===!0||Ut)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function f(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)y.push(C),y.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(w(y,b),E(y,b),y.push(e.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function w(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function E(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function S(b){let y=g[b.type],C;if(y){let j=yi[y];C=b1.clone(j.uniforms)}else C=b.uniforms;return C}function V(b,y){let C;for(let j=0,W=h.length;j<W;j++){let J=h[j];if(J.cacheKey===y){C=J,++C.usedTimes;break}}return C===void 0&&(C=new Py(e,y,b,r),h.push(C)),C}function P(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function R(b){c.remove(b)}function F(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:S,acquireProgram:V,releaseProgram:P,releaseShaderCache:R,programs:h,dispose:F}}function Uy(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function s(o,a,c){e.get(o)[a]=c}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Ny(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function _f(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function vf(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u,d,p,g,x,m){let f=e[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},e[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),t++,f}function a(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):n.push(f)}function c(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):n.unshift(f)}function l(u,d){n.length>1&&n.sort(u||Ny),i.length>1&&i.sort(d||_f),s.length>1&&s.sort(d||_f)}function h(){for(let u=t,d=e.length;u<d;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Fy(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;return r===void 0?(o=new vf,e.set(i,[o])):s>=r.length?(o=new vf,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Oy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new G,color:new me};break;case"SpotLight":n={position:new G,direction:new G,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new G,color:new me,distance:0,decay:0};break;case"HemisphereLight":n={direction:new G,skyColor:new me,groundColor:new me};break;case"RectAreaLight":n={color:new me,position:new G,halfWidth:new G,halfHeight:new G};break}return e[t.id]=n,n}}}function By(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var ky=0;function zy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Vy(e){let t=new Oy,n=By(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new G);let s=new G,r=new qe,o=new qe;function a(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,w=0,E=0,S=0,V=0,P=0,R=0;l.sort(zy);for(let b=0,y=l.length;b<y;b++){let C=l[b],j=C.color,W=C.intensity,J=C.distance,et=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=j.r*W,u+=j.g*W,d+=j.b*W;else if(C.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(C.sh.coefficients[K],W);R++}else if(C.isDirectionalLight){let K=t.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ht=C.shadow,X=n.get(C);X.shadowIntensity=ht.intensity,X.shadowBias=ht.bias,X.shadowNormalBias=ht.normalBias,X.shadowRadius=ht.radius,X.shadowMapSize=ht.mapSize,i.directionalShadow[p]=X,i.directionalShadowMap[p]=et,i.directionalShadowMatrix[p]=C.shadow.matrix,w++}i.directional[p]=K,p++}else if(C.isSpotLight){let K=t.get(C);K.position.setFromMatrixPosition(C.matrixWorld),K.color.copy(j).multiplyScalar(W),K.distance=J,K.coneCos=Math.cos(C.angle),K.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),K.decay=C.decay,i.spot[x]=K;let ht=C.shadow;if(C.map&&(i.spotLightMap[V]=C.map,V++,ht.updateMatrices(C),C.castShadow&&P++),i.spotLightMatrix[x]=ht.matrix,C.castShadow){let X=n.get(C);X.shadowIntensity=ht.intensity,X.shadowBias=ht.bias,X.shadowNormalBias=ht.normalBias,X.shadowRadius=ht.radius,X.shadowMapSize=ht.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=et,S++}x++}else if(C.isRectAreaLight){let K=t.get(C);K.color.copy(j).multiplyScalar(W),K.halfWidth.set(C.width*.5,0,0),K.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=K,m++}else if(C.isPointLight){let K=t.get(C);if(K.color.copy(C.color).multiplyScalar(C.intensity),K.distance=C.distance,K.decay=C.decay,C.castShadow){let ht=C.shadow,X=n.get(C);X.shadowIntensity=ht.intensity,X.shadowBias=ht.bias,X.shadowNormalBias=ht.normalBias,X.shadowRadius=ht.radius,X.shadowMapSize=ht.mapSize,X.shadowCameraNear=ht.camera.near,X.shadowCameraFar=ht.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=et,i.pointShadowMatrix[g]=C.shadow.matrix,E++}i.point[g]=K,g++}else if(C.isHemisphereLight){let K=t.get(C);K.skyColor.copy(C.color).multiplyScalar(W),K.groundColor.copy(C.groundColor).multiplyScalar(W),i.hemi[f]=K,f++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let F=i.hash;(F.directionalLength!==p||F.pointLength!==g||F.spotLength!==x||F.rectAreaLength!==m||F.hemiLength!==f||F.numDirectionalShadows!==w||F.numPointShadows!==E||F.numSpotShadows!==S||F.numSpotMaps!==V||F.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=S+V-P,i.spotLightMap.length=V,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,F.directionalLength=p,F.pointLength=g,F.spotLength=x,F.rectAreaLength=m,F.hemiLength=f,F.numDirectionalShadows=w,F.numPointShadows=E,F.numSpotShadows=S,F.numSpotMaps=V,F.numLightProbes=R,i.version=ky++)}function c(l,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let E=l[f];if(E.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(E.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(E.isRectAreaLight){let S=i.rectArea[g];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){let S=i.hemi[x];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function xf(e){let t=new Vy(e),n=[],i=[];function s(h){l.camera=h,n.length=0,i.length=0}function r(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function c(h){t.setupView(n,h)}let l={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Hy(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),a;return o===void 0?(a=new xf(e),t.set(s,[a])):r>=o.length?(a=new xf(e),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:n,dispose:i}}var fh=class extends Vs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=D0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ph=class extends Vs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wy=`uniform sampler2D shadow_pass;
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
}`;function Xy(e,t,n){let i=new Fa,s=new te,r=new te,o=new Ve,a=new fh({depthPacking:U0}),c=new ph,l={},h=n.maxTextureSize,u={[ls]:wn,[wn]:ls,[Gi]:Gi},d=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:Gy,fragmentShader:Wy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Mi;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new En(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bf;let f=this.type;this.render=function(P,R,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let b=e.getRenderTarget(),y=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),j=e.state;j.setBlending(as),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let W=f!==Vi&&this.type===Vi,J=f===Vi&&this.type!==Vi;for(let et=0,K=P.length;et<K;et++){let ht=P[et],X=ht.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let mt=X.getFrameExtents();if(s.multiply(mt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/mt.x),s.x=r.x*mt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/mt.y),s.y=r.y*mt.y,X.mapSize.y=r.y)),X.map===null||W===!0||J===!0){let Dt=this.type!==Vi?{minFilter:ln,magFilter:ln}:{};X.map!==null&&X.map.dispose(),X.map=new hn(s.x,s.y,Dt),X.map.texture.name=ht.name+".shadowMap",X.camera.updateProjectionMatrix()}e.setRenderTarget(X.map),e.clear();let gt=X.getViewportCount();for(let Dt=0;Dt<gt;Dt++){let Wt=X.getViewport(Dt);o.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),j.viewport(o),X.updateMatrices(ht,Dt),i=X.getFrustum(),S(R,F,X.camera,ht,this.type)}X.isPointLightShadow!==!0&&this.type===Vi&&w(X,F),X.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(b,y,C)};function w(P,R){let F=t.update(x);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new hn(s.x,s.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,e.setRenderTarget(P.mapPass),e.clear(),e.renderBufferDirect(R,null,F,d,x,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,e.setRenderTarget(P.map),e.clear(),e.renderBufferDirect(R,null,F,p,x,null)}function E(P,R,F,b){let y=null,C=F.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(C!==void 0)y=C;else if(y=F.isPointLight===!0?c:a,e.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let j=y.uuid,W=R.uuid,J=l[j];J===void 0&&(J={},l[j]=J);let et=J[W];et===void 0&&(et=y.clone(),J[W]=et,R.addEventListener("dispose",V)),y=et}if(y.visible=R.visible,y.wireframe=R.wireframe,b===Vi?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,F.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let j=e.properties.get(y);j.light=F}return y}function S(P,R,F,b,y){if(P.visible===!1)return;if(P.layers.test(R.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&y===Vi)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,P.matrixWorld);let W=t.update(P),J=P.material;if(Array.isArray(J)){let et=W.groups;for(let K=0,ht=et.length;K<ht;K++){let X=et[K],mt=J[X.materialIndex];if(mt&&mt.visible){let gt=E(P,mt,b,y);P.onBeforeShadow(e,P,R,F,W,gt,X),e.renderBufferDirect(F,null,W,gt,P,X),P.onAfterShadow(e,P,R,F,W,gt,X)}}}else if(J.visible){let et=E(P,J,b,y);P.onBeforeShadow(e,P,R,F,W,et,null),e.renderBufferDirect(F,null,W,et,P,null),P.onAfterShadow(e,P,R,F,W,et,null)}}let j=P.children;for(let W=0,J=j.length;W<J;W++)S(j[W],R,F,b,y)}function V(P){P.target.removeEventListener("dispose",V);for(let F in l){let b=l[F],y=P.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var qy={[vl]:xl,[yl]:bl,[Ml]:El,[Er]:Sl,[xl]:vl,[bl]:yl,[El]:Ml,[Sl]:Er};function Yy(e,t){function n(){let I=!1,B=new Ve,H=null,$=new Ve(0,0,0,0);return{setMask:function(dt){H!==dt&&!I&&(e.colorMask(dt,dt,dt,dt),H=dt)},setLocked:function(dt){I=dt},setClear:function(dt,it,Vt,Ie,$e){$e===!0&&(dt*=Ie,it*=Ie,Vt*=Ie),B.set(dt,it,Vt,Ie),$.equals(B)===!1&&(e.clearColor(dt,it,Vt,Ie),$.copy(B))},reset:function(){I=!1,H=null,$.set(-1,0,0,0)}}}function i(){let I=!1,B=!1,H=null,$=null,dt=null;return{setReversed:function(it){if(B!==it){let Vt=t.get("EXT_clip_control");B?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let Ie=dt;dt=null,this.setClear(Ie)}B=it},getReversed:function(){return B},setTest:function(it){it?st(e.DEPTH_TEST):Ot(e.DEPTH_TEST)},setMask:function(it){H!==it&&!I&&(e.depthMask(it),H=it)},setFunc:function(it){if(B&&(it=qy[it]),$!==it){switch(it){case vl:e.depthFunc(e.NEVER);break;case xl:e.depthFunc(e.ALWAYS);break;case yl:e.depthFunc(e.LESS);break;case Er:e.depthFunc(e.LEQUAL);break;case Ml:e.depthFunc(e.EQUAL);break;case Sl:e.depthFunc(e.GEQUAL);break;case bl:e.depthFunc(e.GREATER);break;case El:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}$=it}},setLocked:function(it){I=it},setClear:function(it){dt!==it&&(B&&(it=1-it),e.clearDepth(it),dt=it)},reset:function(){I=!1,H=null,$=null,dt=null,B=!1}}}function s(){let I=!1,B=null,H=null,$=null,dt=null,it=null,Vt=null,Ie=null,$e=null;return{setTest:function(fe){I||(fe?st(e.STENCIL_TEST):Ot(e.STENCIL_TEST))},setMask:function(fe){B!==fe&&!I&&(e.stencilMask(fe),B=fe)},setFunc:function(fe,rn,vi){(H!==fe||$!==rn||dt!==vi)&&(e.stencilFunc(fe,rn,vi),H=fe,$=rn,dt=vi)},setOp:function(fe,rn,vi){(it!==fe||Vt!==rn||Ie!==vi)&&(e.stencilOp(fe,rn,vi),it=fe,Vt=rn,Ie=vi)},setLocked:function(fe){I=fe},setClear:function(fe){$e!==fe&&(e.clearStencil(fe),$e=fe)},reset:function(){I=!1,B=null,H=null,$=null,dt=null,it=null,Vt=null,Ie=null,$e=null}}}let r=new n,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,w=null,E=null,S=null,V=null,P=null,R=new me(0,0,0),F=0,b=!1,y=null,C=null,j=null,W=null,J=null,et=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ht=0,X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(X)[1]),K=ht>=1):X.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),K=ht>=2);let mt=null,gt={},Dt=e.getParameter(e.SCISSOR_BOX),Wt=e.getParameter(e.VIEWPORT),ne=new Ve().fromArray(Dt),Z=new Ve().fromArray(Wt);function ct(I,B,H,$){let dt=new Uint8Array(4),it=e.createTexture();e.bindTexture(I,it),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Vt=0;Vt<H;Vt++)I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY?e.texImage3D(B,0,e.RGBA,1,1,$,0,e.RGBA,e.UNSIGNED_BYTE,dt):e.texImage2D(B+Vt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,dt);return it}let bt={};bt[e.TEXTURE_2D]=ct(e.TEXTURE_2D,e.TEXTURE_2D,1),bt[e.TEXTURE_CUBE_MAP]=ct(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[e.TEXTURE_2D_ARRAY]=ct(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),bt[e.TEXTURE_3D]=ct(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(e.DEPTH_TEST),o.setFunc(Er),Kt(!1),Gt(xd),st(e.CULL_FACE),L(as);function st(I){h[I]!==!0&&(e.enable(I),h[I]=!0)}function Ot(I){h[I]!==!1&&(e.disable(I),h[I]=!1)}function kt(I,B){return u[I]!==B?(e.bindFramebuffer(I,B),u[I]=B,I===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=B),I===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=B),!0):!1}function Ut(I,B){let H=p,$=!1;if(I){H=d.get(B),H===void 0&&(H=[],d.set(B,H));let dt=I.textures;if(H.length!==dt.length||H[0]!==e.COLOR_ATTACHMENT0){for(let it=0,Vt=dt.length;it<Vt;it++)H[it]=e.COLOR_ATTACHMENT0+it;H.length=dt.length,$=!0}}else H[0]!==e.BACK&&(H[0]=e.BACK,$=!0);$&&e.drawBuffers(H)}function qt(I){return g!==I?(e.useProgram(I),g=I,!0):!1}let jt={[Us]:e.FUNC_ADD,[o0]:e.FUNC_SUBTRACT,[a0]:e.FUNC_REVERSE_SUBTRACT};jt[c0]=e.MIN,jt[l0]=e.MAX;let Fe={[h0]:e.ZERO,[u0]:e.ONE,[d0]:e.SRC_COLOR,[gl]:e.SRC_ALPHA,[v0]:e.SRC_ALPHA_SATURATE,[g0]:e.DST_COLOR,[p0]:e.DST_ALPHA,[f0]:e.ONE_MINUS_SRC_COLOR,[_l]:e.ONE_MINUS_SRC_ALPHA,[_0]:e.ONE_MINUS_DST_COLOR,[m0]:e.ONE_MINUS_DST_ALPHA,[x0]:e.CONSTANT_COLOR,[y0]:e.ONE_MINUS_CONSTANT_COLOR,[M0]:e.CONSTANT_ALPHA,[S0]:e.ONE_MINUS_CONSTANT_ALPHA};function L(I,B,H,$,dt,it,Vt,Ie,$e,fe){if(I===as){x===!0&&(Ot(e.BLEND),x=!1);return}if(x===!1&&(st(e.BLEND),x=!0),I!==r0){if(I!==m||fe!==b){if((f!==Us||S!==Us)&&(e.blendEquation(e.FUNC_ADD),f=Us,S=Us),fe)switch(I){case yr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case yd:e.blendFunc(e.ONE,e.ONE);break;case Md:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Sd:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case yr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case yd:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Md:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Sd:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}w=null,E=null,V=null,P=null,R.set(0,0,0),F=0,m=I,b=fe}return}dt=dt||B,it=it||H,Vt=Vt||$,(B!==f||dt!==S)&&(e.blendEquationSeparate(jt[B],jt[dt]),f=B,S=dt),(H!==w||$!==E||it!==V||Vt!==P)&&(e.blendFuncSeparate(Fe[H],Fe[$],Fe[it],Fe[Vt]),w=H,E=$,V=it,P=Vt),(Ie.equals(R)===!1||$e!==F)&&(e.blendColor(Ie.r,Ie.g,Ie.b,$e),R.copy(Ie),F=$e),m=I,b=!1}function ze(I,B){I.side===Gi?Ot(e.CULL_FACE):st(e.CULL_FACE);let H=I.side===wn;B&&(H=!H),Kt(H),I.blending===yr&&I.transparent===!1?L(as):L(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let $=I.stencilWrite;a.setTest($),$&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),he(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?st(e.SAMPLE_ALPHA_TO_COVERAGE):Ot(e.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(I){y!==I&&(I?e.frontFace(e.CW):e.frontFace(e.CCW),y=I)}function Gt(I){I!==n0?(st(e.CULL_FACE),I!==C&&(I===xd?e.cullFace(e.BACK):I===i0?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ot(e.CULL_FACE),C=I}function yt(I){I!==j&&(K&&e.lineWidth(I),j=I)}function he(I,B,H){I?(st(e.POLYGON_OFFSET_FILL),(W!==B||J!==H)&&(e.polygonOffset(B,H),W=B,J=H)):Ot(e.POLYGON_OFFSET_FILL)}function St(I){I?st(e.SCISSOR_TEST):Ot(e.SCISSOR_TEST)}function M(I){I===void 0&&(I=e.TEXTURE0+et-1),mt!==I&&(e.activeTexture(I),mt=I)}function _(I,B,H){H===void 0&&(mt===null?H=e.TEXTURE0+et-1:H=mt);let $=gt[H];$===void 0&&($={type:void 0,texture:void 0},gt[H]=$),($.type!==I||$.texture!==B)&&(mt!==H&&(e.activeTexture(H),mt=H),e.bindTexture(I,B||bt[I]),$.type=I,$.texture=B)}function O(){let I=gt[mt];I!==void 0&&I.type!==void 0&&(e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Q(){try{e.compressedTexImage2D.apply(e,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{e.compressedTexImage3D.apply(e,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{e.texSubImage2D.apply(e,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Et(){try{e.texSubImage3D.apply(e,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function rt(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function lt(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $t(){try{e.texStorage2D.apply(e,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ot(){try{e.texStorage3D.apply(e,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function _t(){try{e.texImage2D.apply(e,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Nt(){try{e.texImage3D.apply(e,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Bt(I){ne.equals(I)===!1&&(e.scissor(I.x,I.y,I.z,I.w),ne.copy(I))}function xt(I){Z.equals(I)===!1&&(e.viewport(I.x,I.y,I.z,I.w),Z.copy(I))}function ie(I,B){let H=l.get(B);H===void 0&&(H=new WeakMap,l.set(B,H));let $=H.get(I);$===void 0&&($=e.getUniformBlockIndex(B,I.name),H.set(I,$))}function Xt(I,B){let $=l.get(B).get(I);c.get(B)!==$&&(e.uniformBlockBinding(B,$,I.__bindingPointIndex),c.set(B,$))}function ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},mt=null,gt={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,w=null,E=null,S=null,V=null,P=null,R=new me(0,0,0),F=0,b=!1,y=null,C=null,j=null,W=null,J=null,ne.set(0,0,e.canvas.width,e.canvas.height),Z.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Ot,bindFramebuffer:kt,drawBuffers:Ut,useProgram:qt,setBlending:L,setMaterial:ze,setFlipSided:Kt,setCullFace:Gt,setLineWidth:yt,setPolygonOffset:he,setScissorTest:St,activeTexture:M,bindTexture:_,unbindTexture:O,compressedTexImage2D:Q,compressedTexImage3D:tt,texImage2D:_t,texImage3D:Nt,updateUBOMapping:ie,uniformBlockBinding:Xt,texStorage2D:$t,texStorage3D:ot,texSubImage2D:q,texSubImage3D:Et,compressedTexSubImage2D:rt,compressedTexSubImage3D:lt,scissor:Bt,viewport:xt,reset:ve}}function yf(e,t,n,i){let s=Zy(i);switch(n){case Cf:return e*t;case Pf:return e*t;case Lf:return e*t*2;case xo:return e*t/s.components*s.byteLength;case Dh:return e*t/s.components*s.byteLength;case Ga:return e*t*2/s.components*s.byteLength;case Uh:return e*t*2/s.components*s.byteLength;case If:return e*t*3/s.components*s.byteLength;case ui:return e*t*4/s.components*s.byteLength;case Nh:return e*t*4/s.components*s.byteLength;case xa:case ya:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ma:case Sa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Il:case Ll:return Math.max(e,16)*Math.max(t,8)/4;case Cl:case Pl:return Math.max(e,8)*Math.max(t,8)/2;case Dl:case Ul:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Nl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case kl:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ql:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case $l:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ba:case Jl:case Kl:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Df:case jl:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ql:case th:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Zy(e){switch(e){case di:case Tf:return{byteLength:1,components:1};case po:case Af:case qs:return{byteLength:2,components:1};case Ph:case Lh:return{byteLength:2,components:4};case ks:case Ih:case Zn:return{byteLength:4,components:1};case Rf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}function $y(e,t,n,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new te,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,_){return p?new OffscreenCanvas(M,_):Ta("canvas")}function x(M,_,O){let Q=1,tt=St(M);if((tt.width>O||tt.height>O)&&(Q=O/Math.max(tt.width,tt.height)),Q<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let q=Math.floor(Q*tt.width),Et=Math.floor(Q*tt.height);u===void 0&&(u=g(q,Et));let rt=_?g(q,Et):u;return rt.width=q,rt.height=Et,rt.getContext("2d").drawImage(M,0,0,q,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+q+"x"+Et+")."),rt}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),M;return M}function m(M){return M.generateMipmaps}function f(M){e.generateMipmap(M)}function w(M){return M.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?e.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(M,_,O,Q,tt=!1){if(M!==null){if(e[M]!==void 0)return e[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let q=_;if(_===e.RED&&(O===e.FLOAT&&(q=e.R32F),O===e.HALF_FLOAT&&(q=e.R16F),O===e.UNSIGNED_BYTE&&(q=e.R8)),_===e.RED_INTEGER&&(O===e.UNSIGNED_BYTE&&(q=e.R8UI),O===e.UNSIGNED_SHORT&&(q=e.R16UI),O===e.UNSIGNED_INT&&(q=e.R32UI),O===e.BYTE&&(q=e.R8I),O===e.SHORT&&(q=e.R16I),O===e.INT&&(q=e.R32I)),_===e.RG&&(O===e.FLOAT&&(q=e.RG32F),O===e.HALF_FLOAT&&(q=e.RG16F),O===e.UNSIGNED_BYTE&&(q=e.RG8)),_===e.RG_INTEGER&&(O===e.UNSIGNED_BYTE&&(q=e.RG8UI),O===e.UNSIGNED_SHORT&&(q=e.RG16UI),O===e.UNSIGNED_INT&&(q=e.RG32UI),O===e.BYTE&&(q=e.RG8I),O===e.SHORT&&(q=e.RG16I),O===e.INT&&(q=e.RG32I)),_===e.RGB_INTEGER&&(O===e.UNSIGNED_BYTE&&(q=e.RGB8UI),O===e.UNSIGNED_SHORT&&(q=e.RGB16UI),O===e.UNSIGNED_INT&&(q=e.RGB32UI),O===e.BYTE&&(q=e.RGB8I),O===e.SHORT&&(q=e.RGB16I),O===e.INT&&(q=e.RGB32I)),_===e.RGBA_INTEGER&&(O===e.UNSIGNED_BYTE&&(q=e.RGBA8UI),O===e.UNSIGNED_SHORT&&(q=e.RGBA16UI),O===e.UNSIGNED_INT&&(q=e.RGBA32UI),O===e.BYTE&&(q=e.RGBA8I),O===e.SHORT&&(q=e.RGBA16I),O===e.INT&&(q=e.RGBA32I)),_===e.RGB&&O===e.UNSIGNED_INT_5_9_9_9_REV&&(q=e.RGB9_E5),_===e.RGBA){let Et=tt?Wa:ce.getTransfer(Q);O===e.FLOAT&&(q=e.RGBA32F),O===e.HALF_FLOAT&&(q=e.RGBA16F),O===e.UNSIGNED_BYTE&&(q=Et===Se?e.SRGB8_ALPHA8:e.RGBA8),O===e.UNSIGNED_SHORT_4_4_4_4&&(q=e.RGBA4),O===e.UNSIGNED_SHORT_5_5_5_1&&(q=e.RGB5_A1)}return(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function S(M,_){let O;return M?_===null||_===ks||_===Ar?O=e.DEPTH24_STENCIL8:_===Zn?O=e.DEPTH32F_STENCIL8:_===po&&(O=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ks||_===Ar?O=e.DEPTH_COMPONENT24:_===Zn?O=e.DEPTH_COMPONENT32F:_===po&&(O=e.DEPTH_COMPONENT16),O}function V(M,_){return m(M)===!0||M.isFramebufferTexture&&M.minFilter!==ln&&M.minFilter!==en?Math.log2(Math.max(_.width,_.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?_.mipmaps.length:1}function P(M){let _=M.target;_.removeEventListener("dispose",P),F(_),_.isVideoTexture&&h.delete(_)}function R(M){let _=M.target;_.removeEventListener("dispose",R),y(_)}function F(M){let _=i.get(M);if(_.__webglInit===void 0)return;let O=M.source,Q=d.get(O);if(Q){let tt=Q[_.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&b(M),Object.keys(Q).length===0&&d.delete(O)}i.remove(M)}function b(M){let _=i.get(M);e.deleteTexture(_.__webglTexture);let O=M.source,Q=d.get(O);delete Q[_.__cacheKey],o.memory.textures--}function y(M){let _=i.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),i.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(_.__webglFramebuffer[Q]))for(let tt=0;tt<_.__webglFramebuffer[Q].length;tt++)e.deleteFramebuffer(_.__webglFramebuffer[Q][tt]);else e.deleteFramebuffer(_.__webglFramebuffer[Q]);_.__webglDepthbuffer&&e.deleteRenderbuffer(_.__webglDepthbuffer[Q])}else{if(Array.isArray(_.__webglFramebuffer))for(let Q=0;Q<_.__webglFramebuffer.length;Q++)e.deleteFramebuffer(_.__webglFramebuffer[Q]);else e.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&e.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&e.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Q=0;Q<_.__webglColorRenderbuffer.length;Q++)_.__webglColorRenderbuffer[Q]&&e.deleteRenderbuffer(_.__webglColorRenderbuffer[Q]);_.__webglDepthRenderbuffer&&e.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let O=M.textures;for(let Q=0,tt=O.length;Q<tt;Q++){let q=i.get(O[Q]);q.__webglTexture&&(e.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(O[Q])}i.remove(M)}let C=0;function j(){C=0}function W(){let M=C;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),C+=1,M}function J(M){let _=[];return _.push(M.wrapS),_.push(M.wrapT),_.push(M.wrapR||0),_.push(M.magFilter),_.push(M.minFilter),_.push(M.anisotropy),_.push(M.internalFormat),_.push(M.format),_.push(M.type),_.push(M.generateMipmaps),_.push(M.premultiplyAlpha),_.push(M.flipY),_.push(M.unpackAlignment),_.push(M.colorSpace),_.join()}function et(M,_){let O=i.get(M);if(M.isVideoTexture&&yt(M),M.isRenderTargetTexture===!1&&M.version>0&&O.__version!==M.version){let Q=M.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(O,M,_);return}}n.bindTexture(e.TEXTURE_2D,O.__webglTexture,e.TEXTURE0+_)}function K(M,_){let O=i.get(M);if(M.version>0&&O.__version!==M.version){Z(O,M,_);return}n.bindTexture(e.TEXTURE_2D_ARRAY,O.__webglTexture,e.TEXTURE0+_)}function ht(M,_){let O=i.get(M);if(M.version>0&&O.__version!==M.version){Z(O,M,_);return}n.bindTexture(e.TEXTURE_3D,O.__webglTexture,e.TEXTURE0+_)}function X(M,_){let O=i.get(M);if(M.version>0&&O.__version!==M.version){ct(O,M,_);return}n.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+_)}let mt={[Al]:e.REPEAT,[Os]:e.CLAMP_TO_EDGE,[Rl]:e.MIRRORED_REPEAT},gt={[ln]:e.NEAREST,[L0]:e.NEAREST_MIPMAP_NEAREST,[$o]:e.NEAREST_MIPMAP_LINEAR,[en]:e.LINEAR,[Hc]:e.LINEAR_MIPMAP_NEAREST,[Bs]:e.LINEAR_MIPMAP_LINEAR},Dt={[O0]:e.NEVER,[G0]:e.ALWAYS,[B0]:e.LESS,[Uf]:e.LEQUAL,[k0]:e.EQUAL,[H0]:e.GEQUAL,[z0]:e.GREATER,[V0]:e.NOTEQUAL};function Wt(M,_){if(_.type===Zn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===en||_.magFilter===Hc||_.magFilter===$o||_.magFilter===Bs||_.minFilter===en||_.minFilter===Hc||_.minFilter===$o||_.minFilter===Bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(M,e.TEXTURE_WRAP_S,mt[_.wrapS]),e.texParameteri(M,e.TEXTURE_WRAP_T,mt[_.wrapT]),(M===e.TEXTURE_3D||M===e.TEXTURE_2D_ARRAY)&&e.texParameteri(M,e.TEXTURE_WRAP_R,mt[_.wrapR]),e.texParameteri(M,e.TEXTURE_MAG_FILTER,gt[_.magFilter]),e.texParameteri(M,e.TEXTURE_MIN_FILTER,gt[_.minFilter]),_.compareFunction&&(e.texParameteri(M,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(M,e.TEXTURE_COMPARE_FUNC,Dt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ln||_.minFilter!==$o&&_.minFilter!==Bs||_.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");e.texParameterf(M,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function ne(M,_){let O=!1;M.__webglInit===void 0&&(M.__webglInit=!0,_.addEventListener("dispose",P));let Q=_.source,tt=d.get(Q);tt===void 0&&(tt={},d.set(Q,tt));let q=J(_);if(q!==M.__cacheKey){tt[q]===void 0&&(tt[q]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,O=!0),tt[q].usedTimes++;let Et=tt[M.__cacheKey];Et!==void 0&&(tt[M.__cacheKey].usedTimes--,Et.usedTimes===0&&b(_)),M.__cacheKey=q,M.__webglTexture=tt[q].texture}return O}function Z(M,_,O){let Q=e.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Q=e.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Q=e.TEXTURE_3D);let tt=ne(M,_),q=_.source;n.bindTexture(Q,M.__webglTexture,e.TEXTURE0+O);let Et=i.get(q);if(q.version!==Et.__version||tt===!0){n.activeTexture(e.TEXTURE0+O);let rt=ce.getPrimaries(ce.workingColorSpace),lt=_.colorSpace===os?null:ce.getPrimaries(_.colorSpace),$t=_.colorSpace===os||rt===lt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let ot=x(_.image,!1,s.maxTextureSize);ot=he(_,ot);let _t=r.convert(_.format,_.colorSpace),Nt=r.convert(_.type),Bt=E(_.internalFormat,_t,Nt,_.colorSpace,_.isVideoTexture);Wt(Q,_);let xt,ie=_.mipmaps,Xt=_.isVideoTexture!==!0,ve=Et.__version===void 0||tt===!0,I=q.dataReady,B=V(_,ot);if(_.isDepthTexture)Bt=S(_.format===Rr,_.type),ve&&(Xt?n.texStorage2D(e.TEXTURE_2D,1,Bt,ot.width,ot.height):n.texImage2D(e.TEXTURE_2D,0,Bt,ot.width,ot.height,0,_t,Nt,null));else if(_.isDataTexture)if(ie.length>0){Xt&&ve&&n.texStorage2D(e.TEXTURE_2D,B,Bt,ie[0].width,ie[0].height);for(let H=0,$=ie.length;H<$;H++)xt=ie[H],Xt?I&&n.texSubImage2D(e.TEXTURE_2D,H,0,0,xt.width,xt.height,_t,Nt,xt.data):n.texImage2D(e.TEXTURE_2D,H,Bt,xt.width,xt.height,0,_t,Nt,xt.data);_.generateMipmaps=!1}else Xt?(ve&&n.texStorage2D(e.TEXTURE_2D,B,Bt,ot.width,ot.height),I&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,ot.width,ot.height,_t,Nt,ot.data)):n.texImage2D(e.TEXTURE_2D,0,Bt,ot.width,ot.height,0,_t,Nt,ot.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Xt&&ve&&n.texStorage3D(e.TEXTURE_2D_ARRAY,B,Bt,ie[0].width,ie[0].height,ot.depth);for(let H=0,$=ie.length;H<$;H++)if(xt=ie[H],_.format!==ui)if(_t!==null)if(Xt){if(I)if(_.layerUpdates.size>0){let dt=yf(xt.width,xt.height,_.format,_.type);for(let it of _.layerUpdates){let Vt=xt.data.subarray(it*dt/xt.data.BYTES_PER_ELEMENT,(it+1)*dt/xt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,H,0,0,it,xt.width,xt.height,1,_t,Vt)}_.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,H,0,0,0,xt.width,xt.height,ot.depth,_t,xt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,H,Bt,xt.width,xt.height,ot.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?I&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,H,0,0,0,xt.width,xt.height,ot.depth,_t,Nt,xt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,H,Bt,xt.width,xt.height,ot.depth,0,_t,Nt,xt.data)}else{Xt&&ve&&n.texStorage2D(e.TEXTURE_2D,B,Bt,ie[0].width,ie[0].height);for(let H=0,$=ie.length;H<$;H++)xt=ie[H],_.format!==ui?_t!==null?Xt?I&&n.compressedTexSubImage2D(e.TEXTURE_2D,H,0,0,xt.width,xt.height,_t,xt.data):n.compressedTexImage2D(e.TEXTURE_2D,H,Bt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?I&&n.texSubImage2D(e.TEXTURE_2D,H,0,0,xt.width,xt.height,_t,Nt,xt.data):n.texImage2D(e.TEXTURE_2D,H,Bt,xt.width,xt.height,0,_t,Nt,xt.data)}else if(_.isDataArrayTexture)if(Xt){if(ve&&n.texStorage3D(e.TEXTURE_2D_ARRAY,B,Bt,ot.width,ot.height,ot.depth),I)if(_.layerUpdates.size>0){let H=yf(ot.width,ot.height,_.format,_.type);for(let $ of _.layerUpdates){let dt=ot.data.subarray($*H/ot.data.BYTES_PER_ELEMENT,($+1)*H/ot.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,$,ot.width,ot.height,1,_t,Nt,dt)}_.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,_t,Nt,ot.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Bt,ot.width,ot.height,ot.depth,0,_t,Nt,ot.data);else if(_.isData3DTexture)Xt?(ve&&n.texStorage3D(e.TEXTURE_3D,B,Bt,ot.width,ot.height,ot.depth),I&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,_t,Nt,ot.data)):n.texImage3D(e.TEXTURE_3D,0,Bt,ot.width,ot.height,ot.depth,0,_t,Nt,ot.data);else if(_.isFramebufferTexture){if(ve)if(Xt)n.texStorage2D(e.TEXTURE_2D,B,Bt,ot.width,ot.height);else{let H=ot.width,$=ot.height;for(let dt=0;dt<B;dt++)n.texImage2D(e.TEXTURE_2D,dt,Bt,H,$,0,_t,Nt,null),H>>=1,$>>=1}}else if(ie.length>0){if(Xt&&ve){let H=St(ie[0]);n.texStorage2D(e.TEXTURE_2D,B,Bt,H.width,H.height)}for(let H=0,$=ie.length;H<$;H++)xt=ie[H],Xt?I&&n.texSubImage2D(e.TEXTURE_2D,H,0,0,_t,Nt,xt):n.texImage2D(e.TEXTURE_2D,H,Bt,_t,Nt,xt);_.generateMipmaps=!1}else if(Xt){if(ve){let H=St(ot);n.texStorage2D(e.TEXTURE_2D,B,Bt,H.width,H.height)}I&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,_t,Nt,ot)}else n.texImage2D(e.TEXTURE_2D,0,Bt,_t,Nt,ot);m(_)&&f(Q),Et.__version=q.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function ct(M,_,O){if(_.image.length!==6)return;let Q=ne(M,_),tt=_.source;n.bindTexture(e.TEXTURE_CUBE_MAP,M.__webglTexture,e.TEXTURE0+O);let q=i.get(tt);if(tt.version!==q.__version||Q===!0){n.activeTexture(e.TEXTURE0+O);let Et=ce.getPrimaries(ce.workingColorSpace),rt=_.colorSpace===os?null:ce.getPrimaries(_.colorSpace),lt=_.colorSpace===os||Et===rt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let $t=_.isCompressedTexture||_.image[0].isCompressedTexture,ot=_.image[0]&&_.image[0].isDataTexture,_t=[];for(let $=0;$<6;$++)!$t&&!ot?_t[$]=x(_.image[$],!0,s.maxCubemapSize):_t[$]=ot?_.image[$].image:_.image[$],_t[$]=he(_,_t[$]);let Nt=_t[0],Bt=r.convert(_.format,_.colorSpace),xt=r.convert(_.type),ie=E(_.internalFormat,Bt,xt,_.colorSpace),Xt=_.isVideoTexture!==!0,ve=q.__version===void 0||Q===!0,I=tt.dataReady,B=V(_,Nt);Wt(e.TEXTURE_CUBE_MAP,_);let H;if($t){Xt&&ve&&n.texStorage2D(e.TEXTURE_CUBE_MAP,B,ie,Nt.width,Nt.height);for(let $=0;$<6;$++){H=_t[$].mipmaps;for(let dt=0;dt<H.length;dt++){let it=H[dt];_.format!==ui?Bt!==null?Xt?I&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt,0,0,it.width,it.height,Bt,it.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt,ie,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?I&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt,0,0,it.width,it.height,Bt,xt,it.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt,ie,it.width,it.height,0,Bt,xt,it.data)}}}else{if(H=_.mipmaps,Xt&&ve){H.length>0&&B++;let $=St(_t[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,B,ie,$.width,$.height)}for(let $=0;$<6;$++)if(ot){Xt?I&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,_t[$].width,_t[$].height,Bt,xt,_t[$].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ie,_t[$].width,_t[$].height,0,Bt,xt,_t[$].data);for(let dt=0;dt<H.length;dt++){let Vt=H[dt].image[$].image;Xt?I&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt+1,0,0,Vt.width,Vt.height,Bt,xt,Vt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt+1,ie,Vt.width,Vt.height,0,Bt,xt,Vt.data)}}else{Xt?I&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Bt,xt,_t[$]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ie,Bt,xt,_t[$]);for(let dt=0;dt<H.length;dt++){let it=H[dt];Xt?I&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt+1,0,0,Bt,xt,it.image[$]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt+1,ie,Bt,xt,it.image[$])}}}m(_)&&f(e.TEXTURE_CUBE_MAP),q.__version=tt.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function bt(M,_,O,Q,tt,q){let Et=r.convert(O.format,O.colorSpace),rt=r.convert(O.type),lt=E(O.internalFormat,Et,rt,O.colorSpace),$t=i.get(_),ot=i.get(O);if(ot.__renderTarget=_,!$t.__hasExternalTextures){let _t=Math.max(1,_.width>>q),Nt=Math.max(1,_.height>>q);tt===e.TEXTURE_3D||tt===e.TEXTURE_2D_ARRAY?n.texImage3D(tt,q,lt,_t,Nt,_.depth,0,Et,rt,null):n.texImage2D(tt,q,lt,_t,Nt,0,Et,rt,null)}n.bindFramebuffer(e.FRAMEBUFFER,M),Gt(_)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,tt,ot.__webglTexture,0,Kt(_)):(tt===e.TEXTURE_2D||tt>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Q,tt,ot.__webglTexture,q),n.bindFramebuffer(e.FRAMEBUFFER,null)}function st(M,_,O){if(e.bindRenderbuffer(e.RENDERBUFFER,M),_.depthBuffer){let Q=_.depthTexture,tt=Q&&Q.isDepthTexture?Q.type:null,q=S(_.stencilBuffer,tt),Et=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,rt=Kt(_);Gt(_)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,rt,q,_.width,_.height):O?e.renderbufferStorageMultisample(e.RENDERBUFFER,rt,q,_.width,_.height):e.renderbufferStorage(e.RENDERBUFFER,q,_.width,_.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Et,e.RENDERBUFFER,M)}else{let Q=_.textures;for(let tt=0;tt<Q.length;tt++){let q=Q[tt],Et=r.convert(q.format,q.colorSpace),rt=r.convert(q.type),lt=E(q.internalFormat,Et,rt,q.colorSpace),$t=Kt(_);O&&Gt(_)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,$t,lt,_.width,_.height):Gt(_)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,$t,lt,_.width,_.height):e.renderbufferStorage(e.RENDERBUFFER,lt,_.width,_.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ot(M,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,M),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(_.depthTexture);Q.__renderTarget=_,(!Q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),et(_.depthTexture,0);let tt=Q.__webglTexture,q=Kt(_);if(_.depthTexture.format===Mr)Gt(_)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,tt,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,tt,0);else if(_.depthTexture.format===Rr)Gt(_)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,tt,0,q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function kt(M){let _=i.get(M),O=M.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==M.depthTexture){let Q=M.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Q){let tt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Q.removeEventListener("dispose",tt)};Q.addEventListener("dispose",tt),_.__depthDisposeCallback=tt}_.__boundDepthTexture=Q}if(M.depthTexture&&!_.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ot(_.__webglFramebuffer,M)}else if(O){_.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer[Q]),_.__webglDepthbuffer[Q]===void 0)_.__webglDepthbuffer[Q]=e.createRenderbuffer(),st(_.__webglDepthbuffer[Q],M,!1);else{let tt=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer[Q];e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,tt,e.RENDERBUFFER,q)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=e.createRenderbuffer(),st(_.__webglDepthbuffer,M,!1);else{let Q=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,tt=_.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,tt),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,tt)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ut(M,_,O){let Q=i.get(M);_!==void 0&&bt(Q.__webglFramebuffer,M,M.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),O!==void 0&&kt(M)}function qt(M){let _=M.texture,O=i.get(M),Q=i.get(_);M.addEventListener("dispose",R);let tt=M.textures,q=M.isWebGLCubeRenderTarget===!0,Et=tt.length>1;if(Et||(Q.__webglTexture===void 0&&(Q.__webglTexture=e.createTexture()),Q.__version=_.version,o.memory.textures++),q){O.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[rt]=[];for(let lt=0;lt<_.mipmaps.length;lt++)O.__webglFramebuffer[rt][lt]=e.createFramebuffer()}else O.__webglFramebuffer[rt]=e.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let rt=0;rt<_.mipmaps.length;rt++)O.__webglFramebuffer[rt]=e.createFramebuffer()}else O.__webglFramebuffer=e.createFramebuffer();if(Et)for(let rt=0,lt=tt.length;rt<lt;rt++){let $t=i.get(tt[rt]);$t.__webglTexture===void 0&&($t.__webglTexture=e.createTexture(),o.memory.textures++)}if(M.samples>0&&Gt(M)===!1){O.__webglMultisampledFramebuffer=e.createFramebuffer(),O.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let rt=0;rt<tt.length;rt++){let lt=tt[rt];O.__webglColorRenderbuffer[rt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,O.__webglColorRenderbuffer[rt]);let $t=r.convert(lt.format,lt.colorSpace),ot=r.convert(lt.type),_t=E(lt.internalFormat,$t,ot,lt.colorSpace,M.isXRRenderTarget===!0),Nt=Kt(M);e.renderbufferStorageMultisample(e.RENDERBUFFER,Nt,_t,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.RENDERBUFFER,O.__webglColorRenderbuffer[rt])}e.bindRenderbuffer(e.RENDERBUFFER,null),M.depthBuffer&&(O.__webglDepthRenderbuffer=e.createRenderbuffer(),st(O.__webglDepthRenderbuffer,M,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(q){n.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture),Wt(e.TEXTURE_CUBE_MAP,_);for(let rt=0;rt<6;rt++)if(_.mipmaps&&_.mipmaps.length>0)for(let lt=0;lt<_.mipmaps.length;lt++)bt(O.__webglFramebuffer[rt][lt],M,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,lt);else bt(O.__webglFramebuffer[rt],M,_,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(_)&&f(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Et){for(let rt=0,lt=tt.length;rt<lt;rt++){let $t=tt[rt],ot=i.get($t);n.bindTexture(e.TEXTURE_2D,ot.__webglTexture),Wt(e.TEXTURE_2D,$t),bt(O.__webglFramebuffer,M,$t,e.COLOR_ATTACHMENT0+rt,e.TEXTURE_2D,0),m($t)&&f(e.TEXTURE_2D)}n.unbindTexture()}else{let rt=e.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(rt=M.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(rt,Q.__webglTexture),Wt(rt,_),_.mipmaps&&_.mipmaps.length>0)for(let lt=0;lt<_.mipmaps.length;lt++)bt(O.__webglFramebuffer[lt],M,_,e.COLOR_ATTACHMENT0,rt,lt);else bt(O.__webglFramebuffer,M,_,e.COLOR_ATTACHMENT0,rt,0);m(_)&&f(rt),n.unbindTexture()}M.depthBuffer&&kt(M)}function jt(M){let _=M.textures;for(let O=0,Q=_.length;O<Q;O++){let tt=_[O];if(m(tt)){let q=w(M),Et=i.get(tt).__webglTexture;n.bindTexture(q,Et),f(q),n.unbindTexture()}}}let Fe=[],L=[];function ze(M){if(M.samples>0){if(Gt(M)===!1){let _=M.textures,O=M.width,Q=M.height,tt=e.COLOR_BUFFER_BIT,q=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Et=i.get(M),rt=_.length>1;if(rt)for(let lt=0;lt<_.length;lt++)n.bindFramebuffer(e.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+lt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Et.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+lt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let lt=0;lt<_.length;lt++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(tt|=e.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(tt|=e.STENCIL_BUFFER_BIT)),rt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Et.__webglColorRenderbuffer[lt]);let $t=i.get(_[lt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,$t,0)}e.blitFramebuffer(0,0,O,Q,0,0,O,Q,tt,e.NEAREST),c===!0&&(Fe.length=0,L.length=0,Fe.push(e.COLOR_ATTACHMENT0+lt),M.depthBuffer&&M.resolveDepthBuffer===!1&&(Fe.push(q),L.push(q),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,L)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),rt)for(let lt=0;lt<_.length;lt++){n.bindFramebuffer(e.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+lt,e.RENDERBUFFER,Et.__webglColorRenderbuffer[lt]);let $t=i.get(_[lt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Et.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+lt,e.TEXTURE_2D,$t,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&c){let _=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[_])}}}function Kt(M){return Math.min(s.maxSamples,M.samples)}function Gt(M){let _=i.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function yt(M){let _=o.render.frame;h.get(M)!==_&&(h.set(M,_),M.update())}function he(M,_){let O=M.colorSpace,Q=M.format,tt=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||O!==ds&&O!==os&&(ce.getTransfer(O)===Se?(Q!==ui||tt!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),_}function St(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=j,this.setTexture2D=et,this.setTexture2DArray=K,this.setTexture3D=ht,this.setTextureCube=X,this.rebindTextures=Ut,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Gt}function Jy(e,t){function n(i,s=os){let r,o=ce.getTransfer(s);if(i===di)return e.UNSIGNED_BYTE;if(i===Ph)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Lh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Rf)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Tf)return e.BYTE;if(i===Af)return e.SHORT;if(i===po)return e.UNSIGNED_SHORT;if(i===Ih)return e.INT;if(i===ks)return e.UNSIGNED_INT;if(i===Zn)return e.FLOAT;if(i===qs)return e.HALF_FLOAT;if(i===Cf)return e.ALPHA;if(i===If)return e.RGB;if(i===ui)return e.RGBA;if(i===Pf)return e.LUMINANCE;if(i===Lf)return e.LUMINANCE_ALPHA;if(i===Mr)return e.DEPTH_COMPONENT;if(i===Rr)return e.DEPTH_STENCIL;if(i===xo)return e.RED;if(i===Dh)return e.RED_INTEGER;if(i===Ga)return e.RG;if(i===Uh)return e.RG_INTEGER;if(i===Nh)return e.RGBA_INTEGER;if(i===xa||i===ya||i===Ma||i===Sa)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cl||i===Il||i===Pl||i===Ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dl||i===Ul||i===Nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Dl||i===Ul)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Nl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Fl||i===Ol||i===Bl||i===kl||i===zl||i===Vl||i===Hl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===$l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ol)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ql)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$l)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ba||i===Jl||i===Kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ba)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Df||i===jl||i===Ql||i===th)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ba)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ql)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ar?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var mh=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},xr=class extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ky={type:"move"},fo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=n.getJointPose(x,i),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ky)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new xr;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},jy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qy=`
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

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,i){if(this.texture===null){let s=new Tn,r=t.properties.get(s);r.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new An({vertexShader:jy,fragmentShader:Qy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new En(new Hs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_h=class extends hs{constructor(t,n){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,x=new gh,m=n.getContextAttributes(),f=null,w=null,E=[],S=[],V=new te,P=null,R=new xn;R.viewport=new Ve;let F=new xn;F.viewport=new Ve;let b=[R,F],y=new mh,C=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ct=E[Z];return ct===void 0&&(ct=new fo,E[Z]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(Z){let ct=E[Z];return ct===void 0&&(ct=new fo,E[Z]=ct),ct.getGripSpace()},this.getHand=function(Z){let ct=E[Z];return ct===void 0&&(ct=new fo,E[Z]=ct),ct.getHandSpace()};function W(Z){let ct=S.indexOf(Z.inputSource);if(ct===-1)return;let bt=E[ct];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,l||o),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function J(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",et);for(let Z=0;Z<E.length;Z++){let ct=S[Z];ct!==null&&(S[Z]=null,E[Z].disconnect(ct))}C=null,j=null,x.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,w=null,ne.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(V.width,V.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",J),s.addEventListener("inputsourceschange",et),m.xrCompatible!==!0&&await n.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(V),s.renderState.layers===void 0){let ct={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,ct),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new hn(p.framebufferWidth,p.framebufferHeight,{format:ui,type:di,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ct=null,bt=null,st=null;m.depth&&(st=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ct=m.stencil?Rr:Mr,bt=m.stencil?Ar:ks);let Ot={colorFormat:n.RGBA8,depthFormat:st,scaleFactor:r};u=new XRWebGLBinding(s,n),d=u.createProjectionLayer(Ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new hn(d.textureWidth,d.textureHeight,{format:ui,type:di,depthTexture:new Ba(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function et(Z){for(let ct=0;ct<Z.removed.length;ct++){let bt=Z.removed[ct],st=S.indexOf(bt);st>=0&&(S[st]=null,E[st].disconnect(bt))}for(let ct=0;ct<Z.added.length;ct++){let bt=Z.added[ct],st=S.indexOf(bt);if(st===-1){for(let kt=0;kt<E.length;kt++)if(kt>=S.length){S.push(bt),st=kt;break}else if(S[kt]===null){S[kt]=bt,st=kt;break}if(st===-1)break}let Ot=E[st];Ot&&Ot.connect(bt)}}let K=new G,ht=new G;function X(Z,ct,bt){K.setFromMatrixPosition(ct.matrixWorld),ht.setFromMatrixPosition(bt.matrixWorld);let st=K.distanceTo(ht),Ot=ct.projectionMatrix.elements,kt=bt.projectionMatrix.elements,Ut=Ot[14]/(Ot[10]-1),qt=Ot[14]/(Ot[10]+1),jt=(Ot[9]+1)/Ot[5],Fe=(Ot[9]-1)/Ot[5],L=(Ot[8]-1)/Ot[0],ze=(kt[8]+1)/kt[0],Kt=Ut*L,Gt=Ut*ze,yt=st/(-L+ze),he=yt*-L;if(ct.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(he),Z.translateZ(yt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ot[10]===-1)Z.projectionMatrix.copy(ct.projectionMatrix),Z.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let St=Ut+yt,M=qt+yt,_=Kt-he,O=Gt+(st-he),Q=jt*qt/M*St,tt=Fe*qt/M*St;Z.projectionMatrix.makePerspective(_,O,Q,tt,St,M),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function mt(Z,ct){ct===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ct.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ct=Z.near,bt=Z.far;x.texture!==null&&(x.depthNear>0&&(ct=x.depthNear),x.depthFar>0&&(bt=x.depthFar)),y.near=F.near=R.near=ct,y.far=F.far=R.far=bt,(C!==y.near||j!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,j=y.far),R.layers.mask=Z.layers.mask|2,F.layers.mask=Z.layers.mask|4,y.layers.mask=R.layers.mask|F.layers.mask;let st=Z.parent,Ot=y.cameras;mt(y,st);for(let kt=0;kt<Ot.length;kt++)mt(Ot[kt],st);Ot.length===2?X(y,R,F):y.projectionMatrix.copy(R.projectionMatrix),gt(Z,y,st)};function gt(Z,ct,bt){bt===null?Z.matrix.copy(ct.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ct.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ct.projectionMatrix),Z.projectionMatrixInverse.copy(ct.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=mo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let Dt=null;function Wt(Z,ct){if(h=ct.getViewerPose(l||o),g=ct,h!==null){let bt=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let st=!1;bt.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let kt=0;kt<bt.length;kt++){let Ut=bt[kt],qt=null;if(p!==null)qt=p.getViewport(Ut);else{let Fe=u.getViewSubImage(d,Ut);qt=Fe.viewport,kt===0&&(t.setRenderTargetTextures(w,Fe.colorTexture,d.ignoreDepthValues?void 0:Fe.depthStencilTexture),t.setRenderTarget(w))}let jt=b[kt];jt===void 0&&(jt=new xn,jt.layers.enable(kt),jt.viewport=new Ve,b[kt]=jt),jt.matrix.fromArray(Ut.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(Ut.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(qt.x,qt.y,qt.width,qt.height),kt===0&&(y.matrix.copy(jt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(jt)}let Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){let kt=u.getDepthInformation(bt[0]);kt&&kt.isValid&&kt.texture&&x.init(t,kt,s.renderState)}}for(let bt=0;bt<E.length;bt++){let st=S[bt],Ot=E[bt];st!==null&&Ot!==void 0&&Ot.update(st,ct,l||o)}Dt&&Dt(Z,ct),ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ct}),g=null}let ne=new Bf;ne.setAnimationLoop(Wt),this.setAnimationLoop=function(Z){Dt=Z},this.dispose=function(){}}},Ls=new Yi,t2=new qe;function e2(e,t){function n(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Of(e)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,E,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,S)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,w,E):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,n(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,n(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===wn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,n(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===wn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,n(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,n(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=t.get(f),E=w.envMap,S=w.envMapRotation;E&&(m.envMap.value=E,Ls.copy(S),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),m.envMapRotation.value.setFromMatrix4(t2.makeRotationFromEuler(Ls)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,n(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,w,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=E*.5,f.map&&(m.map.value=f.map,n(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,n(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===wn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let w=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function n2(e,t,n,i){let s={},r={},o=[],a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,E){let S=E.program;i.uniformBlockBinding(w,S)}function l(w,E){let S=s[w.id];S===void 0&&(g(w),S=h(w),s[w.id]=S,w.addEventListener("dispose",m));let V=E.program;i.updateUBOMapping(w,V);let P=t.render.frame;r[w.id]!==P&&(d(w),r[w.id]=P)}function h(w){let E=u();w.__bindingPointIndex=E;let S=e.createBuffer(),V=w.__size,P=w.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,V,P),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,E,S),S}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let E=s[w.id],S=w.uniforms,V=w.__cache;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let P=0,R=S.length;P<R;P++){let F=Array.isArray(S[P])?S[P]:[S[P]];for(let b=0,y=F.length;b<y;b++){let C=F[b];if(p(C,P,b,V)===!0){let j=C.__offset,W=Array.isArray(C.value)?C.value:[C.value],J=0;for(let et=0;et<W.length;et++){let K=W[et],ht=x(K);typeof K=="number"||typeof K=="boolean"?(C.__data[0]=K,e.bufferSubData(e.UNIFORM_BUFFER,j+J,C.__data)):K.isMatrix3?(C.__data[0]=K.elements[0],C.__data[1]=K.elements[1],C.__data[2]=K.elements[2],C.__data[3]=0,C.__data[4]=K.elements[3],C.__data[5]=K.elements[4],C.__data[6]=K.elements[5],C.__data[7]=0,C.__data[8]=K.elements[6],C.__data[9]=K.elements[7],C.__data[10]=K.elements[8],C.__data[11]=0):(K.toArray(C.__data,J),J+=ht.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,j,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(w,E,S,V){let P=w.value,R=E+"_"+S;if(V[R]===void 0)return typeof P=="number"||typeof P=="boolean"?V[R]=P:V[R]=P.clone(),!0;{let F=V[R];if(typeof P=="number"||typeof P=="boolean"){if(F!==P)return V[R]=P,!0}else if(F.equals(P)===!1)return F.copy(P),!0}return!1}function g(w){let E=w.uniforms,S=0,V=16;for(let R=0,F=E.length;R<F;R++){let b=Array.isArray(E[R])?E[R]:[E[R]];for(let y=0,C=b.length;y<C;y++){let j=b[y],W=Array.isArray(j.value)?j.value:[j.value];for(let J=0,et=W.length;J<et;J++){let K=W[J],ht=x(K),X=S%V,mt=X%ht.boundary,gt=X+mt;S+=mt,gt!==0&&V-gt<ht.storage&&(S+=V-gt),j.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=S,S+=ht.storage}}}let P=S%V;return P>0&&(S+=V-P),w.__size=S,w.__cache={},this}function x(w){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=48,E.storage=48):w.isMatrix4?(E.boundary=64,E.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),E}function m(w){let E=w.target;E.removeEventListener("dispose",m);let S=o.indexOf(E.__bindingPointIndex);o.splice(S,1),e.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(let w in s)e.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var ka=class{constructor(t={}){let{canvas:n=o1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,w=[],E=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yn,this.toneMapping=cs,this.toneMappingExposure=1;let S=this,V=!1,P=0,R=0,F=null,b=-1,y=null,C=new Ve,j=new Ve,W=null,J=new me(0),et=0,K=n.width,ht=n.height,X=1,mt=null,gt=null,Dt=new Ve(0,0,K,ht),Wt=new Ve(0,0,K,ht),ne=!1,Z=new Fa,ct=!1,bt=!1,st=new qe,Ot=new qe,kt=new G,Ut=new Ve,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function Fe(){return F===null?X:1}let L=i;function ze(v,T){return n.getContext(v,T)}try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r170"),n.addEventListener("webglcontextlost",$,!1),n.addEventListener("webglcontextrestored",dt,!1),n.addEventListener("webglcontextcreationerror",it,!1),L===null){let T="webgl2";if(L=ze(T,v),L===null)throw ze(T)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Kt,Gt,yt,he,St,M,_,O,Q,tt,q,Et,rt,lt,$t,ot,_t,Nt,Bt,xt,ie,Xt,ve,I;function B(){Kt=new vx(L),Kt.init(),Xt=new Jy(L,Kt),Gt=new dx(L,Kt,t,Xt),yt=new Yy(L,Kt),Gt.reverseDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),he=new Mx(L),St=new Uy,M=new $y(L,Kt,yt,St,Gt,Xt,he),_=new px(S),O=new _x(S),Q=new R1(L),ve=new hx(L,Q),tt=new xx(L,Q,he,ve),q=new bx(L,tt,Q,he),Bt=new Sx(L,Gt,M),ot=new fx(St),Et=new Dy(S,_,O,Kt,Gt,ve,ot),rt=new e2(S,St),lt=new Fy,$t=new Hy(Kt),Nt=new lx(S,_,O,yt,q,p,c),_t=new Xy(S,q,Gt),I=new n2(L,he,Gt,yt),xt=new ux(L,Kt,he),ie=new yx(L,Kt,he),he.programs=Et.programs,S.capabilities=Gt,S.extensions=Kt,S.properties=St,S.renderLists=lt,S.shadowMap=_t,S.state=yt,S.info=he}B();let H=new _h(S,L);this.xr=H,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=Kt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Kt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(v){v!==void 0&&(X=v,this.setSize(K,ht,!1))},this.getSize=function(v){return v.set(K,ht)},this.setSize=function(v,T,z=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=v,ht=T,n.width=Math.floor(v*X),n.height=Math.floor(T*X),z===!0&&(n.style.width=v+"px",n.style.height=T+"px"),this.setViewport(0,0,v,T)},this.getDrawingBufferSize=function(v){return v.set(K*X,ht*X).floor()},this.setDrawingBufferSize=function(v,T,z){K=v,ht=T,X=z,n.width=Math.floor(v*z),n.height=Math.floor(T*z),this.setViewport(0,0,v,T)},this.getCurrentViewport=function(v){return v.copy(C)},this.getViewport=function(v){return v.copy(Dt)},this.setViewport=function(v,T,z,k){v.isVector4?Dt.set(v.x,v.y,v.z,v.w):Dt.set(v,T,z,k),yt.viewport(C.copy(Dt).multiplyScalar(X).round())},this.getScissor=function(v){return v.copy(Wt)},this.setScissor=function(v,T,z,k){v.isVector4?Wt.set(v.x,v.y,v.z,v.w):Wt.set(v,T,z,k),yt.scissor(j.copy(Wt).multiplyScalar(X).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(v){yt.setScissorTest(ne=v)},this.setOpaqueSort=function(v){mt=v},this.setTransparentSort=function(v){gt=v},this.getClearColor=function(v){return v.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(v=!0,T=!0,z=!0){let k=0;if(v){let D=!1;if(F!==null){let at=F.texture.format;D=at===Nh||at===Uh||at===Dh}if(D){let at=F.texture.type,ft=at===di||at===ks||at===po||at===Ar||at===Ph||at===Lh,Tt=Nt.getClearColor(),Ct=Nt.getClearAlpha(),zt=Tt.r,Ht=Tt.g,Rt=Tt.b;ft?(g[0]=zt,g[1]=Ht,g[2]=Rt,g[3]=Ct,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=zt,x[1]=Ht,x[2]=Rt,x[3]=Ct,L.clearBufferiv(L.COLOR,0,x))}else k|=L.COLOR_BUFFER_BIT}T&&(k|=L.DEPTH_BUFFER_BIT),z&&(k|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",$,!1),n.removeEventListener("webglcontextrestored",dt,!1),n.removeEventListener("webglcontextcreationerror",it,!1),lt.dispose(),$t.dispose(),St.dispose(),_.dispose(),O.dispose(),q.dispose(),ve.dispose(),I.dispose(),Et.dispose(),H.dispose(),H.removeEventListener("sessionstart",Xo),H.removeEventListener("sessionend",qo),Di.stop()};function $(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;let v=he.autoReset,T=_t.enabled,z=_t.autoUpdate,k=_t.needsUpdate,D=_t.type;B(),he.autoReset=v,_t.enabled=T,_t.autoUpdate=z,_t.needsUpdate=k,_t.type=D}function it(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Vt(v){let T=v.target;T.removeEventListener("dispose",Vt),Ie(T)}function Ie(v){$e(v),St.remove(v)}function $e(v){let T=St.get(v).programs;T!==void 0&&(T.forEach(function(z){Et.releaseProgram(z)}),v.isShaderMaterial&&Et.releaseShaderCache(v))}this.renderBufferDirect=function(v,T,z,k,D,at){T===null&&(T=qt);let ft=D.isMesh&&D.matrixWorld.determinant()<0,Tt=kc(v,T,z,k,D);yt.setMaterial(k,ft);let Ct=z.index,zt=1;if(k.wireframe===!0){if(Ct=tt.getWireframeAttribute(z),Ct===void 0)return;zt=2}let Ht=z.drawRange,Rt=z.attributes.position,ae=Ht.start*zt,ge=(Ht.start+Ht.count)*zt;at!==null&&(ae=Math.max(ae,at.start*zt),ge=Math.min(ge,(at.start+at.count)*zt)),Ct!==null?(ae=Math.max(ae,0),ge=Math.min(ge,Ct.count)):Rt!=null&&(ae=Math.max(ae,0),ge=Math.min(ge,Rt.count));let Lt=ge-ae;if(Lt<0||Lt===1/0)return;ve.setup(D,k,Tt,z,Ct);let on,ue=xt;if(Ct!==null&&(on=Q.get(Ct),ue=ie,ue.setIndex(on)),D.isMesh)k.wireframe===!0?(yt.setLineWidth(k.wireframeLinewidth*Fe()),ue.setMode(L.LINES)):ue.setMode(L.TRIANGLES);else if(D.isLine){let wt=k.linewidth;wt===void 0&&(wt=1),yt.setLineWidth(wt*Fe()),D.isLineSegments?ue.setMode(L.LINES):D.isLineLoop?ue.setMode(L.LINE_LOOP):ue.setMode(L.LINE_STRIP)}else D.isPoints?ue.setMode(L.POINTS):D.isSprite&&ue.setMode(L.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)ue.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))ue.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let wt=D._multiDrawStarts,Gn=D._multiDrawCounts,se=D._multiDrawCount,Dn=Ct?Q.get(Ct).bytesPerElement:1,Qi=St.get(k).currentProgram.getUniforms();for(let pn=0;pn<se;pn++)Qi.setValue(L,"_gl_DrawID",pn),ue.render(wt[pn]/Dn,Gn[pn])}else if(D.isInstancedMesh)ue.renderInstances(ae,Lt,D.count);else if(z.isInstancedBufferGeometry){let wt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Gn=Math.min(z.instanceCount,wt);ue.renderInstances(ae,Lt,Gn)}else ue.render(ae,Lt)};function fe(v,T,z){v.transparent===!0&&v.side===Gi&&v.forceSinglePass===!1?(v.side=wn,v.needsUpdate=!0,tr(v,T,z),v.side=ls,v.needsUpdate=!0,tr(v,T,z),v.side=Gi):tr(v,T,z)}this.compile=function(v,T,z=null){z===null&&(z=v),f=$t.get(z),f.init(T),E.push(f),z.traverseVisible(function(D){D.isLight&&D.layers.test(T.layers)&&(f.pushLight(D),D.castShadow&&f.pushShadow(D))}),v!==z&&v.traverseVisible(function(D){D.isLight&&D.layers.test(T.layers)&&(f.pushLight(D),D.castShadow&&f.pushShadow(D))}),f.setupLights();let k=new Set;return v.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let at=D.material;if(at)if(Array.isArray(at))for(let ft=0;ft<at.length;ft++){let Tt=at[ft];fe(Tt,z,D),k.add(Tt)}else fe(at,z,D),k.add(at)}),E.pop(),f=null,k},this.compileAsync=function(v,T,z=null){let k=this.compile(v,T,z);return new Promise(D=>{function at(){if(k.forEach(function(ft){St.get(ft).currentProgram.isReady()&&k.delete(ft)}),k.size===0){D(v);return}setTimeout(at,10)}Kt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let rn=null;function vi(v){rn&&rn(v)}function Xo(){Di.stop()}function qo(){Di.start()}let Di=new Bf;Di.setAnimationLoop(vi),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(v){rn=v,H.setAnimationLoop(v),v===null?Di.stop():Di.start()},H.addEventListener("sessionstart",Xo),H.addEventListener("sessionend",qo),this.render=function(v,T){if(T!==void 0&&T.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),T.parent===null&&T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(T),T=H.getCamera()),v.isScene===!0&&v.onBeforeRender(S,v,T,F),f=$t.get(v,E.length),f.init(T),E.push(f),Ot.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),Z.setFromProjectionMatrix(Ot),bt=this.localClippingEnabled,ct=ot.init(this.clippingPlanes,bt),m=lt.get(v,w.length),m.init(),w.push(m),H.enabled===!0&&H.isPresenting===!0){let at=S.xr.getDepthSensingMesh();at!==null&&to(at,T,-1/0,S.sortObjects)}to(v,T,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(mt,gt),jt=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,jt&&Nt.addToRenderList(m,v),this.info.render.frame++,ct===!0&&ot.beginShadows();let z=f.state.shadowsArray;_t.render(z,v,T),ct===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,D=m.transmissive;if(f.setupLights(),T.isArrayCamera){let at=T.cameras;if(D.length>0)for(let ft=0,Tt=at.length;ft<Tt;ft++){let Ct=at[ft];no(k,D,v,Ct)}jt&&Nt.render(v);for(let ft=0,Tt=at.length;ft<Tt;ft++){let Ct=at[ft];eo(m,v,Ct,Ct.viewport)}}else D.length>0&&no(k,D,v,T),jt&&Nt.render(v),eo(m,v,T);F!==null&&(M.updateMultisampleRenderTarget(F),M.updateRenderTargetMipmap(F)),v.isScene===!0&&v.onAfterRender(S,v,T),ve.resetDefaultState(),b=-1,y=null,E.pop(),E.length>0?(f=E[E.length-1],ct===!0&&ot.setGlobalState(S.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function to(v,T,z,k){if(v.visible===!1)return;if(v.layers.test(T.layers)){if(v.isGroup)z=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(T);else if(v.isLight)f.pushLight(v),v.castShadow&&f.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Z.intersectsSprite(v)){k&&Ut.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Ot);let ft=q.update(v),Tt=v.material;Tt.visible&&m.push(v,ft,Tt,z,Ut.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Z.intersectsObject(v))){let ft=q.update(v),Tt=v.material;if(k&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ut.copy(v.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ut.copy(ft.boundingSphere.center)),Ut.applyMatrix4(v.matrixWorld).applyMatrix4(Ot)),Array.isArray(Tt)){let Ct=ft.groups;for(let zt=0,Ht=Ct.length;zt<Ht;zt++){let Rt=Ct[zt],ae=Tt[Rt.materialIndex];ae&&ae.visible&&m.push(v,ft,ae,z,Ut.z,Rt)}}else Tt.visible&&m.push(v,ft,Tt,z,Ut.z,null)}}let at=v.children;for(let ft=0,Tt=at.length;ft<Tt;ft++)to(at[ft],T,z,k)}function eo(v,T,z,k){let D=v.opaque,at=v.transmissive,ft=v.transparent;f.setupLightsView(z),ct===!0&&ot.setGlobalState(S.clippingPlanes,z),k&&yt.viewport(C.copy(k)),D.length>0&&xi(D,T,z),at.length>0&&xi(at,T,z),ft.length>0&&xi(ft,T,z),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function no(v,T,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[k.id]===void 0&&(f.state.transmissionRenderTarget[k.id]=new hn(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?qs:di,minFilter:Bs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let at=f.state.transmissionRenderTarget[k.id],ft=k.viewport||C;at.setSize(ft.z,ft.w);let Tt=S.getRenderTarget();S.setRenderTarget(at),S.getClearColor(J),et=S.getClearAlpha(),et<1&&S.setClearColor(16777215,.5),S.clear(),jt&&Nt.render(z);let Ct=S.toneMapping;S.toneMapping=cs;let zt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),f.setupLightsView(k),ct===!0&&ot.setGlobalState(S.clippingPlanes,k),xi(v,z,k),M.updateMultisampleRenderTarget(at),M.updateRenderTargetMipmap(at),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Rt=0,ae=T.length;Rt<ae;Rt++){let ge=T[Rt],Lt=ge.object,on=ge.geometry,ue=ge.material,wt=ge.group;if(ue.side===Gi&&Lt.layers.test(k.layers)){let Gn=ue.side;ue.side=wn,ue.needsUpdate=!0,Yo(Lt,z,k,on,ue,wt),ue.side=Gn,ue.needsUpdate=!0,Ht=!0}}Ht===!0&&(M.updateMultisampleRenderTarget(at),M.updateRenderTargetMipmap(at))}S.setRenderTarget(Tt),S.setClearColor(J,et),zt!==void 0&&(k.viewport=zt),S.toneMapping=Ct}function xi(v,T,z){let k=T.isScene===!0?T.overrideMaterial:null;for(let D=0,at=v.length;D<at;D++){let ft=v[D],Tt=ft.object,Ct=ft.geometry,zt=k===null?ft.material:k,Ht=ft.group;Tt.layers.test(z.layers)&&Yo(Tt,T,z,Ct,zt,Ht)}}function Yo(v,T,z,k,D,at){v.onBeforeRender(S,T,z,k,D,at),v.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),D.onBeforeRender(S,T,z,k,v,at),D.transparent===!0&&D.side===Gi&&D.forceSinglePass===!1?(D.side=wn,D.needsUpdate=!0,S.renderBufferDirect(z,T,k,D,v,at),D.side=ls,D.needsUpdate=!0,S.renderBufferDirect(z,T,k,D,v,at),D.side=Gi):S.renderBufferDirect(z,T,k,D,v,at),v.onAfterRender(S,T,z,k,D,at)}function tr(v,T,z){T.isScene!==!0&&(T=qt);let k=St.get(v),D=f.state.lights,at=f.state.shadowsArray,ft=D.state.version,Tt=Et.getParameters(v,D.state,at,T,z),Ct=Et.getProgramCacheKey(Tt),zt=k.programs;k.environment=v.isMeshStandardMaterial?T.environment:null,k.fog=T.fog,k.envMap=(v.isMeshStandardMaterial?O:_).get(v.envMap||k.environment),k.envMapRotation=k.environment!==null&&v.envMap===null?T.environmentRotation:v.envMapRotation,zt===void 0&&(v.addEventListener("dispose",Vt),zt=new Map,k.programs=zt);let Ht=zt.get(Ct);if(Ht!==void 0){if(k.currentProgram===Ht&&k.lightsStateVersion===ft)return Zo(v,Tt),Ht}else Tt.uniforms=Et.getUniforms(v),v.onBeforeCompile(Tt,S),Ht=Et.acquireProgram(Tt,Ct),zt.set(Ct,Ht),k.uniforms=Tt.uniforms;let Rt=k.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Rt.clippingPlanes=ot.uniform),Zo(v,Tt),k.needsLights=zc(v),k.lightsStateVersion=ft,k.needsLights&&(Rt.ambientLightColor.value=D.state.ambient,Rt.lightProbe.value=D.state.probe,Rt.directionalLights.value=D.state.directional,Rt.directionalLightShadows.value=D.state.directionalShadow,Rt.spotLights.value=D.state.spot,Rt.spotLightShadows.value=D.state.spotShadow,Rt.rectAreaLights.value=D.state.rectArea,Rt.ltc_1.value=D.state.rectAreaLTC1,Rt.ltc_2.value=D.state.rectAreaLTC2,Rt.pointLights.value=D.state.point,Rt.pointLightShadows.value=D.state.pointShadow,Rt.hemisphereLights.value=D.state.hemi,Rt.directionalShadowMap.value=D.state.directionalShadowMap,Rt.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Rt.spotShadowMap.value=D.state.spotShadowMap,Rt.spotLightMatrix.value=D.state.spotLightMatrix,Rt.spotLightMap.value=D.state.spotLightMap,Rt.pointShadowMap.value=D.state.pointShadowMap,Rt.pointShadowMatrix.value=D.state.pointShadowMatrix),k.currentProgram=Ht,k.uniformsList=null,Ht}function er(v){if(v.uniformsList===null){let T=v.currentProgram.getUniforms();v.uniformsList=br.seqWithValue(T.seq,v.uniforms)}return v.uniformsList}function Zo(v,T){let z=St.get(v);z.outputColorSpace=T.outputColorSpace,z.batching=T.batching,z.batchingColor=T.batchingColor,z.instancing=T.instancing,z.instancingColor=T.instancingColor,z.instancingMorph=T.instancingMorph,z.skinning=T.skinning,z.morphTargets=T.morphTargets,z.morphNormals=T.morphNormals,z.morphColors=T.morphColors,z.morphTargetsCount=T.morphTargetsCount,z.numClippingPlanes=T.numClippingPlanes,z.numIntersection=T.numClipIntersection,z.vertexAlphas=T.vertexAlphas,z.vertexTangents=T.vertexTangents,z.toneMapping=T.toneMapping}function kc(v,T,z,k,D){T.isScene!==!0&&(T=qt),M.resetTextureUnits();let at=T.fog,ft=k.isMeshStandardMaterial?T.environment:null,Tt=F===null?S.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ds,Ct=(k.isMeshStandardMaterial?O:_).get(k.envMap||ft),zt=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ht=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Rt=!!z.morphAttributes.position,ae=!!z.morphAttributes.normal,ge=!!z.morphAttributes.color,Lt=cs;k.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Lt=S.toneMapping);let on=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ue=on!==void 0?on.length:0,wt=St.get(k),Gn=f.state.lights;if(ct===!0&&(bt===!0||v!==y)){let sn=v===y&&k.id===b;ot.setState(k,v,sn)}let se=!1;k.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==Gn.state.version||wt.outputColorSpace!==Tt||D.isBatchedMesh&&wt.batching===!1||!D.isBatchedMesh&&wt.batching===!0||D.isBatchedMesh&&wt.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&wt.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&wt.instancing===!1||!D.isInstancedMesh&&wt.instancing===!0||D.isSkinnedMesh&&wt.skinning===!1||!D.isSkinnedMesh&&wt.skinning===!0||D.isInstancedMesh&&wt.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&wt.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&wt.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&wt.instancingMorph===!1&&D.morphTexture!==null||wt.envMap!==Ct||k.fog===!0&&wt.fog!==at||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==ot.numPlanes||wt.numIntersection!==ot.numIntersection)||wt.vertexAlphas!==zt||wt.vertexTangents!==Ht||wt.morphTargets!==Rt||wt.morphNormals!==ae||wt.morphColors!==ge||wt.toneMapping!==Lt||wt.morphTargetsCount!==ue)&&(se=!0):(se=!0,wt.__version=k.version);let Dn=wt.currentProgram;se===!0&&(Dn=tr(k,T,D));let Qi=!1,pn=!1,Ts=!1,xe=Dn.getUniforms(),Wn=wt.uniforms;if(yt.useProgram(Dn.program)&&(Qi=!0,pn=!0,Ts=!0),k.id!==b&&(b=k.id,pn=!0),Qi||y!==v){yt.buffers.depth.getReversed()?(st.copy(v.projectionMatrix),c1(st),l1(st),xe.setValue(L,"projectionMatrix",st)):xe.setValue(L,"projectionMatrix",v.projectionMatrix),xe.setValue(L,"viewMatrix",v.matrixWorldInverse);let ri=xe.map.cameraPosition;ri!==void 0&&ri.setValue(L,kt.setFromMatrixPosition(v.matrixWorld)),Gt.logarithmicDepthBuffer&&xe.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&xe.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),y!==v&&(y=v,pn=!0,Ts=!0)}if(D.isSkinnedMesh){xe.setOptional(L,D,"bindMatrix"),xe.setOptional(L,D,"bindMatrixInverse");let sn=D.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),xe.setValue(L,"boneTexture",sn.boneTexture,M))}D.isBatchedMesh&&(xe.setOptional(L,D,"batchingTexture"),xe.setValue(L,"batchingTexture",D._matricesTexture,M),xe.setOptional(L,D,"batchingIdTexture"),xe.setValue(L,"batchingIdTexture",D._indirectTexture,M),xe.setOptional(L,D,"batchingColorTexture"),D._colorsTexture!==null&&xe.setValue(L,"batchingColorTexture",D._colorsTexture,M));let Ui=z.morphAttributes;if((Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0)&&Bt.update(D,z,Dn),(pn||wt.receiveShadow!==D.receiveShadow)&&(wt.receiveShadow=D.receiveShadow,xe.setValue(L,"receiveShadow",D.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Wn.envMap.value=Ct,Wn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&T.environment!==null&&(Wn.envMapIntensity.value=T.environmentIntensity),pn&&(xe.setValue(L,"toneMappingExposure",S.toneMappingExposure),wt.needsLights&&io(Wn,Ts),at&&k.fog===!0&&rt.refreshFogUniforms(Wn,at),rt.refreshMaterialUniforms(Wn,k,X,ht,f.state.transmissionRenderTarget[v.id]),br.upload(L,er(wt),Wn,M)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(br.upload(L,er(wt),Wn,M),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&xe.setValue(L,"center",D.center),xe.setValue(L,"modelViewMatrix",D.modelViewMatrix),xe.setValue(L,"normalMatrix",D.normalMatrix),xe.setValue(L,"modelMatrix",D.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let sn=k.uniformsGroups;for(let ri=0,oi=sn.length;ri<oi;ri++){let nr=sn[ri];I.update(nr,Dn),I.bind(nr,Dn)}}return Dn}function io(v,T){v.ambientLightColor.needsUpdate=T,v.lightProbe.needsUpdate=T,v.directionalLights.needsUpdate=T,v.directionalLightShadows.needsUpdate=T,v.pointLights.needsUpdate=T,v.pointLightShadows.needsUpdate=T,v.spotLights.needsUpdate=T,v.spotLightShadows.needsUpdate=T,v.rectAreaLights.needsUpdate=T,v.hemisphereLights.needsUpdate=T}function zc(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(v,T,z){St.get(v.texture).__webglTexture=T,St.get(v.depthTexture).__webglTexture=z;let k=St.get(v);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=z===void 0,k.__autoAllocateDepthBuffer||Kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,T){let z=St.get(v);z.__webglFramebuffer=T,z.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(v,T=0,z=0){F=v,P=T,R=z;let k=!0,D=null,at=!1,ft=!1;if(v){let Ct=St.get(v);if(Ct.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(L.FRAMEBUFFER,null),k=!1;else if(Ct.__webglFramebuffer===void 0)M.setupRenderTarget(v);else if(Ct.__hasExternalTextures)M.rebindTextures(v,St.get(v.texture).__webglTexture,St.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Rt=v.depthTexture;if(Ct.__boundDepthTexture!==Rt){if(Rt!==null&&St.has(Rt)&&(v.width!==Rt.image.width||v.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(v)}}let zt=v.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(ft=!0);let Ht=St.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ht[T])?D=Ht[T][z]:D=Ht[T],at=!0):v.samples>0&&M.useMultisampledRTT(v)===!1?D=St.get(v).__webglMultisampledFramebuffer:Array.isArray(Ht)?D=Ht[z]:D=Ht,C.copy(v.viewport),j.copy(v.scissor),W=v.scissorTest}else C.copy(Dt).multiplyScalar(X).floor(),j.copy(Wt).multiplyScalar(X).floor(),W=ne;if(yt.bindFramebuffer(L.FRAMEBUFFER,D)&&k&&yt.drawBuffers(v,D),yt.viewport(C),yt.scissor(j),yt.setScissorTest(W),at){let Ct=St.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+T,Ct.__webglTexture,z)}else if(ft){let Ct=St.get(v.texture),zt=T||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ct.__webglTexture,z||0,zt)}b=-1},this.readRenderTargetPixels=function(v,T,z,k,D,at,ft){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=St.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ft!==void 0&&(Tt=Tt[ft]),Tt){yt.bindFramebuffer(L.FRAMEBUFFER,Tt);try{let Ct=v.texture,zt=Ct.format,Ht=Ct.type;if(!Gt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}T>=0&&T<=v.width-k&&z>=0&&z<=v.height-D&&L.readPixels(T,z,k,D,Xt.convert(zt),Xt.convert(Ht),at)}finally{let Ct=F!==null?St.get(F).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(v,T,z,k,D,at,ft){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=St.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ft!==void 0&&(Tt=Tt[ft]),Tt){let Ct=v.texture,zt=Ct.format,Ht=Ct.type;if(!Gt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(T>=0&&T<=v.width-k&&z>=0&&z<=v.height-D){yt.bindFramebuffer(L.FRAMEBUFFER,Tt);let Rt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Rt),L.bufferData(L.PIXEL_PACK_BUFFER,at.byteLength,L.STREAM_READ),L.readPixels(T,z,k,D,Xt.convert(zt),Xt.convert(Ht),0);let ae=F!==null?St.get(F).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,ae);let ge=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await a1(L,ge,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Rt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,at),L.deleteBuffer(Rt),L.deleteSync(ge),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,T=null,z=0){v.isTexture!==!0&&(co("WebGLRenderer: copyFramebufferToTexture function signature has changed."),T=arguments[0]||null,v=arguments[1]);let k=Math.pow(2,-z),D=Math.floor(v.image.width*k),at=Math.floor(v.image.height*k),ft=T!==null?T.x:0,Tt=T!==null?T.y:0;M.setTexture2D(v,0),L.copyTexSubImage2D(L.TEXTURE_2D,z,0,0,ft,Tt,D,at),yt.unbindTexture()},this.copyTextureToTexture=function(v,T,z=null,k=null,D=0){v.isTexture!==!0&&(co("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,v=arguments[1],T=arguments[2],D=arguments[3]||0,z=null);let at,ft,Tt,Ct,zt,Ht,Rt,ae,ge,Lt=v.isCompressedTexture?v.mipmaps[D]:v.image;z!==null?(at=z.max.x-z.min.x,ft=z.max.y-z.min.y,Tt=z.isBox3?z.max.z-z.min.z:1,Ct=z.min.x,zt=z.min.y,Ht=z.isBox3?z.min.z:0):(at=Lt.width,ft=Lt.height,Tt=Lt.depth||1,Ct=0,zt=0,Ht=0),k!==null?(Rt=k.x,ae=k.y,ge=k.z):(Rt=0,ae=0,ge=0);let on=Xt.convert(T.format),ue=Xt.convert(T.type),wt;T.isData3DTexture?(M.setTexture3D(T,0),wt=L.TEXTURE_3D):T.isDataArrayTexture||T.isCompressedArrayTexture?(M.setTexture2DArray(T,0),wt=L.TEXTURE_2D_ARRAY):(M.setTexture2D(T,0),wt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,T.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,T.unpackAlignment);let Gn=L.getParameter(L.UNPACK_ROW_LENGTH),se=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Dn=L.getParameter(L.UNPACK_SKIP_PIXELS),Qi=L.getParameter(L.UNPACK_SKIP_ROWS),pn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Lt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Lt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ct),L.pixelStorei(L.UNPACK_SKIP_ROWS,zt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ht);let Ts=v.isDataArrayTexture||v.isData3DTexture,xe=T.isDataArrayTexture||T.isData3DTexture;if(v.isRenderTargetTexture||v.isDepthTexture){let Wn=St.get(v),Ui=St.get(T),sn=St.get(Wn.__renderTarget),ri=St.get(Ui.__renderTarget);yt.bindFramebuffer(L.READ_FRAMEBUFFER,sn.__webglFramebuffer),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ri.__webglFramebuffer);for(let oi=0;oi<Tt;oi++)Ts&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(v).__webglTexture,D,Ht+oi),v.isDepthTexture?(xe&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(T).__webglTexture,D,ge+oi),L.blitFramebuffer(Ct,zt,at,ft,Rt,ae,at,ft,L.DEPTH_BUFFER_BIT,L.NEAREST)):xe?L.copyTexSubImage3D(wt,D,Rt,ae,ge+oi,Ct,zt,at,ft):L.copyTexSubImage2D(wt,D,Rt,ae,ge+oi,Ct,zt,at,ft);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else xe?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(wt,D,Rt,ae,ge,at,ft,Tt,on,ue,Lt.data):T.isCompressedArrayTexture?L.compressedTexSubImage3D(wt,D,Rt,ae,ge,at,ft,Tt,on,Lt.data):L.texSubImage3D(wt,D,Rt,ae,ge,at,ft,Tt,on,ue,Lt):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,D,Rt,ae,at,ft,on,ue,Lt.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,D,Rt,ae,Lt.width,Lt.height,on,Lt.data):L.texSubImage2D(L.TEXTURE_2D,D,Rt,ae,at,ft,on,ue,Lt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Gn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,se),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Dn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Qi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,pn),D===0&&T.generateMipmaps&&L.generateMipmap(wt),yt.unbindTexture()},this.copyTextureToTexture3D=function(v,T,z=null,k=null,D=0){return v.isTexture!==!0&&(co("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,k=arguments[1]||null,v=arguments[2],T=arguments[3],D=arguments[4]||0),co('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,T,z,k,D)},this.initRenderTarget=function(v){St.get(v).__webglFramebuffer===void 0&&M.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?M.setTextureCube(v,0):v.isData3DTexture?M.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?M.setTexture2DArray(v,0):M.setTexture2D(v,0),yt.unbindTexture()},this.resetState=function(){P=0,R=0,F=null,yt.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorspace=ce._getDrawingBufferColorSpace(t),n.unpackColorSpace=ce._getUnpackColorSpace()}};var vo=class extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Pr=class extends Tn{constructor(t=null,n=1,i=1,s,r,o,a,c,l=ln,h=ln,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vh=class extends Vs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mf=new qe,xh=new Ca,ga=new Cr,_a=new G,za=class extends $n{constructor(t=new Mi,n=new vh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,t.ray.intersectsSphere(ga)===!1)return;Mf.copy(s).invert(),xh.copy(t.ray).applyMatrix4(Mf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=d,x=p;g<x;g++){let m=l.getX(g);_a.fromBufferAttribute(u,m),Sf(_a,m,c,s,t,n,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,x=p;g<x;g++)_a.fromBufferAttribute(u,g),Sf(_a,g,c,s,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sf(e,t,n,i,s,r,o){let a=xh.distanceSqToPoint(e);if(a<n){let c=new G;xh.closestPointToPoint(e,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Gs=class extends Tn{constructor(t,n,i,s,r,o,a,c,l){super(t,n,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};function va(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function i2(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Lr=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=n[++i],t<s)break e}o=n.length;break n}if(!(t>=r)){let a=n[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=n[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<n[a]?o=a:i=a+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)n[o]=i[r+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yh=class extends Lr{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bd,endingEnd:bd}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ed:r=t,a=2*n-i;break;case wd:r=s.length-2,a=n+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ed:o=t,c=2*i-n;break;case wd:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=n}let l=(i-n)*.5,h=this.valueSize;this._weightPrev=l/(n-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-n)/(s-n),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,w=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,E=(-1-p)*m+(1.5+p)*x+.5*g,S=p*m-p*x;for(let V=0;V!==a;++V)r[V]=f*o[h+V]+w*o[l+V]+E*o[c+V]+S*o[u+V];return r}},Mh=class extends Lr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-n)/(s-n),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Sh=class extends Lr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fi=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=va(n,this.TimeBufferType),this.values=va(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:va(t.times,Array),values:va(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Sh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case Ea:n=this.InterpolantFactoryMethodDiscrete;break;case eh:n=this.InterpolantFactoryMethodLinear;break;case Gc:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return eh;case this.InterpolantFactoryMethodSmooth:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>n;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&i2(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Gc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let x=n[u+g];if(x!==n[d+g]||x!==n[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)n[d+p]=n[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)n[c+l]=n[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=eh;var Ws=class extends fi{constructor(t,n,i){super(t,n,i)}};Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Ea;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var bh=class extends fi{};bh.prototype.ValueTypeName="color";var Eh=class extends fi{};Eh.prototype.ValueTypeName="number";var wh=class extends Lr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-n)/(s-n),l=t*a;for(let h=l+a;l!==h;l+=4)us.slerpFlat(r,0,o,l-a,o,l,c);return r}},Va=class extends fi{InterpolantFactoryMethodLinear(t){return new wh(this.times,this.values,this.getValueSize(),t)}};Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends fi{constructor(t,n,i){super(t,n,i)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=Ea;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Th=class extends fi{};Th.prototype.ValueTypeName="vector";var Ah=class{constructor(t,n,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},s2=new Ah,Rh=class{constructor(t){this.manager=t!==void 0?t:s2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Rh.DEFAULT_MATERIAL_NAME="__DEFAULT";var kh="\\[\\]\\.:\\/",r2=new RegExp("["+kh+"]","g"),zh="[^"+kh+"]",o2="[^"+kh.replace("\\.","")+"]",a2=/((?:WC+[\/:])*)/.source.replace("WC",zh),c2=/(WCOD+)?/.source.replace("WCOD",o2),l2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zh),h2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zh),u2=new RegExp("^"+a2+c2+l2+h2+"$"),d2=["material","materials","bones","map"],Ch=class{constructor(t,n,i){let s=i||Pe.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Pe=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(r2,"")}static parseTrackName(t){let n=u2.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);d2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===n||a.uuid===n)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Ch;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u3=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var No=typeof self<"u"?self:{};function Xp(e){t:{for(var t=["CLOSURE_FLAGS"],n=No,i=0;i<t.length;i++)if((n=n[t[i]])==null){t=null;break t}t=n}return(e=t&&t[e])!=null&&e}function Ys(){throw Error("Invalid UTF8")}function Gf(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}var qa,Vh,p2=typeof TextDecoder<"u",m2,g2=typeof TextEncoder<"u";function qp(e){if(g2)e=(m2||=new TextEncoder).encode(e);else{let n=0,i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(128>t)i[n++]=t;else{if(2048>t)i[n++]=t>>6|192;else{if(55296<=t&&57343>=t){if(56319>=t&&s<e.length){let r=e.charCodeAt(++s);if(56320<=r&&57343>=r){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}var Po,Yp=Xp(610401301),_2=Xp(188588736),Wf=No.navigator;function Kh(e){return!!Yp&&!!Po&&Po.brands.some((({brand:t})=>t&&t.indexOf(e)!=-1))}function Qn(e){var t;return(t=No.navigator)&&(t=t.userAgent)||(t=""),t.indexOf(e)!=-1}function ms(){return!!Yp&&!!Po&&0<Po.brands.length}function Hh(){return ms()?Kh("Chromium"):(Qn("Chrome")||Qn("CriOS"))&&!(!ms()&&Qn("Edge"))||Qn("Silk")}function yu(e){return yu[" "](e),e}Po=Wf&&Wf.userAgentData||null,yu[" "]=function(){};var v2=!ms()&&(Qn("Trident")||Qn("MSIE"));!Qn("Android")||Hh(),Hh(),Qn("Safari")&&(Hh()||!ms()&&Qn("Coast")||!ms()&&Qn("Opera")||!ms()&&Qn("Edge")||(ms()?Kh("Microsoft Edge"):Qn("Edg/"))||ms()&&Kh("Opera"));var Zp={},So=null;function x2(e){var t=e.length,n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);var i=new Uint8Array(n),s=0;return(function(r,o){function a(p){for(;c<r.length;){var g=r.charAt(c++),x=So[g];if(x!=null)return x;if(!/^[\s\xa0]*$/.test(g))throw Error("Unknown base64 encoding at char: "+g)}return p}$p();for(var c=0;;){var l=a(-1),h=a(0),u=a(64),d=a(64);if(d===64&&l===-1)break;o(l<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),d!=64&&o(u<<6&192|d))}})(e,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function $p(){if(!So){So={};for(var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"],n=0;5>n;n++){var i=e.concat(t[n].split(""));Zp[n]=i;for(var s=0;s<i.length;s++){var r=i[s];So[r]===void 0&&(So[r]=s)}}}}var Jp=typeof Uint8Array<"u",Kp=!v2&&typeof btoa=="function";function Xf(e){if(!Kp){var t;t===void 0&&(t=0),$p(),t=Zp[t];var n=Array(Math.floor(e.length/3)),i=t[64]||"";let c=0,l=0;for(;c<e.length-2;c+=3){var s=e[c],r=e[c+1],o=e[c+2],a=t[s>>2];s=t[(3&s)<<4|r>>4],r=t[(15&r)<<2|o>>6],o=t[63&o],n[l++]=a+s+r+o}switch(a=0,o=i,e.length-c){case 2:o=t[(15&(a=e[c+1]))<<2]||i;case 1:e=e[c],n[l]=t[e>>2]+t[(3&e)<<4|a>>4]+o+i}return n.join("")}for(t="",n=0,i=e.length-10240;n<i;)t+=String.fromCharCode.apply(null,e.subarray(n,n+=10240));return t+=String.fromCharCode.apply(null,n?e.subarray(n):e),btoa(t)}var qf=/[-_.]/g,y2={"-":"+",_:"/",".":"="};function M2(e){return y2[e]||""}function jp(e){if(!Kp)return x2(e);qf.test(e)&&(e=e.replace(qf,M2)),e=atob(e);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Fo(e){return Jp&&e!=null&&e instanceof Uint8Array}var S2;function gc(){return S2||=new Uint8Array(0)}var Br={},b2;function Qp(e){if(e!==Br)throw Error("illegal external caller")}function js(){return b2||=new Ji(null,Br)}function Mu(e){Qp(Br);var t=e.g;return(t=t==null||Fo(t)?t:typeof t=="string"?jp(t):null)==null?t:e.g=t}var Ji=class{constructor(e,t){if(Qp(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}h(){let e=Mu(this);return e?new Uint8Array(e):gc()}};function tm(e,t){return Error(`Invalid wire type: ${e} (at position ${t})`)}function Su(){return Error("Failed to read varint, encoding is invalid.")}function em(e,t){return Error(`Tried to read past the end of the data ${t} > ${e}`)}function bu(e){if(typeof e=="string")return{buffer:jp(e),P:!1};if(Array.isArray(e))return{buffer:new Uint8Array(e),P:!1};if(e.constructor===Uint8Array)return{buffer:e,P:!1};if(e.constructor===ArrayBuffer)return{buffer:new Uint8Array(e),P:!1};if(e.constructor===Ji)return{buffer:Mu(e)||gc(),P:!0};if(e instanceof Uint8Array)return{buffer:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),P:!1};throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers")}function Eu(){return typeof BigInt=="function"}var E2=typeof Uint8Array.prototype.slice=="function",nm,Ae=0,Ye=0;function Zs(e){let t=0>e,n=(e=Math.abs(e))>>>0;if(e=Math.floor((e-n)/4294967296),t){let[i,s]=Au(n,e);e=s,n=i}Ae=n>>>0,Ye=e>>>0}function wu(e){let t=nm||=new DataView(new ArrayBuffer(8));t.setFloat32(0,+e,!0),Ye=0,Ae=t.getUint32(0,!0)}function jh(e,t){return 4294967296*t+(e>>>0)}function Tu(e,t){let n=2147483648&t;return n&&(t=~t>>>0,(e=1+~e>>>0)==0&&(t=t+1>>>0)),e=jh(e,t),n?-e:e}function rc(e,t){if(e>>>=0,2097151>=(t>>>=0))var n=""+(4294967296*t+e);else Eu()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,1e7<=e&&(n+=Math.floor(e/1e7),e%=1e7),1e7<=n&&(t+=Math.floor(n/1e7),n%=1e7),n=t+Yf(n)+Yf(e));return n}function Yf(e){return e=String(e),"0000000".slice(e.length)+e}function im(){var e=Ae,t=Ye;if(2147483648&t)if(Eu())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{let[n,i]=Au(e,t);e="-"+rc(n,i)}else e=rc(e,t);return e}function _c(e){if(16>e.length)Zs(Number(e));else if(Eu())e=BigInt(e),Ae=Number(e&BigInt(4294967295))>>>0,Ye=Number(e>>BigInt(32)&BigInt(4294967295));else{let t=+(e[0]==="-");Ye=Ae=0;let n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){let r=Number(e.slice(i,s));Ye*=1e6,Ae=1e6*Ae+r,4294967296<=Ae&&(Ye+=Math.trunc(Ae/4294967296),Ye>>>=0,Ae>>>=0)}if(t){let[i,s]=Au(Ae,Ye);Ae=i,Ye=s}}}function Au(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function Ru(e,t){let n,i=0,s=0,r=0,o=e.h,a=e.g;do n=o[a++],i|=(127&n)<<r,r+=7;while(32>r&&128&n);for(32<r&&(s|=(127&n)>>4),r=3;32>r&&128&n;r+=7)n=o[a++],s|=(127&n)<<r;if($s(e,a),128>n)return t(i>>>0,s>>>0);throw Su()}function Cu(e){let t=0,n=e.g,i=n+10,s=e.h;for(;n<i;){let r=s[n++];if(t|=r,(128&r)==0)return $s(e,n),!!(127&t)}throw Su()}function _s(e){let t=e.h,n=e.g,i=t[n++],s=127&i;if(128&i&&(i=t[n++],s|=(127&i)<<7,128&i&&(i=t[n++],s|=(127&i)<<14,128&i&&(i=t[n++],s|=(127&i)<<21,128&i&&(i=t[n++],s|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw Su();return $s(e,n),s}function vs(e){return _s(e)>>>0}function Qh(e){var t=e.h;let n=e.g,i=t[n],s=t[n+1],r=t[n+2];return t=t[n+3],$s(e,e.g+4),(i<<0|s<<8|r<<16|t<<24)>>>0}function tu(e){var t=Qh(e);e=2*(t>>31)+1;let n=t>>>23&255;return t&=8388607,n==255?t?NaN:1/0*e:n==0?e*Math.pow(2,-149)*t:e*Math.pow(2,n-150)*(t+Math.pow(2,23))}function w2(e){return _s(e)}function Gh(e,t,{ca:n=!1}={}){e.ca=n,t&&(t=bu(t),e.h=t.buffer,e.m=t.P,e.j=0,e.l=e.h.length,e.g=e.j)}function $s(e,t){if(e.g=t,t>e.l)throw em(e.l,t)}function sm(e,t){if(0>t)throw Error(`Tried to read a negative byte length: ${t}`);let n=e.g,i=n+t;if(i>e.l)throw em(t,e.l-n);return e.g=i,n}function rm(e,t){if(t==0)return js();var n=sm(e,t);return e.ca&&e.m?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?gc():E2?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?js():new Ji(n,Br)}var Zf=[];function om(e){var t=e.g;if(t.g==t.l)return!1;e.l=e.g.g;var n=vs(e.g);if(t=n>>>3,!(0<=(n&=7)&&5>=n))throw tm(n,e.l);if(1>t)throw Error(`Invalid field number: ${t} (at position ${e.l})`);return e.m=t,e.h=n,!0}function Ka(e){switch(e.h){case 0:e.h!=0?Ka(e):Cu(e.g);break;case 1:$s(e=e.g,e.g+8);break;case 2:if(e.h!=2)Ka(e);else{var t=vs(e.g);$s(e=e.g,e.g+t)}break;case 5:$s(e=e.g,e.g+4);break;case 3:for(t=e.m;;){if(!om(e))throw Error("Unmatched start-group tag: stream EOF");if(e.h==4){if(e.m!=t)throw Error("Unmatched end-group tag");break}Ka(e)}break;default:throw tm(e.h,e.l)}}function Oo(e,t,n){let i=e.g.l,s=vs(e.g),r=e.g.g+s,o=r-i;if(0>=o&&(e.g.l=r,n(t,e,void 0,void 0,void 0),o=r-e.g.g),o)throw Error(`Message parsing ended unexpectedly. Expected to read ${s} bytes, instead read ${s-o} bytes, either the data ended unexpectedly or the message misreported its own length`);return e.g.g=r,e.g.l=i,t}function Iu(e){var t=vs(e.g),n=sm(e=e.g,t);if(e=e.h,p2){var i,s=e;(i=Vh)||(i=Vh=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(a){if(qa===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),qa=!0}catch{qa=!1}}throw!qa&&(Vh=void 0),a}}else{t=(r=n)+t,n=[];let a,c=null;for(;r<t;){var o=e[r++];128>o?n.push(o):224>o?r>=t?Ys():(a=e[r++],194>o||(192&a)!=128?(r--,Ys()):n.push((31&o)<<6|63&a)):240>o?r>=t-1?Ys():(a=e[r++],(192&a)!=128||o===224&&160>a||o===237&&160<=a||(192&(i=e[r++]))!=128?(r--,Ys()):n.push((15&o)<<12|(63&a)<<6|63&i)):244>=o?r>=t-2?Ys():(a=e[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,Ys()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):Ys(),8192<=n.length&&(c=Gf(c,n),n.length=0)}r=Gf(c,n)}return r}function am(e){let t=vs(e.g);return rm(e.g,t)}function vc(e,t,n){var i=vs(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}var Ya=[];function $f(e){return e?/^\d+$/.test(e)?(_c(e),new Jf(Ae,Ye)):null:T2||=new Jf(0,0)}var Jf=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}},T2;function Kf(e){return e?/^-?\d+$/.test(e)?(_c(e),new jf(Ae,Ye)):null:A2||=new jf(0,0)}var jf=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}},A2;function oc(e,t,n){for(;0<n||127<t;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function Bo(e,t){for(;127<t;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function xc(e,t){if(0<=t)Bo(e,t);else{for(let n=0;9>n;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function Lo(e,t){e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function kr(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function ni(e,t,n){Bo(e.g,8*t+n)}function Pu(e,t){return ni(e,t,2),t=e.g.end(),kr(e,t),t.push(e.h),t}function Lu(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;127<n;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function yc(e,t,n){ni(e,t,2),Bo(e.g,n.length),kr(e,e.g.end()),kr(e,n)}function eu(e,t,n,i){n!=null&&(t=Pu(e,t),i(n,e),Lu(e,t))}var xs=class{constructor(t,n,i,s){this.g=t,this.h=n,this.l=i,this.pa=s}};function kn(e){return Array.prototype.slice.call(e)}function Mc(e){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?Symbol():e}var Ti=Mc(),Qf=Mc("0di"),Wh=Mc("2ex"),tp=Mc("0dg"),Du=Ti?(e,t)=>{e[Ti]|=t}:(e,t)=>{e.g!==void 0?e.g|=t:Object.defineProperties(e,{g:{value:t,configurable:!0,writable:!0,enumerable:!1}})},ac=Ti?(e,t)=>{e[Ti]&=~t}:(e,t)=>{e.g!==void 0&&(e.g&=~t)};function un(e,t,n){return n?e|t:e&~t}var Be=Ti?e=>0|e[Ti]:e=>0|e.g,_e=Ti?e=>e[Ti]:e=>e.g,Oe=Ti?(e,t)=>(e[Ti]=t,e):(e,t)=>(e.g!==void 0?e.g=t:Object.defineProperties(e,{g:{value:t,configurable:!0,writable:!0,enumerable:!1}}),e);function Yr(e){return Du(e,34),e}function R2(e,t){Oe(t,-14591&(0|e))}function nu(e,t){Oe(t,-14557&(34|e))}function cm(e){return(e=e>>14&1023)===0?536870912:e}var Uu,ko={},lm={};function ep(e){return!(!e||typeof e!="object"||e.Ja!==lm)}function Nu(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)&&e.constructor===Object}function Fu(e,t,n){if(e!=null){if(typeof e=="string")e=e?new Ji(e,Br):js();else if(e.constructor!==Ji)if(Fo(e))e=e.length?new Ji(n?e:new Uint8Array(e),Br):js();else{if(!t)throw Error();e=void 0}}return e}function cc(e,t,n){if(!Array.isArray(e)||e.length)return!1;let i=Be(e);return!!(1&i)||!(!t||!(Array.isArray(t)?t.includes(n):t.has(n)))&&(Oe(e,1|i),!0)}var np=[];function Ii(e){if(2&e)throw Error()}Oe(np,55),Uu=Object.freeze(np);var lc=class e{constructor(t,n,i){this.l=0,this.g=t,this.h=n,this.m=i}next(){if(this.l<this.g.length){let t=this.g[this.l++];return{done:!1,value:this.h?this.h.call(this.m,t):t}}return{done:!0,value:void 0}}[Symbol.iterator](){return new e(this.g,this.h,this.m)}},gs,C2,I2;function hm(e,t){(t=gs?t[gs]:void 0)&&(e[gs]=kn(t))}function um(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function dm(){let e=Error();um(e,"incident"),(function(t){No.setTimeout((()=>{throw t}),0)})(e)}function iu(e){return um(e=Error(e),"warning"),e}function Es(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function fm(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}Object.freeze(new class{}),Object.freeze(new class{});var P2=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Sc(e){let t=typeof e;return t==="number"?Number.isFinite(e):t==="string"&&P2.test(e)}function Zr(e){if(e==null)return e;if(typeof e=="string"){if(!e)return;e=+e}return typeof e=="number"&&Number.isFinite(e)?0|e:void 0}function L2(e){if(e==null)return e;if(typeof e=="string"){if(!e)return;e=+e}return typeof e=="number"&&Number.isFinite(e)?e>>>0:void 0}function ip(e){return e[0]!=="-"&&(20>e.length||e.length===20&&184467>Number(e.substring(0,6)))}function pm(e){return e[0]==="-"?20>e.length||e.length===20&&-922337<Number(e.substring(0,7)):19>e.length||e.length===19&&922337>Number(e.substring(0,6))}function Ou(e){return e=Math.trunc(e),Number.isSafeInteger(e)||(Zs(e),e=Tu(Ae,Ye)),e}function Bu(e){var t=Math.trunc(Number(e));return Number.isSafeInteger(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),pm(e)||(_c(e),e=im()),e)}function hc(e){return e==null?e:Sc(e)?typeof e=="number"?Ou(e):Bu(e):void 0}function zo(e){if(typeof e!="string")throw Error();return e}function $r(e){if(e!=null&&typeof e!="string")throw Error();return e}function Js(e){return e==null||typeof e=="string"?e:void 0}function ku(e,t,n,i){if(e!=null&&typeof e=="object"&&e.X===ko)return e;if(!Array.isArray(e))return n?2&i?(e=t[Qf])?t=e:(Yr((e=new t).s),t=t[Qf]=e):t=new t:t=void 0,t;let s=n=Be(e);return s===0&&(s|=32&i),s|=2&i,s!==n&&Oe(e,s),new t(e)}function D2(e,t,n){if(t){var i=!!i;if(!Sc(t=e))throw iu("int64");typeof t=="string"?i=Bu(t):i?(i=Math.trunc(t),Number.isSafeInteger(i)?i=String(i):pm(t=String(i))?i=t:(Zs(i),i=im())):i=Ou(t)}else i=hc(e);return typeof(n=(e=i)==null?n?0:void 0:e)=="string"&&(i=+n,Number.isSafeInteger(i))?i:n}var uc,zu,U2;function dc(e){switch(typeof e){case"boolean":return zu||=[0,void 0,!0];case"number":return 0<e?void 0:e===0?U2||=[0,void 0]:[-e,void 0];case"string":return[0,e];case"object":return e}}function Ks(e,t){return mm(e,t[0],t[1])}function mm(e,t,n){if(e==null&&(e=uc),uc=void 0,e==null){var i=96;n?(e=[n],i|=512):e=[],t&&(i=-16760833&i|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(2048&(i=Be(e)))throw Error("farr");if(64&i)return e;if(i|=64,n&&(i|=512,n!==e[0]))throw Error("mid");t:{let s=(n=e).length;if(s){let r=s-1;if(Nu(n[r])){if(1024<=(t=r-(+!!(512&(i|=256))-1)))throw Error("pvtlmt");i=-16760833&i|(1023&t)<<14;break t}}if(t){if(1024<(t=Math.max(t,s-(+!!(512&i)-1))))throw Error("spvt");i=-16760833&i|(1023&t)<<14}}}return Oe(e,i),e}var N2={},F2=(function(){try{return yu(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),Eo=class{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}},O2=F2?(Object.setPrototypeOf(Eo.prototype,Map.prototype),Object.defineProperties(Eo.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Eo):class extends Map{constructor(){super()}};function sp(e){return e}function Xh(e){if(2&e.N)throw Error("Cannot mutate an immutable Map")}var ei=class extends O2{constructor(e,t,n=sp,i=sp){super();let s=Be(e);s|=64,Oe(e,s),this.N=s,this.U=t,this.S=n,this.Z=this.U?B2:i;for(let r=0;r<e.length;r++){let o=e[r],a=n(o[0],!1,!0),c=o[1];t?c===void 0&&(c=null):c=i(o[1],!1,!0,void 0,void 0,s),super.set(a,c)}}oa(e=rp){if(this.size!==0)return this.Y(e)}Y(e=rp){let t=[],n=super.entries();for(var i;!(i=n.next()).done;)(i=i.value)[0]=e(i[0]),i[1]=e(i[1]),t.push(i);return t}clear(){Xh(this),super.clear()}delete(e){return Xh(this),super.delete(this.S(e,!0,!1))}entries(){var e=this.na();return new lc(e,k2,this)}keys(){return this.Ia()}values(){var e=this.na();return new lc(e,ei.prototype.get,this)}forEach(e,t){super.forEach(((n,i)=>{e.call(t,this.get(i),i,this)}))}set(e,t){return Xh(this),(e=this.S(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.Z(t,!0,!0,this.U,!1,this.N))}Oa(e){let t=this.S(e[0],!1,!0);e=e[1],e=this.U?e===void 0?null:e:this.Z(e,!1,!0,void 0,!1,this.N),super.set(t,e)}has(e){return super.has(this.S(e,!1,!1))}get(e){e=this.S(e,!1,!1);let t=super.get(e);if(t!==void 0){var n=this.U;return n?((n=this.Z(t,!1,!0,n,this.ta,this.N))!==t&&super.set(e,n),n):t}}na(){return Array.from(super.keys())}Ia(){return super.keys()}[Symbol.iterator](){return this.entries()}};function B2(e,t,n,i,s,r){return e=ku(e,i,n,r),s&&(e=Ec(e)),e}function rp(e){return e}function k2(e){return[e,this.get(e)]}var z2;function op(){return z2||=new ei(Yr([]),void 0,void 0,void 0,N2)}function Vu(e,t,n,i,s){if(e!=null){if(Array.isArray(e))e=cc(e,void 0,0)?void 0:s&&2&Be(e)?e:bc(e,t,n,i!==void 0,s);else if(Nu(e)){let r={};for(let o in e)r[o]=Vu(e[o],t,n,i,s);e=r}else e=t(e,i);return e}}function bc(e,t,n,i,s){let r=i||n?Be(e):0;i=i?!!(32&r):void 0;let o=kn(e);for(let a=0;a<o.length;a++)o[a]=Vu(o[a],t,n,i,s);return n&&(hm(o,e),n(r,o)),o}function V2(e){return Vu(e,Hu,void 0,void 0,!1)}function Hu(e){return e.X===ko?e.toJSON():e instanceof ei?e.oa(V2):(function(t){switch(typeof t){case"number":return isFinite(t)?t:String(t);case"boolean":return t?1:0;case"object":if(t)if(Array.isArray(t)){if(cc(t,void 0,0))return}else{if(Fo(t))return Xf(t);if(t instanceof Ji){let n=t.g;return n==null?"":typeof n=="string"?n:t.g=Xf(n)}if(t instanceof ei)return t.oa()}}return t})(e)}function su(e,t,n=nu){if(e!=null){if(Jp&&e instanceof Uint8Array)return t?e:new Uint8Array(e);if(Array.isArray(e)){var i=Be(e);return 2&i||(t&&=i===0||!!(32&i)&&!(64&i||!(16&i)),e=t?Oe(e,-12293&(34|i)):bc(e,su,4&i?nu:n,!0,!0)),e}return e.X===ko?(n=e.s,e=2&(i=_e(n))?e:Gu(e,n,i,!0)):e instanceof ei&&!(2&e.N)&&(n=Yr(e.Y(su)),e=new ei(n,e.U,e.S,e.Z)),e}}function Gu(e,t,n,i){return e=e.constructor,uc=t=gm(t,n,i),t=new e(t),uc=void 0,t}function gm(e,t,n){let i=n||2&t?nu:R2,s=!!(32&t);return e=(function(r,o,a){let c=kn(r);var l=c.length;let h=256&o?c[l-1]:void 0;for(l+=h?-1:0,o=512&o?1:0;o<l;o++)c[o]=a(c[o]);if(h){o=c[o]={};for(let u in h)o[u]=a(h[u])}return hm(c,r),c})(e,t,(r=>su(r,s,i))),Du(e,32|(n?2:0)),e}function Ec(e){let t=e.s,n=_e(t);return 2&n?Gu(e,t,n,!1):e}function _m(e,t,n,i){return!(4&t)||n!=null&&(!i&&n===0&&(4096&t||8192&t)&&5>(e.constructor[tp]=1+(0|e.constructor[tp]))&&dm(),n!==0&&!(n&t))}function ys(e,t){return Pi(e=e.s,_e(e),t)}function ap(e,t,n,i){if(!(0>(t=i+(+!!(512&t)-1))||t>=e.length||t>=n))return e[t]}function Pi(e,t,n,i){if(n===-1)return null;let s=cm(t);if(!(n>=s)){var r=e.length;return i&&256&t&&(i=e[r-1][n])!=null?(ap(e,t,s,n)&&Wh!=null&&(4<=(t=(e=I2??={})[Wh]||0)||(e[Wh]=t+1,dm())),i):ap(e,t,s,n)}return 256&t?e[e.length-1][n]:void 0}function we(e,t,n,i){let s=e.s,r=_e(s);return Ii(r),Re(s,r,t,n,i),e}function Re(e,t,n,i,s){let r=cm(t);if(n>=r||s){let o=t;if(256&t)s=e[e.length-1];else{if(i==null)return o;s=e[r+(+!!(512&t)-1)]={},o|=256}return s[n]=i,n<r&&(e[n+(+!!(512&t)-1)]=void 0),o!==t&&Oe(e,o),o}return e[n+(+!!(512&t)-1)]=i,256&t&&n in(e=e[e.length-1])&&delete e[n],t}function Jr(e,t,n,i,s){var r=2&t;let o=Pi(e,t,n,s);Array.isArray(o)||(o=Uu);let a=!(2&i);i=!(1&i);let c=!!(32&t),l=Be(o);return l!==0||!c||r||a?1&l||(l|=1,Oe(o,l)):(l|=33,Oe(o,l)),r?(e=!1,2&l||(Yr(o),e=!!(4&l)),(i||e)&&Object.freeze(o)):(r=!!(2&l)||!!(2048&l),i&&r?(o=kn(o),i=1,c&&!a&&(i|=32),Oe(o,i),Re(e,t,n,o,s)):a&&32&l&&!r&&ac(o,32)),o}function ja(e,t){e=e.s;let n=_e(e),i=Pi(e,n,t),s=Es(i);return s!=null&&s!==i&&Re(e,n,t,s),s}function vm(e){e=e.s;let t=_e(e),n=Pi(e,t,1),i=Fu(n,!0,!!(34&t));return i!=null&&i!==n&&Re(e,t,1,i),i}function Fr(e,t,n){let i=e.s,s=_e(i),r=2&s?1:2,o=xm(i,s,t);var a=Be(o);if(_m(e,a,void 0,!1)){(4&a||Object.isFrozen(o))&&(o=kn(o),a=Qs(a,s),s=Re(i,s,t,o));let c=e=0;for(;e<o.length;e++){let l=n(o[e]);l!=null&&(o[c++]=l)}c<e&&(o.length=c),a=un(a=ym(a,s),20,!0),a=un(a,4096,!1),a=un(a,8192,!1),Oe(o,a),2&a&&Object.freeze(o)}return wo(a)||(n=a,(a=(e=r===1||r===4&&!!(32&a))?un(a,2,!0):zr(a,s,!1))!==n&&Oe(o,a),e&&Object.freeze(o)),r===2&&wo(a)&&(o=kn(o),a=zr(a=Qs(a,s),s,!1),Oe(o,a),Re(i,s,t,o)),o}function xm(e,t,n){return e=Pi(e,t,n),Array.isArray(e)?e:Uu}function ym(e,t){return e===0&&(e=Qs(e,t)),un(e,1,!0)}function wo(e){return!!(2&e)&&!!(4&e)||!!(2048&e)}function Mm(e){e=kn(e);for(let t=0;t<e.length;t++){let n=e[t]=kn(e[t]);Array.isArray(n[1])&&(n[1]=Yr(n[1]))}return e}function fc(e,t,n){{let a=e.s,c=_e(a);if(Ii(c),n==null)Re(a,c,t);else{var i,s=Be(n),r=s,o=!!(2&s)||Object.isFrozen(n);if((i=!o)&&(i=!1),_m(e,s))for(s=21,o&&(n=kn(n),r=0,s=zr(s=Qs(s,c),c,!0)),e=0;e<n.length;e++)n[e]=zo(n[e]);i&&(n=kn(n),r=0,s=zr(s=Qs(s,c),c,!0)),s!==r&&Oe(n,s),Re(a,c,t,n)}}}function ru(e,t,n,i){e=e.s;let s=_e(e);Ii(s),Re(e,s,t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Vo(e,t,n,i){let s=_e(e);Ii(s),e=Jr(e,s,t,2),i=n(i,!!(4&(t=Be(e)))&&!!(4096&t)),e.push(i)}function H2(e){return e}function qh(e,t){return Wu(e=e.s,_e(e),rg)===t?t:-1}function Wu(e,t,n){let i=0;for(let s=0;s<n.length;s++){let r=n[s];Pi(e,t,r)!=null&&(i!==0&&(t=Re(e,t,i)),i=r)}return i}function Xu(e,t,n,i){let s=_e(e);Ii(s);let r=Pi(e,s,n,i),o;if(r!=null&&r.X===ko)return(t=Ec(r))!==r&&Re(e,s,n,t,i),t.s;if(Array.isArray(r)){let a=Be(r);o=2&a?gm(r,a,!1):r,o=Ks(o,t)}else o=Ks(void 0,t);return o!==r&&Re(e,s,n,o,i),o}function Sm(e,t,n,i){e=e.s;let s=_e(e),r=Pi(e,s,n,i);return(t=ku(r,t,!1,s))!==r&&t!=null&&Re(e,s,n,t,i),t}function le(e,t,n,i=!1){if((t=Sm(e,t,n,i))==null)return t;e=e.s;let s=_e(e);if(!(2&s)){let r=Ec(t);r!==t&&Re(e,s,n,t=r,i)}return t}function bm(e,t,n,i,s,r){var o=2,a=!!(2&t);o=a?1:o,s=!!s,r&&=!a,a=xm(e,t,i);var c=Be(a);let l=!!(4&c);if(!l){var h=a,u=t;let d=!!(2&(c=ym(c,t)));d&&(u=un(u,2,!0));let p=!d,g=!0,x=0,m=0;for(;x<h.length;x++){let f=ku(h[x],n,!1,u);if(f instanceof n){if(!d){let w=!!(2&Be(f.s));p&&=!w,g&&=w}h[m++]=f}}m<x&&(h.length=m),c=un(c,4,!0),c=un(c,16,g),c=un(c,8,p),Oe(h,c),d&&Object.freeze(h)}if(r&&!(8&c||!a.length&&(o===1||o===4&&32&c))){for(wo(c)&&(a=kn(a),c=Qs(c,t),t=Re(e,t,i,a)),n=a,r=c,h=0;h<n.length;h++)(c=n[h])!==(u=Ec(c))&&(n[h]=u);r=un(r,8,!0),r=un(r,16,!n.length),Oe(n,r),c=r}return wo(c)||(n=c,(c=(r=o===1||o===4&&!!(32&c))?un(c,!a.length||16&c&&(!l||32&c)?2:2048,!0):zr(c,t,s))!==n&&Oe(a,c),r&&Object.freeze(a)),o===2&&wo(c)&&(a=kn(a),c=zr(c=Qs(c,t),t,s),Oe(a,c),Re(e,t,i,a)),a}function ji(e,t,n){e=e.s;let i=_e(e);return bm(e,i,t,n,!1,!(2&i))}function Ft(e,t,n,i,s){return i==null&&(i=void 0),we(e,n,i,s)}function To(e,t,n,i){i==null&&(i=void 0),e=e.s;let s=_e(e);Ii(s),(n=Wu(e,s,n))&&n!==t&&i!=null&&(s=Re(e,s,n)),Re(e,s,t,i)}function Qs(e,t){return e=un(e,2,!!(2&t)),e=un(e,32,!0),un(e,2048,!1)}function zr(e,t,n){return 32&t&&n||(e=un(e,32,!1)),e}function pc(e,t,n,i){e=e.s;let s=_e(e);Ii(s),t=bm(e,s,n,t,!0),n=i??new n,t.push(n),2&Be(n.s)?ac(t,8):ac(t,16)}function ti(e,t){return Zr(ys(e,t))}function pi(e,t){return e??t}function He(e,t){return pi(ja(e,t),0)}function Ai(e,t){return pi(Js(ys(e,t)),"")}function Do(e,t,n){if(n!=null&&typeof n!="boolean")throw e=typeof n,Error(`Expected boolean but got ${e!="object"?e:n?Array.isArray(n)?"array":e:"null"}: ${n}`);we(e,t,n)}function Ri(e,t,n){if(n!=null){if(typeof n!="number"||!Number.isFinite(n))throw iu("int32");n|=0}we(e,t,n)}function It(e,t,n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);we(e,t,n)}function mi(e,t,n){t.g?t.m(e,t.g,t.h,n,!0):t.m(e,t.h,n,!0)}ei.prototype.toJSON=void 0,ei.prototype.Ja=lm;var At=class{constructor(e,t){this.s=mm(e,t)}toJSON(){return Em(this,bc(this.s,Hu,void 0,void 0,!1),!0)}l(){var e=YM;return e.g?e.l(this,e.g,e.h,!0):e.l(this,e.h,e.defaultValue,!0)}clone(){let e=this.s;return Gu(this,e,_e(e),!1)}P(){return!!(2&Be(this.s))}};function Em(e,t,n){var i=_2?void 0:e.constructor.B;let s=_e(n?e.s:t);if(!(e=t.length))return t;let r,o;if(Nu(n=t[e-1])){t:{var a=n;let h={},u=!1;for(var c in a){let d=a[c];if(Array.isArray(d)){let p=d;(cc(d,i,+c)||ep(d)&&d.size===0)&&(d=null),d!=p&&(u=!0)}d!=null?h[c]=d:u=!0}if(u){for(var l in h){a=h;break t}a=null}}a!=n&&(r=!0),e--}for(c=+!!(512&s)-1;0<e&&(n=t[l=e-1],l-=c,n==null||cc(n,i,l)||ep(n)&&n.size===0);e--)o=!0;return(r||o)&&(t=Array.prototype.slice.call(t,0,e),a&&t.push(a)),t}function wm(e){return Array.isArray(e)?e[0]instanceof xs?e:[Q2,e]:[e,void 0]}function Kr(e,t){if(Array.isArray(t)){var n=Be(t);if(4&n)return t;for(var i=0,s=0;i<t.length;i++){let r=e(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),Oe(t,-12289&(5|n)),2&n&&Object.freeze(t),t}}At.prototype.X=ko,At.prototype.toString=function(){return Em(this,this.s,!1).toString()};var cp=Symbol();function qu(e){let t=e[cp];if(!t){let n=Am(e),i=Zu(e),s=i.l;t=s?(r,o)=>s(r,o,i):(r,o)=>{for(;om(o)&&o.h!=4;){var a=o.m,c=i[a];if(!c){var l=i.ea;l&&(l=l[a])&&(c=i[a]=G2(l))}c&&c(o,r,a)||(a=(c=o).l,Ka(c),c.ia?c=void 0:(l=c.g.g-a,c.g.g=a,c=rm(c.g,l)),a=r,c&&(gs||=Symbol(),(l=a[gs])?l.push(c):a[gs]=[c]))}n===Tm||n===Qa||n.j||(r[C2||=Symbol()]=n)},e[cp]=t}return t}function G2(e){let t=(e=wm(e))[0].g;if(e=e[1]){let n=qu(e),i=Zu(e).T;return(s,r,o)=>t(s,r,o,i,n)}return t}var Ao=class{},Tm,Qa,Ro=Symbol();function W2(e,t,n){let i=n[1],s;if(i){let r=i[Ro];s=r?r.T:dc(i[0]),e[t]=r??i}s&&s===zu?(e.g||(e.g=new Set)).add(t):n[0]&&(e.h||(e.h=new Set)).add(t)}function lp(e,t){return[e.l,!t||0<t[0]?void 0:t]}function Am(e){var t=e[Ro];if(t)return t;if(!(t=Yu(e,e[Ro]=new Ao,lp,lp,W2)).ea&&!t.h&&!t.g){let n=!0;for(let i in t)isNaN(i)||(n=!1);n?(dc(e[0])===zu?Qa?t=Qa:((t=new Ao).T=dc(!0),t=Qa=t):t=Tm||=new Ao,t=e[Ro]=t):t.j=!0}return t}function X2(e,t,n){e[t]=n}function Yu(e,t,n,i,s=X2){t.T=dc(e[0]);let r=0;var o=e[++r];o&&o.constructor===Object&&(t.ea=o,typeof(o=e[++r])=="function"&&(t.l=o,t.m=e[++r],o=e[++r]));let a={};for(;Array.isArray(o)&&typeof o[0]=="number"&&0<o[0];){for(var c=0;c<o.length;c++)a[o[c]]=o;o=e[++r]}for(c=1;o!==void 0;){let u;typeof o=="number"&&(c+=o,o=e[++r]);var l=void 0;if(o instanceof xs?u=o:(u=tM,r--),u.pa){o=e[++r],l=e;var h=r;typeof o=="function"&&(o=o(),l[h]=o),l=o}for(h=c+1,typeof(o=e[++r])=="number"&&0>o&&(h-=o,o=e[++r]);c<h;c++){let d=a[c];s(t,c,l?i(u,l,d):n(u,d))}}return t}var hp=Symbol();function Rm(e){let t=e[hp];if(!t){let n=wc(e);t=(i,s)=>Im(i,s,n),e[hp]=t}return t}var ou=Symbol();function q2(e){return e.h}function Y2(e,t){let n,i,s=e.h;return(r,o,a)=>s(r,o,a,i||=wc(t).T,n||=Rm(t))}function wc(e){let t=e[ou];return t||(t=Yu(e,e[ou]={},q2,Y2),Cm(e),t)}var au=Symbol();function Z2(e,t){let n=e.g;return t?(i,s,r)=>n(i,s,r,t):n}function $2(e,t,n){let i=e.g,s,r;return(o,a,c)=>i(o,a,c,r||=Zu(t).T,s||=qu(t),n)}function Zu(e){let t=e[au];return t||(Am(e),t=Yu(e,e[au]={},Z2,$2),Cm(e),t)}function Cm(e){au in e&&Ro in e&&ou in e&&(e.length=0)}function up(e,t){var n=e[t];if(n)return n;if((n=e.ea)&&(n=n[t])){var i=(n=wm(n))[0].h;if(n=n[1]){let s=Rm(n),r=wc(n).T;n=(n=e.m)?n(r,s):(o,a,c)=>i(o,a,c,r,s)}else n=i;return e[t]=n}}function Im(e,t,n){for(var i=_e(e),s=+!!(512&i)-1,r=e.length,o=512&i?1:0,a=r+(256&i?-1:0);o<a;o++){let c=e[o];if(c==null)continue;let l=o-s,h=up(n,l);h&&h(t,c,l)}if(256&i){i=e[r-1];for(let c in i)s=+c,Number.isNaN(s)||(r=i[c])!=null&&(a=up(n,s))&&a(t,r,s)}if(e=gs?e[gs]:void 0)for(kr(t,t.g.end()),n=0;n<e.length;n++)kr(t,Mu(e[n])||gc())}function Pn(e,t){return new xs(e,t,!1,!1)}function jr(e,t){return new xs(e,t,!0,!1)}function Tc(e,t){return new xs(e,t,!1,!0)}function Ln(e,t,n){Re(e,_e(e),t,n)}var J2=Tc((function(e,t,n,i,s){return e.h===2&&(e=Oo(e,Ks([void 0,void 0],i),s),Ii(i=_e(t)),(s=Pi(t,i,n))instanceof ei?(2&s.N)!=0?((s=s.Y()).push(e),Re(t,i,n,s)):s.Oa(e):Array.isArray(s)?(2&Be(s)&&Re(t,i,n,s=Mm(s)),s.push(e)):Re(t,i,n,[e]),!0)}),(function(e,t,n,i,s){if(t instanceof ei)t.forEach(((r,o)=>{eu(e,n,Ks([o,r],i),s)}));else if(Array.isArray(t))for(let r=0;r<t.length;r++){let o=t[r];Array.isArray(o)&&eu(e,n,Ks(o,i),s)}}));function Pm(e,t,n){t:if(t!=null){if(Sc(t)){if(typeof t=="string"){t=Bu(t);break t}if(typeof t=="number"){t=Ou(t);break t}}t=void 0}t!=null&&(typeof t=="string"&&Kf(t),t!=null&&(ni(e,n,0),typeof t=="number"?(e=e.g,Zs(t),oc(e,Ae,Ye)):(n=Kf(t),oc(e.g,n.h,n.g))))}function Lm(e,t,n){(t=Zr(t))!=null&&t!=null&&(ni(e,n,0),xc(e.g,t))}function Dm(e,t,n){(t=fm(t))!=null&&(ni(e,n,0),e.g.g.push(t?1:0))}function Um(e,t,n){(t=Js(t))!=null&&yc(e,n,qp(t))}function Ac(e,t,n,i,s){eu(e,n,t instanceof At?t.s:Array.isArray(t)?Ks(t,i):void 0,s)}function Nm(e,t,n){(t=t==null||typeof t=="string"||Fo(t)||t instanceof Ji?t:void 0)!=null&&yc(e,n,bu(t).buffer)}function Fm(e,t,n){return(e.h===5||e.h===2)&&(t=Jr(t,_e(t),n,2,!1),e.h==2?vc(e,tu,t):t.push(tu(e.g)),!0)}var Ze,Ki=Pn((function(e,t,n){if(e.h!==1)return!1;var i=e.g;e=Qh(i);let s=Qh(i);i=2*(s>>31)+1;let r=s>>>20&2047;return e=4294967296*(1048575&s)+e,Ln(t,n,r==2047?e?NaN:1/0*i:r==0?i*Math.pow(2,-1074)*e:i*Math.pow(2,r-1075)*(e+4503599627370496)),!0}),(function(e,t,n){(t=Es(t))!=null&&(ni(e,n,1),e=e.g,(n=nm||=new DataView(new ArrayBuffer(8))).setFloat64(0,+t,!0),Ae=n.getUint32(0,!0),Ye=n.getUint32(4,!0),Lo(e,Ae),Lo(e,Ye))})),Qe=Pn((function(e,t,n){return e.h===5&&(Ln(t,n,tu(e.g)),!0)}),(function(e,t,n){(t=Es(t))!=null&&(ni(e,n,5),e=e.g,wu(t),Lo(e,Ae))})),K2=jr(Fm,(function(e,t,n){if((t=Kr(Es,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(ni(i,s,5),i=i.g,wu(r),Lo(i,Ae))}})),$u=jr(Fm,(function(e,t,n){if((t=Kr(Es,t))!=null&&t.length){ni(e,n,2),Bo(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,wu(t[i]),Lo(n,Ae)}})),Ms=Pn((function(e,t,n){return e.h===0&&(Ln(t,n,Ru(e.g,Tu)),!0)}),Pm),Yh=Pn((function(e,t,n){return e.h===0&&(Ln(t,n,(e=Ru(e.g,Tu))===0?void 0:e),!0)}),Pm),j2=Pn((function(e,t,n){return e.h===0&&(Ln(t,n,Ru(e.g,jh)),!0)}),(function(e,t,n){t:if(t!=null){if(Sc(t)){if(typeof t=="string"){var i=Math.trunc(Number(t));Number.isSafeInteger(i)&&0<=i?t=String(i):((i=t.indexOf("."))!==-1&&(t=t.substring(0,i)),ip(t)||(_c(t),t=rc(Ae,Ye)));break t}if(typeof t=="number"){t=0<=(t=Math.trunc(t))&&Number.isSafeInteger(t)?t:(function(s){if(0>s){Zs(s);let r=rc(Ae,Ye);return s=Number(r),Number.isSafeInteger(s)?s:r}return ip(String(s))?s:(Zs(s),jh(Ae,Ye))})(t);break t}}t=void 0}t!=null&&(typeof t=="string"&&$f(t),t!=null&&(ni(e,n,0),typeof t=="number"?(e=e.g,Zs(t),oc(e,Ae,Ye)):(n=$f(t),oc(e.g,n.h,n.g))))})),ke=Pn((function(e,t,n){return e.h===0&&(Ln(t,n,_s(e.g)),!0)}),Lm),Rc=jr((function(e,t,n){return(e.h===0||e.h===2)&&(t=Jr(t,_e(t),n,2,!1),e.h==2?vc(e,_s,t):t.push(_s(e.g)),!0)}),(function(e,t,n){if((t=Kr(Zr,t))!=null&&t.length){n=Pu(e,n);for(let i=0;i<t.length;i++)xc(e.g,t[i]);Lu(e,n)}})),Vr=Pn((function(e,t,n){return e.h===0&&(Ln(t,n,(e=_s(e.g))===0?void 0:e),!0)}),Lm),Ge=Pn((function(e,t,n){return e.h===0&&(Ln(t,n,Cu(e.g)),!0)}),Dm),Co=Pn((function(e,t,n){return e.h===0&&(Ln(t,n,(e=Cu(e.g))===!1?void 0:e),!0)}),Dm),dn=jr((function(e,t,n){return e.h===2&&(Vo(t,n,H2,e=Iu(e)),!0)}),(function(e,t,n){if((t=Kr(Js,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&yc(i,s,qp(r))}})),Ss=Pn((function(e,t,n){return e.h===2&&(Ln(t,n,(e=Iu(e))===""?void 0:e),!0)}),Um),be=Pn((function(e,t,n){return e.h===2&&(Ln(t,n,Iu(e)),!0)}),Um),Q2=Tc((function(e,t,n,i,s){return e.h===2&&(Oo(e,Xu(t,i,n,!0),s),!0)}),Ac),tM=Tc((function(e,t,n,i,s){return e.h===2&&(Oo(e,Xu(t,i,n),s),!0)}),Ac);Ze=new xs((function(e,t,n,i,s){if(e.h!==2)return!1;i=Ks(void 0,i);let r=_e(t);Ii(r);let o=Jr(t,r,n,3);return r=_e(t),4&Be(o)&&(o=kn(o),Oe(o,-2079&(1|Be(o))),Re(t,r,n,o)),o.push(i),Oo(e,i,s),!0}),(function(e,t,n,i,s){if(Array.isArray(t))for(let r=0;r<t.length;r++)Ac(e,t[r],n,i,s)}),!0,!0);var Ee=Tc((function(e,t,n,i,s,r){if(e.h!==2)return!1;let o=_e(t);return Ii(o),(r=Wu(t,o,r))&&n!==r&&Re(t,o,r),Oo(e,t=Xu(t,i,n),s),!0}),Ac),Om=Pn((function(e,t,n){return e.h===2&&(Ln(t,n,am(e)),!0)}),Nm),eM=jr((function(e,t,n){return(e.h===0||e.h===2)&&(t=Jr(t,_e(t),n,2,!1),e.h==2?vc(e,vs,t):t.push(vs(e.g)),!0)}),(function(e,t,n){if((t=Kr(L2,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(ni(i,s,0),Bo(i.g,r))}})),Ci=Pn((function(e,t,n){return e.h===0&&(Ln(t,n,_s(e.g)),!0)}),(function(e,t,n){(t=Zr(t))!=null&&(t=parseInt(t,10),ni(e,n,0),xc(e.g,t))})),nM=jr((function(e,t,n){return(e.h===0||e.h===2)&&(t=Jr(t,_e(t),n,2,!1),e.h==2?vc(e,w2,t):t.push(_s(e.g)),!0)}),(function(e,t,n){if((t=Kr(Zr,t))!=null&&t.length){n=Pu(e,n);for(let i=0;i<t.length;i++)xc(e.g,t[i]);Lu(e,n)}})),cu=class{constructor(t,n){this.h=t,this.g=n,this.l=le,this.m=Ft,this.defaultValue=void 0}};function gi(e,t){return new cu(e,t)}function ws(e,t){return(n,i)=>{if(Ya.length){let r=Ya.pop();r.o(i),Gh(r.g,n,i),n=r}else n=new class{constructor(r,o){if(Zf.length){let a=Zf.pop();Gh(a,r,o),r=a}else r=new class{constructor(a,c){this.h=null,this.m=!1,this.g=this.l=this.j=0,Gh(this,a,c)}clear(){this.h=null,this.m=!1,this.g=this.l=this.j=0,this.ca=!1}}(r,o);this.g=r,this.l=this.g.g,this.h=this.m=-1,this.o(o)}o({ia:r=!1}={}){this.ia=r}}(n,i);try{let r=new e,o=r.s;qu(t)(o,n);var s=r}finally{n.g.clear(),n.m=-1,n.h=-1,100>Ya.length&&Ya.push(n)}return s}}function Cc(e){return function(){let t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let o=this.g;return this.g=[],o}}}};Im(this.s,t,wc(e)),kr(t,t.g.end());let n=new Uint8Array(t.h),i=t.l,s=i.length,r=0;for(let o=0;o<s;o++){let a=i[o];n.set(a,r),r+=a.length}return t.l=[n],n}}var dp=class extends At{constructor(e){super(e)}},Bm=[0,Ss,Pn((function(e,t,n){return e.h===2&&(Ln(t,n,(e=am(e))===js()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof At){let i=t.Qa;return void(i&&(t=i(t),t!=null&&yc(e,n,bu(t).buffer)))}if(Array.isArray(t))return}Nm(e,t,n)}))],iM=[0,be],km=[0,ke,Ci,Ge,-1,Rc,Ci,-1],sM=[0,Ge,-1],zm=class extends At{constructor(){super()}};zm.B=[6];var Vm=[0,Ge,be,Ge,Ci,-1,nM,be,-1,sM,Ci],Hm=[0,be,-2],fp=class extends At{constructor(){super()}},Gm=[0],Wm=[0,ke,Ge,-4],zn=class extends At{constructor(e){super(e,2)}},Ue={},rM=[-2,Ue,Ge];Ue[336783863]=[0,be,Ge,-1,ke,[0,[1,2,3,4,5,6],Ee,Gm,Ee,Vm,Ee,Hm,Ee,Wm,Ee,km,Ee,[0,be]],iM,Ge,[0,[1,3],[2,4],Ee,[0,Rc],-1,Ee,[0,dn],-1,Ze,[0,be,-1]],be];var oM=[0,Ss,Co],Xm=[0,Yh,-1,Co,-3,Yh,Rc,Ss,Vr,Yh,-1,Co,Vr,Co,-2,Ss],Ho=[-1,{}],qm=[0,be,1,Ho],Ym=[0,be,dn,Ho];function Vn(e,t){ru(e,2,$r(t),"")}function Te(e,t){Vo(e.s,3,zo,t)}function re(e,t){Vo(e.s,4,zo,t)}var fn=class extends At{constructor(e){super(e,500)}o(e){return Ft(this,0,7,e)}};fn.B=[3,4,5,6,8,13,17,1005];var aM=[-500,Ss,-1,dn,-3,rM,Ze,Bm,Vr,-1,qm,Ym,Ze,oM,Ss,Xm,Vr,dn,987,dn],cM=[0,Ss,-1,Ho],lM=[-500,be,-1,[-1,{}],998,be],hM=[-500,be,dn,-1,[-2,{},Ge],997,dn,-1],uM=[-500,be,dn,Ho,998,dn];function Hn(e,t){pc(e,1,fn,t)}function Ce(e,t){Vo(e.s,10,zo,t)}function de(e,t){Vo(e.s,15,zo,t)}var bn=class extends At{constructor(e){super(e,500)}o(e){return Ft(this,0,1001,e)}};bn.B=[1,6,7,9,10,15,16,17,14,1002];var Zm=[-500,Ze,aM,4,Ze,lM,Ze,hM,Vr,Ze,uM,dn,Vr,qm,Ym,Ze,cM,dn,-2,Xm,Ss,-1,Co,979,Ho,Ze,Bm],dM=ws(bn,Zm);bn.prototype.g=Cc(Zm);var fM=[0,Ze,[0,ke,-2]],pM=class extends At{constructor(e){super(e)}},mM=[0,ke,Qe,be,-1],Ju=class extends At{constructor(e){super(e)}g(){return ji(this,pM,1)}};Ju.B=[1];var $m=[0,Ze,mM],Ic=ws(Ju,$m),gM=[0,ke,Qe],_M=[0,ke,-1,fM],vM=class extends At{constructor(e){super(e)}},xM=[0,ke,-3],yM=[0,Qe,-3],MM=class extends At{constructor(e){super(e)}},SM=[0,Qe,-1,be,Qe],tc=class extends At{constructor(e){super(e)}h(){return le(this,vM,2)}g(){return ji(this,MM,5)}};tc.B=[5];var bM=[0,Ci,xM,yM,_M,Ze,SM],Jm=class extends At{constructor(e){super(e)}};Jm.B=[1,2,3,8,9];var Km=ws(Jm,[0,dn,Rc,$u,bM,be,-1,Ms,Ze,gM,dn,Ms]),jm=class extends At{constructor(e){super(e)}},EM=[0,Qe,-4],Qm=class extends At{constructor(e){super(e)}};Qm.B=[1];var Or=ws(Qm,[0,Ze,EM]),tg=class extends At{constructor(e){super(e)}},wM=[0,Qe,-4],eg=class extends At{constructor(e){super(e)}};eg.B=[1];var Go=ws(eg,[0,Ze,wM]),ng=class extends At{constructor(e){super(e)}};ng.B=[3];var TM=[0,ke,-1,$u,Ci],ig=class extends At{constructor(){super()}};ig.prototype.g=Cc([0,Qe,-4,Ms]);var AM=class extends At{constructor(e){super(e)}},RM=[0,1,ke,be,$m],sg=class extends At{constructor(e){super(e)}};sg.B=[1];var CM=ws(sg,[0,Ze,RM,Ms]),lu=class extends At{constructor(e){super(e)}};lu.B=[1];var IM=class extends At{constructor(e){super(e)}qa(){let e=vm(this);return e??js()}},PM=class extends At{constructor(e){super(e)}},rg=[1,2],LM=[0,rg,Ee,[0,$u],Ee,[0,Om],ke,be],og=class extends At{constructor(e){super(e)}};og.B=[1];var DM=ws(og,[0,Ze,LM,Ms]),Pc=class extends At{constructor(e){super(e)}};Pc.B=[4,5];var ag=[0,be,ke,Qe,dn,-1],pp=class extends At{constructor(e){super(e)}},UM=[0,Ge,-1],mp=class extends At{constructor(e){super(e)}},ec=[1,2,3,4,5],mc=class extends At{constructor(e){super(e)}g(){return vm(this)!=null}h(){return Js(ys(this,2))!=null}},cg=[0,Om,be,[0,ke,Ms,-1],[0,j2,Ms]],Ne=class extends At{constructor(e){super(e)}g(){return fm(ys(this,2))??!1}},We=[0,cg,Ge,[0,ec,Ee,Wm,Ee,Vm,Ee,km,Ee,Gm,Ee,Hm],Ci],Lc=class extends At{constructor(e){super(e)}},Ku=[0,We,Qe,-1,ke],NM=gi(502141897,Lc);Ue[502141897]=Ku;var lg=[0,cg];Ue[512499200]=lg;var hg=[0,lg];Ue[515723506]=hg;var FM=ws(class extends At{constructor(e){super(e)}},[0,[0,Ci,-1,K2,eM],TM]),ug=[0,We];Ue[508981768]=ug;var dg=class extends At{constructor(e){super(e)}},ju=[0,We,Qe,ug,Ge],fg=class extends At{constructor(e){super(e)}},pg=[0,We,Ku,ju,Qe,hg];Ue[508968149]=ju;var OM=gi(508968150,fg);Ue[508968150]=pg;var mg=class extends At{constructor(e){super(e)}},BM=gi(513916220,mg);Ue[513916220]=[0,We,pg,ke];var Nr=class extends At{constructor(e){super(e)}h(){return le(this,Pc,2)}g(){we(this,2)}},gg=[0,We,ag];Ue[478825465]=gg;var _g=[0,We];Ue[478825422]=_g;var kM=class extends At{constructor(e){super(e)}},vg=[0,We,_g,gg,-1],xg=class extends At{constructor(e){super(e)}},yg=[0,We,Qe,ke],Qu=class extends At{constructor(e){super(e)}},td=[0,We,Qe],ed=class extends At{constructor(e){super(e)}},Mg=[0,We,yg,td,Qe],Sg=class extends At{constructor(e){super(e)}},zM=[0,We,Mg,vg];Ue[463370452]=vg,Ue[464864288]=yg,Ue[474472470]=td;var VM=gi(462713202,ed);Ue[462713202]=Mg;var HM=gi(479097054,Sg);Ue[479097054]=zM;var GM=class extends At{constructor(e){super(e)}},WM=[0,We],bg=class extends At{constructor(e){super(e)}},nd=[0,We,Qe,-1,ke];Ue[514774813]=nd;var Eg=class extends At{constructor(e){super(e)}},id=[0,We,Qe,Ge];Ue[518928384]=id;var wg=class extends At{constructor(){super()}};wg.prototype.g=Cc([0,We,td,WM,Ku,ju,nd,id]);var Tg=class extends At{constructor(e){super(e)}},XM=gi(456383383,Tg);Ue[456383383]=[0,We,ag];var Ag=class extends At{constructor(e){super(e)}},qM=gi(476348187,Ag);Ue[476348187]=[0,We,UM];var Rg=class extends At{constructor(e){super(e)}},Cg=[0,Ci,-1],hu=class extends At{constructor(e){super(e)}};hu.B=[3];var YM=gi(458105876,class extends At{constructor(e){super(e)}g(){var e=this.s;let t=_e(e);var n=2&t;return e=(function(i,s,r){var o=hu;let a=2&s,c=!1;if(r==null){if(a)return op();r=[]}else if(r.constructor===ei){if((2&r.N)==0||a)return r;r=r.Y()}else Array.isArray(r)?c=!!(2&Be(r)):r=[];if(a){if(!r.length)return op();c||(c=!0,Yr(r))}else c&&(c=!1,r=Mm(r));return c||(64&Be(r)?ac(r,32):32&s&&Du(r,32)),Re(i,s,2,o=new ei(r,o,D2,void 0),!1),o})(e,t,Pi(e,t,2)),e==null||!n&&hu&&(e.ta=!0),n=e}});Ue[458105876]=[0,Cg,J2,[!0,Ms,[0,be,-1,dn]]];var sd=class extends At{constructor(e){super(e)}},Ig=gi(458105758,sd);Ue[458105758]=[0,We,be,Cg];var rd=class extends At{constructor(e){super(e)}};rd.B=[5,6];var ZM=gi(443442058,rd);Ue[443442058]=[0,We,be,ke,Qe,dn,-1];var Pg=class extends At{constructor(e){super(e)}},$M=gi(516587230,Pg);function uu(e,t){return t=t?t.clone():new Pc,e.displayNamesLocale!==void 0?we(t,1,$r(e.displayNamesLocale)):e.displayNamesLocale===void 0&&we(t,1),e.maxResults!==void 0?Ri(t,2,e.maxResults):"maxResults"in e&&we(t,2),e.scoreThreshold!==void 0?It(t,3,e.scoreThreshold):"scoreThreshold"in e&&we(t,3),e.categoryAllowlist!==void 0?fc(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&we(t,4),e.categoryDenylist!==void 0?fc(t,5,e.categoryDenylist):"categoryDenylist"in e&&we(t,5),t}function od(e,t=-1,n=""){return{categories:e.map((i=>({index:pi(ti(i,1),0)??-1,score:He(i,2)??0,categoryName:Ai(i,3)??"",displayName:Ai(i,4)??""}))),headIndex:t,headName:n}}function Lg(e){var t=Fr(e,3,Es),n=Fr(e,2,Zr),i=Fr(e,1,Js),s=Fr(e,9,Js);let r={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)r.categories.push({score:t[o],index:n[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((t=le(e,tc,4)?.h())&&(r.boundingBox={originX:ti(t,1)??0,originY:ti(t,2)??0,width:ti(t,3)??0,height:ti(t,4)??0,angle:0}),le(e,tc,4)?.g().length)for(let o of le(e,tc,4).g())r.keypoints.push({x:ja(o,1)??0,y:ja(o,2)??0,score:ja(o,4)??0,label:Js(ys(o,3))??""});return r}function Dc(e){let t=[];for(let n of ji(e,tg,1))t.push({x:He(n,1)??0,y:He(n,2)??0,z:He(n,3)??0,visibility:He(n,4)??0});return t}function Io(e){let t=[];for(let n of ji(e,jm,1))t.push({x:He(n,1)??0,y:He(n,2)??0,z:He(n,3)??0,visibility:He(n,4)??0});return t}function gp(e){return Array.from(e,(t=>127<t?t-256:t))}function _p(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(0>=i||0>=s)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}var Za;Ue[516587230]=[0,We,nd,id,Qe];var JM=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function Dg(){if(Za===void 0)try{await WebAssembly.instantiate(JM),Za=!0}catch{Za=!1}return Za}async function yo(e,t=""){let n=await Dg()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${t}/${e}_${n}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var ps=class{};function Ug(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&1<=e.length&&17<=Number(e[1])))}async function vp(e){if(typeof importScripts!="function"){let t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}importScripts(e.toString())}function Ng(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function Pt(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function xp(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);let[i,s]=Ng(t);return!e.l||i===e.i.canvas.width&&s===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=s),[i,s]}function yp(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.i.stringToNewUTF8(t[s]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(let s of i)e.i._free(s);e.i._free(t)}function Si(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function fs(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(s,r,o)=>{r?(n(i,o),i=[]):i.push(s)}}ps.forVisionTasks=function(e){return yo("vision",e)},ps.forTextTasks=function(e){return yo("text",e)},ps.forGenAiExperimentalTasks=function(e){return yo("genai_experimental",e)},ps.forGenAiTasks=function(e){return yo("genai",e)},ps.forAudioTasks=function(e){return yo("audio",e)},ps.isSimdSupported=function(){return Dg()};async function KM(e,t,n,i){return e=await(async(s,r,o,a,c)=>{if(r&&await vp(r),!self.ModuleFactory||o&&(await vp(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&c&&((r=self.Module).locateFile=c.locateFile,c.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=c.mainScriptUrlOrBlob)),c=await self.ModuleFactory(self.Module||c),self.ModuleFactory=self.Module=void 0,new s(c,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await e.o(i),e}function Zh(e,t){let n=le(e.baseOptions,mc,1)||new mc;typeof t=="string"?(we(n,2,$r(t)),we(n,1)):t instanceof Uint8Array&&(we(n,1,Fu(t,!1,!1)),we(n,2)),Ft(e.baseOptions,0,1,n)}function Mp(e){try{let t=e.K.length;if(t===1)throw Error(e.K[0].message);if(1<t)throw Error("Encountered multiple errors: "+e.K.map((n=>n.message)).join(", "))}finally{e.K=[]}}function Mt(e,t){e.J=Math.max(e.J,t)}function Uc(e,t){e.C=new fn,Vn(e.C,"PassThroughCalculator"),Te(e.C,"free_memory"),re(e.C,"free_memory_unused_out"),Ce(t,"free_memory"),Hn(t,e.C)}function Hr(e,t){Te(e.C,t),re(e.C,t+"_unused_out")}function Nc(e){e.g.addBoolToStream(!0,"free_memory",e.J)}var nc=class{constructor(e){this.g=e,this.K=[],this.J=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){if(t){let n=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(le(this.baseOptions,mc,1)?.g()||le(this.baseOptions,mc,1)?.h()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=le(i.baseOptions,mp,3);if(!r){var o=r=new mp,a=new fp;To(o,4,ec,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new zm,To(s,2,ec,o)):(s=r,o=new fp,To(s,4,ec,o))),Ft(i.baseOptions,0,3,r)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),Zh(this,"/model.dat"),this.m(),this.L()}));if(n.modelAssetBuffer instanceof Uint8Array)Zh(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){let s=[];for(var r=0;;){let{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(let o of s)i.set(o,r),r+=o.length;return i})(n.modelAssetBuffer).then((i=>{Zh(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}fa(){let e;if(this.g.fa((t=>{e=dM(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.K.push(Error(i))})),this.g.Ma(),this.g.setGraph(e,t),this.C=void 0,Mp(this)}finishProcessing(){this.g.finishProcessing(),Mp(this)}close(){this.C=void 0,this.g.closeGraph()}};function Sn(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}nc.prototype.close=nc.prototype.close,(function(e,t){e=e.split(".");var n,i=No;for((e[0]in i)||i.execScript===void 0||i.execScript("var "+e[0]);e.length&&(n=e.shift());)e.length||t===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=t})("TaskRunner",nc);var du=class{constructor(t,n,i,s){this.g=t,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};function Sp(e,t,n){let i=e.g;if(n=Sn(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function bp(e,t){let n=e.g,i=Sn(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);let s=Sn(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.K),n.vertexAttribPointer(e.K,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);let r=Sn(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.J),n.vertexAttribPointer(e.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new du(n,i,s,r)}function ad(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function Wo(e,t,n,i){return ad(e,t),e.h||(e.m(),e.D()),n?(e.v||(e.v=bp(e,!0)),n=e.v):(e.A||(e.A=bp(e,!1)),n=e.A),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function bs(e,t,n){return ad(e,t),e=Sn(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function Fc(e,t,n){ad(e,t),e.u||(e.u=Sn(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.u),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function cd(e){e.g?.bindFramebuffer(e.g.FRAMEBUFFER,null)}var Qr=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let e=this.g;if(this.h=Sn(e.createProgram(),"Failed to create WebGL program"),this.ba=Sp(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.aa=Sp(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.K=e.getAttribLocation(this.h,"aVertex"),this.J=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){let e=this.g;e.deleteProgram(this.h),e.deleteShader(this.ba),e.deleteShader(this.aa)}this.u&&this.g.deleteFramebuffer(this.u),this.A&&this.A.close(),this.v&&this.v.close()}},jM=class extends Qr{H(){return`
  precision mediump float;
  uniform sampler2D backgroundTexture;
  uniform sampler2D maskTexture;
  uniform sampler2D colorMappingTexture;
  varying vec2 vTex;
  void main() {
    vec4 backgroundColor = texture2D(backgroundTexture, vTex);
    float category = texture2D(maskTexture, vTex).r;
    vec4 categoryColor = texture2D(colorMappingTexture, vec2(category, 0.0));
    gl_FragColor = mix(backgroundColor, categoryColor, categoryColor.a);
  }
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.C=bs(this,e,e.LINEAR),e.activeTexture(e.TEXTURE2),this.j=bs(this,e,e.NEAREST)}m(){super.m();let e=this.g;this.M=Sn(e.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.V=Sn(e.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.L=Sn(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.L,0),e.uniform1i(this.M,1),e.uniform1i(this.V,2)}close(){this.C&&this.g.deleteTexture(this.C),this.j&&this.g.deleteTexture(this.j),super.close()}},QM=class extends Qr{H(){return`
  precision mediump float;
  uniform sampler2D maskTexture;
  uniform sampler2D defaultTexture;
  uniform sampler2D overlayTexture;
  varying vec2 vTex;
  void main() {
    float confidence = texture2D(maskTexture, vTex).r;
    vec4 defaultColor = texture2D(defaultTexture, vTex);
    vec4 overlayColor = texture2D(overlayTexture, vTex);
    // Apply the alpha from the overlay and merge in the default color
    overlayColor = mix(defaultColor, overlayColor, overlayColor.a);
    gl_FragColor = mix(defaultColor, overlayColor, confidence);
  }
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.j=bs(this,e),e.activeTexture(e.TEXTURE2),this.C=bs(this,e)}m(){super.m();let e=this.g;this.L=Sn(e.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.M=Sn(e.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.I=Sn(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.I,0),e.uniform1i(this.L,1),e.uniform1i(this.M,2)}close(){this.j&&this.g.deleteTexture(this.j),this.C&&this.g.deleteTexture(this.C),super.close()}};function $i(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function fu(e){var t=$i(e,1);if(!t){if(t=$i(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);let i=Gr(e);var n=ld(e);if(Fc(n,i,Fg(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function Fg(e){let t=$i(e,2);if(!t){let n=Gr(e);t=Bg(e);let i=fu(e),s=Og(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),pu(e)}return t}function Gr(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=Sn(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function Og(e){if(e=Gr(e),!$a)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))$a=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");$a=e.R16F}return $a}function ld(e){return e.l||(e.l=new Qr),e.l}function Bg(e){let t=Gr(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=$i(e,2);return n||(n=bs(ld(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function pu(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var $a,je=class{constructor(e,t,n,i,s,r,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--Ep===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Ha(){return!!$i(this,0)}la(){return!!$i(this,1)}R(){return!!$i(this,2)}ka(){return(t=$i(e=this,0))||(t=fu(e),t=new Uint8Array(t.map((n=>255*n))),e.g.push(t)),t;var e,t}ja(){return fu(this)}O(){return Fg(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let i=Gr(this),s=ld(this);i.activeTexture(i.TEXTURE1),n=bs(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=Og(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Fc(s,i,n),Wo(s,i,!1,(()=>{Bg(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),pu(this)})),cd(s),pu(this)}}e.push(n)}return new je(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Gr(this).deleteTexture($i(this,2)),Ep=-1}};je.prototype.close=je.prototype.close,je.prototype.clone=je.prototype.clone,je.prototype.getAsWebGLTexture=je.prototype.O,je.prototype.getAsFloat32Array=je.prototype.ja,je.prototype.getAsUint8Array=je.prototype.ka,je.prototype.hasWebGLTexture=je.prototype.R,je.prototype.hasFloat32Array=je.prototype.la,je.prototype.hasUint8Array=je.prototype.Ha;var Ep=250,t3={color:"white",lineWidth:4,radius:6};function $h(e){return{...t3,fillColor:(e=e||{}).color,...e}}function Zi(e,t){return e instanceof Function?e(t):e}function wp(e,t,n){return Math.max(Math.min(t,n),Math.min(Math.max(t,n),e))}function Mo(e){if(!e.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return e.l}function Uo(e){if(!e.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return e.j}function Tp(e,t,n){if(t.R())n(t.O());else{let i=t.la()?t.ja():t.ka();e.m=e.m??new Qr;let s=Uo(e);n((e=new je([i],t.m,!1,s.canvas,e.m,t.width,t.height)).O()),e.close()}}function Ap(e,t,n,i){let s=(function(a){return a.g||(a.g=new jM),a.g})(e),r=Uo(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;Wo(s,r,!0,(()=>{(function(c,l,h,u){let d=c.g;if(d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,l),d.activeTexture(d.TEXTURE1),d.bindTexture(d.TEXTURE_2D,c.C),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,h),c.I&&(function(p,g){if(p!==g)return!1;p=p.entries(),g=g.entries();for(let[m,f]of p){p=m;let w=f;var x=g.next();if(x.done)return!1;let[E,S]=x.value;if(x=S,p!==E||w[0]!==x[0]||w[1]!==x[1]||w[2]!==x[2]||w[3]!==x[3])return!1}return!!g.next().done})(c.I,u))d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,c.j);else{c.I=u;let p=Array(1024).fill(0);u.forEach(((g,x)=>{if(g.length!==4)throw Error(`Color at index ${x} is not a four-channel value.`);p[4*x]=g[0],p[4*x+1]=g[1],p[4*x+2]=g[2],p[4*x+3]=g[3]})),d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,c.j),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,256,1,0,d.RGBA,d.UNSIGNED_BYTE,new Uint8Array(p))}})(s,t,o,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);let a=s.g;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null)}))}function Rp(e,t,n,i){let s=Uo(e),r=(function(c){return c.h||(c.h=new QM),c.h})(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,a=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;Wo(r,s,!0,(()=>{var c=r.g;c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,t),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,r.j),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,o),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,r.C),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,a),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(c=r.g).activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,null)}))}var Rn=class{constructor(e,t){e instanceof CanvasRenderingContext2D||e instanceof OffscreenCanvasRenderingContext2D?(this.l=e,this.j=t):this.j=e}Aa(e,t){if(e){var n=Mo(this);t=$h(t),n.save();var i=n.canvas,s=0;for(let r of e)n.fillStyle=Zi(t.fillColor,{index:s,from:r}),n.strokeStyle=Zi(t.color,{index:s,from:r}),n.lineWidth=Zi(t.lineWidth,{index:s,from:r}),(e=new Path2D).arc(r.x*i.width,r.y*i.height,Zi(t.radius,{index:s,from:r}),0,2*Math.PI),n.fill(e),n.stroke(e),++s;n.restore()}}za(e,t,n){if(e&&t){var i=Mo(this);n=$h(n),i.save();var s=i.canvas,r=0;for(let o of t){i.beginPath(),t=e[o.start];let a=e[o.end];t&&a&&(i.strokeStyle=Zi(n.color,{index:r,from:t,to:a}),i.lineWidth=Zi(n.lineWidth,{index:r,from:t,to:a}),i.moveTo(t.x*s.width,t.y*s.height),i.lineTo(a.x*s.width,a.y*s.height)),++r,i.stroke()}i.restore()}}wa(e,t){let n=Mo(this);t=$h(t),n.save(),n.beginPath(),n.lineWidth=Zi(t.lineWidth,{}),n.strokeStyle=Zi(t.color,{}),n.fillStyle=Zi(t.fillColor,{}),n.moveTo(e.originX,e.originY),n.lineTo(e.originX+e.width,e.originY),n.lineTo(e.originX+e.width,e.originY+e.height),n.lineTo(e.originX,e.originY+e.height),n.lineTo(e.originX,e.originY),n.stroke(),n.fill(),n.restore()}xa(e,t,n=[0,0,0,255]){this.l?(function(i,s,r,o){let a=Uo(i);Tp(i,s,(c=>{Ap(i,c,r,o),(c=Mo(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,e,n,t):Ap(this,e.O(),n,t)}ya(e,t,n){this.l?(function(i,s,r,o){let a=Uo(i);Tp(i,s,(c=>{Rp(i,c,r,o),(c=Mo(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,e,t,n):Rp(this,e.O(),t,n)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};function wi(e,t){switch(t){case 0:return e.g.find((n=>n instanceof ImageData));case 1:return e.g.find((n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function kg(e){var t=wi(e,0);if(!t){t=Wr(e);let n=Oc(e),i=new Uint8Array(e.width*e.height*4);Fc(n,t,ic(e)),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,i),cd(n),t=new ImageData(new Uint8ClampedArray(i.buffer),e.width,e.height),e.g.push(t)}return t}function ic(e){let t=wi(e,2);if(!t){let n=Wr(e);t=sc(e);let i=wi(e,1)||kg(e);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),bo(e)}return t}function Wr(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when iniitializing the image.");return e.h||(e.h=Sn(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function Oc(e){return e.l||(e.l=new Qr),e.l}function sc(e){let t=Wr(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=wi(e,2);return n||(n=bs(Oc(e),t),e.g.push(n),e.m=!0),t.bindTexture(t.TEXTURE_2D,n),n}function bo(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}function Cp(e){let t=Wr(e);return Wo(Oc(e),t,!0,(()=>(function(n,i){let s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();let r=s.width,o=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=o,n})(e,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(e.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return e.canvas.transferToImageBitmap()}))))}Rn.prototype.close=Rn.prototype.close,Rn.prototype.drawConfidenceMask=Rn.prototype.ya,Rn.prototype.drawCategoryMask=Rn.prototype.xa,Rn.prototype.drawBoundingBox=Rn.prototype.wa,Rn.prototype.drawConnectors=Rn.prototype.za,Rn.prototype.drawLandmarks=Rn.prototype.Aa,Rn.lerp=function(e,t,n,i,s){return wp(i*(1-(e-t)/(n-t))+s*(1-(n-e)/(n-t)),i,s)},Rn.clamp=wp;var nn=class{constructor(e,t,n,i,s,r,o){this.g=e,this.j=t,this.m=n,this.canvas=i,this.l=s,this.width=r,this.height=o,(this.j||this.m)&&--Ip===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ga(){return!!wi(this,0)}ma(){return!!wi(this,1)}R(){return!!wi(this,2)}Ea(){return kg(this)}Da(){var e=wi(this,1);return e||(ic(this),sc(this),e=Cp(this),bo(this),this.g.push(e),this.j=!0),e}O(){return ic(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof ImageData)n=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let i=Wr(this),s=Oc(this);i.activeTexture(i.TEXTURE1),n=bs(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),Fc(s,i,n),Wo(s,i,!1,(()=>{sc(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),bo(this)})),cd(s),bo(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);ic(this),sc(this),n=Cp(this),bo(this)}e.push(n)}return new nn(e,this.ma(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&wi(this,1).close(),this.m&&Wr(this).deleteTexture(wi(this,2)),Ip=-1}};nn.prototype.close=nn.prototype.close,nn.prototype.clone=nn.prototype.clone,nn.prototype.getAsWebGLTexture=nn.prototype.O,nn.prototype.getAsImageBitmap=nn.prototype.Da,nn.prototype.getAsImageData=nn.prototype.Ea,nn.prototype.hasWebGLTexture=nn.prototype.R,nn.prototype.hasImageBitmap=nn.prototype.ma,nn.prototype.hasImageData=nn.prototype.Ga;var Ip=250;function _i(...e){return e.map((([t,n])=>({start:t,end:n})))}var e3=(function(e){return class extends e{Ma(){this.i._registerModelResourcesGraphService()}}})((Pp=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:Ug()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){let t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){let n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Pt(this,i||"input_audio",(r=>{Pt(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,e,t,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}fa(e){Si(this,"__graph_config__",(t=>{e(t)})),Pt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){let r=4*e.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(e,this.g/4),Pt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,s)}))}addGpuBufferToStream(e,t,n){Pt(this,t,(i=>{let[s,r]=xp(this,e,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(e,t,n){Pt(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){Pt(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){Pt(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){Pt(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){Pt(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){Pt(this,t,(i=>{Pt(this,e,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(e,t,n){Pt(this,t,(i=>{yp(this,Object.keys(e),(s=>{yp(this,Object.values(e),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){Pt(this,n,(s=>{Pt(this,t,(r=>{let o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){Pt(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){Pt(this,t,(i=>{let s=this.i._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of e)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(e,t,n){Pt(this,t,(i=>{let s=this.i._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of e)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(e,t,n){Pt(this,t,(i=>{let s=this.i._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of e)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(e,t,n){Pt(this,t,(i=>{let s=this.i._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of e)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(e,t,n){Pt(this,t,(i=>{let s=this.i._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of e)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(e,t,n){Pt(this,t,(i=>{let s=this.i._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of e)Pt(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(e,t){Pt(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){Pt(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){Pt(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){Pt(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){Pt(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){Pt(this,t,(n=>{Pt(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){Pt(this,n,(i=>{Pt(this,t,(s=>{let r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(e,t){Pt(this,t,(n=>{let i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of e)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){Pt(this,t,(n=>{let i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of e)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){Pt(this,t,(n=>{let i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of e)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){Pt(this,t,(n=>{let i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of e)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){Pt(this,t,(n=>{let i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of e)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){Pt(this,t,(n=>{let i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of e)Pt(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){Si(this,e,t),Pt(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){fs(this,e,t),Pt(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){Si(this,e,t),Pt(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){fs(this,e,t),Pt(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){Si(this,e,t),Pt(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){fs(this,e,t),Pt(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){Si(this,e,t),Pt(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){fs(this,e,t),Pt(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){Si(this,e,t),Pt(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){fs(this,e,t),Pt(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){Si(this,e,t),Pt(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){fs(this,e,t),Pt(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){Si(this,e,t),Pt(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){fs(this,e,t),Pt(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Si(this,e,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),Pt(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Pp{get ha(){return this.i}sa(e,t,n){Pt(this,t,(i=>{let[s,r]=xp(this,e,i);this.ha._addBoundTextureAsImageToStream(i,s,r,n)}))}W(e,t){Si(this,e,t),Pt(this,e,(n=>{this.ha._attachImageListener(n)}))}da(e,t){fs(this,e,t),Pt(this,e,(n=>{this.ha._attachImageVectorListener(n)}))}})),Pp,ii=class extends e3{};async function ee(e,t,n){return(async function(i,s,r,o){return KM(i,s,r,o)})(e,n.canvas??(Ug()?void 0:document.createElement("canvas")),t,n)}function zg(e,t,n,i){if(e.V){let r=new ig;if(n?.regionOfInterest){if(!e.ra)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(0>s.left||0>s.top||1<s.right||1<s.bottom)throw Error("Expected RectF values to be in [0,1].");It(r,1,(s.left+s.right)/2),It(r,2,(s.top+s.bottom)/2),It(r,4,s.right-s.left),It(r,3,s.bottom-s.top)}else It(r,1,.5),It(r,2,.5),It(r,4,1),It(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(It(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[o,a]=Ng(t);n=He(r,3)*a/o,s=He(r,4)*o/a,It(r,4,n),It(r,3,s)}}e.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",e.V,i)}e.g.sa(t,e.ba,i??performance.now()),e.finishProcessing()}function si(e,t,n){if(e.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");zg(e,t,n,e.J+1)}function Li(e,t,n,i){if(!e.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");zg(e,t,n,i)}function Xr(e,t,n,i){var s=t.data;let r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return e=new je([s],n,!1,e.g.i.canvas,e.M,r,t),i?e.clone():e}var In=class extends nc{constructor(e,t,n,i){super(e),this.g=e,this.ba=t,this.V=n,this.ra=i,this.M=new Qr}l(e,t=!0){if("runningMode"in e&&Do(this.baseOptions,2,!!e.runningMode&&e.runningMode!=="IMAGE"),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.M.close(),super.close()}};In.prototype.close=In.prototype.close;var Jn=class extends In{constructor(e,t){super(new ii(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Ft(e=this.h=new Lc,0,1,t=new Ne),It(this.h,2,.5),It(this.h,3,.3)}get baseOptions(){return le(this.h,Ne,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&It(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&It(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}F(e,t){return this.j={detections:[]},si(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},Li(this,e,n,t),this.j}m(){var e=new bn;Ce(e,"image_in"),Ce(e,"norm_rect_in"),de(e,"detections");let t=new zn;mi(t,NM,this.h);let n=new fn;Vn(n,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Te(n,"IMAGE:image_in"),Te(n,"NORM_RECT:norm_rect_in"),re(n,"DETECTIONS:detections"),n.o(t),Hn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=Km(r),this.j.detections.push(Lg(i));Mt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Mt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Jn.prototype.detectForVideo=Jn.prototype.G,Jn.prototype.detect=Jn.prototype.F,Jn.prototype.setOptions=Jn.prototype.o,Jn.createFromModelPath=async function(e,t){return ee(Jn,e,{baseOptions:{modelAssetPath:t}})},Jn.createFromModelBuffer=function(e,t){return ee(Jn,e,{baseOptions:{modelAssetBuffer:t}})},Jn.createFromOptions=function(e,t){return ee(Jn,e,t)};var hd=_i([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),ud=_i([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),dd=_i([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),Vg=_i([474,475],[475,476],[476,477],[477,474]),fd=_i([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),pd=_i([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Hg=_i([469,470],[470,471],[471,472],[472,469]),md=_i([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),Gg=[...hd,...ud,...dd,...fd,...pd,...md],Wg=_i([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Lp(e){e.u={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var De=class extends In{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.u={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Ft(e=this.h=new fg,0,1,t=new Ne),this.H=new dg,Ft(this.h,0,3,this.H),this.j=new Lc,Ft(this.h,0,2,this.j),Ri(this.j,4,1),It(this.j,2,.5),It(this.H,2,.5),It(this.h,4,.5)}get baseOptions(){return le(this.h,Ne,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return"numFaces"in e&&Ri(this.j,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&It(this.j,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&It(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&It(this.H,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}F(e,t){return Lp(this),si(this,e,t),this.u}G(e,t,n){return Lp(this),Li(this,e,n,t),this.u}m(){var e=new bn;Ce(e,"image_in"),Ce(e,"norm_rect"),de(e,"face_landmarks");let t=new zn;mi(t,OM,this.h);let n=new fn;Vn(n,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Te(n,"IMAGE:image_in"),Te(n,"NORM_RECT:norm_rect"),re(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),Hn(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(let r of i)i=Go(r),this.u.faceLandmarks.push(Dc(i));Mt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{Mt(this,i)})),this.outputFaceBlendshapes&&(de(e,"blendshapes"),re(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=Ic(r),this.u.faceBlendshapes.push(od(i.g()??[]));Mt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{Mt(this,i)}))),this.outputFacialTransformationMatrixes&&(de(e,"face_geometry"),re(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=le(FM(r),ng,2))&&this.u.facialTransformationMatrixes.push({rows:pi(ti(i,1),0)??0,columns:pi(ti(i,2),0)??0,data:Fr(i,3,Es).slice()??[]});Mt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{Mt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};De.prototype.detectForVideo=De.prototype.G,De.prototype.detect=De.prototype.F,De.prototype.setOptions=De.prototype.o,De.createFromModelPath=function(e,t){return ee(De,e,{baseOptions:{modelAssetPath:t}})},De.createFromModelBuffer=function(e,t){return ee(De,e,{baseOptions:{modelAssetBuffer:t}})},De.createFromOptions=function(e,t){return ee(De,e,t)},De.FACE_LANDMARKS_LIPS=hd,De.FACE_LANDMARKS_LEFT_EYE=ud,De.FACE_LANDMARKS_LEFT_EYEBROW=dd,De.FACE_LANDMARKS_LEFT_IRIS=Vg,De.FACE_LANDMARKS_RIGHT_EYE=fd,De.FACE_LANDMARKS_RIGHT_EYEBROW=pd,De.FACE_LANDMARKS_RIGHT_IRIS=Hg,De.FACE_LANDMARKS_FACE_OVAL=md,De.FACE_LANDMARKS_CONTOURS=Gg,De.FACE_LANDMARKS_TESSELATION=Wg;var bi=class extends In{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!0),Ft(e=this.j=new mg,0,1,t=new Ne)}get baseOptions(){return le(this.j,Ne,1)}set baseOptions(e){Ft(this.j,0,1,e)}o(e){return super.l(e)}Pa(e,t,n){let i=typeof t!="function"?t:{};if(this.h=typeof t=="function"?t:n,si(this,e,i??{}),!this.h)return this.u}m(){var e=new bn;Ce(e,"image_in"),Ce(e,"norm_rect"),de(e,"stylized_image");let t=new zn;mi(t,BM,this.j);let n=new fn;Vn(n,"mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph"),Te(n,"IMAGE:image_in"),Te(n,"NORM_RECT:norm_rect"),re(n,"STYLIZED_IMAGE:stylized_image"),n.o(t),Hn(e,n),this.g.W("stylized_image",((i,s)=>{var r=!this.h,o=i.data,a=i.width;let c=a*(i=i.height);if(o instanceof Uint8Array)if(o.length===3*c){let l=new Uint8ClampedArray(4*c);for(let h=0;h<c;++h)l[4*h]=o[3*h],l[4*h+1]=o[3*h+1],l[4*h+2]=o[3*h+2],l[4*h+3]=255;o=new ImageData(l,a,i)}else{if(o.length!==4*c)throw Error("Unsupported channel count: "+o.length/c);o=new ImageData(new Uint8ClampedArray(o.buffer,o.byteOffset,o.length),a,i)}else if(!(o instanceof WebGLTexture))throw Error(`Unsupported format: ${o.constructor.name}`);a=new nn([o],!1,!1,this.g.i.canvas,this.M,a,i),this.u=r=r?a.clone():a,this.h&&this.h(r),Mt(this,s)})),this.g.attachEmptyPacketListener("stylized_image",(i=>{this.u=null,this.h&&this.h(null),Mt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};bi.prototype.stylize=bi.prototype.Pa,bi.prototype.setOptions=bi.prototype.o,bi.createFromModelPath=function(e,t){return ee(bi,e,{baseOptions:{modelAssetPath:t}})},bi.createFromModelBuffer=function(e,t){return ee(bi,e,{baseOptions:{modelAssetBuffer:t}})},bi.createFromOptions=function(e,t){return ee(bi,e,t)};var gd=_i([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Dp(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function Up(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function Np(e,t=!0){let n=[];for(let s of e){var i=Ic(s);e=[];for(let r of i.g())i=t&&ti(r,1)!=null?pi(ti(r,1),0):-1,e.push({score:He(r,2)??0,index:i,categoryName:Ai(r,3)??"",displayName:Ai(r,4)??""});n.push(e)}return n}var Fn=class extends In{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ft(e=this.v=new Sg,0,1,t=new Ne),this.A=new ed,Ft(this.v,0,2,this.A),this.u=new Qu,Ft(this.A,0,3,this.u),this.h=new xg,Ft(this.A,0,2,this.h),this.j=new kM,Ft(this.v,0,3,this.j),It(this.h,2,.5),It(this.A,4,.5),It(this.u,2,.5)}get baseOptions(){return le(this.v,Ne,1)}set baseOptions(e){Ft(this.v,0,1,e)}o(e){if(Ri(this.h,3,e.numHands??1),"minHandDetectionConfidence"in e&&It(this.h,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&It(this.A,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&It(this.u,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new Nr,n=t,i=uu(e.cannedGesturesClassifierOptions,le(this.j,Nr,3)?.h());Ft(n,0,2,i),Ft(this.j,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&le(this.j,Nr,3)?.g();return e.customGesturesClassifierOptions?(Ft(n=t=new Nr,0,2,i=uu(e.customGesturesClassifierOptions,le(this.j,Nr,4)?.h())),Ft(this.j,0,4,t)):e.customGesturesClassifierOptions===void 0&&le(this.j,Nr,4)?.g(),this.l(e)}Ka(e,t){return Dp(this),si(this,e,t),Up(this)}La(e,t,n){return Dp(this),Li(this,e,n,t),Up(this)}m(){var e=new bn;Ce(e,"image_in"),Ce(e,"norm_rect"),de(e,"hand_gestures"),de(e,"hand_landmarks"),de(e,"world_hand_landmarks"),de(e,"handedness");let t=new zn;mi(t,HM,this.v);let n=new fn;Vn(n,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Te(n,"IMAGE:image_in"),Te(n,"NORM_RECT:norm_rect"),re(n,"HAND_GESTURES:hand_gestures"),re(n,"LANDMARKS:hand_landmarks"),re(n,"WORLD_LANDMARKS:world_hand_landmarks"),re(n,"HANDEDNESS:handedness"),n.o(t),Hn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i){i=Go(r);let o=[];for(let a of ji(i,tg,1))o.push({x:He(a,1)??0,y:He(a,2)??0,z:He(a,3)??0,visibility:He(a,4)??0});this.landmarks.push(o)}Mt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i){i=Or(r);let o=[];for(let a of ji(i,jm,1))o.push({x:He(a,1)??0,y:He(a,2)??0,z:He(a,3)??0,visibility:He(a,4)??0});this.worldLandmarks.push(o)}Mt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...Np(i,!1)),Mt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...Np(i)),Mt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Mt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function Fp(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}Fn.prototype.recognizeForVideo=Fn.prototype.La,Fn.prototype.recognize=Fn.prototype.Ka,Fn.prototype.setOptions=Fn.prototype.o,Fn.createFromModelPath=function(e,t){return ee(Fn,e,{baseOptions:{modelAssetPath:t}})},Fn.createFromModelBuffer=function(e,t){return ee(Fn,e,{baseOptions:{modelAssetBuffer:t}})},Fn.createFromOptions=function(e,t){return ee(Fn,e,t)},Fn.HAND_CONNECTIONS=gd;var Mn=class extends In{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ft(e=this.j=new ed,0,1,t=new Ne),this.u=new Qu,Ft(this.j,0,3,this.u),this.h=new xg,Ft(this.j,0,2,this.h),Ri(this.h,3,1),It(this.h,2,.5),It(this.u,2,.5),It(this.j,4,.5)}get baseOptions(){return le(this.j,Ne,1)}set baseOptions(e){Ft(this.j,0,1,e)}o(e){return"numHands"in e&&Ri(this.h,3,e.numHands??1),"minHandDetectionConfidence"in e&&It(this.h,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&It(this.j,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&It(this.u,2,e.minHandPresenceConfidence??.5),this.l(e)}F(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],si(this,e,t),Fp(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Li(this,e,n,t),Fp(this)}m(){var e=new bn;Ce(e,"image_in"),Ce(e,"norm_rect"),de(e,"hand_landmarks"),de(e,"world_hand_landmarks"),de(e,"handedness");let t=new zn;mi(t,VM,this.j);let n=new fn;Vn(n,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Te(n,"IMAGE:image_in"),Te(n,"NORM_RECT:norm_rect"),re(n,"LANDMARKS:hand_landmarks"),re(n,"WORLD_LANDMARKS:world_hand_landmarks"),re(n,"HANDEDNESS:handedness"),n.o(t),Hn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i)i=Go(r),this.landmarks.push(Dc(i));Mt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i)i=Or(r),this.worldLandmarks.push(Io(i));Mt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Mt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;let a=[];for(let c of i){i=Ic(c);let l=[];for(let h of i.g())l.push({score:He(h,2)??0,index:pi(ti(h,1),0)??-1,categoryName:Ai(h,3)??"",displayName:Ai(h,4)??""});a.push(l)}o.call(r,...a),Mt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Mt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Mn.prototype.detectForVideo=Mn.prototype.G,Mn.prototype.detect=Mn.prototype.F,Mn.prototype.setOptions=Mn.prototype.o,Mn.createFromModelPath=function(e,t){return ee(Mn,e,{baseOptions:{modelAssetPath:t}})},Mn.createFromModelBuffer=function(e,t){return ee(Mn,e,{baseOptions:{modelAssetBuffer:t}})},Mn.createFromOptions=function(e,t){return ee(Mn,e,t)},Mn.HAND_CONNECTIONS=gd;var Xg=_i([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function Op(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Bp(e){try{if(!e.I)return e.h;e.I(e.h)}finally{Nc(e)}}function Ja(e,t){e=Go(e),t.push(Dc(e))}var Le=class extends In{constructor(e,t){super(new ii(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Ft(e=this.A=new wg,0,1,t=new Ne),this.u=new Qu,Ft(this.A,0,2,this.u),this.aa=new GM,Ft(this.A,0,3,this.aa),this.j=new Lc,Ft(this.A,0,4,this.j),this.H=new dg,Ft(this.A,0,5,this.H),this.v=new bg,Ft(this.A,0,6,this.v),this.D=new Eg,Ft(this.A,0,7,this.D),It(this.j,2,.5),It(this.j,3,.3),It(this.H,2,.5),It(this.v,2,.5),It(this.v,3,.3),It(this.D,2,.5),It(this.u,2,.5)}get baseOptions(){return le(this.A,Ne,1)}set baseOptions(e){Ft(this.A,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&It(this.j,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&It(this.j,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&It(this.H,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&It(this.v,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&It(this.v,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&It(this.D,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&It(this.u,2,e.minHandLandmarksConfidence??.5),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.I=typeof t=="function"?t:n,Op(this),si(this,e,i),Bp(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.I=typeof n=="function"?n:i,Op(this),Li(this,e,s,t),Bp(this)}m(){var e=new bn;Ce(e,"input_frames_image"),de(e,"pose_landmarks"),de(e,"pose_world_landmarks"),de(e,"face_landmarks"),de(e,"left_hand_landmarks"),de(e,"left_hand_world_landmarks"),de(e,"right_hand_landmarks"),de(e,"right_hand_world_landmarks");let t=new zn,n=new dp;ru(n,1,$r("type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),""),(function(s,r){if(r!=null)if(Array.isArray(r))we(s,2,bc(r,Hu,void 0,void 0,!1));else{if(!(typeof r=="string"||r instanceof Ji||Fo(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");ru(s,2,Fu(r,!1,!1),js())}})(n,this.A.g());let i=new fn;Vn(i,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),pc(i,8,dp,n),Te(i,"IMAGE:input_frames_image"),re(i,"POSE_LANDMARKS:pose_landmarks"),re(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),re(i,"FACE_LANDMARKS:face_landmarks"),re(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),re(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),re(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),re(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),Hn(e,i),Uc(this,e),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Ja(s,this.h.poseLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=Or(s),o.push(Io(s)),Mt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{Mt(this,s)})),this.outputPoseSegmentationMasks&&(re(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Hr(this,"pose_segmentation_mask"),this.g.W("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[Xr(this,s,!0,!this.I)],Mt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],Mt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Ja(s,this.h.faceLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{Mt(this,s)})),this.outputFaceBlendshapes&&(de(e,"extra_blendshapes"),re(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=Ic(s),o.push(od(s.g()??[]))),Mt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{Mt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Ja(s,this.h.leftHandLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=Or(s),o.push(Io(s)),Mt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Ja(s,this.h.rightHandLandmarks),Mt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{Mt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=Or(s),o.push(Io(s)),Mt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{Mt(this,s)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Le.prototype.detectForVideo=Le.prototype.G,Le.prototype.detect=Le.prototype.F,Le.prototype.setOptions=Le.prototype.o,Le.createFromModelPath=function(e,t){return ee(Le,e,{baseOptions:{modelAssetPath:t}})},Le.createFromModelBuffer=function(e,t){return ee(Le,e,{baseOptions:{modelAssetBuffer:t}})},Le.createFromOptions=function(e,t){return ee(Le,e,t)},Le.HAND_CONNECTIONS=gd,Le.POSE_CONNECTIONS=Xg,Le.FACE_LANDMARKS_LIPS=hd,Le.FACE_LANDMARKS_LEFT_EYE=ud,Le.FACE_LANDMARKS_LEFT_EYEBROW=dd,Le.FACE_LANDMARKS_LEFT_IRIS=Vg,Le.FACE_LANDMARKS_RIGHT_EYE=fd,Le.FACE_LANDMARKS_RIGHT_EYEBROW=pd,Le.FACE_LANDMARKS_RIGHT_IRIS=Hg,Le.FACE_LANDMARKS_FACE_OVAL=md,Le.FACE_LANDMARKS_CONTOURS=Gg,Le.FACE_LANDMARKS_TESSELATION=Wg;var Kn=class extends In{constructor(e,t){super(new ii(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},Ft(e=this.h=new Tg,0,1,t=new Ne)}get baseOptions(){return le(this.h,Ne,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return Ft(this.h,0,2,uu(e,le(this.h,Pc,2))),this.l(e)}ua(e,t){return this.j={classifications:[]},si(this,e,t),this.j}va(e,t,n){return this.j={classifications:[]},Li(this,e,n,t),this.j}m(){var e=new bn;Ce(e,"input_image"),Ce(e,"norm_rect"),de(e,"classifications");let t=new zn;mi(t,XM,this.h);let n=new fn;Vn(n,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Te(n,"IMAGE:input_image"),Te(n,"NORM_RECT:norm_rect"),re(n,"CLASSIFICATIONS:classifications"),n.o(t),Hn(e,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=(function(r){let o={classifications:ji(r,AM,1).map((a=>od(le(a,Ju,4)?.g()??[],pi(ti(a,2),0),Ai(a,3))))};return hc(ys(r,2))!=null&&(o.timestampMs=pi(hc(ys(r,2)),0)),o})(CM(i)),Mt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{Mt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Kn.prototype.classifyForVideo=Kn.prototype.va,Kn.prototype.classify=Kn.prototype.ua,Kn.prototype.setOptions=Kn.prototype.o,Kn.createFromModelPath=function(e,t){return ee(Kn,e,{baseOptions:{modelAssetPath:t}})},Kn.createFromModelBuffer=function(e,t){return ee(Kn,e,{baseOptions:{modelAssetBuffer:t}})},Kn.createFromOptions=function(e,t){return ee(Kn,e,t)};var On=class extends In{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!0),this.h=new Ag,this.embeddings={embeddings:[]},Ft(e=this.h,0,1,t=new Ne)}get baseOptions(){return le(this.h,Ne,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){var t=this.h,n=le(this.h,pp,2);return n=n?n.clone():new pp,e.l2Normalize!==void 0?Do(n,1,e.l2Normalize):"l2Normalize"in e&&we(n,1),e.quantize!==void 0?Do(n,2,e.quantize):"quantize"in e&&we(n,2),Ft(t,0,2,n),this.l(e)}Ba(e,t){return si(this,e,t),this.embeddings}Ca(e,t,n){return Li(this,e,n,t),this.embeddings}m(){var e=new bn;Ce(e,"image_in"),Ce(e,"norm_rect"),de(e,"embeddings_out");let t=new zn;mi(t,qM,this.h);let n=new fn;Vn(n,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Te(n,"IMAGE:image_in"),Te(n,"NORM_RECT:norm_rect"),re(n,"EMBEDDINGS:embeddings_out"),n.o(t),Hn(e,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=DM(i),this.embeddings=(function(r){return{embeddings:ji(r,PM,1).map((o=>{let a={headIndex:pi(ti(o,3),0)??-1,headName:Ai(o,4)??""};if(Sm(o,lu,qh(o,1))!==void 0)o=Fr(o=le(o,lu,qh(o,1)),1,Es),a.floatEmbedding=o.slice();else{let c=new Uint8Array(0);a.quantizedEmbedding=le(o,IM,qh(o,2))?.qa()?.h()??c}return a})),timestampMs:pi(hc(ys(r,2)),0)}})(i),Mt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{Mt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};On.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=_p(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=_p(gp(e.quantizedEmbedding),gp(t.quantizedEmbedding))}return e},On.prototype.embedForVideo=On.prototype.Ca,On.prototype.embed=On.prototype.Ba,On.prototype.setOptions=On.prototype.o,On.createFromModelPath=function(e,t){return ee(On,e,{baseOptions:{modelAssetPath:t}})},On.createFromModelBuffer=function(e,t){return ee(On,e,{baseOptions:{modelAssetBuffer:t}})},On.createFromOptions=function(e,t){return ee(On,e,t)};var mu=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};function kp(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function zp(e){try{let t=new mu(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{Nc(e)}}mu.prototype.close=mu.prototype.close;var Cn=class extends In{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new sd,this.v=new Rg,Ft(this.h,0,3,this.v),Ft(e=this.h,0,1,t=new Ne)}get baseOptions(){return le(this.h,Ne,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?we(this.h,2,$r(e.displayNamesLocale)):"displayNamesLocale"in e&&we(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}L(){(function(e){let t=ji(e.fa(),fn,1).filter((n=>Ai(n,1).includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.u=[],1<t.length)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(le(t[0],zn,7)?.l()?.g()??new Map).forEach(((n,i)=>{e.u[Number(i)]=Ai(n,1)}))})(this)}ga(e,t,n){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,kp(this),si(this,e,i),zp(this)}Na(e,t,n,i){let s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,kp(this),Li(this,e,s,t),zp(this)}Fa(){return this.u}m(){var e=new bn;Ce(e,"image_in"),Ce(e,"norm_rect");let t=new zn;mi(t,Ig,this.h);let n=new fn;Vn(n,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Te(n,"IMAGE:image_in"),Te(n,"NORM_RECT:norm_rect"),n.o(t),Hn(e,n),Uc(this,e),this.outputConfidenceMasks&&(de(e,"confidence_masks"),re(n,"CONFIDENCE_MASKS:confidence_masks"),Hr(this,"confidence_masks"),this.g.da("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Xr(this,r,!0,!this.j))),Mt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Mt(this,i)}))),this.outputCategoryMask&&(de(e,"category_mask"),re(n,"CATEGORY_MASK:category_mask"),Hr(this,"category_mask"),this.g.W("category_mask",((i,s)=>{this.categoryMask=Xr(this,i,!1,!this.j),Mt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Mt(this,i)}))),de(e,"quality_scores"),re(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Mt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Mt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Cn.prototype.getLabels=Cn.prototype.Fa,Cn.prototype.segmentForVideo=Cn.prototype.Na,Cn.prototype.segment=Cn.prototype.ga,Cn.prototype.setOptions=Cn.prototype.o,Cn.createFromModelPath=function(e,t){return ee(Cn,e,{baseOptions:{modelAssetPath:t}})},Cn.createFromModelBuffer=function(e,t){return ee(Cn,e,{baseOptions:{modelAssetBuffer:t}})},Cn.createFromOptions=function(e,t){return ee(Cn,e,t)};var gu=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};gu.prototype.close=gu.prototype.close;var n3=class extends At{constructor(e){super(e)}},qr=[0,ke,-2],i3=[0,Ki,-3,Ge],Bc=[0,Ki,-3,Ge,Ki,-1],qg=[0,Bc],s3=[0,qg,qr],r3=[0,Bc,qr],Yg=[0,Bc,ke,-1],o3=[0,Yg,qr],a3=[0,Ki,-3,Ge,qr,-1],c3=[0,Ki,-3,Ge,Ci],Jh=class extends At{constructor(e){super(e)}},Vp=[0,Ki,-1,Ge],Zg=class extends At{constructor(){super()}};Zg.B=[1];var Hp=class extends At{constructor(e){super(e)}},_u=[1,2,3,4,5,6,7,8,9,10,14,15],l3=[0,_u,Ee,Bc,Ee,r3,Ee,qg,Ee,s3,Ee,Vp,Ee,c3,Ee,i3,Ee,[0,be,Ki,-2,Ge,ke,Ge,-1,2,Ki,qr],Ee,Yg,Ee,o3,Ki,qr,be,Ee,a3,Ee,[0,Ze,Vp]],h3=[0,be,ke,-1,Ge],vu=class extends At{constructor(){super()}};vu.B=[1],vu.prototype.g=Cc([0,Ze,l3,be,h3]);var Ei=class extends In{constructor(e,t){super(new ii(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new sd,this.v=new Rg,Ft(this.h,0,3,this.v),Ft(e=this.h,0,1,t=new Ne)}get baseOptions(){return le(this.h,Ne,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}ga(e,t,n,i){let s=typeof n!="function"?n:{};this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.J+1,i=new vu;let r=new Hp;var o=new n3;if(Ri(o,1,255),Ft(r,0,12,o),t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var a=new Jh;Do(a,3,!0),It(a,1,t.keypoint.x),It(a,2,t.keypoint.y),To(r,5,_u,a)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");for(a of(o=new Zg,t.scribble))Do(t=new Jh,3,!0),It(t,1,a.x),It(t,2,a.y),pc(o,1,Jh,t);To(r,15,_u,o)}pc(i,1,Hp,r),this.g.addProtoToStream(i.g(),"drishti.RenderData","roi_in",n),si(this,e,s);t:{try{let l=new gu(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var c=l;break t}this.j(l)}finally{Nc(this)}c=void 0}return c}m(){var e=new bn;Ce(e,"image_in"),Ce(e,"roi_in"),Ce(e,"norm_rect_in");let t=new zn;mi(t,Ig,this.h);let n=new fn;Vn(n,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph"),Te(n,"IMAGE:image_in"),Te(n,"ROI:roi_in"),Te(n,"NORM_RECT:norm_rect_in"),n.o(t),Hn(e,n),Uc(this,e),this.outputConfidenceMasks&&(de(e,"confidence_masks"),re(n,"CONFIDENCE_MASKS:confidence_masks"),Hr(this,"confidence_masks"),this.g.da("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Xr(this,r,!0,!this.j))),Mt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Mt(this,i)}))),this.outputCategoryMask&&(de(e,"category_mask"),re(n,"CATEGORY_MASK:category_mask"),Hr(this,"category_mask"),this.g.W("category_mask",((i,s)=>{this.categoryMask=Xr(this,i,!1,!this.j),Mt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Mt(this,i)}))),de(e,"quality_scores"),re(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Mt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Mt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ei.prototype.segment=Ei.prototype.ga,Ei.prototype.setOptions=Ei.prototype.o,Ei.createFromModelPath=function(e,t){return ee(Ei,e,{baseOptions:{modelAssetPath:t}})},Ei.createFromModelBuffer=function(e,t){return ee(Ei,e,{baseOptions:{modelAssetBuffer:t}})},Ei.createFromOptions=function(e,t){return ee(Ei,e,t)};var jn=class extends In{constructor(e,t){super(new ii(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Ft(e=this.h=new rd,0,1,t=new Ne)}get baseOptions(){return le(this.h,Ne,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?we(this.h,2,$r(e.displayNamesLocale)):"displayNamesLocale"in e&&we(this.h,2),e.maxResults!==void 0?Ri(this.h,3,e.maxResults):"maxResults"in e&&we(this.h,3),e.scoreThreshold!==void 0?It(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&we(this.h,4),e.categoryAllowlist!==void 0?fc(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&we(this.h,5),e.categoryDenylist!==void 0?fc(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&we(this.h,6),this.l(e)}F(e,t){return this.j={detections:[]},si(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},Li(this,e,n,t),this.j}m(){var e=new bn;Ce(e,"input_frame_gpu"),Ce(e,"norm_rect"),de(e,"detections");let t=new zn;mi(t,ZM,this.h);let n=new fn;Vn(n,"mediapipe.tasks.vision.ObjectDetectorGraph"),Te(n,"IMAGE:input_frame_gpu"),Te(n,"NORM_RECT:norm_rect"),re(n,"DETECTIONS:detections"),n.o(t),Hn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=Km(r),this.j.detections.push(Lg(i));Mt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Mt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};jn.prototype.detectForVideo=jn.prototype.G,jn.prototype.detect=jn.prototype.F,jn.prototype.setOptions=jn.prototype.o,jn.createFromModelPath=async function(e,t){return ee(jn,e,{baseOptions:{modelAssetPath:t}})},jn.createFromModelBuffer=function(e,t){return ee(jn,e,{baseOptions:{modelAssetBuffer:t}})},jn.createFromOptions=function(e,t){return ee(jn,e,t)};var xu=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((e=>{e.close()}))}};function Gp(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function Wp(e){try{let t=new xu(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.j)return t;e.j(t)}finally{Nc(e)}}xu.prototype.close=xu.prototype.close;var Bn=class extends In{constructor(e,t){super(new ii(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Ft(e=this.h=new Pg,0,1,t=new Ne),this.D=new Eg,Ft(this.h,0,3,this.D),this.v=new bg,Ft(this.h,0,2,this.v),Ri(this.v,4,1),It(this.v,2,.5),It(this.D,2,.5),It(this.h,4,.5)}get baseOptions(){return le(this.h,Ne,1)}set baseOptions(e){Ft(this.h,0,1,e)}o(e){return"numPoses"in e&&Ri(this.v,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&It(this.v,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&It(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&It(this.D,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,Gp(this),si(this,e,i),Wp(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,Gp(this),Li(this,e,s,t),Wp(this)}m(){var e=new bn;Ce(e,"image_in"),Ce(e,"norm_rect"),de(e,"normalized_landmarks"),de(e,"world_landmarks"),de(e,"segmentation_masks");let t=new zn;mi(t,$M,this.h);let n=new fn;Vn(n,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Te(n,"IMAGE:image_in"),Te(n,"NORM_RECT:norm_rect"),re(n,"NORM_LANDMARKS:normalized_landmarks"),re(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),Hn(e,n),Uc(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(let r of i)i=Go(r),this.landmarks.push(Dc(i));Mt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],Mt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(let r of i)i=Or(r),this.worldLandmarks.push(Io(i));Mt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],Mt(this,i)})),this.outputSegmentationMasks&&(re(n,"SEGMENTATION_MASK:segmentation_masks"),Hr(this,"segmentation_masks"),this.g.da("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>Xr(this,r,!0,!this.j))),Mt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],Mt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Bn.prototype.detectForVideo=Bn.prototype.G,Bn.prototype.detect=Bn.prototype.F,Bn.prototype.setOptions=Bn.prototype.o,Bn.createFromModelPath=function(e,t){return ee(Bn,e,{baseOptions:{modelAssetPath:t}})},Bn.createFromModelBuffer=function(e,t){return ee(Bn,e,{baseOptions:{modelAssetBuffer:t}})},Bn.createFromOptions=function(e,t){return ee(Bn,e,t)},Bn.POSE_CONNECTIONS=Xg;function sb({base:e,width:t,height:n,log:i}){let s={sitMinutesToChin:27,awayMinutesToFull:3,chin:.4},r=!1,o=A=>{try{i&&i(A)}catch{}},a=document.createElement("canvas");a.width=t,a.height=n;let c=new ka({canvas:a,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});c.outputColorSpace=ds,c.setClearColor(0,0);let l=1;c.setPixelRatio(1);let h=t,u=n,d=new vo,p=new xn(50,h/u,.1,100),g=Math.tan(Oh.degToRad(25)),x=new An({uniforms:{uTime:{value:0},uAspect:{value:1},uWarm:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
  varying vec2 vUv;uniform float uTime,uAspect,uWarm;
  vec3 lamp(vec2 uv,vec2 p,float r,vec3 c){vec2 d=uv-p;d.x*=uAspect;float l=length(d);return c*(smoothstep(r,r*.55,l)*.55+exp(-l*l/(r*r*9.))*.35);}
  void main(){
    vec2 uv=vUv;
    vec3 col=mix(vec3(.012,.02,.045),vec3(.05,.075,.12),smoothstep(.15,.75,uv.y));
    col+=vec3(.16,.11,.08)*exp(-pow((uv.y-.3)*5.,2.))*(.5+uWarm*.6);
    float k=1.+uWarm*.7, f=.92+.08*sin(uTime*1.3);
    vec3 warm=mix(vec3(1.,.62,.3),vec3(1.,.5,.22),uWarm);
    col+=lamp(uv,vec2(.12,.44),.035,warm)*f*k;
    col+=lamp(uv,vec2(.24,.36),.022,vec3(1.,.72,.4))*k;
    col+=lamp(uv,vec2(.7,.42),.03,warm)*k*(.95+.05*sin(uTime*2.1));
    col+=lamp(uv,vec2(.82,.33),.018,vec3(.9,.8,.6))*k;
    col+=lamp(uv,vec2(.93,.47),.04,warm)*k;
    col+=lamp(uv,vec2(.42,.30),.014,vec3(.6,.75,1.));
    col*=1.-smoothstep(.0,.28,.28-uv.y)*.6;
    gl_FragColor=vec4(col,1.);
  }`,depthWrite:!1}),m=new En(new Hs(1,1),x);m.position.z=-40,d.add(m);let f=9e3,w=-9,E=new Float32Array(f*4);for(let A=0;A<E.length;A++)E[A]=Math.random();let S=new Mi;S.setAttribute("position",new yn(new Float32Array(f*3),3)),S.setAttribute("aSeed",new yn(E,4));let V=new An({uniforms:{uTime:{value:0},uAspect:{value:1},uWind:{value:0},uH:{value:1},uDense:{value:.12},uSize:{value:1}},vertexShader:`
  attribute vec4 aSeed;uniform float uTime,uAspect,uWind,uH,uDense,uSize;
  varying float vBlur,vFade,vOn,vType,vRot,vTumble,vSeed;
  void main(){
    vOn=step(fract(aSeed.x*37.13+aSeed.y*91.7),uDense);       // density: show more flakes when it snows harder
    float z=-mix(1.6,32.,pow(aSeed.z,.8));
    float hh=-z*${g.toFixed(5)}*1.15, hw=hh*uAspect*1.1;
    float t=uTime*mix(.55,1.25,aSeed.w);
    float y=hh-mod(aSeed.y*2.*hh+t*.9,2.*hh);
    float x=aSeed.x*2.*hw+uWind*(.6+.4*aSeed.w)+sin(t*.9+aSeed.x*40.)*.35*(.5+aSeed.y);
    x=mod(x,2.*hw)-hw;
    vec4 mv=modelViewMatrix*vec4(x,y,z,1.);
    gl_Position=projectionMatrix*mv;
    vBlur=clamp(abs(z-(${w}.))/11.,0.,1.); vFade=smoothstep(34.,10.,-z);
    vSeed=fract(aSeed.w*53.7+aSeed.z*11.3);
    // 0 = soft round, 1 = six-armed crystal, 2 = clump of flakes stuck together
    vType = vBlur>.55 ? 0. : (vSeed<.45 ? 0. : (vSeed<.8 ? 1. : 2.));
    float spin=(fract(aSeed.x*7.3)-.5)*3.;
    vRot=aSeed.y*6.283+uTime*spin;
    vTumble=.55+.45*abs(cos(uTime*(.6+aSeed.w)+aSeed.x*20.));   // flakes flip as they fall
    float big = vType==1. ? 1.9 : (vType==2. ? 1.5 : 1.);
    gl_PointSize=mix(.03,.09,aSeed.y*aSeed.w)*big*uSize*(1.+vBlur*1.6)*uH*.95/-mv.z*vOn;
  }`,fragmentShader:`
  varying float vBlur,vFade,vOn,vType,vRot,vTumble,vSeed;
  float crystal(vec2 p,float s){
    float r=length(p)*2.;
    float a=atan(p.y,p.x); a=mod(a+.5236,1.0472)-.5236;
    vec2 q=r*vec2(cos(a),abs(sin(a)));
    float w=mix(.045,.08,s);
    float arm=smoothstep(w,w*.4,q.y)*smoothstep(.98,.88,q.x);
    float br=0.;
    for(int k=0;k<3;k++){
      float x0=.25+float(k)*(.18+s*.06), len=.28-float(k)*.07+s*.05;
      br+=smoothstep(w*.9,w*.3,abs(q.y-(q.x-x0)*.95))*step(x0,q.x)*step(q.x,x0+len);
    }
    float plate=smoothstep(.22+s*.12,.14+s*.1,r)*(.65+.35*step(fract(s*7.),.5));
    return clamp(arm+br+plate,0.,1.);
  }
  void main(){
    if(vOn<.5)discard;
    vec2 p=gl_PointCoord-.5;
    float c=cos(vRot),s=sin(vRot); p=mat2(c,-s,s,c)*p; p.x/=vTumble;
    float a;
    if(vType<.5){
      float d=length(p)*(1.+.12*sin(atan(p.y,p.x)*3.+vSeed*20.));   // slightly irregular, not a perfect disc
      a=1.-smoothstep(.5-mix(.12,.48,vBlur),.5,d);
    } else if(vType<1.5){
      a=crystal(p,vSeed);
    } else {
      a=0.;
      for(int k=0;k<4;k++){ float fk=float(k);
        vec2 o=vec2(cos(fk*2.4+vSeed*9.),sin(fk*2.4+vSeed*9.))*.17*step(.5,fk);
        a=max(a,1.-smoothstep(.13,.2+fk*.01,length(p-o)));
      }
      a*=.9;
    }
    a*=mix(.95,.4,vBlur)*mix(.35,1.,vFade);
    if(a<.01)discard;
    gl_FragColor=vec4(vec3(.9,.94,1.),a);
  }`,transparent:!0,depthWrite:!1}),P=new za(S,V);P.frustumCulled=!1,d.add(P);let R={minFilter:en,magFilter:en},F=new hn(1,1,R),b=new hn(1,1,{...R,depthBuffer:!1}),y=new hn(1,1,{...R,depthBuffer:!1}),C=new hn(1,1,{...R,depthBuffer:!1}),j={...R,depthBuffer:!1,type:qs},W=new hn(1,1,j),J=new hn(1,1,j),et=new _o(-1,1,1,-1,0,1),K=new Hs(2,2),ht="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";function X(A,U){let Y=new An({uniforms:U,vertexShader:ht,fragmentShader:A,depthTest:!1,depthWrite:!1}),N=new vo;return N.add(new En(K,Y)),{m:Y,s:N}}let mt=`
  float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}`,gt=document.createElement("canvas");gt.width=t,gt.height=n;let Dt=gt.getContext("2d"),Wt=new Gs(gt);Wt.minFilter=en,Wt.generateMipmaps=!1;let ne=256,Z=192,ct=new Uint8Array(ne*Z),bt=new Pr(ct,ne,Z,xo,di);bt.minFilter=bt.magFilter=en,bt.needsUpdate=!0;let st=160,Ot=new Float32Array(st*2).fill(-1),kt=new Pr(Ot,st,1,Ga,Zn);kt.minFilter=kt.magFilter=ln;let Ut=new Float32Array(st).fill(-1),qt=new Float32Array(st),jt=new Float32Array(st),Fe=Float32Array.from({length:st},()=>.6+Math.random()*.8),L={sx:1,sy:1,mirror:!1},ze=X(`
  varying vec2 vUv;uniform sampler2D tScene,tVid,tMask,tHead;uniform vec2 uScale,uRes;uniform float uMirror,uCam,uWarm,uHasMask,uHN,uTime,uReplace;
  ${mt}
  void main(){
    vec4 scA=texture2D(tScene,vUv); vec3 sc=scA.rgb;
    vec2 v=(vUv-.5)*uScale+.5; if(uMirror>.5)v.x=1.-v.x;
    float m=texture2D(tMask,vec2(v.x,1.-v.y)).r;
    float inFrame=uCam*step(0.,v.x)*step(v.x,1.)*step(0.,v.y)*step(v.y,1.);
    m=mix(1.,smoothstep(.35,.75,m),uHasMask)*uCam*step(0.,v.x)*step(v.x,1.)*step(0.,v.y)*step(v.y,1.);
    vec3 p=texture2D(tVid,v).rgb;
    float l=dot(p,vec3(.299,.587,.114));
    vec3 graded=mix(vec3(l),p,.85)*vec3(.9,.95,1.06)*.92; // cool night grade
    p=mix(mix(p,graded,.45),graded,uReplace);              // real room: only a light winter grade
    p+=vec3(.08,.045,.02)*uWarm*l;                        // warmer when you smile
    // replace mode: snowy night behind you. real room: keep the camera whole, snow drawn in front of it
    vec3 col=uReplace>.5||inFrame<.5 ? mix(sc,p,m) : p*(1.-scA.a)+sc;
    // snow cap sitting on the silhouette
    float fx=vUv.x*uHN-.5, i=floor(fx), f=smoothstep(0.,1.,fx-i);
    vec2 a=texture2D(tHead,vec2((clamp(i,0.,uHN-1.)+.5)/uHN,.5)).rg, b=texture2D(tHead,vec2((clamp(i+1.,0.,uHN-1.)+.5)/uHN,.5)).rg;
    if(min(a.x,b.x)>=0.){
      vec2 hd=mix(a,b,f);
      float th=hd.y*(.85+.3*vnoise(vec2(vUv.x*uRes.x/14.,1.)));
      if(th>.0015){
        float base=hd.x-th*.45, top=hd.x+th*.55, px=1.2/uRes.y;
        float inCap=smoothstep(base-px*2.,base+px*2.,vUv.y)*smoothstep(top+px,top-px,vUv.y);
        float k=clamp((vUv.y-base)/max(top-base,1e-4),0.,1.);
        vec3 sn=vec3(.82,.88,.97)*mix(.72,1.04,k)+(vnoise(vUv*uRes/5.)-.5)*.05;
        vec2 cell=floor(vUv*uRes/3.);float ph=floor(uTime*1.3+hash(cell*.71)*7.);
        sn+=pow(hash(cell*1.37+vec2(ph*3.17,ph*7.71)),400.)*.5;
        col=mix(col,sn,inCap);
      }
    }
    gl_FragColor=vec4(col,1.);
  }`,{tHead:{value:kt},uRes:{value:new te(1,1)},uHN:{value:st},uTime:{value:0},uReplace:{value:0},tScene:{value:F.texture},tVid:{value:Wt},tMask:{value:bt},uScale:{value:new te(1,1)},uMirror:{value:0},uCam:{value:1},uWarm:{value:0},uHasMask:{value:0}}),Kt=X(`
  varying vec2 vUv;uniform sampler2D tSrc;uniform vec2 uDir;
  void main(){vec3 c=texture2D(tSrc,vUv).rgb*.227;
    c+=(texture2D(tSrc,vUv+uDir*1.38).rgb+texture2D(tSrc,vUv-uDir*1.38).rgb)*.316;
    c+=(texture2D(tSrc,vUv+uDir*3.23).rgb+texture2D(tSrc,vUv-uDir*3.23).rgb)*.07;
    gl_FragColor=vec4(c,1.);}`,{tSrc:{value:null},uDir:{value:new te}}),Gt=document.createElement("canvas"),yt=Gt.getContext("2d"),he=new Gs(Gt);he.minFilter=en,he.generateMipmaps=!1;let St=document.createElement("canvas"),M=St.getContext("2d"),_=document.createElement("canvas"),O=_.getContext("2d"),Q=new Gs(St);Q.minFilter=en,Q.generateMipmaps=!1;let tt=document.createElement("canvas"),q=tt.getContext("2d"),Et=new Gs(tt);Et.minFilter=en,Et.generateMipmaps=!1;let rt=180,lt=new Float32Array(rt),$t=new Float32Array(rt),ot=new Pr(lt,rt,1,xo,Zn);ot.minFilter=ot.magFilter=ln;let _t=4,Nt=X(`
  varying vec2 vUv;uniform sampler2D tPrev,tDrops;uniform vec2 uA[${_t}],uB[${_t}];uniform float uR[${_t}],uOn[${_t}];
  uniform float uDt,uAspect,uInit,uRefog,uMax,uBreath,uBreathR;uniform vec2 uBreathP;uniform sampler2D tGhost;
  float seg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-6),0.,1.);return length(pa-ba*h);}
  void main(){
    float f=uInit>.5?uMax:texture2D(tPrev,vUv).r;
    // ambient condensation creeps back up to uMax; breath fog above that settles back slowly
    f = f<uMax ? min(f+uDt*uRefog*(uMax+.15-f),uMax) : max(f-uDt*.05,uMax);
    // breath: a warm humid puff in front of the mouth
    vec2 bd=vec2((vUv.x-uBreathP.x)*uAspect,vUv.y-uBreathP.y);
    float g=exp(-dot(bd,bd)/(uBreathR*uBreathR))*uBreath;
    float ghost=texture2D(tGhost,vUv).r;
    f+=uDt*2.2*g*(1.-ghost)*(1.03-f);                 // clean glass fogs up densely
    f=mix(f,min(f,.18),clamp(uDt*6.*g*ghost,0.,1.));  // oily strokes refuse to fog: old writing shows
    vec2 p=vec2(vUv.x*uAspect,vUv.y);
    for(int i=0;i<${_t};i++){
      if(uOn[i]<.5)continue;
      float d=seg(p,vec2(uA[i].x*uAspect,uA[i].y),vec2(uB[i].x*uAspect,uB[i].y));
      f=min(f,smoothstep(uR[i]*.45,uR[i],d)*uMax);
    }
    f*=1.-clamp(texture2D(tDrops,vUv).r*3.,0.,1.)*min(uDt*14.,1.);
    gl_FragColor=vec4(f,0.,0.,1.);
  }`,{tPrev:{value:null},tDrops:{value:he},uA:{value:[...Array(_t)].map(()=>new te)},uB:{value:[...Array(_t)].map(()=>new te)},uR:{value:new Array(_t).fill(.08)},uOn:{value:new Array(_t).fill(0)},uDt:{value:0},uAspect:{value:1},uInit:{value:1},uRefog:{value:.06},uMax:{value:.8},uBreath:{value:0},uBreathR:{value:.1},uBreathP:{value:new te(.5,.5)},tGhost:{value:Et}}),Bt=X(`
  varying vec2 vUv;uniform sampler2D tScene,tBlur,tFog,tDrops,tCling,tPile;uniform vec2 uDropTexel,uRes;uniform float uTime,uNCol;
  ${mt}
  float pileAt(float x){float fx=x*uNCol-.5;float i=floor(fx);
    float a=texture2D(tPile,vec2((clamp(i,0.,uNCol-1.)+.5)/uNCol,.5)).r, b=texture2D(tPile,vec2((clamp(i+1.,0.,uNCol-1.)+.5)/uNCol,.5)).r;
    return mix(a,b,smoothstep(0.,1.,fx-i));}
  vec3 snowShade(vec2 uv,float depth,float t){
    vec3 c=vec3(.80,.86,.95);
    c+=(vnoise(uv*uRes/9.)-.5)*.06;
    c+=sin((uv.y+vnoise(vec2(uv.x*5.,0.))*.04)*90.)*.01;           // compacted layers
    c*=1.-smoothstep(0.,.45,depth)*.28;                                   // deeper = denser, bluer
    c=mix(c,c*vec3(.85,.92,1.06),smoothstep(.5,.95,vnoise(uv*uRes/60.)*.6+vnoise(uv*uRes/17.)*.4)*.3); // icy pockets pressed to the glass
    vec2 cell=floor(uv*uRes/3.);float ph=floor(t*1.3+hash(cell*.71)*7.);
    c+=pow(hash(cell*1.37+vec2(ph*3.17,ph*7.71)),400.)*.5;                 // glints
    return c;}
  void main(){
    vec4 dr=texture2D(tDrops,vUv);float h=dr.r;
    float hx=texture2D(tDrops,vUv+vec2(uDropTexel.x,0.)).r-texture2D(tDrops,vUv-vec2(uDropTexel.x,0.)).r;
    float hy=texture2D(tDrops,vUv+vec2(0.,uDropTexel.y)).r-texture2D(tDrops,vUv-vec2(0.,uDropTexel.y)).r;
    vec2 n=vec2(hx,hy);float drop=smoothstep(.03,.18,h);
    vec2 uvR=vUv-n*.09-drop*n*.04;
    vec3 sharp=texture2D(tScene,uvR).rgb, blur=texture2D(tBlur,uvR).rgb;
    float fog=texture2D(tFog,vUv).r;
    vec2 g=vUv*uRes/3.5;
    float beads=smoothstep(.72,.95,vnoise(g))*.6+vnoise(g*.15+uTime*.01)*.4;
    fog=clamp(fog*(.9+.2*vnoise(vUv*6.)),0.,1.)*(1.-drop);
    float dense=smoothstep(.86,1.,texture2D(tFog,vUv).r);
    vec3 col=mix(sharp,blur*.92+vec3(.1,.11,.13)+beads*.035+dense*vec3(.07,.075,.08),smoothstep(0.,1.,fog)*.96);
    float rim=smoothstep(.02,.07,h)*(1.-smoothstep(.07,.25,h)); col*=1.-rim*.35;
    vec3 N=normalize(vec3(-n*7.,1.));
    col+=pow(max(dot(N,normalize(vec3(-.35,.55,1.))),0.),60.)*drop*.55;
    // snow clinging to the glass
    float cl=texture2D(tCling,vUv).r;
    float cm=smoothstep(.3,.5,cl+(vnoise(vUv*uRes/9.)-.5)*.45+(vnoise(vUv*uRes/35.)-.5)*.25);
    col=mix(col,snowShade(vUv,cl*.15,uTime)*.95+blur*.12,cm*.96);
    // fresh flakes + falling chunks
    col=mix(col,vec3(.93,.96,1.),clamp(dr.g,0.,1.)*.92);
    // the pile, banked against the glass from below
    float top=pileAt(vUv.x)+(vnoise(vec2(vUv.x*uRes.x/22.,3.))-.5)*.012+(vnoise(vec2(vUv.x*uRes.x/5.,7.))-.5)*.003;
    float px=1.5/uRes.y;
    float inP=smoothstep(top+px,top-px,vUv.y)*smoothstep(.0,.006,top);
    float depth=top-vUv.y;
    vec3 sn=snowShade(vUv,depth,uTime)+blur*.1;
    sn+=smoothstep(.014,0.,depth)*.12;                                    // lit crest
    col=mix(col,sn,inP);
    // shadow just above the crest (snow blocks light from below)
    col*=1.-smoothstep(.05,0.,vUv.y-top)*step(0.,vUv.y-top)*.18*smoothstep(.01,.04,top);
    vec2 q=vUv-.5;col*=1.-dot(q,q)*.55;
    col+=(hash(vUv*uRes+fract(uTime)*91.)-.5)*.035;
    gl_FragColor=vec4(col,1.);
  }`,{tScene:{value:b.texture},tBlur:{value:null},tFog:{value:null},tDrops:{value:he},tCling:{value:Q},tPile:{value:ot},uDropTexel:{value:new te},uRes:{value:new te},uTime:{value:0},uNCol:{value:rt}});function xt(A){let U=document.createElement("canvas");return U.width=U.height=64,A(U.getContext("2d")),U}let ie=xt(A=>{let U=A.createRadialGradient(32,32,0,32,32,32);U.addColorStop(0,"rgba(255,0,0,1)"),U.addColorStop(.55,"rgba(255,0,0,.72)"),U.addColorStop(.82,"rgba(255,0,0,.38)"),U.addColorStop(1,"rgba(255,0,0,0)"),A.fillStyle=U,A.fillRect(0,0,64,64)}),Xt=[...Array(8)].map(()=>xt(A=>{A.translate(32,32),A.strokeStyle="rgb(0,255,0)",A.fillStyle="rgb(0,255,0)",A.lineCap="round";let U=20+Math.random()*8,Y=1+Math.floor(Math.random()*3),N=4+Math.random()*6,nt=1.6+Math.random()*1.8,ut=Math.random()<.4;for(let vt=0;vt<6;vt++){A.rotate(Math.PI/3),A.lineWidth=nt,A.beginPath(),A.moveTo(0,0),A.lineTo(0,-U),A.stroke(),A.lineWidth=nt*.7;for(let Qt=0;Qt<Y;Qt++){let Yt=-U*(.35+Qt*.22),oe=N*(1-Qt*.25);A.beginPath(),A.moveTo(0,Yt),A.lineTo(-oe,Yt-oe),A.moveTo(0,Yt),A.lineTo(oe,Yt-oe),A.stroke()}}if(ut){A.beginPath();for(let vt=0;vt<6;vt++){let Qt=vt*Math.PI/3;A.lineTo(Math.cos(Qt)*7,Math.sin(Qt)*7)}A.closePath(),A.fill()}else A.beginPath(),A.arc(0,0,3,0,7),A.fill()})),ve=xt(A=>{A.fillStyle="rgb(0,255,0)",A.beginPath();for(let U=0;U<9;U++){let Y=U/9*6.283,N=18+Math.random()*12;A.lineTo(32+Math.cos(Y)*N,32+Math.sin(Y)*N)}A.closePath(),A.fill()}),I=xt(A=>{let U=A.createRadialGradient(32,32,0,32,32,32);U.addColorStop(0,"rgba(255,255,255,.9)"),U.addColorStop(.5,"rgba(255,255,255,.55)"),U.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=U,A.fillRect(0,0,64,64)}),B={sitTime:0,present:!0,lastFace:-1e9,camOK:!1,cold:0,smile:0,warm:0,frozen:!1,fast:!1,replaceBg:!1,pileOn:!0,blowRaw:0,breath:0,breathT:0,mouthX:0,mouthY:0,keyBreath:!1,shakeT:0,gust:0},H=[],$=[],dt=[],it=.5;function Vt(A,U,Y,N){if(N&&(H.push({x:A,y:U,r:Y,age:N?0:9,dur:1.2+Math.random()*1.6,flake:N,rot:Math.random()*6.28,fs:6+Math.random()*7,spr:Math.floor(Math.random()*8),vy:0,wob:Math.random()*100,trail:0}),H.length>520)){let nt=H.findIndex(ut=>ut.r<3&&!ut.flake);H.splice(nt<0?0:nt,1)}}function Ie(A,U,Y,N=1){M.globalCompositeOperation="source-over",M.globalAlpha=N;let nt=3+Math.floor(Math.random()*4);for(let ut=0;ut<nt;ut++){let vt=Y*(.45+Math.random()*.6),Qt=Math.random()*6.28,Yt=Y*.6*Math.random(),oe=vt*2*it;M.drawImage(I,(A+Math.cos(Qt)*Yt)*it-oe/2,(U+Math.sin(Qt)*Yt*.7)*it-oe/2,oe,oe)}M.globalAlpha=1,dt.push([A,U]),dt.length>60&&dt.shift()}function $e(){lt.fill(0);for(let U=0;U<rt;U++)$t[U]=.55+Math.random()*.9;fe(),M.clearRect(0,0,St.width,St.height),q.clearRect(0,0,tt.width,tt.height),dt=[],$=[],H=[];let A=Math.round(h*u/6e3);for(let U=0;U<A;U++)Vt(Math.random()*h,Math.random()*u,1.2+Math.random()**3*7,!1);B.sitTime=0,B.cold=0,Nt.m.uniforms.uInit.value=1}function fe(){for(let A=0;A<14;A++)for(let U=1;U<rt-1;U++)$t[U]=($t[U-1]+$t[U]*2+$t[U+1])/4}let rn=.0065;function vi(A,U){let Y=Math.max(0,Math.min(rt-1,Math.floor(A/h*rt)));lt[Y]+=U}function Xo(){for(let A=0;A<2;A++)for(let U=0;U<rt-1;U++){let Y=lt[U]-lt[U+1];if(Y>rn){let N=(Y-rn)*.5;lt[U]-=N,lt[U+1]+=N}else if(Y<-rn){let N=(-Y-rn)*.5;lt[U]+=N,lt[U+1]-=N}}}function qo(A,U){for(let N=0;N<rt;N++)lt[N]=Math.min(lt[N]+U*$t[N]*A,1.08);Xo();let Y=Math.min(A*1.2,.3);for(let N=1;N<rt-1;N++)lt[N]+=Y*((lt[N-1]+lt[N+1])*.5-lt[N])}function Di(A,U,Y,N,nt){let ut=h/rt,vt=Math.max(0,Math.floor((A-Y)/ut)),Qt=Math.min(rt-1,Math.floor((A+Y)/ut));for(let Yt=vt;Yt<=Qt;Yt++){let oe=(Yt+.5)*ut,ye=oe-A;if(Math.abs(ye)>=Y)continue;let Me=U+Math.sqrt(Y*Y-ye*ye),mn=u*(1-lt[Yt]);if(Me>mn){let Xn=Math.max(0,1-Me/u),ai=lt[Yt]-Xn;if(ai>0){lt[Yt]=Xn;let pe=ai*u*ut;for(;pe>90&&$.length<260;)pe-=90+Math.random()*120,$.push({x:oe+(Math.random()-.5)*ut*2,y:Me-Math.random()*ai*u,vx:N*.35+(Math.random()-.5)*120,vy:Math.min(nt*.3,0)-Math.random()*120,r:3+Math.random()*6,rot:Math.random()*6})}}}}function to(A){for(let U of $){U.vy+=900*A,U.vx*=1-A*1.5,U.x+=U.vx*A,U.y+=U.vy*A,U.rot+=A*3;let Y=Math.max(0,Math.min(rt-1,Math.floor(U.x/h*rt)));U.y>=u*(1-lt[Y])-U.r*.5&&U.vy>0&&(lt[Y]+=Math.PI*U.r*U.r*.6*.35/(u*h/rt),U.dead=!0),(U.x<-20||U.x>h+20)&&(U.dead=!0)}$=$.filter(U=>!U.dead)}let eo=!1,no=.03;function xi(A,U){let Y=qt[A]*U;if(Y<=0||Ut[A]<0)return;qt[A]-=Y;let N=Y*u*(h/st),nt=(A+.5)/st*h,ut=(1-Ut[A])*u-Y*u*.5;for(;N>40&&$.length<300;)N-=40+Math.random()*80,$.push({x:nt+(Math.random()-.5)*h/st*2,y:ut-Math.random()*6,vx:(Math.random()-.5)*90,vy:-30-Math.random()*60,r:2.5+Math.random()*4.5,rot:Math.random()*6})}function Yo(A,U){let Y=ze.m.uniforms.uHasMask.value>0&&B.camOK;for(let N=0;N<st;N++){let nt=-1;if(Y){let vt=((N+.5)/st-.5)*L.sx+.5;if(L.mirror&&(vt=1-vt),vt>=0&&vt<=1){let Qt=Math.min(ne-1,Math.floor(vt*ne));for(let Yt=0;Yt<Z;Yt++)if(ct[Yt*ne+Qt]>140){nt=(1-Yt/Z-.5)/L.sy+.5;break}nt>.995&&(nt=-1)}}if(nt<0){qt[N]>0&&xi(N,1),Ut[N]=-1,qt[N]=0;continue}if(Ut[N]<0){Ut[N]=nt;continue}let ut=nt-Ut[N];Ut[N]+=ut*Math.min(A*14,1),Math.abs(ut)>.035&&xi(N,.85)}for(let N=0;N<st;N++){if(Ut[N]<0)continue;let nt=Ut[Math.max(0,N-1)],ut=Ut[Math.min(st-1,N+1)],vt=1e3;nt>=0&&ut>=0&&(vt=Math.abs(ut-nt)*u/(2*h/st));let Qt=no*Math.max(0,1-vt*.85);if(qt[N]+=U*Fe[N]*A,qt[N]>Qt&&(jt[N]+=qt[N]-Qt,qt[N]=Qt,jt[N]*u>5)){let Yt=qt[N];qt[N]=jt[N],xi(N,1),qt[N]=Yt,jt[N]=0}}for(let N=1;N<st-1;N++)Ut[N]>=0&&Ut[N-1]>=0&&Ut[N+1]>=0&&(qt[N]+=Math.min(A*2,.3)*((qt[N-1]+qt[N+1])*.5-qt[N]));for(let N=0;N<st;N++)Ot[2*N]=Ut[N],Ot[2*N+1]=Math.max(0,qt[N]);kt.needsUpdate=!0}function tr(A,U,Y){for(let N=0;N<st;N++){if(Ut[N]<0||qt[N]<=0)continue;let nt=(N+.5)/st*h,ut=(1-Ut[N])*u;Math.hypot(nt-A,ut-U)<Y*1.1&&xi(N,1)}}let er=0;function Zo(A,U){for(er+=A*U;er>1;)if(er-=1,Math.random()<B.cold*.8){let N,nt;if(dt.length&&Math.random()<.55){let ut=dt[Math.floor(Math.random()*dt.length)];N=ut[0]+(Math.random()-.5)*36,nt=ut[1]+(Math.random()-.5)*36}else{let ut=Math.random();ut<.35?(N=Math.random()*h,nt=Math.random()*u*.25):ut<.6?(N=Math.random()<.5?Math.random()*h*.15:h-Math.random()*h*.15,nt=Math.random()*u):(N=Math.random()*h,nt=Math.random()*u*.85)}Ie(N,nt,6+Math.random()*10,.5+Math.random()*.4)}else Vt(Math.random()*h,Math.random()*u*.9,2.5+Math.random()*3.5,!0);for(let Y of H){Y.age+=A,Y.r>6.5&&Y.vy===0&&Math.random()<A*.25&&(Y.vy=10),Y.vy>0&&(Y.vy=Math.min(Y.vy+A*Y.r*14,Y.r*32),Y.y+=Y.vy*A,Y.x+=Math.sin(Y.y*.05+Y.wob)*A*14,Y.r-=A*.35,Y.trail+=Y.vy*A,Y.trail>9+Math.random()*16&&(Y.trail=0,Math.random()<.6&&Vt(Y.x+(Math.random()-.5)*2,Y.y-Y.r,Y.r*(.22+Math.random()*.15),!1)),Y.r<4.5&&B.shakeT<=0&&(Y.vy=0),Math.random()<A*.6&&(Y.vy*=.5));let N=Math.max(0,Math.min(rt-1,Math.floor(Y.x/h*rt)));Y.y>u*(1-lt[N])&&(Y.dead=!0)}for(let Y=0;Y<H.length;Y++){let N=H[Y];if(!N.dead)for(let nt=Y+1;nt<H.length;nt++){let ut=H[nt];if(ut.dead)continue;let vt=N.x-ut.x,Qt=N.y-ut.y,Yt=(N.r+ut.r)*.75;if(vt*vt+Qt*Qt<Yt*Yt&&(N.age>N.dur||!N.flake)&&(ut.age>ut.dur||!ut.flake)){let oe=N.r>=ut.r?N:ut,ye=oe===N?ut:N;oe.r=Math.min(Math.sqrt(N.r*N.r+ut.r*ut.r),16),oe.vy=Math.max(oe.vy,ye.vy),ye.dead=!0}}}H=H.filter(Y=>!Y.dead&&Y.y<u+30&&Y.r>.6&&!(Y.flake&&Y.age>Y.dur))}function kc(){yt.globalCompositeOperation="source-over",yt.fillStyle="#000",yt.fillRect(0,0,Gt.width,Gt.height),yt.globalCompositeOperation="lighter";for(let A of H){let U=A.flake?Math.min(A.age/A.dur,1):1,Y=A.r*(A.flake?Oh.smoothstep(U,.25,1):1);if(A.flake&&U<1){yt.globalAlpha=1-U*U;let N=A.fs*it*2*(1-U*.4);yt.save(),yt.translate(A.x*it,A.y*it),yt.rotate(A.rot),yt.drawImage(Xt[A.spr],-N/2,-N/2,N,N),yt.restore(),yt.globalAlpha=1}}for(let A of $){let U=A.r*2*it;yt.save(),yt.translate(A.x*it,A.y*it),yt.rotate(A.rot),yt.drawImage(ve,-U/2,-U/2,U,U),yt.restore()}he.needsUpdate=!0}let io=[];function zc(A,U,Y,N,nt,ut){q.globalCompositeOperation="lighter",q.globalAlpha=ut,q.strokeStyle="#fff",q.lineCap="round",q.lineWidth=nt*2*it*.75,q.beginPath(),q.moveTo(A*it,U*it),q.lineTo(Y*it+.01,N*it),q.stroke(),q.globalAlpha=1}function v(A,U,Y,N,nt,ut,vt=!0){if(io.push({ax:A,ay:U,bx:Y,by:N,r:nt}),Math.hypot(Y-A,N-U)>.5&&zc(A,U,Y,N,nt,vt?.02:.9),tr(Y,N,nt),M.globalCompositeOperation="destination-out",M.lineCap="round",M.lineWidth=nt*2*it*.9,M.strokeStyle="#000",M.beginPath(),M.moveTo(A*it,U*it),M.lineTo(Y*it+.01,N*it),M.stroke(),M.globalCompositeOperation="source-over",vt){let Yt=(Y-A)/Math.max(ut,.001),oe=(N-U)/Math.max(ut,.001),ye=Math.max(1,Math.ceil(Math.hypot(Y-A,N-U)/(nt*.5)));for(let Me=1;Me<=ye;Me++)Di(A+(Y-A)*Me/ye,U+(N-U)*Me/ye,nt,Yt,oe)}let Qt=Math.hypot(Y-A,N-U);if(Qt>2&&Math.random()<Math.min(Qt/40,.9)){let Yt=Math.random()*6.28,oe=nt*(.85+Math.random()*.2);Vt(Y+Math.cos(Yt)*oe,N+Math.sin(Yt)*oe,1.5+Math.random()*3.5,!1)}}let T={x:0,y:0,px:0,py:0,down:!1,moved:0,has:!1},z=[{x:0,y:0,px:0,py:0,on:!1,mode:"",r:0,hold:0,seen:!1},{x:0,y:0,px:0,py:0,on:!1,mode:"",r:0,hold:0,seen:!1}],k=[],D={},at=null,ft=null,Tt=null,Ct=-1,zt=0,Ht=document.createElement("canvas");Ht.width=ne,Ht.height=Z;let Rt=Ht.getContext("2d",{willReadFrequently:!1}),ae="",ge=!1,Lt={wait:2,t:0,dur:0,x0:0,y0:0,x1:0,y1:0,ph:0,px:0,py:0};function on(A){if(Lt.dur===0){if(Lt.wait-=A,Lt.wait>0)return;Lt.dur=2.2+Math.random()*1.8,Lt.t=0,Lt.ph=Math.random()*6.28;let ut=Math.random()<.5?h*(.08+Math.random()*.22):h*(.7+Math.random()*.22);Lt.x0=ut,Lt.y0=u*(.15+Math.random()*.25),Lt.x1=ut+(Math.random()-.5)*h*.12,Lt.y1=u*(.6+Math.random()*.25),Lt.px=Lt.x0,Lt.py=Lt.y0;return}Lt.t+=A;let U=Math.min(Lt.t/Lt.dur,1),Y=U*U*(3-2*U),N=Lt.x0+(Lt.x1-Lt.x0)*Y+Math.sin(Y*12+Lt.ph)*h*.035,nt=Lt.y0+(Lt.y1-Lt.y0)*Y;v(Lt.px,Lt.py,N,nt,Math.min(h,u)*.085,A),Lt.px=N,Lt.py=nt,U>=1&&(Lt.dur=0,Lt.wait=5+Math.random()*6)}async function ue(){B.camOK=!0;try{let A=self.__snowVuiMF,U=A?{wasmLoaderPath:"",wasmBinaryPath:e+"mediapipe/wasm/vision_wasm_internal.wasm"}:await ps.forVisionTasks(e+"mediapipe/wasm"),Y=async(N,nt,ut,vt,Qt)=>{for(let Yt of[e+"models/"+ut,vt])for(let oe of["GPU","CPU"]){A&&(self.ModuleFactory=A);try{let ye=await nt.createFromOptions(U,{baseOptions:{modelAssetPath:Yt,delegate:oe},runningMode:"VIDEO",...Qt});return D[N]=oe,ye}catch(ye){D[N]="error: "+(ye&&ye.message||ye)}}return console.warn("[snowed-in]",N,D[N]),null};ft=await Y("hands",Mn,"hand_landmarker.task","https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",{numHands:2,minHandDetectionConfidence:.6,minTrackingConfidence:.5}),at=await Y("face",De,"face_landmarker.task","https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",{numFaces:1,outputFaceBlendshapes:!0,outputFacialTransformationMatrixes:!0}),o("models: "+JSON.stringify(D)),ge=!0}catch(A){console.error("[snowed-in] mediapipe",A),o("Could not load the models: "+(A&&A.message||A)),ge=!0}}function wt(A,U){let Y=L.mirror?1-A:A,N=1-U,nt=(Y-.5)/L.sx+.5,ut=(N-.5)/L.sy+.5;return[nt*h,(1-ut)*u]}let Gn=(A,U)=>Math.hypot(A.x-U.x,A.y-U.y);function se(A,U,Y){return Gn(A[U],A[0])>Gn(A[Y],A[0])*1.12}function Dn(A,U){zt++;let Y=A;if(Tt&&(B.replaceBg||eo)){Rt.drawImage(gt,0,0,ne,Z);let nt=Tt.segmentForVideo(Ht,Y).confidenceMasks;if(nt&&nt.length){let ut=nt[nt.length-1].getAsFloat32Array();for(let vt=0;vt<ct.length;vt++)ct[vt]=ut[vt]*255;bt.needsUpdate=!0,ze.m.uniforms.uHasMask.value=1,nt.forEach(vt=>vt.close())}}if(ft){let N=ft.detectForVideo(gt,Y+.1);z.forEach(nt=>nt.seen=!1),(N.landmarks||[]).slice(0,2).forEach((nt,ut)=>{let vt=z[ut];vt.seen=!0;let Qt=se(nt,8,6),Yt=se(nt,12,10),oe=se(nt,16,14),ye=se(nt,20,18),Me=[0,5,9,13,17].reduce((_d,vd)=>[_d[0]+nt[vd].x/5,_d[1]+nt[vd].y/5],[0,0]),mn=Qt&&Yt&&oe&&ye?"wipe":Qt&&!Yt&&!oe&&!ye?"draw":"",[Xn,ai]=mn==="draw"?wt(nt[8].x,nt[8].y):wt(Me[0],Me[1]),[pe,Ni]=wt(nt[0].x,nt[0].y),[jg,Qg]=wt(nt[9].x,nt[9].y),t0=Math.hypot(jg-pe,Qg-Ni);(!vt.on||vt.mode!==mn)&&(vt.px=Xn,vt.py=ai,vt.x=Xn,vt.y=ai),vt.px=vt.x,vt.py=vt.y,vt.x+=(Xn-vt.x)*.6,vt.y+=(ai-vt.y)*.6,vt.mode=mn,vt.r=mn==="draw"?Math.min(h,u)*.022:Math.max(t0*1.25,Math.min(h,u)*.06);let e0=Math.hypot(vt.x-vt.px,vt.y-vt.py)/Math.max(U,.001);mn==="draw"?vt.hold=.25:mn==="wipe"&&e0>u*.25&&(vt.hold=.35),vt.on=!!mn}),z.forEach(nt=>{nt.seen||(nt.on=!1)})}if(at&&zt%2===0){let N=at.detectForVideo(gt,Y+.2);if(N.faceLandmarks&&N.faceLandmarks.length){B.lastFace=A;let nt=N.faceBlendshapes?.[0]?.categories||[],ut=mn=>nt.find(Xn=>Xn.categoryName===mn)?.score||0,vt=(ut("mouthSmileLeft")+ut("mouthSmileRight"))/2,Qt=Math.max(ut("mouthPucker"),ut("mouthFunnel"));B.blowRaw=Qt>.5?Math.min((Qt-.5)/.3,1):0;let Yt=N.faceLandmarks[0],[oe,ye]=wt((Yt[13].x+Yt[14].x)/2,(Yt[13].y+Yt[14].y)/2);B.mouthX=oe,B.mouthY=ye,B.smile+=(vt-B.smile)*.3;let Me=N.facialTransformationMatrixes?.[0]?.data;if(Me){let mn=Math.atan2(Me[8],Me[10]);k.push([A,mn])}}}for(;k.length&&A-k[0][0]>1300;)k.shift();if(k.length>6&&B.shakeT<=0){let N=0,nt=0,ut=k[0][1];for(let[,vt]of k){let Qt=vt-ut;nt>=0&&Qt<-.12?(nt>0&&N++,nt=-1,ut=vt):nt<=0&&Qt>.12?(nt<0&&N++,nt=1,ut=vt):(nt>0&&vt>ut||nt<0&&vt<ut)&&(ut=vt)}N>=2&&Qi()}}function Qi(){if(!B.frozen){B.shakeT=1.4,k.length=0;for(let A=0;A<st;A++)xi(A,1);B.gust=(Math.random()<.5?-1:1)*2.2;for(let A of H)A.r>2&&(A.vy=Math.max(A.vy,20+A.r*6));o("shake!")}}function pn(A){O.clearRect(0,0,_.width,_.height),O.drawImage(St,0,0),M.clearRect(0,0,St.width,St.height),M.globalAlpha=Math.pow(.25,A),M.drawImage(_,(Math.random()-.5)*2,A*260*it),M.globalAlpha=1,Math.random()<A*25&&$.length<260&&$.push({x:Math.random()*h,y:u*.2+Math.random()*u*.4,vx:(Math.random()-.5)*60,vy:0,r:3+Math.random()*5,rot:0})}function Ts(){L.sx=1,L.sy=1,ze.m.uniforms.uScale.value.set(L.sx,L.sy)}function xe(){c.setSize(h,u,!1),p.aspect=h/u,p.updateProjectionMatrix();let A=Math.floor(h*l),U=Math.floor(u*l);F.setSize(A,U),b.setSize(A,U);let Y=Math.max(2,Math.floor(A/6)),N=Math.max(2,Math.floor(U/6));y.setSize(Y,N),C.setSize(Y,N),W.setSize(Math.ceil(h/4),Math.ceil(u/4)),J.setSize(Math.ceil(h/4),Math.ceil(u/4)),Nt.m.uniforms.uInit.value=1;let nt=document.createElement("canvas");nt.width=St.width,nt.height=St.height,nt.width&&nt.getContext("2d").drawImage(St,0,0);let ut=document.createElement("canvas");ut.width=tt.width,ut.height=tt.height,ut.width&&ut.getContext("2d").drawImage(tt,0,0),Gt.width=St.width=_.width=tt.width=Math.ceil(h*it),Gt.height=St.height=_.height=tt.height=Math.ceil(u*it),nt.width&&M.drawImage(nt,0,0,St.width,St.height),ut.width&&q.drawImage(ut,0,0,tt.width,tt.height),he.dispose(),Q.dispose(),Et.dispose(),Bt.m.uniforms.uDropTexel.value.set(1.5/Gt.width,1.5/Gt.height),Bt.m.uniforms.uRes.value.set(A,U),ze.m.uniforms.uRes.value.set(A,U);let vt=80*g*1.1;m.scale.set(vt*h/u,vt,1),x.uniforms.uAspect.value=h/u,V.uniforms.uAspect.value=h/u,V.uniforms.uH.value=U,Nt.m.uniforms.uAspect.value=h/u,Ts()}xe(),$e();let Wn="",Ui=-1,sn=0,ri=0,oi=0,nr=0,Vc=0,$g=s.chin/(s.sitMinutesToChin*60),Jg=1.08/(s.awayMinutesToFull*60);function Kg(A){let U=Ui<0?.03333333333333333:Math.min(Math.max((A-Ui)/1e3,0),.1);Ui=A,sn+=U;try{Dn(A,U)}catch(pe){Wn=String(pe&&pe.message||pe).slice(0,80)}B.present=!B.camOK||!at||A-B.lastFace<2500;let Y=(B.fast?10:1)*(B.frozen?0:1);!B.pileOn&&lt[rt>>1]&&lt.fill(0),B.present?B.sitTime+=U*Y:B.sitTime=Math.max(0,B.sitTime-U*30);let N=B.present?Math.min(B.sitTime/(s.sitMinutesToChin*60),1)*.55:.95;B.cold+=(N-B.cold)*Math.min(U*.3*Math.max(Y,1e-4),1),B.warm+=(Math.min(B.smile*1.6,1)-B.warm)*Math.min(U*.6,1);let nt=1-B.warm*.6,ut=(B.present?$g:Jg)*nt*Y,vt=B.present?.12+.13*Math.min(B.sitTime/(s.sitMinutesToChin*60),1):.6;V.uniforms.uDense.value+=(vt-V.uniforms.uDense.value)*U*.5,ri+=U*(r?.35:1)*(1-B.warm*.35)*(B.frozen?0:1),B.gust*=Math.pow(.3,U),oi+=(.18+B.gust)*U*(B.frozen?0:1);let Qt=T.has?T.x/h-.5:0,Yt=T.has?T.y/u-.5:0;if(nr+=(Qt*.4-nr)*U*2,Vc+=(-Yt*.25-Vc)*U*2,p.position.set(nr,Vc,0),p.lookAt(0,0,w),B.frozen||(B.pileOn&&qo(U,ut),eo&&Yo(U,no/150*nt*Y),to(U),Zo(U,(r?.6:1.2)*(B.present?1:2.2)*Math.min(Y,3)),B.shakeT>0&&(B.shakeT-=U,pn(U))),io.length=0,T.has&&T.down&&T.alt?v(T.px,T.py,T.x,T.y,Math.min(h,u)*.022,U,!1):T.has&&T.down&&v(T.px,T.py,T.x,T.y,Math.min(h,u)*.085,U),T.px=T.x,T.py=T.y,!B.frozen)for(let pe of z)pe.hold-=U,pe.on&&pe.hold>0&&v(pe.px,pe.py,pe.x,pe.y,pe.r,U,pe.mode==="wipe");ge&&!ft&&!B.frozen&&on(U),kc(),Q.needsUpdate=!0,ot.needsUpdate=!0,x.uniforms.uTime.value=sn,ze.m.uniforms.uTime.value=sn,x.uniforms.uWarm.value=B.warm,ze.m.uniforms.uWarm.value=B.warm,V.uniforms.uTime.value=ri,V.uniforms.uWind.value=oi;let oe=!B.camOK||B.replaceBg;m.visible=oe,ze.m.uniforms.uReplace.value=oe?1:0,c.setRenderTarget(F),c.clear(),c.render(d,p),c.setRenderTarget(b),c.render(ze.s,et);let ye=Kt.m.uniforms;ye.tSrc.value=b.texture,ye.uDir.value.set(1/y.width,0),c.setRenderTarget(y),c.render(Kt.s,et);for(let pe=0;pe<2;pe++)ye.tSrc.value=y.texture,ye.uDir.value.set(0,(1+pe)/y.height),c.setRenderTarget(C),c.render(Kt.s,et),ye.tSrc.value=C.texture,ye.uDir.value.set((1+pe)/y.width,0),c.setRenderTarget(y),c.render(Kt.s,et);let Me=Nt.m.uniforms;Me.tPrev.value=W.texture,Me.uDt.value=U*(B.frozen?0:1),Me.uRefog.value=(B.present?.05:.14)*nt,Me.uMax.value=Math.min(.98,.9+B.cold*.08);let mn=A-B.lastFace<400,Xn=B.frozen?0:Math.max(B.keyBreath?1:0,mn?B.blowRaw:0);B.breath+=(Xn-B.breath)*Math.min(U*(Xn>B.breath?6:3),1),B.breathT=Xn>.1?Math.min(B.breathT+U,2.5):Math.max(B.breathT-U*2,0),B.keyBreath&&T.has&&(B.mouthX=T.x,B.mouthY=T.y),Me.uBreath.value=B.breath,Me.uBreathR.value=.05+.07*Math.min(B.breathT/1.5,1),Me.uBreathP.value.set(B.mouthX/h,1-B.mouthY/u),Et.needsUpdate=!0;for(let pe=0;pe<_t;pe++){let Ni=io[pe];Me.uOn.value[pe]=Ni?1:0,Ni&&(Me.uA.value[pe].set(Ni.ax/h,1-Ni.ay/u),Me.uB.value[pe].set(Ni.bx/h,1-Ni.by/u),Me.uR.value[pe]=Ni.r/u)}c.setRenderTarget(J),c.render(Nt.s,et),Me.uInit.value=0,[W,J]=[J,W];let ai=Bt.m.uniforms;ai.tBlur.value=y.texture,ai.tFog.value=W.texture,ai.uTime.value=sn,c.setRenderTarget(null),c.render(Bt.s,et)}return ue(),{get width(){return h},get height(){return u},process(A,U){let Y=A.displayWidth||A.width,N=A.displayHeight||A.height;return Y&&(Y!==h||N!==u)&&this.resize(Y,N),Dt.drawImage(A,0,0,h,u),Wt.needsUpdate=!0,Kg(U),a},resize(A,U){h=A,u=U,gt.width=A,gt.height=U,xe()},set(A){"frozen"in A&&(B.frozen=!!A.frozen),"pile"in A&&(B.pileOn=!!A.pile),A.reset&&$e()},status(){return{models:{...D},present:B.present,sitMin:+(B.sitTime/60).toFixed(1),hands:z.map(A=>A.on?A.mode:"-"),blow:+B.blowRaw.toFixed(2)}}}}export{sb as createEngine};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
