var lp=Object.defineProperty;var up=i=>{throw TypeError(i)};var dp=(i,e,t)=>e in i?lp(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var me=(i,e,t)=>dp(i,typeof e!="symbol"?e+"":e,t);var sr=(i,e,t)=>e.has(i)?up("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t);function hp(i,e){for(var t=0;t<e.length;t++){const n=e[t];if(typeof n!="string"&&!Array.isArray(n)){for(const s in n)if(s!=="default"&&!(s in i)){const r=Object.getOwnPropertyDescriptor(n,s);r&&Object.defineProperty(i,s,r.get?r:{enumerable:!0,get:()=>n[s]})}}}return Object.freeze(Object.defineProperty(i,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Rl="170",fp=0,_u=1,pp=2,dh=1,mp=2,Vn=3,Pi=0,en=1,on=2,Ci=0,Us=1,mc=2,vu=3,xu=4,gp=5,Wi=100,_p=101,vp=102,xp=103,yp=104,Sp=200,Mp=201,bp=202,Tp=203,gc=204,_c=205,Ep=206,Cp=207,Ap=208,wp=209,Rp=210,Pp=211,Lp=212,Dp=213,Ip=214,vc=0,xc=1,yc=2,Os=3,Sc=4,Mc=5,bc=6,Tc=7,hh=0,Up=1,Np=2,Ai=0,kp=1,Fp=2,Op=3,fh=4,Bp=5,zp=6,Hp=7,ph=300,Bs=301,zs=302,Ec=303,Cc=304,ia=306,En=1e3,jn=1001,Ac=1002,Mn=1003,Gp=1004,Qr=1005,Ln=1006,xa=1007,Yi=1008,ei=1009,mh=1010,gh=1011,Ir=1012,Pl=1013,Ji=1014,Kn=1015,Wr=1016,Ll=1017,Dl=1018,Hs=1020,_h=35902,vh=1021,xh=1022,Sn=1023,yh=1024,Sh=1025,Ns=1026,Gs=1027,Mh=1028,Il=1029,bh=1030,Ul=1031,Nl=1033,Lo=33776,Do=33777,Io=33778,Uo=33779,wc=35840,Rc=35841,Pc=35842,Lc=35843,Dc=36196,Ic=37492,Uc=37496,Nc=37808,kc=37809,Fc=37810,Oc=37811,Bc=37812,zc=37813,Hc=37814,Gc=37815,Vc=37816,Wc=37817,Xc=37818,$c=37819,qc=37820,Yc=37821,No=36492,jc=36494,Kc=36495,Th=36283,Zc=36284,Jc=36285,Qc=36286,Vp=3200,Wp=3201,Eh=0,Xp=1,Mi="",Tt="srgb",Ks="srgb-linear",sa="linear",lt="srgb",cs=7680,yu=519,$p=512,qp=513,Yp=514,Ch=515,jp=516,Kp=517,Zp=518,Jp=519,el=35044,Su="300 es",Zn=2e3,Wo=2001;class Zs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ya=Math.PI/180,tl=180/Math.PI;function wi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function Ht(i,e,t){return Math.max(e,Math.min(t,i))}function Qp(i,e){return(i%e+e)%e}function Sa(i,e,t){return(1-t)*i+t*e}function Pn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Oe{constructor(e=0,t=0){Oe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ge{constructor(e,t,n,s,r,o,a,c,l){Ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],T=s[1],b=s[4],x=s[7],R=s[2],A=s[5],w=s[8];return r[0]=o*_+a*T+c*R,r[3]=o*m+a*b+c*A,r[6]=o*p+a*x+c*w,r[1]=l*_+u*T+d*R,r[4]=l*m+u*b+d*A,r[7]=l*p+u*x+d*w,r[2]=h*_+f*T+g*R,r[5]=h*m+f*b+g*A,r[8]=h*p+f*x+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*r,f=l*r-o*c,g=t*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(s*l-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=h*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ma.makeScale(e,t)),this}rotate(e){return this.premultiply(Ma.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ma.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ma=new Ge;function Ah(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function em(){const i=Xo("canvas");return i.style.display="block",i}const Mu={};function gr(i){i in Mu||(Mu[i]=!0,console.warn(i))}function tm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function nm(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function im(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const tt={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===lt&&(i.r=Jn(i.r),i.g=Jn(i.g),i.b=Jn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===lt&&(i.r=ks(i.r),i.g=ks(i.g),i.b=ks(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Mi?sa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const bu=[.64,.33,.3,.6,.15,.06],Tu=[.2126,.7152,.0722],Eu=[.3127,.329],Cu=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Au=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);tt.define({[Ks]:{primaries:bu,whitePoint:Eu,transfer:sa,toXYZ:Cu,fromXYZ:Au,luminanceCoefficients:Tu,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:bu,whitePoint:Eu,transfer:lt,toXYZ:Cu,fromXYZ:Au,luminanceCoefficients:Tu,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}});let ls;class sm{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ls===void 0&&(ls=Xo("canvas")),ls.width=e.width,ls.height=e.height;const n=ls.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ls}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Jn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Jn(t[n]/255)*255):t[n]=Jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let rm=0;class wh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ba(s[o].image)):r.push(ba(s[o]))}else r=ba(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ba(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let om=0;class Xt extends Zs{constructor(e=Xt.DEFAULT_IMAGE,t=Xt.DEFAULT_MAPPING,n=jn,s=jn,r=Ln,o=Yi,a=Sn,c=ei,l=Xt.DEFAULT_ANISOTROPY,u=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=wi(),this.name="",this.source=new wh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case En:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case Ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case En:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case Ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=ph;Xt.DEFAULT_ANISOTROPY=1;class Et{constructor(e=0,t=0,n=0,s=1){Et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,x=(f+1)/2,R=(p+1)/2,A=(u+h)/4,w=(d+_)/4,P=(g+m)/4;return b>x&&b>R?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=w/n):x>R?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=P/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=w/r,s=P/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(d-_)/T,this.z=(h-u)/T,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class am extends Zs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Xt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new wh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qi extends am{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Rh extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cm extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xr{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3];const h=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(d!==_||c!==h||l!==f||u!==g){let m=1-a;const p=c*h+l*f+u*g+d*_,T=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const R=Math.sqrt(b),A=Math.atan2(R,p*T);m=Math.sin(m*A)/R,a=Math.sin(a*A)/R}const x=a*T;if(c=c*m+h*x,l=l*m+f*x,u=u*m+g*x,d=d*m+_*x,m===1-a){const R=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=R,l*=R,u*=R,d*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-a*f,e[t+2]=l*g+u*f+a*h-c*d,e[t+3]=u*g-a*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),d=a(r/2),h=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ht(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,n=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ta.copy(this).projectOnVector(e),this.sub(Ta)}reflect(e){return this.sub(Ta.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ta=new U,wu=new Xr;class $r{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rr),to.subVectors(this.max,rr),us.subVectors(e.a,rr),ds.subVectors(e.b,rr),hs.subVectors(e.c,rr),ai.subVectors(ds,us),ci.subVectors(hs,ds),ki.subVectors(us,hs);let t=[0,-ai.z,ai.y,0,-ci.z,ci.y,0,-ki.z,ki.y,ai.z,0,-ai.x,ci.z,0,-ci.x,ki.z,0,-ki.x,-ai.y,ai.x,0,-ci.y,ci.x,0,-ki.y,ki.x,0];return!Ea(t,us,ds,hs,to)||(t=[1,0,0,0,1,0,0,0,1],!Ea(t,us,ds,hs,to))?!1:(no.crossVectors(ai,ci),t=[no.x,no.y,no.z],Ea(t,us,ds,hs,to))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const kn=[new U,new U,new U,new U,new U,new U,new U,new U],vn=new U,eo=new $r,us=new U,ds=new U,hs=new U,ai=new U,ci=new U,ki=new U,rr=new U,to=new U,no=new U,Fi=new U;function Ea(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Fi.fromArray(i,r);const a=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),c=e.dot(Fi),l=t.dot(Fi),u=n.dot(Fi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const lm=new $r,or=new U,Ca=new U;class kl{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):lm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);const t=or.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(or,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ca.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(Ca)),this.expandByPoint(or.copy(e.center).sub(Ca))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Fn=new U,Aa=new U,io=new U,li=new U,wa=new U,so=new U,Ra=new U;class um{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Aa.copy(e).add(t).multiplyScalar(.5),io.copy(t).sub(e).normalize(),li.copy(this.origin).sub(Aa);const r=e.distanceTo(t)*.5,o=-this.direction.dot(io),a=li.dot(this.direction),c=-li.dot(io),l=li.lengthSq(),u=Math.abs(1-o*o);let d,h,f,g;if(u>0)if(d=o*c-a,h=o*a-c,g=r*u,d>=0)if(h>=-g)if(h<=g){const _=1/u;d*=_,h*=_,f=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Aa).addScaledVector(io,h),f}intersectSphere(e,t){Fn.subVectors(e.center,this.origin);const n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,s,r){wa.subVectors(t,e),so.subVectors(n,e),Ra.crossVectors(wa,so);let o=this.direction.dot(Ra),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;li.subVectors(this.origin,e);const c=a*this.direction.dot(so.crossVectors(li,so));if(c<0)return null;const l=a*this.direction.dot(wa.cross(li));if(l<0||c+l>o)return null;const u=-a*li.dot(Ra);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class St{constructor(e,t,n,s,r,o,a,c,l,u,d,h,f,g,_,m){St.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,d,h,f,g,_,m)}set(e,t,n,s,r,o,a,c,l,u,d,h,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new St().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/fs.setFromMatrixColumn(e,0).length(),r=1/fs.setFromMatrixColumn(e,1).length(),o=1/fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=o*u,f=o*d,g=a*u,_=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-_*l,t[9]=-a*c,t[2]=_-h*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*u,f=c*d,g=l*u,_=l*d;t[0]=h+_*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=_+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*u,f=c*d,g=l*u,_=l*d;t[0]=h-_*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*u,f=o*d,g=a*u,_=a*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+_,t[1]=c*d,t[5]=_*l+h,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-h*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-_*d}else if(e.order==="XZY"){const h=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+_,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dm,e,hm)}lookAt(e,t,n){const s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ui.crossVectors(n,nn),ui.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ui.crossVectors(n,nn)),ui.normalize(),ro.crossVectors(nn,ui),s[0]=ui.x,s[4]=ro.x,s[8]=nn.x,s[1]=ui.y,s[5]=ro.y,s[9]=nn.y,s[2]=ui.z,s[6]=ro.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],T=n[3],b=n[7],x=n[11],R=n[15],A=s[0],w=s[4],P=s[8],S=s[12],v=s[1],E=s[5],L=s[9],I=s[13],G=s[2],D=s[6],B=s[10],W=s[14],H=s[3],ee=s[7],ne=s[11],q=s[15];return r[0]=o*A+a*v+c*G+l*H,r[4]=o*w+a*E+c*D+l*ee,r[8]=o*P+a*L+c*B+l*ne,r[12]=o*S+a*I+c*W+l*q,r[1]=u*A+d*v+h*G+f*H,r[5]=u*w+d*E+h*D+f*ee,r[9]=u*P+d*L+h*B+f*ne,r[13]=u*S+d*I+h*W+f*q,r[2]=g*A+_*v+m*G+p*H,r[6]=g*w+_*E+m*D+p*ee,r[10]=g*P+_*L+m*B+p*ne,r[14]=g*S+_*I+m*W+p*q,r[3]=T*A+b*v+x*G+R*H,r[7]=T*w+b*E+x*D+R*ee,r[11]=T*P+b*L+x*B+R*ne,r[15]=T*S+b*I+x*W+R*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*d-s*l*d-r*a*h+n*l*h+s*a*f-n*c*f)+_*(+t*c*f-t*l*h+r*o*h-s*o*f+s*l*u-r*c*u)+m*(+t*l*d-t*a*f-r*o*d+n*o*f+r*a*u-n*l*u)+p*(-s*a*u-t*c*d+t*a*h+s*o*d-n*o*h+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],T=d*m*l-_*h*l+_*c*f-a*m*f-d*c*p+a*h*p,b=g*h*l-u*m*l-g*c*f+o*m*f+u*c*p-o*h*p,x=u*_*l-g*d*l+g*a*f-o*_*f-u*a*p+o*d*p,R=g*d*c-u*_*c-g*a*h+o*_*h+u*a*m-o*d*m,A=t*T+n*b+s*x+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return e[0]=T*w,e[1]=(_*h*r-d*m*r-_*s*f+n*m*f+d*s*p-n*h*p)*w,e[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*w,e[3]=(d*c*r-a*h*r-d*s*l+n*h*l+a*s*f-n*c*f)*w,e[4]=b*w,e[5]=(u*m*r-g*h*r+g*s*f-t*m*f-u*s*p+t*h*p)*w,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*w,e[7]=(o*h*r-u*c*r+u*s*l-t*h*l-o*s*f+t*c*f)*w,e[8]=x*w,e[9]=(g*d*r-u*_*r-g*n*f+t*_*f+u*n*p-t*d*p)*w,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*p+t*a*p)*w,e[11]=(u*a*r-o*d*r-u*n*l+t*d*l+o*n*f-t*a*f)*w,e[12]=R*w,e[13]=(u*_*s-g*d*s+g*n*h-t*_*h-u*n*m+t*d*m)*w,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*m-t*a*m)*w,e[15]=(o*d*s-u*a*s+u*n*c-t*d*c-o*n*h+t*a*h)*w,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,h=r*l,f=r*u,g=r*d,_=o*u,m=o*d,p=a*d,T=c*l,b=c*u,x=c*d,R=n.x,A=n.y,w=n.z;return s[0]=(1-(_+p))*R,s[1]=(f+x)*R,s[2]=(g-b)*R,s[3]=0,s[4]=(f-x)*A,s[5]=(1-(h+p))*A,s[6]=(m+T)*A,s[7]=0,s[8]=(g+b)*w,s[9]=(m-T)*w,s[10]=(1-(h+_))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=fs.set(s[0],s[1],s[2]).length();const o=fs.set(s[4],s[5],s[6]).length(),a=fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xn.copy(this);const l=1/r,u=1/o,d=1/a;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=u,xn.elements[5]*=u,xn.elements[6]*=u,xn.elements[8]*=d,xn.elements[9]*=d,xn.elements[10]*=d,t.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Zn){const c=this.elements,l=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s);let f,g;if(a===Zn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Wo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Zn){const c=this.elements,l=1/(t-e),u=1/(n-s),d=1/(o-r),h=(t+e)*l,f=(n+s)*u;let g,_;if(a===Zn)g=(o+r)*d,_=-2*d;else if(a===Wo)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const fs=new U,xn=new St,dm=new U(0,0,0),hm=new U(1,1,1),ui=new U,ro=new U,nn=new U,Ru=new St,Pu=new Xr;class In{constructor(e=0,t=0,n=0,s=In.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ru.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ru,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class Ph{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let fm=0;const Lu=new U,ps=new Xr,On=new St,oo=new U,ar=new U,pm=new U,mm=new Xr,Du=new U(1,0,0),Iu=new U(0,1,0),Uu=new U(0,0,1),Nu={type:"added"},gm={type:"removed"},ms={type:"childadded",child:null},Pa={type:"childremoved",child:null};class Nt extends Zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nt.DEFAULT_UP.clone();const e=new U,t=new In,n=new Xr,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new Ge}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=Nt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ph,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(Du,e)}rotateY(e){return this.rotateOnAxis(Iu,e)}rotateZ(e){return this.rotateOnAxis(Uu,e)}translateOnAxis(e,t){return Lu.copy(e).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Du,e)}translateY(e){return this.translateOnAxis(Iu,e)}translateZ(e){return this.translateOnAxis(Uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oo.copy(e):oo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(ar,oo,this.up):On.lookAt(oo,ar,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(On),this.quaternion.premultiply(ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nu),ms.child=e,this.dispatchEvent(ms),ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gm),Pa.child=e,this.dispatchEvent(Pa),Pa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nu),ms.child=e,this.dispatchEvent(ms),ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,e,pm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Nt.DEFAULT_UP=new U(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new U,Bn=new U,La=new U,zn=new U,gs=new U,_s=new U,ku=new U,Da=new U,Ia=new U,Ua=new U,Na=new Et,ka=new Et,Fa=new Et;class pn{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yn.subVectors(e,t),s.cross(yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yn.subVectors(s,t),Bn.subVectors(n,t),La.subVectors(e,t);const o=yn.dot(yn),a=yn.dot(Bn),c=yn.dot(La),l=Bn.dot(Bn),u=Bn.dot(La),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(l*c-a*u)*h,g=(o*u-a*c)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zn.x),c.addScaledVector(o,zn.y),c.addScaledVector(a,zn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Na.setScalar(0),ka.setScalar(0),Fa.setScalar(0),Na.fromBufferAttribute(e,t),ka.fromBufferAttribute(e,n),Fa.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Na,r.x),o.addScaledVector(ka,r.y),o.addScaledVector(Fa,r.z),o}static isFrontFacing(e,t,n,s){return yn.subVectors(n,t),Bn.subVectors(e,t),yn.cross(Bn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),yn.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return pn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;gs.subVectors(s,n),_s.subVectors(r,n),Da.subVectors(e,n);const c=gs.dot(Da),l=_s.dot(Da);if(c<=0&&l<=0)return t.copy(n);Ia.subVectors(e,s);const u=gs.dot(Ia),d=_s.dot(Ia);if(u>=0&&d<=u)return t.copy(s);const h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(gs,o);Ua.subVectors(e,r);const f=gs.dot(Ua),g=_s.dot(Ua);if(g>=0&&f<=g)return t.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(_s,a);const m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return ku.subVectors(r,s),a=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(ku,a);const p=1/(m+_+h);return o=_*p,a=h*p,t.copy(n).addScaledVector(gs,o).addScaledVector(_s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},ao={h:0,s:0,l:0};function Oa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=Qp(e,1),t=Ht(t,0,1),n=Ht(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Oa(o,r,e+1/3),this.g=Oa(o,r,e),this.b=Oa(o,r,e-1/3)}return tt.toWorkingColorSpace(this,s),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){const n=Lh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return tt.fromWorkingColorSpace(Bt.copy(this),e),Math.round(Ht(Bt.r*255,0,255))*65536+Math.round(Ht(Bt.g*255,0,255))*256+Math.round(Ht(Bt.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Bt.copy(this),t);const n=Bt.r,s=Bt.g,r=Bt.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Tt){tt.fromWorkingColorSpace(Bt.copy(this),e);const t=Bt.r,n=Bt.g,s=Bt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(ao);const n=Sa(di.h,ao.h,t),s=Sa(di.s,ao.s,t),r=Sa(di.l,ao.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new Ke;Ke.NAMES=Lh;let _m=0;class Js extends Zs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=wi(),this.name="",this.blending=Us,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gc,this.blendDst=_c,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==Pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gc&&(n.blendSrc=this.blendSrc),this.blendDst!==_c&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Rt extends Js{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ct=new U,co=new Oe;class bn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=el,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==el&&(e.usage=this.usage),e}}class Dh extends bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ih extends bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ht extends bn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let vm=0;const ln=new St,Ba=new Nt,vs=new U,sn=new $r,cr=new $r,Dt=new U;class qt extends Zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ah(e)?Ih:Dh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return Ba.lookAt(e),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $r);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Dt.addVectors(sn.min,cr.min),sn.expandByPoint(Dt),Dt.addVectors(sn.max,cr.max),sn.expandByPoint(Dt)):(sn.expandByPoint(cr.min),sn.expandByPoint(cr.max))}sn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Dt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Dt.fromBufferAttribute(a,l),c&&(vs.fromBufferAttribute(e,l),Dt.add(vs)),s=Math.max(s,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new U,c[P]=new U;const l=new U,u=new U,d=new U,h=new Oe,f=new Oe,g=new Oe,_=new U,m=new U;function p(P,S,v){l.fromBufferAttribute(n,P),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,v),h.fromBufferAttribute(r,P),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),u.sub(l),d.sub(l),f.sub(h),g.sub(h);const E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(E),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(E),a[P].add(_),a[S].add(_),a[v].add(_),c[P].add(m),c[S].add(m),c[v].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,S=T.length;P<S;++P){const v=T[P],E=v.start,L=v.count;for(let I=E,G=E+L;I<G;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const b=new U,x=new U,R=new U,A=new U;function w(P){R.fromBufferAttribute(s,P),A.copy(R);const S=a[P];b.copy(S),b.sub(R.multiplyScalar(R.dot(S))).normalize(),x.crossVectors(A,S);const E=x.dot(c[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,E)}for(let P=0,S=T.length;P<S;++P){const v=T[P],E=v.start,L=v.count;for(let I=E,G=E+L;I<G;I+=3)w(e.getX(I+0)),w(e.getX(I+1)),w(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,u=new U,d=new U;if(e)for(let h=0,f=e.count;h<f;h+=3){const g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*u;for(let p=0;p<u;p++)h[g++]=l[f++]}return new bn(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new qt,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){const h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){const f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fu=new St,Oi=new um,lo=new kl,Ou=new U,uo=new U,ho=new U,fo=new U,za=new U,po=new U,Bu=new U,mo=new U;class re extends Nt{constructor(e=new qt,t=new Rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){po.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],d=r[c];u!==0&&(za.fromBufferAttribute(d,e),o?po.addScaledVector(za,u):po.addScaledVector(za.sub(t),u))}t.add(po)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(r),Oi.copy(e.ray).recast(e.near),!(lo.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(lo,Ou)===null||Oi.origin.distanceToSquared(Ou)>(e.far-e.near)**2))&&(Fu.copy(r).invert(),Oi.copy(e.ray).applyMatrix4(Fu),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Oi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=o[m.materialIndex],T=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=T,R=b;x<R;x+=3){const A=a.getX(x),w=a.getX(x+1),P=a.getX(x+2);s=go(this,p,e,n,l,u,d,A,w,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const T=a.getX(m),b=a.getX(m+1),x=a.getX(m+2);s=go(this,o,e,n,l,u,d,T,b,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=o[m.materialIndex],T=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=T,R=b;x<R;x+=3){const A=x,w=x+1,P=x+2;s=go(this,p,e,n,l,u,d,A,w,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const T=m,b=m+1,x=m+2;s=go(this,o,e,n,l,u,d,T,b,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function xm(i,e,t,n,s,r,o,a){let c;if(e.side===en?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Pi,a),c===null)return null;mo.copy(a),mo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(mo);return l<t.near||l>t.far?null:{distance:l,point:mo.clone(),object:i}}function go(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,uo),i.getVertexPosition(c,ho),i.getVertexPosition(l,fo);const u=xm(i,e,t,n,uo,ho,fo,Bu);if(u){const d=new U;pn.getBarycoord(Bu,uo,ho,fo,d),s&&(u.uv=pn.getInterpolatedAttribute(s,a,c,l,d,new Oe)),r&&(u.uv1=pn.getInterpolatedAttribute(r,a,c,l,d,new Oe)),o&&(u.normal=pn.getInterpolatedAttribute(o,a,c,l,d,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new U,materialIndex:0};pn.getNormal(uo,ho,fo,h.normal),u.face=h,u.barycoord=d}return u}class Ee extends qt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],d=[];let h=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(d,2));function g(_,m,p,T,b,x,R,A,w,P,S){const v=x/w,E=R/P,L=x/2,I=R/2,G=A/2,D=w+1,B=P+1;let W=0,H=0;const ee=new U;for(let ne=0;ne<B;ne++){const q=ne*E-I;for(let j=0;j<D;j++){const oe=j*v-L;ee[_]=oe*T,ee[m]=q*b,ee[p]=G,l.push(ee.x,ee.y,ee.z),ee[_]=0,ee[m]=0,ee[p]=A>0?1:-1,u.push(ee.x,ee.y,ee.z),d.push(j/w),d.push(1-ne/P),W+=1}}for(let ne=0;ne<P;ne++)for(let q=0;q<w;q++){const j=h+q+D*ne,oe=h+q+D*(ne+1),F=h+(q+1)+D*(ne+1),Y=h+(q+1)+D*ne;c.push(j,oe,Y),c.push(oe,F,Y),H+=6}a.addGroup(f,H,S),f+=H,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ee(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Vs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Wt(i){const e={};for(let t=0;t<i.length;t++){const n=Vs(i[t]);for(const s in n)e[s]=n[s]}return e}function ym(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Uh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const Sm={clone:Vs,merge:Wt};var Mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Li extends Js{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mm,this.fragmentShader=bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Nh extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Zn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hi=new U,zu=new Oe,Hu=new Oe;class dn extends Nh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=tl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tl*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,zu,Hu),t.subVectors(Hu,zu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ya*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const xs=-90,ys=1;class Tm extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new dn(xs,ys,e,t);s.layers=this.layers,this.add(s);const r=new dn(xs,ys,e,t);r.layers=this.layers,this.add(r);const o=new dn(xs,ys,e,t);o.layers=this.layers,this.add(o);const a=new dn(xs,ys,e,t);a.layers=this.layers,this.add(a);const c=new dn(xs,ys,e,t);c.layers=this.layers,this.add(c);const l=new dn(xs,ys,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class kh extends Xt{constructor(e,t,n,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Bs,super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Em extends Qi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new kh(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ln}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ee(5,5,5),r=new Li({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Ci});r.uniforms.tEquirect.value=t;const o=new re(s,r),a=t.minFilter;return t.minFilter===Yi&&(t.minFilter=Ln),new Tm(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const Ha=new U,Cm=new U,Am=new Ge;class Gi{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ha.subVectors(n,t).cross(Cm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ha),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Am.getNormalMatrix(e),s=this.coplanarPoint(Ha).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bi=new kl,_o=new U;class Fl{constructor(e=new Gi,t=new Gi,n=new Gi,s=new Gi,r=new Gi,o=new Gi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],h=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],T=s[13],b=s[14],x=s[15];if(n[0].setComponents(c-r,h-l,m-f,x-p).normalize(),n[1].setComponents(c+r,h+l,m+f,x+p).normalize(),n[2].setComponents(c+o,h+u,m+g,x+T).normalize(),n[3].setComponents(c-o,h-u,m-g,x-T).normalize(),n[4].setComponents(c-a,h-d,m-_,x-b).normalize(),t===Zn)n[5].setComponents(c+a,h+d,m+_,x+b).normalize();else if(t===Wo)n[5].setComponents(a,d,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){return Bi.center.set(0,0,0),Bi.radius=.7071067811865476,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(_o.x=s.normal.x>0?e.max.x:e.min.x,_o.y=s.normal.y>0?e.max.y:e.min.y,_o.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_o)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Fh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wm(i){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){const g=d[h],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class hn extends qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,d=e/a,h=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const T=p*h-o;for(let b=0;b<l;b++){const x=b*d-r;g.push(x,-T,0),_.push(0,0,1),m.push(b/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let T=0;T<a;T++){const b=T+l*p,x=T+l*(p+1),R=T+1+l*(p+1),A=T+1+l*p;f.push(b,x,A),f.push(x,R,A)}this.setIndex(f),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hn(e.width,e.height,e.widthSegments,e.heightSegments)}}var Rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pm=`#ifdef USE_ALPHAHASH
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
#endif`,Lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nm=`#ifdef USE_AOMAP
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
#endif`,km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fm=`#ifdef USE_BATCHING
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
#endif`,Om=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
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
#endif`,Vm=`#ifdef USE_BUMPMAP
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jm=`#define PI 3.141592653589793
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
} // validated`,Qm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,eg=`vec3 transformedNormal = objectNormal;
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
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ag=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yg=`uniform bool receiveShadow;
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
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cg=`PhysicalMaterial material;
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
#endif`,Ag=`struct PhysicalMaterial {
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
}`,wg=`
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Og=`#if defined( USE_POINTS_UV )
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
#endif`,Bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zg=`#ifdef USE_NORMALMAP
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
#endif`,Jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f0=`float getShadowMask() {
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
}`,p0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,v0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const w0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R0=`uniform sampler2D t2D;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`#include <common>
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
}`,N0=`#if DEPTH_PACKING == 3200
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
}`,k0=`#define DISTANCE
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
}`,F0=`#define DISTANCE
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`uniform float scale;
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
}`,H0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,V0=`uniform vec3 diffuse;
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
}`,W0=`#define LAMBERT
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
}`,X0=`#define LAMBERT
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
}`,$0=`#define MATCAP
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
}`,q0=`#define MATCAP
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
}`,Y0=`#define NORMAL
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
}`,j0=`#define NORMAL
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
}`,K0=`#define PHONG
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
}`,Z0=`#define PHONG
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
}`,J0=`#define STANDARD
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
}`,Q0=`#define STANDARD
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
}`,e_=`#define TOON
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
}`,t_=`#define TOON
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
}`,n_=`uniform float size;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 color;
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
}`,o_=`uniform float rotation;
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
}`,a_=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Rm,alphahash_pars_fragment:Pm,alphamap_fragment:Lm,alphamap_pars_fragment:Dm,alphatest_fragment:Im,alphatest_pars_fragment:Um,aomap_fragment:Nm,aomap_pars_fragment:km,batching_pars_vertex:Fm,batching_vertex:Om,begin_vertex:Bm,beginnormal_vertex:zm,bsdfs:Hm,iridescence_fragment:Gm,bumpmap_pars_fragment:Vm,clipping_planes_fragment:Wm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:$m,clipping_planes_vertex:qm,color_fragment:Ym,color_pars_fragment:jm,color_pars_vertex:Km,color_vertex:Zm,common:Jm,cube_uv_reflection_fragment:Qm,defaultnormal_vertex:eg,displacementmap_pars_vertex:tg,displacementmap_vertex:ng,emissivemap_fragment:ig,emissivemap_pars_fragment:sg,colorspace_fragment:rg,colorspace_pars_fragment:og,envmap_fragment:ag,envmap_common_pars_fragment:cg,envmap_pars_fragment:lg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:Sg,envmap_vertex:dg,fog_vertex:hg,fog_pars_vertex:fg,fog_fragment:pg,fog_pars_fragment:mg,gradientmap_pars_fragment:gg,lightmap_pars_fragment:_g,lights_lambert_fragment:vg,lights_lambert_pars_fragment:xg,lights_pars_begin:yg,lights_toon_fragment:Mg,lights_toon_pars_fragment:bg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Eg,lights_physical_fragment:Cg,lights_physical_pars_fragment:Ag,lights_fragment_begin:wg,lights_fragment_maps:Rg,lights_fragment_end:Pg,logdepthbuf_fragment:Lg,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Ig,logdepthbuf_vertex:Ug,map_fragment:Ng,map_pars_fragment:kg,map_particle_fragment:Fg,map_particle_pars_fragment:Og,metalnessmap_fragment:Bg,metalnessmap_pars_fragment:zg,morphinstance_vertex:Hg,morphcolor_vertex:Gg,morphnormal_vertex:Vg,morphtarget_pars_vertex:Wg,morphtarget_vertex:Xg,normal_fragment_begin:$g,normal_fragment_maps:qg,normal_pars_fragment:Yg,normal_pars_vertex:jg,normal_vertex:Kg,normalmap_pars_fragment:Zg,clearcoat_normal_fragment_begin:Jg,clearcoat_normal_fragment_maps:Qg,clearcoat_pars_fragment:e0,iridescence_pars_fragment:t0,opaque_fragment:n0,packing:i0,premultiplied_alpha_fragment:s0,project_vertex:r0,dithering_fragment:o0,dithering_pars_fragment:a0,roughnessmap_fragment:c0,roughnessmap_pars_fragment:l0,shadowmap_pars_fragment:u0,shadowmap_pars_vertex:d0,shadowmap_vertex:h0,shadowmask_pars_fragment:f0,skinbase_vertex:p0,skinning_pars_vertex:m0,skinning_vertex:g0,skinnormal_vertex:_0,specularmap_fragment:v0,specularmap_pars_fragment:x0,tonemapping_fragment:y0,tonemapping_pars_fragment:S0,transmission_fragment:M0,transmission_pars_fragment:b0,uv_pars_fragment:T0,uv_pars_vertex:E0,uv_vertex:C0,worldpos_vertex:A0,background_vert:w0,background_frag:R0,backgroundCube_vert:P0,backgroundCube_frag:L0,cube_vert:D0,cube_frag:I0,depth_vert:U0,depth_frag:N0,distanceRGBA_vert:k0,distanceRGBA_frag:F0,equirect_vert:O0,equirect_frag:B0,linedashed_vert:z0,linedashed_frag:H0,meshbasic_vert:G0,meshbasic_frag:V0,meshlambert_vert:W0,meshlambert_frag:X0,meshmatcap_vert:$0,meshmatcap_frag:q0,meshnormal_vert:Y0,meshnormal_frag:j0,meshphong_vert:K0,meshphong_frag:Z0,meshphysical_vert:J0,meshphysical_frag:Q0,meshtoon_vert:e_,meshtoon_frag:t_,points_vert:n_,points_frag:i_,shadow_vert:s_,shadow_frag:r_,sprite_vert:o_,sprite_frag:a_},ge={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Rn={basic:{uniforms:Wt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Wt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ke(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Wt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Wt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Wt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ke(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Wt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Wt([ge.points,ge.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Wt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Wt([ge.common,ge.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Wt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Wt([ge.sprite,ge.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Wt([ge.common,ge.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Wt([ge.lights,ge.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Rn.physical={uniforms:Wt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const vo={r:0,b:0,g:0},zi=new In,c_=new St;function l_(i,e,t,n,s,r,o){const a=new Ke(0);let c=r===!0?0:1,l,u,d=null,h=0,f=null;function g(T){let b=T.isScene===!0?T.background:null;return b&&b.isTexture&&(b=(T.backgroundBlurriness>0?t:e).get(b)),b}function _(T){let b=!1;const x=g(T);x===null?p(a,c):x&&x.isColor&&(p(x,1),b=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,b){const x=g(b);x&&(x.isCubeTexture||x.mapping===ia)?(u===void 0&&(u=new re(new Ee(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:Vs(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),zi.copy(b.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(c_.makeRotationFromEuler(zi)),u.material.toneMapped=tt.getTransfer(x.colorSpace)!==lt,(d!==x||h!==x.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=x,h=x.version,f=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new re(new hn(2,2),new Li({name:"BackgroundMaterial",uniforms:Vs(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=tt.getTransfer(x.colorSpace)!==lt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||h!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=x,h=x.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function p(T,b){T.getRGB(vo,Uh(i)),n.buffers.color.setClear(vo.r,vo.g,vo.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(T,b=1){a.set(T),c=b,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,p(a,c)},render:_,addToRenderList:m}}function u_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,o=!1;function a(v,E,L,I,G){let D=!1;const B=d(I,L,E);r!==B&&(r=B,l(r.object)),D=f(v,I,L,G),D&&g(v,I,L,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,x(v,E,L,I),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function d(v,E,L){const I=L.wireframe===!0;let G=n[v.id];G===void 0&&(G={},n[v.id]=G);let D=G[E.id];D===void 0&&(D={},G[E.id]=D);let B=D[I];return B===void 0&&(B=h(c()),D[I]=B),B}function h(v){const E=[],L=[],I=[];for(let G=0;G<t;G++)E[G]=0,L[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:L,attributeDivisors:I,object:v,attributes:{},index:null}}function f(v,E,L,I){const G=r.attributes,D=E.attributes;let B=0;const W=L.getAttributes();for(const H in W)if(W[H].location>=0){const ne=G[H];let q=D[H];if(q===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(q=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(q=v.instanceColor)),ne===void 0||ne.attribute!==q||q&&ne.data!==q.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function g(v,E,L,I){const G={},D=E.attributes;let B=0;const W=L.getAttributes();for(const H in W)if(W[H].location>=0){let ne=D[H];ne===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(ne=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(ne=v.instanceColor));const q={};q.attribute=ne,ne&&ne.data&&(q.data=ne.data),G[H]=q,B++}r.attributes=G,r.attributesNum=B,r.index=I}function _(){const v=r.newAttributes;for(let E=0,L=v.length;E<L;E++)v[E]=0}function m(v){p(v,0)}function p(v,E){const L=r.newAttributes,I=r.enabledAttributes,G=r.attributeDivisors;L[v]=1,I[v]===0&&(i.enableVertexAttribArray(v),I[v]=1),G[v]!==E&&(i.vertexAttribDivisor(v,E),G[v]=E)}function T(){const v=r.newAttributes,E=r.enabledAttributes;for(let L=0,I=E.length;L<I;L++)E[L]!==v[L]&&(i.disableVertexAttribArray(L),E[L]=0)}function b(v,E,L,I,G,D,B){B===!0?i.vertexAttribIPointer(v,E,L,G,D):i.vertexAttribPointer(v,E,L,I,G,D)}function x(v,E,L,I){_();const G=I.attributes,D=L.getAttributes(),B=E.defaultAttributeValues;for(const W in D){const H=D[W];if(H.location>=0){let ee=G[W];if(ee===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(ee=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(ee=v.instanceColor)),ee!==void 0){const ne=ee.normalized,q=ee.itemSize,j=e.get(ee);if(j===void 0)continue;const oe=j.buffer,F=j.type,Y=j.bytesPerElement,ce=F===i.INT||F===i.UNSIGNED_INT||ee.gpuType===Pl;if(ee.isInterleavedBufferAttribute){const ie=ee.data,ve=ie.stride,Ae=ee.offset;if(ie.isInstancedInterleavedBuffer){for(let Ue=0;Ue<H.locationSize;Ue++)p(H.location+Ue,ie.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ue=0;Ue<H.locationSize;Ue++)m(H.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Ue=0;Ue<H.locationSize;Ue++)b(H.location+Ue,q/H.locationSize,F,ne,ve*Y,(Ae+q/H.locationSize*Ue)*Y,ce)}else{if(ee.isInstancedBufferAttribute){for(let ie=0;ie<H.locationSize;ie++)p(H.location+ie,ee.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ie=0;ie<H.locationSize;ie++)m(H.location+ie);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let ie=0;ie<H.locationSize;ie++)b(H.location+ie,q/H.locationSize,F,ne,q*Y,q/H.locationSize*ie*Y,ce)}}else if(B!==void 0){const ne=B[W];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(H.location,ne);break;case 3:i.vertexAttrib3fv(H.location,ne);break;case 4:i.vertexAttrib4fv(H.location,ne);break;default:i.vertexAttrib1fv(H.location,ne)}}}}T()}function R(){P();for(const v in n){const E=n[v];for(const L in E){const I=E[L];for(const G in I)u(I[G].object),delete I[G];delete E[L]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;const E=n[v.id];for(const L in E){const I=E[L];for(const G in I)u(I[G].object),delete I[G];delete E[L]}delete n[v.id]}function w(v){for(const E in n){const L=n[E];if(L[v.id]===void 0)continue;const I=L[v.id];for(const G in I)u(I[G].object),delete I[G];delete L[v.id]}}function P(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:T}}function d_(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),t.update(u,n,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,n,1)}function c(l,u,d,h){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*h[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function h_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Sn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const P=w===Wr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==ei&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Kn&&!P)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:R,maxSamples:A}}function f_(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Gi,a=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{const T=r?0:n,b=T*4;let x=p.clippingState||null;c.value=x,x=u(g,h,b,f);for(let R=0;R!==b;++R)x[R]=t[R];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,T=h.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,x=f;b!==_;++b,x+=4)o.copy(d[b]).applyMatrix4(T,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function p_(i){let e=new WeakMap;function t(o,a){return a===Ec?o.mapping=Bs:a===Cc&&(o.mapping=zs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ec||a===Cc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Em(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Oh extends Nh{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ls=4,Gu=[.125,.215,.35,.446,.526,.582],Xi=20,Ga=new Oh,Vu=new Ke;let Va=null,Wa=0,Xa=0,$a=!1;const Vi=(1+Math.sqrt(5))/2,Ss=1/Vi,Wu=[new U(-Vi,Ss,0),new U(Vi,Ss,0),new U(-Ss,0,Vi),new U(Ss,0,Vi),new U(0,Vi,-Ss),new U(0,Vi,Ss),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Xu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Va=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Va,Wa,Xa),this._renderer.xr.enabled=$a,e.scissorTest=!1,xo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bs||e.mapping===zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Va=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Wr,format:Sn,colorSpace:Ks,depthBuffer:!1},s=$u(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$u(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=m_(r)),this._blurMaterial=g_(r,e,t)}return s}_compileMaterial(e){const t=new re(this._lodPlanes[0],e);this._renderer.compile(t,Ga)}_sceneToCubeUV(e,t,n,s){const a=new dn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Vu),u.toneMapping=Ai,u.autoClear=!1;const f=new Rt({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new re(new Ee,f);let _=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(Vu),_=!0);for(let p=0;p<6;p++){const T=p%3;T===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):T===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const b=this._cubeSize;xo(s,T*b,p>2?b:0,b,b),u.setRenderTarget(s),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Bs||e.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;xo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ga)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wu[(s-r-1)%Wu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new re(this._lodPlanes[s],l),h=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Xi-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):Xi;m>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xi}`);const p=[];let T=0;for(let w=0;w<Xi;++w){const P=w/_,S=Math.exp(-P*P/2);p.push(S),w===0?T+=S:w<m&&(T+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/T;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:b}=this;h.dTheta.value=g,h.mipInt.value=b-n;const x=this._sizeLods[s],R=3*x*(s>b-Ls?s-b+Ls:0),A=4*(this._cubeSize-x);xo(t,R,A,3*x,2*x),c.setRenderTarget(t),c.render(d,Ga)}}function m_(i){const e=[],t=[],n=[];let s=i;const r=i-Ls+1+Gu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Ls?c=Gu[o-i+Ls-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,_=3,m=2,p=1,T=new Float32Array(_*g*f),b=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let A=0;A<f;A++){const w=A%3*2/3-1,P=A>2?0:-1,S=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];T.set(S,_*g*A),b.set(h,m*g*A);const v=[A,A,A,A,A,A];x.set(v,p*g*A)}const R=new qt;R.setAttribute("position",new bn(T,_)),R.setAttribute("uv",new bn(b,m)),R.setAttribute("faceIndex",new bn(x,p)),e.push(R),s>Ls&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $u(i,e,t){const n=new Qi(i,e,t);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function g_(i,e,t){const n=new Float32Array(Xi),s=new U(0,1,0);return new Li({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function qu(){return new Li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Yu(){return new Li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Ol(){return`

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
	`}function __(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ec||c===Cc,u=c===Bs||c===zs;if(l||u){let d=e.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Xu(i)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Xu(i)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function v_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&gr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function x_(i,e,t,n){const s={},r=new WeakMap;function o(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);for(const g in h.morphAttributes){const _=h.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}h.removeEventListener("dispose",o),delete s[h.id];const f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function c(d){const h=d.attributes;for(const g in h)e.update(h[g],i.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],i.ARRAY_BUFFER)}}function l(d){const h=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const T=f.array;_=f.version;for(let b=0,x=T.length;b<x;b+=3){const R=T[b+0],A=T[b+1],w=T[b+2];h.push(R,A,A,w,w,R)}}else if(g!==void 0){const T=g.array;_=g.version;for(let b=0,x=T.length/3-1;b<x;b+=3){const R=b+0,A=b+1,w=b+2;h.push(R,A,A,w,w,R)}}else return;const m=new(Ah(h)?Ih:Dh)(h,1);m.version=_;const p=r.get(d);p&&e.remove(p),r.set(d,m)}function u(d){const h=r.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function y_(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function l(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,h*o,g),t.update(f,n,g))}function u(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function d(h,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,_,0,g);let p=0;for(let T=0;T<g;T++)p+=f[T]*_[T];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function S_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function M_(i,e,t){const n=new WeakMap,s=new Et;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==d){let v=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var f=v;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],T=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let R=a.attributes.position.count*x,A=1;R>e.maxTextureSize&&(A=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const w=new Float32Array(R*A*4*d),P=new Rh(w,R,A,d);P.type=Kn,P.needsUpdate=!0;const S=x*4;for(let E=0;E<d;E++){const L=p[E],I=T[E],G=b[E],D=R*A*4*E;for(let B=0;B<L.count;B++){const W=B*S;g===!0&&(s.fromBufferAttribute(L,B),w[D+W+0]=s.x,w[D+W+1]=s.y,w[D+W+2]=s.z,w[D+W+3]=0),_===!0&&(s.fromBufferAttribute(I,B),w[D+W+4]=s.x,w[D+W+5]=s.y,w[D+W+6]=s.z,w[D+W+7]=0),m===!0&&(s.fromBufferAttribute(G,B),w[D+W+8]=s.x,w[D+W+9]=s.y,w[D+W+10]=s.z,w[D+W+11]=G.itemSize===4?s.w:1)}}h={count:d,texture:P,size:new Oe(R,A)},n.set(a,h),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function b_(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class Bh extends Xt{constructor(e,t,n,s,r,o,a,c,l,u=Ns){if(u!==Ns&&u!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ns&&(n=Ji),n===void 0&&u===Gs&&(n=Hs),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Mn,this.minFilter=c!==void 0?c:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const zh=new Xt,ju=new Bh(1,1),Hh=new Rh,Gh=new cm,Vh=new kh,Ku=[],Zu=[],Ju=new Float32Array(16),Qu=new Float32Array(9),ed=new Float32Array(4);function Qs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Ku[s];if(r===void 0&&(r=new Float32Array(s),Ku[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ra(i,e){let t=Zu[e];t===void 0&&(t=new Int32Array(e),Zu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function T_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function E_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function C_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function A_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function w_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;ed.set(n),i.uniformMatrix2fv(this.addr,!1,ed),Lt(t,n)}}function R_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Qu.set(n),i.uniformMatrix3fv(this.addr,!1,Qu),Lt(t,n)}}function P_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Ju.set(n),i.uniformMatrix4fv(this.addr,!1,Ju),Lt(t,n)}}function L_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function D_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function I_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function U_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function N_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function k_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function F_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function O_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function B_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ju.compareFunction=Ch,r=ju):r=zh,t.setTexture2D(e||r,s)}function z_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gh,s)}function H_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Vh,s)}function G_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hh,s)}function V_(i){switch(i){case 5126:return T_;case 35664:return E_;case 35665:return C_;case 35666:return A_;case 35674:return w_;case 35675:return R_;case 35676:return P_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return I_;case 35669:case 35673:return U_;case 5125:return N_;case 36294:return k_;case 36295:return F_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return G_}}function W_(i,e){i.uniform1fv(this.addr,e)}function X_(i,e){const t=Qs(e,this.size,2);i.uniform2fv(this.addr,t)}function $_(i,e){const t=Qs(e,this.size,3);i.uniform3fv(this.addr,t)}function q_(i,e){const t=Qs(e,this.size,4);i.uniform4fv(this.addr,t)}function Y_(i,e){const t=Qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function j_(i,e){const t=Qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function K_(i,e){const t=Qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Z_(i,e){i.uniform1iv(this.addr,e)}function J_(i,e){i.uniform2iv(this.addr,e)}function Q_(i,e){i.uniform3iv(this.addr,e)}function ev(i,e){i.uniform4iv(this.addr,e)}function tv(i,e){i.uniform1uiv(this.addr,e)}function nv(i,e){i.uniform2uiv(this.addr,e)}function iv(i,e){i.uniform3uiv(this.addr,e)}function sv(i,e){i.uniform4uiv(this.addr,e)}function rv(i,e,t){const n=this.cache,s=e.length,r=ra(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||zh,r[o])}function ov(i,e,t){const n=this.cache,s=e.length,r=ra(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Gh,r[o])}function av(i,e,t){const n=this.cache,s=e.length,r=ra(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Vh,r[o])}function cv(i,e,t){const n=this.cache,s=e.length,r=ra(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Hh,r[o])}function lv(i){switch(i){case 5126:return W_;case 35664:return X_;case 35665:return $_;case 35666:return q_;case 35674:return Y_;case 35675:return j_;case 35676:return K_;case 5124:case 35670:return Z_;case 35667:case 35671:return J_;case 35668:case 35672:return Q_;case 35669:case 35673:return ev;case 5125:return tv;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return cv}}class uv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=V_(t.type)}}class dv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lv(t.type)}}class hv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const qa=/(\w+)(\])?(\[|\.)?/g;function td(i,e){i.seq.push(e),i.map[e.id]=e}function fv(i,e,t){const n=i.name,s=n.length;for(qa.lastIndex=0;;){const r=qa.exec(n),o=qa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){td(t,l===void 0?new uv(a,i,e):new dv(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new hv(a),td(t,d)),t=d}}}class ko{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);fv(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function nd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const pv=37297;let mv=0;function gv(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const id=new Ge;function _v(i){tt._getMatrix(id,tt.workingColorSpace,i);const e=`mat3( ${id.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case sa:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+gv(i.getShaderSource(e),o)}else return s}function vv(i,e){const t=_v(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xv(i,e){let t;switch(e){case kp:t="Linear";break;case Fp:t="Reinhard";break;case Op:t="Cineon";break;case fh:t="ACESFilmic";break;case zp:t="AgX";break;case Hp:t="Neutral";break;case Bp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const yo=new U;function yv(){tt.getLuminanceCoefficients(yo);const i=yo.x.toFixed(4),e=yo.y.toFixed(4),t=yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function Mv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function _r(i){return i!==""}function rd(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function od(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(i){return i.replace(Tv,Cv)}const Ev=new Map;function Cv(i,e){let t=We[e];if(t===void 0){const n=Ev.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nl(t)}const Av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ad(i){return i.replace(Av,wv)}function wv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Rv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===mp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function Pv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Bs:case zs:e="ENVMAP_TYPE_CUBE";break;case ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Lv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case zs:e="ENVMAP_MODE_REFRACTION";break}return e}function Dv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hh:e="ENVMAP_BLENDING_MULTIPLY";break;case Up:e="ENVMAP_BLENDING_MIX";break;case Np:e="ENVMAP_BLENDING_ADD";break}return e}function Iv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Uv(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Rv(t),l=Pv(t),u=Lv(t),d=Dv(t),h=Iv(t),f=Sv(t),g=Mv(r),_=s.createProgram();let m,p,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_r).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_r).join(`
`),p.length>0&&(p+=`
`)):(m=[cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),p=[cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?We.tonemapping_pars_fragment:"",t.toneMapping!==Ai?xv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,vv("linearToOutputTexel",t.outputColorSpace),yv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),o=nl(o),o=rd(o,t),o=od(o,t),a=nl(a),a=rd(a,t),a=od(a,t),o=ad(o),a=ad(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Su?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=T+m+o,x=T+p+a,R=nd(s,s.VERTEX_SHADER,b),A=nd(s,s.FRAGMENT_SHADER,x);s.attachShader(_,R),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(E){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(_).trim(),I=s.getShaderInfoLog(R).trim(),G=s.getShaderInfoLog(A).trim();let D=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,A);else{const W=sd(s,R,"vertex"),H=sd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+W+`
`+H)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(I===""||G==="")&&(B=!1);B&&(E.diagnostics={runnable:D,programLog:L,vertexShader:{log:I,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(R),s.deleteShader(A),P=new ko(s,_),S=bv(s,_)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,pv)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=A,this}let Nv=0;class kv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Fv(e),t.set(e,n)),n}}class Fv{constructor(e){this.id=Nv++,this.code=e,this.usedTimes=0}}function Ov(i,e,t,n,s,r,o){const a=new Ph,c=new kv,l=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,v,E,L,I){const G=L.fog,D=I.geometry,B=S.isMeshStandardMaterial?L.environment:null,W=(S.isMeshStandardMaterial?t:e).get(S.envMap||B),H=W&&W.mapping===ia?W.image.height:null,ee=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const ne=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,q=ne!==void 0?ne.length:0;let j=0;D.morphAttributes.position!==void 0&&(j=1),D.morphAttributes.normal!==void 0&&(j=2),D.morphAttributes.color!==void 0&&(j=3);let oe,F,Y,ce;if(ee){const at=Rn[ee];oe=at.vertexShader,F=at.fragmentShader}else oe=S.vertexShader,F=S.fragmentShader,c.update(S),Y=c.getVertexShaderID(S),ce=c.getFragmentShaderID(S);const ie=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Ae=I.isInstancedMesh===!0,Ue=I.isBatchedMesh===!0,Je=!!S.map,Xe=!!S.matcap,Ye=!!W,k=!!S.aoMap,Mt=!!S.lightMap,Be=!!S.bumpMap,je=!!S.normalMap,Le=!!S.displacementMap,st=!!S.emissiveMap,De=!!S.metalnessMap,C=!!S.roughnessMap,y=S.anisotropy>0,V=S.clearcoat>0,se=S.dispersion>0,J=S.iridescence>0,Z=S.sheen>0,pe=S.transmission>0,he=y&&!!S.anisotropyMap,_e=V&&!!S.clearcoatMap,$e=V&&!!S.clearcoatNormalMap,le=V&&!!S.clearcoatRoughnessMap,be=J&&!!S.iridescenceMap,Ne=J&&!!S.iridescenceThicknessMap,ke=Z&&!!S.sheenColorMap,Te=Z&&!!S.sheenRoughnessMap,Qe=!!S.specularMap,Ve=!!S.specularColorMap,ft=!!S.specularIntensityMap,N=pe&&!!S.transmissionMap,xe=pe&&!!S.thicknessMap,Q=!!S.gradientMap,ae=!!S.alphaMap,Me=S.alphaTest>0,ye=!!S.alphaHash,ze=!!S.extensions;let bt=Ai;S.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(bt=i.toneMapping);const Ft={shaderID:ee,shaderType:S.type,shaderName:S.name,vertexShader:oe,fragmentShader:F,defines:S.defines,customVertexShaderID:Y,customFragmentShaderID:ce,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ue,batchingColor:Ue&&I._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&I.instanceColor!==null,instancingMorph:Ae&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ks,alphaToCoverage:!!S.alphaToCoverage,map:Je,matcap:Xe,envMap:Ye,envMapMode:Ye&&W.mapping,envMapCubeUVHeight:H,aoMap:k,lightMap:Mt,bumpMap:Be,normalMap:je,displacementMap:h&&Le,emissiveMap:st,normalMapObjectSpace:je&&S.normalMapType===Xp,normalMapTangentSpace:je&&S.normalMapType===Eh,metalnessMap:De,roughnessMap:C,anisotropy:y,anisotropyMap:he,clearcoat:V,clearcoatMap:_e,clearcoatNormalMap:$e,clearcoatRoughnessMap:le,dispersion:se,iridescence:J,iridescenceMap:be,iridescenceThicknessMap:Ne,sheen:Z,sheenColorMap:ke,sheenRoughnessMap:Te,specularMap:Qe,specularColorMap:Ve,specularIntensityMap:ft,transmission:pe,transmissionMap:N,thicknessMap:xe,gradientMap:Q,opaque:S.transparent===!1&&S.blending===Us&&S.alphaToCoverage===!1,alphaMap:ae,alphaTest:Me,alphaHash:ye,combine:S.combine,mapUv:Je&&_(S.map.channel),aoMapUv:k&&_(S.aoMap.channel),lightMapUv:Mt&&_(S.lightMap.channel),bumpMapUv:Be&&_(S.bumpMap.channel),normalMapUv:je&&_(S.normalMap.channel),displacementMapUv:Le&&_(S.displacementMap.channel),emissiveMapUv:st&&_(S.emissiveMap.channel),metalnessMapUv:De&&_(S.metalnessMap.channel),roughnessMapUv:C&&_(S.roughnessMap.channel),anisotropyMapUv:he&&_(S.anisotropyMap.channel),clearcoatMapUv:_e&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:$e&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Te&&_(S.sheenRoughnessMap.channel),specularMapUv:Qe&&_(S.specularMap.channel),specularColorMapUv:Ve&&_(S.specularColorMap.channel),specularIntensityMapUv:ft&&_(S.specularIntensityMap.channel),transmissionMapUv:N&&_(S.transmissionMap.channel),thicknessMapUv:xe&&_(S.thicknessMap.channel),alphaMapUv:ae&&_(S.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(je||y),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Je||ae),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ve,skinning:I.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:j,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:Je&&S.map.isVideoTexture===!0&&tt.getTransfer(S.map.colorSpace)===lt,decodeVideoTextureEmissive:st&&S.emissiveMap.isVideoTexture===!0&&tt.getTransfer(S.emissiveMap.colorSpace)===lt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===on,flipSided:S.side===en,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ze&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&S.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function p(S){const v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(const E in S.defines)v.push(E),v.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(T(v,S),b(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function T(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function b(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const v=g[S.type];let E;if(v){const L=Rn[v];E=Sm.clone(L.uniforms)}else E=S.uniforms;return E}function R(S,v){let E;for(let L=0,I=u.length;L<I;L++){const G=u[L];if(G.cacheKey===v){E=G,++E.usedTimes;break}}return E===void 0&&(E=new Uv(i,v,S,r),u.push(E)),E}function A(S){if(--S.usedTimes===0){const v=u.indexOf(S);u[v]=u[u.length-1],u.pop(),S.destroy()}}function w(S){c.remove(S)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:R,releaseProgram:A,releaseShaderCache:w,programs:u,dispose:P}}function Bv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function zv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ld(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ud(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,h,f,g,_,m){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[e]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),e++,p}function a(d,h,f,g,_,m){const p=o(d,h,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(d,h,f,g,_,m){const p=o(d,h,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(d,h){t.length>1&&t.sort(d||zv),n.length>1&&n.sort(h||ld),s.length>1&&s.sort(h||ld)}function u(){for(let d=e,h=i.length;d<h;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Hv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new ud,i.set(n,[o])):s>=r.length?(o=new ud,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Gv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ke};break;case"SpotLight":t={position:new U,direction:new U,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Vv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Wv=0;function Xv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $v(i){const e=new Gv,t=Vv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,r=new St,o=new St;function a(l){let u=0,d=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,T=0,b=0,x=0,R=0,A=0,w=0;l.sort(Xv);for(let S=0,v=l.length;S<v;S++){const E=l[S],L=E.color,I=E.intensity,G=E.distance,D=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=L.r*I,d+=L.g*I,h+=L.b*I;else if(E.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(E.sh.coefficients[B],I);w++}else if(E.isDirectionalLight){const B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const W=E.shadow,H=t.get(E);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=D,n.directionalShadowMatrix[f]=E.shadow.matrix,T++}n.directional[f]=B,f++}else if(E.isSpotLight){const B=e.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(L).multiplyScalar(I),B.distance=G,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[_]=B;const W=E.shadow;if(E.map&&(n.spotLightMap[R]=E.map,R++,W.updateMatrices(E),E.castShadow&&A++),n.spotLightMatrix[_]=W.matrix,E.castShadow){const H=t.get(E);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=D,x++}_++}else if(E.isRectAreaLight){const B=e.get(E);B.color.copy(L).multiplyScalar(I),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=B,m++}else if(E.isPointLight){const B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){const W=E.shadow,H=t.get(E);H.shadowIntensity=W.intensity,H.shadowBias=W.bias,H.shadowNormalBias=W.normalBias,H.shadowRadius=W.radius,H.shadowMapSize=W.mapSize,H.shadowCameraNear=W.camera.near,H.shadowCameraFar=W.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=E.shadow.matrix,b++}n.point[g]=B,g++}else if(E.isHemisphereLight){const B=e.get(E);B.skyColor.copy(E.color).multiplyScalar(I),B.groundColor.copy(E.groundColor).multiplyScalar(I),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==T||P.numPointShadows!==b||P.numSpotShadows!==x||P.numSpotMaps!==R||P.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=x+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=T,P.numPointShadows=b,P.numSpotShadows=x,P.numSpotMaps=R,P.numLightProbes=w,n.version=Wv++)}function c(l,u){let d=0,h=0,f=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,T=l.length;p<T;p++){const b=l[p];if(b.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(b.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const x=n.point[h];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function dd(i){const e=new $v(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function qv(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new dd(i),e.set(s,[a])):r>=o.length?(a=new dd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class Yv extends Js{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jv extends Js{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zv=`uniform sampler2D shadow_pass;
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
}`;function Jv(i,e,t){let n=new Fl;const s=new Oe,r=new Oe,o=new Et,a=new Yv({depthPacking:Wp}),c=new jv,l={},u=t.maxTextureSize,d={[Pi]:en,[en]:Pi,[on]:on},h=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:Kv,fragmentShader:Zv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new qt;g.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new re(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dh;let p=this.type;this.render=function(A,w,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const S=i.getRenderTarget(),v=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ci),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=p!==Vn&&this.type===Vn,G=p===Vn&&this.type!==Vn;for(let D=0,B=A.length;D<B;D++){const W=A[D],H=W.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const ee=H.getFrameExtents();if(s.multiply(ee),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,H.mapSize.y=r.y)),H.map===null||I===!0||G===!0){const q=this.type!==Vn?{minFilter:Mn,magFilter:Mn}:{};H.map!==null&&H.map.dispose(),H.map=new Qi(s.x,s.y,q),H.map.texture.name=W.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const ne=H.getViewportCount();for(let q=0;q<ne;q++){const j=H.getViewport(q);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),L.viewport(o),H.updateMatrices(W,q),n=H.getFrustum(),x(w,P,H.camera,W,this.type)}H.isPointLightShadow!==!0&&this.type===Vn&&T(H,P),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,v,E)};function T(A,w){const P=e.update(_);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Qi(s.x,s.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(w,null,P,h,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(w,null,P,f,_,null)}function b(A,w,P,S){let v=null;const E=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)v=E;else if(v=P.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const L=v.uuid,I=w.uuid;let G=l[L];G===void 0&&(G={},l[L]=G);let D=G[I];D===void 0&&(D=v.clone(),G[I]=D,w.addEventListener("dispose",R)),v=D}if(v.visible=w.visible,v.wireframe=w.wireframe,S===Vn?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:d[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const L=i.properties.get(v);L.light=P}return v}function x(A,w,P,S,v){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Vn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const I=e.update(A),G=A.material;if(Array.isArray(G)){const D=I.groups;for(let B=0,W=D.length;B<W;B++){const H=D[B],ee=G[H.materialIndex];if(ee&&ee.visible){const ne=b(A,ee,S,v);A.onBeforeShadow(i,A,w,P,I,ne,H),i.renderBufferDirect(P,null,I,ne,A,H),A.onAfterShadow(i,A,w,P,I,ne,H)}}}else if(G.visible){const D=b(A,G,S,v);A.onBeforeShadow(i,A,w,P,I,D,null),i.renderBufferDirect(P,null,I,D,A,null),A.onAfterShadow(i,A,w,P,I,D,null)}}const L=A.children;for(let I=0,G=L.length;I<G;I++)x(L[I],w,P,S,v)}function R(A){A.target.removeEventListener("dispose",R);for(const P in l){const S=l[P],v=A.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}const Qv={[vc]:xc,[yc]:bc,[Sc]:Tc,[Os]:Mc,[xc]:vc,[bc]:yc,[Tc]:Sc,[Mc]:Os};function ex(i,e){function t(){let N=!1;const xe=new Et;let Q=null;const ae=new Et(0,0,0,0);return{setMask:function(Me){Q!==Me&&!N&&(i.colorMask(Me,Me,Me,Me),Q=Me)},setLocked:function(Me){N=Me},setClear:function(Me,ye,ze,bt,Ft){Ft===!0&&(Me*=bt,ye*=bt,ze*=bt),xe.set(Me,ye,ze,bt),ae.equals(xe)===!1&&(i.clearColor(Me,ye,ze,bt),ae.copy(xe))},reset:function(){N=!1,Q=null,ae.set(-1,0,0,0)}}}function n(){let N=!1,xe=!1,Q=null,ae=null,Me=null;return{setReversed:function(ye){if(xe!==ye){const ze=e.get("EXT_clip_control");xe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);const bt=Me;Me=null,this.setClear(bt)}xe=ye},getReversed:function(){return xe},setTest:function(ye){ye?ie(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(ye){Q!==ye&&!N&&(i.depthMask(ye),Q=ye)},setFunc:function(ye){if(xe&&(ye=Qv[ye]),ae!==ye){switch(ye){case vc:i.depthFunc(i.NEVER);break;case xc:i.depthFunc(i.ALWAYS);break;case yc:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case Sc:i.depthFunc(i.EQUAL);break;case Mc:i.depthFunc(i.GEQUAL);break;case bc:i.depthFunc(i.GREATER);break;case Tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=ye}},setLocked:function(ye){N=ye},setClear:function(ye){Me!==ye&&(xe&&(ye=1-ye),i.clearDepth(ye),Me=ye)},reset:function(){N=!1,Q=null,ae=null,Me=null,xe=!1}}}function s(){let N=!1,xe=null,Q=null,ae=null,Me=null,ye=null,ze=null,bt=null,Ft=null;return{setTest:function(at){N||(at?ie(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(at){xe!==at&&!N&&(i.stencilMask(at),xe=at)},setFunc:function(at,gn,Un){(Q!==at||ae!==gn||Me!==Un)&&(i.stencilFunc(at,gn,Un),Q=at,ae=gn,Me=Un)},setOp:function(at,gn,Un){(ye!==at||ze!==gn||bt!==Un)&&(i.stencilOp(at,gn,Un),ye=at,ze=gn,bt=Un)},setLocked:function(at){N=at},setClear:function(at){Ft!==at&&(i.clearStencil(at),Ft=at)},reset:function(){N=!1,xe=null,Q=null,ae=null,Me=null,ye=null,ze=null,bt=null,Ft=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},d={},h=new WeakMap,f=[],g=null,_=!1,m=null,p=null,T=null,b=null,x=null,R=null,A=null,w=new Ke(0,0,0),P=0,S=!1,v=null,E=null,L=null,I=null,G=null;const D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,W=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=W>=1):H.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=W>=2);let ee=null,ne={};const q=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),oe=new Et().fromArray(q),F=new Et().fromArray(j);function Y(N,xe,Q,ae){const Me=new Uint8Array(4),ye=i.createTexture();i.bindTexture(N,ye),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<Q;ze++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(xe+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return ye}const ce={};ce[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(i.DEPTH_TEST),o.setFunc(Os),Be(!1),je(_u),ie(i.CULL_FACE),k(Ci);function ie(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function ve(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Ae(N,xe){return d[N]!==xe?(i.bindFramebuffer(N,xe),d[N]=xe,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=xe),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function Ue(N,xe){let Q=f,ae=!1;if(N){Q=h.get(xe),Q===void 0&&(Q=[],h.set(xe,Q));const Me=N.textures;if(Q.length!==Me.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,ze=Me.length;ye<ze;ye++)Q[ye]=i.COLOR_ATTACHMENT0+ye;Q.length=Me.length,ae=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ae=!0);ae&&i.drawBuffers(Q)}function Je(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const Xe={[Wi]:i.FUNC_ADD,[_p]:i.FUNC_SUBTRACT,[vp]:i.FUNC_REVERSE_SUBTRACT};Xe[xp]=i.MIN,Xe[yp]=i.MAX;const Ye={[Sp]:i.ZERO,[Mp]:i.ONE,[bp]:i.SRC_COLOR,[gc]:i.SRC_ALPHA,[Rp]:i.SRC_ALPHA_SATURATE,[Ap]:i.DST_COLOR,[Ep]:i.DST_ALPHA,[Tp]:i.ONE_MINUS_SRC_COLOR,[_c]:i.ONE_MINUS_SRC_ALPHA,[wp]:i.ONE_MINUS_DST_COLOR,[Cp]:i.ONE_MINUS_DST_ALPHA,[Pp]:i.CONSTANT_COLOR,[Lp]:i.ONE_MINUS_CONSTANT_COLOR,[Dp]:i.CONSTANT_ALPHA,[Ip]:i.ONE_MINUS_CONSTANT_ALPHA};function k(N,xe,Q,ae,Me,ye,ze,bt,Ft,at){if(N===Ci){_===!0&&(ve(i.BLEND),_=!1);return}if(_===!1&&(ie(i.BLEND),_=!0),N!==gp){if(N!==m||at!==S){if((p!==Wi||x!==Wi)&&(i.blendEquation(i.FUNC_ADD),p=Wi,x=Wi),at)switch(N){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mc:i.blendFunc(i.ONE,i.ONE);break;case vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}T=null,b=null,R=null,A=null,w.set(0,0,0),P=0,m=N,S=at}return}Me=Me||xe,ye=ye||Q,ze=ze||ae,(xe!==p||Me!==x)&&(i.blendEquationSeparate(Xe[xe],Xe[Me]),p=xe,x=Me),(Q!==T||ae!==b||ye!==R||ze!==A)&&(i.blendFuncSeparate(Ye[Q],Ye[ae],Ye[ye],Ye[ze]),T=Q,b=ae,R=ye,A=ze),(bt.equals(w)===!1||Ft!==P)&&(i.blendColor(bt.r,bt.g,bt.b,Ft),w.copy(bt),P=Ft),m=N,S=!1}function Mt(N,xe){N.side===on?ve(i.CULL_FACE):ie(i.CULL_FACE);let Q=N.side===en;xe&&(Q=!Q),Be(Q),N.blending===Us&&N.transparent===!1?k(Ci):k(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const ae=N.stencilWrite;a.setTest(ae),ae&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),st(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(N){v!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),v=N)}function je(N){N!==fp?(ie(i.CULL_FACE),N!==E&&(N===_u?i.cullFace(i.BACK):N===pp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),E=N}function Le(N){N!==L&&(B&&i.lineWidth(N),L=N)}function st(N,xe,Q){N?(ie(i.POLYGON_OFFSET_FILL),(I!==xe||G!==Q)&&(i.polygonOffset(xe,Q),I=xe,G=Q)):ve(i.POLYGON_OFFSET_FILL)}function De(N){N?ie(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function C(N){N===void 0&&(N=i.TEXTURE0+D-1),ee!==N&&(i.activeTexture(N),ee=N)}function y(N,xe,Q){Q===void 0&&(ee===null?Q=i.TEXTURE0+D-1:Q=ee);let ae=ne[Q];ae===void 0&&(ae={type:void 0,texture:void 0},ne[Q]=ae),(ae.type!==N||ae.texture!==xe)&&(ee!==Q&&(i.activeTexture(Q),ee=Q),i.bindTexture(N,xe||ce[N]),ae.type=N,ae.texture=xe)}function V(){const N=ne[ee];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function se(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function he(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $e(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function le(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function be(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ne(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ke(N){oe.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),oe.copy(N))}function Te(N){F.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),F.copy(N))}function Qe(N,xe){let Q=l.get(xe);Q===void 0&&(Q=new WeakMap,l.set(xe,Q));let ae=Q.get(N);ae===void 0&&(ae=i.getUniformBlockIndex(xe,N.name),Q.set(N,ae))}function Ve(N,xe){const ae=l.get(xe).get(N);c.get(xe)!==ae&&(i.uniformBlockBinding(xe,ae,N.__bindingPointIndex),c.set(xe,ae))}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ee=null,ne={},d={},h=new WeakMap,f=[],g=null,_=!1,m=null,p=null,T=null,b=null,x=null,R=null,A=null,w=new Ke(0,0,0),P=0,S=!1,v=null,E=null,L=null,I=null,G=null,oe.set(0,0,i.canvas.width,i.canvas.height),F.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:ve,bindFramebuffer:Ae,drawBuffers:Ue,useProgram:Je,setBlending:k,setMaterial:Mt,setFlipSided:Be,setCullFace:je,setLineWidth:Le,setPolygonOffset:st,setScissorTest:De,activeTexture:C,bindTexture:y,unbindTexture:V,compressedTexImage2D:se,compressedTexImage3D:J,texImage2D:be,texImage3D:Ne,updateUBOMapping:Qe,uniformBlockBinding:Ve,texStorage2D:$e,texStorage3D:le,texSubImage2D:Z,texSubImage3D:pe,compressedTexSubImage2D:he,compressedTexSubImage3D:_e,scissor:ke,viewport:Te,reset:ft}}function hd(i,e,t,n){const s=tx(n);switch(t){case vh:return i*e;case yh:return i*e;case Sh:return i*e*2;case Mh:return i*e/s.components*s.byteLength;case Il:return i*e/s.components*s.byteLength;case bh:return i*e*2/s.components*s.byteLength;case Ul:return i*e*2/s.components*s.byteLength;case xh:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case Nl:return i*e*4/s.components*s.byteLength;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Io:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rc:case Lc:return Math.max(i,16)*Math.max(e,8)/4;case wc:case Pc:return Math.max(i,8)*Math.max(e,8)/2;case Dc:case Ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case qc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case No:case jc:case Kc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Th:case Zc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Jc:case Qc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tx(i){switch(i){case ei:case mh:return{byteLength:1,components:1};case Ir:case gh:case Wr:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case Ji:case Pl:case Kn:return{byteLength:4,components:1};case _h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function nx(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Oe,u=new WeakMap;let d;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return f?new OffscreenCanvas(C,y):Xo("canvas")}function _(C,y,V){let se=1;const J=De(C);if((J.width>V||J.height>V)&&(se=V/Math.max(J.width,J.height)),se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Z=Math.floor(se*J.width),pe=Math.floor(se*J.height);d===void 0&&(d=g(Z,pe));const he=y?g(Z,pe):d;return he.width=Z,he.height=pe,he.getContext("2d").drawImage(C,0,0,Z,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Z+"x"+pe+")."),he}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,y,V,se,J=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=y;if(y===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8)),y===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),y===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8)),y===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),y===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),y===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),y===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),y===i.RGBA){const pe=J?sa:tt.getTransfer(se);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=pe===lt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(C,y){let V;return C?y===null||y===Ji||y===Hs?V=i.DEPTH24_STENCIL8:y===Kn?V=i.DEPTH32F_STENCIL8:y===Ir&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ji||y===Hs?V=i.DEPTH_COMPONENT24:y===Kn?V=i.DEPTH_COMPONENT32F:y===Ir&&(V=i.DEPTH_COMPONENT16),V}function R(C,y){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Mn&&C.minFilter!==Ln?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function A(C){const y=C.target;y.removeEventListener("dispose",A),P(y),y.isVideoTexture&&u.delete(y)}function w(C){const y=C.target;y.removeEventListener("dispose",w),v(y)}function P(C){const y=n.get(C);if(y.__webglInit===void 0)return;const V=C.source,se=h.get(V);if(se){const J=se[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(C),Object.keys(se).length===0&&h.delete(V)}n.remove(C)}function S(C){const y=n.get(C);i.deleteTexture(y.__webglTexture);const V=C.source,se=h.get(V);delete se[y.__cacheKey],o.memory.textures--}function v(C){const y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(y.__webglFramebuffer[se]))for(let J=0;J<y.__webglFramebuffer[se].length;J++)i.deleteFramebuffer(y.__webglFramebuffer[se][J]);else i.deleteFramebuffer(y.__webglFramebuffer[se]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[se])}else{if(Array.isArray(y.__webglFramebuffer))for(let se=0;se<y.__webglFramebuffer.length;se++)i.deleteFramebuffer(y.__webglFramebuffer[se]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let se=0;se<y.__webglColorRenderbuffer.length;se++)y.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[se]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const V=C.textures;for(let se=0,J=V.length;se<J;se++){const Z=n.get(V[se]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(V[se])}n.remove(C)}let E=0;function L(){E=0}function I(){const C=E;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),E+=1,C}function G(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function D(C,y){const V=n.get(C);if(C.isVideoTexture&&Le(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){const se=C.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(V,C,y);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+y)}function B(C,y){const V=n.get(C);if(C.version>0&&V.__version!==C.version){F(V,C,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+y)}function W(C,y){const V=n.get(C);if(C.version>0&&V.__version!==C.version){F(V,C,y);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+y)}function H(C,y){const V=n.get(C);if(C.version>0&&V.__version!==C.version){Y(V,C,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+y)}const ee={[En]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[Ac]:i.MIRRORED_REPEAT},ne={[Mn]:i.NEAREST,[Gp]:i.NEAREST_MIPMAP_NEAREST,[Qr]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[xa]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},q={[$p]:i.NEVER,[Jp]:i.ALWAYS,[qp]:i.LESS,[Ch]:i.LEQUAL,[Yp]:i.EQUAL,[Zp]:i.GEQUAL,[jp]:i.GREATER,[Kp]:i.NOTEQUAL};function j(C,y){if(y.type===Kn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Ln||y.magFilter===xa||y.magFilter===Qr||y.magFilter===Yi||y.minFilter===Ln||y.minFilter===xa||y.minFilter===Qr||y.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ee[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ee[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ee[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ne[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ne[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,q[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Mn||y.minFilter!==Qr&&y.minFilter!==Yi||y.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function oe(C,y){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",A));const se=y.source;let J=h.get(se);J===void 0&&(J={},h.set(se,J));const Z=G(y);if(Z!==C.__cacheKey){J[Z]===void 0&&(J[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),J[Z].usedTimes++;const pe=J[C.__cacheKey];pe!==void 0&&(J[C.__cacheKey].usedTimes--,pe.usedTimes===0&&S(y)),C.__cacheKey=Z,C.__webglTexture=J[Z].texture}return V}function F(C,y,V){let se=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(se=i.TEXTURE_3D);const J=oe(C,y),Z=y.source;t.bindTexture(se,C.__webglTexture,i.TEXTURE0+V);const pe=n.get(Z);if(Z.version!==pe.__version||J===!0){t.activeTexture(i.TEXTURE0+V);const he=tt.getPrimaries(tt.workingColorSpace),_e=y.colorSpace===Mi?null:tt.getPrimaries(y.colorSpace),$e=y.colorSpace===Mi||he===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let le=_(y.image,!1,s.maxTextureSize);le=st(y,le);const be=r.convert(y.format,y.colorSpace),Ne=r.convert(y.type);let ke=b(y.internalFormat,be,Ne,y.colorSpace,y.isVideoTexture);j(se,y);let Te;const Qe=y.mipmaps,Ve=y.isVideoTexture!==!0,ft=pe.__version===void 0||J===!0,N=Z.dataReady,xe=R(y,le);if(y.isDepthTexture)ke=x(y.format===Gs,y.type),ft&&(Ve?t.texStorage2D(i.TEXTURE_2D,1,ke,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,ke,le.width,le.height,0,be,Ne,null));else if(y.isDataTexture)if(Qe.length>0){Ve&&ft&&t.texStorage2D(i.TEXTURE_2D,xe,ke,Qe[0].width,Qe[0].height);for(let Q=0,ae=Qe.length;Q<ae;Q++)Te=Qe[Q],Ve?N&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,Te.width,Te.height,be,Ne,Te.data):t.texImage2D(i.TEXTURE_2D,Q,ke,Te.width,Te.height,0,be,Ne,Te.data);y.generateMipmaps=!1}else Ve?(ft&&t.texStorage2D(i.TEXTURE_2D,xe,ke,le.width,le.height),N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le.width,le.height,be,Ne,le.data)):t.texImage2D(i.TEXTURE_2D,0,ke,le.width,le.height,0,be,Ne,le.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ve&&ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,ke,Qe[0].width,Qe[0].height,le.depth);for(let Q=0,ae=Qe.length;Q<ae;Q++)if(Te=Qe[Q],y.format!==Sn)if(be!==null)if(Ve){if(N)if(y.layerUpdates.size>0){const Me=hd(Te.width,Te.height,y.format,y.type);for(const ye of y.layerUpdates){const ze=Te.data.subarray(ye*Me/Te.data.BYTES_PER_ELEMENT,(ye+1)*Me/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,ye,Te.width,Te.height,1,be,ze)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Te.width,Te.height,le.depth,be,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,ke,Te.width,Te.height,le.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Te.width,Te.height,le.depth,be,Ne,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,ke,Te.width,Te.height,le.depth,0,be,Ne,Te.data)}else{Ve&&ft&&t.texStorage2D(i.TEXTURE_2D,xe,ke,Qe[0].width,Qe[0].height);for(let Q=0,ae=Qe.length;Q<ae;Q++)Te=Qe[Q],y.format!==Sn?be!==null?Ve?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Te.width,Te.height,be,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,ke,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?N&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,Te.width,Te.height,be,Ne,Te.data):t.texImage2D(i.TEXTURE_2D,Q,ke,Te.width,Te.height,0,be,Ne,Te.data)}else if(y.isDataArrayTexture)if(Ve){if(ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,ke,le.width,le.height,le.depth),N)if(y.layerUpdates.size>0){const Q=hd(le.width,le.height,y.format,y.type);for(const ae of y.layerUpdates){const Me=le.data.subarray(ae*Q/le.data.BYTES_PER_ELEMENT,(ae+1)*Q/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,le.width,le.height,1,be,Ne,Me)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,be,Ne,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,le.width,le.height,le.depth,0,be,Ne,le.data);else if(y.isData3DTexture)Ve?(ft&&t.texStorage3D(i.TEXTURE_3D,xe,ke,le.width,le.height,le.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,be,Ne,le.data)):t.texImage3D(i.TEXTURE_3D,0,ke,le.width,le.height,le.depth,0,be,Ne,le.data);else if(y.isFramebufferTexture){if(ft)if(Ve)t.texStorage2D(i.TEXTURE_2D,xe,ke,le.width,le.height);else{let Q=le.width,ae=le.height;for(let Me=0;Me<xe;Me++)t.texImage2D(i.TEXTURE_2D,Me,ke,Q,ae,0,be,Ne,null),Q>>=1,ae>>=1}}else if(Qe.length>0){if(Ve&&ft){const Q=De(Qe[0]);t.texStorage2D(i.TEXTURE_2D,xe,ke,Q.width,Q.height)}for(let Q=0,ae=Qe.length;Q<ae;Q++)Te=Qe[Q],Ve?N&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,be,Ne,Te):t.texImage2D(i.TEXTURE_2D,Q,ke,be,Ne,Te);y.generateMipmaps=!1}else if(Ve){if(ft){const Q=De(le);t.texStorage2D(i.TEXTURE_2D,xe,ke,Q.width,Q.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Ne,le)}else t.texImage2D(i.TEXTURE_2D,0,ke,be,Ne,le);m(y)&&p(se),pe.__version=Z.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Y(C,y,V){if(y.image.length!==6)return;const se=oe(C,y),J=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);const Z=n.get(J);if(J.version!==Z.__version||se===!0){t.activeTexture(i.TEXTURE0+V);const pe=tt.getPrimaries(tt.workingColorSpace),he=y.colorSpace===Mi?null:tt.getPrimaries(y.colorSpace),_e=y.colorSpace===Mi||pe===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const $e=y.isCompressedTexture||y.image[0].isCompressedTexture,le=y.image[0]&&y.image[0].isDataTexture,be=[];for(let ae=0;ae<6;ae++)!$e&&!le?be[ae]=_(y.image[ae],!0,s.maxCubemapSize):be[ae]=le?y.image[ae].image:y.image[ae],be[ae]=st(y,be[ae]);const Ne=be[0],ke=r.convert(y.format,y.colorSpace),Te=r.convert(y.type),Qe=b(y.internalFormat,ke,Te,y.colorSpace),Ve=y.isVideoTexture!==!0,ft=Z.__version===void 0||se===!0,N=J.dataReady;let xe=R(y,Ne);j(i.TEXTURE_CUBE_MAP,y);let Q;if($e){Ve&&ft&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Qe,Ne.width,Ne.height);for(let ae=0;ae<6;ae++){Q=be[ae].mipmaps;for(let Me=0;Me<Q.length;Me++){const ye=Q[Me];y.format!==Sn?ke!==null?Ve?N&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Me,0,0,ye.width,ye.height,ke,ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Me,Qe,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Me,0,0,ye.width,ye.height,ke,Te,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Me,Qe,ye.width,ye.height,0,ke,Te,ye.data)}}}else{if(Q=y.mipmaps,Ve&&ft){Q.length>0&&xe++;const ae=De(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Qe,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(le){Ve?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,be[ae].width,be[ae].height,ke,Te,be[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Qe,be[ae].width,be[ae].height,0,ke,Te,be[ae].data);for(let Me=0;Me<Q.length;Me++){const ze=Q[Me].image[ae].image;Ve?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Me+1,0,0,ze.width,ze.height,ke,Te,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Me+1,Qe,ze.width,ze.height,0,ke,Te,ze.data)}}else{Ve?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ke,Te,be[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Qe,ke,Te,be[ae]);for(let Me=0;Me<Q.length;Me++){const ye=Q[Me];Ve?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Me+1,0,0,ke,Te,ye.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Me+1,Qe,ke,Te,ye.image[ae])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),Z.__version=J.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function ce(C,y,V,se,J,Z){const pe=r.convert(V.format,V.colorSpace),he=r.convert(V.type),_e=b(V.internalFormat,pe,he,V.colorSpace),$e=n.get(y),le=n.get(V);if(le.__renderTarget=y,!$e.__hasExternalTextures){const be=Math.max(1,y.width>>Z),Ne=Math.max(1,y.height>>Z);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,Z,_e,be,Ne,y.depth,0,pe,he,null):t.texImage2D(J,Z,_e,be,Ne,0,pe,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),je(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,J,le.__webglTexture,0,Be(y)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,J,le.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(C,y,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){const se=y.depthTexture,J=se&&se.isDepthTexture?se.type:null,Z=x(y.stencilBuffer,J),pe=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=Be(y);je(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,Z,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,Z,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Z,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,C)}else{const se=y.textures;for(let J=0;J<se.length;J++){const Z=se[J],pe=r.convert(Z.format,Z.colorSpace),he=r.convert(Z.type),_e=b(Z.internalFormat,pe,he,Z.colorSpace),$e=Be(y);V&&je(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,_e,y.width,y.height):je(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e,_e,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,_e,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const se=n.get(y.depthTexture);se.__renderTarget=y,(!se.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),D(y.depthTexture,0);const J=se.__webglTexture,Z=Be(y);if(y.depthTexture.format===Ns)je(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(y.depthTexture.format===Gs)je(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ae(C){const y=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const se=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),se){const J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,se.removeEventListener("dispose",J)};se.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=se}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");ve(y.__webglFramebuffer,C)}else if(V){y.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[se]),y.__webglDepthbuffer[se]===void 0)y.__webglDepthbuffer[se]=i.createRenderbuffer(),ie(y.__webglDepthbuffer[se],C,!1);else{const J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ie(y.__webglDepthbuffer,C,!1);else{const se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,J)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(C,y,V){const se=n.get(C);y!==void 0&&ce(se.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ae(C)}function Je(C){const y=C.texture,V=n.get(C),se=n.get(y);C.addEventListener("dispose",w);const J=C.textures,Z=C.isWebGLCubeRenderTarget===!0,pe=J.length>1;if(pe||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=y.version,o.memory.textures++),Z){V.__webglFramebuffer=[];for(let he=0;he<6;he++)if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer[he]=[];for(let _e=0;_e<y.mipmaps.length;_e++)V.__webglFramebuffer[he][_e]=i.createFramebuffer()}else V.__webglFramebuffer[he]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer=[];for(let he=0;he<y.mipmaps.length;he++)V.__webglFramebuffer[he]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(pe)for(let he=0,_e=J.length;he<_e;he++){const $e=n.get(J[he]);$e.__webglTexture===void 0&&($e.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&je(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let he=0;he<J.length;he++){const _e=J[he];V.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[he]);const $e=r.convert(_e.format,_e.colorSpace),le=r.convert(_e.type),be=b(_e.internalFormat,$e,le,_e.colorSpace,C.isXRRenderTarget===!0),Ne=Be(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,be,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,V.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),j(i.TEXTURE_CUBE_MAP,y);for(let he=0;he<6;he++)if(y.mipmaps&&y.mipmaps.length>0)for(let _e=0;_e<y.mipmaps.length;_e++)ce(V.__webglFramebuffer[he][_e],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,_e);else ce(V.__webglFramebuffer[he],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let he=0,_e=J.length;he<_e;he++){const $e=J[he],le=n.get($e);t.bindTexture(i.TEXTURE_2D,le.__webglTexture),j(i.TEXTURE_2D,$e),ce(V.__webglFramebuffer,C,$e,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,0),m($e)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(he=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,se.__webglTexture),j(he,y),y.mipmaps&&y.mipmaps.length>0)for(let _e=0;_e<y.mipmaps.length;_e++)ce(V.__webglFramebuffer[_e],C,y,i.COLOR_ATTACHMENT0,he,_e);else ce(V.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,he,0);m(y)&&p(he),t.unbindTexture()}C.depthBuffer&&Ae(C)}function Xe(C){const y=C.textures;for(let V=0,se=y.length;V<se;V++){const J=y[V];if(m(J)){const Z=T(C),pe=n.get(J).__webglTexture;t.bindTexture(Z,pe),p(Z),t.unbindTexture()}}}const Ye=[],k=[];function Mt(C){if(C.samples>0){if(je(C)===!1){const y=C.textures,V=C.width,se=C.height;let J=i.COLOR_BUFFER_BIT;const Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(C),he=y.length>1;if(he)for(let _e=0;_e<y.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let _e=0;_e<y.length;_e++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[_e]);const $e=n.get(y[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$e,0)}i.blitFramebuffer(0,0,V,se,0,0,V,se,J,i.NEAREST),c===!0&&(Ye.length=0,k.length=0,Ye.push(i.COLOR_ATTACHMENT0+_e),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ye.push(Z),k.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let _e=0;_e<y.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,pe.__webglColorRenderbuffer[_e]);const $e=n.get(y[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,$e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Be(C){return Math.min(s.maxSamples,C.samples)}function je(C){const y=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Le(C){const y=o.render.frame;u.get(C)!==y&&(u.set(C,y),C.update())}function st(C,y){const V=C.colorSpace,se=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Ks&&V!==Mi&&(tt.getTransfer(V)===lt?(se!==Sn||J!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),y}function De(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=D,this.setTexture2DArray=B,this.setTexture3D=W,this.setTextureCube=H,this.rebindTextures=Ue,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=je}function ix(i,e){function t(n,s=Mi){let r;const o=tt.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return i.BYTE;if(n===gh)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===Wr)return i.HALF_FLOAT;if(n===vh)return i.ALPHA;if(n===xh)return i.RGB;if(n===Sn)return i.RGBA;if(n===yh)return i.LUMINANCE;if(n===Sh)return i.LUMINANCE_ALPHA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===Gs)return i.DEPTH_STENCIL;if(n===Mh)return i.RED;if(n===Il)return i.RED_INTEGER;if(n===bh)return i.RG;if(n===Ul)return i.RG_INTEGER;if(n===Nl)return i.RGBA_INTEGER;if(n===Lo||n===Do||n===Io||n===Uo)if(o===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wc||n===Rc||n===Pc||n===Lc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Ic||n===Uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===Ic)return o===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nc||n===kc||n===Fc||n===Oc||n===Bc||n===zc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===$c||n===qc||n===Yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yc)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===No||n===jc||n===Kc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===No)return o===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Th||n===Zc||n===Jc||n===Qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class sx extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ut extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rx={type:"move"};class Ya{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ax=`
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

}`;class cx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Xt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Li({vertexShader:ox,fragmentShader:ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new re(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lx extends Zs{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null;const _=new cx,m=t.getContextAttributes();let p=null,T=null;const b=[],x=[],R=new Oe;let A=null;const w=new dn;w.viewport=new Et;const P=new dn;P.viewport=new Et;const S=[w,P],v=new sx;let E=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let Y=b[F];return Y===void 0&&(Y=new Ya,b[F]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(F){let Y=b[F];return Y===void 0&&(Y=new Ya,b[F]=Y),Y.getGripSpace()},this.getHand=function(F){let Y=b[F];return Y===void 0&&(Y=new Ya,b[F]=Y),Y.getHandSpace()};function I(F){const Y=x.indexOf(F.inputSource);if(Y===-1)return;const ce=b[Y];ce!==void 0&&(ce.update(F.inputSource,F.frame,l||o),ce.dispatchEvent({type:F.type,data:F.inputSource}))}function G(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",D);for(let F=0;F<b.length;F++){const Y=x[F];Y!==null&&(x[F]=null,b[F].disconnect(Y))}E=null,L=null,_.reset(),e.setRenderTarget(p),f=null,h=null,d=null,s=null,T=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",G),s.addEventListener("inputsourceschange",D),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){const Y={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Qi(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Y=null,ce=null,ie=null;m.depth&&(ie=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=m.stencil?Gs:Ns,ce=m.stencil?Hs:Ji);const ve={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};d=new XRWebGLBinding(s,t),h=d.createProjectionLayer(ve),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new Qi(h.textureWidth,h.textureHeight,{format:Sn,type:ei,depthTexture:new Bh(h.textureWidth,h.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function D(F){for(let Y=0;Y<F.removed.length;Y++){const ce=F.removed[Y],ie=x.indexOf(ce);ie>=0&&(x[ie]=null,b[ie].disconnect(ce))}for(let Y=0;Y<F.added.length;Y++){const ce=F.added[Y];let ie=x.indexOf(ce);if(ie===-1){for(let Ae=0;Ae<b.length;Ae++)if(Ae>=x.length){x.push(ce),ie=Ae;break}else if(x[Ae]===null){x[Ae]=ce,ie=Ae;break}if(ie===-1)break}const ve=b[ie];ve&&ve.connect(ce)}}const B=new U,W=new U;function H(F,Y,ce){B.setFromMatrixPosition(Y.matrixWorld),W.setFromMatrixPosition(ce.matrixWorld);const ie=B.distanceTo(W),ve=Y.projectionMatrix.elements,Ae=ce.projectionMatrix.elements,Ue=ve[14]/(ve[10]-1),Je=ve[14]/(ve[10]+1),Xe=(ve[9]+1)/ve[5],Ye=(ve[9]-1)/ve[5],k=(ve[8]-1)/ve[0],Mt=(Ae[8]+1)/Ae[0],Be=Ue*k,je=Ue*Mt,Le=ie/(-k+Mt),st=Le*-k;if(Y.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(st),F.translateZ(Le),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ve[10]===-1)F.projectionMatrix.copy(Y.projectionMatrix),F.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const De=Ue+Le,C=Je+Le,y=Be-st,V=je+(ie-st),se=Xe*Je/C*De,J=Ye*Je/C*De;F.projectionMatrix.makePerspective(y,V,se,J,De,C),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function ee(F,Y){Y===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(Y.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let Y=F.near,ce=F.far;_.texture!==null&&(_.depthNear>0&&(Y=_.depthNear),_.depthFar>0&&(ce=_.depthFar)),v.near=P.near=w.near=Y,v.far=P.far=w.far=ce,(E!==v.near||L!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),E=v.near,L=v.far),w.layers.mask=F.layers.mask|2,P.layers.mask=F.layers.mask|4,v.layers.mask=w.layers.mask|P.layers.mask;const ie=F.parent,ve=v.cameras;ee(v,ie);for(let Ae=0;Ae<ve.length;Ae++)ee(ve[Ae],ie);ve.length===2?H(v,w,P):v.projectionMatrix.copy(w.projectionMatrix),ne(F,v,ie)};function ne(F,Y,ce){ce===null?F.matrix.copy(Y.matrixWorld):(F.matrix.copy(ce.matrixWorld),F.matrix.invert(),F.matrix.multiply(Y.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(Y.projectionMatrix),F.projectionMatrixInverse.copy(Y.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=tl*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(F){c=F,h!==null&&(h.fixedFoveation=F),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=F)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let q=null;function j(F,Y){if(u=Y.getViewerPose(l||o),g=Y,u!==null){const ce=u.views;f!==null&&(e.setRenderTargetFramebuffer(T,f.framebuffer),e.setRenderTarget(T));let ie=!1;ce.length!==v.cameras.length&&(v.cameras.length=0,ie=!0);for(let Ae=0;Ae<ce.length;Ae++){const Ue=ce[Ae];let Je=null;if(f!==null)Je=f.getViewport(Ue);else{const Ye=d.getViewSubImage(h,Ue);Je=Ye.viewport,Ae===0&&(e.setRenderTargetTextures(T,Ye.colorTexture,h.ignoreDepthValues?void 0:Ye.depthStencilTexture),e.setRenderTarget(T))}let Xe=S[Ae];Xe===void 0&&(Xe=new dn,Xe.layers.enable(Ae),Xe.viewport=new Et,S[Ae]=Xe),Xe.matrix.fromArray(Ue.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Ue.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(Je.x,Je.y,Je.width,Je.height),Ae===0&&(v.matrix.copy(Xe.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ie===!0&&v.cameras.push(Xe)}const ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")){const Ae=d.getDepthInformation(ce[0]);Ae&&Ae.isValid&&Ae.texture&&_.init(e,Ae,s.renderState)}}for(let ce=0;ce<b.length;ce++){const ie=x[ce],ve=b[ce];ie!==null&&ve!==void 0&&ve.update(ie,Y,l||o)}q&&q(F,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}const oe=new Fh;oe.setAnimationLoop(j),this.setAnimationLoop=function(F){q=F},this.dispose=function(){}}}const Hi=new In,ux=new St;function dx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Uh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,b,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,T,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const T=e.get(p),b=T.envMap,x=T.envMapRotation;b&&(m.envMap.value=b,Hi.copy(x),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(ux.makeRotationFromEuler(Hi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,T,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const T=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hx(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,b){const x=b.program;n.uniformBlockBinding(T,x)}function l(T,b){let x=s[T.id];x===void 0&&(g(T),x=u(T),s[T.id]=x,T.addEventListener("dispose",m));const R=b.program;n.updateUBOMapping(T,R);const A=e.render.frame;r[T.id]!==A&&(h(T),r[T.id]=A)}function u(T){const b=d();T.__bindingPointIndex=b;const x=i.createBuffer(),R=T.__size,A=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,x),x}function d(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(T){const b=s[T.id],x=T.uniforms,R=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,w=x.length;A<w;A++){const P=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,v=P.length;S<v;S++){const E=P[S];if(f(E,A,S,R)===!0){const L=E.__offset,I=Array.isArray(E.value)?E.value:[E.value];let G=0;for(let D=0;D<I.length;D++){const B=I[D],W=_(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,L+G,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,G),G+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(T,b,x,R){const A=T.value,w=b+"_"+x;if(R[w]===void 0)return typeof A=="number"||typeof A=="boolean"?R[w]=A:R[w]=A.clone(),!0;{const P=R[w];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return R[w]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(T){const b=T.uniforms;let x=0;const R=16;for(let w=0,P=b.length;w<P;w++){const S=Array.isArray(b[w])?b[w]:[b[w]];for(let v=0,E=S.length;v<E;v++){const L=S[v],I=Array.isArray(L.value)?L.value:[L.value];for(let G=0,D=I.length;G<D;G++){const B=I[G],W=_(B),H=x%R,ee=H%W.boundary,ne=H+ee;x+=ee,ne!==0&&R-ne<W.storage&&(x+=R-ne),L.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=W.storage}}}const A=x%R;return A>0&&(x+=R-A),T.__size=x,T.__cache={},this}function _(T){const b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function m(T){const b=T.target;b.removeEventListener("dispose",m);const x=o.indexOf(b.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(const T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class fx{constructor(e={}){const{canvas:t=em(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const T=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tt,this.toneMapping=Ai,this.toneMappingExposure=1;const x=this;let R=!1,A=0,w=0,P=null,S=-1,v=null;const E=new Et,L=new Et;let I=null;const G=new Ke(0);let D=0,B=t.width,W=t.height,H=1,ee=null,ne=null;const q=new Et(0,0,B,W),j=new Et(0,0,B,W);let oe=!1;const F=new Fl;let Y=!1,ce=!1;const ie=new St,ve=new St,Ae=new U,Ue=new Et,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function Ye(){return P===null?H:1}let k=n;function Mt(M,O){return t.getContext(M,O)}try{const M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Rl}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",ye,!1),k===null){const O="webgl2";if(k=Mt(O,M),k===null)throw Mt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Be,je,Le,st,De,C,y,V,se,J,Z,pe,he,_e,$e,le,be,Ne,ke,Te,Qe,Ve,ft,N;function xe(){Be=new v_(k),Be.init(),Ve=new ix(k,Be),je=new h_(k,Be,e,Ve),Le=new ex(k,Be),je.reverseDepthBuffer&&h&&Le.buffers.depth.setReversed(!0),st=new S_(k),De=new Bv,C=new nx(k,Be,Le,De,je,Ve,st),y=new p_(x),V=new __(x),se=new wm(k),ft=new u_(k,se),J=new x_(k,se,st,ft),Z=new b_(k,J,se,st),ke=new M_(k,je,C),le=new f_(De),pe=new Ov(x,y,V,Be,je,ft,le),he=new dx(x,De),_e=new Hv,$e=new qv(Be),Ne=new l_(x,y,V,Le,Z,f,c),be=new Jv(x,Z,je),N=new hx(k,st,je,Le),Te=new d_(k,Be,st),Qe=new y_(k,Be,st),st.programs=pe.programs,x.capabilities=je,x.extensions=Be,x.properties=De,x.renderLists=_e,x.shadowMap=be,x.state=Le,x.info=st}xe();const Q=new lx(x,k);this.xr=Q,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const M=Be.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Be.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(M){M!==void 0&&(H=M,this.setSize(B,W,!1))},this.getSize=function(M){return M.set(B,W)},this.setSize=function(M,O,X=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=M,W=O,t.width=Math.floor(M*H),t.height=Math.floor(O*H),X===!0&&(t.style.width=M+"px",t.style.height=O+"px"),this.setViewport(0,0,M,O)},this.getDrawingBufferSize=function(M){return M.set(B*H,W*H).floor()},this.setDrawingBufferSize=function(M,O,X){B=M,W=O,H=X,t.width=Math.floor(M*X),t.height=Math.floor(O*X),this.setViewport(0,0,M,O)},this.getCurrentViewport=function(M){return M.copy(E)},this.getViewport=function(M){return M.copy(q)},this.setViewport=function(M,O,X,$){M.isVector4?q.set(M.x,M.y,M.z,M.w):q.set(M,O,X,$),Le.viewport(E.copy(q).multiplyScalar(H).round())},this.getScissor=function(M){return M.copy(j)},this.setScissor=function(M,O,X,$){M.isVector4?j.set(M.x,M.y,M.z,M.w):j.set(M,O,X,$),Le.scissor(L.copy(j).multiplyScalar(H).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(M){Le.setScissorTest(oe=M)},this.setOpaqueSort=function(M){ee=M},this.setTransparentSort=function(M){ne=M},this.getClearColor=function(M){return M.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(M=!0,O=!0,X=!0){let $=0;if(M){let z=!1;if(P!==null){const de=P.texture.format;z=de===Nl||de===Ul||de===Il}if(z){const de=P.texture.type,Se=de===ei||de===Ji||de===Ir||de===Hs||de===Ll||de===Dl,we=Ne.getClearColor(),Re=Ne.getClearAlpha(),Fe=we.r,He=we.g,Pe=we.b;Se?(g[0]=Fe,g[1]=He,g[2]=Pe,g[3]=Re,k.clearBufferuiv(k.COLOR,0,g)):(_[0]=Fe,_[1]=He,_[2]=Pe,_[3]=Re,k.clearBufferiv(k.COLOR,0,_))}else $|=k.COLOR_BUFFER_BIT}O&&($|=k.DEPTH_BUFFER_BIT),X&&($|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),_e.dispose(),$e.dispose(),De.dispose(),y.dispose(),V.dispose(),Z.dispose(),ft.dispose(),N.dispose(),pe.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",lu),Q.removeEventListener("sessionend",uu),Ni.stop()};function ae(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const M=st.autoReset,O=be.enabled,X=be.autoUpdate,$=be.needsUpdate,z=be.type;xe(),st.autoReset=M,be.enabled=O,be.autoUpdate=X,be.needsUpdate=$,be.type=z}function ye(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ze(M){const O=M.target;O.removeEventListener("dispose",ze),bt(O)}function bt(M){Ft(M),De.remove(M)}function Ft(M){const O=De.get(M).programs;O!==void 0&&(O.forEach(function(X){pe.releaseProgram(X)}),M.isShaderMaterial&&pe.releaseShaderCache(M))}this.renderBufferDirect=function(M,O,X,$,z,de){O===null&&(O=Je);const Se=z.isMesh&&z.matrixWorld.determinant()<0,we=op(M,O,X,$,z);Le.setMaterial($,Se);let Re=X.index,Fe=1;if($.wireframe===!0){if(Re=J.getWireframeAttribute(X),Re===void 0)return;Fe=2}const He=X.drawRange,Pe=X.attributes.position;let nt=He.start*Fe,pt=(He.start+He.count)*Fe;de!==null&&(nt=Math.max(nt,de.start*Fe),pt=Math.min(pt,(de.start+de.count)*Fe)),Re!==null?(nt=Math.max(nt,0),pt=Math.min(pt,Re.count)):Pe!=null&&(nt=Math.max(nt,0),pt=Math.min(pt,Pe.count));const mt=pt-nt;if(mt<0||mt===1/0)return;ft.setup(z,$,we,X,Re);let Yt,rt=Te;if(Re!==null&&(Yt=se.get(Re),rt=Qe,rt.setIndex(Yt)),z.isMesh)$.wireframe===!0?(Le.setLineWidth($.wireframeLinewidth*Ye()),rt.setMode(k.LINES)):rt.setMode(k.TRIANGLES);else if(z.isLine){let Ie=$.linewidth;Ie===void 0&&(Ie=1),Le.setLineWidth(Ie*Ye()),z.isLineSegments?rt.setMode(k.LINES):z.isLineLoop?rt.setMode(k.LINE_LOOP):rt.setMode(k.LINE_STRIP)}else z.isPoints?rt.setMode(k.POINTS):z.isSprite&&rt.setMode(k.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)rt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))rt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ie=z._multiDrawStarts,Nn=z._multiDrawCounts,ot=z._multiDrawCount,_n=Re?se.get(Re).bytesPerElement:1,as=De.get($).currentProgram.getUniforms();for(let tn=0;tn<ot;tn++)as.setValue(k,"_gl_DrawID",tn),rt.render(Ie[tn]/_n,Nn[tn])}else if(z.isInstancedMesh)rt.renderInstances(nt,mt,z.count);else if(X.isInstancedBufferGeometry){const Ie=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Nn=Math.min(X.instanceCount,Ie);rt.renderInstances(nt,mt,Nn)}else rt.render(nt,mt)};function at(M,O,X){M.transparent===!0&&M.side===on&&M.forceSinglePass===!1?(M.side=en,M.needsUpdate=!0,Jr(M,O,X),M.side=Pi,M.needsUpdate=!0,Jr(M,O,X),M.side=on):Jr(M,O,X)}this.compile=function(M,O,X=null){X===null&&(X=M),p=$e.get(X),p.init(O),b.push(p),X.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),M!==X&&M.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const $=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const de=z.material;if(de)if(Array.isArray(de))for(let Se=0;Se<de.length;Se++){const we=de[Se];at(we,X,z),$.add(we)}else at(de,X,z),$.add(de)}),b.pop(),p=null,$},this.compileAsync=function(M,O,X=null){const $=this.compile(M,O,X);return new Promise(z=>{function de(){if($.forEach(function(Se){De.get(Se).currentProgram.isReady()&&$.delete(Se)}),$.size===0){z(M);return}setTimeout(de,10)}Be.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let gn=null;function Un(M){gn&&gn(M)}function lu(){Ni.stop()}function uu(){Ni.start()}const Ni=new Fh;Ni.setAnimationLoop(Un),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(M){gn=M,Q.setAnimationLoop(M),M===null?Ni.stop():Ni.start()},Q.addEventListener("sessionstart",lu),Q.addEventListener("sessionend",uu),this.render=function(M,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(O),O=Q.getCamera()),M.isScene===!0&&M.onBeforeRender(x,M,O,P),p=$e.get(M,b.length),p.init(O),b.push(p),ve.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),F.setFromProjectionMatrix(ve),ce=this.localClippingEnabled,Y=le.init(this.clippingPlanes,ce),m=_e.get(M,T.length),m.init(),T.push(m),Q.enabled===!0&&Q.isPresenting===!0){const de=x.xr.getDepthSensingMesh();de!==null&&va(de,O,-1/0,x.sortObjects)}va(M,O,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ee,ne),Xe=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Xe&&Ne.addToRenderList(m,M),this.info.render.frame++,Y===!0&&le.beginShadows();const X=p.state.shadowsArray;be.render(X,M,O),Y===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,z=m.transmissive;if(p.setupLights(),O.isArrayCamera){const de=O.cameras;if(z.length>0)for(let Se=0,we=de.length;Se<we;Se++){const Re=de[Se];hu($,z,M,Re)}Xe&&Ne.render(M);for(let Se=0,we=de.length;Se<we;Se++){const Re=de[Se];du(m,M,Re,Re.viewport)}}else z.length>0&&hu($,z,M,O),Xe&&Ne.render(M),du(m,M,O);P!==null&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),M.isScene===!0&&M.onAfterRender(x,M,O),ft.resetDefaultState(),S=-1,v=null,b.pop(),b.length>0?(p=b[b.length-1],Y===!0&&le.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function va(M,O,X,$){if(M.visible===!1)return;if(M.layers.test(O.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(O);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||F.intersectsSprite(M)){$&&Ue.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ve);const Se=Z.update(M),we=M.material;we.visible&&m.push(M,Se,we,X,Ue.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||F.intersectsObject(M))){const Se=Z.update(M),we=M.material;if($&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ue.copy(M.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ue.copy(Se.boundingSphere.center)),Ue.applyMatrix4(M.matrixWorld).applyMatrix4(ve)),Array.isArray(we)){const Re=Se.groups;for(let Fe=0,He=Re.length;Fe<He;Fe++){const Pe=Re[Fe],nt=we[Pe.materialIndex];nt&&nt.visible&&m.push(M,Se,nt,X,Ue.z,Pe)}}else we.visible&&m.push(M,Se,we,X,Ue.z,null)}}const de=M.children;for(let Se=0,we=de.length;Se<we;Se++)va(de[Se],O,X,$)}function du(M,O,X,$){const z=M.opaque,de=M.transmissive,Se=M.transparent;p.setupLightsView(X),Y===!0&&le.setGlobalState(x.clippingPlanes,X),$&&Le.viewport(E.copy($)),z.length>0&&Zr(z,O,X),de.length>0&&Zr(de,O,X),Se.length>0&&Zr(Se,O,X),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function hu(M,O,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Qi(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?Wr:ei,minFilter:Yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));const de=p.state.transmissionRenderTarget[$.id],Se=$.viewport||E;de.setSize(Se.z,Se.w);const we=x.getRenderTarget();x.setRenderTarget(de),x.getClearColor(G),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear(),Xe&&Ne.render(X);const Re=x.toneMapping;x.toneMapping=Ai;const Fe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Y===!0&&le.setGlobalState(x.clippingPlanes,$),Zr(M,X,$),C.updateMultisampleRenderTarget(de),C.updateRenderTargetMipmap(de),Be.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Pe=0,nt=O.length;Pe<nt;Pe++){const pt=O[Pe],mt=pt.object,Yt=pt.geometry,rt=pt.material,Ie=pt.group;if(rt.side===on&&mt.layers.test($.layers)){const Nn=rt.side;rt.side=en,rt.needsUpdate=!0,fu(mt,X,$,Yt,rt,Ie),rt.side=Nn,rt.needsUpdate=!0,He=!0}}He===!0&&(C.updateMultisampleRenderTarget(de),C.updateRenderTargetMipmap(de))}x.setRenderTarget(we),x.setClearColor(G,D),Fe!==void 0&&($.viewport=Fe),x.toneMapping=Re}function Zr(M,O,X){const $=O.isScene===!0?O.overrideMaterial:null;for(let z=0,de=M.length;z<de;z++){const Se=M[z],we=Se.object,Re=Se.geometry,Fe=$===null?Se.material:$,He=Se.group;we.layers.test(X.layers)&&fu(we,O,X,Re,Fe,He)}}function fu(M,O,X,$,z,de){M.onBeforeRender(x,O,X,$,z,de),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(x,O,X,$,M,de),z.transparent===!0&&z.side===on&&z.forceSinglePass===!1?(z.side=en,z.needsUpdate=!0,x.renderBufferDirect(X,O,$,z,M,de),z.side=Pi,z.needsUpdate=!0,x.renderBufferDirect(X,O,$,z,M,de),z.side=on):x.renderBufferDirect(X,O,$,z,M,de),M.onAfterRender(x,O,X,$,z,de)}function Jr(M,O,X){O.isScene!==!0&&(O=Je);const $=De.get(M),z=p.state.lights,de=p.state.shadowsArray,Se=z.state.version,we=pe.getParameters(M,z.state,de,O,X),Re=pe.getProgramCacheKey(we);let Fe=$.programs;$.environment=M.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(M.isMeshStandardMaterial?V:y).get(M.envMap||$.environment),$.envMapRotation=$.environment!==null&&M.envMap===null?O.environmentRotation:M.envMapRotation,Fe===void 0&&(M.addEventListener("dispose",ze),Fe=new Map,$.programs=Fe);let He=Fe.get(Re);if(He!==void 0){if($.currentProgram===He&&$.lightsStateVersion===Se)return mu(M,we),He}else we.uniforms=pe.getUniforms(M),M.onBeforeCompile(we,x),He=pe.acquireProgram(we,Re),Fe.set(Re,He),$.uniforms=we.uniforms;const Pe=$.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Pe.clippingPlanes=le.uniform),mu(M,we),$.needsLights=cp(M),$.lightsStateVersion=Se,$.needsLights&&(Pe.ambientLightColor.value=z.state.ambient,Pe.lightProbe.value=z.state.probe,Pe.directionalLights.value=z.state.directional,Pe.directionalLightShadows.value=z.state.directionalShadow,Pe.spotLights.value=z.state.spot,Pe.spotLightShadows.value=z.state.spotShadow,Pe.rectAreaLights.value=z.state.rectArea,Pe.ltc_1.value=z.state.rectAreaLTC1,Pe.ltc_2.value=z.state.rectAreaLTC2,Pe.pointLights.value=z.state.point,Pe.pointLightShadows.value=z.state.pointShadow,Pe.hemisphereLights.value=z.state.hemi,Pe.directionalShadowMap.value=z.state.directionalShadowMap,Pe.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Pe.spotShadowMap.value=z.state.spotShadowMap,Pe.spotLightMatrix.value=z.state.spotLightMatrix,Pe.spotLightMap.value=z.state.spotLightMap,Pe.pointShadowMap.value=z.state.pointShadowMap,Pe.pointShadowMatrix.value=z.state.pointShadowMatrix),$.currentProgram=He,$.uniformsList=null,He}function pu(M){if(M.uniformsList===null){const O=M.currentProgram.getUniforms();M.uniformsList=ko.seqWithValue(O.seq,M.uniforms)}return M.uniformsList}function mu(M,O){const X=De.get(M);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function op(M,O,X,$,z){O.isScene!==!0&&(O=Je),C.resetTextureUnits();const de=O.fog,Se=$.isMeshStandardMaterial?O.environment:null,we=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ks,Re=($.isMeshStandardMaterial?V:y).get($.envMap||Se),Fe=$.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,He=!!X.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Pe=!!X.morphAttributes.position,nt=!!X.morphAttributes.normal,pt=!!X.morphAttributes.color;let mt=Ai;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(mt=x.toneMapping);const Yt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,rt=Yt!==void 0?Yt.length:0,Ie=De.get($),Nn=p.state.lights;if(Y===!0&&(ce===!0||M!==v)){const cn=M===v&&$.id===S;le.setState($,M,cn)}let ot=!1;$.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Nn.state.version||Ie.outputColorSpace!==we||z.isBatchedMesh&&Ie.batching===!1||!z.isBatchedMesh&&Ie.batching===!0||z.isBatchedMesh&&Ie.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ie.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ie.instancing===!1||!z.isInstancedMesh&&Ie.instancing===!0||z.isSkinnedMesh&&Ie.skinning===!1||!z.isSkinnedMesh&&Ie.skinning===!0||z.isInstancedMesh&&Ie.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ie.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ie.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ie.instancingMorph===!1&&z.morphTexture!==null||Ie.envMap!==Re||$.fog===!0&&Ie.fog!==de||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==le.numPlanes||Ie.numIntersection!==le.numIntersection)||Ie.vertexAlphas!==Fe||Ie.vertexTangents!==He||Ie.morphTargets!==Pe||Ie.morphNormals!==nt||Ie.morphColors!==pt||Ie.toneMapping!==mt||Ie.morphTargetsCount!==rt)&&(ot=!0):(ot=!0,Ie.__version=$.version);let _n=Ie.currentProgram;ot===!0&&(_n=Jr($,O,z));let as=!1,tn=!1,nr=!1;const gt=_n.getUniforms(),Cn=Ie.uniforms;if(Le.useProgram(_n.program)&&(as=!0,tn=!0,nr=!0),$.id!==S&&(S=$.id,tn=!0),as||v!==M){Le.buffers.depth.getReversed()?(ie.copy(M.projectionMatrix),nm(ie),im(ie),gt.setValue(k,"projectionMatrix",ie)):gt.setValue(k,"projectionMatrix",M.projectionMatrix),gt.setValue(k,"viewMatrix",M.matrixWorldInverse);const ri=gt.map.cameraPosition;ri!==void 0&&ri.setValue(k,Ae.setFromMatrixPosition(M.matrixWorld)),je.logarithmicDepthBuffer&&gt.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&gt.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),v!==M&&(v=M,tn=!0,nr=!0)}if(z.isSkinnedMesh){gt.setOptional(k,z,"bindMatrix"),gt.setOptional(k,z,"bindMatrixInverse");const cn=z.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),gt.setValue(k,"boneTexture",cn.boneTexture,C))}z.isBatchedMesh&&(gt.setOptional(k,z,"batchingTexture"),gt.setValue(k,"batchingTexture",z._matricesTexture,C),gt.setOptional(k,z,"batchingIdTexture"),gt.setValue(k,"batchingIdTexture",z._indirectTexture,C),gt.setOptional(k,z,"batchingColorTexture"),z._colorsTexture!==null&&gt.setValue(k,"batchingColorTexture",z._colorsTexture,C));const ir=X.morphAttributes;if((ir.position!==void 0||ir.normal!==void 0||ir.color!==void 0)&&ke.update(z,X,_n),(tn||Ie.receiveShadow!==z.receiveShadow)&&(Ie.receiveShadow=z.receiveShadow,gt.setValue(k,"receiveShadow",z.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Cn.envMap.value=Re,Cn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(Cn.envMapIntensity.value=O.environmentIntensity),tn&&(gt.setValue(k,"toneMappingExposure",x.toneMappingExposure),Ie.needsLights&&ap(Cn,nr),de&&$.fog===!0&&he.refreshFogUniforms(Cn,de),he.refreshMaterialUniforms(Cn,$,H,W,p.state.transmissionRenderTarget[M.id]),ko.upload(k,pu(Ie),Cn,C)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ko.upload(k,pu(Ie),Cn,C),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&gt.setValue(k,"center",z.center),gt.setValue(k,"modelViewMatrix",z.modelViewMatrix),gt.setValue(k,"normalMatrix",z.normalMatrix),gt.setValue(k,"modelMatrix",z.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const cn=$.uniformsGroups;for(let ri=0,oi=cn.length;ri<oi;ri++){const gu=cn[ri];N.update(gu,_n),N.bind(gu,_n)}}return _n}function ap(M,O){M.ambientLightColor.needsUpdate=O,M.lightProbe.needsUpdate=O,M.directionalLights.needsUpdate=O,M.directionalLightShadows.needsUpdate=O,M.pointLights.needsUpdate=O,M.pointLightShadows.needsUpdate=O,M.spotLights.needsUpdate=O,M.spotLightShadows.needsUpdate=O,M.rectAreaLights.needsUpdate=O,M.hemisphereLights.needsUpdate=O}function cp(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(M,O,X){De.get(M.texture).__webglTexture=O,De.get(M.depthTexture).__webglTexture=X;const $=De.get(M);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=X===void 0,$.__autoAllocateDepthBuffer||Be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,O){const X=De.get(M);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(M,O=0,X=0){P=M,A=O,w=X;let $=!0,z=null,de=!1,Se=!1;if(M){const Re=De.get(M);if(Re.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(k.FRAMEBUFFER,null),$=!1;else if(Re.__webglFramebuffer===void 0)C.setupRenderTarget(M);else if(Re.__hasExternalTextures)C.rebindTextures(M,De.get(M.texture).__webglTexture,De.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Pe=M.depthTexture;if(Re.__boundDepthTexture!==Pe){if(Pe!==null&&De.has(Pe)&&(M.width!==Pe.image.width||M.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(M)}}const Fe=M.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Se=!0);const He=De.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(He[O])?z=He[O][X]:z=He[O],de=!0):M.samples>0&&C.useMultisampledRTT(M)===!1?z=De.get(M).__webglMultisampledFramebuffer:Array.isArray(He)?z=He[X]:z=He,E.copy(M.viewport),L.copy(M.scissor),I=M.scissorTest}else E.copy(q).multiplyScalar(H).floor(),L.copy(j).multiplyScalar(H).floor(),I=oe;if(Le.bindFramebuffer(k.FRAMEBUFFER,z)&&$&&Le.drawBuffers(M,z),Le.viewport(E),Le.scissor(L),Le.setScissorTest(I),de){const Re=De.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,Re.__webglTexture,X)}else if(Se){const Re=De.get(M.texture),Fe=O||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Re.__webglTexture,X||0,Fe)}S=-1},this.readRenderTargetPixels=function(M,O,X,$,z,de,Se){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=De.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Se!==void 0&&(we=we[Se]),we){Le.bindFramebuffer(k.FRAMEBUFFER,we);try{const Re=M.texture,Fe=Re.format,He=Re.type;if(!je.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!je.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=M.width-$&&X>=0&&X<=M.height-z&&k.readPixels(O,X,$,z,Ve.convert(Fe),Ve.convert(He),de)}finally{const Re=P!==null?De.get(P).__webglFramebuffer:null;Le.bindFramebuffer(k.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(M,O,X,$,z,de,Se){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=De.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Se!==void 0&&(we=we[Se]),we){const Re=M.texture,Fe=Re.format,He=Re.type;if(!je.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!je.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=M.width-$&&X>=0&&X<=M.height-z){Le.bindFramebuffer(k.FRAMEBUFFER,we);const Pe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Pe),k.bufferData(k.PIXEL_PACK_BUFFER,de.byteLength,k.STREAM_READ),k.readPixels(O,X,$,z,Ve.convert(Fe),Ve.convert(He),0);const nt=P!==null?De.get(P).__webglFramebuffer:null;Le.bindFramebuffer(k.FRAMEBUFFER,nt);const pt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await tm(k,pt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Pe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,de),k.deleteBuffer(Pe),k.deleteSync(pt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,O=null,X=0){M.isTexture!==!0&&(gr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,M=arguments[1]);const $=Math.pow(2,-X),z=Math.floor(M.image.width*$),de=Math.floor(M.image.height*$),Se=O!==null?O.x:0,we=O!==null?O.y:0;C.setTexture2D(M,0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,Se,we,z,de),Le.unbindTexture()},this.copyTextureToTexture=function(M,O,X=null,$=null,z=0){M.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,M=arguments[1],O=arguments[2],z=arguments[3]||0,X=null);let de,Se,we,Re,Fe,He,Pe,nt,pt;const mt=M.isCompressedTexture?M.mipmaps[z]:M.image;X!==null?(de=X.max.x-X.min.x,Se=X.max.y-X.min.y,we=X.isBox3?X.max.z-X.min.z:1,Re=X.min.x,Fe=X.min.y,He=X.isBox3?X.min.z:0):(de=mt.width,Se=mt.height,we=mt.depth||1,Re=0,Fe=0,He=0),$!==null?(Pe=$.x,nt=$.y,pt=$.z):(Pe=0,nt=0,pt=0);const Yt=Ve.convert(O.format),rt=Ve.convert(O.type);let Ie;O.isData3DTexture?(C.setTexture3D(O,0),Ie=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(C.setTexture2DArray(O,0),Ie=k.TEXTURE_2D_ARRAY):(C.setTexture2D(O,0),Ie=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);const Nn=k.getParameter(k.UNPACK_ROW_LENGTH),ot=k.getParameter(k.UNPACK_IMAGE_HEIGHT),_n=k.getParameter(k.UNPACK_SKIP_PIXELS),as=k.getParameter(k.UNPACK_SKIP_ROWS),tn=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,mt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,mt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Re),k.pixelStorei(k.UNPACK_SKIP_ROWS,Fe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,He);const nr=M.isDataArrayTexture||M.isData3DTexture,gt=O.isDataArrayTexture||O.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){const Cn=De.get(M),ir=De.get(O),cn=De.get(Cn.__renderTarget),ri=De.get(ir.__renderTarget);Le.bindFramebuffer(k.READ_FRAMEBUFFER,cn.__webglFramebuffer),Le.bindFramebuffer(k.DRAW_FRAMEBUFFER,ri.__webglFramebuffer);for(let oi=0;oi<we;oi++)nr&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,De.get(M).__webglTexture,z,He+oi),M.isDepthTexture?(gt&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,De.get(O).__webglTexture,z,pt+oi),k.blitFramebuffer(Re,Fe,de,Se,Pe,nt,de,Se,k.DEPTH_BUFFER_BIT,k.NEAREST)):gt?k.copyTexSubImage3D(Ie,z,Pe,nt,pt+oi,Re,Fe,de,Se):k.copyTexSubImage2D(Ie,z,Pe,nt,pt+oi,Re,Fe,de,Se);Le.bindFramebuffer(k.READ_FRAMEBUFFER,null),Le.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else gt?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(Ie,z,Pe,nt,pt,de,Se,we,Yt,rt,mt.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(Ie,z,Pe,nt,pt,de,Se,we,Yt,mt.data):k.texSubImage3D(Ie,z,Pe,nt,pt,de,Se,we,Yt,rt,mt):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,z,Pe,nt,de,Se,Yt,rt,mt.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,z,Pe,nt,mt.width,mt.height,Yt,mt.data):k.texSubImage2D(k.TEXTURE_2D,z,Pe,nt,de,Se,Yt,rt,mt);k.pixelStorei(k.UNPACK_ROW_LENGTH,Nn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ot),k.pixelStorei(k.UNPACK_SKIP_PIXELS,_n),k.pixelStorei(k.UNPACK_SKIP_ROWS,as),k.pixelStorei(k.UNPACK_SKIP_IMAGES,tn),z===0&&O.generateMipmaps&&k.generateMipmap(Ie),Le.unbindTexture()},this.copyTextureToTexture3D=function(M,O,X=null,$=null,z=0){return M.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,$=arguments[1]||null,M=arguments[2],O=arguments[3],z=arguments[4]||0),gr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,O,X,$,z)},this.initRenderTarget=function(M){De.get(M).__webglFramebuffer===void 0&&C.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?C.setTextureCube(M,0):M.isData3DTexture?C.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?C.setTexture2DArray(M,0):C.setTexture2D(M,0),Le.unbindTexture()},this.resetState=function(){A=0,w=0,P=null,Le.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}class oa{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ke(e),this.near=t,this.far=n}clone(){return new oa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class px extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class mx{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=el,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Vt=new U;class $o{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Pn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Pn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Pn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Pn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new bn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new $o(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Wh extends Js{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ms;const lr=new U,bs=new U,Ts=new U,Es=new Oe,ur=new Oe,Xh=new St,So=new U,dr=new U,Mo=new U,fd=new Oe,ja=new Oe,pd=new Oe;class gx extends Nt{constructor(e=new Wh){if(super(),this.isSprite=!0,this.type="Sprite",Ms===void 0){Ms=new qt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mx(t,5);Ms.setIndex([0,1,2,0,2,3]),Ms.setAttribute("position",new $o(n,3,0,!1)),Ms.setAttribute("uv",new $o(n,2,3,!1))}this.geometry=Ms,this.material=e,this.center=new Oe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bs.setFromMatrixScale(this.matrixWorld),Xh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ts.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bs.multiplyScalar(-Ts.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;bo(So.set(-.5,-.5,0),Ts,o,bs,s,r),bo(dr.set(.5,-.5,0),Ts,o,bs,s,r),bo(Mo.set(.5,.5,0),Ts,o,bs,s,r),fd.set(0,0),ja.set(1,0),pd.set(1,1);let a=e.ray.intersectTriangle(So,dr,Mo,!1,lr);if(a===null&&(bo(dr.set(-.5,.5,0),Ts,o,bs,s,r),ja.set(0,1),a=e.ray.intersectTriangle(So,Mo,dr,!1,lr),a===null))return;const c=e.ray.origin.distanceTo(lr);c<e.near||c>e.far||t.push({distance:c,point:lr.clone(),uv:pn.getInterpolation(lr,So,dr,Mo,fd,ja,pd,new Oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function bo(i,e,t,n,s,r){Es.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ur.x=r*Es.x-s*Es.y,ur.y=s*Es.x+r*Es.y):ur.copy(Es),i.copy(e),i.x+=ur.x,i.y+=ur.y,i.applyMatrix4(Xh)}class ii extends Xt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _x{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],h=n[s+1]-u,f=(o-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Oe:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new U,s=[],r=[],o=[],a=new U,c=new St;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ht(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ht(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function Bl(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+d)+(c-a)/d;h*=u,f*=u,s(o,a,h,f)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const To=new U,Ka=new Bl,Za=new Bl,Ja=new Bl;class vx extends _x{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(To.subVectors(s[0],s[1]).add(s[0]),l=To);const d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(To.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=To),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ka.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,g,_,m),Za.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,g,_,m),Ja.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Ka.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),Za.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),Ja.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(Ka.calc(c),Za.calc(c),Ja.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class zl extends qt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new U,u=new Oe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(a,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class fn extends qt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],f=[];let g=0;const _=[],m=n/2;let p=0;T(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new ht(d,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(f,2));function T(){const x=new U,R=new U;let A=0;const w=(t-e)/n;for(let P=0;P<=r;P++){const S=[],v=P/r,E=v*(t-e)+e;for(let L=0;L<=s;L++){const I=L/s,G=I*c+a,D=Math.sin(G),B=Math.cos(G);R.x=E*D,R.y=-v*n+m,R.z=E*B,d.push(R.x,R.y,R.z),x.set(D,w,B).normalize(),h.push(x.x,x.y,x.z),f.push(I,1-v),S.push(g++)}_.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){const v=_[S][P],E=_[S+1][P],L=_[S+1][P+1],I=_[S][P+1];(e>0||S!==0)&&(u.push(v,E,I),A+=3),(t>0||S!==r-1)&&(u.push(E,L,I),A+=3)}l.addGroup(p,A,0),p+=A}function b(x){const R=g,A=new Oe,w=new U;let P=0;const S=x===!0?e:t,v=x===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,m*v,0),h.push(0,v,0),f.push(.5,.5),g++;const E=g;for(let L=0;L<=s;L++){const G=L/s*c+a,D=Math.cos(G),B=Math.sin(G);w.x=S*B,w.y=m*v,w.z=S*D,d.push(w.x,w.y,w.z),h.push(0,v,0),A.x=D*.5+.5,A.y=B*.5*v+.5,f.push(A.x,A.y),g++}for(let L=0;L<s;L++){const I=R+L,G=E+L;x===!0?u.push(G,G+1,I):u.push(G+1,G,I),P+=3}l.addGroup(p,P,x===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ur extends fn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ur(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Hl extends qt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){const b=new U,x=new U,R=new U;for(let A=0;A<t.length;A+=3)f(t[A+0],b),f(t[A+1],x),f(t[A+2],R),c(b,x,R,T)}function c(T,b,x,R){const A=R+1,w=[];for(let P=0;P<=A;P++){w[P]=[];const S=T.clone().lerp(x,P/A),v=b.clone().lerp(x,P/A),E=A-P;for(let L=0;L<=E;L++)L===0&&P===A?w[P][L]=S:w[P][L]=S.clone().lerp(v,L/E)}for(let P=0;P<A;P++)for(let S=0;S<2*(A-P)-1;S++){const v=Math.floor(S/2);S%2===0?(h(w[P][v+1]),h(w[P+1][v]),h(w[P][v])):(h(w[P][v+1]),h(w[P+1][v+1]),h(w[P+1][v]))}}function l(T){const b=new U;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(T),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function u(){const T=new U;for(let b=0;b<r.length;b+=3){T.x=r[b+0],T.y=r[b+1],T.z=r[b+2];const x=m(T)/2/Math.PI+.5,R=p(T)/Math.PI+.5;o.push(x,1-R)}g(),d()}function d(){for(let T=0;T<o.length;T+=6){const b=o[T+0],x=o[T+2],R=o[T+4],A=Math.max(b,x,R),w=Math.min(b,x,R);A>.9&&w<.1&&(b<.2&&(o[T+0]+=1),x<.2&&(o[T+2]+=1),R<.2&&(o[T+4]+=1))}}function h(T){r.push(T.x,T.y,T.z)}function f(T,b){const x=T*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function g(){const T=new U,b=new U,x=new U,R=new U,A=new Oe,w=new Oe,P=new Oe;for(let S=0,v=0;S<r.length;S+=9,v+=6){T.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),A.set(o[v+0],o[v+1]),w.set(o[v+2],o[v+3]),P.set(o[v+4],o[v+5]),R.copy(T).add(b).add(x).divideScalar(3);const E=m(R);_(A,v+0,T,E),_(w,v+2,b,E),_(P,v+4,x,E)}}function _(T,b,x,R){R<0&&T.x===1&&(o[b]=T.x-1),x.x===0&&x.z===0&&(o[b]=R/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function p(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hl(e.vertices,e.indices,e.radius,e.details)}}class Gl extends Hl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Gl(e.radius,e.detail)}}class Nr extends qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],d=new U,h=new U,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const T=[],b=p/n;let x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let R=0;R<=t;R++){const A=R/t;d.x=-e*Math.cos(s+A*r)*Math.sin(o+b*a),d.y=e*Math.cos(o+b*a),d.z=e*Math.sin(s+A*r)*Math.sin(o+b*a),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(A+x,1-b),T.push(l++)}u.push(T)}for(let p=0;p<n;p++)for(let T=0;T<t;T++){const b=u[p][T+1],x=u[p][T],R=u[p+1][T],A=u[p+1][T+1];(p!==0||o>0)&&f.push(b,x,A),(p!==n-1||c<Math.PI)&&f.push(x,R,A)}this.setIndex(f),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class aa extends qt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new U,d=new U,h=new U;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),h.subVectors(d,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,T=(s+1)*f+g;o.push(_,m,T),o.push(m,p,T)}this.setIndex(o),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new aa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class dt extends Js{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eh,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $h extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class xx extends $h{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Qa=new St,md=new U,gd=new U;class yx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fl,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;md.setFromMatrixPosition(e.matrixWorld),t.position.copy(md),gd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gd),t.updateMatrixWorld(),Qa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Sx extends yx{constructor(){super(new Oh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qh extends $h{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Sx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rl);const et={maxSpeed:66,acceleration:25,turnSpeed:1.72,curbSpeedRatio:.84,totalLaps:3,normalLateralGrip:12,driftLateralGripRatio:.28,maxDriftAngleDeg:38,driftGyroStrength:1.9,driftGripRecoverySec:.28,driftTurnBoost:1.34,driftBoostTier1:1.16,driftBoostTier2:1.26,nitroSpeedMult:1.34,nitroAccelMult:2.2,nitroBurnRate:28,nitroDriftChargeRate:26,brakeForce:60,defaultAiCount:12,defaultMasterVolume:.65},_i=17.5,It=19.2,Mx=1.45,fi=720,Dn=12,bx=3.2,qo=.55,Ws=1.3,Xs={easy:{label:"簡單",aiRatio:.8,cornerFactor:.9,modScale:.25,nitroThreshold:78,catchupBonus:.03,driftSkill:.35},normal:{label:"普通",aiRatio:.94,cornerFactor:.99,modScale:.65,nitroThreshold:50,catchupBonus:.06,driftSkill:.68},hard:{label:"困難",aiRatio:1.03,cornerFactor:1.06,modScale:1,nitroThreshold:32,catchupBonus:.08,driftSkill:.9},pro:{label:"車神",aiRatio:1.09,cornerFactor:1.12,modScale:1.25,nitroThreshold:20,catchupBonus:.1,driftSkill:1}},ti={chill:{label:"慢速好控",speedMult:.82,accelMult:.86},standard:{label:"標準順手",speedMult:1,accelMult:1},fast:{label:"高速刺激",speedMult:1.24,accelMult:1.2}},il=[{id:"azure",name:"科技藍",body:16317180,accent:165063,glow:3718648,css:"#38bdf8"},{id:"crimson",name:"競速紅",body:16317180,accent:14427686,glow:16281969,css:"#f87171"},{id:"solar",name:"日冕橘",body:1976635,accent:15357964,glow:16486972,css:"#fb923c"},{id:"emerald",name:"極光綠",body:15857145,accent:366185,glow:3462041,css:"#34d399"},{id:"violet",name:"星雲紫",body:1976635,accent:9647082,glow:12616956,css:"#c084fc"},{id:"gold",name:"冠軍金",body:988970,accent:14251782,glow:16498468,css:"#fbbf24"},{id:"stealth",name:"暗夜黑",body:988970,accent:3359061,glow:16007006,css:"#475569"},{id:"pearl",name:"珍珠白",body:16777215,accent:14870768,glow:3718648,css:"#f8fafc"}],_d=[{id:"ai1",name:"赤焰",body:16317180,accent:15357964,glow:16486972,css:"#fb923c"},{id:"ai2",name:"翠影",body:15857145,accent:366185,glow:3462041,css:"#34d399"},{id:"ai3",name:"紫電",body:15857145,accent:9647082,glow:12616956,css:"#c084fc"},{id:"ai4",name:"烈紅",body:16317180,accent:14427686,glow:16281969,css:"#f87171"},{id:"ai5",name:"金箭",body:16317180,accent:14251782,glow:16498468,css:"#fbbf24"},{id:"ai6",name:"碧浪",body:14870768,accent:889992,glow:3003583,css:"#2dd4bf"},{id:"ai7",name:"緋光",body:15857145,accent:14362487,glow:16020150,css:"#f472b6"},{id:"ai8",name:"星藍",body:14870768,accent:5195493,glow:8490232,css:"#818cf8"},{id:"ai9",name:"霓綠",body:16317180,accent:6660877,glow:10741301,css:"#a3e635"},{id:"ai10",name:"極光",body:14870768,accent:561586,glow:2282478,css:"#22d3ee"},{id:"ai11",name:"紅蓮",body:15857145,accent:14753096,glow:16478597,css:"#fb7185"},{id:"ai12",name:"蒼穹",body:14870768,accent:2450411,glow:6333946,css:"#60a5fa"}],vd=["赤焰-01","翠影-02","紫電-03","烈紅-04","金箭-05","碧浪-06","緋光-07","星藍-08","霓綠-09","極光-10","紅蓮-11","蒼穹-12"],kr=[{id:"formula",name:"極光方程式",enName:"AERO FORMULA-X",tag:"平衡 F1 賽車",desc:"開放式寬胎＋前後大擾流翼，極速、抓地與甩尾最均衡。",speedMult:1,accelMult:1.02,turnMult:1.02,driftChargeMult:1.02,curbBonus:0,stats:{speed:84,accel:86,handling:88,drift:86}},{id:"supercar",name:"疾風超跑",enName:"VECTOR GT-R",tag:"街頭甩尾王者",desc:"低重心寬體 GT 超跑，鐘擺連甩最順、集氣最快、出彎最猛。",speedMult:.99,accelMult:1.08,turnMult:1.12,driftChargeMult:1.25,curbBonus:0,stats:{speed:82,accel:92,handling:96,drift:99}},{id:"rally",name:"雷霆拉力車",enName:"TITAN RALLY-S",tag:"全能貼地型",desc:"寬輪拱科技拉力賽車，壓路緣石不降速，連彎穩定容錯高。",speedMult:.96,accelMult:1.01,turnMult:1.02,driftChargeMult:1.12,curbBonus:.14,stats:{speed:78,accel:86,handling:92,drift:92}},{id:"proto",name:"星穹原型車",enName:"NOVA LMP-1",tag:"極速耐力超跑",desc:"長尾低風阻原型超跑＋鯊魚背鰭，長直道極速與氮氣後勁最強。",speedMult:1.07,accelMult:.96,turnMult:.96,driftChargeMult:.96,curbBonus:0,stats:{speed:98,accel:82,handling:80,drift:82}}],sl=[{id:"silver",name:"白銀高空測試場",enName:"SILVER AERO GP",tag:"大型綜合 GP · 3.1km",difficultyStars:2,desc:"明亮白銀科技高架大賽道，集結長直道、高速大彎、中段 S 彎與連續甩尾回頭彎。",skyColor:14478071,fogNear:320,fogFar:1320,groundBg:"#d5e3f0",groundGrid:"rgba(148, 163, 184, 0.45)",roadBg:"#273344",roadEdge:"#38bdf8",curbA:"#ffffff",curbB:"#0284c7",pillarColor:13358561,sceneryTheme:"tech",points:[[0,40],[0,-180],[100,-355],[295,-395],[485,-285],[535,-90],[435,60],[555,230],[525,435],[335,545],[165,470],[65,365],[-95,455],[-245,375],[-195,240],[-60,215],[0,165]]},{id:"coastal",name:"海岸太陽能大環道",enName:"COASTAL SOLAR GRAND",tag:"高速大彎連甩 · 2.9km",difficultyStars:1,desc:"陽光碧海高架環道，寬廣流暢的大弧度高速彎道，最適合長距離拉煙甩尾與爽噴氮氣。",skyColor:13364991,fogNear:340,fogFar:1380,groundBg:"#2e96bc",groundGrid:"rgba(224, 247, 255, 0.28)",roadBg:"#223342",roadEdge:"#2dd4bf",curbA:"#ffffff",curbB:"#0d9488",pillarColor:14870768,sceneryTheme:"coastal",points:[[0,40],[0,-210],[125,-400],[345,-450],[565,-345],[680,-145],[635,75],[515,195],[605,375],[485,555],[270,600],[90,500],[15,345],[0,175]]},{id:"alpine",name:"雪峰極光髮夾道",enName:"ALPINE TOUGE SUMMIT",tag:"逆時針雪山彎道 · 2.7km",difficultyStars:2,desc:"純白雪山高原高架山道，向左起彎搭配連續髮夾彎與高速雪峰長彎。",skyColor:15134714,fogNear:300,fogFar:1280,groundBg:"#e8eff7",groundGrid:"rgba(125, 160, 200, 0.35)",roadBg:"#252e42",roadEdge:"#60a5fa",curbA:"#ffffff",curbB:"#ef4444",pillarColor:12109786,sceneryTheme:"alpine",points:[[0,40],[0,-190],[-120,-365],[-330,-405],[-525,-290],[-580,-85],[-470,75],[-595,255],[-565,465],[-365,575],[-185,495],[-165,345],[-60,245],[0,170]]},{id:"neoncity",name:"霓虹都會高速環線",enName:"NEON METRO EXPRESS",tag:"夜景街頭飄移 · 3.1km",difficultyStars:3,desc:"未來都會高架夜景高速環線！摩天霓虹大樓環繞，專為街頭大角度鐘擺甩尾設計。",skyColor:1055796,fogNear:290,fogFar:1250,groundBg:"#0b1324",groundGrid:"rgba(56, 189, 248, 0.25)",roadBg:"#1a2234",roadEdge:"#f43f5e",curbA:"#38bdf8",curbB:"#0f172a",pillarColor:3359061,sceneryTheme:"neon",points:[[0,40],[0,-215],[135,-400],[350,-415],[535,-295],[575,-100],[725,35],[740,245],[595,405],[425,375],[335,535],[135,590],[-65,505],[-155,360],[-55,235],[0,165]]},{id:"canyon",name:"紅岩日落峽谷道",enName:"SUNSET CANYON DRIFT",tag:"連續鐘擺 S 彎 · 3.3km",difficultyStars:3,desc:"金色日落峽谷高架公路，一路連續左右鐘擺 S 彎，考驗不間斷甩尾反打技巧！",skyColor:16244418,fogNear:330,fogFar:1350,groundBg:"#d89c6a",groundGrid:"rgba(154, 78, 36, 0.30)",roadBg:"#2c292b",roadEdge:"#fb923c",curbA:"#ffffff",curbB:"#ea580c",pillarColor:12753014,sceneryTheme:"canyon",points:[[0,40],[0,-195],[125,-360],[310,-345],[450,-480],[645,-450],[720,-260],[615,-100],[715,90],[620,300],[445,295],[355,475],[165,560],[-45,490],[-145,350],[-45,235],[0,165]]},{id:"skyring",name:"雲端超長耐久環道",enName:"SKYLINE MEGA CIRCUIT",tag:"旗艦超大地圖 · 4.5km",difficultyStars:3,desc:"本作最大、彎道最多的旗艦長距離賽道！包含超長氮氣直道、中場雙迴旋彎與連續技術 S 彎。",skyColor:14085375,fogNear:360,fogFar:1480,groundBg:"#c6dff5",groundGrid:"rgba(56, 189, 248, 0.32)",roadBg:"#233044",roadEdge:"#fde047",curbA:"#ffffff",curbB:"#0284c7",pillarColor:14870768,sceneryTheme:"sky",points:[[0,40],[0,-235],[130,-435],[360,-495],[585,-405],[755,-240],[805,-35],[685,115],[810,300],[720,515],[515,635],[310,585],[245,420],[385,285],[305,145],[165,225],[140,435],[-45,565],[-235,495],[-245,325],[-95,250],[0,175]]}];function Vl(i){return kr.find(e=>e.id===i)??kr[0]}function Tx(i){return sl.find(e=>e.id===i)??sl[0]}function ca(i){return il.find(e=>e.id===i)??il[0]}function vi(i){if(i==null||!isFinite(i))return"--:--.--";const e=Math.max(0,i),t=Math.floor(e/60),n=Math.floor(e%60),s=Math.floor((e-Math.floor(e))*100);return String(t).padStart(2,"0")+":"+String(n).padStart(2,"0")+"."+String(s).padStart(2,"0")}function xi(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function Fr(i,e,t){return i+xi(e-i)*t}function ue(i,e,t){return Math.max(e,Math.min(t,i))}function Qt(i){return String(i).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function qr(){return{visual:{spoiler:"stock",bodyKit:"stock",rimStyle:"five",rimColor:"#38bdf8",underglow:"cyan",stance:"standard",exhaust:"dual",engineTone:"sport"},perf:{engine:0,drift:0,tires:0,nitro:0,weight:0}}}function Yh(i){return{visual:{...i.visual},perf:{...i.perf}}}const Ex=[{id:"stock",label:"原廠尾翼"},{id:"gt",label:"高架 GT 大翼"},{id:"ducktail",label:"街頭鴨尾"},{id:"none",label:"無尾翼極簡"}],Cx=[{id:"stock",label:"原廠車身"},{id:"street",label:"前鏟＋側裙"},{id:"widebody",label:"爆龜寬體戰甲"}],Ax=[{id:"five",label:"五爪競技"},{id:"mesh",label:"深唇多幅"},{id:"aero",label:"科技實心"}],wx=[{id:"#38bdf8",label:"冰藍",css:"#38bdf8"},{id:"#fde047",label:"冠軍金",css:"#fde047"},{id:"#f43f5e",label:"霓虹紅",css:"#f43f5e"},{id:"#f8fafc",label:"純白",css:"#f8fafc"},{id:"#34d399",label:"極光綠",css:"#34d399"},{id:"#64748b",label:"黑曜碳",css:"#64748b"}],Rx=[{id:"none",label:"關閉",css:"#334155"},{id:"cyan",label:"冰藍",css:"#38bdf8"},{id:"gold",label:"流金",css:"#fde047"},{id:"crimson",label:"烈紅",css:"#f43f5e"},{id:"violet",label:"星紫",css:"#c084fc"},{id:"emerald",label:"極光綠",css:"#34d399"},{id:"rainbow",label:"幻彩流光",css:"linear-gradient(135deg,#38bdf8,#c084fc,#fde047)"}],Px=[{id:"standard",label:"標準競技"},{id:"lowered",label:"低趴貼地"},{id:"drift",label:"外八海拉風"}],Lx=[{id:"dual",label:"雙出競技"},{id:"quad",label:"四出超跑"},{id:"center",label:"中置大砲"}],Dx=[{id:"sport",label:"渦輪跑車"},{id:"v8",label:"低沉 V8"},{id:"f1",label:"高轉 F1"}],Ix=[{key:"engine",name:"引擎與渦輪增壓",desc:"提升最高極速與直線加速，升級後換檔附帶渦輪洩壓聲浪",levels:["原廠","街頭渦輪","雙渦輪","賽道爆改"]},{key:"drift",name:"甩尾懸吊與差速器",desc:"加大最大甩尾角、延長滑行距離並大幅加快藍金焰集氣",levels:["原廠","運動LSD","街頭飄移","D1 競技"]},{key:"tires",name:"競技輪胎與轉向",desc:"提升彎道指向性、煞車力道，並降低壓路緣石的掉速",levels:["原廠","半熱熔","全熱熔","光頭競技"]},{key:"nitro",name:"氮氣噴射系統",desc:"強化氮氣極速推力、減少消耗速度並加快甩尾充能",levels:["原廠","高壓瓶","雙管直噴","超頻反應爐"]},{key:"weight",name:"輕量化碳纖車體",desc:"全面強化起步加速、換向反應與出彎小加速爆發力",levels:["原廠","鋁合金","碳纖空力","全碳單體殼"]}],xd=[{id:"street_drift",label:"街頭爆改甩尾王",mods:{visual:{spoiler:"gt",bodyKit:"widebody",rimStyle:"mesh",rimColor:"#fde047",underglow:"rainbow",stance:"drift",exhaust:"quad",engineTone:"v8"},perf:{engine:2,drift:3,tires:2,nitro:3,weight:2}}},{id:"hyper_speed",label:"極速直線戰神",mods:{visual:{spoiler:"gt",bodyKit:"street",rimStyle:"aero",rimColor:"#38bdf8",underglow:"cyan",stance:"lowered",exhaust:"center",engineTone:"f1"},perf:{engine:3,drift:1,tires:2,nitro:3,weight:3}}},{id:"all_max",label:"全滿極致廠車",mods:{visual:{spoiler:"gt",bodyKit:"widebody",rimStyle:"five",rimColor:"#f43f5e",underglow:"violet",stance:"lowered",exhaust:"quad",engineTone:"sport"},perf:{engine:3,drift:3,tires:3,nitro:3,weight:3}}},{id:"stock",label:"還原原廠",mods:qr()}];function la(i){const e=i.perf,t=ue(Math.round(e.engine),0,3),n=ue(Math.round(e.drift),0,3),s=ue(Math.round(e.tires),0,3),r=ue(Math.round(e.nitro),0,3),o=ue(Math.round(e.weight),0,3);return{speedMult:1+t*.048+o*.012,accelMult:1+t*.065+o*.055,turnMult:1+s*.05+o*.025,brakeMult:1+s*.1+o*.04,curbBonus:s*.04,maxDriftAngleBonusDeg:n*3,driftGripScale:1-n*.075,driftChargeMult:1+n*.13,driftTurnBonus:1+n*.05,miniTurboBonus:o*.025+n*.015,nitroSpeedBonus:r*.04,nitroBurnScale:1-r*.11,nitroChargeMult:1+r*.15}}function Ux(i,e){const t=e.perf;return{speed:ue(Math.round(i.stats.speed+t.engine*5+t.nitro*2.5+t.weight*1.5),40,100),accel:ue(Math.round(i.stats.accel+t.engine*4+t.weight*4+t.nitro*2),40,100),handling:ue(Math.round(i.stats.handling+t.tires*5+t.weight*2.5),40,100),drift:ue(Math.round(i.stats.drift+t.drift*5.5+t.tires*1.5),40,100)}}function Nx(i){switch(i){case"cyan":return 3718648;case"gold":return 16638023;case"crimson":return 16007006;case"violet":return 12616956;case"emerald":return 3462041;case"rainbow":return 3718648;default:return 0}}function Yo(i){const e=qr();if(!i||typeof i!="object")return e;const t=i,n=t.visual??{},s=t.perf??{},r=["stock","gt","ducktail","none"],o=["stock","street","widebody"],a=["aero","five","mesh"],c=["none","cyan","gold","crimson","violet","emerald","rainbow"],l=["standard","lowered","drift"],u=["dual","quad","center"],d=["sport","v8","f1"];return{visual:{spoiler:r.includes(n.spoiler)?n.spoiler:e.visual.spoiler,bodyKit:o.includes(n.bodyKit)?n.bodyKit:e.visual.bodyKit,rimStyle:a.includes(n.rimStyle)?n.rimStyle:e.visual.rimStyle,rimColor:typeof n.rimColor=="string"&&/^#[0-9a-fA-F]{6}$/.test(n.rimColor)?n.rimColor:e.visual.rimColor,underglow:c.includes(n.underglow)?n.underglow:e.visual.underglow,stance:l.includes(n.stance)?n.stance:e.visual.stance,exhaust:u.includes(n.exhaust)?n.exhaust:e.visual.exhaust,engineTone:d.includes(n.engineTone)?n.engineTone:e.visual.engineTone},perf:{engine:ue(Math.round(Number(s.engine)||0),0,3),drift:ue(Math.round(Number(s.drift)||0),0,3),tires:ue(Math.round(Number(s.tires)||0),0,3),nitro:ue(Math.round(Number(s.nitro)||0),0,3),weight:ue(Math.round(Number(s.weight)||0),0,3)}}}const jh="aero-gt-garage-v7";function kx(){try{const i=window.localStorage.getItem(jh);if(!i)return null;const e=JSON.parse(i),n=["formula","supercar","rally","proto"].includes(e.vehicleId)?e.vehicleId:"formula",s=typeof e.paintId=="string"?e.paintId:"azure";return{vehicleId:n,paintId:s,mods:Yo(e.mods)}}catch{return null}}function Fx(i){try{window.localStorage.setItem(jh,JSON.stringify(i))}catch{}}function rl(i,e,t,n){const s=i.samples,r=s.length;let o=0,a=1/0;if(n!=null&&n>=0&&n<r)for(let b=-24;b<=24;b++){const x=(n+b+r)%r,R=s[x].pos,A=e-R.x,w=t-R.z,P=A*A+w*w;P<a&&(a=P,o=x)}if(a>3025)for(let b=0;b<r;b++){const x=s[b].pos,R=e-x.x,A=t-x.z,w=R*R+A*A;w<a&&(a=w,o=b)}const c=s[o],l=s[(o+1)%r],u=s[(o-1+r)%r];function d(b,x){const R=x.pos.x-b.pos.x,A=x.pos.z-b.pos.z,w=R*R+A*A||1,P=e-b.pos.x,S=t-b.pos.z,v=ue((P*R+S*A)/w,0,1),E=b.pos.x+R*v,L=b.pos.z+A*v,I=e-E,G=t-L;return{cx:E,cz:L,dx:I,dz:G,dist:Math.hypot(I,G),t:v,a:b,b:x}}const h=d(c,l),f=d(u,c),g=h.dist<=f.dist?h:f,_=g.a.u+(g.b.u-g.a.u+1)%1*g.t,m=g.a.tangent.x*(1-g.t)+g.b.tangent.x*g.t,p=g.a.tangent.z*(1-g.t)+g.b.tangent.z*g.t,T=Math.hypot(m,p)||1;return{idx:o,u:_%1,cx:g.cx,cz:g.cz,dx:g.dx,dz:g.dz,dist:g.dist,tx:m/T,tz:p/T}}function Ox(i,e,t,n,s){var u,d;const r=e.lastCheckedX,o=e.lastCheckedZ;if(e.lastCheckedX=e.x,e.lastCheckedZ=e.z,e.finished)return!1;const a=i.checkpoints[e.nextCheckpoint],c=(r-a.pos.x)*a.tangent.x+(o-a.pos.z)*a.tangent.z,l=(e.x-a.pos.x)*a.tangent.x+(e.z-a.pos.z)*a.tangent.z;if(c<0&&l>=0){const h=l-c,f=h>1e-6?ue(-c/h,0,1):1,g=r+(e.x-r)*f,_=o+(e.z-o)*f;if(Math.abs((g-a.pos.x)*a.right.x+(_-a.pos.z)*a.right.z)<=It+4)if(e.nextCheckpoint===0){const p=Math.max(0,t-n*(1-f));if(e.lapTimes.push(p-e.lapStartTime),e.lapStartTime=p,e.lap>=et.totalLaps)return e.finished=!0,e.finishTime=p,e.completedCheckpoints=et.totalLaps*Dn,!0;e.lap+=1,e.nextCheckpoint=1,e.completedCheckpoints=(e.lap-1)*Dn,e.nitro=Math.min(100,e.nitro+25),(u=s==null?void 0:s.onLapComplete)==null||u.call(s,e.lap===et.totalLaps)}else e.completedCheckpoints=(e.lap-1)*Dn+e.nextCheckpoint,e.nextCheckpoint=(e.nextCheckpoint+1)%Dn,(d=s==null?void 0:s.onCheckpoint)==null||d.call(s)}return!1}function Bx(i,e){if(e.finished)return 1e6-(e.finishTime??0)*100;const t=i.checkpoints[e.nextCheckpoint],n=Math.hypot(t.pos.x-e.x,t.pos.z-e.z),s=ue(1-n/(i.length/Dn+50),0,.99);return e.completedCheckpoints+s}function hr(i,e,t,n,s){var C,y,V,se;const r=rl(s.track,i.x,i.z,i.lastTrackIdx);i.lastTrackIdx=r.idx,i.onCurb=r.dist>_i-.6,i.wallHitCooldown>0&&(i.wallHitCooldown=Math.max(0,i.wallHitCooldown-t));const o=i.vehicleDef,a=la(i.mods),c=ti[s.speedPreset]??ti.standard,l=i.type==="local",u=l?s.sound:void 0,d=et.maxSpeed*c.speedMult*o.speedMult*a.speedMult*n,h=et.acceleration*c.accelMult*o.accelMult*a.accelMult,f=et.turnSpeed*o.turnMult*a.turnMult,g=et.brakeForce*a.brakeMult,_=ue(et.curbSpeedRatio+o.curbBonus+a.curbBonus,.65,.98),m=(et.maxDriftAngleDeg+a.maxDriftAngleBonusDeg)*Math.PI/180;let p=-Math.sin(i.yaw),T=-Math.cos(i.yaw),b=Math.cos(i.yaw),x=-Math.sin(i.yaw),R=i.vx*p+i.vz*T,A=i.vx*b+i.vz*x;const w=Math.hypot(i.vx,i.vz);i.boostTimer>0&&(i.boostTimer=Math.max(0,i.boostTimer-t),i.boostTimer<=0&&(i.boostTier=0));const P=i.boostTimer>0?i.boostTier>=2?et.driftBoostTier2+a.miniTurboBonus:et.driftBoostTier1+a.miniTurboBonus:1,S=typeof e.throttle=="number"?ue(e.throttle,0,1):e.throttle?1:0,v=typeof e.brake=="number"?ue(e.brake,0,1):e.brake?1:0,E=S>.04,L=v>.04,I=i.isNitro,G=i.isNitro?.5:5;i.isNitro=!!(e.nitro&&i.nitro>G&&R>4&&!L),i.isNitro&&!I&&((C=u==null?void 0:u.onNitroIgnite)==null||C.call(u)),i.isNitro?(i.nitro=Math.max(0,i.nitro-et.nitroBurnRate*a.nitroBurnScale*t),i.nitro<=.1&&(i.nitro=0,i.isNitro=!1)):i.isDrifting&&Math.abs(i.slipAngle)>.14&&w>d*.25?i.nitro=Math.min(100,i.nitro+et.nitroDriftChargeRate*a.nitroChargeMult*t):!i.onCurb&&R>d*.35&&(i.nitro=Math.min(100,i.nitro+4.5*a.nitroChargeMult*t));const D=i.isNitro?et.nitroSpeedMult+a.nitroSpeedBonus:1,B=Math.min(1.54,Math.max(P,D)+(i.isNitro&&i.boostTimer>0?.07:0)),W=1-Math.exp(-12.5*t);i.smoothSteer+=(e.steer-i.smoothSteer)*W,i.isBraking=!!(L&&R>1);const H=d*.24;if(!!(e.drift&&R>H&&!L))if(!i.isDrifting)(Math.abs(e.steer)>.08||Math.abs(i.slipAngle)>.16)&&(i.isDrifting=!0,i.driftDir=Math.sign(e.steer||i.slipAngle||1),i.driftCharge=0,i.gripRecoveryTimer=0);else{Math.abs(i.slipAngle)>.12?i.driftDir=Math.sign(i.slipAngle):Math.abs(e.steer)>.1&&(i.driftDir=Math.sign(e.steer));const J=ue(Math.abs(i.slipAngle)/.36,.45,1.35);i.driftCharge+=t*o.driftChargeMult*a.driftChargeMult*J}else i.isDrifting&&(i.driftCharge>=Ws?(i.boostTier=2,i.boostTimer=1.35,R=Math.max(R,d*(1.1+a.miniTurboBonus)),(y=u==null?void 0:u.onMiniTurbo)==null||y.call(u,2)):i.driftCharge>=qo&&(i.boostTier=1,i.boostTimer=.85,R=Math.max(R,d*(1.05+a.miniTurboBonus)),(V=u==null?void 0:u.onMiniTurbo)==null||V.call(u,1)),i.isDrifting=!1,i.driftDir=0,i.driftCharge=0,i.gripRecoveryTimer=et.driftGripRecoverySec);const ne=1,q=11;let j=0;w>ne&&(j=ue((w-ne)/(q-ne),0,1));const oe=R>=-.2?1:-1;if(i.isDrifting){let J=i.smoothSteer*f*et.driftTurnBoost*a.driftTurnBonus;if(w>4&&R>0){const Z=Math.atan2(-i.vx,-i.vz),pe=xi(i.yaw-Z),he=-pe*et.driftGyroStrength*(Math.abs(pe)/m),_e=Math.abs(e.steer)<.08?-pe*.65:0;J+=he+_e}i.yaw=xi(i.yaw+J*j*t)}else i.yaw=xi(i.yaw+i.smoothSteer*f*j*oe*t);if(w>3.5&&R>0){const J=Math.atan2(-i.vx,-i.vz),Z=xi(i.yaw-J);Math.abs(Z)>m&&(i.yaw=xi(J+Math.sign(Z)*m))}p=-Math.sin(i.yaw),T=-Math.cos(i.yaw),b=Math.cos(i.yaw),x=-Math.sin(i.yaw),R=i.vx*p+i.vz*T,A=i.vx*b+i.vz*x;const F=et.normalLateralGrip,Y=F*et.driftLateralGripRatio*a.driftGripScale;let ce=F;if(i.isDrifting)ce=Y;else if(i.gripRecoveryTimer>0){i.gripRecoveryTimer=Math.max(0,i.gripRecoveryTimer-t);const J=1-i.gripRecoveryTimer/Math.max(.05,et.driftGripRecoverySec);ce=Y+(F-Y)*J}const ie=Math.exp(-ce*t),ve=Math.abs(A);A*=ie;const Ae=ve-Math.abs(A);R>0&&Ae>0&&(R+=Ae*(i.isDrifting?.58:.68));const Ue=(i.onCurb?d*_:d)*B,Je=d*.34,Xe=i.isNitro?et.nitroAccelMult+a.nitroSpeedBonus*2:i.boostTimer>0?1.75+a.miniTurboBonus*2:1;if((E||i.isNitro)&&!L){const J=i.isNitro?1:S,Z=i.isNitro?Ue:Ue*(.35+.65*J);if(R<0)R=Math.min(0,R+g*Math.max(.5,J)*t);else if(R<Z){const pe=ue(1-R/(Ue*1.32)*.26,.52,1);R=Math.min(Z,R+h*Xe*J*pe*t)}else R>Z+.5&&!i.isNitro&&i.boostTimer<=0&&(R*=Math.exp(-.92*.65*t))}else if(L&&!E)R>.6?R=Math.max(0,R-g*v*t):R=Math.max(-Je*v,R-h*.72*v*t);else{R*=Math.exp(-.92*t);const J=4*t;Math.abs(R)<=J?R=0:R-=Math.sign(R)*J}if(R>Ue){const J=R-Ue;R=Ue+J*Math.exp(-3*t),R-Ue<.2&&(R=Ue)}else if(R<-Je){const J=-Je-R;R=-Je-J*Math.exp(-3*t)}i.vx=p*R+b*A,i.vz=T*R+x*A,i.x+=i.vx*t,i.z+=i.vz*t;const Ye=rl(s.track,i.x,i.z,i.lastTrackIdx);i.lastTrackIdx=Ye.idx,i.onCurb=Ye.dist>_i-.6;const k=It-Mx;if(Ye.dist>k){const J=Ye.dx/(Ye.dist||1),Z=Ye.dz/(Ye.dist||1);i.x=Ye.cx+J*k,i.z=Ye.cz+Z*k;const pe=i.vx*J+i.vz*Z;if(pe>0){i.vx-=pe*1.15*J,i.vz-=pe*1.15*Z;const he=Math.exp(-2.2*t);i.vx*=he,i.vz*=he,pe>7&&i.wallHitCooldown<=0&&s.localRacer&&Math.hypot(i.x-s.localRacer.x,i.z-s.localRacer.z)<115&&(s.effects.spawnWallSparks(i.x+J*1.1,i.z+Z*1.1),i.wallHitCooldown=.16,l&&((se=u==null?void 0:u.onWallHit)==null||se.call(u,ue(pe/30,.3,1))))}}const Mt=Math.hypot(i.vx,i.vz);i.speed=R>=-.2?Mt:-Mt,Mt>1.5&&R>0?(i.velYaw=Math.atan2(-i.vx,-i.vz),i.slipAngle=xi(i.yaw-i.velYaw)):(i.velYaw=i.yaw,i.slipAngle=0),Mt>4.5&&(i.vx*Ye.tx+i.vz*Ye.tz)/Mt<-.35?i.wrongWayTimer+=t:i.wrongWayTimer=Math.max(0,i.wrongWayTimer-t*2.5);const Be=ue(-i.slipAngle*.2-i.smoothSteer*j*.055,-.15,.15),je=i.isNitro?.072:i.boostTimer>0?.052:E?.025*S:i.isBraking?-.045*Math.max(.4,v):0,Le=1-Math.exp(-10*t);i.roll+=(Be-i.roll)*Le,i.pitch+=(je-i.pitch)*Le,i.wheelSpin+=i.speed*t*1.85;const st=Math.abs(i.slipAngle)>.1?ue(-i.slipAngle*.78+i.smoothSteer*.22,-.56,.56):ue(i.smoothSteer*.42,-.44,.44);if(i.frontWheelAngle+=(st-i.frontWheelAngle)*(1-Math.exp(-14*t)),s.localRacer&&Math.hypot(i.x-s.localRacer.x,i.z-s.localRacer.z)<130){if((i.isDrifting||Math.abs(i.slipAngle)>.14)&&Mt>14&&(i.skidEmitTimer+=t,i.skidEmitTimer>=.036)){i.skidEmitTimer=0;const pe=i.visual.rearTrackHalfWidth,he=i.visual.rearAxleZ;for(const _e of[-1,1]){const $e=i.x-p*he+b*(_e*pe),le=i.z-T*he+x*(_e*pe);if(s.effects.spawnSkidMark($e,le,i.velYaw),s.effects.spawnParticle($e,.38,le,-p*3.5+(Math.random()-.5)*2.8,1.6+Math.random()*1.2,-T*3.5+(Math.random()-.5)*2.8,15857145,.42+Math.random()*.18,1.15,!0),i.isDrifting&&i.driftCharge>=qo){const be=i.driftCharge>=Ws;s.effects.spawnParticle($e,.28,le,-p*9+(Math.random()-.5)*4.5,2.6+Math.random()*2.2,-T*9+(Math.random()-.5)*4.5,be?16638023:3718648,.24+Math.random()*.1,be?.95:.8,!1)}}}if(i.isNitro&&Mt>10&&(i.nitroEmitTimer+=t,i.nitroEmitTimer>=.038)){i.nitroEmitTimer=0;const pe=i.visual.rearAxleZ+.9,he=i.x-p*pe+(Math.random()-.5)*.7,_e=i.z-T*pe+(Math.random()-.5)*.7;s.effects.spawnParticle(he,.55,_e,-p*14+(Math.random()-.5)*2.4,.8+Math.random()*.9,-T*14+(Math.random()-.5)*2.4,Math.random()>.45?12616956:3718648,.22+Math.random()*.1,.85,!1)}}const De=Ox(s.track,i,s.raceElapsedTime,t,u);return i.progressScore=Bx(s.track,i),De}function zx(i,e){for(let n=0;n<i.length;n++)for(let s=n+1;s<i.length;s++){const r=i[n],o=i[s],a=o.x-r.x,c=o.z-r.z,l=Math.hypot(a,c);if(l>.001&&l<3.7){const u=(3.7-l)*.45,d=a/l,h=c/l;r.type!=="remote"&&(r.x-=d*u,r.z-=h*u),o.type!=="remote"&&(o.x+=d*u,o.z+=h*u),(r.type==="local"||o.type==="local")&&3.7-l>.18&&(e==null||e())}}}function yd(i,e,t,n,s,r=[],o=null){const a=rl(i,e.x,e.z,e.lastTrackIdx);e.lastTrackIdx=a.idx;const c=Xs[n]??Xs.normal,l=ti[s]??ti.standard,u=la(e.mods),h=et.maxSpeed*l.speedMult*e.vehicleDef.speedMult*u.speedMult*e.aiSpeedScale,f=i.samples.length;let g=0,_=0,m=0;for(let oe=3;oe<=20;oe++){const F=i.samples[(a.idx+oe)%f],Y=i.samples[(a.idx+oe+2)%f];oe<=10&&F.turnAngle>g&&(g=F.turnAngle),oe>=6&&oe<=18&&F.turnAngle>_&&(_=F.turnAngle);const ce=F.tangent.z*Y.tangent.x-F.tangent.x*Y.tangent.z;oe<=14&&(m+=ce)}e.aiLaneTimer+=t;const p=ue(-m*34*c.driftSkill,-9.8,9.8);let T=ue(e.aiBaseLane*(1-.55*c.driftSkill)+p+Math.sin(e.aiLaneTimer*e.aiLaneFreq+e.hoverPhase)*1.4,-11.5,11.5);if(r.length>1){const oe=-Math.sin(e.yaw),F=-Math.cos(e.yaw),Y=Math.cos(e.yaw),ce=-Math.sin(e.yaw);let ie=0;for(const ve of r){if(ve.id===e.id)continue;const Ae=ve.x-e.x,Ue=ve.z-e.z,Je=Ae*oe+Ue*F;if(Je>2.5&&Je<24){const Xe=Ae*Y+Ue*ce;if(Math.abs(Xe)<4.6){const Ye=Xe<=0?1:-1;ie+=Ye*ue((24-Je)/14,.35,1)*5.2}}}Math.abs(ie)>.1&&(T=ue(T+ie,-12.2,12.2))}const x=6+ue(Math.abs(e.speed)/(h||1),0,1.3)*7.5-ue(g*14,0,3.5),R=Math.round(ue(x,5,14)),A=i.samples[(a.idx+R)%f],w=A.pos.x+A.right.x*T,P=A.pos.z+A.right.z*T,S=Math.atan2(-(w-e.x),-(P-e.z)),v=Math.abs(e.speed)>10?Fr(e.yaw,e.velYaw,.42):e.yaw,E=xi(S-v);let L=h;const I=Math.max(g,_*.85);I>.25?L=h*ue(.76*c.cornerFactor,.68,.94):I>.16?L=h*ue(.88*c.cornerFactor,.78,.98):I>.1&&(L=h*ue(.95*c.cornerFactor,.88,1)),Math.abs(E)>.62&&(L=Math.min(L,h*.72));const G=ue(E*2.85,-1,1),D=e.speed>L+16&&I>.22?.65:0,B=D>0?0:e.speed<=L+2.5?1:.45,W=!D&&Math.abs(e.speed)>h*.5&&(I>.13||Math.abs(E)>.22)&&Math.abs(G)>.25;let H=!1;if(e.isDrifting){const oe=c.driftSkill>=.85?qo:Ws;g<.095&&Math.abs(E)<.19&&e.driftCharge>=oe?H=!1:Math.abs(e.speed)>h*.36&&(I>.09||Math.abs(E)>.15)&&(H=!0)}else W&&c.driftSkill>=.35&&(H=!0);const ee=g<.115&&Math.abs(E)<.21,ne=c.nitroThreshold,q=!D&&!H&&ee&&e.speed>h*.45&&(e.isNitro?e.nitro>12:e.nitro>=ne);let j=e.aiSpeedScale;if(o&&!o.finished&&!e.finished){const oe=o.progressScore-e.progressScore;if(oe>1.2){const F=ue((oe-1.2)*.025,0,c.catchupBonus);j*=1+F}else if(oe<-2.2&&(n==="easy"||n==="normal")){const F=ue((-oe-2.2)*.015,0,n==="easy"?.07:.035);j*=1-F}}return{input:{throttle:B,brake:D,steer:G,drift:H,nitro:q},dynamicSpeedScale:j}}const Sd="aero-gt-audio-v7";class Hx{constructor(){me(this,"ctx",null);me(this,"masterGain",null);me(this,"compressor",null);me(this,"noiseBuffer",null);me(this,"engineOscMain",null);me(this,"engineOscSub",null);me(this,"engineOscHarm",null);me(this,"engineFilter",null);me(this,"engineGain",null);me(this,"tireFilterA",null);me(this,"tireFilterB",null);me(this,"tireGain",null);me(this,"nitroFilter",null);me(this,"nitroGain",null);me(this,"nitroHumOsc",null);me(this,"nitroHumGain",null);me(this,"volume");me(this,"muted");me(this,"initialized",!1);me(this,"lastGear",1);me(this,"lastWallHitAt",0);me(this,"lastBumpAt",0);me(this,"lastGearPopAt",0);me(this,"smoothRpm",0);this.volume=et.defaultMasterVolume,this.muted=!1,this.loadPrefs()}loadPrefs(){try{const e=window.localStorage.getItem(Sd);if(!e)return;const t=JSON.parse(e);typeof t.volume=="number"&&Number.isFinite(t.volume)&&(this.volume=ue(t.volume,0,1)),typeof t.muted=="boolean"&&(this.muted=t.muted)}catch{}}savePrefs(){try{window.localStorage.setItem(Sd,JSON.stringify({volume:this.volume,muted:this.muted}))}catch{}}getVolume(){return this.volume}isMuted(){return this.muted}setVolume(e){this.volume=ue(e,0,1),this.volume>.01&&this.muted&&(this.muted=!1),this.savePrefs(),this.applyMasterGain()}toggleMute(){return this.muted=!this.muted,this.savePrefs(),this.applyMasterGain(),this.muted}applyMasterGain(){if(!this.ctx||!this.masterGain)return;const e=this.muted?0:this.volume;this.masterGain.gain.setTargetAtTime(e,this.ctx.currentTime,.03)}unlock(){if(typeof window>"u")return;const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx||(this.ctx=new e),this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.initialized||(this.setupGraph(),this.initialized=!0))}setupGraph(){if(!this.ctx)return;const e=this.ctx;this.compressor=e.createDynamicsCompressor(),this.compressor.threshold.value=-14,this.compressor.knee.value=18,this.compressor.ratio.value=6,this.compressor.attack.value=.005,this.compressor.release.value=.12,this.masterGain=e.createGain(),this.masterGain.gain.value=this.muted?0:this.volume,this.compressor.connect(this.masterGain),this.masterGain.connect(e.destination);const t=e.sampleRate,n=t*2,s=e.createBuffer(1,n,t),r=s.getChannelData(0);let o=0;for(let d=0;d<n;d++){const h=Math.random()*2-1;o=(o+.08*h)/1.08,r[d]=ue(h*.55+o*2.2,-1,1)}this.noiseBuffer=s,this.engineFilter=e.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.frequency.value=340,this.engineFilter.Q.value=2.4,this.engineGain=e.createGain(),this.engineGain.gain.value=0,this.engineOscMain=e.createOscillator(),this.engineOscMain.type="sawtooth",this.engineOscMain.frequency.value=64,this.engineOscSub=e.createOscillator(),this.engineOscSub.type="triangle",this.engineOscSub.frequency.value=32,this.engineOscHarm=e.createOscillator(),this.engineOscHarm.type="sawtooth",this.engineOscHarm.frequency.value=128;const a=e.createGain();a.gain.value=.65;const c=e.createGain();c.gain.value=.28,this.engineOscMain.connect(this.engineFilter),this.engineOscSub.connect(a),a.connect(this.engineFilter),this.engineOscHarm.connect(c),c.connect(this.engineFilter),this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.compressor),this.engineOscMain.start(),this.engineOscSub.start(),this.engineOscHarm.start();const l=e.createBufferSource();l.buffer=this.noiseBuffer,l.loop=!0,this.tireFilterA=e.createBiquadFilter(),this.tireFilterA.type="bandpass",this.tireFilterA.frequency.value=960,this.tireFilterA.Q.value=5.5,this.tireFilterB=e.createBiquadFilter(),this.tireFilterB.type="bandpass",this.tireFilterB.frequency.value=1780,this.tireFilterB.Q.value=7,this.tireGain=e.createGain(),this.tireGain.gain.value=0,l.connect(this.tireFilterA),l.connect(this.tireFilterB),this.tireFilterA.connect(this.tireGain),this.tireFilterB.connect(this.tireGain),this.tireGain.connect(this.compressor),l.start();const u=e.createBufferSource();u.buffer=this.noiseBuffer,u.loop=!0,this.nitroFilter=e.createBiquadFilter(),this.nitroFilter.type="bandpass",this.nitroFilter.frequency.value=720,this.nitroFilter.Q.value=1.1,this.nitroGain=e.createGain(),this.nitroGain.gain.value=0,u.connect(this.nitroFilter),this.nitroFilter.connect(this.nitroGain),this.nitroGain.connect(this.compressor),u.start(),this.nitroHumOsc=e.createOscillator(),this.nitroHumOsc.type="sine",this.nitroHumOsc.frequency.value=180,this.nitroHumGain=e.createGain(),this.nitroHumGain.gain.value=0,this.nitroHumOsc.connect(this.nitroHumGain),this.nitroHumGain.connect(this.compressor),this.nitroHumOsc.start()}silenceContinuous(){var t,n,s,r;if(!this.ctx||!this.initialized)return;const e=this.ctx.currentTime;(t=this.engineGain)==null||t.gain.setTargetAtTime(0,e,.08),(n=this.tireGain)==null||n.gain.setTargetAtTime(0,e,.06),(s=this.nitroGain)==null||s.gain.setTargetAtTime(0,e,.06),(r=this.nitroHumGain)==null||r.gain.setTargetAtTime(0,e,.06),this.lastGear=1,this.smoothRpm=0}updateContinuous(e){var R,A,w,P,S,v,E,L,I,G,D,B,W,H,ee;if(!this.ctx||!this.initialized||this.ctx.state!=="running")return;const t=this.ctx.currentTime;if(!e.active){this.silenceContinuous();return}const n=ue(e.speedRatio,0,1.45),s=[0,.2,.4,.62,.84,1.08,1.6];let r=1;for(let ne=1;ne<=6;ne++)n>=s[ne-1]&&(r=ne);r>this.lastGear&&e.throttle&&t-this.lastGearPopAt>.25&&(this.lastGearPopAt=t,this.playShiftPop(e.engineLevel,e.tone)),this.lastGear=r;const o=s[r-1],a=s[r];let l=.16+ue((n-o)/Math.max(.15,a-o),0,1)*.72+(r-1)*.05;e.countdownRev?l=e.throttle?.78:.2:e.isNitro?l=Math.min(1.22,l+.24):e.isBoost?l=Math.min(1.14,l+.15):e.throttle&&(l+=.08),this.smoothRpm+=(l-this.smoothRpm)*.18;let u=62,d=165,h=2,f=290,g=1350;e.tone==="v8"?(u=44,d=122,h=1.5,f=240,g=980,this.engineOscMain&&this.engineOscMain.type!=="square"&&(this.engineOscMain.type="square")):e.tone==="f1"?(u=98,d=265,h=2.02,f=480,g=2100,this.engineOscMain&&this.engineOscMain.type!=="sawtooth"&&(this.engineOscMain.type="sawtooth")):this.engineOscMain&&this.engineOscMain.type!=="sawtooth"&&(this.engineOscMain.type="sawtooth");const _=1+e.engineLevel*.055,m=(u+this.smoothRpm*d)*_,p=f+this.smoothRpm*g+(e.throttle?260:0),T=ue(.065+this.smoothRpm*.09+(e.throttle?.04:0)+(e.isNitro?.025:0),.05,.22);(R=this.engineOscMain)==null||R.frequency.setTargetAtTime(m,t,.035),(A=this.engineOscSub)==null||A.frequency.setTargetAtTime(m*.5,t,.035),(w=this.engineOscHarm)==null||w.frequency.setTargetAtTime(m*h,t,.035),(P=this.engineFilter)==null||P.frequency.setTargetAtTime(p,t,.04),(S=this.engineGain)==null||S.gain.setTargetAtTime(T,t,.05);const b=Math.abs(e.slipRad);if((e.isDrifting||b>.14)&&n>.22){const ne=ue((b-.08)/.45,.15,1),q=ue(n,.25,1.15),j=ue(ne*q*.19,0,.21),oe=880+ne*360+q*140,F=1640+ne*520;(v=this.tireFilterA)==null||v.frequency.setTargetAtTime(oe,t,.04),(E=this.tireFilterB)==null||E.frequency.setTargetAtTime(F,t,.04),(L=this.tireGain)==null||L.gain.setTargetAtTime(j,t,.045)}else(I=this.tireGain)==null||I.gain.setTargetAtTime(0,t,.055);e.isNitro?((G=this.nitroFilter)==null||G.frequency.setTargetAtTime(980+n*520,t,.05),(D=this.nitroGain)==null||D.gain.setTargetAtTime(.24,t,.04),(B=this.nitroHumOsc)==null||B.frequency.setTargetAtTime(210+n*180,t,.05),(W=this.nitroHumGain)==null||W.gain.setTargetAtTime(.08,t,.04)):((H=this.nitroGain)==null||H.gain.setTargetAtTime(0,t,.07),(ee=this.nitroHumGain)==null||ee.gain.setTargetAtTime(0,t,.07))}playShiftPop(e,t){if(!this.ctx||!this.compressor||!this.noiseBuffer)return;const n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="triangle",s.frequency.setValueAtTime(t==="v8"?130:190,n),s.frequency.exponentialRampToValueAtTime(48,n+.085);const o=.08+e*.025;if(r.gain.setValueAtTime(o,n),r.gain.exponentialRampToValueAtTime(.001,n+.09),s.connect(r),r.connect(this.compressor),s.start(n),s.stop(n+.095),e>=1){const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.Q.value=4.5,c.frequency.setValueAtTime(2800+e*320,n),c.frequency.exponentialRampToValueAtTime(1100,n+.14);const l=this.ctx.createGain();l.gain.setValueAtTime(.045+e*.022,n),l.gain.exponentialRampToValueAtTime(.001,n+.15),a.connect(c),c.connect(l),l.connect(this.compressor),a.start(n),a.stop(n+.16)}}playUiClick(){if(this.unlock(),!this.ctx||!this.compressor)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(760,e),t.frequency.exponentialRampToValueAtTime(480,e+.045),n.gain.setValueAtTime(.09,e),n.gain.exponentialRampToValueAtTime(.001,e+.05),t.connect(n),n.connect(this.compressor),t.start(e),t.stop(e+.055)}playUpgradeWrench(){if(this.unlock(),!this.ctx||!this.compressor)return;const e=this.ctx.currentTime;[0,.065].forEach((t,n)=>{if(!this.ctx||!this.compressor)return;const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(n===0?520:880,e+t),s.frequency.exponentialRampToValueAtTime(n===0?780:1240,e+t+.05),r.gain.setValueAtTime(.085,e+t),r.gain.exponentialRampToValueAtTime(.001,e+t+.06),s.connect(r),r.connect(this.compressor),s.start(e+t),s.stop(e+t+.065)})}playGarageRev(e,t){if(this.unlock(),!this.ctx||!this.compressor)return;const n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),a=this.ctx.createGain();s.type=e==="v8"?"square":"sawtooth",r.type="triangle";const c=e==="v8"?55:e==="f1"?118:74,l=(e==="v8"?185:e==="f1"?410:255)*(1+t*.06);s.frequency.setValueAtTime(c,n),s.frequency.exponentialRampToValueAtTime(l,n+.28),s.frequency.exponentialRampToValueAtTime(c*1.15,n+.78),r.frequency.setValueAtTime(c*.5,n),r.frequency.exponentialRampToValueAtTime(l*.5,n+.28),r.frequency.exponentialRampToValueAtTime(c*.55,n+.78),o.type="lowpass",o.Q.value=2.6,o.frequency.setValueAtTime(360,n),o.frequency.exponentialRampToValueAtTime(e==="f1"?2600:1650,n+.26),o.frequency.exponentialRampToValueAtTime(420,n+.78),a.gain.setValueAtTime(.001,n),a.gain.linearRampToValueAtTime(.18,n+.06),a.gain.setValueAtTime(.16,n+.3),a.gain.exponentialRampToValueAtTime(.001,n+.82),s.connect(o),r.connect(o),o.connect(a),a.connect(this.compressor),s.start(n),r.start(n),s.stop(n+.85),r.stop(n+.85),window.setTimeout(()=>{this.ctx&&this.ctx.state==="running"&&this.playShiftPop(Math.max(1,t),e)},310)}playCountdownBeep(e){if(this.unlock(),!this.ctx||!this.compressor)return;const t=this.ctx.currentTime,n=e?[880,1318.5]:[440],s=e?.42:.18;for(const r of n){const o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type=e?"triangle":"sine",o.frequency.setValueAtTime(r,t),a.gain.setValueAtTime(e?.22:.18,t),a.gain.exponentialRampToValueAtTime(.001,t+s),o.connect(a),a.connect(this.compressor),o.start(t),o.stop(t+s+.02)}}playMiniTurbo(e){if(this.unlock(),!this.ctx||!this.compressor||!this.noiseBuffer)return;const t=this.ctx.currentTime,n=e>=2,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.Q.value=1.6,r.frequency.setValueAtTime(n?520:420,t),r.frequency.exponentialRampToValueAtTime(n?2400:1650,t+.24);const o=this.ctx.createGain();o.gain.setValueAtTime(n?.24:.18,t),o.gain.exponentialRampToValueAtTime(.001,t+.34),s.connect(r),r.connect(o),o.connect(this.compressor),s.start(t),s.stop(t+.36),(n?[523.25,783.99,1046.5]:[440,659.25]).forEach(c=>{if(!this.ctx||!this.compressor)return;const l=this.ctx.createOscillator(),u=this.ctx.createGain();l.type="sawtooth",l.frequency.setValueAtTime(c*.85,t),l.frequency.exponentialRampToValueAtTime(c*1.12,t+.25);const d=this.ctx.createBiquadFilter();d.type="lowpass",d.frequency.value=2200,u.gain.setValueAtTime(.065,t),u.gain.exponentialRampToValueAtTime(.001,t+.32),l.connect(d),d.connect(u),u.connect(this.compressor),l.start(t),l.stop(t+.34)})}playNitroIgnite(){if(this.unlock(),!this.ctx||!this.compressor)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(160,e),t.frequency.exponentialRampToValueAtTime(56,e+.22),n.gain.setValueAtTime(.26,e),n.gain.exponentialRampToValueAtTime(.001,e+.24),t.connect(n),n.connect(this.compressor),t.start(e),t.stop(e+.25)}playWallHit(e=.7){if(this.unlock(),!this.ctx||!this.compressor||!this.noiseBuffer)return;const t=this.ctx.currentTime;if(t-this.lastWallHitAt<.16)return;this.lastWallHitAt=t;const n=ue(e,.25,1),s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="triangle",s.frequency.setValueAtTime(125,t),s.frequency.exponentialRampToValueAtTime(38,t+.12),r.gain.setValueAtTime(.22*n,t),r.gain.exponentialRampToValueAtTime(.001,t+.14),s.connect(r),r.connect(this.compressor),s.start(t),s.stop(t+.15);const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=1850,a.Q.value=2;const c=this.ctx.createGain();c.gain.setValueAtTime(.18*n,t),c.gain.exponentialRampToValueAtTime(.001,t+.14),o.connect(a),a.connect(c),c.connect(this.compressor),o.start(t),o.stop(t+.16)}playCarBump(){if(this.unlock(),!this.ctx||!this.compressor)return;const e=this.ctx.currentTime;if(e-this.lastBumpAt<.22)return;this.lastBumpAt=e;const t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(140,e),t.frequency.exponentialRampToValueAtTime(52,e+.09),n.gain.setValueAtTime(.16,e),n.gain.exponentialRampToValueAtTime(.001,e+.1),t.connect(n),n.connect(this.compressor),t.start(e),t.stop(e+.11)}playCheckpoint(){if(!this.ctx||!this.compressor||this.ctx.state!=="running")return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(987.77,e),t.frequency.exponentialRampToValueAtTime(1318.5,e+.07),n.gain.setValueAtTime(.055,e),n.gain.exponentialRampToValueAtTime(.001,e+.09),t.connect(n),n.connect(this.compressor),t.start(e),t.stop(e+.1)}playLapComplete(e){if(this.unlock(),!this.ctx||!this.compressor)return;const t=this.ctx.currentTime;(e?[659.25,880,1174.66]:[587.33,880]).forEach((s,r)=>{if(!this.ctx||!this.compressor)return;const o=t+r*.09,a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(s,o),c.gain.setValueAtTime(.16,o),c.gain.exponentialRampToValueAtTime(.001,o+.24),a.connect(c),c.connect(this.compressor),a.start(o),a.stop(o+.26)})}playFinish(e){if(this.unlock(),!this.ctx||!this.compressor)return;const t=this.ctx.currentTime;(e?[523.25,659.25,783.99,1046.5]:[440,554.37,659.25]).forEach((s,r)=>{if(!this.ctx||!this.compressor)return;const o=t+r*.105,a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(s,o),c.gain.setValueAtTime(.18,o),c.gain.exponentialRampToValueAtTime(.001,o+.48),a.connect(c),c.connect(this.compressor),a.start(o),a.stop(o+.5)})}}class Gx{constructor(e){me(this,"skidPool",[]);me(this,"skidCursor",0);me(this,"particlePool",[]);me(this,"particleCursor",0);const t=new hn(.6,2.4),n=new Rt({color:725280,transparent:!0,opacity:.52,depthWrite:!1});for(let r=0;r<280;r++){const o=new re(t,n);o.rotation.order="YXZ",o.rotation.x=-Math.PI/2,o.visible=!1,e.add(o),this.skidPool.push(o)}const s=new Gl(.36,0);for(let r=0;r<160;r++){const o=new Rt({color:15857145,transparent:!0,opacity:.78}),a=new re(s,o);a.visible=!1,e.add(a),this.particlePool.push({mesh:a,mat:o,life:0,maxLife:.4,vx:0,vy:0,vz:0,scaleStart:1,isSmoke:!0})}}spawnSkidMark(e,t,n){const s=this.skidPool[this.skidCursor];this.skidCursor=(this.skidCursor+1)%this.skidPool.length,s.position.set(e,.055,t),s.rotation.y=n,s.visible=!0}spawnParticle(e,t,n,s,r,o,a,c,l,u=!1){const d=this.particlePool[this.particleCursor];this.particleCursor=(this.particleCursor+1)%this.particlePool.length,d.mesh.position.set(e,t,n),d.mesh.rotation.set(Math.random()*3,Math.random()*3,0),d.mat.color.setHex(a),d.mat.opacity=u?.62:.92,d.vx=s,d.vy=r,d.vz=o,d.life=c,d.maxLife=c,d.scaleStart=l,d.isSmoke=u,d.mesh.scale.setScalar(l),d.mesh.visible=!0}spawnWallSparks(e,t){for(let n=0;n<6;n++)this.spawnParticle(e+(Math.random()-.5)*.8,.75+Math.random()*.4,t+(Math.random()-.5)*.8,(Math.random()-.5)*14,3.5+Math.random()*4.5,(Math.random()-.5)*14,Math.random()>.4?16638023:16347926,.22+Math.random()*.14,.65,!1)}update(e){for(const t of this.particlePool){if(t.life<=0)continue;if(t.life-=e,t.life<=0){t.mesh.visible=!1;continue}const n=t.life/t.maxLife;t.mesh.position.x+=t.vx*e,t.mesh.position.y+=t.vy*e,t.mesh.position.z+=t.vz*e,t.isSmoke?(t.vx*=Math.exp(-2.8*e),t.vz*=Math.exp(-2.8*e),t.vy*=Math.exp(-1.5*e),t.mesh.scale.setScalar(t.scaleStart*(.9+(1-n)*2.1)),t.mat.opacity=n*.58):(t.vy-=5.8*e,t.mesh.position.y<.14&&(t.mesh.position.y=.14),t.mesh.scale.setScalar(t.scaleStart*(.35+n*.85)),t.mat.opacity=n*.9)}}clear(){for(const e of this.skidPool)e.visible=!1;this.skidCursor=0;for(const e of this.particlePool)e.life=0,e.mesh.visible=!1;this.particleCursor=0}}const Md=10462;function ec(){return typeof navigator>"u"?null:navigator.hid??null}function Vx(i,e){return i===4354?"Steam 手把 (USB 有線)":i===4418?"Steam 手把 (無線接收器)":i===4358?"Steam 手把 (藍牙)":i===4613?"Steam Deck 控制器":e?`Steam (${e.slice(0,14)})`:"Steam 手把 (WebHID)"}class Wx{constructor(e){me(this,"connected",!1);me(this,"label","");me(this,"device",null);me(this,"state",this.createEmptyState());me(this,"lastHapticAt",0);me(this,"onChange");me(this,"boundInputHandler");this.onChange=e,this.boundInputHandler=n=>this.handleInputReport(n);const t=ec();t&&t.addEventListener("disconnect",n=>{this.device&&n.device===this.device&&this.detachDevice()})}createEmptyState(){return{connected:!1,label:"",lx:0,ly:0,rx:0,rt:0,lt:0,a:!1,b:!1,x:!1,y:!1,lb:!1,rb:!1,lg:!1,rg:!1,start:!1,back:!1,steam:!1,up:!1,down:!1,left:!1,right:!1,pressedIndices:[]}}getSnapshot(){return this.state}async tryReconnectPaired(){const e=ec();if(!e)return!1;try{const t=await e.getDevices(),n=this.pickBestDevice(t);return n?await this.attachDevice(n):!1}catch{return!1}}async connectInteractive(){const e=ec();if(!e)return{ok:!1,message:"目前瀏覽器不支援 WebHID 直連；請改用 Chrome / Edge，或直接開啟 Steam 後按手把任意鍵自動連線。"};try{const t=await e.requestDevice({filters:[{vendorId:Md}]});if(!t||t.length===0)return{ok:!1,message:"未選擇 Steam 手把裝置。"};const n=this.pickBestDevice(t)??t[0];return await this.attachDevice(n)?{ok:!0,message:`已透過 WebHID 直連 ${this.label}！`}:{ok:!1,message:"無法開啟 Steam 手把介面，請確認裝置未被其他程式獨佔後重試。"}}catch(t){return{ok:!1,message:`直連取消或失敗（${t instanceof Error?t.message:String(t)}）`}}}pickBestDevice(e){const t=e.filter(s=>s.vendorId===Md);return t.length===0?null:t.find(s=>{var r;return(r=s.collections)==null?void 0:r.some(o=>o.usagePage===65280)})??t[0]}async attachDevice(e){var t;try{return this.device&&this.device!==e&&this.detachDevice(),e.opened||await e.open(),this.device=e,this.connected=!0,this.label=Vx(e.productId,e.productName),this.state={...this.createEmptyState(),connected:!0,label:this.label},e.addEventListener("inputreport",this.boundInputHandler),(t=this.onChange)==null||t.call(this,!0,this.label),!0}catch{return!1}}detachDevice(){var e;if(this.device){try{this.device.removeEventListener("inputreport",this.boundInputHandler)}catch{}this.device=null}this.connected=!1,this.label="",this.state=this.createEmptyState(),(e=this.onChange)==null||e.call(this,!1,"")}handleInputReport(e){const t=e.data;if(!t||t.byteLength<24)return;const n=t.getUint8(2);if(n===3&&t.byteLength>=5){const j=t.getUint8(4);j===1?this.state={...this.createEmptyState(),connected:!1,label:this.label}:j===2&&(this.state.connected=!0);return}if(n!==1)return;const s=t.getUint8(8),r=t.getUint8(9),o=t.getUint8(10),a=t.getUint8(11),c=t.getUint8(12),l=t.getInt16(16,!0),u=t.getInt16(18,!0),d=t.getInt16(20,!0),h=(o&8)!==0,f=(o&16)!==0,g=(o&128)!==0;let _=0,m=0;(!h||g)&&(_=ue(l/32767,-1,1),m=ue(-u/32767,-1,1));const p=f?ue(d/32767,-1,1):0,T=(s&1)!==0,b=(s&2)!==0,x=(s&4)!==0,R=(s&8)!==0,A=(s&16)!==0,w=(s&32)!==0,P=(s&64)!==0,S=(s&128)!==0,v=(r&1)!==0,E=(r&2)!==0,L=(r&4)!==0,I=(r&8)!==0,G=(r&16)!==0,D=(r&32)!==0,B=(r&64)!==0,W=(r&128)!==0,H=(o&1)!==0,ee=T?1:ue(c/255,0,1),ne=b?1:ue(a/255,0,1),q=[];S&&q.push(0),w&&q.push(1),P&&q.push(2),A&&q.push(3),R&&q.push(4),x&&q.push(5),ne>.25&&q.push(6),ee>.25&&q.push(7),G&&q.push(8),B&&q.push(9),W&&q.push(16),H&&q.push(17),this.state={connected:!0,label:this.label,lx:_,ly:m,rx:p,rt:ee,lt:ne,a:S,b:w,x:P,y:A,lb:R,rb:x,lg:W,rg:H,start:B,back:G,steam:D,up:v,down:I,left:L,right:E,pressedIndices:q}}pulseHaptic(e,t){if(!this.device||!this.device.opened||!this.connected)return;const n=performance.now();if(n-this.lastHapticAt<90)return;this.lastHapticAt=n;const s=Math.round(ue(e,.1,1)*900),r=1800,o=Math.round(ue(t/18,2,18));for(const a of[0,1]){const c=new Uint8Array(64);c[0]=143,c[1]=7,c[2]=a,c[3]=s&255,c[4]=s>>8&255,c[5]=r&255,c[6]=r>>8&255,c[7]=o&255,c[8]=o>>8&255,this.device.sendFeatureReport(0,c).catch(()=>{})}}}const bd="aero-gt-gamepad-v8",wt=-100,pi=.55,Xx=.34,$x=.15;function Td(i="standard"){return i==="nintendo"?{preset:"nintendo",deadzone:.13,sensitivity:1,rumbleEnabled:!0,steerAxis:0,rightStickAxis:2,invertSteer:!1,bindings:{throttle:{type:"button",index:7},brake:{type:"button",index:6},drift:{type:"button",index:0},nitro:{type:"button",index:2}}}:i==="steam"?{preset:"steam",deadzone:.12,sensitivity:1.05,rumbleEnabled:!0,steerAxis:0,rightStickAxis:2,invertSteer:!1,bindings:{throttle:{type:"button",index:7},brake:{type:"button",index:6},drift:{type:"button",index:1},nitro:{type:"button",index:3}}}:{preset:"standard",deadzone:.13,sensitivity:1,rumbleEnabled:!0,steerAxis:0,rightStickAxis:2,invertSteer:!1,bindings:{throttle:{type:"button",index:7},brake:{type:"button",index:6},drift:{type:"button",index:1},nitro:{type:"button",index:3}}}}function qx(i,e){if(i.type==="axis"){const s=i.dir>0?"+":"-";return`類比軸 ${i.index} (${s})`}const t=i.index;return e==="steam"?{0:"A (Btn 0)",1:"B / 左背鍵 LG",2:"X (Btn 2)",3:"Y / 右背鍵 RG",4:"LB (Btn 4)",5:"RB (Btn 5)",6:"LT 雙段板機",7:"RT 雙段板機",16:"左背鍵 LG (Btn 16)",17:"右背鍵 RG (Btn 17)"}[t]??`按鍵 ${t}`:e==="nintendo"?{0:"B (Btn 0)",1:"A (Btn 1)",2:"X (Btn 2)",3:"Y (Btn 3)",4:"L (Btn 4)",5:"R (Btn 5)",6:"ZL (Btn 6)",7:"ZR (Btn 7)"}[t]??`按鍵 ${t}`:{0:"A / ✕ (Btn 0)",1:"B / ○ (Btn 1)",2:"X / □ (Btn 2)",3:"Y / △ (Btn 3)",4:"LB / L1 (Btn 4)",5:"RB / R1 (Btn 5)",6:"LT / L2 (Btn 6)",7:"RT / R2 (Btn 7)",16:"左背鍵 LG (Btn 16)",17:"右背鍵 RG (Btn 17)"}[t]??`按鍵 ${t}`}function Hn(i){const e=(i||"").toLowerCase();if(e.includes("steam deck")||e.includes("1205"))return"Steam Deck 控制器";if(e.includes("steam controller")||e.includes("28de")||e.includes("valve"))return"Steam 手把";if(e.includes("steam virtual"))return"Steam 虛擬手把";if(e.includes("dualsense")||e.includes("054c-0ce6"))return"PS5 DualSense 手把";if(e.includes("dualshock")||e.includes("054c")||e.includes("playstation"))return"PlayStation 手把";if(e.includes("xbox")||e.includes("xinput")||e.includes("045e"))return"Xbox 控制器";if(e.includes("pro controller")||e.includes("057e")||e.includes("nintendo")||e.includes("joy-con"))return"Nintendo Switch 手把";const t=i.replace(/\s*\(.*?\)\s*/g," ").trim();return t.length>0?t.slice(0,20):"遊戲手把"}function jt(i,e){const t=i.buttons[e];return!!(t&&(t.pressed||t.value>.5))}function Yx(i,e){const t=i.buttons[e];return t?typeof t.value=="number"&&Number.isFinite(t.value)?ue(t.value,0,1):t.pressed?1:0:0}function Ed(i){const e=i.vibrationActuator;return!!(e&&typeof e.playEffect=="function")}function Eo(i,e,t=1){const n=Math.abs(i);if(n<=e)return 0;const s=ue((n-e)/Math.max(.1,1-e),0,1);return ue(Math.sign(i)*Math.pow(s,1.28)*t,-1,1)}function fr(i,e){if(e.type==="button"){const r=Yx(i,e.index);return r>.06?ue((r-.06)/.94,0,1):0}const n=((i.axes[e.index]??e.baseline)-e.baseline)*e.dir;if(n<=.08)return 0;const s=Math.abs(e.baseline)>.6?1.9:.92;return ue((n-.08)/s,0,1)}function pr(i,e,t){if(t.type==="button"){const o=i[t.index]??0;return o>.06?ue((o-.06)/.94,0,1):0}const s=((e[t.index]??t.baseline)-t.baseline)*t.dir;if(s<=.08)return 0;const r=Math.abs(t.baseline)>.6?1.9:.92;return ue((s-.08)/r,0,1)}class jx{constructor(e={}){me(this,"connected",!1);me(this,"label","");me(this,"settings");me(this,"steamHid");me(this,"activeIndex",null);me(this,"pinnedIndex",null);me(this,"prevButtons",[]);me(this,"prevRevHeld",!1);me(this,"navTimers",{up:0,down:0,left:0,right:0});me(this,"lastRumbleAt",0);me(this,"lastFrameState");me(this,"cb");me(this,"capturingAction",null);me(this,"captureAxisBaselines",[]);me(this,"capturePrevButtons",[]);me(this,"captureResolve",null);this.cb=e,this.settings=this.loadSettings(),this.lastFrameState=this.emptyFrame(),this.steamHid=new Wx((t,n)=>{var s,r,o,a,c,l;if(t)this.settings.preset==="standard"&&this.applyPreset("steam"),this.activeIndex=wt,this.connected=!0,this.label=n,this.prevButtons=[],(r=(s=this.cb).onConnectionChange)==null||r.call(s,!0,n);else{this.activeIndex===wt&&(this.activeIndex=null),this.pinnedIndex===wt&&(this.pinnedIndex=null);const u=this.findActiveBrowserGamepad();u?(this.activeIndex=u.index,this.connected=!0,this.label=Hn(u.id),(a=(o=this.cb).onConnectionChange)==null||a.call(o,!0,this.label)):(this.connected=!1,this.label="",this.prevButtons=[],(l=(c=this.cb).onConnectionChange)==null||l.call(c,!1,""))}}),this.steamHid.tryReconnectPaired().catch(()=>{}),typeof window<"u"&&(window.addEventListener("gamepadconnected",t=>{var r,o;const n=t.gamepad;if(!n)return;this.activeIndex=n.index,this.connected=!0,this.label=Hn(n.id),this.prevButtons=[];const s=n.id.toLowerCase();this.settings.preset==="standard"&&(s.includes("steam")||s.includes("valve")||s.includes("28de"))&&this.applyPreset("steam"),(o=(r=this.cb).onConnectionChange)==null||o.call(r,!0,this.label)}),window.addEventListener("gamepaddisconnected",t=>{var r,o,a,c,l,u;const n=t.gamepad;n&&this.activeIndex===n.index&&(this.activeIndex=null),n&&this.pinnedIndex===n.index&&(this.pinnedIndex=null);const s=this.findActiveBrowserGamepad();s?(this.activeIndex=s.index,this.connected=!0,this.label=Hn(s.id),(o=(r=this.cb).onConnectionChange)==null||o.call(r,!0,this.label)):this.steamHid.connected?(this.activeIndex=wt,this.connected=!0,this.label=this.steamHid.label,(c=(a=this.cb).onConnectionChange)==null||c.call(a,!0,this.label)):(this.connected=!1,this.label="",this.prevButtons=[],(u=(l=this.cb).onConnectionChange)==null||u.call(l,!1,""))}))}emptyFrame(){return{connected:!1,label:"",steer:0,throttle:0,brake:0,drift:!1,nitro:!1,rightStickX:0,navUp:!1,navDown:!1,navLeft:!1,navRight:!1,confirm:!1,cancel:!1,tabPrev:!1,tabNext:!1,startPressed:!1,mutePressed:!1,revPressed:!1}}loadSettings(){var t,n,s,r;const e=Td("standard");try{const o=window.localStorage.getItem(bd);if(!o)return e;const a=JSON.parse(o);return{preset:a.preset==="nintendo"||a.preset==="steam"||a.preset==="custom"?a.preset:"standard",deadzone:ue(Number(a.deadzone??e.deadzone),.04,.35),sensitivity:ue(Number(a.sensitivity??e.sensitivity),.6,1.6),rumbleEnabled:typeof a.rumbleEnabled=="boolean"?a.rumbleEnabled:!0,steerAxis:Number.isInteger(a.steerAxis)?Number(a.steerAxis):0,rightStickAxis:Number.isInteger(a.rightStickAxis)?Number(a.rightStickAxis):2,invertSteer:!!a.invertSteer,bindings:{throttle:((t=a.bindings)==null?void 0:t.throttle)??e.bindings.throttle,brake:((n=a.bindings)==null?void 0:n.brake)??e.bindings.brake,drift:((s=a.bindings)==null?void 0:s.drift)??e.bindings.drift,nitro:((r=a.bindings)==null?void 0:r.nitro)??e.bindings.nitro}}}catch{return e}}saveSettings(){try{window.localStorage.setItem(bd,JSON.stringify(this.settings))}catch{}}applyPreset(e){const t=Td(e);t.deadzone=this.settings.deadzone,t.sensitivity=this.settings.sensitivity,t.rumbleEnabled=this.settings.rumbleEnabled,this.settings=t,this.saveSettings()}async connectSteamHid(){const e=await this.steamHid.connectInteractive();return e.ok&&(this.pinnedIndex=wt,this.activeIndex=wt),e}getAllBrowserGamepads(){if(typeof navigator>"u"||typeof navigator.getGamepads!="function")return[];try{return Array.from(navigator.getGamepads()||[]).filter(e=>!!(e&&e.connected))}catch{return[]}}selectGamepad(e){var s,r,o,a;if(e===wt&&this.steamHid.connected){this.pinnedIndex=wt,this.activeIndex=wt,this.connected=!0,this.label=this.steamHid.label,this.prevButtons=[],(r=(s=this.cb).onConnectionChange)==null||r.call(s,!0,this.label);return}const n=this.getAllBrowserGamepads().find(c=>c.index===e);n&&(this.pinnedIndex=n.index,this.activeIndex=n.index,this.connected=!0,this.label=Hn(n.id),this.prevButtons=[],(a=(o=this.cb).onConnectionChange)==null||a.call(o,!0,this.label))}rescan(){var t,n,s,r;const e=this.getAllBrowserGamepads();return e.length>0&&this.activeIndex==null?(this.activeIndex=e[0].index,this.connected=!0,this.label=Hn(e[0].id),(n=(t=this.cb).onConnectionChange)==null||n.call(t,!0,this.label)):this.steamHid.connected&&this.activeIndex==null&&(this.activeIndex=wt,this.connected=!0,this.label=this.steamHid.label,(r=(s=this.cb).onConnectionChange)==null||r.call(s,!0,this.label)),this.getDeviceSummaries()}getDeviceSummaries(){const e=this.getAllBrowserGamepads().map(t=>({index:t.index,id:t.id,label:Hn(t.id),mapping:t.mapping||"raw",buttonsCount:t.buttons.length,axesCount:t.axes.length,hasRumble:Ed(t),active:t.index===this.activeIndex}));return this.steamHid.connected&&e.unshift({index:wt,id:"Valve Steam Controller (WebHID)",label:this.steamHid.label,mapping:"steam-hid",buttonsCount:18,axesCount:4,hasRumble:!0,active:this.activeIndex===wt}),e}findActiveBrowserGamepad(){var s,r;const e=this.getAllBrowserGamepads();if(e.length===0)return null;if(this.pinnedIndex==null&&e.length>1)for(const o of e){const a=o.buttons.some(l=>l&&(l.pressed||l.value>.5)),c=o.axes.some(l=>Math.abs(l)>.45&&Math.abs(l)<.995);if(a||c)return this.activeIndex!==o.index&&(this.activeIndex=o.index,this.label=Hn(o.id),this.prevButtons=[],(r=(s=this.cb).onConnectionChange)==null||r.call(s,!0,this.label)),o}if(this.pinnedIndex!=null&&this.pinnedIndex!==wt){const o=e.find(a=>a.index===this.pinnedIndex);if(o)return this.activeIndex=o.index,o;this.pinnedIndex=null}if(this.activeIndex!=null&&this.activeIndex!==wt){const o=e.find(a=>a.index===this.activeIndex);if(o)return o}const n=e.find(o=>o.mapping==="standard")??e[0];return this.activeIndex=n.index,n}getSteamHidVirtualArrays(){const e=this.steamHid.getSnapshot(),t=new Array(18).fill(0);t[0]=e.a?1:0,t[1]=e.b?1:0,t[2]=e.x?1:0,t[3]=e.y?1:0,t[4]=e.lb?1:0,t[5]=e.rb?1:0,t[6]=e.lt,t[7]=e.rt,t[8]=e.back?1:0,t[9]=e.start?1:0,t[12]=e.up?1:0,t[13]=e.down?1:0,t[14]=e.left?1:0,t[15]=e.right?1:0,t[16]=e.lg?1:0,t[17]=e.rg?1:0;const n=[e.lx,e.ly,e.rx,0];return{buttons:t,axes:n}}isUsingSteamHid(){return this.steamHid.connected?this.pinnedIndex===wt||this.activeIndex===wt?!0:this.getAllBrowserGamepads().length===0:!1}startCaptureBinding(e){if(this.cancelCaptureBinding(),this.isUsingSteamHid()){const{buttons:n,axes:s}=this.getSteamHidVirtualArrays();return this.capturingAction=e,this.captureAxisBaselines=[...s],this.capturePrevButtons=n.map(r=>r>.5),new Promise(r=>{this.captureResolve=r})}const t=this.findActiveBrowserGamepad();return t?(this.capturingAction=e,this.captureAxisBaselines=Array.from(t.axes),this.capturePrevButtons=t.buttons.map(n=>!!(n&&(n.pressed||n.value>.5))),new Promise(n=>{this.captureResolve=n})):Promise.resolve(null)}cancelCaptureBinding(){if(this.captureResolve){const e=this.captureResolve;this.captureResolve=null,this.capturingAction=null,e(null)}}pollCaptureArrays(e,t){if(!(!this.capturingAction||!this.captureResolve)){for(let n=0;n<e.length;n++){const s=e[n]>.55;if(s&&!this.capturePrevButtons[n]){const r={type:"button",index:n};this.settings.bindings[this.capturingAction]=r,this.settings.preset="custom",this.saveSettings();const o=this.captureResolve;this.captureResolve=null,this.capturingAction=null,this.prevButtons=e.map(a=>a>.5),o(r);return}this.capturePrevButtons[n]=s}for(let n=0;n<t.length;n++){const s=this.captureAxisBaselines[n]??0,o=(t[n]??0)-s;if(Math.abs(o)>.65){const a={type:"axis",index:n,dir:o>0?1:-1,baseline:Math.round(s*100)/100};this.settings.bindings[this.capturingAction]=a,this.settings.preset="custom",this.saveSettings();const c=this.captureResolve;this.captureResolve=null,this.capturingAction=null,c(a);return}}}}tickNavRepeat(e,t,n){return t?this.navTimers[e]<=0?(this.navTimers[e]=Xx,!0):(this.navTimers[e]-=n,this.navTimers[e]<=0?(this.navTimers[e]=$x,!0):!1):(this.navTimers[e]=0,!1)}poll(e){var q,j,oe,F;if(this.isUsingSteamHid()){const{buttons:Y,axes:ce}=this.getSteamHidVirtualArrays();if((!this.connected||this.activeIndex!==wt)&&(this.activeIndex=wt,this.connected=!0,this.label=this.steamHid.label),this.capturingAction)return this.pollCaptureArrays(Y,ce),this.lastFrameState={...this.emptyFrame(),connected:!0,label:this.label},this.lastFrameState;const ie=Y.map(Te=>Te>.5),ve=Te=>!!ie[Te]&&!this.prevButtons[Te],Ae=ce[0]??0,Ue=ce[1]??0,Je=ce[2]??0,Ye=(this.settings.invertSteer?1:-1)*Eo(Ae,this.settings.deadzone,this.settings.sensitivity),k=(ie[14]?1:0)-(ie[15]?1:0),Mt=Math.abs(Ye)>.01?Ye:k,Be=this.settings.bindings,je=this.settings.preset==="custom";let Le=pr(Y,ce,Be.throttle),st=pr(Y,ce,Be.brake),De=pr(Y,ce,Be.drift)>.35,C=pr(Y,ce,Be.nitro)>.35;je||(Le=Math.max(Le,ie[0]?1:0),st=Math.max(st,ie[2]?1:0),De=De||ie[4]||ie[16],C=C||ie[5]||ie[17]);const y=Eo(Je,.1,1),V=this.tickNavRepeat("up",ie[12]||Ue<-pi,e),se=this.tickNavRepeat("down",ie[13]||Ue>pi,e),J=this.tickNavRepeat("left",ie[14]||Ae<-pi,e),Z=this.tickNavRepeat("right",ie[15]||Ae>pi,e),pe=ve(0),he=ve(1),_e=ve(4)||ve(16),$e=ve(5)||ve(17),le=ve(9),be=ve(8),Ne=pr(Y,ce,Be.throttle)>.35,ke=Ne&&!this.prevRevHeld;return this.prevRevHeld=Ne,this.prevButtons=ie,this.lastFrameState={connected:!0,label:this.label,steer:Mt,throttle:Le,brake:st,drift:De,nitro:C,rightStickX:y,navUp:V,navDown:se,navLeft:J,navRight:Z,confirm:pe,cancel:he,tabPrev:_e,tabNext:$e,startPressed:le,mutePressed:be,revPressed:ke},this.lastFrameState}const t=this.findActiveBrowserGamepad();if(!t)return this.connected&&(this.connected=!1,this.label="",this.prevButtons=[],(j=(q=this.cb).onConnectionChange)==null||j.call(q,!1,"")),this.navTimers.up=0,this.navTimers.down=0,this.navTimers.left=0,this.navTimers.right=0,this.prevRevHeld=!1,this.lastFrameState=this.emptyFrame(),this.lastFrameState;if(this.connected||(this.connected=!0,this.label=Hn(t.id),(F=(oe=this.cb).onConnectionChange)==null||F.call(oe,!0,this.label)),this.capturingAction){const Y=t.buttons.map(ce=>ce?typeof ce.value=="number"?ce.value:ce.pressed?1:0:0);return this.pollCaptureArrays(Y,Array.from(t.axes)),this.lastFrameState={...this.emptyFrame(),connected:!0,label:this.label},this.lastFrameState}const n=t.buttons.map(Y=>!!(Y&&(Y.pressed||Y.value>.5))),s=Y=>!!n[Y]&&!this.prevButtons[Y],r=t.axes[this.settings.steerAxis]??t.axes[0]??0,o=t.axes[1]??0,a=t.axes[this.settings.rightStickAxis]??t.axes[2]??0,l=(this.settings.invertSteer?1:-1)*Eo(r,this.settings.deadzone,this.settings.sensitivity),u=jt(t,14),d=jt(t,15),h=jt(t,12),f=jt(t,13),g=(u?1:0)-(d?1:0),_=Math.abs(l)>.01?l:g,m=this.settings.bindings,p=this.settings.preset==="nintendo",T=this.settings.preset==="steam",b=this.settings.preset==="custom";let x=fr(t,m.throttle),R=fr(t,m.brake),A=fr(t,m.drift)>.35,w=fr(t,m.nitro)>.35;b||(p?(x=Math.max(x,jt(t,1)?1:0),R=Math.max(R,jt(t,3)?1:0),A=A||jt(t,4),w=w||jt(t,5)):(x=Math.max(x,jt(t,0)?1:0),R=Math.max(R,jt(t,2)?1:0),A=A||jt(t,4)||T&&jt(t,16),w=w||jt(t,5)||T&&jt(t,17)));const P=Eo(a,Math.max(.14,this.settings.deadzone),1),S=this.tickNavRepeat("up",h||o<-pi,e),v=this.tickNavRepeat("down",f||o>pi,e),E=this.tickNavRepeat("left",u||r<-pi,e),L=this.tickNavRepeat("right",d||r>pi,e),I=s(p?1:0),G=s(p?0:1),D=s(4),B=s(5),W=s(9),H=s(8),ee=fr(t,m.throttle)>.35,ne=ee&&!this.prevRevHeld;return this.prevRevHeld=ee,this.prevButtons=n,this.lastFrameState={connected:!0,label:this.label,steer:_,throttle:x,brake:R,drift:A,nitro:w,rightStickX:P,navUp:S,navDown:v,navLeft:E,navRight:L,confirm:I,cancel:G,tabPrev:D,tabNext:B,startPressed:W,mutePressed:H,revPressed:ne},this.lastFrameState}getDiagnostics(){const e=this.getDeviceSummaries();if(this.isUsingSteamHid()){const s=this.steamHid.getSnapshot();return{connected:!0,devices:e,activeIndex:wt,activeLabel:this.steamHid.label,mapping:"steam-hid",hasRumble:!0,axes:[Math.round(s.lx*100)/100,Math.round(s.ly*100)/100,Math.round(s.rx*100)/100,0],pressedButtons:s.pressedIndices,steer:this.lastFrameState.steer,throttle:this.lastFrameState.throttle,brake:this.lastFrameState.brake,drift:this.lastFrameState.drift,nitro:this.lastFrameState.nitro}}const t=this.findActiveBrowserGamepad();if(!t)return{connected:!1,devices:e,activeIndex:null,activeLabel:"",mapping:"",hasRumble:!1,axes:[],pressedButtons:[],steer:0,throttle:0,brake:0,drift:!1,nitro:!1};const n=[];return t.buttons.forEach((s,r)=>{s&&(s.pressed||s.value>.2)&&n.push(r)}),{connected:!0,devices:e,activeIndex:t.index,activeLabel:Hn(t.id),mapping:t.mapping||"raw",hasRumble:Ed(t),axes:Array.from(t.axes).map(s=>Math.round(s*100)/100),pressedButtons:n,steer:this.lastFrameState.steer,throttle:this.lastFrameState.throttle,brake:this.lastFrameState.brake,drift:this.lastFrameState.drift,nitro:this.lastFrameState.nitro}}rumble(e,t,n,s=60,r=!1){if(!this.settings.rumbleEnabled&&!r)return;if(this.isUsingSteamHid()){this.steamHid.pulseHaptic(Math.max(e,t),n);return}const o=this.findActiveBrowserGamepad();if(!o)return;const a=performance.now();if(!r&&a-this.lastRumbleAt<s)return;this.lastRumbleAt=a;const c=o.vibrationActuator;if(!(!c||typeof c.playEffect!="function"))try{c.playEffect("dual-rumble",{startDelay:0,duration:Math.round(ue(n,30,600)),strongMagnitude:ue(e,0,1),weakMagnitude:ue(t,0,1)}).catch(()=>{})}catch{}}}const bi=[{key:"throttle",label:"加速前進",desc:"前進油門（倒數時可原地催油門）"},{key:"brake",label:"煞車 ／ 倒車",desc:"高速煞車，停穩後倒車"},{key:"left",label:"向左轉",desc:"左轉與左甩反打"},{key:"right",label:"向右轉",desc:"右轉與右甩反打"},{key:"drift",label:"街頭甩尾",desc:"按住鐘擺連甩，放開觸發藍金加速"},{key:"nitro",label:"氮氣加速",desc:"按住噴射紫藍極速氮氣"},{key:"mute",label:"靜音切換",desc:"一鍵開關遊戲音效"},{key:"restart",label:"快速重開比賽",desc:"單人比賽中或結算畫面立刻重新起跑"}],Cd="aero-gt-keybinds-v10",Ad={"-":"Minus",_:"Minus","=":"Equal","+":"Equal","[":"BracketLeft","{":"BracketLeft","]":"BracketRight","}":"BracketRight","\\":"Backslash","|":"Backslash",";":"Semicolon",":":"Semicolon","'":"Quote",'"':"Quote",",":"Comma","<":"Comma",".":"Period",">":"Period","/":"Slash","?":"Slash","`":"Backquote","~":"Backquote"};function Kh(i){const e=typeof i.code=="string"?i.code.trim():"";if(e&&e!=="Unidentified")return e==="OSLeft"?"MetaLeft":e==="OSRight"?"MetaRight":e;const t=typeof i.key=="string"?i.key:"",n=i.location??0;if(t===" "||t==="Spacebar")return"Space";if(t==="ArrowUp"||t==="Up")return"ArrowUp";if(t==="ArrowDown"||t==="Down")return"ArrowDown";if(t==="ArrowLeft"||t==="Left")return"ArrowLeft";if(t==="ArrowRight"||t==="Right")return"ArrowRight";if(t==="Escape"||t==="Esc")return"Escape";if(t==="Enter")return n===3?"NumpadEnter":"Enter";if(t==="Tab")return"Tab";if(t==="Backspace")return"Backspace";if(t==="Delete"||t==="Del")return"Delete";if(t==="Insert")return"Insert";if(t==="Home")return"Home";if(t==="End")return"End";if(t==="PageUp")return"PageUp";if(t==="PageDown")return"PageDown";if(t==="CapsLock")return"CapsLock";if(t==="Shift")return n===2?"ShiftRight":"ShiftLeft";if(t==="Control")return n===2?"ControlRight":"ControlLeft";if(t==="Alt"||t==="AltGraph")return n===2?"AltRight":"AltLeft";if(t==="Meta"||t==="OS")return n===2?"MetaRight":"MetaLeft";if(/^F([1-9]|1[0-2])$/i.test(t))return t.toUpperCase();if(/^[a-zA-Z]$/.test(t))return`Key${t.toUpperCase()}`;if(/^[0-9]$/.test(t))return n===3?`Numpad${t}`:`Digit${t}`;if(Ad[t])return Ad[t];const s=i.keyCode||i.which||0;return s>=65&&s<=90?`Key${String.fromCharCode(s)}`:s>=48&&s<=57?`Digit${s-48}`:s>=96&&s<=105?`Numpad${s-96}`:s>=112&&s<=123?`F${s-111}`:s===32?"Space":s===37?"ArrowLeft":s===38?"ArrowUp":s===39?"ArrowRight":s===40?"ArrowDown":s===16?n===2?"ShiftRight":"ShiftLeft":s===17?n===2?"ControlRight":"ControlLeft":s===18?n===2?"AltRight":"AltLeft":s===13?n===3?"NumpadEnter":"Enter":s===9?"Tab":s===8?"Backspace":s===46?"Delete":s===27?"Escape":""}function Kx(i){return i==="MetaLeft"||i==="MetaRight"?"提醒：Win / Cmd 鍵會被作業系統攔截，遊戲中可能彈出開始選單，建議改用 Shift、空白鍵或字母鍵。":i==="ControlLeft"||i==="ControlRight"?"提醒：瀏覽器保留 Ctrl+W（關分頁）/ Ctrl+R（重整）/ Ctrl+T 等組合鍵，開車同時按 W/R 時請特別留意。":i==="F11"||i==="F12"?"提醒：F11 / F12 為瀏覽器系統功能鍵，部分瀏覽器可能無法完全攔截。":null}function tc(i){return i==="wasd_jk"?{throttle:["KeyW","ArrowUp",""],brake:["KeyS","ArrowDown",""],left:["KeyA","ArrowLeft",""],right:["KeyD","ArrowRight",""],drift:["KeyJ","Space","ShiftLeft"],nitro:["KeyK","KeyL","KeyE"],mute:["KeyM","",""],restart:["KeyR","",""]}:i==="arrows_zx"?{throttle:["ArrowUp","KeyW",""],brake:["ArrowDown","KeyS",""],left:["ArrowLeft","KeyA",""],right:["ArrowRight","KeyD",""],drift:["KeyZ","ShiftLeft","ShiftRight"],nitro:["KeyX","KeyC","KeyE"],mute:["KeyM","",""],restart:["KeyR","",""]}:{throttle:["ArrowUp","KeyW",""],brake:["ArrowDown","KeyS",""],left:["ArrowLeft","KeyA",""],right:["ArrowRight","KeyD",""],drift:["Space","ShiftLeft","ShiftRight"],nitro:["KeyE","KeyN","KeyX"],mute:["KeyM","",""],restart:["KeyR","",""]}}function ji(i){if(!i)return"未設定";const e={ArrowUp:"↑",ArrowDown:"↓",ArrowLeft:"←",ArrowRight:"→",Space:"空白鍵",ShiftLeft:"左 Shift",ShiftRight:"右 Shift",ControlLeft:"左 Ctrl",ControlRight:"右 Ctrl",AltLeft:"左 Alt",AltRight:"右 Alt",MetaLeft:"左 Win/Cmd",MetaRight:"右 Win/Cmd",Enter:"Enter",NumpadEnter:"Num Enter",NumpadAdd:"Num +",NumpadSubtract:"Num -",NumpadMultiply:"Num *",NumpadDivide:"Num /",NumpadDecimal:"Num .",Tab:"Tab",Backspace:"Backspace",Delete:"Delete",Insert:"Insert",Home:"Home",End:"End",PageUp:"PageUp",PageDown:"PageDown",CapsLock:"CapsLock",Backquote:"`",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/"};return e[i]?e[i]:i.startsWith("Key")&&i.length===4?i.slice(3):i.startsWith("Digit")&&i.length===6?i.slice(5):i.startsWith("Numpad")?`Num ${i.slice(6)}`:i}class Zx{constructor(){me(this,"bindings");this.bindings=this.load()}load(){const e=tc("default");try{if(typeof window>"u"||!window.localStorage)return e;const t=window.localStorage.getItem(Cd);if(!t)return e;const n=JSON.parse(t),s=tc("default");let r=!1;for(const o of bi){const a=n[o.key];Array.isArray(a)&&a.length>=2&&(a.length===2&&(r=!0),s[o.key]=[typeof a[0]=="string"?a[0]:e[o.key][0],typeof a[1]=="string"?a[1]:e[o.key][1],typeof a[2]=="string"?a[2]:""])}if(r){const o=new Set;for(const a of bi)for(const c of s[a.key])c&&o.add(c);!s.drift[2]&&!o.has("ShiftRight")&&s.drift.includes("ShiftLeft")&&(s.drift[2]="ShiftRight",o.add("ShiftRight")),!s.nitro[2]&&!o.has("KeyX")&&s.nitro.includes("KeyE")&&(s.nitro[2]="KeyX",o.add("KeyX"))}return s}catch{return e}}save(){try{if(typeof window>"u"||!window.localStorage)return;window.localStorage.setItem(Cd,JSON.stringify(this.bindings))}catch{}}applyPreset(e){this.bindings=tc(e),this.save()}setBinding(e,t,n){if(n)for(const s of bi){const r=this.bindings[s.key];for(let o=0;o<3;o++)r[o]===n&&!(s.key===e&&o===t)&&(r[o]="")}this.bindings[e][t]=n,this.save()}clearSlot(e,t){const n=this.bindings[e];return n.filter(r=>r!=="").length<=1&&n[t]!==""?!1:(n[t]="",this.save(),!0)}matches(e,t){if(!t)return!1;const n=this.bindings[e];return n[0]===t||n[1]===t||n[2]===t}findActionForCode(e){if(!e)return null;for(const t of bi)if(this.matches(t.key,e))return t.key;return null}isAnyKeyHeld(e,t){const n=this.bindings[e];return n[0]!==""&&t.has(n[0])||n[1]!==""&&t.has(n[1])||n[2]!==""&&t.has(n[2])}shouldPreventDefault(e){return e?["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e)?!0:this.findActionForCode(e)!==null:!1}getActiveKeys(e){return this.bindings[e].filter(t=>t!=="")}getPrimaryLabel(e){const t=this.getActiveKeys(e);return ji(t[0]??"")}getAllLabels(e){return this.getActiveKeys(e).map(ji)}getPairLabel(e){const t=this.getAllLabels(e);return t.length>0?t.join(" / "):"未設定"}}function Zh(i,e,t,n,s,r){const a=n.bounds.maxX-n.bounds.minX||1,c=n.bounds.maxZ-n.bounds.minZ||1,l=Math.min((e-32)/a,(t-32)/c),u=(e-a*l)/2-n.bounds.minX*l,d=(t-c*l)/2-n.bounds.minZ*l;i.clearRect(0,0,e,t),i.beginPath();for(let f=0;f<n.samples.length;f+=3){const g=n.samples[f].pos,_=g.x*l+u,m=g.z*l+d;f===0?i.moveTo(_,m):i.lineTo(_,m)}i.closePath(),i.strokeStyle="rgba(148, 163, 184, 0.78)",i.lineWidth=6,i.stroke();const h=n.checkpoints[0].pos;i.fillStyle="#ffffff",i.fillRect(h.x*l+u-4,h.z*l+d-4,8,8);for(const f of s){if(f.type==="local")continue;const g=f.x*l+u,_=f.z*l+d;i.beginPath(),i.arc(g,_,3.2,0,Math.PI*2),i.fillStyle=f.theme.css,i.fill()}if(r){const f=r.x*l+u,g=r.z*l+d;i.beginPath(),i.arc(f,g,5.2,0,Math.PI*2),i.fillStyle="#fde047",i.fill(),i.lineWidth=2,i.strokeStyle="#0b1426",i.stroke()}}function Jx(i){const e=i.points;let t=1/0,n=-1/0,s=1/0,r=-1/0;for(const[_,m]of e)_<t&&(t=_),_>n&&(n=_),m<s&&(s=m),m>r&&(r=m);const o=110,a=76,c=12,l=Math.min((o-c*2)/(n-t||1),(a-c*2)/(r-s||1)),u=(o-(n-t)*l)/2-t*l,d=(a-(r-s)*l)/2-s*l,h=e.map(([_,m],p)=>{const T=(_*l+u).toFixed(1),b=(m*l+d).toFixed(1);return`${p===0?"M":"L"}${T},${b}`}),f=(e[0][0]*l+u).toFixed(1),g=(e[0][1]*l+d).toFixed(1);return`
    <svg class="track-svg-preview" viewBox="0 0 ${o} ${a}" aria-hidden="true">
      <path d="${h.join(" ")} Z" fill="none" stroke="${i.roadEdge}" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.92" />
      <circle cx="${f}" cy="${g}" r="4.2" fill="#fde047" stroke="#0b1426" stroke-width="1.5" />
    </svg>
  `}class Qx{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){const e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){const e=[];for(const t of this._parts)e.push(t);return ey(e).buffer}}function ey(i){let e=0;for(const s of i)e+=s.byteLength;const t=new Uint8Array(e);let n=0;for(const s of i){const r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,n),n+=s.byteLength}return t}function Jh(i){return new ty(i).unpack()}function Qh(i){const e=new ny,t=e.pack(i);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}class ty{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){const e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){const e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){const e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){const e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){const e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){const e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){const e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){const e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);const t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){const t=this.read(e);let n=0,s="",r,o;for(;n<e;)r=t[n],r<160?(o=r,n++):(r^192)<32?(o=(r&31)<<6|t[n+1]&63,n+=2):(r^224)<16?(o=(r&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(o=(r&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){const t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){const t={};for(let n=0;n<e;n++){const s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){const e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(n-23)}unpack_double(){const e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(n===0?1:-1)*o}read(e){const t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}}class ny{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{const t=e.constructor;if(e instanceof Array){const n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){const n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){const n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){const t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){const t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){const t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");const n=s=>{if(s<t){const r=this.pack(e[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);const n=Math.floor(Math.log(e)/Math.LN2),s=e/2**n-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|n+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){const t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");const s=r=>{if(r<t.length){const o=t[r];if(e.hasOwnProperty(o)){this.pack(o);const a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){const t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){const t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){const t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new Qx,this._textEncoder=new TextEncoder}}let ef=!0,tf=!0;function vr(i,e,t){const n=i.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function is(i,e,t){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Wl("Unable to polyfill events");return}const s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);const l=u=>{const d=t(u);d&&(c.handleEvent?c.handleEvent(d):c(d))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[a,l])};const o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);const l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function iy(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(ef=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function sy(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(tf=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function Wl(){if(typeof window=="object"){if(ef)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Xl(i,e){tf&&console.warn(i+" is deprecated, please use "+e+" instead.")}function ry(i){const e={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return e.browser="Not a browser.",e;const{navigator:t}=i;if(t.userAgentData&&t.userAgentData.brands){const n=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){const s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(vr(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(vr(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(vr(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,e._safariVersion=vr(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function wd(i){return Object.prototype.toString.call(i)==="[object Object]"}function nf(i){return wd(i)?Object.keys(i).reduce(function(e,t){const n=wd(i[t]),s=n?nf(i[t]):i[t],r=n&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):i}function ol(i,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?ol(i,i.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(s=>{ol(i,i.get(s),t)})}))}function Rd(i,e,t){const n=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;const r=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&ol(i,a,s)})}),s}const Pd=Wl;function sf(i,e){if(e.version>=64)return;const t=i&&i.navigator;if(!t.mediaDevices)return;const n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;const c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;const u=typeof a[l]=="object"?a[l]:{ideal:a[l]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);const d=function(h,f){return h?h+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(u.ideal!==void 0){c.optional=c.optional||[];let h={};typeof u.ideal=="number"?(h[d("min",l)]=u.ideal,c.optional.push(h),h={},h[d("max",l)]=u.ideal,c.optional.push(h)):(h[d("",l)]=u.ideal,c.optional.push(h))}u.exact!==void 0&&typeof u.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[d("",l)]=u.exact):["min","max"].forEach(h=>{u[h]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[d(h,l)]=u[h])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){const l=function(u,d,h){d in u&&!(h in u)&&(u[h]=u[d],delete u[d])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});const u=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete a.video.facingMode;let d;if(l.exact==="environment"||l.ideal==="environment"?d=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(d=["front"]),d)return t.mediaDevices.enumerateDevices().then(h=>{h=h.filter(g=>g.kind==="videoinput");let f=h.find(g=>d.some(_=>g.label.toLowerCase().includes(_)));return!f&&h.length&&d.includes("back")&&(f=h[h.length-1]),f&&(a.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),a.video=n(a.video),Pd("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return Pd("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,u=>{t.webkitGetUserMedia(u,c,d=>{l&&l(r(d))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){const a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(u=>{if(l.audio&&!u.getAudioTracks().length||l.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(d=>{d.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(r(u))))}}}function rf(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function of(i,e){if(!(e.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};const a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};const a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else is(i,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function af(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){const e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};const r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);const c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}const t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(o=>{const a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){const e=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){const n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function cf(i,e){if(e.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){const n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){const o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});const s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){const o=s.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){const o=this;return this._pc.getStats().then(a=>Rd(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){const n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){const r=n.apply(this,[]);return r.forEach(o=>o._pc=this),r}),is(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){const r=this;return this._pc.getStats().then(o=>Rd(o,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;const t=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){const s=arguments[0];let r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function lf(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};const e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};const t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(d=>d.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});const a=this.getSenders();t.apply(this,arguments);const c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};const s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{const c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function uf(i,e){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&e.version>=65)return lf(i);const t=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){const u=t.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(d=>this._reverseStreams[d.id])};const n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(d=>{if(this.getSenders().find(f=>f.track===d))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){const d=new i.MediaStream(u.getTracks());this._streams[u.id]=d,this._reverseStreams[d.id]=u,u=d}n.apply(this,[u])};const s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},i.RTCPeerConnection.prototype.addTrack=function(u,d){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const h=[].slice.call(arguments,1);if(h.length!==1||!h[0].getTracks().find(_=>_===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const g=this._streams[d.id];if(g)g.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const _=new i.MediaStream([u]);this._streams[d.id]=_,this._reverseStreams[_.id]=d,this.addStream(_)}return this.getSenders().find(_=>_.track===u)};function r(l,u){let d=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(h=>{const f=l._reverseStreams[h],g=l._streams[f.id];d=d.replace(new RegExp(g.id,"g"),f.id)}),new RTCSessionDescription({type:u.type,sdp:d})}function o(l,u){let d=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(h=>{const f=l._reverseStreams[h],g=l._streams[f.id];d=d.replace(new RegExp(f.id,"g"),g.id)}),new RTCSessionDescription({type:u.type,sdp:d})}["createOffer","createAnswer"].forEach(function(l){const u=i.RTCPeerConnection.prototype[l],d={[l](){const h=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[g=>{const _=r(this,g);h[0].apply(null,[_])},g=>{h[1]&&h[1].apply(null,g)},arguments[2]]):u.apply(this,arguments).then(g=>r(this,g))}};i.RTCPeerConnection.prototype[l]=d[l]});const a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};const c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){const l=c.get.apply(this);return l.type===""?l:r(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let h;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(_=>u.track===_)&&(h=this._streams[f])}),h&&(h.getTracks().length===1?this.removeStream(this._reverseStreams[h.id]):h.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function al(i,e){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]})}function df(i,e){e.version>102||is(i,"negotiationneeded",t=>{const n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}const Ld=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:df,shimAddTrackRemoveTrack:uf,shimAddTrackRemoveTrackWithNative:lf,shimGetSendersWithDtmf:af,shimGetUserMedia:sf,shimMediaStream:rf,shimOnTrack:of,shimPeerConnection:al,shimSenderReceiverGetStats:cf},Symbol.toStringTag,{value:"Module"}));function hf(i,e){const t=i&&i.navigator;if(!t.mediaDevices)return;const n=i&&i.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){Xl("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){const s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},n&&n.prototype.getSettings){const o=n.prototype.getSettings;n.prototype.getSettings=function(){const a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){const o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function oy(i,e){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){const s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,i.navigator.mediaDevices.getUserMedia(n)}))}function ff(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function cl(i,e){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]}))}function pf(i,e){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||e.version>=151)return;const t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){const[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((u,d)=>{c.set(d,Object.assign({},u,{type:t[u.type]||u.type}))})}return c}).then(o,a)}}function mf(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;const e=i.RTCPeerConnection.prototype.getSenders;e&&(i.RTCPeerConnection.prototype.getSenders=function(){const s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});const t=i.RTCPeerConnection.prototype.addTrack;t&&(i.RTCPeerConnection.prototype.addTrack=function(){const s=t.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function gf(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;const e=i.RTCPeerConnection.prototype.getReceivers;e&&(i.RTCPeerConnection.prototype.getReceivers=function(){const n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n}),is(i,"track",t=>(t.receiver._pc=t.srcElement,t)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function _f(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){Xl("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function vf(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function xf(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.addTransceiver;t&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];const r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const o=t.apply(this,arguments);if(r){const{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function yf(i,e){if(!(typeof i=="object"&&i.RTCRtpSender)||e.version>=110)return;const t=i.RTCRtpSender.prototype.getParameters;t&&(i.RTCRtpSender.prototype.getParameters=function(){const s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function Sf(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Mf(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}const Dd=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:xf,shimCreateAnswer:Mf,shimCreateOffer:Sf,shimGetDisplayMedia:oy,shimGetParameters:yf,shimGetStats:pf,shimGetUserMedia:hf,shimOnTrack:ff,shimPeerConnection:cl,shimRTCDataChannel:vf,shimReceiverGetStats:gf,shimRemoveStream:_f,shimSenderGetStats:mf},Symbol.toStringTag,{value:"Module"}));function bf(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){const e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>e.call(this,s,n)),n.getVideoTracks().forEach(s=>e.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);const n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);const s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function Tf(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);const r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){const n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);const o=new Event("addstream");o.stream=r,n.dispatchEvent(o)})}),e.apply(n,arguments)}}}function Ef(i){if(typeof i!="object"||!i.RTCPeerConnection)return;const e=i.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,u){const d=arguments.length>=2?arguments[2]:arguments[0],h=t.apply(this,[d]);return u?(h.then(l,u),Promise.resolve()):h},e.createAnswer=function(l,u){const d=arguments.length>=2?arguments[2]:arguments[0],h=n.apply(this,[d]);return u?(h.then(l,u),Promise.resolve()):h};let a=function(c,l,u){const d=s.apply(this,[c]);return u?(d.then(l,u),Promise.resolve()):d};e.setLocalDescription=a,a=function(c,l,u){const d=r.apply(this,[c]);return u?(d.then(l,u),Promise.resolve()):d},e.setRemoteDescription=a,a=function(c,l,u){const d=o.apply(this,[c]);return u?(d.then(l,u),Promise.resolve()):d},e.addIceCandidate=a}function Cf(i){const e=i&&i.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){const t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>n(Af(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=(function(n,s,r){e.mediaDevices.getUserMedia(n).then(s,r)}).bind(e))}function Af(i){return i&&i.video!==void 0?Object.assign({},i,{video:nf(i.video)}):i}function wf(i){if(!i.RTCPeerConnection)return;const e=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){const r=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(Xl("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(n.iceServers[o])}n.iceServers=r}return new e(n,s)},i.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Rf(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Pf(i){const e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);const s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);const r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function Lf(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}const Id=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:Lf,shimCallbacksAPI:Ef,shimConstraints:Af,shimCreateOfferLegacy:Pf,shimGetUserMedia:Cf,shimLocalStreamsAPI:bf,shimRTCIceServerUrls:wf,shimRemoteStreamsAPI:Tf,shimTrackEventTransceiver:Rf},Symbol.toStringTag,{value:"Module"}));function ay(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var nc={exports:{}},Ud;function cy(){return Ud||(Ud=1,(function(i){const e={};e.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},e.localCName=e.generateIdentifier(),e.splitLines=function(t){return t.trim().split(`
`).map(n=>n.trim())},e.splitSections=function(t){return t.split(`
m=`).map((s,r)=>(r>0?"m="+s:s).trim()+`\r
`)},e.getDescription=function(t){const n=e.splitSections(t);return n&&n[0]},e.getMediaSections=function(t){const n=e.splitSections(t);return n.shift(),n},e.matchPrefix=function(t,n){return e.splitLines(t).filter(s=>s.indexOf(n)===0)},e.parseCandidate=function(t){let n;t.indexOf("a=candidate:")===0?n=t.substring(12).split(" "):n=t.substring(10).split(" ");const s={foundation:n[0],component:{1:"rtp",2:"rtcp"}[n[1]]||n[1],protocol:n[2].toLowerCase(),priority:parseInt(n[3],10),ip:n[4],address:n[4],port:parseInt(n[5],10),type:n[7]};for(let r=8;r<n.length;r+=2)switch(n[r]){case"raddr":s.relatedAddress=n[r+1];break;case"rport":s.relatedPort=parseInt(n[r+1],10);break;case"tcptype":s.tcpType=n[r+1];break;case"ufrag":s.ufrag=n[r+1],s.usernameFragment=n[r+1];break;default:s[n[r]]===void 0&&(s[n[r]]=n[r+1]);break}return s},e.writeCandidate=function(t){const n=[];n.push(t.foundation);const s=t.component;s==="rtp"?n.push(1):s==="rtcp"?n.push(2):n.push(s),n.push(t.protocol.toUpperCase()),n.push(t.priority),n.push(t.address||t.ip),n.push(t.port);const r=t.type;return n.push("typ"),n.push(r),r!=="host"&&t.relatedAddress&&t.relatedPort!==void 0&&(n.push("raddr"),n.push(t.relatedAddress),n.push("rport"),n.push(t.relatedPort)),t.tcpType&&t.protocol.toLowerCase()==="tcp"&&(n.push("tcptype"),n.push(t.tcpType)),(t.usernameFragment||t.ufrag)&&(n.push("ufrag"),n.push(t.usernameFragment||t.ufrag)),"candidate:"+n.join(" ")},e.parseIceOptions=function(t){return t.substring(14).split(" ")},e.parseRtpMap=function(t){let n=t.substring(9).split(" ");const s={payloadType:parseInt(n.shift(),10)};return n=n[0].split("/"),s.name=n[0],s.clockRate=parseInt(n[1],10),s.channels=n.length===3?parseInt(n[2],10):1,s.numChannels=s.channels,s},e.writeRtpMap=function(t){let n=t.payloadType;t.preferredPayloadType!==void 0&&(n=t.preferredPayloadType);const s=t.channels||t.numChannels||1;return"a=rtpmap:"+n+" "+t.name+"/"+t.clockRate+(s!==1?"/"+s:"")+`\r
`},e.parseExtmap=function(t){const n=t.substring(9).split(" ");return{id:parseInt(n[0],10),direction:n[0].indexOf("/")>0?n[0].split("/")[1]:"sendrecv",uri:n[1],attributes:n.slice(2).join(" ")}},e.writeExtmap=function(t){return"a=extmap:"+(t.id||t.preferredId)+(t.direction&&t.direction!=="sendrecv"?"/"+t.direction:"")+" "+t.uri+(t.attributes?" "+t.attributes:"")+`\r
`},e.parseFmtp=function(t){const n={},s=t.substring(t.indexOf(" ")+1).split(";");for(let r=0;r<s.length;r++){const[o,...a]=s[r].trim().split("=");n[o.trim()]=a.length?a.join("="):void 0}return n},e.writeFmtp=function(t){let n="",s=t.payloadType;if(t.preferredPayloadType!==void 0&&(s=t.preferredPayloadType),t.parameters&&Object.keys(t.parameters).length){const r=[];Object.keys(t.parameters).forEach(o=>{t.parameters[o]!==void 0?r.push(o+"="+t.parameters[o]):r.push(o)}),n+="a=fmtp:"+s+" "+r.join(";")+`\r
`}return n},e.parseRtcpFb=function(t){const n=t.substring(t.indexOf(" ")+1).split(" ");return{type:n.shift(),parameter:n.join(" ")}},e.writeRtcpFb=function(t){let n="",s=t.payloadType;return t.preferredPayloadType!==void 0&&(s=t.preferredPayloadType),t.rtcpFeedback&&t.rtcpFeedback.length&&t.rtcpFeedback.forEach(r=>{n+="a=rtcp-fb:"+s+" "+r.type+(r.parameter&&r.parameter.length?" "+r.parameter:"")+`\r
`}),n},e.parseSsrcMedia=function(t){const n=t.indexOf(" "),s={ssrc:parseInt(t.substring(7,n),10)},r=t.indexOf(":",n);return r>-1?(s.attribute=t.substring(n+1,r),s.value=t.substring(r+1)):s.attribute=t.substring(n+1),s},e.parseSsrcGroup=function(t){const n=t.substring(13).split(" ");return{semantics:n.shift(),ssrcs:n.map(s=>parseInt(s,10))}},e.getMid=function(t){const n=e.matchPrefix(t,"a=mid:")[0];if(n)return n.substring(6)},e.parseFingerprint=function(t){const n=t.substring(14).split(" ");return{algorithm:n[0].toLowerCase(),value:n[1].toUpperCase()}},e.getDtlsParameters=function(t,n){return{role:"auto",fingerprints:e.matchPrefix(t+n,"a=fingerprint:").map(e.parseFingerprint)}},e.writeDtlsParameters=function(t,n){let s="a=setup:"+n+`\r
`;return t.fingerprints.forEach(r=>{s+="a=fingerprint:"+r.algorithm+" "+r.value+`\r
`}),s},e.parseCryptoLine=function(t){const n=t.substring(9).split(" ");return{tag:parseInt(n[0],10),cryptoSuite:n[1],keyParams:n[2],sessionParams:n.slice(3)}},e.writeCryptoLine=function(t){return"a=crypto:"+t.tag+" "+t.cryptoSuite+" "+(typeof t.keyParams=="object"?e.writeCryptoKeyParams(t.keyParams):t.keyParams)+(t.sessionParams?" "+t.sessionParams.join(" "):"")+`\r
`},e.parseCryptoKeyParams=function(t){if(t.indexOf("inline:")!==0)return null;const n=t.substring(7).split("|");return{keyMethod:"inline",keySalt:n[0],lifeTime:n[1],mkiValue:n[2]?n[2].split(":")[0]:void 0,mkiLength:n[2]?n[2].split(":")[1]:void 0}},e.writeCryptoKeyParams=function(t){return t.keyMethod+":"+t.keySalt+(t.lifeTime?"|"+t.lifeTime:"")+(t.mkiValue&&t.mkiLength?"|"+t.mkiValue+":"+t.mkiLength:"")},e.getCryptoParameters=function(t,n){return e.matchPrefix(t+n,"a=crypto:").map(e.parseCryptoLine)},e.getIceParameters=function(t,n){const s=e.matchPrefix(t+n,"a=ice-ufrag:")[0],r=e.matchPrefix(t+n,"a=ice-pwd:")[0];return s&&r?{usernameFragment:s.substring(12),password:r.substring(10)}:null},e.writeIceParameters=function(t){let n="a=ice-ufrag:"+t.usernameFragment+`\r
a=ice-pwd:`+t.password+`\r
`;return t.iceLite&&(n+=`a=ice-lite\r
`),n},e.parseRtpParameters=function(t){const n={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=e.splitLines(t)[0].split(" ");n.profile=r[2];for(let a=3;a<r.length;a++){const c=r[a],l=e.matchPrefix(t,"a=rtpmap:"+c+" ")[0];if(l){const u=e.parseRtpMap(l),d=e.matchPrefix(t,"a=fmtp:"+c+" ");switch(u.parameters=d.length?e.parseFmtp(d[0]):{},u.rtcpFeedback=e.matchPrefix(t,"a=rtcp-fb:"+c+" ").map(e.parseRtcpFb),n.codecs.push(u),u.name.toUpperCase()){case"RED":case"ULPFEC":n.fecMechanisms.push(u.name.toUpperCase());break}}}e.matchPrefix(t,"a=extmap:").forEach(a=>{n.headerExtensions.push(e.parseExtmap(a))});const o=e.matchPrefix(t,"a=rtcp-fb:* ").map(e.parseRtcpFb);return n.codecs.forEach(a=>{o.forEach(c=>{a.rtcpFeedback.find(u=>u.type===c.type&&u.parameter===c.parameter)||a.rtcpFeedback.push(c)})}),n},e.writeRtpDescription=function(t,n){let s="";s+="m="+t+" ",s+=n.codecs.length>0?"9":"0",s+=" "+(n.profile||"UDP/TLS/RTP/SAVPF")+" ",s+=n.codecs.map(o=>o.preferredPayloadType!==void 0?o.preferredPayloadType:o.payloadType).join(" ")+`\r
`,s+=`c=IN IP4 0.0.0.0\r
`,s+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,n.codecs.forEach(o=>{s+=e.writeRtpMap(o),s+=e.writeFmtp(o),s+=e.writeRtcpFb(o)});let r=0;return n.codecs.forEach(o=>{o.maxptime>r&&(r=o.maxptime)}),r>0&&(s+="a=maxptime:"+r+`\r
`),n.headerExtensions&&n.headerExtensions.forEach(o=>{s+=e.writeExtmap(o)}),s},e.parseRtpEncodingParameters=function(t){const n=[],s=e.parseRtpParameters(t),r=s.fecMechanisms.indexOf("RED")!==-1,o=s.fecMechanisms.indexOf("ULPFEC")!==-1,a=e.matchPrefix(t,"a=ssrc:").map(h=>e.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),c=a.length>0&&a[0].ssrc;let l;const u=e.matchPrefix(t,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(g=>parseInt(g,10)));u.length>0&&u[0].length>1&&u[0][0]===c&&(l=u[0][1]),s.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let f={ssrc:c,codecPayloadType:parseInt(h.parameters.apt,10)};c&&l&&(f.rtx={ssrc:l}),n.push(f),r&&(f=JSON.parse(JSON.stringify(f)),f.fec={ssrc:c,mechanism:o?"red+ulpfec":"red"},n.push(f))}}),n.length===0&&c&&n.push({ssrc:c});let d=e.matchPrefix(t,"b=");return d.length&&(d[0].indexOf("b=TIAS:")===0?d=parseInt(d[0].substring(7),10):d[0].indexOf("b=AS:")===0?d=parseInt(d[0].substring(5),10)*1e3*.95-2e3*8:d=void 0,n.forEach(h=>{h.maxBitrate=d})),n},e.parseRtcpParameters=function(t){const n={},s=e.matchPrefix(t,"a=ssrc:").map(a=>e.parseSsrcMedia(a)).filter(a=>a.attribute==="cname")[0];s&&(n.cname=s.value,n.ssrc=s.ssrc);const r=e.matchPrefix(t,"a=rtcp-rsize");n.reducedSize=r.length>0,n.compound=r.length===0;const o=e.matchPrefix(t,"a=rtcp-mux");return n.mux=o.length>0,n},e.writeRtcpParameters=function(t){let n="";return t.reducedSize&&(n+=`a=rtcp-rsize\r
`),t.mux&&(n+=`a=rtcp-mux\r
`),t.ssrc!==void 0&&t.cname&&(n+="a=ssrc:"+t.ssrc+" cname:"+t.cname+`\r
`),n},e.parseMsid=function(t){let n;const s=e.matchPrefix(t,"a=msid:");if(s.length===1)return n=s[0].substring(7).split(" "),{stream:n[0],track:n[1]};const r=e.matchPrefix(t,"a=ssrc:").map(o=>e.parseSsrcMedia(o)).filter(o=>o.attribute==="msid");if(r.length>0)return n=r[0].value.split(" "),{stream:n[0],track:n[1]}},e.parseSctpDescription=function(t){const n=e.parseMLine(t),s=e.matchPrefix(t,"a=max-message-size:");let r;s.length>0&&(r=parseInt(s[0].substring(19),10)),isNaN(r)&&(r=65536);const o=e.matchPrefix(t,"a=sctp-port:");if(o.length>0)return{port:parseInt(o[0].substring(12),10),protocol:n.fmt,maxMessageSize:r};const a=e.matchPrefix(t,"a=sctpmap:");if(a.length>0){const c=a[0].substring(10).split(" ");return{port:parseInt(c[0],10),protocol:c[1],maxMessageSize:r}}},e.writeSctpDescription=function(t,n){let s=[];return t.protocol!=="DTLS/SCTP"?s=["m="+t.kind+" 9 "+t.protocol+" "+n.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+n.port+`\r
`]:s=["m="+t.kind+" 9 "+t.protocol+" "+n.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+n.port+" "+n.protocol+` 65535\r
`],n.maxMessageSize!==void 0&&s.push("a=max-message-size:"+n.maxMessageSize+`\r
`),s.join("")},e.generateSessionId=function(){return Math.random().toString().substr(2,22)},e.writeSessionBoilerplate=function(t,n,s){let r;const o=n!==void 0?n:2;return t?r=t:r=e.generateSessionId(),`v=0\r
o=`+(s||"thisisadapterortc")+" "+r+" "+o+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},e.getDirection=function(t,n){const s=e.splitLines(t);for(let r=0;r<s.length;r++)switch(s[r]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return s[r].substring(2)}return n?e.getDirection(n):"sendrecv"},e.getKind=function(t){return e.splitLines(t)[0].split(" ")[0].substring(2)},e.isRejected=function(t){return t.split(" ",2)[1]==="0"},e.parseMLine=function(t){const s=e.splitLines(t)[0].substring(2).split(" ");return{kind:s[0],port:parseInt(s[1],10),protocol:s[2],fmt:s.slice(3).join(" ")}},e.parseOLine=function(t){const s=e.matchPrefix(t,"o=")[0].substring(2).split(" ");return{username:s[0],sessionId:s[1],sessionVersion:parseInt(s[2],10),netType:s[3],addressType:s[4],address:s[5]}},e.isValidSDP=function(t){if(typeof t!="string"||t.length===0)return!1;const n=e.splitLines(t);for(let s=0;s<n.length;s++)if(n[s].length<2||n[s].charAt(1)!=="=")return!1;return!0},i.exports=e})(nc)),nc.exports}var Df=cy();const Fs=ay(Df),ly=hp({__proto__:null,default:Fs},[Df]);function Fo(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;const e=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){const s=new e(n),r=Fs.parseCandidate(n.candidate);for(const o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(n)},i.RTCIceCandidate.prototype=e.prototype,is(i,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new i.RTCIceCandidate(t.candidate),writable:"false"}),t))}function ll(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||is(i,"icecandidate",e=>{if(e.candidate){const t=Fs.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Oo(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const t=function(a){if(!a||!a.sdp)return!1;const c=Fs.splitSections(a.sdp);return c.shift(),c.some(l=>{const u=Fs.parseMLine(l);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},n=function(a){const c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;const l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);const u=Fs.matchPrefix(a.sdp,"a=max-message-size:");return u.length>0?l=parseInt(u[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){const{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){const c=n(arguments[0]),l=s(c),u=r(arguments[0],c);let d;l===0&&u===0?d=Number.POSITIVE_INFINITY:l===0||u===0?d=Math.max(l,u):d=Math.min(l,u);const h={};Object.defineProperty(h,"maxMessageSize",{get(){return d}}),this._sctp=h}return o.apply(this,arguments)}}function Bo(i,e){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){const o=s.send;s.send=function(){const c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}const n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){const r=n.apply(this,arguments);return t(r,this),r},is(i,"datachannel",s=>(t(s.channel,s.target),s))}function ul(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;const e=i.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{const n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{const r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;const o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function dl(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function zo(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const t=i.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Ho(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const t=i.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}const uy=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:dl,shimAddIceCandidateNullOrEmpty:zo,shimConnectionState:ul,shimMaxMessageSize:Oo,shimParameterlessSetLocalDescription:Ho,shimRTCIceCandidate:Fo,shimRTCIceCandidateRelayProtocol:ll,shimSendThrowTypeError:Bo},Symbol.toStringTag,{value:"Module"}));function dy({window:i}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const t=Wl,n=ry(i),s={browserDetails:n,commonShim:uy,extractVersion:vr,disableLog:iy,disableWarnings:sy,sdp:ly};switch(n.browser){case"chrome":if(!Ld||!al||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=Ld,zo(i,n),Ho(i),sf(i,n),rf(i),al(i,n),of(i,n),uf(i,n),af(i),cf(i,n),df(i,n),Fo(i),ll(i),ul(i),Oo(i,n),Bo(i,n),dl(i,n);break;case"firefox":if(!Dd||!cl||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=Dd,zo(i,n),Ho(i),hf(i,n),cl(i,n),pf(i,n),ff(i),_f(i),mf(i),gf(i),vf(i),xf(i,n),yf(i,n),Sf(i,n),Mf(i,n),Fo(i),ul(i),Oo(i,n),Bo(i,n);break;case"safari":if(!Id||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=Id,zo(i,n),Ho(i),wf(i),Pf(i),Ef(i),bf(i),Tf(i),Rf(i),Cf(i),Lf(i),Fo(i),ll(i),Oo(i,n),Bo(i,n),dl(i,n);break;default:t("Unsupported browser!");break}return s}const Nd=dy({window:typeof window>"u"?void 0:window});function ss(i,e,t,n){Object.defineProperty(i,e,{get:t,set:n,enumerable:!0,configurable:!0})}class If{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{const t=[],n=e.byteLength,s=Math.ceil(n/this.chunkedMTU);let r=0,o=0;for(;o<n;){const a=Math.min(n,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),o=a,r++}return this._dataCount++,t}}}function hy(i){let e=0;for(const s of i)e+=s.byteLength;const t=new Uint8Array(e);let n=0;for(const s of i)t.set(s,n),n+=s.byteLength;return t}const ic=Nd.default||Nd,mr=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const i=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?e>=this.minChromeVersion:i==="firefox"?e>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return ic.browserDetails.browser}getVersion(){return ic.browserDetails.version||0}isUnifiedPlanSupported(){const i=this.getBrowser(),e=ic.browserDetails.version||0;if(i==="chrome"&&e<this.minChromeVersion)return!1;if(i==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},fy=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),Uf=()=>Math.random().toString(36).slice(2),kd={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class py extends If{noop(){}blobToArrayBuffer(e,t){const n=new FileReader;return n.onload=function(s){s.target&&t(s.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=kd,this.browser=mr.getBrowser(),this.browserVersion=mr.getVersion(),this.pack=Qh,this.unpack=Jh,this.supports=(function(){const t={browser:mr.isBrowserSupported(),webRTC:mr.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(kd),t.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!mr.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return t})(),this.validateId=fy,this.randomToken=Uf}}const Kt=new py,my="PeerJS: ";class gy{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){const n=[my,...t];for(const s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}}var Ce=new gy,$l={},_y=Object.prototype.hasOwnProperty,$t="~";function Or(){}Object.create&&(Or.prototype=Object.create(null),new Or().__proto__||($t=!1));function vy(i,e,t){this.fn=i,this.context=e,this.once=t||!1}function Nf(i,e,t,n,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new vy(t,n||i,s),o=$t?$t+e:e;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],r]:i._events[o].push(r):(i._events[o]=r,i._eventsCount++),i}function Go(i,e){--i._eventsCount===0?i._events=new Or:delete i._events[e]}function Gt(){this._events=new Or,this._eventsCount=0}Gt.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)_y.call(t,n)&&e.push($t?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Gt.prototype.listeners=function(e){var t=$t?$t+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,o=new Array(r);s<r;s++)o[s]=n[s].fn;return o};Gt.prototype.listenerCount=function(e){var t=$t?$t+e:e,n=this._events[t];return n?n.fn?1:n.length:0};Gt.prototype.emit=function(e,t,n,s,r,o){var a=$t?$t+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,u,d;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,n),!0;case 4:return c.fn.call(c.context,t,n,s),!0;case 5:return c.fn.call(c.context,t,n,s,r),!0;case 6:return c.fn.call(c.context,t,n,s,r,o),!0}for(d=1,u=new Array(l-1);d<l;d++)u[d-1]=arguments[d];c.fn.apply(c.context,u)}else{var h=c.length,f;for(d=0;d<h;d++)switch(c[d].once&&this.removeListener(e,c[d].fn,void 0,!0),l){case 1:c[d].fn.call(c[d].context);break;case 2:c[d].fn.call(c[d].context,t);break;case 3:c[d].fn.call(c[d].context,t,n);break;case 4:c[d].fn.call(c[d].context,t,n,s);break;default:if(!u)for(f=1,u=new Array(l-1);f<l;f++)u[f-1]=arguments[f];c[d].fn.apply(c[d].context,u)}}return!0};Gt.prototype.on=function(e,t,n){return Nf(this,e,t,n,!1)};Gt.prototype.once=function(e,t,n){return Nf(this,e,t,n,!0)};Gt.prototype.removeListener=function(e,t,n,s){var r=$t?$t+e:e;if(!this._events[r])return this;if(!t)return Go(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!n||o.context===n)&&Go(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||s&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:Go(this,r)}return this};Gt.prototype.removeAllListeners=function(e){var t;return e?(t=$t?$t+e:e,this._events[t]&&Go(this,t)):(this._events=new Or,this._eventsCount=0),this};Gt.prototype.off=Gt.prototype.removeListener;Gt.prototype.addListener=Gt.prototype.on;Gt.prefixed=$t;Gt.EventEmitter=Gt;$l=Gt;var rs={};ss(rs,"ConnectionType",()=>Ri);ss(rs,"PeerErrorType",()=>At);ss(rs,"BaseConnectionErrorType",()=>hl);ss(rs,"DataConnectionErrorType",()=>ql);ss(rs,"SerializationType",()=>ua);ss(rs,"SocketEventType",()=>Ti);ss(rs,"ServerMessageType",()=>zt);var Ri=(function(i){return i.Data="data",i.Media="media",i})({}),At=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),hl=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),ql=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),ua=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),Ti=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),zt=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({});const kf="1.5.5";class xy extends $l.EventEmitter{constructor(e,t,n,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];const a=e?"wss://":"ws://";this._baseUrl=a+t+":"+n+s+"peerjs?key="+r}start(e,t){this._id=e;const n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+kf),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Ce.log("Server message received:",r)}catch{Ce.log("Invalid server message",s.data);return}this.emit(Ti.Message,r)},this._socket.onclose=s=>{this._disconnected||(Ce.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(Ti.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ce.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ce.log("Cannot send heartbeat, because socket closed");return}const e=JSON.stringify({type:zt.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const e=[...this._messagesQueue];this._messagesQueue=[];for(const t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Ti.Error,"Invalid message");return}if(!this._wsOpen())return;const t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class Ff{constructor(e){this.connection=e}startConnection(e){const t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Ri.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){const n=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ce.log("Creating RTCPeerConnection.");const e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){const t=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Ce.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Ce.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:zt.Candidate,payload:{candidate:o.candidate,type:s,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ce.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(hl.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ce.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(hl.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ce.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ce.log("Listening for data channel"),e.ondatachannel=o=>{Ce.log("Received data channel");const a=o.channel;r.getConnection(t,n)._initializeDataChannel(a)},Ce.log("Listening for remote stream"),e.ontrack=o=>{Ce.log("Received remote stream");const a=o.streams[0],c=r.getConnection(t,n);if(c.type===Ri.Media){const l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Ce.log("Cleaning up PeerConnection to "+this.connection.peer);const e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};const t=e.signalingState!=="closed";let n=!1;const s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const n=await e.createOffer(this.connection.options.constraints);Ce.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Ce.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Ri.Data){const r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:zt.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(At.WebRTC,s),Ce.log("Failed to setLocalDescription, ",s))}}catch(n){t.emitError(At.WebRTC,n),Ce.log("Failed to createOffer, ",n)}}async _makeAnswer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const n=await e.createAnswer();Ce.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),Ce.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:zt.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(At.WebRTC,s),Ce.log("Failed to setLocalDescription, ",s)}}catch(n){t.emitError(At.WebRTC,n),Ce.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);const n=this.connection.peerConnection,s=this.connection.provider;Ce.log("Setting remote description",t);const r=this;try{await n.setRemoteDescription(t),Ce.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(At.WebRTC,o),Ce.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Ce.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ce.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(At.WebRTC,t),Ce.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ce.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ce.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){Ce.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}}class Of extends $l.EventEmitter{emitError(e,t){Ce.error("Error:",t),this.emit("error",new yy(`${e}`,t))}}class yy extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}}class Bf extends Of{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}}var El;const Lr=class Lr extends Bf{get type(){return Ri.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||Lr.ID_PREFIX+Kt.randomToken(),this._negotiator=new Ff(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ce.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ce.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ce.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){const t=e.type,n=e.payload;switch(e.type){case zt.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case zt.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Ce.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ce.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});const n=this.provider._getMessages(this.connectionId);for(const s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};El=new WeakMap,sr(Lr,El,Lr.ID_PREFIX="mc_");let jo=Lr;class Sy{constructor(e){this._options=e}_buildRequest(e){const t=this._options.secure?"https":"http",{host:n,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${n}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",kf),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ce.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Kt.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{const e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Kt.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ce.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}}var Cl,Al;const qi=class qi extends Bf{get type(){return Ri.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||qi.ID_PREFIX+Uf(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Ff(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ce.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ce.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ce.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e!=null&&e.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(ql.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){const t=e.payload;switch(e.type){case zt.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case zt.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ce.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};Cl=new WeakMap,Al=new WeakMap,sr(qi,Cl,qi.ID_PREFIX="dc_"),sr(qi,Al,qi.MAX_BUFFERED_AMOUNT=8388608);let Ko=qi;class Yl extends Ko{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Ko.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ce.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e!=null&&e.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class sc extends Yl{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new If,this.serialization=ua.Binary,this._chunkedData={}}_handleDataMessage({data:e}){const t=Jh(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){const t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];const s=hy(n.data);this._handleDataMessage({data:s})}}_send(e,t){const n=Qh(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){const t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){const t=this.chunker.chunk(e);Ce.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(const n of t)this.send(n,!0)}}class My extends Yl{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=ua.None}}class by extends Yl{_handleDataMessage({data:e}){const t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){const n=this.encoder.encode(this.stringify(e));if(n.byteLength>=Kt.chunkedMTU){this.emitError(ql.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=ua.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}var wl;const Dr=class Dr extends Of{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const e=Object.create(null);for(const[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:My,json:by,binary:sc,"binary-utf8":sc,default:sc},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:Kt.CLOUD_HOST,port:Kt.CLOUD_PORT,path:"/",key:Dr.DEFAULT_KEY,token:Kt.randomToken(),config:Kt.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Kt.CLOUD_HOST?this._options.secure=Kt.isSecure():this._options.host==Kt.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ce.setLogFunction(this._options.logFunction),Ce.logLevel=this._options.debug||0,this._api=new Sy(t),this._socket=this._createServerConnection(),!Kt.supports.audioVideo&&!Kt.supports.data){this._delayedAbort(At.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!Kt.validateId(n)){this._delayedAbort(At.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(At.ServerError,s))}_createServerConnection(){const e=new xy(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Ti.Message,t=>{this._handleMessage(t)}),e.on(Ti.Error,t=>{this._abort(At.SocketError,t)}),e.on(Ti.Disconnected,()=>{this.disconnected||(this.emitError(At.Network,"Lost connection to server."),this.disconnect())}),e.on(Ti.Close,()=>{this.disconnected||this._abort(At.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){const t=e.type,n=e.payload,s=e.src;switch(t){case zt.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case zt.Error:this._abort(At.ServerError,n.msg);break;case zt.IdTaken:this._abort(At.UnavailableID,`ID "${this.id}" is taken`);break;case zt.InvalidKey:this._abort(At.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case zt.Leave:Ce.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case zt.Expire:this.emitError(At.PeerUnavailable,`Could not connect to peer ${s}`);break;case zt.Offer:{const r=n.connectionId;let o=this.getConnection(s,r);if(o&&(o.close(),Ce.warn(`Offer received for existing Connection ID:${r}`)),n.type===Ri.Media){const c=new jo(s,this,{connectionId:r,_payload:n,metadata:n.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(n.type===Ri.Data){const c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{Ce.warn(`Received malformed connection type:${n.type}`);return}const a=this._getMessages(r);for(const c of a)o.handleMessage(c);break}default:{if(!n){Ce.warn(`You received a malformed message from ${s} of type ${t}`);return}const r=n.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):Ce.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){const t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ce.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(At.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){Ce.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(At.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ce.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const s=new jo(e,this,{...n,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){Ce.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){const t=this._connections.get(e.peer);if(t){const n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){const n=this._connections.get(e);if(!n)return null;for(const s of n)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ce.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ce.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){const t=this._connections.get(e);if(t)for(const n of t)n.close()}disconnect(){if(this.disconnected)return;const e=this.id;Ce.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ce.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ce.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(At.ServerError,t))}};wl=new WeakMap,sr(Dr,wl,Dr.DEFAULT_KEY="peerjs");let fl=Dr;var Fd=fl;const Zo=16,Co=20,rc="aeroracer-v5-",Od={config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun1.l.google.com:19302"}]}};class Ty{constructor(e){me(this,"active",!1);me(this,"isHost",!1);me(this,"roomCode","");me(this,"myId","");me(this,"maxPlayers",Zo);me(this,"roster",[]);me(this,"peer",null);me(this,"hostConn",null);me(this,"guestConns",new Map);me(this,"syncAccum",0);me(this,"cb");this.cb=e}generateRoomCode(){const e="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let t="";for(let n=0;n<4;n++)t+=e[Math.floor(Math.random()*e.length)];return t}resetSyncTimer(){this.syncAccum=0}setMaxPlayers(e){const t=Math.max(2,Math.min(Co,Math.round(e)));this.maxPlayers=Math.max(t,this.roster.length),this.active&&this.isHost&&this.cb.isInMenu()&&(this.cb.onRosterChange(this.roster,!0,this.myId,this.maxPlayers),this.cb.onStatus(`房間人數上限已調整為 ${this.maxPlayers} 人（目前 ${this.roster.length} / ${this.maxPlayers} 人）。`),this.broadcastFromHost({type:"LOBBY_UPDATE",roster:this.roster,maxPlayers:this.maxPlayers}))}leave(){if(this.hostConn)try{this.hostConn.close()}catch{}if(this.guestConns.forEach(e=>{try{e.close()}catch{}}),this.guestConns.clear(),this.peer)try{this.peer.destroy()}catch{}this.active=!1,this.isHost=!1,this.roomCode="",this.myId="",this.peer=null,this.hostConn=null,this.roster=[]}broadcastFromHost(e){this.guestConns.forEach(t=>{if(t.open)try{t.send(e)}catch{}})}createRoom(e,t,n,s,r=Zo){this.leave(),this.isHost=!0,this.active=!0,this.maxPlayers=Math.max(2,Math.min(Co,Math.round(r))),this.roomCode=this.generateRoomCode();const o=rc+this.roomCode;this.myId=o,this.cb.onStatus("正在建立連線房間...");const a=new Fd(o,Od);this.peer=a,a.on("open",()=>{this.roster=[{id:o,name:e,vehicleId:t,paintId:n,mods:s}],this.cb.onRoomCreated(this.roomCode),this.cb.onRosterChange(this.roster,!0,this.myId,this.maxPlayers),this.cb.onStatus(`房間已建立（最多 ${this.maxPlayers} 人）！分享代碼或邀請連結給朋友加入。`)}),a.on("connection",c=>{this.guestConns.set(c.peer,c),c.on("data",l=>this.handleIncoming(c.peer,l)),c.on("close",()=>{this.guestConns.delete(c.peer),this.cb.isInMenu()?(this.roster=this.roster.filter(l=>l.id!==c.peer),this.cb.onRosterChange(this.roster,!0,this.myId,this.maxPlayers),this.broadcastFromHost({type:"LOBBY_UPDATE",roster:this.roster,maxPlayers:this.maxPlayers})):this.cb.onPeerLeftDuringRace(c.peer)})}),a.on("error",c=>{if(c&&c.type==="unavailable-id"){this.createRoom(e,t,n,s,this.maxPlayers);return}this.cb.onStatus("連線發生錯誤（可能網路受限），請重試或改玩單人模式。")})}joinRoom(e,t,n,s,r){const o=e.trim().toUpperCase();if(o.length<4){this.cb.onStatus("請先輸入 4 碼房間代碼。");return}this.leave(),this.isHost=!1,this.active=!0,this.roomCode=o,this.cb.onStatus(`正在連線至房間 ${o}...`);const a=new Fd(Od);this.peer=a,a.on("open",c=>{this.myId=c;const l=a.connect(rc+o,{reliable:!0});this.hostConn=l,l.on("open",()=>{l.send({type:"HELLO",name:t,vehicleId:n,paintId:s,mods:r}),this.cb.onStatus("已連線房主，正在同步玩家名單...")}),l.on("data",u=>this.handleIncoming(rc+o,u)),l.on("close",()=>{this.cb.isInMenu()?(this.cb.onStatus("與房主的連線已中斷。"),this.leave(),this.cb.onDisconnectedToMenu()):this.cb.onStatus("與房主的連線已中斷")}),l.on("error",()=>{this.cb.onStatus("無法連上該房間，請確認房號是否正確。")})}),a.on("error",()=>{this.cb.onStatus("找不到此房間或連線逾時，請確認房號後再試一次。"),this.leave(),this.cb.onDisconnectedToMenu()})}updateMyLoadout(e,t,n){if(!(!this.active||!this.cb.isInMenu())){if(this.isHost){const s=this.roster.find(r=>r.id===this.myId);s&&(s.vehicleId=e,s.paintId=t,s.mods=n),this.cb.onRosterChange(this.roster,!0,this.myId,this.maxPlayers),this.broadcastFromHost({type:"LOBBY_UPDATE",roster:this.roster,maxPlayers:this.maxPlayers})}else if(this.hostConn&&this.hostConn.open)try{this.hostConn.send({type:"SET_LOADOUT",vehicleId:e,paintId:t,mods:n})}catch{}}}hostStartRace(e,t){!this.isHost||this.roster.length<2||(this.broadcastFromHost({type:"START_RACE",roster:this.roster,mapId:e,speedPreset:t}),this.cb.onStartRace(this.roster,e,t))}sendFinish(e,t){if(!this.active)return;const n={type:"PLAYER_FINISH",id:e,finishTime:t};if(this.isHost)this.broadcastFromHost(n);else if(this.hostConn&&this.hostConn.open)try{this.hostConn.send(n)}catch{}}tickSync(e,t,n){if(!this.active)return;this.syncAccum+=e;const s=this.roster.length>10?.066:.05;if(!(this.syncAccum<s)){if(this.syncAccum=0,this.isHost)this.broadcastFromHost({type:"WORLD_STATES",states:n});else if(this.hostConn&&this.hostConn.open)try{this.hostConn.send({type:"PLAYER_STATE",state:t})}catch{}}}handleIncoming(e,t){if(!(!t||typeof t.type!="string"))if(this.isHost){if(t.type==="HELLO"){const n=this.guestConns.get(e);if(!this.cb.isInMenu()){n&&n.open&&n.send({type:"RACE_IN_PROGRESS"});return}if(this.roster.length>=this.maxPlayers){n&&n.open&&n.send({type:"ROOM_FULL",maxPlayers:this.maxPlayers});return}this.roster.some(s=>s.id===e)||this.roster.push({id:e,name:String(t.name||"車手").slice(0,10),vehicleId:t.vehicleId||"formula",paintId:String(t.paintId||"azure"),mods:Yo(t.mods)}),this.cb.onRosterChange(this.roster,!0,this.myId,this.maxPlayers),this.cb.onStatus(`房間已就緒！目前 ${this.roster.length} / ${this.maxPlayers} 位玩家連線。`),this.broadcastFromHost({type:"LOBBY_UPDATE",roster:this.roster,maxPlayers:this.maxPlayers})}else if(t.type==="SET_LOADOUT"){const n=this.roster.find(s=>s.id===e);n&&(n.vehicleId=t.vehicleId||n.vehicleId,n.paintId=String(t.paintId||n.paintId),t.mods&&(n.mods=Yo(t.mods)),this.cb.onRosterChange(this.roster,!0,this.myId,this.maxPlayers),this.broadcastFromHost({type:"LOBBY_UPDATE",roster:this.roster,maxPlayers:this.maxPlayers}))}else if(t.type==="PLAYER_STATE"&&t.state)this.cb.onRemoteState(e,t.state);else if(t.type==="PLAYER_FINISH"){const n=Number(t.finishTime||0);this.cb.onRemoteFinish(e,n),this.broadcastFromHost({type:"PLAYER_FINISH",id:e,finishTime:n})}}else if(t.type==="ROOM_FULL"){const n=Number(t.maxPlayers)||Co;this.cb.onStatus(`該房間已滿（最多 ${n} 人）。`),this.leave(),this.cb.onDisconnectedToMenu()}else if(t.type==="RACE_IN_PROGRESS")this.cb.onStatus("該房間的比賽已經開始，請等本場結束後再加入。"),this.leave(),this.cb.onDisconnectedToMenu();else if(t.type==="LOBBY_UPDATE")this.roster=t.roster||[],typeof t.maxPlayers=="number"&&t.maxPlayers>=2&&(this.maxPlayers=Math.min(Co,Math.round(t.maxPlayers))),this.cb.onRosterChange(this.roster,!1,this.myId,this.maxPlayers),this.cb.onStatus(`已加入房間（目前 ${this.roster.length} / ${this.maxPlayers} 人）！可到「車庫改裝」換車，等待房主開賽...`);else if(t.type==="START_RACE")this.roster=t.roster||this.roster,this.cb.onStartRace(this.roster,t.mapId||"silver",t.speedPreset||"standard");else if(t.type==="WORLD_STATES"&&Array.isArray(t.states))for(const n of t.states)n.id!==this.myId&&this.cb.onRemoteState(n.id,n);else t.type==="PLAYER_FINISH"&&this.cb.onRemoteFinish(String(t.id),Number(t.finishTime||0))}}function Ey(i,e){const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");n.fillStyle=i.roadBg,n.fillRect(0,0,512,512),n.strokeStyle="rgba(148, 163, 184, 0.13)",n.lineWidth=3;for(let r=0;r<512;r+=64)n.beginPath(),n.moveTo(0,r),n.lineTo(512,r),n.stroke();n.fillStyle="rgba(255, 255, 255, 0.86)",n.fillRect(10,0,12,512),n.fillRect(490,0,12,512),n.fillStyle=i.roadEdge,n.globalAlpha=.5,n.fillRect(30,0,5,512),n.fillRect(477,0,5,512),n.globalAlpha=1,n.fillStyle="rgba(226, 232, 240, 0.28)",n.fillRect(252,24,8,140),n.fillRect(252,285,8,140),n.strokeStyle=i.roadEdge,n.globalAlpha=.45,n.lineWidth=10,n.lineCap="round",n.lineJoin="round",n.beginPath(),n.moveTo(212,245),n.lineTo(256,200),n.lineTo(300,245),n.stroke(),n.globalAlpha=1;const s=new ii(t);return s.wrapS=En,s.wrapT=En,s.repeat.set(1,Math.max(40,Math.round(e/30))),s.anisotropy=4,s.colorSpace=Tt,s}function Cy(i,e){const t=document.createElement("canvas");t.width=64,t.height=256;const n=t.getContext("2d"),s=4,r=t.height/s;for(let a=0;a<s;a++)n.fillStyle=a%2===0?i.curbA:i.curbB,n.fillRect(0,a*r,64,r);const o=new ii(t);return o.wrapS=En,o.wrapT=En,o.repeat.set(1,Math.max(60,Math.round(e/19))),o.colorSpace=Tt,o}function Ay(i,e){const t=document.createElement("canvas");t.width=512,t.height=128;const n=t.getContext("2d");n.fillStyle=i.sceneryTheme==="neon"?"#1e293b":"#e2e8f0",n.fillRect(0,0,512,128),n.fillStyle="#475569",n.fillRect(0,96,512,32),n.fillStyle="#94a3b8",n.fillRect(0,0,512,16),n.fillStyle=i.roadEdge,n.fillRect(0,48,512,24),n.fillStyle="rgba(15, 23, 42, 0.35)";for(let r=0;r<512;r+=64)n.fillRect(r,0,4,128);const s=new ii(t);return s.wrapS=En,s.wrapT=jn,s.repeat.set(Math.max(50,Math.round(e/28)),1),s.colorSpace=Tt,s}function wy(i,e){const t=document.createElement("canvas");t.width=256,t.height=128;const n=t.getContext("2d");n.clearRect(0,0,256,128),n.fillStyle="rgba(241, 245, 249, 0.92)",n.fillRect(0,4,256,10),n.fillStyle=i.roadEdge,n.fillRect(0,14,256,5),n.fillStyle="rgba(226, 232, 240, 0.50)";for(let r=34;r<120;r+=20)n.fillRect(0,r,256,3);n.fillStyle="rgba(226, 232, 240, 0.30)";for(let r=0;r<256;r+=32)n.fillRect(r,16,2,112);n.fillStyle="rgba(248, 250, 252, 0.95)",n.fillRect(0,0,14,128);const s=new ii(t);return s.wrapS=En,s.wrapT=jn,s.repeat.set(Math.max(100,Math.round(e/12)),1),s.colorSpace=Tt,s}function Ry(){const i=document.createElement("canvas");i.width=256,i.height=128;const e=i.getContext("2d");e.fillStyle="#0b1426",e.fillRect(0,0,256,128),e.strokeStyle="#f97316",e.lineWidth=8,e.strokeRect(4,4,248,120),e.strokeStyle="#fde047",e.lineWidth=14,e.lineCap="round",e.lineJoin="round";for(const n of[62,128,194])e.beginPath(),e.moveTo(n-22,32),e.lineTo(n+14,64),e.lineTo(n-22,96),e.stroke();const t=new ii(i);return t.colorSpace=Tt,t}function Py(){const i=document.createElement("canvas");i.width=512,i.height=128;const e=i.getContext("2d"),t=16,n=4,s=i.width/t,r=i.height/n;for(let a=0;a<n;a++)for(let c=0;c<t;c++)e.fillStyle=(a+c)%2===0?"#ffffff":"#0b1426",e.fillRect(c*s,a*r,s,r);const o=new ii(i);return o.colorSpace=Tt,o}function Ly(i,e){const t=document.createElement("canvas");t.width=1024,t.height=192;const n=t.getContext("2d");n.fillStyle="#0b1426",n.fillRect(0,0,1024,192),n.strokeStyle=e,n.lineWidth=10,n.strokeRect(8,8,1008,176);for(let r=0;r<4;r++)for(let o=0;o<3;o++)n.fillStyle=(r+o)%2===0?"#ffffff":e,n.fillRect(28+o*24,34+r*31,24,31),n.fillRect(924+o*24,34+r*31,24,31);n.fillStyle="#ffffff",n.font="900 68px 'Noto Sans TC', 'Microsoft JhengHei', sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(i,512,98);const s=new ii(t);return s.colorSpace=Tt,s}function Dy(i){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");t.fillStyle=i.groundBg,t.fillRect(0,0,512,512),t.strokeStyle=i.groundGrid,t.lineWidth=3,t.strokeRect(0,0,512,512),t.strokeStyle=i.groundGrid,t.globalAlpha=.45,t.lineWidth=1;for(let s=128;s<512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();t.globalAlpha=1;const n=new ii(e);return n.wrapS=En,n.wrapT=En,n.repeat.set(64,64),n.colorSpace=Tt,n}function Iy(i,e){const t=document.createElement("canvas");t.width=320,t.height=84;const n=t.getContext("2d");n.fillStyle="rgba(11, 20, 38, 0.86)",n.beginPath(),typeof n.roundRect=="function"?n.roundRect(10,12,300,60,18):n.rect(10,12,300,60),n.fill(),n.strokeStyle=e,n.lineWidth=5,n.stroke(),n.fillStyle="#ffffff",n.font="900 32px 'Noto Sans TC', 'Microsoft JhengHei', sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(i,160,43);const s=new ii(t);s.colorSpace=Tt;const r=new Wh({map:s,transparent:!0,depthTest:!1}),o=new gx(r);return o.scale.set(7.4,1.9,1),o.position.set(0,3.6,0),o}const Bd=new U(0,1,0);function Ao(i,e,t,n){const s=[],r=[],o=[],a=[],c=i.length;for(let u=0;u<=c;u++){const d=i[u%c],h=u/c,f=new U().copy(d.pos).addScaledVector(d.right,e),g=new U().copy(d.pos).addScaledVector(d.right,t);if(s.push(f.x,n,f.z,g.x,n,g.z),r.push(0,1,0,0,1,0),o.push(0,h,1,h),u<c){const _=u*2;a.push(_,_+1,_+2,_+1,_+3,_+2)}}const l=new qt;return l.setAttribute("position",new ht(s,3)),l.setAttribute("normal",new ht(r,3)),l.setAttribute("uv",new ht(o,2)),l.setIndex(a),l}function Cs(i,e,t,n){const s=[],r=[],o=[],a=i.length;for(let l=0;l<=a;l++){const u=i[l%a],d=l/a,h=new U().copy(u.pos).addScaledVector(u.right,e);if(s.push(h.x,t,h.z,h.x,n,h.z),r.push(d,0,d,1),l<a){const f=l*2;o.push(f,f+1,f+2,f+1,f+3,f+2)}}const c=new qt;return c.setAttribute("position",new ht(s,3)),c.setAttribute("uv",new ht(r,2)),c.setIndex(o),c.computeVertexNormals(),c}function Uy(i,e,t,n){const s=new dt({color:16317180,roughness:.35,metalness:.25}),r=new dt({color:6333946,roughness:.2,metalness:.6}),o=new dt({color:13358561,roughness:.4,metalness:.4}),a=new dt({color:16317180,roughness:.65,metalness:.08}),c=new dt({color:9741240,roughness:.55,metalness:.2}),l=new dt({color:1013358,roughness:.25,metalness:.65}),u=new dt({color:1976635,roughness:.35,metalness:.55}),d=new Rt({color:16007006}),h=new Rt({color:3718648}),f=new dt({color:12741181,roughness:.85,metalness:.05}),g=new dt({color:15114088,roughness:.8,metalness:.05}),_=new dt({color:16317180,roughness:.25,metalness:.45}),m=new Rt({color:16638023}),p=It+38;function T(P,S){for(let v=0;v<t.length;v+=5){const E=t[v].pos;if(Math.hypot(P-E.x,S-E.z)<p)return!1}return!0}const b=(n.minX+n.maxX)/2,x=(n.minZ+n.maxZ)/2,R=n.maxX-n.minX,A=n.maxZ-n.minZ;[[b,x],[b+R*.18,x-A*.18],[b-R*.18,x+A*.18],[b+R*.22,x+A*.15],[b-R*.22,x-A*.15],[n.minX-110,n.minZ-95],[n.maxX+110,n.minZ-95],[n.minX-110,n.maxZ+95],[n.maxX+110,n.maxZ+95],[b,n.minZ-125],[b,n.maxZ+125],[n.minX-125,x],[n.maxX+125,x],[n.minX-115,x-A*.28],[n.maxX+115,x-A*.28],[n.minX-115,x+A*.28],[n.maxX+115,x+A*.28],[b-R*.28,n.minZ-115],[b+R*.28,n.minZ-115],[b-R*.28,n.maxZ+115],[b+R*.28,n.maxZ+115],[n.minX-140,x+40],[n.maxX+140,x-40]].forEach(([P,S],v)=>{if(T(P,S))if(e.sceneryTheme==="alpine"){const E=85+v%4*32,L=48+v%3*16,I=new Ut;I.position.set(P,-24,S);const G=new re(new Ur(L,E,6),c);G.position.y=E/2,I.add(G);const D=new re(new Ur(L*.52,E*.48,6),a);D.position.y=E*.78,I.add(D),i.add(I)}else if(e.sceneryTheme==="coastal"){const E=new Ut;E.position.set(P,-24,S);const L=52+v%4*18,I=new re(new fn(18,22,14,10),s);I.position.y=7,E.add(I);const G=new re(new fn(3.4,5.4,L,10),s);G.position.y=L/2+8,E.add(G);const D=new re(new Ee(32,1.2,18),l);D.position.y=L+10,D.rotation.x=.35,D.rotation.y=v*.9,E.add(D),i.add(E)}else if(e.sceneryTheme==="neon"){const E=36+v%3*10,L=88+v%5*28,I=new Ut;I.position.set(P,-24,S);const G=new re(new Ee(E,L,E),u);G.position.y=L/2,I.add(G);const D=v%2===0?h:d,B=new re(new Ee(E+1.4,3.2,E+1.4),D);B.position.y=L-5,I.add(B);const W=new re(new Ee(E+1,2.2,E+1),v%2===0?d:h);W.position.y=L*.52,I.add(W),i.add(I)}else if(e.sceneryTheme==="canyon"){const E=55+v%4*24,L=26+v%3*10,I=new Ut;I.position.set(P,-24,S);const G=new re(new fn(L,L*1.65,E,7),f);G.position.y=E/2,I.add(G);const D=new re(new fn(L*.96,L*1.04,6,7),g);D.position.y=E+2,I.add(D),i.add(I)}else if(e.sceneryTheme==="sky"){const E=76+v%4*26,L=new Ut;L.position.set(P,-24,S);const I=new re(new fn(10,16,E,10),_);I.position.y=E/2,L.add(I);const G=new re(new aa(22,1.8,8,20),m);G.rotation.x=Math.PI/2,G.position.y=E*.78,L.add(G),i.add(L)}else{const E=34+v%3*10,L=68+v%4*22,I=new Ut;I.position.set(P,-24,S);const G=new re(new Ee(E,L,E),v%2===0?s:o);G.position.y=L/2,I.add(G);const D=new re(new Ee(E+.8,L*.14,E+.8),r);if(D.position.y=L*.72,I.add(D),v%3===0){const B=new re(new Nr(E*.28,12,10),s);B.position.y=L+E*.16,I.add(B)}else{const B=new re(new fn(.5,1.4,24,8),o);B.position.y=L+12,I.add(B)}i.add(I)}})}function Ny(i){const e=new Ut,t=i.points.map(([q,j])=>new U(q,0,j)),n=new vx(t,!0,"catmullrom",.5),s=n.getLength(),r=[];let o=1/0,a=-1/0,c=1/0,l=-1/0;for(let q=0;q<fi;q++){const j=q/fi,oe=n.getPointAt(j),F=n.getTangentAt(j).setY(0).normalize(),Y=new U().crossVectors(F,Bd).normalize();r.push({u:j,dist:j*s,pos:oe,tangent:F,right:Y,turnAngle:0}),oe.x<o&&(o=oe.x),oe.x>a&&(a=oe.x),oe.z<c&&(c=oe.z),oe.z>l&&(l=oe.z)}for(let q=0;q<fi;q++){const j=r[(q-3+fi)%fi],oe=r[(q+3)%fi];r[q].turnAngle=Math.acos(ue(j.tangent.dot(oe.tangent),-1,1))}const u=[];for(let q=0;q<Dn;q++){const j=q/Dn,oe=n.getPointAt(j),F=n.getTangentAt(j).setY(0).normalize(),Y=new U().crossVectors(F,Bd).normalize();u.push({index:q,u:j,pos:oe,tangent:F,right:Y})}const d={minX:o,maxX:a,minZ:c,maxZ:l},h=new re(new hn(4800,4800),new dt({map:Dy(i),roughness:i.sceneryTheme==="coastal"?.35:.82,metalness:i.sceneryTheme==="coastal"?.25:.1}));h.rotation.x=-Math.PI/2,h.position.set((o+a)/2,-24,(c+l)/2),e.add(h);const f=new re(Ao(r,-_i,_i,.02),new dt({map:Ey(i,s),roughness:.5,metalness:.22}));e.add(f);const g=new dt({map:Cy(i,s),roughness:.45,metalness:.18});e.add(new re(Ao(r,-It,-_i,.05),g),new re(Ao(r,_i,It,.05),g));const _=new dt({color:i.sceneryTheme==="neon"?1976635:9741240,roughness:.4,metalness:.5,side:on});e.add(new re(Cs(r,-It-.9,-3.4,.05),_),new re(Cs(r,It+.9,-3.4,.05),_));const m=new dt({map:Ay(i,s),roughness:.35,metalness:.35,side:on}),p=new dt({color:i.sceneryTheme==="neon"?4674921:15857145,roughness:.35,metalness:.4});for(const q of[-1,1]){const j=q*It,oe=q*(It+.9),F=Math.min(j,oe),Y=Math.max(j,oe);e.add(new re(Cs(r,j,.02,1.48),m),new re(Cs(r,oe,.02,1.48),m),new re(Ao(r,F,Y,1.48),p))}const T=new Rt({map:wy(i,s),transparent:!0,opacity:.92,side:on,depthWrite:!1});e.add(new re(Cs(r,-It-.2,1.48,3.85),T),new re(Cs(r,It+.2,1.48,3.85),T));const b=new Rt({map:Ry(),side:on}),x=new hn(5.8,2.4);for(let q=0;q<fi;q+=10){const j=r[q];if(j.turnAngle>.145){const oe=Math.atan2(-j.tangent.x,-j.tangent.z);for(const F of[-1,1]){const Y=new re(x,b);Y.position.copy(j.pos).addScaledVector(j.right,F*(It+.15)),Y.position.y=2.75,Y.rotation.y=oe+(F===1?-Math.PI/2:Math.PI/2),e.add(Y)}}}const R=new Ee(5.2,22,5.2),A=new dt({color:i.pillarColor,roughness:.45,metalness:.35}),w=new Ee(It*2.05,2.2,4),P=new dt({color:9741240,roughness:.4,metalness:.45});for(let q=0;q<fi;q+=24){const j=r[q],oe=Math.atan2(-j.tangent.x,-j.tangent.z),F=new re(w,P);F.position.set(j.pos.x,-3.8,j.pos.z),F.rotation.y=oe,e.add(F);for(const Y of[-1,1]){const ce=new re(R,A);ce.position.copy(j.pos).addScaledVector(j.right,Y*14),ce.position.y=-14,ce.rotation.y=oe,e.add(ce)}}const S=u[0],v=Math.atan2(-S.tangent.x,-S.tangent.z),E=new re(new hn(_i*2,6.8),new Rt({map:Py()}));E.rotation.order="YXZ",E.rotation.y=v,E.rotation.x=-Math.PI/2,E.position.set(S.pos.x,.08,S.pos.z),e.add(E);const L=new Ut;L.position.copy(S.pos),L.rotation.y=v;const I=new dt({color:16317180,roughness:.3,metalness:.45}),G=new Rt({color:new Ke(i.roadEdge)});for(const q of[-1,1]){const j=new re(new Ee(2.8,17.5,3.6),I);j.position.set(q*(It+2),8.75,0),L.add(j);const oe=new re(new Ee(.6,16,3.9),G);oe.position.set(q*(It+.5),8.4,0),L.add(oe)}const D=new re(new Ee(It*2+8,3.2,3.4),I);D.position.set(0,17,0),L.add(D);const B=Ly("START  /  FINISH",i.roadEdge),W=new Rt({map:B}),H=new re(new hn(26,4.4),W);H.position.set(0,17,1.78),L.add(H);const ee=new re(new hn(26,4.4),W);ee.position.set(0,17,-1.78),ee.rotation.y=Math.PI,L.add(ee),e.add(L);const ne=new dt({color:15857145,roughness:.35,metalness:.4});for(let q=1;q<u.length;q++){const j=u[q],oe=Math.atan2(-j.tangent.x,-j.tangent.z),F=new Ut;F.position.copy(j.pos),F.rotation.y=oe;for(const ce of[-1,1]){const ie=new re(new Ee(1.4,9.5,1.8),ne);ie.position.set(ce*(It+1.4),4.75,0),F.add(ie);const ve=new re(new Ee(.45,7.5,2),G);ve.position.set(ce*(It+.6),5,0),F.add(ve)}const Y=new re(new hn(_i*2,.9),new Rt({color:new Ke(i.roadEdge),transparent:!0,opacity:.45}));Y.rotation.x=-Math.PI/2,Y.position.y=.06,F.add(Y),e.add(F)}return Uy(e,i,r,d),{mapDef:i,curve:n,length:s,samples:r,checkpoints:u,bounds:d,worldGroup:e}}const zd="aero-gt-touch-v9";function zf(){var e,t;return typeof window>"u"?!1:(((t=(e=window.matchMedia)==null?void 0:e.call(window,"(pointer: coarse)"))==null?void 0:t.matches)??!1)||"ontouchstart"in window||(navigator.maxTouchPoints??0)>0}class ky{constructor(e,t){me(this,"isTouchHardware");me(this,"prefs");me(this,"el");me(this,"onFirstTouch");me(this,"steerPointerId",null);me(this,"steerValue",0);me(this,"gasPointers",new Set);me(this,"brakePointers",new Set);me(this,"driftPointers",new Set);me(this,"nitroPointers",new Set);me(this,"raceActive",!1);this.el=e,this.onFirstTouch=t,this.isTouchHardware=zf(),this.prefs=this.loadPrefs(),this.bindEvents(),this.syncUi()}loadPrefs(){const e={displayMode:"auto",steerStyle:"buttons",autoThrottle:!1};try{const t=window.localStorage.getItem(zd);if(!t)return e;const n=JSON.parse(t),s=n.displayMode==="on"||n.displayMode==="off"?n.displayMode:"auto",r=n.steerStyle==="slider"?"slider":"buttons";return{displayMode:s,steerStyle:r,autoThrottle:!!n.autoThrottle}}catch{return e}}savePrefs(){try{window.localStorage.setItem(zd,JSON.stringify(this.prefs))}catch{}}isEnabled(){return this.prefs.displayMode==="on"?!0:this.prefs.displayMode==="off"?!1:this.isTouchHardware}cycleDisplayMode(){const e=["auto","on","off"],t=e[(e.indexOf(this.prefs.displayMode)+1)%e.length];return this.prefs.displayMode=t,this.savePrefs(),this.syncUi(),t}toggleSteerStyle(){return this.prefs.steerStyle=this.prefs.steerStyle==="buttons"?"slider":"buttons",this.savePrefs(),this.resetInputs(),this.syncUi(),this.prefs.steerStyle}toggleAutoThrottle(){return this.prefs.autoThrottle=!this.prefs.autoThrottle,this.savePrefs(),this.syncUi(),this.prefs.autoThrottle}setRaceVisible(e){this.raceActive=e,e||this.resetInputs(),this.syncUi()}resetInputs(){this.steerPointerId=null,this.steerValue=0,this.gasPointers.clear(),this.brakePointers.clear(),this.driftPointers.clear(),this.nitroPointers.clear(),this.updateVisualStates()}syncUi(){const e=this.raceActive&&this.isEnabled();this.el.root.style.display=e?"block":"none";const t=this.prefs.steerStyle==="slider";this.el.root.classList.toggle("steer-mode-slider",t),this.el.btnToggleStyle.textContent=t?"轉向：滑桿":"轉向：按鍵",this.el.btnToggleAutoGas.textContent=this.prefs.autoThrottle?"自動油門：開":"自動油門：關",this.el.btnToggleAutoGas.classList.toggle("active",this.prefs.autoThrottle),this.el.btnGas.classList.toggle("auto-on",this.prefs.autoThrottle),this.updateVisualStates()}updateSteerFromClientX(e){const t=this.el.steerPad.getBoundingClientRect();if(t.width<=1)return;const n=ue((e-t.left)/t.width,0,1);if(this.prefs.steerStyle==="slider"){const s=(.5-n)*2,r=Math.abs(s);if(r<.08)this.steerValue=0;else{const o=ue((r-.08)/.92,0,1);this.steerValue=Math.sign(s)*Math.pow(o,1.15)}}else n<.45?this.steerValue=1:n>.55?this.steerValue=-1:this.steerValue=ue((.5-n)/.05,-1,1);this.updateVisualStates()}updateVisualStates(){this.el.btnSteerLeft.classList.toggle("pressed",this.steerValue>.25),this.el.btnSteerRight.classList.toggle("pressed",this.steerValue<-.25);const e=ue(50-this.steerValue*42,8,92);this.el.sliderKnob.style.left=`${e.toFixed(1)}%`,this.el.btnGas.classList.toggle("pressed",this.gasPointers.size>0),this.el.btnBrake.classList.toggle("pressed",this.brakePointers.size>0),this.el.btnDrift.classList.toggle("pressed",this.driftPointers.size>0),this.el.btnNitro.classList.toggle("pressed",this.nitroPointers.size>0)}bindHoldButton(e,t){e.addEventListener("pointerdown",s=>{s.preventDefault(),this.onFirstTouch(),t.add(s.pointerId);try{e.setPointerCapture(s.pointerId)}catch{}this.updateVisualStates()});const n=s=>{t.delete(s.pointerId)&&this.updateVisualStates()};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("lostpointercapture",n)}bindEvents(){this.el.root.addEventListener("contextmenu",t=>t.preventDefault()),this.el.steerPad.addEventListener("pointerdown",t=>{t.preventDefault(),this.onFirstTouch(),this.steerPointerId=t.pointerId;try{this.el.steerPad.setPointerCapture(t.pointerId)}catch{}this.updateSteerFromClientX(t.clientX)}),this.el.steerPad.addEventListener("pointermove",t=>{this.steerPointerId===t.pointerId&&(t.preventDefault(),this.updateSteerFromClientX(t.clientX))});const e=t=>{this.steerPointerId===t.pointerId&&(this.steerPointerId=null,this.steerValue=0,this.updateVisualStates())};this.el.steerPad.addEventListener("pointerup",e),this.el.steerPad.addEventListener("pointercancel",e),this.el.steerPad.addEventListener("lostpointercapture",e),this.bindHoldButton(this.el.btnGas,this.gasPointers),this.bindHoldButton(this.el.btnBrake,this.brakePointers),this.bindHoldButton(this.el.btnDrift,this.driftPointers),this.bindHoldButton(this.el.btnNitro,this.nitroPointers),this.el.btnToggleStyle.addEventListener("click",t=>{t.stopPropagation(),this.onFirstTouch(),this.toggleSteerStyle()}),this.el.btnToggleAutoGas.addEventListener("click",t=>{t.stopPropagation(),this.onFirstTouch(),this.toggleAutoThrottle()}),window.addEventListener("blur",()=>this.resetInputs()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.resetInputs()})}getInput(e){if(!this.raceActive||!this.isEnabled())return{active:!1,steer:0,throttle:0,brake:0,drift:!1,nitro:!1};const t=this.brakePointers.size>0?1:0,n=this.gasPointers.size>0?1:0,s=!e&&this.prefs.autoThrottle&&t===0?1:0,r=Math.max(n,s);return{active:!0,steer:this.steerValue,throttle:r,brake:t,drift:this.driftPointers.size>0,nitro:this.nitroPointers.size>0}}}const Fy=new fn(.5,.5,.44,14),Oy=new fn(.27,.27,.47,10),Hd=new aa(.32,.055,8,16),By=new Ee(.49,.07,.58),zy=new Ee(.48,.045,.56),Hy=new dt({color:1120295,roughness:.78,metalness:.14}),oc=new Rt({color:15792639});function Gy(i,e,t,n){const r=(n??qr()).visual,o=new Ut,a=new Ut;o.add(a);const c=r.stance==="drift"?-.15:r.stance==="lowered"?-.11:0;a.position.y=c;const l=new dt({color:e.body,roughness:.22,metalness:.48}),u=new dt({color:e.accent,roughness:.26,metalness:.4}),d=new dt({color:1976635,roughness:.35,metalness:.62}),h=new dt({color:988970,roughness:.3,metalness:.68}),f=new dt({color:988970,roughness:.08,metalness:.92}),g=Number.parseInt(r.rimColor.replace("#",""),16)||e.glow,_=new dt({color:g,emissive:g,emissiveIntensity:.26,roughness:.24,metalness:.72}),m=new Rt({color:15680580}),p=new Rt({color:e.glow,transparent:!0,opacity:.9}),T=[],b=[],x=[],R=[];function A(D){const B=r.stance==="drift"?.1:r.bodyKit==="widebody"?.09:0,W=D.frontX+B,H=D.rearX+B,ee=D.wheelScale,ne=.5*ee,q=[{x:-W,z:D.frontZ,isFront:!0,side:-1},{x:W,z:D.frontZ,isFront:!0,side:1},{x:-H,z:D.rearZ,isFront:!1,side:-1},{x:H,z:D.rearZ,isFront:!1,side:1}];for(const j of q){const oe=new Ut;oe.position.set(j.x,ne,j.z),o.add(oe);const F=new Ut;if(r.stance==="drift"){const ie=j.isFront?.16:.11;F.rotation.z=j.side*ie}oe.add(F);const Y=new Ut;F.add(Y);const ce=new re(Fy,Hy);if(ce.rotation.z=Math.PI/2,ce.scale.setScalar(ee),Y.add(ce),r.rimStyle==="aero"){const ie=new re(Oy,_);ie.rotation.z=Math.PI/2,ie.scale.setScalar(ee),Y.add(ie)}else if(r.rimStyle==="mesh"){const ie=new re(Hd,_);ie.rotation.y=Math.PI/2,ie.position.x=j.side*.21*ee,ie.scale.setScalar(ee),Y.add(ie);for(let ve=0;ve<4;ve++){const Ae=new re(zy,_);Ae.rotation.x=ve*Math.PI/4,Ae.scale.setScalar(ee),Y.add(Ae)}}else{const ie=new re(Hd,_);ie.rotation.y=Math.PI/2,ie.position.x=j.side*.2*ee,ie.scale.setScalar(ee),Y.add(ie);for(let ve=0;ve<3;ve++){const Ae=new re(By,_);Ae.rotation.x=ve*Math.PI/3,Ae.scale.setScalar(ee),Y.add(Ae)}}j.isFront&&T.push(oe),b.push(Y)}}function w(D,B,W,H=1){const ee=new re(new fn(.15*H,.17*H,.48,8),d);ee.rotation.x=Math.PI/2,ee.position.set(D,B,W),a.add(ee);const ne=new re(new Ur(.18*H,1.55,8),p);ne.rotation.x=Math.PI/2,ne.position.set(D,B,W+.8),ne.userData.baseZ=W+.25,ne.visible=!1,a.add(ne),x.push(ne)}function P(D){const B=D.exhaustY,W=D.exhaustZ;r.exhaust==="quad"?(w(-.78,B,W,.88),w(-.42,B,W,.88),w(.42,B,W,.88),w(.78,B,W,.88)):r.exhaust==="center"?w(0,B+.04,W+.08,1.45):(w(-.52,B,W,1),w(.52,B,W,1))}function S(D,B){if(r.spoiler!=="none"){if(r.spoiler==="stock"){B();return}if(r.spoiler==="gt"){const H=D.wingY-.12;for(const oe of[-.72,.72]){const F=new re(new Ee(.11,.82,.32),h);F.position.set(oe,H+.82*.5,D.wingZ+.08),F.rotation.x=-.14,a.add(F)}const ee=D.wingW+.55,ne=H+.82+.04,q=new re(new Ee(ee,.1,.66),h);q.position.set(0,ne,D.wingZ+.16),q.rotation.x=.14,a.add(q);const j=new re(new Ee(ee-.1,.07,.28),u);j.position.set(0,ne+.16,D.wingZ+.34),j.rotation.x=.26,a.add(j);for(const oe of[-ee/2,ee/2]){const F=new re(new Ee(.08,.44,.82),u);F.position.set(oe,ne+.04,D.wingZ+.18),a.add(F)}}else if(r.spoiler==="ducktail"){const W=new re(new Ee(D.bodyHalfW*1.9,.16,.52),u);W.position.set(0,D.wingY-.18,D.rearBumpZ-.12),W.rotation.x=.42,a.add(W)}}}function v(D){if(r.bodyKit==="stock")return;const B=D.bodyHalfW*2,W=D.rearBumpZ-D.frontBumpZ,H=new re(new Ee(B+.34,.11,.85),h);H.position.set(0,.26,D.frontBumpZ-.12),a.add(H);const ee=new re(new Ee(B+.36,.05,.14),u);ee.position.set(0,.25,D.frontBumpZ-.52),a.add(ee);for(const q of[-1,1]){const j=new re(new Ee(.24,.16,W*.62),h);j.position.set(q*(D.bodyHalfW+.08),.3,0),a.add(j)}const ne=new re(new Ee(B*.88,.24,.48),h);ne.position.set(0,.32,D.rearBumpZ+.06),a.add(ne);for(const q of[-.62,-.22,.22,.62]){const j=new re(new Ee(.06,.26,.52),u);j.position.set(q,.3,D.rearBumpZ+.1),a.add(j)}if(r.bodyKit==="widebody"){const q=[{x:-(D.bodyHalfW+.14),z:D.frontZ},{x:D.bodyHalfW+.14,z:D.frontZ},{x:-(D.bodyHalfW+.18),z:D.rearZ},{x:D.bodyHalfW+.18,z:D.rearZ}];for(const j of q){const oe=new re(new Ee(.32,.44,1.32),u);oe.position.set(j.x,.72,j.z),a.add(oe);const F=new re(new Ee(.36,.12,1.18),h);F.position.set(j.x,.94,j.z),a.add(F)}for(const j of[-1,1]){const oe=new re(new Ee(.28,.08,.52),u);oe.position.set(j*(D.bodyHalfW+.18),.52,D.frontBumpZ+.25),oe.rotation.z=j*.28,a.add(oe)}for(const j of[-.36,.36]){const oe=new re(new Ee(.07,.22,.75),u);oe.position.set(j,D.roofY+.11,D.roofZ),a.add(oe)}}}function E(D){if(r.underglow==="none")return;const B=Nx(r.underglow),W=new Rt({color:B}),H=new Rt({color:B,transparent:!0,opacity:.34,blending:mc,depthWrite:!1});R.push(W,H);const ee=D.rearBumpZ-D.frontBumpZ;for(const oe of[-1,1]){const F=new re(new Ee(.11,.08,ee*.74),W);F.position.set(oe*(D.bodyHalfW-.06),.2,0),a.add(F)}const ne=new re(new Ee(D.bodyHalfW*1.5,.08,.11),W);ne.position.set(0,.2,D.frontBumpZ+.22),a.add(ne);const q=new re(new Ee(D.bodyHalfW*1.5,.08,.11),W);q.position.set(0,.2,D.rearBumpZ-.22),a.add(q);const j=new re(new hn(D.bodyHalfW*3.1,ee*1.24),H);j.rotation.x=-Math.PI/2,j.position.y=.085,o.add(j)}let L;if(i==="supercar"){L={frontX:1.22,rearX:1.28,frontZ:-1.52,rearZ:1.5,wheelScale:1,frontBumpZ:-2.36,rearBumpZ:2.36,bodyHalfW:1.18,wingY:1.05,wingZ:2.08,wingW:2.65,exhaustY:.44,exhaustZ:2.42,roofY:1.52,roofZ:.25},A(L);const D=new re(new Ee(2.35,.56,4.7),l);D.position.set(0,.62,0),a.add(D);const B=new re(new Ee(2.15,.24,1.55),u);B.position.set(0,.9,-1.52),B.rotation.x=.12,a.add(B);const W=new re(new Ee(1.72,.58,2.05),f);W.position.set(0,1.16,-.05),a.add(W);const H=new re(new Ee(1.56,.12,1.45),l);H.position.set(0,1.46,.05),a.add(H);const ee=new re(new Ee(2.1,.14,.12),oc);ee.position.set(0,.68,-2.36),a.add(ee);const ne=new re(new Ee(2.18,.16,.12),m);ne.position.set(0,.78,2.36),a.add(ne),S(L,()=>{for(const j of[-.78,.78]){const oe=new re(new Ee(.12,.62,.36),d);oe.position.set(j,1.18,2.05),a.add(oe)}const q=new re(new Ee(2.65,.12,.62),u);q.position.set(0,1.52,2.12),q.rotation.x=.1,a.add(q)})}else if(i==="rally"){L={frontX:1.26,rearX:1.26,frontZ:-1.45,rearZ:1.45,wheelScale:1.12,frontBumpZ:-2.24,rearBumpZ:2.24,bodyHalfW:1.2,wingY:1.38,wingZ:1.85,wingW:2.25,exhaustY:.48,exhaustZ:2.3,roofY:1.92,roofZ:.45},A(L);const D=new re(new Ee(2.38,.72,4.45),l);D.position.set(0,.78,0),a.add(D);const B=new re(new Ee(2.44,.28,3.8),u);B.position.set(0,.62,0),a.add(B);const W=new re(new Ee(1.92,.74,2.25),f);W.position.set(0,1.46,.12),a.add(W);const H=new re(new Ee(1.88,.14,2.05),u);H.position.set(0,1.85,.14),a.add(H);const ee=new re(new Ee(.58,.22,.68),d);ee.position.set(0,1.98,-.35),a.add(ee);const ne=new re(new Ee(1.65,.22,.22),oc);ne.position.set(0,.92,-2.26),a.add(ne);const q=new re(new Ee(2.15,.22,.12),m);q.position.set(0,.96,2.24),a.add(q),S(L,()=>{const j=new re(new Ee(2.18,.16,.65),d);j.position.set(0,1.92,1.78),a.add(j)})}else if(i==="proto"){L={frontX:1.25,rearX:1.32,frontZ:-1.68,rearZ:1.65,wheelScale:1.02,frontBumpZ:-2.58,rearBumpZ:2.58,bodyHalfW:1.22,wingY:1,wingZ:2.28,wingW:2.55,exhaustY:.44,exhaustZ:2.65,roofY:1.46,roofZ:.25},A(L);const D=new re(new Ee(2.42,.48,5.15),l);D.position.set(0,.56,0),a.add(D);for(const ne of[-.95,.95]){const q=new re(new Ee(.66,.34,4.75),u);q.position.set(ne,.88,-.05),a.add(q)}const B=new re(new Nr(.76,12,10),f);B.scale.set(.95,.68,1.95),B.position.set(0,1.04,-.35),a.add(B);const W=new re(new Ee(.12,.68,2.05),u);W.position.set(0,1.24,1.15),a.add(W);const H=new re(new Ee(2.15,.14,.12),oc);H.position.set(0,.66,-2.59),a.add(H);const ee=new re(new Ee(2.2,.15,.12),m);ee.position.set(0,.72,2.59),a.add(ee),S(L,()=>{const ne=new re(new Ee(2.55,.12,.58),d);ne.position.set(0,1.48,2.32),a.add(ne)})}else{L={frontX:1.34,rearX:1.4,frontZ:-1.72,rearZ:1.56,wheelScale:1.06,frontBumpZ:-2.72,rearBumpZ:2.16,bodyHalfW:1.24,wingY:.96,wingZ:2.08,wingW:2.25,exhaustY:.46,exhaustZ:2.18,roofY:1.42,roofZ:.65},A(L);const D=new re(new Ee(1.18,.56,3.85),l);D.position.set(0,.62,.15),a.add(D);const B=new re(new Ee(.76,.34,1.65),u);B.position.set(0,.52,-2.18),B.rotation.x=.08,a.add(B);for(const j of[-.88,.88]){const oe=new re(new Ee(.72,.52,2.25),u);oe.position.set(j,.58,.42),a.add(oe)}const W=new re(new Ee(2.75,.12,.68),u);W.position.set(0,.28,-2.72),a.add(W);const H=new re(new Ee(.84,.34,1.25),d);H.position.set(0,.96,-.15),a.add(H);const ee=new re(new Nr(.32,10,8),f);ee.position.set(0,1.18,-.1),a.add(ee);const ne=new re(new Ee(.48,.52,1.15),l);ne.position.set(0,1.16,.68),a.add(ne);const q=new re(new Ee(.45,.22,.14),m);q.position.set(0,.62,2.16),a.add(q),S(L,()=>{for(const oe of[-1.05,1.05]){const F=new re(new Ee(.1,.82,.72),d);F.position.set(oe,1.12,2.15),a.add(F)}const j=new re(new Ee(2.15,.14,.58),u);j.position.set(0,1.44,2.15),a.add(j)})}v(L),P(L),E(L);const I=new re(new zl(2.35,16),new Rt({color:726054,transparent:!0,opacity:.32}));I.rotation.x=-Math.PI/2,I.scale.set(.92,1.22,1),I.position.y=.06,o.add(I);let G=null;return t&&(G=Iy(t,e.css),o.add(G)),{root:o,bodyGroup:a,frontWheelPivots:T,wheelSpinMeshes:b,taillightMat:m,boostFlameMat:p,boostFlames:x,underglowMats:R,underglowMode:r.underglow,rearTrackHalfWidth:L.rearX,rearAxleZ:L.rearZ,labelSprite:G}}function K(i){const e=document.getElementById(i);if(!e)throw new Error(`Missing DOM element #${i}`);return e}const Vy=K("game-canvas-wrap"),jl=K("hud"),Wy=K("hud-lap"),Xy=K("hud-rank"),$y=K("hud-time"),qy=K("hud-speed"),Yy=K("hud-cp-text"),jy=K("speed-bar-fill"),An=K("drift-status-badge"),mi=K("drift-bar-fill"),As=K("nitro-status-badge"),wo=K("nitro-bar-fill"),Hf=K("warn-wrongway"),Jo=K("banner-info"),Br=K("minimap-canvas"),Gf=Br.getContext("2d"),Qo=K("btn-hud-mute"),da=K("countdown-overlay"),xr=K("countdown-text"),Vf=K("menu-shell"),Ky=K("topbar-map-name"),Gd=K("gamepad-pill"),Vd=K("gamepad-pill-text"),pl=K("btn-audio-mute"),es=K("audio-volume-slider"),Zy=K("summary-car-name"),Jy=K("summary-mod-badge"),Qy=K("summary-map-name"),eS=K("chip-goto-garage"),tS=K("chip-goto-tracks"),nS=K("btn-rev-preview"),Wd=K("vehicle-picker"),Xd=K("paint-picker"),Gn=K("visual-mods-panel"),$d=K("perf-presets-row"),qd=K("perf-mods-panel"),Yd=K("map-picker"),jd=K("diff-pills"),Kd=K("speed-pills"),Zd=K("aicount-pills"),iS=K("rule-laps-text"),sS=K("btn-start-ai"),rS=K("cta-sub"),oS=K("spotlight-en"),aS=K("spotlight-zh"),cS=K("spotlight-tag"),lS=K("stat-speed"),uS=K("stat-accel"),dS=K("stat-handling"),hS=K("stat-drift"),fS=K("stat-speed-val"),pS=K("stat-accel-val"),mS=K("stat-handling-val"),gS=K("stat-drift-val"),Wf=K("mp-name-input"),$s=K("mp-max-group"),Jd=K("mp-max-pills"),qs=K("mp-choice-row"),ml=K("mp-code-input"),_S=K("btn-mp-host"),vS=K("btn-mp-join"),zr=K("mp-room-code-box"),xS=K("mp-room-code-value"),ac=K("btn-mp-copy"),cc=K("btn-mp-copy-link"),Kl=K("mp-status"),Hr=K("mp-player-list"),Ys=K("mp-lobby-actions"),Ds=K("btn-mp-start"),yS=K("btn-mp-leave"),Zl=K("result-screen"),ws=K("result-headline"),lc=K("result-subtext"),SS=K("result-tbody"),uc=K("lap-splits-box"),Gr=K("btn-play-again"),Xf=K("btn-back-menu"),Qd=K("result-mp-wait");iS.textContent=String(et.totalLaps);const fe=new Hx,Ze=new Zx;function Jl(){const i=fe.isMuted(),e=Math.round(fe.getVolume()*100);pl.textContent=i||e===0?"🔇":e<45?"🔉":"🔊",es.value=String(i?0:e);const t=Ze.getPrimaryLabel("mute");Qo.textContent=i||e===0?`🔇 已靜音 [${t}]`:`🔊 音效 [${t}]`}function ha(){fe.unlock(),fe.toggleMute(),Jl(),fe.isMuted()||fe.playUiClick()}pl.addEventListener("click",()=>{ha(),pl.blur()});Qo.addEventListener("click",()=>{ha(),Qo.blur()});es.addEventListener("input",()=>{fe.unlock(),fe.setVolume(Number(es.value)/100),Jl()});es.addEventListener("change",()=>es.blur());es.addEventListener("pointerup",()=>es.blur());Jl();const Ql=()=>fe.unlock();window.addEventListener("pointerdown",Ql,{passive:!0});window.addEventListener("touchstart",Ql,{passive:!0});window.addEventListener("keydown",Ql,{passive:!0});const $f=K("btn-touch-mode"),MS=K("touch-mode-text"),eh=K("btn-fullscreen"),Di=new ky({root:K("touch-controls"),steerPad:K("touch-steer-pad"),btnSteerLeft:K("touch-steer-left"),btnSteerRight:K("touch-steer-right"),sliderTrack:K("touch-slider-track"),sliderKnob:K("touch-slider-knob"),btnGas:K("touch-btn-gas"),btnBrake:K("touch-btn-brake"),btnDrift:K("touch-btn-drift"),btnNitro:K("touch-btn-nitro"),btnToggleStyle:K("btn-touch-steer-style"),btnToggleAutoGas:K("btn-touch-autogas")},()=>fe.unlock());function qf(){const i=Di.prefs.displayMode,e=Di.isEnabled(),t=i==="auto"?e?"觸控：自動(開)":"觸控：自動":i==="on"?"觸控：開啟":"觸控：關閉";MS.textContent=t,$f.classList.toggle("active",e),document.body.classList.toggle("touch-active",e)}$f.addEventListener("click",()=>{fe.unlock(),fe.playUiClick(),Di.cycleDisplayMode(),qf()});qf();typeof document.documentElement.requestFullscreen!="function"?eh.style.display="none":eh.addEventListener("click",()=>{fe.unlock(),fe.playUiClick(),document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>{})});const Qn=kx();let ni=(Qn==null?void 0:Qn.vehicleId)??"formula",Ii=(Qn==null?void 0:Qn.paintId)??"azure",xt=(Qn==null?void 0:Qn.mods)??qr(),mn="silver",eu="normal",os="standard",tu=et.defaultAiCount,gl=Zo,Jt="ai",yt="menu",Tr="normal",Yn="standard",yr=3,_l=4,Sr=0,Er=0,Mr=0,gi=.55,Is=0,yi=0,Cr=0,vl=!1,vt=null,_t=[],te=null;function bS(){Fx({vehicleId:ni,paintId:Ii,mods:xt})}const an=new px;an.background=new Ke(14478071);an.fog=new oa(14478071,260,980);const Ki=60,kt=new dn(Ki,window.innerWidth/window.innerHeight,.5,1500),si=new fx({antialias:!0,powerPreference:"high-performance"});si.setPixelRatio(Math.min(window.devicePixelRatio||1,zf()?1.35:1.5));si.setSize(window.innerWidth,window.innerHeight);si.outputColorSpace=Tt;si.toneMapping=fh;si.toneMappingExposure=1.06;Vy.appendChild(si.domElement);let Yr=!1,xl=0;si.domElement.addEventListener("pointerdown",i=>{yt==="menu"&&(Yr=!0,xl=i.clientX,Is=2.6)});window.addEventListener("pointermove",i=>{if(!Yr||yt!=="menu")return;const e=i.clientX-xl;xl=i.clientX,gi-=e*.0085,Is=2.6});window.addEventListener("pointerup",()=>{Yr=!1});window.addEventListener("pointercancel",()=>{Yr=!1});const Ar=new xx(16777215,10138572,1);Ar.position.set(0,220,0);an.add(Ar);const wr=new qh(16776437,1.15);wr.position.set(220,300,150);an.add(wr);const Si=new qh(9684477,.42);Si.position.set(-200,120,-220);an.add(Si);const Rr=new Gx(an);function nu(){const i=window.innerWidth,e=window.innerHeight;i<=0||e<=0||(kt.aspect=i/e,kt.updateProjectionMatrix(),si.setSize(i,e))}window.addEventListener("resize",nu);window.addEventListener("orientationchange",()=>{window.setTimeout(nu,120)});var uh;(uh=window.visualViewport)==null||uh.addEventListener("resize",nu);const $n=new Set,th=K("btn-open-keybinds"),nh=K("btn-open-keybinds-inline"),Vr=K("keybinds-modal"),TS=K("btn-kb-close"),ea=K("kb-list"),ih=K("kb-live-status"),ES=K("hud-drift-key-label"),CS=K("hud-nitro-key-label"),AS=K("quick-keys-strip"),wS=K("manual-kb-throttle"),RS=K("manual-kb-brake"),PS=K("manual-kb-steer"),LS=K("manual-kb-drift"),DS=K("manual-kb-nitro"),IS=K("manual-kb-misc");let er=!1,ct=null,Pr=null,dc=null;function fa(){$n.clear()}function sh(){return er||ct?{up:!1,down:!1,left:!1,right:!1,drift:!1,nitro:!1}:{up:Ze.isAnyKeyHeld("throttle",$n),down:Ze.isAnyKeyHeld("brake",$n),left:Ze.isAnyKeyHeld("left",$n),right:Ze.isAnyKeyHeld("right",$n),drift:Ze.isAnyKeyHeld("drift",$n),nitro:Ze.isAnyKeyHeld("nitro",$n)}}function Rs(i,e=""){const t=e?` class="${e}"`:"";return i.length===0?`<kbd${t}>未設定</kbd>`:i.map(n=>`<kbd${t}>${Qt(n)}</kbd>`).join(" ")}function js(){const i=Ze.getPrimaryLabel("drift"),e=Ze.getPrimaryLabel("nitro"),t=Ze.getPrimaryLabel("mute"),n=Ze.getPrimaryLabel("restart"),s=`${Ze.getPrimaryLabel("throttle")}${Ze.getPrimaryLabel("left")}${Ze.getPrimaryLabel("brake")}${Ze.getPrimaryLabel("right")}`;ES.textContent=`甩尾集氣（${i} / B）`,CS.textContent=`氮氣加速（${e} / Y）`;const r=fe.isMuted()||fe.getVolume()<=.01;Qo.textContent=r?`🔇 已靜音 [${t}]`:`🔊 音效 [${t}]`,AS.innerHTML=`
    <span><kbd>${Qt(s)}</kbd> 駕駛</span>
    <span><kbd class="k-gold">${Qt(i)}</kbd> 甩尾</span>
    <span><kbd class="k-nitro">${Qt(e)}</kbd> 氮氣</span>
    <span><kbd>${Qt(n)}</kbd> 重開</span>
  `,wS.innerHTML=Rs(Ze.getAllLabels("throttle")),RS.innerHTML=Rs(Ze.getAllLabels("brake")),PS.innerHTML=Rs([...Ze.getAllLabels("left"),...Ze.getAllLabels("right")]),LS.innerHTML=Rs(Ze.getAllLabels("drift"),"k-gold"),DS.innerHTML=Rs(Ze.getAllLabels("nitro"),"k-nitro"),IS.innerHTML=Rs([...Ze.getAllLabels("mute"),...Ze.getAllLabels("restart")])}function Zt(i,e="normal",t=!1){if(ih.className=`kb-live-status${e==="ok"?" ok":e==="warn"?" warn":""}`,ih.innerHTML=`<span>${Qt(i)}</span>${t?'<button id="btn-kb-clear-slot" class="mini-btn" type="button">清除此格鍵位</button>':""}`,t){const n=document.getElementById("btn-kb-clear-slot");n==null||n.addEventListener("click",s=>{if(s.stopPropagation(),!ct)return;const r=Ze.clearSlot(ct.action,ct.slot);ct=null,r?(fe.playUiClick(),Zt("已清除該鍵位（每個動作會自動保留至少 1 個有效按鍵）","ok")):Zt("無法清除最後一個鍵位，請改綁其他按鍵或先設定其他格！","warn"),ts(),js()})}}function US(i,e){const n=Ze.bindings[i].indexOf(e);if(n<0)return;const s=ea.querySelector(`[data-kb-action="${i}"][data-kb-slot="${n}"]`);s&&(ea.querySelectorAll(".kb-slot-btn.flash-hit").forEach(r=>r.classList.remove("flash-hit")),s.classList.add("flash-hit"),dc!=null&&window.clearTimeout(dc),dc=window.setTimeout(()=>s.classList.remove("flash-hit"),420))}const rh=["主","副","備"];function ts(){ea.innerHTML=bi.map(i=>{const e=Ze.bindings[i.key],t=[0,1,2].map(n=>{const s=e[n],r=(ct==null?void 0:ct.action)===i.key&&(ct==null?void 0:ct.slot)===n,o=r?"請按鍵盤...":`${rh[n]}：${ji(s)}`;return`
          <button
            type="button"
            class="kb-slot-btn ${r?"listening":s?"":"empty"}"
            data-kb-action="${i.key}"
            data-kb-slot="${n}"
            title="左鍵點擊改鍵；右鍵快速清除"
          >${Qt(o)}</button>
        `}).join("");return`
      <div class="kb-row">
        <div>
          <div class="kb-name">${i.label}</div>
          <div class="kb-desc">${i.desc}</div>
        </div>
        ${t}
      </div>
    `}).join(""),ea.querySelectorAll("[data-kb-action]").forEach(i=>{i.addEventListener("click",()=>{i.blur(),fe.playUiClick();const e=i.dataset.kbAction,t=Math.min(2,Math.max(0,Number(i.dataset.kbSlot)||0));if((ct==null?void 0:ct.action)===e&&(ct==null?void 0:ct.slot)===t)ct=null,Zt("已取消改鍵，直接按鍵盤任一鍵可測試訊號。");else{ct={action:e,slot:t};const n=bi.find(r=>r.key===e),s=Ze.getActiveKeys(e).length>1&&Ze.bindings[e][t]!=="";Zt(`正在為「${(n==null?void 0:n.label)??e}（${rh[t]}鍵）」偵測按鍵，請直接按下鍵盤（ESC 取消）...`,"normal",s)}ts()}),i.addEventListener("contextmenu",e=>{e.preventDefault(),i.blur();const t=i.dataset.kbAction,n=Math.min(2,Math.max(0,Number(i.dataset.kbSlot)||0));ct=null,Ze.clearSlot(t,n)?(fe.playUiClick(),Zt("已右鍵清除該鍵位。","ok"),ts(),js()):Zt("每個動作至少需保留 1 個鍵位。","warn")})})}function Yf(){fe.unlock(),fe.playUiClick(),fa(),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),ct=null,er=!0,Vr.style.display="flex",Zt("即時按鍵測試：在此視窗直接按任意鍵，即可驗證瀏覽器收到的鍵碼與對應動作"),ts()}function iu(){fe.playUiClick(),ct=null,Pr=null,er=!1,Vr.style.display="none"}th.addEventListener("click",()=>{th.blur(),Yf()});nh.addEventListener("click",()=>{nh.blur(),Yf()});TS.addEventListener("click",iu);Vr.addEventListener("click",i=>{i.target===Vr&&iu()});Vr.querySelectorAll("[data-kbpreset]").forEach(i=>{i.addEventListener("click",()=>{var e;i.blur(),fe.playUiClick(),ct=null,Ze.applyPreset(i.dataset.kbpreset),Zt(`已套用預設配置「${((e=i.textContent)==null?void 0:e.trim())??""}」並自動存檔！`,"ok"),ts(),js()})});js();const NS=new Set(["text","search","email","password","url","tel","number"]);function jf(i){var n;const e=i.target??document.activeElement;if(!e)return!1;if(e.isContentEditable)return!0;const t=((n=e.tagName)==null?void 0:n.toUpperCase())??"";if(t==="TEXTAREA")return!0;if(t==="INPUT"){const s=(e.type||"text").toLowerCase();return NS.has(s)}return!1}window.addEventListener("keydown",i=>{const e=Kh(i);if(ct){if(i.preventDefault(),i.stopPropagation(),!e){Zt("未能辨識該按鍵，請換另一個鍵再試一次。","warn");return}if(Pr=e,e==="Escape"){ct=null,Zt("已取消改鍵。"),ts();return}const t=bi.find(s=>s.key===ct.action);Ze.setBinding(ct.action,ct.slot,e),fe.playUpgradeWrench();const n=Kx(e);n?Zt(`已綁定「${(t==null?void 0:t.label)??""}」為 ${ji(e)}（${e}）。${n}`,"warn"):Zt(`已成功綁定「${(t==null?void 0:t.label)??""}」→ ${ji(e)}（${e}）！`,"ok"),ct=null,ts(),js();return}if(er){if(e==="Escape"){i.preventDefault(),iu();return}if(e){i.preventDefault();const t=Ze.findActionForCode(e);if(t){const n=bi.find(s=>s.key===t);Zt(`偵測到按鍵：${ji(e)}（${e}）→ 對應「${(n==null?void 0:n.label)??t}」`,"ok"),US(t,e)}else Zt(`偵測到按鍵：${ji(e)}（${e}）→ 目前尚未綁定任何動作`)}return}if(ns){e==="Escape"&&(i.preventDefault(),cu());return}if(e&&!jf(i)){if(Ze.shouldPreventDefault(e)&&(i.preventDefault(),(e==="Space"||e==="Enter"||e==="NumpadEnter")&&document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur()),!i.repeat&&Ze.matches("mute",e)){ha(),js();return}if(!i.repeat&&Ze.matches("restart",e)&&(yt==="racing"||yt==="countdown"||yt==="finished")){Jt==="ai"?ma():Jt==="mp"&&it.active&&it.isHost&&yt==="finished"?it.hostStartRace(mn,os):Jt==="mp"&&Ui("多人連線進行中無法單獨重開，請等完賽由房主重開。",2.4);return}$n.add(e)}},{capture:!0,passive:!1});window.addEventListener("keyup",i=>{const e=Kh(i);if(Pr&&e===Pr){i.preventDefault(),i.stopPropagation(),Pr=null;return}e&&($n.delete(e),!jf(i)&&!er&&(e==="AltLeft"||e==="AltRight")&&Ze.findActionForCode(e)!==null&&i.preventDefault())},{capture:!0,passive:!1});window.addEventListener("blur",fa);document.addEventListener("visibilitychange",()=>{document.hidden&&fa()});const kS=new U(0,1,0),Wn=new U(0,10,60),Xn=new U(0,2,20);let qn=0;function jr(i){const e=Tx(i);vt&&an.remove(vt.worldGroup),vt=Ny(e),an.add(vt.worldGroup),an.background=new Ke(e.skyColor),an.fog=new oa(e.skyColor,e.fogNear,e.fogFar),e.sceneryTheme==="neon"?(Ar.intensity=.78,wr.intensity=.85,Si.color.setHex(16007006),Si.intensity=.55):e.sceneryTheme==="canyon"?(Ar.intensity=.95,wr.intensity=1.2,Si.color.setHex(16628340),Si.intensity=.45):(Ar.intensity=1,wr.intensity=1.15,Si.color.setHex(9684477),Si.intensity=.42),Ky.textContent=e.name,Qy.textContent=e.name}function su(){for(const i of _t)an.remove(i.visual.root);_t=[],te=null}function FS(i,e,t){const n=Math.min(4,t),s=Math.floor(e/n),r=e%n,o=Math.min(n,t-s*n),c=(1-(15+s*11.5)/i.length)%1,l=i.curve.getPointAt(c),u=i.curve.getTangentAt(c).setY(0).normalize(),d=new U().crossVectors(u,kS).normalize(),h=Math.atan2(-u.x,-u.z),f=6.6,g=(o-1)/2,_=(r-g)*f;return{x:l.x+d.x*_,z:l.z+d.z*_,yaw:h,u:c,lateralOffset:_}}function OS(i,e,t,n){const s=qr(),r=["stock","gt","ducktail","gt"],o=["stock","street","widebody","street"],a=["five","mesh","aero"],c=["dual","quad","center"];s.visual.spoiler=r[i%r.length],s.visual.bodyKit=o[i%o.length],s.visual.rimStyle=a[i%a.length],s.visual.rimColor=e,s.visual.exhaust=c[i%c.length],s.visual.underglow=i%3===0?"cyan":"none";const l=Xs[t]??Xs.normal,u=n.perf,d=t==="pro"?3:t==="hard"?2:t==="normal"?1:0,h=f=>ue(Math.max(d,Math.round(f*l.modScale)),0,3);return s.perf={engine:h(u.engine),drift:h(u.drift),tires:h(u.tires),nitro:h(u.nitro),weight:h(u.weight)},s}function ta(i){if(!vt)throw new Error("Track not loaded");const e=Vl(i.vehicleId),t=FS(vt,i.slotIndex,i.totalCount),n=i.type==="local"?null:i.name,s=Gy(e.id,i.theme,n,i.mods);an.add(s.root);const r=Math.floor(t.u*vt.samples.length)%vt.samples.length,o={id:i.id,name:i.name,type:i.type,vehicleDef:e,mods:Yh(i.mods),slotIndex:i.slotIndex,theme:i.theme,visual:s,x:t.x,z:t.z,lastCheckedX:t.x,lastCheckedZ:t.z,yaw:t.yaw,vx:0,vz:0,velYaw:t.yaw,slipAngle:0,speed:0,smoothSteer:0,roll:0,pitch:0,wheelSpin:0,frontWheelAngle:0,isBraking:!1,isDrifting:!1,driftDir:0,driftCharge:0,gripRecoveryTimer:0,boostTimer:0,boostTier:0,skidEmitTimer:0,nitro:60,isNitro:!1,nitroEmitTimer:0,wallHitCooldown:0,onCurb:!1,wrongWayTimer:0,hoverPhase:i.slotIndex*.9,lap:1,nextCheckpoint:1,completedCheckpoints:0,progressScore:0,finished:!1,finishTime:null,lapStartTime:0,lapTimes:[],lastTrackIdx:r,aiSpeedScale:i.aiSpeedScale,aiBaseLane:ue(t.lateralOffset*.78,-9.8,9.8),aiLaneFreq:.3+i.slotIndex%5*.08,aiLaneTimer:0,netTargetX:t.x,netTargetZ:t.z,netTargetYaw:t.yaw,netTargetSpeed:0,netTargetBoostTier:0,netTargetNitro:!1,disconnected:!1};return br(o,0),o}function br(i,e){i.visual.root.position.set(i.x,0,i.z),i.visual.root.rotation.y=i.yaw,i.visual.bodyGroup.rotation.z=i.roll,i.visual.bodyGroup.rotation.x=i.pitch;for(const o of i.visual.frontWheelPivots)o.rotation.y=i.frontWheelAngle;for(const o of i.visual.wheelSpinMeshes)o.rotation.x=-i.wheelSpin;if(i.visual.underglowMode==="rainbow"&&i.visual.underglowMats.length>0){const o=(e*.22+i.hoverPhase*.1)%1;for(const a of i.visual.underglowMats)a.color.setHSL(o,.95,.58)}i.isBraking?i.visual.taillightMat.color.setHex(16719390):i.isDrifting?i.visual.taillightMat.color.setHex(i.driftCharge>=Ws?16638023:16347926):i.visual.taillightMat.color.setHex(10033947);const t=yt==="menu"&&i.type==="local"&&yi>0,n=i.isNitro||i.netTargetNitro,s=i.boostTimer>0||i.netTargetBoostTier>0||t,r=t?2:i.boostTimer>0?i.boostTier:i.netTargetBoostTier;if(n){i.visual.boostFlameMat.color.setHex(12616956);const o=2.25+Math.sin(e*44+i.hoverPhase)*.28;for(const a of i.visual.boostFlames)a.visible=!0,a.scale.set(1.38,o,1.38),a.position.z=a.userData.baseZ+o*.56}else if(s){i.visual.boostFlameMat.color.setHex(r>=2?16638023:3718648);const o=(r>=2?1.8:1.35)+Math.sin(e*36+i.hoverPhase)*.2;for(const a of i.visual.boostFlames)a.visible=!0,a.scale.set(r>=2?1.22:1,o,r>=2?1.22:1),a.position.z=a.userData.baseZ+o*.55}else for(const o of i.visual.boostFlames)o.visible=!1;if(i.visual.labelSprite&&te){const o=Math.hypot(i.x-te.x,i.z-te.z);i.visual.labelSprite.visible=yt!=="menu"&&o<105}}function BS(i){const e=i.perf;return e.engine+e.drift+e.tires+e.nitro+e.weight}function pa(){(!vt||vt.mapDef.id!==mn)&&jr(mn),su();const i=ta({id:"showroom-hero",name:"你",type:"local",vehicleId:ni,theme:ca(Ii),mods:xt,slotIndex:0,totalCount:1,aiSpeedScale:1});_t.push(i),te=i,zS()}function zS(){const i=Vl(ni),e=Ux(i,xt),t=BS(xt);Zy.textContent=i.name,Jy.textContent=t>0?`已改裝 Lv.${t} ›`:"改裝車庫 ›",oS.textContent=i.enName,aS.textContent=i.name,cS.textContent=t>0?`改裝 Lv.${t} / 15`:i.tag,lS.style.width=`${e.speed}%`,uS.style.width=`${e.accel}%`,dS.style.width=`${e.handling}%`,hS.style.width=`${e.drift}%`,fS.textContent=String(e.speed),pS.textContent=String(e.accel),mS.textContent=String(e.handling),gS.textContent=String(e.drift)}function HS(){if(!te)return;qn=te.yaw;const i=-Math.sin(qn),e=-Math.cos(qn);Wn.set(te.x-i*17.2,8,te.z-e*17.2),Xn.set(te.x+i*22,1.8,te.z+e*22),kt.position.copy(Wn),kt.lookAt(Xn),kt.fov=Ki,kt.updateProjectionMatrix()}function hc(i,e){if(!te)return;const t=te.speed>6?Fr(te.velYaw,te.yaw,.18):te.yaw;qn=Fr(qn,t,1-Math.exp(-5.4*i));const n=-Math.sin(qn),s=-Math.cos(qn),r=Math.cos(qn),o=-Math.sin(qn),a=ti[Yn]??ti.standard,c=et.maxSpeed*a.speedMult,l=ue(Math.abs(te.speed)/(c||1),0,1.4),u=te.isNitro?1.8:te.boostTimer>0?1:0,d=16.2+l*2.5+u,h=7.7+Math.min(l,1.2)*1,f=te.x-n*d,g=te.z-s*d,_=1-Math.exp(-8.5*i);Wn.x+=(f-Wn.x)*_,Wn.y+=(h-Wn.y)*_,Wn.z+=(g-Wn.z)*_;const p=-(te.isDrifting?te.driftDir*.85:e)*4.8*Math.min(l,1),T=te.x+n*23+r*p,b=te.z+s*23+o*p,x=1-Math.exp(-9.2*i);Xn.x+=(T-Xn.x)*x,Xn.y+=(1.8-Xn.y)*x,Xn.z+=(b-Xn.z)*x;let R=Ki;te.isNitro?R=Ki+8.5:te.boostTimer>0&&(R=te.boostTier>=2?Ki+6.5:Ki+4.5),Math.abs(kt.fov-R)>.05&&(kt.fov+=(R-kt.fov)*(1-Math.exp(-6.5*i)),kt.updateProjectionMatrix()),kt.position.copy(Wn),kt.lookAt(Xn)}function Ui(i,e=2.8){Jo.textContent=i,Jo.style.display="block",Cr=e}const it=new Ty({onStatus:i=>{Kl.textContent=i,yt!=="menu"&&Ui(i,3.2)},onRoomCreated:i=>{xS.textContent=i,zr.style.display="flex",qs.style.display="none",Ys.style.display="flex"},onRosterChange:(i,e,t,n)=>{if(Hr.innerHTML=i.map((s,r)=>{const o=ca(s.paintId),a=Vl(s.vehicleId).name,c=r===0?"（房主）":"",l=s.id===t?" ← 你":"";return`<li><span class="color-dot" style="background:${o.css};"></span>${r+1}. ${Qt(s.name)}${c} · ${Qt(a)}${l}</li>`}).join(""),$s.style.display=e?"block":"none",e){Ds.style.display="block";const s=i.length>=2;Ds.disabled=!s,Ds.textContent=s?`開始連線比賽（目前 ${i.length} / ${n} 人）`:`開始連線比賽（需至少 2 人 · 上限 ${n} 人）`}else Ds.style.display="none"},onDisconnectedToMenu:()=>{zr.style.display="none",Ys.style.display="none",qs.style.display="flex",$s.style.display="block",Hr.innerHTML=""},onStartRace:(i,e,t)=>{GS(i,e,t)},onRemoteState:(i,e)=>{const t=_t.find(n=>n.id===i);!t||t.type!=="remote"||(t.netTargetX=e.x,t.netTargetZ=e.z,t.netTargetYaw=e.yaw,t.netTargetSpeed=e.speed||0,t.netTargetBoostTier=e.boostTier||0,t.netTargetNitro=!!e.isNitro,t.lap=e.lap||t.lap,t.completedCheckpoints=e.completedCheckpoints??t.completedCheckpoints,t.progressScore=e.progressScore??t.progressScore,e.finished&&!t.finished&&e.finishTime!=null&&oh(i,e.finishTime))},onRemoteFinish:(i,e)=>{oh(i,e)},onPeerLeftDuringRace:i=>{const e=_t.find(t=>t.id===i);e&&(e.disconnected=!0,Ui(`${e.name} 已離線`,2.5),yt==="finished"&&ga())},isInMenu:()=>yt==="menu"});function oh(i,e){const t=_t.find(n=>n.id===i);!t||t.finished||(t.finished=!0,t.finishTime=e,t.progressScore=1e6-e*100,yt==="racing"&&i!==it.myId?Ui(`${t.name} 已衝線（${vi(e)}）！`,3.2):yt==="finished"&&ga())}function ma(){fe.unlock(),fe.playUiClick(),it.leave(),zr.style.display="none",Ys.style.display="none",qs.style.display="flex",$s.style.display="block",Hr.innerHTML="",Jt="ai",Tr=eu,Yn=os,(!vt||vt.mapDef.id!==mn)&&jr(mn),su();const i=tu,e=i+1,t=i>=6?Math.min(5,e-1):0,n=Xs[Tr];let s=0;for(let r=0;r<e;r++)if(r===t){const o=ta({id:"local",name:"你",type:"local",vehicleId:ni,theme:ca(Ii),mods:xt,slotIndex:r,totalCount:e,aiSpeedScale:1});_t.push(o),te=o}else{const o=i>1?((i-1-s)/(i-1)-.35)*.08:.02,a=ue(n.aiRatio+o,.72,1.15),c=kr[(s+1)%kr.length].id,l=_d[s%_d.length],u=ta({id:`ai-${s+1}`,name:vd[s%vd.length],type:"ai",vehicleId:c,theme:l,mods:OS(s,l.css,Tr,xt),slotIndex:r,totalCount:e,aiSpeedScale:a});_t.push(u),s++}Kf()}function GS(i,e,t){fe.unlock(),Jt="mp",Yn=t,(!vt||vt.mapDef.id!==e)&&jr(e),su();const n=i.length;i.forEach((s,r)=>{const o=s.id===it.myId,a=ta({id:s.id,name:o?`${s.name}（你）`:s.name,type:o?"local":"remote",vehicleId:s.vehicleId,theme:ca(s.paintId),mods:o?xt:Yo(s.mods),slotIndex:r,totalCount:n,aiSpeedScale:1});_t.push(a),o&&(te=a)}),Kf()}function Kf(){fa(),Di.setRaceVisible(!0),Rr.clear(),it.resetSyncTimer(),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),yt="countdown",yr=3,_l=4,Sr=0,Er=0,Mr=0,Cr=0,vl=!1,Vf.style.display="none",Zl.style.display="none",jl.style.display="block",Hf.style.display="none",Jo.style.display="none",da.style.display="flex",xr.textContent="3",Zf(),vt&&Zh(Gf,Br.width,Br.height,vt,_t,te),HS()}function VS(){fe.playUiClick(),fe.silenceContinuous(),Di.setRaceVisible(!1),it.leave(),zr.style.display="none",Ys.style.display="none",qs.style.display="flex",$s.style.display="block",Hr.innerHTML="",Rr.clear(),yt="menu",jl.style.display="none",da.style.display="none",Zl.style.display="none",Vf.style.display="flex",kt.fov=Ki,kt.updateProjectionMatrix(),pa()}function ru(){return[..._t].sort((i,e)=>i.finished&&e.finished?(i.finishTime??0)-(e.finishTime??0):i.finished?-1:e.finished?1:e.progressScore-i.progressScore)}function Zf(){if(!te)return;const i=Math.min(te.lap,et.totalLaps);Wy.textContent=`${i} / ${et.totalLaps}`;const t=ru().findIndex(l=>l.id===te.id)+1;Xy.textContent=`${t} / ${_t.length}`,$y.textContent=vi(Er);const n=Math.round(Math.abs(te.speed)*bx);qy.textContent=String(n);const s=ti[Yn],r=la(te.mods).speedMult,o=et.maxSpeed*s.speedMult*te.vehicleDef.speedMult*r;if(jy.style.width=`${ue(Math.abs(te.speed)/(o||1)*100,0,100).toFixed(1)}%`,te.boostTimer>0){const l=te.boostTier>=2?1.3:.82;mi.style.width=`${ue(te.boostTimer/l*100,0,100).toFixed(0)}%`,mi.style.background=te.boostTier>=2?"#fde047":"#38bdf8",An.textContent=te.boostTier>=2?"金焰衝刺！":"藍焰加速！",An.className="badge-boost"}else if(te.isDrifting){const l=Math.round(Math.abs(te.slipAngle)*180/Math.PI);mi.style.width=`${ue(te.driftCharge/Ws*100,0,100).toFixed(0)}%`,te.driftCharge>=Ws?(mi.style.background="#fde047",An.textContent=`${l}° 金焰就緒！`,An.className="badge-tier2"):te.driftCharge>=qo?(mi.style.background="#38bdf8",An.textContent=`${l}° 藍焰就緒！`,An.className="badge-tier1"):(mi.style.background="#e2e8f0",An.textContent=l>=8?`${l}° 甩尾中`:"甩尾蓄力中",An.className="badge-muted")}else mi.style.width="0%",mi.style.background="#64748b",An.textContent="待命",An.className="badge-muted";const a=ue(te.nitro,0,100);wo.style.width=`${a.toFixed(0)}%`,te.isNitro?(As.textContent="氮氣噴射中！",As.className="badge-nitro active",wo.style.background="linear-gradient(90deg, #38bdf8 0%, #c084fc 55%, #fde047 100%)"):a>=99?(As.textContent="MAX 100%",As.className="badge-nitro active",wo.style.background="linear-gradient(90deg, #38bdf8 0%, #818cf8 55%, #c084fc 100%)"):(As.textContent=`${Math.round(a)}%`,As.className="badge-nitro",wo.style.background="linear-gradient(90deg, #38bdf8 0%, #818cf8 55%, #c084fc 100%)");const c=te.finished?Dn:te.nextCheckpoint===0?Dn-1:te.nextCheckpoint-1;Yy.textContent=`${c} / ${Dn}`,Hf.style.display=yt==="racing"&&te.wrongWayTimer>.65?"block":"none"}function WS(){yt="finished",Di.setRaceVisible(!1),fe.silenceContinuous(),jl.style.display="none",da.style.display="none",Zl.style.display="flex";const e=ru()[0],t=!!(te&&e&&e.id===te.id&&te.finished);fe.playFinish(t),ga()}function ga(){if(!te||!vt)return;const i=ru(),e=i.findIndex(s=>s.id===te.id)+1,t=i[0];t&&t.id===te.id&&te.finished?(ws.textContent="恭喜奪冠！第 1 名！",ws.className="result-headline win",lc.textContent=`你在「${vt.mapDef.name}」以 ${vi(te.finishTime)} 擊敗 ${_t.length-1} 位對手！`):te.finished?(ws.textContent=`第 ${e} 名完賽！`,ws.className=e<=3?"result-headline win":"result-headline lose",lc.textContent=`冠軍是 ${t.name}（${vi(t.finishTime)}），你的完賽時間：${vi(te.finishTime)}。`):(ws.textContent="比賽結束！",ws.className="result-headline lose",lc.textContent=`${t.name} 已率先完賽（${vi(t.finishTime)}）。`),SS.innerHTML=i.map((s,r)=>{const o=s.id===te.id;let a="";return s.finished?a=vi(s.finishTime):s.disconnected?a="已離線":a=`進行中（第 ${Math.min(s.lap,et.totalLaps)} / ${et.totalLaps} 圈）`,`
        <tr class="${o?"is-me":""}">
          <td><strong>第 ${r+1} 名</strong></td>
          <td><span class="color-dot" style="background:${s.theme.css}; margin-right:8px; vertical-align:middle;"></span>${Qt(s.name)}</td>
          <td>${Qt(s.vehicleDef.name)}</td>
          <td style="font-variant-numeric: tabular-nums;">${a}</td>
        </tr>
      `}).join(""),te.lapTimes.length>0?(uc.style.display="flex",uc.innerHTML=te.lapTimes.map((s,r)=>`<span>第 ${r+1} 圈：<strong>${vi(s)}</strong></span>`).join("")):uc.style.display="none",Jt==="mp"&&!it.isHost?(Gr.style.display="none",Qd.style.display="block"):(Gr.style.display="flex",Qd.style.display="none")}function Kr(i){document.querySelectorAll(".nav-tab").forEach(e=>{e.classList.toggle("active",e.dataset.tab===i)}),document.querySelectorAll(".tab-pane").forEach(e=>{e.classList.toggle("active",e.dataset.pane===i)})}function XS(i){document.querySelectorAll(".subtab-btn").forEach(e=>{e.classList.toggle("active",e.dataset.gsub===i)}),document.querySelectorAll(".gsub-pane").forEach(e=>{e.classList.toggle("active",e.dataset.gpane===i)})}document.querySelectorAll(".nav-tab").forEach(i=>{i.addEventListener("click",()=>{fe.playUiClick(),Kr(i.dataset.tab||"race")})});document.querySelectorAll(".subtab-btn").forEach(i=>{i.addEventListener("click",()=>{fe.playUiClick(),XS(i.dataset.gsub||"base")})});eS.addEventListener("click",()=>{fe.playUiClick(),Kr("garage")});tS.addEventListener("click",()=>{fe.playUiClick(),Kr("tracks")});function ou(){yi=.72,fe.playGarageRev(xt.visual.engineTone,xt.perf.engine)}nS.addEventListener("click",ou);function un(i=!1){bS(),pa(),it.updateMyLoadout(ni,Ii,xt),i?ou():fe.playUpgradeWrench()}function _a(){const i=Xs[eu].label,e=ti[os].label;rS.textContent=`${tu} 台電腦 · ${i} · ${e} · ${et.totalLaps} 圈`}function Jf(){Wd.innerHTML=kr.map(i=>`
    <button type="button" class="choice-card ${i.id===ni?"selected":""}" data-vehicle="${i.id}">
      <div>
        <div class="choice-name">${i.name}</div>
        <div class="choice-tag">${i.tag}</div>
        <div class="choice-desc">${i.desc}</div>
      </div>
    </button>
  `).join(""),Wd.querySelectorAll("[data-vehicle]").forEach(i=>{i.addEventListener("click",()=>{ni=i.dataset.vehicle,Jf(),un(!1)})})}function Qf(){Xd.innerHTML=il.map(i=>`
    <button type="button" class="paint-swatch ${i.id===Ii?"selected":""}" data-paint="${i.id}">
      <span class="swatch-dot" style="background:${i.css};"></span>
      <span>${i.name}</span>
    </button>
  `).join(""),Xd.querySelectorAll("[data-paint]").forEach(i=>{i.addEventListener("click",()=>{Ii=i.dataset.paint||"azure",Qf(),un(!1)})})}function wn(){const i=xt.visual;Gn.innerHTML=`
    <div class="mod-group">
      <div class="mod-group-title">尾翼樣式</div>
      <div class="mod-pill-grid">
        ${Ex.map(e=>`<button type="button" class="mod-pill ${i.spoiler===e.id?"selected":""}" data-spoiler="${e.id}">${e.label}</button>`).join("")}
      </div>
    </div>

    <div class="mod-group">
      <div class="mod-group-title">空力寬體套件</div>
      <div class="mod-pill-grid">
        ${Cx.map(e=>`<button type="button" class="mod-pill ${i.bodyKit===e.id?"selected":""}" data-bodykit="${e.id}">${e.label}</button>`).join("")}
      </div>
    </div>

    <div class="mod-group">
      <div class="mod-group-title">懸吊姿態 ／ 外八傾角</div>
      <div class="mod-pill-grid">
        ${Px.map(e=>`<button type="button" class="mod-pill ${i.stance===e.id?"selected":""}" data-stance="${e.id}">${e.label}</button>`).join("")}
      </div>
    </div>

    <div class="mod-group">
      <div class="mod-group-title">輪框樣式與配色</div>
      <div class="mod-pill-grid" style="margin-bottom:8px;">
        ${Ax.map(e=>`<button type="button" class="mod-pill ${i.rimStyle===e.id?"selected":""}" data-rimstyle="${e.id}">${e.label}</button>`).join("")}
      </div>
      <div class="mod-pill-grid">
        ${wx.map(e=>`<button type="button" class="mod-pill ${i.rimColor.toLowerCase()===e.id.toLowerCase()?"selected":""}" data-rimcolor="${e.id}"><span class="mini-dot" style="background:${e.css};"></span>${e.label}</button>`).join("")}
      </div>
    </div>

    <div class="mod-group">
      <div class="mod-group-title">車底霓虹燈</div>
      <div class="mod-pill-grid">
        ${Rx.map(e=>`<button type="button" class="mod-pill ${i.underglow===e.id?"selected":""}" data-underglow="${e.id}"><span class="mini-dot" style="background:${e.css};"></span>${e.label}</button>`).join("")}
      </div>
    </div>

    <div class="mod-group">
      <div class="mod-group-title">排氣尾管與引擎聲浪</div>
      <div class="mod-pill-grid" style="margin-bottom:8px;">
        ${Lx.map(e=>`<button type="button" class="mod-pill ${i.exhaust===e.id?"selected":""}" data-exhaust="${e.id}">${e.label}</button>`).join("")}
      </div>
      <div class="mod-pill-grid">
        ${Dx.map(e=>`<button type="button" class="mod-pill ${i.engineTone===e.id?"selected":""}" data-tone="${e.id}">🔊 ${e.label}</button>`).join("")}
      </div>
    </div>
  `,Gn.querySelectorAll("[data-spoiler]").forEach(e=>{e.addEventListener("click",()=>{xt.visual.spoiler=e.dataset.spoiler,wn(),un(!1)})}),Gn.querySelectorAll("[data-bodykit]").forEach(e=>{e.addEventListener("click",()=>{xt.visual.bodyKit=e.dataset.bodykit,wn(),un(!1)})}),Gn.querySelectorAll("[data-stance]").forEach(e=>{e.addEventListener("click",()=>{xt.visual.stance=e.dataset.stance,wn(),un(!1)})}),Gn.querySelectorAll("[data-rimstyle]").forEach(e=>{e.addEventListener("click",()=>{xt.visual.rimStyle=e.dataset.rimstyle,wn(),un(!1)})}),Gn.querySelectorAll("[data-rimcolor]").forEach(e=>{e.addEventListener("click",()=>{xt.visual.rimColor=e.dataset.rimcolor||"#38bdf8",wn(),un(!1)})}),Gn.querySelectorAll("[data-underglow]").forEach(e=>{e.addEventListener("click",()=>{xt.visual.underglow=e.dataset.underglow,wn(),un(!1)})}),Gn.querySelectorAll("[data-exhaust]").forEach(e=>{e.addEventListener("click",()=>{xt.visual.exhaust=e.dataset.exhaust,wn(),un(!0)})}),Gn.querySelectorAll("[data-tone]").forEach(e=>{e.addEventListener("click",()=>{xt.visual.engineTone=e.dataset.tone,wn(),un(!0)})})}function yl(){$d.innerHTML=xd.map(i=>`<button type="button" class="preset-btn" data-preset="${i.id}">${i.label}</button>`).join(""),$d.querySelectorAll("[data-preset]").forEach(i=>{i.addEventListener("click",()=>{const e=xd.find(t=>t.id===i.dataset.preset);e&&(xt=Yh(e.mods),wn(),yl(),un(!0))})}),qd.innerHTML=Ix.map(i=>{const e=xt.perf[i.key];return`
      <div class="perf-card">
        <div class="perf-head">
          <span class="perf-name">${i.name}</span>
          <span class="perf-lv-badge ${e>=3?"max":""}">Lv.${e} · ${i.levels[e]}</span>
        </div>
        <div class="perf-desc">${i.desc}</div>
        <div class="perf-levels">
          ${i.levels.map((t,n)=>`
              <button type="button" class="lv-btn ${e===n?"selected":""}" data-pkey="${i.key}" data-plv="${n}">
                Lv.${n}<br />${t}
              </button>`).join("")}
        </div>
      </div>
    `}).join(""),qd.querySelectorAll("[data-pkey]").forEach(i=>{i.addEventListener("click",()=>{const e=i.dataset.pkey,t=Number(i.dataset.plv)||0;xt.perf[e]=ue(t,0,3),yl(),un(e==="engine")})})}function ep(){Yd.innerHTML=sl.map(i=>{const e="★".repeat(i.difficultyStars)+"☆".repeat(3-i.difficultyStars);return`
      <button type="button" class="choice-card ${i.id===mn?"selected":""}" data-map="${i.id}">
        <div>
          <div class="choice-name">${i.name}</div>
          <div class="choice-tag">${i.tag}<span class="stars">${e}</span></div>
          <div class="choice-desc">${i.desc}</div>
        </div>
        ${Jx(i)}
      </button>
    `}).join(""),Yd.querySelectorAll("[data-map]").forEach(i=>{i.addEventListener("click",()=>{fe.playUiClick(),mn=i.dataset.map,ep(),jr(mn),pa()})})}jd.querySelectorAll("[data-diff]").forEach(i=>{i.addEventListener("click",()=>{fe.playUiClick(),eu=i.dataset.diff,jd.querySelectorAll(".seg-btn").forEach(e=>e.classList.remove("selected")),i.classList.add("selected"),_a()})});Kd.querySelectorAll("[data-speed]").forEach(i=>{i.addEventListener("click",()=>{fe.playUiClick(),os=i.dataset.speed,Kd.querySelectorAll(".seg-btn").forEach(e=>e.classList.remove("selected")),i.classList.add("selected"),_a()})});Zd.querySelectorAll("[data-count]").forEach(i=>{i.addEventListener("click",()=>{fe.playUiClick(),tu=Number(i.dataset.count)||12,Zd.querySelectorAll(".seg-btn").forEach(e=>e.classList.remove("selected")),i.classList.add("selected"),_a()})});sS.addEventListener("click",ma);Jd.querySelectorAll("[data-mpmax]").forEach(i=>{i.addEventListener("click",()=>{i.blur(),fe.playUiClick(),gl=Number(i.dataset.mpmax)||Zo,Jd.querySelectorAll(".seg-btn").forEach(e=>e.classList.remove("selected")),i.classList.add("selected"),it.active&&it.isHost&&it.setMaxPlayers(gl)})});_S.addEventListener("click",()=>{fe.playUiClick();const i=Wf.value.trim()||"房主車手";it.createRoom(i,ni,Ii,xt,gl)});vS.addEventListener("click",()=>{fe.playUiClick();const i=Wf.value.trim()||"挑戰車手";qs.style.display="none",$s.style.display="none",Ys.style.display="flex",Ds.style.display="none",it.joinRoom(ml.value,i,ni,Ii,xt)});ac.addEventListener("click",()=>{var i;fe.playUiClick(),!(!it.roomCode||!((i=navigator.clipboard)!=null&&i.writeText))&&navigator.clipboard.writeText(it.roomCode).then(()=>{ac.textContent="已複製！",setTimeout(()=>{ac.textContent="複製代碼"},1400)}).catch(()=>{})});cc.addEventListener("click",()=>{var e;if(fe.playUiClick(),!it.roomCode||!((e=navigator.clipboard)!=null&&e.writeText))return;const i=new URL(window.location.href);i.searchParams.set("room",it.roomCode),navigator.clipboard.writeText(i.toString()).then(()=>{cc.textContent="已複製連結！",setTimeout(()=>{cc.textContent="複製邀請連結"},1600)}).catch(()=>{})});Ds.addEventListener("click",()=>{fe.playUiClick(),it.hostStartRace(mn,os)});yS.addEventListener("click",()=>{fe.playUiClick(),it.leave(),zr.style.display="none",Ys.style.display="none",qs.style.display="flex",$s.style.display="block",Hr.innerHTML="",Kl.textContent="已離開房間。"});Gr.addEventListener("click",()=>{Jt==="mp"&&it.active&&it.isHost?it.hostStartRace(mn,os):ma()});Xf.addEventListener("click",VS);(function(){try{const t=(new URLSearchParams(window.location.search).get("room")||"").trim().toUpperCase();t.length>=4&&(Kr("online"),ml.value=t.slice(0,6),Kl.textContent=`已自動填入邀請房號 ${ml.value}，填好暱稱按「加入房間」即可連線！`)}catch{}})();function ah(i){if(Jt!=="mp"||!it.active||!te)return;const e={id:te.id,x:te.x,z:te.z,yaw:te.yaw,speed:te.speed,boostTier:te.boostTimer>0?te.boostTier:0,isNitro:te.isNitro,lap:te.lap,completedCheckpoints:te.completedCheckpoints,progressScore:te.progressScore,finished:te.finished,finishTime:te.finishTime},t=_t.map(n=>({id:n.id,x:n.type==="remote"?n.netTargetX:n.x,z:n.type==="remote"?n.netTargetZ:n.z,yaw:n.type==="remote"?n.netTargetYaw:n.yaw,speed:n.type==="remote"?n.netTargetSpeed:n.speed,boostTier:n.type==="remote"?n.netTargetBoostTier:n.boostTimer>0?n.boostTier:0,isNitro:n.type==="remote"?n.netTargetNitro:n.isNitro,lap:n.lap,completedCheckpoints:n.completedCheckpoints,progressScore:n.progressScore,finished:n.finished,finishTime:n.finishTime}));it.tickSync(i,e,t)}const Vo=["race","garage","tracks","online","controls"];let rn=null;function au(){rn&&(rn.classList.remove("gp-focus"),rn=null)}window.addEventListener("pointermove",au,{passive:!0});function Ro(){const i=document.querySelector(".tab-pane.active");return i?Array.from(i.querySelectorAll("button:not(:disabled)")).filter(t=>t.offsetParent!==null):[]}function Po(i){au(),i&&(rn=i,rn.classList.add("gp-focus"),rn.scrollIntoView({block:"nearest",behavior:"smooth"}))}function $S(){const i=document.querySelector(".nav-tab.active"),e=(i==null?void 0:i.dataset.tab)||"race",t=Vo.indexOf(e);return t>=0?t:0}const qS=K("gamepad-pill"),YS=K("btn-open-gp-modal"),na=K("gamepad-modal"),jS=K("btn-gp-close"),Ei=K("gp-status-banner"),fc=K("gp-device-list"),KS=K("btn-gp-rescan"),ZS=K("btn-gp-rumble-test"),JS=K("gp-meter-steer"),QS=K("gp-meter-steer-txt"),eM=K("gp-meter-throttle"),tM=K("gp-meter-throttle-txt"),nM=K("gp-meter-brake"),iM=K("gp-meter-brake-txt"),sM=K("gp-flag-drift"),rM=K("gp-flag-nitro"),pc=K("gp-raw-readout"),tp=K("gp-preset-pills"),ch=K("gp-bind-grid"),Sl=K("gp-deadzone-slider"),np=K("gp-deadzone-val"),Ml=K("gp-sens-slider"),ip=K("gp-sens-val"),bl=K("btn-gp-toggle-rumble"),Tl=K("btn-gp-invert-steer");let ns=!1,$i=null,Zi="";const oM=[{key:"throttle",label:"油門加速"},{key:"brake",label:"煞車 / 倒車"},{key:"drift",label:"街頭甩尾"},{key:"nitro",label:"氮氣加速"}],qe=new jx({onConnectionChange:(i,e)=>{i?(Gd.classList.add("connected"),Vd.textContent=e||"手把已連線",fe.playUiClick(),yt!=="menu"&&Ui(`🎮 已連線手把：${e||"遊戲手把"}`,2.8)):(Gd.classList.remove("connected"),Vd.textContent="連接手把",au(),yt!=="menu"&&Ui("🎮 手把已斷線，可改用鍵盤繼續駕駛",2.8)),ns&&(Zi="",tr())}});function Tn(){const i=qe.settings;tp.querySelectorAll("[data-gppreset]").forEach(n=>{n.classList.toggle("selected",n.dataset.gppreset===i.preset)}),ch.innerHTML=oM.map(n=>{const s=$i===n.key,r=qx(i.bindings[n.key],i.preset);return`
      <div class="gp-bind-row">
        <div>
          <div class="gp-bind-name">${n.label}</div>
          <div class="gp-bind-val">${Qt(r)}</div>
        </div>
        <button type="button" class="gp-bind-btn ${s?"listening":""}" data-bind-action="${n.key}">
          ${s?"請按手把鍵...":"改鍵"}
        </button>
      </div>
    `}).join(""),ch.querySelectorAll("[data-bind-action]").forEach(n=>{n.addEventListener("click",()=>{const s=n.dataset.bindAction;if(!qe.connected){fe.playUiClick(),Ei.innerHTML="請先接上手把並<strong>按一下手把任意鍵</strong>讓瀏覽器偵測到，再點「改鍵」！";return}if($i===s){qe.cancelCaptureBinding(),$i=null,Tn();return}fe.playUiClick(),$i=s,Tn(),qe.startCaptureBinding(s).then(r=>{$i=null,r&&(fe.playUpgradeWrench(),qe.rumble(.25,.4,120,0,!0)),Tn()})})});const e=Math.round(i.deadzone*100);Sl.value=String(e),np.textContent=`${e}%`;const t=Math.round(i.sensitivity*100);Ml.value=String(t),ip.textContent=`${t}%`,bl.textContent=i.rumbleEnabled?"手把震動：開啟":"手把震動：關閉",bl.classList.toggle("selected",i.rumbleEnabled),Tl.textContent=i.invertSteer?"轉向方向：反轉":"轉向方向：標準",Tl.classList.toggle("selected",i.invertSteer)}function tr(){const i=qe.getDiagnostics();if(i.connected){Ei.classList.add("connected");const o=i.mapping==="steam-hid"?"Steam WebHID 直連（支援背鍵 LG/RG 與觸覺震動）":i.mapping==="standard"?"標準配置（即插即玩）":"原始 HID 模式（可點下方「改鍵」自訂）",a=i.mapping==="steam-hid"?"USB / 接收器直連":`槽位 #${(i.activeIndex??0)+1}`,c=i.hasRumble?"支援震動":"無震動馬達";Ei.innerHTML=`已連線：<strong>${Qt(i.activeLabel)}</strong>（${a} · ${o} · ${c}）`}else Ei.classList.remove("connected"),Ei.innerHTML="尚未偵測到手把：請先用 USB 或藍牙將手把連上裝置並<strong>按任意鍵</strong>喚醒；使用 <strong>Steam 手把</strong>（未開 Steam 時）可直接點下方「🔌 直連 Steam 手把」！";const e=i.devices.map(o=>`${o.index}:${o.active?1:0}:${o.label}`).join("|");e!==Zi&&(Zi=e,i.devices.length===0?fc.innerHTML="":(fc.innerHTML=i.devices.map(o=>`
          <button type="button" class="gp-device-btn ${o.active?"active":""}" data-gpdevice="${o.index}">
            ${o.mapping==="steam-hid"?"🔌":`#${o.index+1}`} ${Qt(o.label)}${o.active?" ✓ 使用中":""}
          </button>`).join(""),fc.querySelectorAll("[data-gpdevice]").forEach(o=>{o.addEventListener("click",()=>{fe.playUiClick(),qe.selectGamepad(Number(o.dataset.gpdevice)),Zi="",Tn(),tr()})})));const t=ue(50-i.steer*46,4,96);JS.style.left=`${t.toFixed(1)}%`;const n=Math.round(-i.steer*100);QS.textContent=n===0?"0%":n>0?`右 ${n}%`:`左 ${Math.abs(n)}%`;const s=Math.round(i.throttle*100);eM.style.width=`${s}%`,tM.textContent=`${s}%`;const r=Math.round(i.brake*100);nM.style.width=`${r}%`,iM.textContent=`${r}%`,sM.classList.toggle("on",i.drift),rM.classList.toggle("on",i.nitro),i.connected?i.pressedButtons.length>0?pc.textContent=`偵測到按鍵：Btn ${i.pressedButtons.join(", ")}`:pc.textContent=`軸數：${i.axes.length}（正常連線中）`:pc.textContent="等待手把訊號..."}function sp(){fe.unlock(),fe.playUiClick(),qe.rescan(),ns=!0,Zi="",na.style.display="flex",Tn(),tr()}function cu(){fe.playUiClick(),qe.cancelCaptureBinding(),$i=null,ns=!1,na.style.display="none"}qS.addEventListener("click",sp);YS.addEventListener("click",sp);jS.addEventListener("click",cu);na.addEventListener("click",i=>{i.target===na&&cu()});const aM=K("btn-gp-steam-hid");aM.addEventListener("click",async()=>{fe.unlock(),fe.playUiClick();const i=await qe.connectSteamHid();i.ok?(fe.playUpgradeWrench(),qe.rumble(.55,.75,220,0,!0),Zi="",Tn(),tr()):(Ei.classList.remove("connected"),Ei.textContent=i.message)});KS.addEventListener("click",()=>{fe.playUiClick(),qe.rescan(),Zi="",Tn(),tr()});ZS.addEventListener("click",()=>{if(fe.playUiClick(),!qe.connected){Ei.innerHTML="尚未偵測到手把，請先插上手把並按任意鍵喚醒！";return}qe.rumble(.75,.9,340,0,!0)});tp.querySelectorAll("[data-gppreset]").forEach(i=>{i.addEventListener("click",()=>{const e=i.dataset.gppreset;e!=="custom"&&(fe.playUiClick(),qe.cancelCaptureBinding(),$i=null,qe.applyPreset(e),Tn())})});Sl.addEventListener("input",()=>{qe.settings.deadzone=ue(Number(Sl.value)/100,.04,.35),qe.saveSettings(),np.textContent=`${Math.round(qe.settings.deadzone*100)}%`});Ml.addEventListener("input",()=>{qe.settings.sensitivity=ue(Number(Ml.value)/100,.6,1.6),qe.saveSettings(),ip.textContent=`${Math.round(qe.settings.sensitivity*100)}%`});bl.addEventListener("click",()=>{fe.playUiClick(),qe.settings.rumbleEnabled=!qe.settings.rumbleEnabled,qe.saveSettings(),Tn(),qe.settings.rumbleEnabled&&qe.rumble(.35,.5,160,0,!0)});Tl.addEventListener("click",()=>{fe.playUiClick(),qe.settings.invertSteer=!qe.settings.invertSteer,qe.saveSettings(),Tn()});function cM(i){if(!(!i.connected||ns||er)){if(i.tabPrev||i.tabNext){fe.unlock(),fe.playUiClick();const t=($S()+(i.tabNext?1:-1)+Vo.length)%Vo.length;Kr(Vo[t]);const n=Ro();Po(n[0]??null);return}if(i.revPressed&&(fe.unlock(),ou(),qe.rumble(.28,.45,220,80)),i.startPressed){fe.unlock(),Jt==="mp"&&it.active?it.isHost&&it.roster.length>=2&&it.hostStartRace(mn,os):ma();return}if(i.navUp||i.navDown||i.navLeft||i.navRight){fe.unlock();const e=Ro();if(e.length===0)return;const t=rn?e.indexOf(rn):-1,n=i.navDown||i.navRight?1:-1,s=t<0?0:(t+n+e.length)%e.length;Po(e[s]),fe.playUiClick()}if(i.confirm){fe.unlock();const e=Ro();rn&&e.includes(rn)?(rn.click(),window.setTimeout(()=>{if(rn&&!document.body.contains(rn)){const t=Ro();Po(t[0]??null)}},0)):e.length>0&&(Po(e[0]),fe.playUiClick())}}}const lM={onWallHit:i=>{fe.playWallHit(i),qe.rumble(ue(i*.85,.25,.9),ue(i,.35,1),140,120)},onMiniTurbo:i=>{fe.playMiniTurbo(i),qe.rumble(i>=2?.45:.25,i>=2?.72:.45,i>=2?220:140,80)},onNitroIgnite:()=>{fe.playNitroIgnite(),qe.rumble(.42,.68,200,80)},onCheckpoint:()=>fe.playCheckpoint(),onLapComplete:i=>{fe.playLapComplete(i),qe.rumble(.25,.45,160,80),i&&Ui("最後一圈！全力衝刺！",2.6)}};jr(mn);Jf();Qf();wn();yl();ep();Tn();_a();pa();let lh=performance.now(),Ps=0;function rp(i){requestAnimationFrame(rp);const e=Math.min((i-lh)/1e3,.05);lh=i,Ps+=e;const t=qe.poll(e);if(ns&&tr(),t.mutePressed&&!ns&&ha(),Cr>0&&(Cr-=e,Cr<=0&&(Jo.style.display="none")),Rr.update(e),yt==="menu"){if(cM(t),yi>0&&(yi=Math.max(0,yi-e)),Math.abs(t.rightStickX)>.02&&(gi-=t.rightStickX*e*2.3,Is=2.6),Is>0?Is=Math.max(0,Is-e):Yr||(gi+=e*.28),te){const s=te.x+Math.sin(gi)*10.6,r=te.z+Math.cos(gi)*10.6;kt.position.set(s,3.6+Math.sin(gi*1.3)*.35,r);const o=new U(Math.cos(gi),0,-Math.sin(gi)),a=new U(te.x,1.05,te.z).addScaledVector(o,-2.2);kt.lookAt(a),te.frontWheelAngle=Math.sin(Ps*.8)*.16,te.wheelSpin+=e*(yi>0?5.5:.8),te.pitch=yi>0?.055*Math.sin(yi*18):0,br(te,Ps)}}else if(yt==="countdown"){yr-=e;let n=0;if(yr>2?(xr.textContent="3",n=3):yr>1?(xr.textContent="2",n=2):yr>0?(xr.textContent="1",n=1):(yt="racing",xr.textContent="出發！",Sr=.75,n=0,qe.rumble(.35,.55,180,50)),n!==_l&&(_l=n,fe.playCountdownBeep(n===0)),te){const s=sh(),r=Di.getInput(!0),o=s.up||t.throttle>.15||r.throttle>.15;fe.updateContinuous({active:!0,speedRatio:0,throttle:o,braking:!1,isDrifting:!1,slipRad:0,isNitro:!1,isBoost:!1,tone:te.mods.visual.engineTone,engineLevel:te.mods.perf.engine,countdownRev:!0})}for(const s of _t)br(s,Ps);hc(e,0)}else if(yt==="racing"&&vt){Sr>0&&(Sr-=e,Sr<=0&&(da.style.display="none")),Er+=e;const n={track:vt,effects:Rr,speedPreset:Yn,raceElapsedTime:Er,localRacer:te,sound:lM},s=sh(),r=Di.getInput(!1),o=(s.left?1:0)-(s.right?1:0),a=Math.abs(r.steer)>.01?r.steer:Math.abs(t.steer)>.01?t.steer:o,c=Math.max(s.up?1:0,t.throttle,r.throttle),l=Math.max(s.down?1:0,t.brake,r.brake),u=s.drift||t.drift||r.drift,d=s.nitro||t.nitro||r.nitro;if(te){if(t.connected&&(t.throttle>.1||t.drift||t.nitro)&&fe.unlock(),hr(te,{throttle:c,brake:l,steer:a,drift:u,nitro:d},e,1,n)&&(Jt==="mp"&&it.active&&te.finishTime!=null&&it.sendFinish(te.id,te.finishTime),Mr=.55),t.connected&&te.isDrifting&&Math.abs(te.slipAngle)>.16&&Math.abs(te.speed)>16){const m=ue(Math.abs(te.slipAngle)/.65,.2,1);qe.rumble(.06*m,.24*m,85,110)}const f=ti[Yn],g=la(te.mods),_=et.maxSpeed*f.speedMult*te.vehicleDef.speedMult*g.speedMult;fe.updateContinuous({active:!0,speedRatio:Math.abs(te.speed)/(_||1),throttle:c>.08,braking:te.isBraking,isDrifting:te.isDrifting,slipRad:te.slipAngle,isNitro:te.isNitro,isBoost:te.boostTimer>0,tone:te.mods.visual.engineTone,engineLevel:te.mods.perf.engine,countdownRev:!1})}if(Jt==="ai")for(const h of _t){if(h.type!=="ai")continue;const f=yd(vt,h,e,Tr,Yn,_t,te);hr(h,f.input,e,f.dynamicSpeedScale,n)&&!vl&&te&&!te.finished&&(vl=!0,Ui(`${h.name} 率先衝線！繼續跑完看你的最終名次！`,3.5))}if(Jt==="mp"){const h=1-Math.exp(-12*e);for(const f of _t)f.type==="remote"&&(f.x+=(f.netTargetX-f.x)*h,f.z+=(f.netTargetZ-f.z)*h,f.yaw=Fr(f.yaw,f.netTargetYaw,h),f.speed+=(f.netTargetSpeed-f.speed)*h,f.wheelSpin+=f.speed*e*1.85);ah(e)}zx(_t,()=>{fe.playCarBump(),qe.rumble(.38,.48,95,160)});for(const h of _t)br(h,Ps);hc(e,te?te.smoothSteer:0),Zf(),Zh(Gf,Br.width,Br.height,vt,_t,te),Mr>0&&(Mr-=e,Mr<=0&&WS())}else if(yt==="finished"&&vt){t.connected&&(t.startPressed||t.confirm?Gr.style.display!=="none"&&Gr.click():t.cancel&&Xf.click());const n={track:vt,effects:Rr,speedPreset:Yn,raceElapsedTime:Er,localRacer:te};if(te&&hr(te,{throttle:!1,brake:!1,steer:0,drift:!1,nitro:!1},e,1,n),Jt==="ai"){let s=!1;for(const r of _t)if(r.type==="ai")if(r.finished)hr(r,{throttle:!1,brake:!1,steer:0,drift:!1,nitro:!1},e,r.aiSpeedScale,n);else{const o=yd(vt,r,e,Tr,Yn,_t,te);hr(r,o.input,e,o.dynamicSpeedScale,n)&&(s=!0)}s&&ga()}if(Jt==="mp"){const s=1-Math.exp(-10*e);for(const r of _t)r.type==="remote"&&(r.x+=(r.netTargetX-r.x)*s,r.z+=(r.netTargetZ-r.z)*s,r.yaw=Fr(r.yaw,r.netTargetYaw,s),r.speed+=(r.netTargetSpeed-r.speed)*s,r.wheelSpin+=r.speed*e*1.85);ah(e)}for(const s of _t)br(s,Ps);hc(e,0)}si.render(an,kt)}requestAnimationFrame(rp);
