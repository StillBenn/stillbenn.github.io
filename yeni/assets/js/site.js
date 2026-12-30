var gi=document,Qu=["[data-ink]","[data-reveal]",".fly__card",".fly__cap",".strip__card",".say__p",".case__screen",".case__big",".case__phone",".case__quote",".case__built",".case__task",".case__cta",".proof__plate",".wl__stage",".wl__item",".sv__list",".gate__in"],ju=i=>new Promise(e=>{let t=()=>i-- >0?requestAnimationFrame(t):e();t()}),_c=new Set;async function yc(i){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=Qu.filter(l=>!_c.has(l)&&gi.querySelector(l));if(!e.length)return;let t=gi.createElement("div");t.className="warm",t.setAttribute("aria-hidden","true"),t.setAttribute("data-keep",""),t.inert=!0;let n=[],s=[],r=new Set;for(let l of e){if(_c.add(l),l[0]==="."){s.push(gi.querySelector(l));continue}for(let h of gi.querySelectorAll(l)){let d=getComputedStyle(h),u=l+d.fontFamily.slice(0,12)+d.fontStyle+Math.round(parseFloat(d.fontSize));!r.has(u)&&r.size<16&&(r.add(u),s.push(h))}}for(let l of s){let h=l.cloneNode(!0),d=gi.createElement("div");[h,...h.querySelectorAll("*")].forEach(u=>{u.removeAttribute("id"),u.tagName==="VIDEO"&&(u.removeAttribute("src"),delete u.dataset.src),u.tagName==="A"&&u.removeAttribute("href")}),h.style.setProperty("--g",".5"),h.style.setProperty("--k",".4"),n.push(h),d.append(h),t.append(d)}gi.body.append(t);try{await Promise.race([gi.fonts.ready,new Promise(l=>setTimeout(l,1200))])}catch{}let a=[.1,.5,1,1,1],o=[0,0,0,.3,.7],c=0;for(let l of[8,6,4.5,3.2,2.2,1.5,1,.6,.3,.1,0]){if(i.aborted)break;t.style.setProperty("--b",l+"px"),t.style.setProperty("--t",l*2+"px"),t.style.setProperty("--a",1-l/12),t.classList.toggle("is-still",!l);let h=c++%5;for(let d of n)d.style.setProperty("--e",a[h]),d.style.setProperty("--x",o[h]);await ju(3)}t.remove()}var Mc=document,Sc=i=>{let e=Mc.createElement("div");return e.setAttribute("data-keep",""),e.setAttribute("aria-hidden","true"),e.style.cssText=`position:fixed;top:0;left:0;width:0;height:100vh;height:${i};visibility:hidden;pointer-events:none`,Mc.body.append(e),e},ed=Sc("100lvh"),td=Sc("100svh"),Ue={w:innerWidth,lvh:innerHeight,svh:innerHeight},bc=()=>{Ue.w=innerWidth,Ue.lvh=ed.offsetHeight||innerHeight,Ue.svh=td.offsetHeight||innerHeight};bc();addEventListener("resize",bc);var Ot=matchMedia("(pointer: coarse)").matches||Math.min(screen.width,screen.height)<=600;var vi=document,fr=vi.documentElement,wo=5.4;function wc(){let i=matchMedia("(pointer: fine)").matches&&matchMedia("(hover: hover)").matches,e=.9,t=.8,n=0,s=scrollY,r=s,a=0,o=s,c=0,l=!1,h=0,d=null,u=M=>Math.min(c,Math.max(0,M)),m=()=>{c=Math.max(0,fr.scrollHeight-innerHeight),r=u(r)};function v(M){if(!l)return;let x=Math.min(.05,Math.max(0,(M-h)/1e3));if(h=M,d){let E=Math.min(1,(M-d.t0)/d.ms),T=E<.5?8*E**4:1-(-2*E+2)**4/2;s=r=d.from+(u(d.to)-d.from)*T,a=0,E===1&&(d=null,l=!1)}else{let E=s-r,T=Math.exp(-wo*x),g=a+wo*E;s=r+(E+g*x)*T,a=(a-wo*g*x)*T,Math.abs(r-s)<.3&&Math.abs(a)<5&&(s=r,a=0,l=!1)}scrollTo(0,s),o=scrollY,l&&requestAnimationFrame(v)}let S=()=>{l||(l=!0,h=performance.now(),requestAnimationFrame(v))},p=M=>{d=null,l||(s=r=scrollY);let x=t*innerHeight;r=u(Math.min(s+x,Math.max(s-x,r+M))),S()},f=(M,x)=>{for(;M&&M.nodeType===1&&M!==vi.body&&M!==fr;M=M.parentElement){let E=getComputedStyle(M).overflowY;if((E==="auto"||E==="scroll")&&M.scrollHeight>M.clientHeight+1&&(x<0?M.scrollTop>0:M.scrollTop+M.clientHeight<M.scrollHeight-1))return!0}return!1};if(i){addEventListener("wheel",x=>{if(!(x.ctrlKey||x.defaultPrevented)){if(n){x.preventDefault();return}Math.abs(x.deltaX)>Math.abs(x.deltaY)||f(x.target,x.deltaY)||(x.preventDefault(),p(x.deltaY*(x.deltaMode===1?16:x.deltaMode===2?innerHeight:1)*e))}},{passive:!1});let M={PageDown:()=>.8*innerHeight,PageUp:()=>-.8*innerHeight,ArrowDown:()=>110,ArrowUp:()=>-110," ":x=>innerHeight*(x.shiftKey?-.8:.8)};addEventListener("keydown",x=>{let E=x.target;if(!(x.defaultPrevented||x.ctrlKey||x.metaKey||x.altKey||n||E.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(E.tagName))){if(x.key==="Home"||x.key==="End"){x.preventDefault(),_.scrollTo(x.key==="Home"?0:1e9,{duration:2.2});return}!M[x.key]||x.key===" "&&E.closest("button, a, [role=button]")||(x.preventDefault(),p(M[x.key](x)))}})}addEventListener("scroll",()=>{Math.abs(scrollY-o)>2&&(s=r=o=scrollY,a=0,d=null,l=!1)},{passive:!0}),addEventListener("touchstart",()=>{d&&(d=null,l=!1)},{passive:!0}),addEventListener("resize",m),new ResizeObserver(m).observe(vi.body),m();let _={get scroll(){return l?s:scrollY},stop(){n=1,d=null,l=!1,r=s=scrollY,a=0},start(){n=0},resize:m,feel(M,x){e=M,t=x},scrollTo(M,{immediate:x=!1,duration:E=1.8}={}){m();let T=u(typeof M=="number"?M:M.getBoundingClientRect().top+scrollY);if(x){d=null,l=!1,a=0,s=r=T,scrollTo(0,T),o=scrollY;return}s=scrollY,d={from:s,to:T,t0:performance.now(),ms:E*1e3},S()}};return i&&nd(_),_}function nd(i){let e=vi.createElement("div"),t=vi.createElement("i"),n=10;e.className="sb",e.setAttribute("aria-hidden","true"),e.setAttribute("data-keep",""),e.append(t),vi.body.append(e),fr.classList.add("has-sb");let s=0,r=1,a=0,o=n,c=null,l=0,h=!1,d=()=>{h=!1,c||(o=n+(a?scrollY/a:0)*r),t.style.transform=`translate3d(0, ${o.toFixed(1)}px, 0)`},u=()=>{let S=innerHeight,p=fr.scrollHeight,f=S-2*n;a=Math.max(0,p-S),s=Math.max(48,f*S/Math.max(1,p)),r=Math.max(1,f-s),t.style.height=s+"px",e.hidden=a<2,d()},m=()=>{e.classList.add("is-awake"),clearTimeout(l),l=setTimeout(()=>c||e.classList.remove("is-awake"),1200)};t.addEventListener("pointerdown",S=>{S.button||(S.preventDefault(),S.stopPropagation(),u(),c={d:S.clientY-o},t.setPointerCapture(S.pointerId),m())}),t.addEventListener("pointermove",S=>{c&&(o=Math.min(n+r,Math.max(n,S.clientY-c.d)),d(),i.scrollTo((o-n)/r*a,{immediate:!0}))});let v=()=>{c&&(c=null,m())};for(let S of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(S,v);e.addEventListener("pointerdown",S=>{S.button||S.target===t||(S.preventDefault(),i.scrollTo(Math.min(1,Math.max(0,(S.clientY-n-s/2)/r))*a,{duration:1.6}),m())}),e.addEventListener("pointerenter",m),addEventListener("scroll",()=>{h||(h=!0,requestAnimationFrame(d)),m()},{passive:!0}),addEventListener("resize",u),new ResizeObserver(u).observe(vi.body),u()}var Qc=0,nl=1,jc=2;var qs=1,eh=2,os=3,li=0,Qt=1,mn=2,Ci=0,ls=1,Xs=2,il=3,sl=4,th=5;var Pi=100,nh=101,ih=102,sh=103,rh=104,ah=200,oh=201,lh=202,ch=203,rl=204,al=205,hh=206,uh=207,dh=208,fh=209,ph=210,mh=211,gh=212,vh=213,xh=214,Hr=0,Gr=1,Vr=2,Ki=3,Wr=4,qr=5,Xr=6,Yr=7,ol=0,_h=1,yh=2,Rn=0,ll=1,cl=2,hl=3,ul=4,dl=5,fl=6,pl=7;var ml=300,Ii=301,cs=302,xa=303,_a=304,Bn=1e3,dn=1001,ti=1002,zt=1003,Mh=1004;var Ys=1005;var ft=1006,ya=1007;var Ht=1008;var jt=1009,gl=1010,vl=1011,hs=1012,Ma=1013,Sn=1014,bn=1015,tn=1016,Sa=1017,ba=1018,Li=1020,xl=35902,_l=35899,yl=1021,Ml=1022,wn=1023,zn=1026,Vn=1027,Zs=1028,wa=1029,ci=1030,Ea=1031;var Ta=1033,$s=33776,Js=33777,Ks=33778,Qs=33779,Aa=35840,Ra=35841,Ca=35842,Pa=35843,Ia=36196,La=37492,Da=37496,Na=37488,Ua=37489,js=37490,Fa=37491,Oa=37808,Ba=37809,za=37810,ka=37811,Ha=37812,Ga=37813,Va=37814,Wa=37815,qa=37816,Xa=37817,Ya=37818,Za=37819,$a=37820,Ja=37821,Ka=36492,Qa=36494,ja=36495,eo=36283,to=36284,er=36285,no=36286;var Ts=2300,Zr=2301,Br=2302,Xo=2303,Yo=2400,Zo=2401,$o=2402;var Sh=3200;var Sl=0,bh=1,Ct="",rn="srgb",bi="srgb-linear",As="linear",ht="srgb";var zr=7680;var wh=519,Eh=512,Th=513,Ah=514,bl=515,Rh=516,Ch=517,wl=518,El=519,Ph=35044;var Tl="300 es",fn=2e3,Rs=2001;function id(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function sd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ih(){let i=Qi("canvas");return i.style.display="block",i}var Ec={},ji=null;function Al(...i){let e="THREE."+i.shift();ji?ji("log",e,...i):console.log(e,...i)}function Lh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=Lh(i);let e="THREE."+i.shift();if(ji)ji("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=Lh(i);let e="THREE."+i.shift();if(ji)ji("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Es(...i){let e=i.join(" ");e in Ec||(Ec[e]=!0,qe(...i))}function Dh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nh={[Hr]:Hr,[Vr]:Xr,[Wr]:Wr,[Ki]:qr,[Gr]:Gr,[Xr]:Vr,[Yr]:Yr,[qr]:Ki},Tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Eo=Math.PI/180,$r=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function rd(i,e){return(i%e+e)%e}function To(i,e,t){return(1-t)*i+t*e}function Uh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ad(i,e){if(e.constructor===Float32Array)return i;let t=Rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function od(i,e){if(e.constructor===Float32Array)return i;let t=Rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Dl=class Dl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dl.prototype.isVector2=!0;var _e=Dl,An=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],m=r[a+1],v=r[a+2],S=r[a+3];if(d!==S||c!==u||l!==m||h!==v){let p=c*u+l*m+h*v+d*S;p<0&&(u=-u,m=-m,v=-v,S=-S,p=-p);let f=1-o;if(p<.9995){let _=Math.acos(p),M=Math.sin(_);f=Math.sin(f*_)/M,o=Math.sin(o*_)/M,c=c*f+u*o,l=l*f+m*o,h=h*f+v*o,d=d*f+S*o}else{c=c*f+u*o,l=l*f+m*o,h=h*f+v*o,d=d*f+S*o;let _=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=_,l*=_,h*=_,d*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],m=r[a+2],v=r[a+3];return e[t]=o*v+h*d+c*m-l*u,e[t+1]=c*v+h*u+l*d-o*m,e[t+2]=l*v+h*m+o*u-c*d,e[t+3]=h*v-o*d-c*u-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),m=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*m*v,this._y=l*m*d-u*h*v,this._z=l*h*v+u*m*d,this._w=l*h*d-u*m*v;break;case"YXZ":this._x=u*h*d+l*m*v,this._y=l*m*d-u*h*v,this._z=l*h*v-u*m*d,this._w=l*h*d+u*m*v;break;case"ZXY":this._x=u*h*d-l*m*v,this._y=l*m*d+u*h*v,this._z=l*h*v+u*m*d,this._w=l*h*d-u*m*v;break;case"ZYX":this._x=u*h*d-l*m*v,this._y=l*m*d+u*h*v,this._z=l*h*v-u*m*d,this._w=l*h*d+u*m*v;break;case"YZX":this._x=u*h*d+l*m*v,this._y=l*m*d+u*h*v,this._z=l*h*v-u*m*d,this._w=l*h*d-u*m*v;break;case"XZY":this._x=u*h*d-l*m*v,this._y=l*m*d-u*h*v,this._z=l*h*v+u*m*d,this._w=l*h*d+u*m*v;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nl=class Nl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ao.copy(this).projectOnVector(e),this.sub(Ao)}reflect(e){return this.sub(Ao.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nl.prototype.isVector3=!0;var J=Nl,Ao=new J,Tc=new An,Ul=class Ul{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],m=n[5],v=n[8],S=s[0],p=s[3],f=s[6],_=s[1],M=s[4],x=s[7],E=s[2],T=s[5],g=s[8];return r[0]=a*S+o*_+c*E,r[3]=a*p+o*M+c*T,r[6]=a*f+o*x+c*g,r[1]=l*S+h*_+d*E,r[4]=l*p+h*M+d*T,r[7]=l*f+h*x+d*g,r[2]=u*S+m*_+v*E,r[5]=u*p+m*M+v*T,r[8]=u*f+m*x+v*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,m=l*r-a*c,v=t*d+n*u+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/v;return e[0]=d*S,e[1]=(s*l-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=u*S,e[4]=(h*t-s*c)*S,e[5]=(s*r-o*t)*S,e[6]=m*S,e[7]=(n*c-l*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ro.makeScale(e,t)),this}rotate(e){return Es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ro.makeRotation(-e)),this}translate(e,t){return Es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ro.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ul.prototype.isMatrix3=!0;var Ye=Ul,Ro=new Ye,Ac=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rc=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ld(){let i={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=On(s.r),s.g=On(s.g),s.b=On(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ct?As:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bi]:{primaries:e,whitePoint:n,transfer:As,toXYZ:Ac,fromXYZ:Rc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Ac,fromXYZ:Rc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var nt=ld();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fi,Jr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fi===void 0&&(Fi=Qi("canvas")),Fi.width=e.width,Fi.height=e.height;let s=Fi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Fi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=On(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(On(t[n]/255)*255):t[n]=On(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cd=0,es=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Co(s[a].image)):r.push(Co(s[a]))}else r=Co(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var hd=0,Po=new J,Et=class i extends Tn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=dn,s=dn,r=ft,a=Ht,o=wn,c=jt,l=i.DEFAULT_ANISOTROPY,h=Ct){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=tr(),this.name="",this.source=new es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Po).x}get height(){return this.source.getSize(Po).y}get depth(){return this.source.getSize(Po).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ml)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bn:e.x=e.x-Math.floor(e.x);break;case dn:e.x=e.x<0?0:1;break;case ti:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bn:e.y=e.y-Math.floor(e.y);break;case dn:e.y=e.y<0?0:1;break;case ti:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Et.DEFAULT_IMAGE=null;Et.DEFAULT_MAPPING=ml;Et.DEFAULT_ANISOTROPY=1;var Fl=class Fl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],m=c[5],v=c[9],S=c[2],p=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(v+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,x=(m+1)/2,E=(f+1)/2,T=(h+u)/4,g=(d+S)/4,b=(v+p)/4;return M>x&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=g/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=b/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-v)*(p-v)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-v)/_,this.y=(d-S)/_,this.z=(u-h)/_,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fl.prototype.isVector4=!0;var rt=Fl,Kr=class extends Tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Et({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new es(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mt=class extends Kr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cs=class extends Et{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qr=class extends Et{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var va=class va{constructor(e,t,n,s,r,a,o,c,l,h,d,u,m,v,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,u,m,v,S,p)}set(e,t,n,s,r,a,o,c,l,h,d,u,m,v,S,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=m,f[7]=v,f[11]=S,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new va().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Oi.setFromMatrixColumn(e,0).length(),r=1/Oi.setFromMatrixColumn(e,1).length(),a=1/Oi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,m=a*d,v=o*h,S=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=m+v*l,t[5]=u-S*l,t[9]=-o*c,t[2]=S-u*l,t[6]=v+m*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,m=c*d,v=l*h,S=l*d;t[0]=u+S*o,t[4]=v*o-m,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=m*o-v,t[6]=S+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,m=c*d,v=l*h,S=l*d;t[0]=u-S*o,t[4]=-a*d,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*h,t[9]=S-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,m=a*d,v=o*h,S=o*d;t[0]=c*h,t[4]=v*l-m,t[8]=u*l+S,t[1]=c*d,t[5]=S*l+u,t[9]=m*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,m=a*l,v=o*c,S=o*l;t[0]=c*h,t[4]=S-u*d,t[8]=v*d+m,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*d+v,t[10]=u-S*d}else if(e.order==="XZY"){let u=a*c,m=a*l,v=o*c,S=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+S,t[5]=a*h,t[9]=m*d-v,t[2]=v*d-m,t[6]=o*h,t[10]=S*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ud,e,dd)}lookAt(e,t,n){let s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),$n.crossVectors(n,nn),$n.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),$n.crossVectors(n,nn)),$n.normalize(),pr.crossVectors(nn,$n),s[0]=$n.x,s[4]=pr.x,s[8]=nn.x,s[1]=$n.y,s[5]=pr.y,s[9]=nn.y,s[2]=$n.z,s[6]=pr.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],m=n[13],v=n[2],S=n[6],p=n[10],f=n[14],_=n[3],M=n[7],x=n[11],E=n[15],T=s[0],g=s[4],b=s[8],I=s[12],P=s[1],C=s[5],D=s[9],B=s[13],R=s[2],U=s[6],k=s[10],O=s[14],j=s[3],G=s[7],K=s[11],W=s[15];return r[0]=a*T+o*P+c*R+l*j,r[4]=a*g+o*C+c*U+l*G,r[8]=a*b+o*D+c*k+l*K,r[12]=a*I+o*B+c*O+l*W,r[1]=h*T+d*P+u*R+m*j,r[5]=h*g+d*C+u*U+m*G,r[9]=h*b+d*D+u*k+m*K,r[13]=h*I+d*B+u*O+m*W,r[2]=v*T+S*P+p*R+f*j,r[6]=v*g+S*C+p*U+f*G,r[10]=v*b+S*D+p*k+f*K,r[14]=v*I+S*B+p*O+f*W,r[3]=_*T+M*P+x*R+E*j,r[7]=_*g+M*C+x*U+E*G,r[11]=_*b+M*D+x*k+E*K,r[15]=_*I+M*B+x*O+E*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],m=e[14],v=e[3],S=e[7],p=e[11],f=e[15],_=c*m-l*u,M=o*m-l*d,x=o*u-c*d,E=a*m-l*h,T=a*u-c*h,g=a*d-o*h;return t*(S*_-p*M+f*x)-n*(v*_-p*E+f*T)+s*(v*M-S*E+f*g)-r*(v*x-S*T+p*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],m=e[11],v=e[12],S=e[13],p=e[14],f=e[15],_=t*o-n*a,M=t*c-s*a,x=t*l-r*a,E=n*c-s*o,T=n*l-r*o,g=s*l-r*c,b=h*S-d*v,I=h*p-u*v,P=h*f-m*v,C=d*p-u*S,D=d*f-m*S,B=u*f-m*p,R=_*B-M*D+x*C+E*P-T*I+g*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return e[0]=(o*B-c*D+l*C)*U,e[1]=(s*D-n*B-r*C)*U,e[2]=(S*g-p*T+f*E)*U,e[3]=(u*T-d*g-m*E)*U,e[4]=(c*P-a*B-l*I)*U,e[5]=(t*B-s*P+r*I)*U,e[6]=(p*x-v*g-f*M)*U,e[7]=(h*g-u*x+m*M)*U,e[8]=(a*D-o*P+l*b)*U,e[9]=(n*P-t*D-r*b)*U,e[10]=(v*T-S*x+f*_)*U,e[11]=(d*x-h*T-m*_)*U,e[12]=(o*I-a*C-c*b)*U,e[13]=(t*C-n*I+s*b)*U,e[14]=(S*M-v*E-p*_)*U,e[15]=(h*E-d*M+u*_)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,m=r*h,v=r*d,S=a*h,p=a*d,f=o*d,_=c*l,M=c*h,x=c*d,E=n.x,T=n.y,g=n.z;return s[0]=(1-(S+f))*E,s[1]=(m+x)*E,s[2]=(v-M)*E,s[3]=0,s[4]=(m-x)*T,s[5]=(1-(u+f))*T,s[6]=(p+_)*T,s[7]=0,s[8]=(v+M)*g,s[9]=(p-_)*g,s[10]=(1-(u+S))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Oi.set(s[0],s[1],s[2]).length(),o=Oi.set(s[4],s[5],s[6]).length(),c=Oi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xn.copy(this);let l=1/a,h=1/o,d=1/c;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=d,xn.elements[9]*=d,xn.elements[10]*=d,t.setFromRotationMatrix(xn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=fn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),m=(n+s)/(n-s),v,S;if(c)v=r/(a-r),S=a*r/(a-r);else if(o===fn)v=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Rs)v=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=fn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),m=-(n+s)/(n-s),v,S;if(c)v=1/(a-r),S=a/(a-r);else if(o===fn)v=-2/(a-r),S=-(a+r)/(a-r);else if(o===Rs)v=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=v,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};va.prototype.isMatrix4=!0;var wt=va,Oi=new J,xn=new wt,ud=new J(0,0,0),dd=new J(1,1,1),$n=new J,pr=new J,nn=new J,Cc=new wt,Pc=new An,ni=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fd=0,Ic=new J,Bi=new An,Ln=new wt,mr=new J,ys=new J,pd=new J,md=new An,Lc=new J(1,0,0),Dc=new J(0,1,0),Nc=new J(0,0,1),Uc={type:"added"},gd={type:"removed"},zi={type:"childadded",child:null},Io={type:"childremoved",child:null},on=class i extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new J,t=new ni,n=new An,s=new J(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new Ye}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.premultiply(Bi),this}rotateX(e){return this.rotateOnAxis(Lc,e)}rotateY(e){return this.rotateOnAxis(Dc,e)}rotateZ(e){return this.rotateOnAxis(Nc,e)}translateOnAxis(e,t){return Ic.copy(e).applyQuaternion(this.quaternion),this.position.add(Ic.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lc,e)}translateY(e){return this.translateOnAxis(Dc,e)}translateZ(e){return this.translateOnAxis(Nc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mr.copy(e):mr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(ys,mr,this.up):Ln.lookAt(mr,ys,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Bi.setFromRotationMatrix(Ln),this.quaternion.premultiply(Bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uc),zi.child=e,this.dispatchEvent(zi),zi.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gd),Io.child=e,this.dispatchEvent(Io),Io.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uc),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,e,pd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,md,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};on.DEFAULT_UP=new J(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Si=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},vd={type:"move"},ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let S of e.hand.values()){let p=t.getJointPose(S,n),f=this._getHandJoint(l,S);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,v=.005;l.inputState.pinching&&u>m+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=m-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},gr={h:0,s:0,l:0};function Lo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=rd(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Lo(a,r,e+1/3),this.g=Lo(a,r,e),this.b=Lo(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=Fh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return nt.workingToColorSpace(Xt.copy(this),e),Math.round(st(Xt.r*255,0,255))*65536+Math.round(st(Xt.g*255,0,255))*256+Math.round(st(Xt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Xt.copy(this),t);let n=Xt.r,s=Xt.g,r=Xt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=rn){nt.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,s=Xt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(gr);let n=To(Jn.h,gr.h,t),s=To(Jn.s,gr.s,t),r=To(Jn.l,gr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new Qe;Qe.NAMES=Fh;var en=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_n=new J,Dn=new J,Do=new J,Nn=new J,ki=new J,Hi=new J,Fc=new J,No=new J,Uo=new J,Fo=new J,Oo=new rt,Bo=new rt,zo=new rt,ei=class i{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_n.subVectors(e,t),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_n.subVectors(s,t),Dn.subVectors(n,t),Do.subVectors(e,t);let a=_n.dot(_n),o=_n.dot(Dn),c=_n.dot(Do),l=Dn.dot(Dn),h=Dn.dot(Do),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,m=(l*c-o*h)*u,v=(a*h-o*c)*u;return r.set(1-m-v,v,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Nn.x),c.addScaledVector(a,Nn.y),c.addScaledVector(o,Nn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Oo.setScalar(0),Bo.setScalar(0),zo.setScalar(0),Oo.fromBufferAttribute(e,t),Bo.fromBufferAttribute(e,n),zo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Oo,r.x),a.addScaledVector(Bo,r.y),a.addScaledVector(zo,r.z),a}static isFrontFacing(e,t,n,s){return _n.subVectors(n,t),Dn.subVectors(e,t),_n.cross(Dn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),_n.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ki.subVectors(s,n),Hi.subVectors(r,n),No.subVectors(e,n);let c=ki.dot(No),l=Hi.dot(No);if(c<=0&&l<=0)return t.copy(n);Uo.subVectors(e,s);let h=ki.dot(Uo),d=Hi.dot(Uo);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(ki,a);Fo.subVectors(e,r);let m=ki.dot(Fo),v=Hi.dot(Fo);if(v>=0&&m<=v)return t.copy(r);let S=m*l-c*v;if(S<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(Hi,o);let p=h*v-m*d;if(p<=0&&d-h>=0&&m-v>=0)return Fc.subVectors(r,s),o=(d-h)/(d-h+(m-v)),t.copy(s).addScaledVector(Fc,o);let f=1/(p+S+u);return a=S*f,o=u*f,t.copy(n).addScaledVector(ki,a).addScaledVector(Hi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ii=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(e.matrixWorld),this.union(vr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ms),xr.subVectors(this.max,Ms),Gi.subVectors(e.a,Ms),Vi.subVectors(e.b,Ms),Wi.subVectors(e.c,Ms),Kn.subVectors(Vi,Gi),Qn.subVectors(Wi,Vi),xi.subVectors(Gi,Wi);let t=[0,-Kn.z,Kn.y,0,-Qn.z,Qn.y,0,-xi.z,xi.y,Kn.z,0,-Kn.x,Qn.z,0,-Qn.x,xi.z,0,-xi.x,-Kn.y,Kn.x,0,-Qn.y,Qn.x,0,-xi.y,xi.x,0];return!ko(t,Gi,Vi,Wi,xr)||(t=[1,0,0,0,1,0,0,0,1],!ko(t,Gi,Vi,Wi,xr))?!1:(_r.crossVectors(Kn,Qn),t=[_r.x,_r.y,_r.z],ko(t,Gi,Vi,Wi,xr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Un=[new J,new J,new J,new J,new J,new J,new J,new J],yn=new J,vr=new ii,Gi=new J,Vi=new J,Wi=new J,Kn=new J,Qn=new J,xi=new J,Ms=new J,xr=new J,_r=new J,_i=new J;function ko(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_i.fromArray(i,r);let o=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),c=e.dot(_i),l=t.dot(_i),h=n.dot(_i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Rt=new J,yr=new _e,xd=0,Kt=class extends Tn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ph,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=e!==void 0?Rl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix3(e),this.setXY(t,yr.x,yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ad(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):od(e,this.array)}};var Is=class extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ls=class extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var It=class extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},_d=new ii,Ss=new J,Ho=new J,wi=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_d.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);let t=Ss.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ss,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(Ho)),this.expandByPoint(Ss.copy(e.center).sub(Ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yd=0,un=new wt,Go=new on,qi=new J,sn=new ii,bs=new ii,Bt=new J,Yt=class i extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(id(e)?Ls:Is)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return Go.lookAt(e),Go.updateMatrix(),this.applyMatrix4(Go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(sn.min,bs.min),sn.expandByPoint(Bt),Bt.addVectors(sn.max,bs.max),sn.expandByPoint(Bt)):(sn.expandByPoint(bs.min),sn.expandByPoint(bs.max))}sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Bt.fromBufferAttribute(o,l),c&&(qi.fromBufferAttribute(e,l),Bt.add(qi)),s=Math.max(s,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new J,c[I]=new J;let h=new J,d=new J,u=new J,m=new _e,v=new _e,S=new _e,p=new J,f=new J;function _(I,P,C){l[I]=l[P]=l[C]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,P),u.fromBufferAttribute(n,C),m.fromBufferAttribute(r,I),v.fromBufferAttribute(r,P),S.fromBufferAttribute(r,C),d.sub(h),u.sub(h),v.sub(m),S.sub(m);let D=1/(v.x*S.y-S.x*v.y);isFinite(D)&&(p.copy(d).multiplyScalar(S.y).addScaledVector(u,-v.y).multiplyScalar(D),f.copy(u).multiplyScalar(v.x).addScaledVector(d,-S.x).multiplyScalar(D),o[I].add(p),o[P].add(p),o[C].add(p),c[I].add(f),c[P].add(f),c[C].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,P=M.length;I<P;++I){let C=M[I],D=C.start,B=C.count;for(let R=D,U=D+B;R<U;R+=3)_(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let x=new J,E=new J,T=new J,g=new J;function b(I){T.fromBufferAttribute(s,I),g.copy(T);let P=o[I];x.copy(P),x.sub(T.multiplyScalar(T.dot(P))).normalize(),E.crossVectors(g,P);let D=E.dot(c[I])<0?-1:1;a.setXYZW(I,x.x,x.y,x.z,D)}for(let I=0,P=n.count;I<P;++I)l[I]&&b(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new J,r=new J,a=new J,o=new J,c=new J,l=new J,h=new J,d=new J;if(e)for(let u=0,m=e.count;u<m;u+=3){let v=e.getX(u+0),S=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,m=t.count;u<m;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),m=0,v=0;for(let S=0,p=c.length;S<p;S++){o.isInterleavedBufferAttribute?m=c[S]*o.data.stride+o.offset:m=c[S]*h;for(let f=0;f<h;f++)u[v++]=l[m++]}return new Kt(u,h,d)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],m=e(u,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let m=l[d];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vo=new J,Md=new J,Sd=new Ye,Mn=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Vo.subVectors(n,t).cross(Md.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Vo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sd.getNormalMatrix(e),s=this.coplanarPoint(Vo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bd=0,si=class extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=ls,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=al,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Fn=new J,Wo=new J,Mr=new J,Sr=new J,Ds=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wo.copy(e).add(t).multiplyScalar(.5),Mr.copy(t).sub(e).normalize(),Sr.copy(this.origin).sub(Wo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Mr),o=Sr.dot(this.direction),c=-Sr.dot(Mr),l=Sr.lengthSq(),h=Math.abs(1-a*a),d,u,m,v;if(h>0)if(d=a*c-o,u=a*o-c,v=r*h,d>=0)if(u>=-v)if(u<=v){let S=1/h;d*=S,u*=S,m=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*c)+l;else u<=-v?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+u*(u+2*c)+l):u<=v?(d=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Wo).addScaledVector(Mr,u),m}intersectSphere(e,t){if(e.radius<0)return null;Fn.subVectors(e.center,this.origin);let n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,m=e.z-a.z,v=t.x-a.x,S=t.y-a.y,p=t.z-a.z,f=n.x-a.x,_=n.y-a.y,M=n.z-a.z,x=Math.abs(c),E=Math.abs(l),T=Math.abs(h),g,b,I,P,C,D,B,R,U,k,O,j;if(x>=E&&x>=T?(I=c,D=d,U=v,j=f,c>=0?(g=l,b=h,P=u,C=m,B=S,R=p,k=_,O=M):(g=h,b=l,P=m,C=u,B=p,R=S,k=M,O=_)):E>=T?(I=l,D=u,U=S,j=_,l>=0?(g=h,b=c,P=m,C=d,B=p,R=v,k=M,O=f):(g=c,b=h,P=d,C=m,B=v,R=p,k=f,O=M)):(I=h,D=m,U=p,j=M,h>=0?(g=c,b=l,P=d,C=u,B=v,R=S,k=f,O=_):(g=l,b=c,P=u,C=d,B=S,R=v,k=_,O=f)),I===0)return null;let G=g/I,K=b/I,W=1/I,ie=P-G*D,ye=C-K*D,q=B-G*U,ce=R-K*U,oe=k-G*j,Me=O-K*j,he=oe*ce-Me*q,Ce=ie*Me-ye*oe,z=q*ye-ce*ie;if(s){if(he<0||Ce<0||z<0)return null}else if((he<0||Ce<0||z<0)&&(he>0||Ce>0||z>0))return null;let de=he+Ce+z;if(de===0)return null;let Ee=W*(he*D+Ce*U+z*j);return(de>0?Ee<0:Ee>0)?null:this.at(Ee/de,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jr=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Oc=new wt,yi=new Ds,br=new wi,Bc=new J,wr=new J,Er=new J,Tr=new J,qo=new J,Ar=new J,zc=new J,Rr=new J,yt=class extends on{constructor(e=new Yt,t=new jr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ar.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(qo.fromBufferAttribute(d,e),a?Ar.addScaledVector(qo,h):Ar.addScaledVector(qo.sub(t),h))}t.add(Ar)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(r),yi.copy(e.ray).recast(e.near),!(br.containsPoint(yi.origin)===!1&&(yi.intersectSphere(br,Bc)===null||yi.origin.distanceToSquared(Bc)>(e.far-e.near)**2))&&(Oc.copy(r).invert(),yi.copy(e.ray).applyMatrix4(Oc),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,S=u.length;v<S;v++){let p=u[v],f=a[p.materialIndex],_=Math.max(p.start,m.start),M=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let x=_,E=M;x<E;x+=3){let T=o.getX(x),g=o.getX(x+1),b=o.getX(x+2);s=Cr(this,f,e,n,l,h,d,T,g,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),S=Math.min(o.count,m.start+m.count);for(let p=v,f=S;p<f;p+=3){let _=o.getX(p),M=o.getX(p+1),x=o.getX(p+2);s=Cr(this,a,e,n,l,h,d,_,M,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,S=u.length;v<S;v++){let p=u[v],f=a[p.materialIndex],_=Math.max(p.start,m.start),M=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let x=_,E=M;x<E;x+=3){let T=x,g=x+1,b=x+2;s=Cr(this,f,e,n,l,h,d,T,g,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),S=Math.min(c.count,m.start+m.count);for(let p=v,f=S;p<f;p+=3){let _=p,M=p+1,x=p+2;s=Cr(this,a,e,n,l,h,d,_,M,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function wd(i,e,t,n,s,r,a,o){let c;if(e.side===Qt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===li,o),c===null)return null;Rr.copy(o),Rr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Rr);return l<t.near||l>t.far?null:{distance:l,point:Rr.clone(),object:i}}function Cr(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,wr),i.getVertexPosition(c,Er),i.getVertexPosition(l,Tr);let h=wd(i,e,t,n,wr,Er,Tr,zc);if(h){let d=new J;ei.getBarycoord(zc,wr,Er,Tr,d),s&&(h.uv=ei.getInterpolatedAttribute(s,o,c,l,d,new _e)),r&&(h.uv1=ei.getInterpolatedAttribute(r,o,c,l,d,new _e)),a&&(h.normal=ei.getInterpolatedAttribute(a,o,c,l,d,new J),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new J,materialIndex:0};ei.getNormal(wr,Er,Tr,u.normal),h.face=u,h.barycoord=d}return h}var kn=class extends Et{constructor(e=null,t=1,n=1,s,r,a,o,c,l=zt,h=zt,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class extends Kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Mi=new wi,Ed=new _e(.5,.5),Pr=new J,Ei=class{constructor(e=new Mn,t=new Mn,n=new Mn,s=new Mn,r=new Mn,a=new Mn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],m=r[7],v=r[8],S=r[9],p=r[10],f=r[11],_=r[12],M=r[13],x=r[14],E=r[15];if(s[0].setComponents(l-a,m-h,f-v,E-_).normalize(),s[1].setComponents(l+a,m+h,f+v,E+_).normalize(),s[2].setComponents(l+o,m+d,f+S,E+M).normalize(),s[3].setComponents(l-o,m-d,f-S,E-M).normalize(),n)s[4].setComponents(c,u,p,x).normalize(),s[5].setComponents(l-c,m-u,f-p,E-x).normalize();else if(s[4].setComponents(l-c,m-u,f-p,E-x).normalize(),t===fn)s[5].setComponents(l+c,m+u,f+p,E+x).normalize();else if(t===Rs)s[5].setComponents(c,u,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);let t=Ed.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Pr.x=s.normal.x>0?e.max.x:e.min.x,Pr.y=s.normal.y>0?e.max.y:e.min.y,Pr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kc=new wt,ea=class i{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];kc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(kc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ei),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ta=class extends si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hc=new wt,Jo=new Ds,Ir=new wi,Lr=new J,Ns=class extends on{constructor(e=new Yt,t=new ta){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(s),Ir.radius+=r,e.ray.intersectsSphere(Ir)===!1)return;Hc.copy(s).invert(),Jo.copy(e.ray).applyMatrix4(Hc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let v=u,S=m;v<S;v++){let p=l.getX(v);Lr.fromBufferAttribute(d,p),Gc(Lr,p,c,s,e,t,this)}}else{let u=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=u,S=m;v<S;v++)Lr.fromBufferAttribute(d,v),Gc(Lr,v,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gc(i,e,t,n,s,r,a){let o=Jo.distanceSqToPoint(i);if(o<t){let c=new J;Jo.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Us=class extends Et{constructor(e=[],t=Ii,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fs=class extends Et{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gn=class extends Et{constructor(e,t,n=Sn,s,r,a,o=zt,c=zt,l,h=zn,d=1){if(h!==zn&&h!==Vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Os=class extends Gn{constructor(e,t=Sn,n=Ii,s,r,a=zt,o=zt,c,l=zn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Bs=class extends Et{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ns=class i extends Yt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,m=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(d,2));function v(S,p,f,_,M,x,E,T,g,b,I){let P=x/g,C=E/b,D=x/2,B=E/2,R=T/2,U=g+1,k=b+1,O=0,j=0,G=new J;for(let K=0;K<k;K++){let W=K*C-B;for(let ie=0;ie<U;ie++){let ye=ie*P-D;G[S]=ye*_,G[p]=W*M,G[f]=R,l.push(G.x,G.y,G.z),G[S]=0,G[p]=0,G[f]=T>0?1:-1,h.push(G.x,G.y,G.z),d.push(ie/g),d.push(1-K/b),O+=1}}for(let K=0;K<b;K++)for(let W=0;W<g;W++){let ie=u+W+U*K,ye=u+W+U*(K+1),q=u+(W+1)+U*(K+1),ce=u+(W+1)+U*K;c.push(ie,ye,ce),c.push(ye,q,ce),j+=6}o.addGroup(m,j,I),m+=j,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var na=class i extends Yt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new It(r,3)),this.setAttribute("normal",new It(r.slice(),3)),this.setAttribute("uv",new It(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new J,x=new J,E=new J;for(let T=0;T<t.length;T+=3)m(t[T+0],M),m(t[T+1],x),m(t[T+2],E),c(M,x,E,_)}function c(_,M,x,E){let T=E+1,g=[];for(let b=0;b<=T;b++){g[b]=[];let I=_.clone().lerp(x,b/T),P=M.clone().lerp(x,b/T),C=T-b;for(let D=0;D<=C;D++)D===0&&b===T?g[b][D]=I:g[b][D]=I.clone().lerp(P,D/C)}for(let b=0;b<T;b++)for(let I=0;I<2*(T-b)-1;I++){let P=Math.floor(I/2);I%2===0?(u(g[b][P+1]),u(g[b+1][P]),u(g[b][P])):(u(g[b][P+1]),u(g[b+1][P+1]),u(g[b+1][P]))}}function l(_){let M=new J;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(_),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){let _=new J;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let x=p(_)/2/Math.PI+.5,E=f(_)/Math.PI+.5;a.push(x,1-E)}v(),d()}function d(){for(let _=0;_<a.length;_+=6){let M=a[_+0],x=a[_+2],E=a[_+4],T=Math.max(M,x,E),g=Math.min(M,x,E);T>.9&&g<.1&&(M<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function m(_,M){let x=_*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function v(){let _=new J,M=new J,x=new J,E=new J,T=new _e,g=new _e,b=new _e;for(let I=0,P=0;I<r.length;I+=9,P+=6){_.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),x.set(r[I+6],r[I+7],r[I+8]),T.set(a[P+0],a[P+1]),g.set(a[P+2],a[P+3]),b.set(a[P+4],a[P+5]),E.copy(_).add(M).add(x).divideScalar(3);let C=p(E);S(T,P+0,_,C),S(g,P+2,M,C),S(b,P+4,x,C)}}function S(_,M,x,E){E<0&&_.x===1&&(a[M]=_.x-1),x.x===0&&x.z===0&&(a[M]=E/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};function Td(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Oh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Id(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,d=c;for(let u=t;u<s;u+=t){let m=i[u],v=i[u+1];m<o&&(o=m),v<c&&(c=v),m>h&&(h=m),v>d&&(d=v)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return zs(r,a,t,o,c,l,0),a}function Oh(i,e,t,n,s){let r;if(s===Gd(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Vc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Vc(a/n|0,i[a],i[a+1],r);return r&&is(r,r.next)&&(Hs(r),r=r.next),r}function Ti(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(is(t,t.next)||bt(t.prev,t,t.next)===0)){if(Hs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function zs(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Fd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Rd(i,n,s,r):Ad(i)){e.push(c.i,i.i,l.i),Hs(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Cd(Ti(i),e),zs(i,e,t,n,s,r,2)):a===2&&Pd(i,e,t,n,s,r):zs(Ti(i),e,t,n,s,r,1);break}}}function Ad(i){let e=i.prev,t=i,n=i.next;if(bt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),d=Math.min(o,c,l),u=Math.max(s,r,a),m=Math.max(o,c,l),v=n.next;for(;v!==e;){if(v.x>=h&&v.x<=u&&v.y>=d&&v.y<=m&&ws(s,o,r,c,a,l,v.x,v.y)&&bt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Rd(i,e,t,n){let s=i.prev,r=i,a=i.next;if(bt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,m=Math.min(o,c,l),v=Math.min(h,d,u),S=Math.max(o,c,l),p=Math.max(h,d,u),f=Ko(m,v,e,t,n),_=Ko(S,p,e,t,n),M=i.prevZ,x=i.nextZ;for(;M&&M.z>=f&&x&&x.z<=_;){if(M.x>=m&&M.x<=S&&M.y>=v&&M.y<=p&&M!==s&&M!==a&&ws(o,h,c,d,l,u,M.x,M.y)&&bt(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=m&&x.x<=S&&x.y>=v&&x.y<=p&&x!==s&&x!==a&&ws(o,h,c,d,l,u,x.x,x.y)&&bt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=f;){if(M.x>=m&&M.x<=S&&M.y>=v&&M.y<=p&&M!==s&&M!==a&&ws(o,h,c,d,l,u,M.x,M.y)&&bt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=_;){if(x.x>=m&&x.x<=S&&x.y>=v&&x.y<=p&&x!==s&&x!==a&&ws(o,h,c,d,l,u,x.x,x.y)&&bt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Cd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!is(n,s)&&zh(n,t,t.next,s)&&ks(n,s)&&ks(s,n)&&(e.push(n.i,t.i,s.i),Hs(t),Hs(t.next),t=i=s),t=t.next}while(t!==i);return Ti(t)}function Pd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zd(a,o)){let c=kh(a,o);a=Ti(a,a.next),c=Ti(c,c.next),zs(a,e,t,n,s,r,0),zs(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Id(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Oh(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Bd(l))}s.sort(Ld);for(let r=0;r<s.length;r++)t=Dd(s[r],t);return t}function Ld(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Dd(i,e){let t=Nd(i,e);if(!t)return e;let n=kh(t,i);return Ti(n,n.next),Ti(t,t.next)}function Nd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(is(i,t))return t;do{if(is(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Bh(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);ks(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Ud(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Ud(i,e){return bt(i.prev,i,e.prev)<0&&bt(e.next,i,i.next)<0}function Fd(i,e,t,n){let s=i;do s.z===0&&(s.z=Ko(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Od(s)}function Od(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ko(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Bd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Bh(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ws(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Bh(i,e,t,n,s,r,a,o)}function zd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!kd(i,e)&&(ks(i,e)&&ks(e,i)&&Hd(i,e)&&(bt(i.prev,i,e.prev)||bt(i,e.prev,e))||is(i,e)&&bt(i.prev,i,i.next)>0&&bt(e.prev,e,e.next)>0)}function bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function is(i,e){return i.x===e.x&&i.y===e.y}function zh(i,e,t,n){let s=Nr(bt(i,e,t)),r=Nr(bt(i,e,n)),a=Nr(bt(t,n,i)),o=Nr(bt(t,n,e));return!!(s!==r&&a!==o||s===0&&Dr(i,t,e)||r===0&&Dr(i,n,e)||a===0&&Dr(t,i,n)||o===0&&Dr(t,e,n))}function Dr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Nr(i){return i>0?1:i<0?-1:0}function kd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&zh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ks(i,e){return bt(i.prev,i,i.next)<0?bt(i,e,i.next)>=0&&bt(i,i.prev,e)>=0:bt(i,e,i.prev)<0||bt(i,i.next,e)<0}function Hd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function kh(i,e){let t=Qo(i.i,i.x,i.y),n=Qo(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Vc(i,e,t,n){let s=Qo(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Hs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qo(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gd(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var jo=class{static triangulate(e,t,n=2){return Td(e,t,n)}},ss=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Wc(e),qc(n,e);let a=e.length;t.forEach(Wc);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,qc(n,t[c]);let o=jo.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Wc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function qc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var kt=class i extends Yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,m=[],v=[],S=[],p=[];for(let f=0;f<h;f++){let _=f*u-a;for(let M=0;M<l;M++){let x=M*d-r;v.push(x,-_,0),S.push(0,0,1),p.push(M/o),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<o;_++){let M=_+l*f,x=_+l*(f+1),E=_+1+l*(f+1),T=_+1+l*f;m.push(M,x,T),m.push(x,E,T)}this.setIndex(m),this.setAttribute("position",new It(v,3)),this.setAttribute("normal",new It(S,3)),this.setAttribute("uv",new It(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gs=class i extends na{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};function Di(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Xc(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Xc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=Di(i[t]);for(let s in n)e[s]=n[s]}return e}function Xc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Hh={clone:Di,merge:Zt},Wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mt=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wd,this.fragmentShader=qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Di(e.uniforms),this.uniformsGroups=Vd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new _e().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new wt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ia=class extends mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var sa=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ra=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ur(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ri=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},aa=class extends ri{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yo,endingEnd:Yo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zo:r=e,o=2*t-n;break;case $o:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zo:a=e,c=2*n-t;break;case $o:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,v=(n-t)/(s-t),S=v*v,p=S*v,f=-u*p+2*u*S-u*v,_=(1+u)*p+(-1.5-2*u)*S+(-.5+u)*v+1,M=(-1-m)*p+(1.5+m)*S+.5*v,x=m*p-m*S;for(let E=0;E!==o;++E)r[E]=f*a[h+E]+_*a[l+E]+M*a[c+E]+x*a[d+E];return r}},oa=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},la=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ca=class extends ri{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let v=(n-t)/(s-t),S=1-v;for(let p=0;p!==o;++p)r[p]=a[l+p]*S+a[c+p]*v;return r}let u=o*2,m=e-1;for(let v=0;v!==o;++v){let S=a[l+v],p=a[c+v],f=m*u+v*2,_=d[f],M=d[f+1],x=e*u+v*2,E=h[x],T=h[x+1],g=Yd(n,t,_,E,s);r[v]=Gh(g,S,M,T,p)}return r}};function Gh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Xd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Yd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Gh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Xd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xi(t,this.TimeBufferType),this.values=Xi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xi(e.times,Array),values:Xi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ur(e.settings)&&(n.settings={inTangents:Xi(e.settings.inTangents,Array),outTangents:Xi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ca(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ts:t=this.InterpolantFactoryMethodDiscrete;break;case Zr:t=this.InterpolantFactoryMethodLinear;break;case Br:t=this.InterpolantFactoryMethodSmooth;break;case Xo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return Zr;case this.InterpolantFactoryMethodSmooth:return Br;case this.InterpolantFactoryMethodBezier:return Xo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ur(this.settings)&&(Yc(this.settings.inTangents,e),Yc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ur(this.settings)&&(Zc(this.settings.inTangents,e),Zc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Xe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Xe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&sd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Br,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,u=d-n,m=d+n;for(let v=0;v!==n;++v){let S=t[d+v];if(S!==t[u+v]||S!==t[m+v]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let m=0;m!==n;++m)t[u+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ur(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Zr;var ai=class extends ln{constructor(e,t,n){super(e,t,n)}};ai.prototype.ValueTypeName="bool";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Ts;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};ha.prototype.ValueTypeName="color";var ua=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};ua.prototype.ValueTypeName="number";var da=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)An.slerpFlat(r,0,a,l-o,a,l,c);return r}},Vs=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new da(this.times,this.values,this.getValueSize(),e)}};Vs.prototype.ValueTypeName="quaternion";Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends ln{constructor(e,t,n){super(e,t,n)}};oi.prototype.ValueTypeName="string";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=Ts;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};fa.prototype.ValueTypeName="vector";var kr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&($c(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!$c(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function $c(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var pa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let m=l[d],v=l[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vh=new pa,rs=class{constructor(e){this.manager=e!==void 0?e:Vh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yi=new WeakMap,ma=class extends rs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=kr.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Yi.get(a);d===void 0&&(d=[],Yi.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Qi("img");function c(){h(),t&&t(this);let d=Yi.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];m.onLoad&&m.onLoad(this)}Yi.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),kr.remove(`image:${e}`);let u=Yi.get(this)||[];for(let m=0;m<u.length;m++){let v=u[m];v.onError&&v.onError(d)}Yi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),kr.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ai=class extends rs{constructor(e){super(e)}load(e,t,n,s){let r=new Et,a=new ma(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Fr=new J,Or=new An,En=new J,Ws=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fr,Or,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fr,Or,En.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Fr,Or,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fr,Or,En.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},jn=new J,Jc=new _e,Kc=new _e,an=class extends Ws{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,Jc,Kc),t.subVectors(Kc,Jc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Eo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var pn=class extends Ws{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ri=class extends Yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Zi=-90,$i=1,as=class extends on{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Zi,$i,e,t);s.layers=this.layers,this.add(s);let r=new an(Zi,$i,e,t);r.layers=this.layers,this.add(r);let a=new an(Zi,$i,e,t);a.layers=this.layers,this.add(a);let o=new an(Zi,$i,e,t);o.layers=this.layers,this.add(o);let c=new an(Zi,$i,e,t);c.layers=this.layers,this.add(c);let l=new an(Zi,$i,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,m),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},ga=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Pl="\\[\\]\\.:\\/",Zd=new RegExp("["+Pl+"]","g"),Il="[^"+Pl+"]",$d="[^"+Pl.replace("\\.","")+"]",Jd=/((?:WC+[\/:])*)/.source.replace("WC",Il),Kd=/(WCOD+)?/.source.replace("WCOD",$d),Qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Il),jd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Il),ef=new RegExp("^"+Jd+Kd+Qd+jd+"$"),tf=["material","materials","bones","map"],el=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zd,"")}static parseTrackName(e){let t=ef.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=el;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kv=new Float32Array(1);var Ol=class Ol{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ol.prototype.isMatrix2=!0;var tl=Ol;function Ll(i,e,t,n){let s=nf(n);switch(t){case yl:return i*e;case Zs:return i*e/s.components*s.byteLength;case wa:return i*e/s.components*s.byteLength;case ci:return i*e*2/s.components*s.byteLength;case Ea:return i*e*2/s.components*s.byteLength;case Ml:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case Ta:return i*e*4/s.components*s.byteLength;case $s:case Js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ks:case Qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ra:case Pa:return Math.max(i,16)*Math.max(e,8)/4;case Aa:case Ca:return Math.max(i,8)*Math.max(e,8)/2;case Ia:case La:case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Da:case js:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ka:case Qa:case ja:return Math.ceil(i/4)*Math.ceil(e/4)*16;case eo:case to:return Math.ceil(i/4)*Math.ceil(e/4)*8;case er:case no:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nf(i){switch(i){case jt:case gl:return{byteLength:1,components:1};case hs:case vl:case tn:return{byteLength:2,components:1};case Sa:case ba:return{byteLength:2,components:4};case Sn:case Ma:case bn:return{byteLength:4,components:1};case xl:case _l:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function uu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function rf(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((m,v)=>m.start-v.start);let u=0;for(let m=1;m<d.length;m++){let v=d[u],S=d[m];S.start<=v.start+v.count+1?v.count=Math.max(v.count,S.start+S.count-v.start):(++u,d[u]=S)}d.length=u+1;for(let m=0,v=d.length;m<v;m++){let S=d[m];i.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,of=`#ifdef USE_ALPHAHASH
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
#endif`,lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,df=`#ifdef USE_AOMAP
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
#endif`,ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pf=`#ifdef USE_BATCHING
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
#endif`,mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_f=`#ifdef USE_IRIDESCENCE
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
#endif`,yf=`#ifdef USE_BUMPMAP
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cf=`#define PI 3.141592653589793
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
} // validated`,Pf=`vec3 transformedNormal = objectNormal;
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
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ff=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Of=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xf=`#ifdef USE_GRADIENTMAP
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
}`,Yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,np=`PhysicalMaterial material;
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
#endif`,ip=`uniform sampler2D dfgLUT;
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
}`,sp=`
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
#endif`,rp=`#if defined( RE_IndirectDiffuse )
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,op=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mp=`#if defined( USE_POINTS_UV )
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
#endif`,gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_p=`#if defined( USE_MORPHCOLORS )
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
#endif`,yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`#ifdef USE_MORPHTARGETS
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
#endif`,Sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rp=`#ifdef USE_NORMALMAP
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
#endif`,Cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wp=`float getShadowMask() {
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
}`,qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,Yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zp=`#ifdef USE_SKINNING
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
#endif`,$p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#ifdef USE_TRANSMISSION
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,am=`uniform sampler2D t2D;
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`uniform float backgroundBlurriness;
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`#include <common>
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
}`,dm=`#if DEPTH_PACKING == 3200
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
}`,fm=`#define DISTANCE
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
}`,pm=`#define DISTANCE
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`uniform float scale;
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
}`,xm=`uniform vec3 diffuse;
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
}`,_m=`#include <common>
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
}`,ym=`uniform vec3 diffuse;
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
}`,Mm=`#define LAMBERT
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
}`,Sm=`#define LAMBERT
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
}`,bm=`#define MATCAP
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
}`,wm=`#define MATCAP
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
}`,Em=`#define NORMAL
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
}`,Tm=`#define NORMAL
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
}`,Am=`#define PHONG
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
}`,Rm=`#define PHONG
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
}`,Cm=`#define STANDARD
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
}`,Pm=`#define STANDARD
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
}`,Im=`#define TOON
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
}`,Lm=`#define TOON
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
}`,Dm=`uniform float size;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Fm=`uniform vec3 color;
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
}`,Om=`uniform float rotation;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:af,alphahash_pars_fragment:of,alphamap_fragment:lf,alphamap_pars_fragment:cf,alphatest_fragment:hf,alphatest_pars_fragment:uf,aomap_fragment:df,aomap_pars_fragment:ff,batching_pars_vertex:pf,batching_vertex:mf,begin_vertex:gf,beginnormal_vertex:vf,bsdfs:xf,iridescence_fragment:_f,bumpmap_pars_fragment:yf,clipping_planes_fragment:Mf,clipping_planes_pars_fragment:Sf,clipping_planes_pars_vertex:bf,clipping_planes_vertex:wf,color_fragment:Ef,color_pars_fragment:Tf,color_pars_vertex:Af,color_vertex:Rf,common:Cf,defaultnormal_vertex:Pf,displacementmap_pars_vertex:If,displacementmap_vertex:Lf,emissivemap_fragment:Df,emissivemap_pars_fragment:Nf,colorspace_fragment:Uf,colorspace_pars_fragment:Ff,envmap_fragment:Of,envmap_common_pars_fragment:Bf,envmap_pars_fragment:zf,envmap_pars_vertex:kf,envmap_physical_pars_fragment:Kf,envmap_vertex:Hf,fog_vertex:Gf,fog_pars_vertex:Vf,fog_fragment:Wf,fog_pars_fragment:qf,gradientmap_pars_fragment:Xf,lightmap_pars_fragment:Yf,lights_lambert_fragment:Zf,lights_lambert_pars_fragment:$f,lights_pars_begin:Jf,lights_toon_fragment:Qf,lights_toon_pars_fragment:jf,lights_phong_fragment:ep,lights_phong_pars_fragment:tp,lights_physical_fragment:np,lights_physical_pars_fragment:ip,lights_fragment_begin:sp,lights_fragment_maps:rp,lights_fragment_end:ap,lightprobes_pars_fragment:op,logdepthbuf_fragment:lp,logdepthbuf_pars_fragment:cp,logdepthbuf_pars_vertex:hp,logdepthbuf_vertex:up,map_fragment:dp,map_pars_fragment:fp,map_particle_fragment:pp,map_particle_pars_fragment:mp,metalnessmap_fragment:gp,metalnessmap_pars_fragment:vp,morphinstance_vertex:xp,morphcolor_vertex:_p,morphnormal_vertex:yp,morphtarget_pars_vertex:Mp,morphtarget_vertex:Sp,normal_fragment_begin:bp,normal_fragment_maps:wp,normal_pars_fragment:Ep,normal_pars_vertex:Tp,normal_vertex:Ap,normalmap_pars_fragment:Rp,clearcoat_normal_fragment_begin:Cp,clearcoat_normal_fragment_maps:Pp,clearcoat_pars_fragment:Ip,iridescence_pars_fragment:Lp,opaque_fragment:Dp,packing:Np,premultiplied_alpha_fragment:Up,project_vertex:Fp,dithering_fragment:Op,dithering_pars_fragment:Bp,roughnessmap_fragment:zp,roughnessmap_pars_fragment:kp,shadowmap_pars_fragment:Hp,shadowmap_pars_vertex:Gp,shadowmap_vertex:Vp,shadowmask_pars_fragment:Wp,skinbase_vertex:qp,skinning_pars_vertex:Xp,skinning_vertex:Yp,skinnormal_vertex:Zp,specularmap_fragment:$p,specularmap_pars_fragment:Jp,tonemapping_fragment:Kp,tonemapping_pars_fragment:Qp,transmission_fragment:jp,transmission_pars_fragment:em,uv_pars_fragment:tm,uv_pars_vertex:nm,uv_vertex:im,worldpos_vertex:sm,background_vert:rm,background_frag:am,backgroundCube_vert:om,backgroundCube_frag:lm,cube_vert:cm,cube_frag:hm,depth_vert:um,depth_frag:dm,distance_vert:fm,distance_frag:pm,equirect_vert:mm,equirect_frag:gm,linedashed_vert:vm,linedashed_frag:xm,meshbasic_vert:_m,meshbasic_frag:ym,meshlambert_vert:Mm,meshlambert_frag:Sm,meshmatcap_vert:bm,meshmatcap_frag:wm,meshnormal_vert:Em,meshnormal_frag:Tm,meshphong_vert:Am,meshphong_frag:Rm,meshphysical_vert:Cm,meshphysical_frag:Pm,meshtoon_vert:Im,meshtoon_frag:Lm,points_vert:Dm,points_frag:Nm,shadow_vert:Um,shadow_frag:Fm,sprite_vert:Om,sprite_frag:Bm},Ie={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Pn={basic:{uniforms:Zt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Zt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Zt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Zt([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Zt([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Zt([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Zt([Ie.points,Ie.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Zt([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Zt([Ie.common,Ie.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Zt([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Zt([Ie.sprite,Ie.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Zt([Ie.common,Ie.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Zt([Ie.lights,Ie.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Pn.physical={uniforms:Zt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var io={r:0,b:0,g:0},zm=new wt,du=new Ye;du.set(-1,0,0,0,1,0,0,0,1);function km(i,e,t,n,s,r){let a=new Qe(0),o=s===!0?0:1,c,l,h=null,d=0,u=null;function m(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let x=_.backgroundBlurriness>0;M=e.get(M,x)}return M}function v(_){let M=!1,x=m(_);x===null?p(a,o):x&&x.isColor&&(p(x,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(_,M){let x=m(M);x&&x.isCubeTexture?(l===void 0&&(l=new yt(new ns(1,1,1),new mt({name:"BackgroundCubeMaterial",uniforms:Di(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(zm.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(du),l.material.toneMapped=nt.getTransfer(x.colorSpace)!==ht,(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new yt(new kt(2,2),new mt({name:"BackgroundMaterial",uniforms:Di(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=nt.getTransfer(x.colorSpace)!==ht,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,M){_.getRGB(io,Cl(i)),t.buffers.color.setClear(io.r,io.g,io.b,M,r)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),o=M,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:v,addToRenderList:S,dispose:f}}function Hm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(C,D,B,R,U){let k=!1,O=d(C,R,B,D);r!==O&&(r=O,l(r.object)),k=m(C,R,B,U),k&&v(C,R,B,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,x(C,D,B,R),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function d(C,D,B,R){let U=R.wireframe===!0,k=n[D.id];k===void 0&&(k={},n[D.id]=k);let O=C.isInstancedMesh===!0?C.id:0,j=k[O];j===void 0&&(j={},k[O]=j);let G=j[B.id];G===void 0&&(G={},j[B.id]=G);let K=G[U];return K===void 0&&(K=u(c()),G[U]=K),K}function u(C){let D=[],B=[],R=[];for(let U=0;U<t;U++)D[U]=0,B[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:R,object:C,attributes:{},index:null}}function m(C,D,B,R){let U=r.attributes,k=D.attributes,O=0,j=B.getAttributes();for(let G in j)if(j[G].location>=0){let W=U[G],ie=k[G];if(ie===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(ie=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(ie=C.instanceColor)),W===void 0||W.attribute!==ie||ie&&W.data!==ie.data)return!0;O++}return r.attributesNum!==O||r.index!==R}function v(C,D,B,R){let U={},k=D.attributes,O=0,j=B.getAttributes();for(let G in j)if(j[G].location>=0){let W=k[G];W===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(W=C.instanceColor));let ie={};ie.attribute=W,W&&W.data&&(ie.data=W.data),U[G]=ie,O++}r.attributes=U,r.attributesNum=O,r.index=R}function S(){let C=r.newAttributes;for(let D=0,B=C.length;D<B;D++)C[D]=0}function p(C){f(C,0)}function f(C,D){let B=r.newAttributes,R=r.enabledAttributes,U=r.attributeDivisors;B[C]=1,R[C]===0&&(i.enableVertexAttribArray(C),R[C]=1),U[C]!==D&&(i.vertexAttribDivisor(C,D),U[C]=D)}function _(){let C=r.newAttributes,D=r.enabledAttributes;for(let B=0,R=D.length;B<R;B++)D[B]!==C[B]&&(i.disableVertexAttribArray(B),D[B]=0)}function M(C,D,B,R,U,k,O){O===!0?i.vertexAttribIPointer(C,D,B,U,k):i.vertexAttribPointer(C,D,B,R,U,k)}function x(C,D,B,R){S();let U=R.attributes,k=B.getAttributes(),O=D.defaultAttributeValues;for(let j in k){let G=k[j];if(G.location>=0){let K=U[j];if(K===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(K=C.instanceColor)),K!==void 0){let W=K.normalized,ie=K.itemSize,ye=e.get(K);if(ye===void 0)continue;let q=ye.buffer,ce=ye.type,oe=ye.bytesPerElement,Me=ce===i.INT||ce===i.UNSIGNED_INT||K.gpuType===Ma;if(K.isInterleavedBufferAttribute){let he=K.data,Ce=he.isInterleavedBuffer===!0?he.stride:he.itemSize,z=K.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let de=0;de<G.locationSize;de++)f(G.location+de,he.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let de=0;de<G.locationSize;de++)p(G.location+de);i.bindBuffer(i.ARRAY_BUFFER,q);for(let de=0;de<G.locationSize;de++)M(G.location+de,ie/G.locationSize,ce,W,Ce*oe,(z+ie/G.locationSize*de)*oe,Me)}else{if(K.isInstancedBufferAttribute){for(let he=0;he<G.locationSize;he++)f(G.location+he,K.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let he=0;he<G.locationSize;he++)p(G.location+he);i.bindBuffer(i.ARRAY_BUFFER,q);for(let he=0;he<G.locationSize;he++)M(G.location+he,ie/G.locationSize,ce,W,ie*oe,ie/G.locationSize*he*oe,Me)}}else if(O!==void 0){let W=O[j];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(G.location,W);break;case 3:i.vertexAttrib3fv(G.location,W);break;case 4:i.vertexAttrib4fv(G.location,W);break;default:i.vertexAttrib1fv(G.location,W)}}}}_()}function E(){I();for(let C in n){let D=n[C];for(let B in D){let R=D[B];for(let U in R){let k=R[U];for(let O in k)h(k[O].object),delete k[O];delete R[U]}}delete n[C]}}function T(C){if(n[C.id]===void 0)return;let D=n[C.id];for(let B in D){let R=D[B];for(let U in R){let k=R[U];for(let O in k)h(k[O].object),delete k[O];delete R[U]}}delete n[C.id]}function g(C){for(let D in n){let B=n[D];for(let R in B){let U=B[R];if(U[C.id]===void 0)continue;let k=U[C.id];for(let O in k)h(k[O].object),delete k[O];delete U[C.id]}}}function b(C){for(let D in n){let B=n[D],R=C.isInstancedMesh===!0?C.id:0,U=B[R];if(U!==void 0){for(let k in U){let O=U[k];for(let j in O)h(O[j].object),delete O[j];delete U[k]}delete B[R],Object.keys(B).length===0&&delete n[D]}}}function I(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:p,disableUnusedAttributes:_}}function Gm(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let m=0;m<h;m++)u+=l[m];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Vm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==wn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==jt&&g!==bn&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(qe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:x,maxSamples:E,samples:T}}function Wm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Mn,o=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||n!==0||s;return s=u,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,m){let v=d.clippingPlanes,S=d.clipIntersection,p=d.clipShadows,f=i.get(d);if(!s||v===null||v.length===0||r&&!p)r?h(null):l();else{let _=r?0:n,M=_*4,x=f.clippingState||null;c.value=x,x=h(v,u,M,m);for(let E=0;E!==M;++E)x[E]=t[E];f.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,m,v){let S=d!==null?d.length:0,p=null;if(S!==0){if(p=c.value,v!==!0||p===null){let f=m+S*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<f)&&(p=new Float32Array(f));for(let M=0,x=m;M!==S;++M,x+=4)a.copy(d[M]).applyMatrix4(_,o),a.normal.toArray(p,x),p[x+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,p}}var sr=class extends Mt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Us(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ns(5,5,5),r=new mt({name:"CubemapFromEquirect",uniforms:Di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Ci});r.uniforms.tEquirect.value=t;let a=new yt(s,r),o=t.minFilter;return t.minFilter===Ht&&(t.minFilter=ft),new as(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Wh=256,qm=3,Xm=20,fu=256,pu=16,Ym=3,Zm=new J,$m=new Qe,ro=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new as(1,10,null),this._boxMesh=new yt(new ns(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Zm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,m=c.autoClearDepth,v=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor($m));let p=new as(n,s,h);return p.position.copy(o),p.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=m,c.autoClearStencil=v,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wh,Uh(e))}_fromTexture(e,t){e.mapping===Ii||e.mapping===cs?this._setSize(e.image.length===0?Wh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=qh(e,!1,!1),n=Math.log2(e)-qm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ii||e.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Jm(),this._integrationMaterial=Km());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/pu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ym)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(fu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Qm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function qh(i,e,t){return new sr(i,{minFilter:Ht,generateMipmaps:e,type:tn,colorSpace:bi,depthBuffer:t})}function rr(i,e,t){return new mt({name:i,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:Qt,blending:Ci,depthTest:!1,depthWrite:!1})}function Jm(){return rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fu}u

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
	`)}function Km(){return rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pu}},`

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
	`)}function Qm(){return rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xm}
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
	`)}function Xh(){return rr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yh(){return rr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===xa||m===_a)if(e.has(u)){let v=e.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let S=new sr(v.height);return S.fromEquirectangularTexture(i,u),e.set(u,S),u.addEventListener("dispose",l),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,v=m===xa||m===_a,S=m===Ii||m===cs;if(v||S){let p=t.get(u),f=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new ro(i)),p=v?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return v&&_&&_.height>0||S&&_&&c(_)?(n===null&&(n=new ro(i)),p=v?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,m){return m===xa?u.mapping=Ii:m===_a&&(u.mapping=cs),u}function c(u){let m=0,v=6;for(let S=0;S<v;S++)u[S]!==void 0&&m++;return m===v}function l(u){let m=u.target;m.removeEventListener("dispose",l);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function eg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Es("WebGLRenderer: "+n+" extension not supported."),s}}}function tg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){c(v.target)}function c(v){v.index!==null&&e.remove(v.index);for(let p in v.attributes)e.remove(v.attributes[p]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let S=r.get(v);S&&(e.remove(S),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function h(v){let S=v.attributes;for(let p in S)e.update(S[p],i.ARRAY_BUFFER)}function d(v){let S=v.index,p=v.attributes.position,f=0;if(p===void 0)return;let _=S!==null?S.array.length:p.array.length/3-1,M=p.count>=65535?Ls:Is,x=new M(Math.ceil(_/3)*6,1),E=x.array;if(S!==null){let g=S.array;f=S.version;for(let b=0,I=0;b<_;b+=3){let P=g[b+0],C=g[b+1],D=g[b+2];E[I++]=P,E[I++]=C,E[I++]=C,E[I++]=D,E[I++]=D,E[I++]=P}}else{f=p.version;for(let g=0,b=0;g<_;g+=3){let I=g+0,P=g+1,C=g+2;E[b++]=I,E[b++]=P,E[b++]=P,E[b++]=C,E[b++]=C,E[b++]=I}}x.version=f;let T=r.get(v);T&&e.remove(T),r.set(v,x)}function u(v){let S=r.get(v);if(S){let p=v.index;p!==null&&S.version<p.version&&d(v)}else d(v);return r.get(v)}function m(){for(let v in s){let S=s[v].deref();S!==void 0&&c(S)}}return{get:l,update:h,getWireframeAttribute:u,dispose:m}}function ng(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function l(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*a,m),t.update(u,n,m))}function h(d,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let S=0;for(let p=0;p<m;p++)S+=u[p];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ig(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sg(i,e,t){let n=new WeakMap,s=new rt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;m===!0&&(M=1),v===!0&&(M=2),S===!0&&(M=3);let x=o.attributes.position.count*M,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*E*4*d),g=new Cs(T,x,E,d);g.type=bn,g.needsUpdate=!0;let b=M*4;for(let P=0;P<d;P++){let C=p[P],D=f[P],B=_[P],R=x*E*4*P;for(let U=0;U<C.count;U++){let k=U*b;m===!0&&(s.fromBufferAttribute(C,U),T[R+k+0]=s.x,T[R+k+1]=s.y,T[R+k+2]=s.z,T[R+k+3]=0),v===!0&&(s.fromBufferAttribute(D,U),T[R+k+4]=s.x,T[R+k+5]=s.y,T[R+k+6]=s.z,T[R+k+7]=0),S===!0&&(s.fromBufferAttribute(B,U),T[R+k+8]=s.x,T[R+k+9]=s.y,T[R+k+10]=s.z,T[R+k+11]=B.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new _e(x,E)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let S=0;S<l.length;S++)m+=l[S];let v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function rg(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var ag={[ll]:"LINEAR_TONE_MAPPING",[cl]:"REINHARD_TONE_MAPPING",[hl]:"CINEON_TONE_MAPPING",[ul]:"ACES_FILMIC_TONE_MAPPING",[fl]:"AGX_TONE_MAPPING",[pl]:"NEUTRAL_TONE_MAPPING",[dl]:"CUSTOM_TONE_MAPPING"};function og(i,e,t,n,s,r){let a=new Mt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Yt;h.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new It([0,2,0,0,2,0],2));let d=new ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new yt(h,d),m=new pn(-1,1,1,-1,0,1),v=null,S=null,p=!1,f,_=null,M=[],x=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),c!==null&&c.setSize(E,T);for(let g=0;g<M.length;g++){let b=M[g];b.setSize&&b.setSize(E,T)}},this.setEffects=function(E){M=E,x=M.length>0&&M[0].isRenderPass===!0;let T=a.width,g=a.height;M.length>0&&o===null&&(o=new Mt(T,g,{type:tn,depthBuffer:!1,stencilBuffer:!1}),c=new Mt(T,g,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(I=>I.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new Gn(T,g),r===!0&&(l.format=Vn,l.type=Li)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let I=0;I<M.length;I++){let P=M[I];P.setSize&&P.setSize(T,g),b&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(E,T){if(p||E.toneMapping===Rn&&M.length===0)return!1;if(_=T,T!==null){let g=T.width,b=T.height;(a.width!==g||a.height!==b)&&this.setSize(g,b)}return x===!1&&E.setRenderTarget(a),f=E.toneMapping,E.toneMapping=Rn,!0},this.hasRenderPass=function(){return x},this.end=function(E,T){E.toneMapping=f,p=!0;let g=a,b=o;for(let I=0;I<M.length;I++){let P=M[I];P.enabled!==!1&&(P.render(E,b,g,T),P.needsSwap!==!1&&(g=b,b=b===o?c:o))}if(v!==E.outputColorSpace||S!==E.toneMapping){v=E.outputColorSpace,S=E.toneMapping,d.defines={},nt.getTransfer(v)===ht&&(d.defines.SRGB_TRANSFER="");let I=ag[S];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,E.setRenderTarget(_),E.render(u,m),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var mu=new Et,gu=new Gn(1,1),vu=new Os(1),xu=new Cs,_u=new Qr,yu=new Us,Zh=[],$h=[],Jh=new Float32Array(16),Kh=new Float32Array(9),Qh=new Float32Array(4);function ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Zh[s];if(r===void 0&&(r=new Float32Array(s),Zh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ao(i,e){let t=$h[e];t===void 0&&(t=new Int32Array(e),$h[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Qh.set(n),i.uniformMatrix2fv(this.addr,!1,Qh),Dt(t,n)}}function fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Kh.set(n),i.uniformMatrix3fv(this.addr,!1,Kh),Dt(t,n)}}function pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Jh.set(n),i.uniformMatrix4fv(this.addr,!1,Jh),Dt(t,n)}}function mg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function _g(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function oo(i){return i.version===0&&(i.compareFunction=El,i.needsUpdate=!0),i}function bg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=oo(gu):r=mu,t.setTexture2D(e||r,s)}function wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_u,s)}function Eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=oo(vu):r=yu,t.setTextureCube(e||r,s)}function Tg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xu,s)}function Ag(i){switch(i){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return vg;case 35669:case 35673:return xg;case 5125:return _g;case 36294:return yg;case 36295:return Mg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Tg}}function Rg(i,e){i.uniform1fv(this.addr,e)}function Cg(i,e){let t=ds(e,this.size,2);i.uniform2fv(this.addr,t)}function Pg(i,e){let t=ds(e,this.size,3);i.uniform3fv(this.addr,t)}function Ig(i,e){let t=ds(e,this.size,4);i.uniform4fv(this.addr,t)}function Lg(i,e){let t=ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dg(i,e){let t=ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ng(i,e){let t=ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ug(i,e){i.uniform1iv(this.addr,e)}function Fg(i,e){i.uniform2iv(this.addr,e)}function Og(i,e){i.uniform3iv(this.addr,e)}function Bg(i,e){i.uniform4iv(this.addr,e)}function zg(i,e){i.uniform1uiv(this.addr,e)}function kg(i,e){i.uniform2uiv(this.addr,e)}function Hg(i,e){i.uniform3uiv(this.addr,e)}function Gg(i,e){i.uniform4uiv(this.addr,e)}function Vg(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=oo(gu):a=mu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Wg(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_u,r[a])}function qg(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=oo(vu):a=yu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Xg(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||xu,r[a])}function Yg(i){switch(i){case 5126:return Rg;case 35664:return Cg;case 35665:return Pg;case 35666:return Ig;case 35674:return Lg;case 35675:return Dg;case 35676:return Ng;case 5124:case 35670:return Ug;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return zg;case 36294:return kg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Xg}}var kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ag(t.type)}},Hl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yg(t.type)}},Gl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Bl=/(\w+)(\])?(\[|\.)?/g;function jh(i,e){i.seq.push(e),i.map[e.id]=e}function Zg(i,e,t){let n=i.name,s=n.length;for(Bl.lastIndex=0;;){let r=Bl.exec(n),a=Bl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){jh(t,l===void 0?new kl(o,i,e):new Hl(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Gl(o),jh(t,d)),t=d}}}var us=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Zg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function eu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $g=37297,Jg=0;function Kg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var tu=new Ye;function Qg(i){nt._getMatrix(tu,nt.workingColorSpace,i);let e=`mat3( ${tu.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case As:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function nu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Kg(i.getShaderSource(e),o)}else return r}function jg(i,e){let t=Qg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var e0={[ll]:"Linear",[cl]:"Reinhard",[hl]:"Cineon",[ul]:"ACESFilmic",[fl]:"AgX",[pl]:"Neutral",[dl]:"Custom"};function t0(i,e){let t=e0[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var so=new J;function n0(){nt.getLuminanceCoefficients(so);let i=so.x.toFixed(4),e=so.y.toFixed(4),t=so.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ir).join(`
`)}function s0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function r0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ir(i){return i!==""}function iu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function su(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var a0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(i){return i.replace(a0,o0)}function o0(i,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vl(t)}var l0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ru(i){return i.replace(l0,c0)}function c0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function au(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var h0={[qs]:"SHADOWMAP_TYPE_PCF",[os]:"SHADOWMAP_TYPE_VSM"};function u0(i){return h0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var d0={[cs]:"ENVMAP_MODE_REFRACTION"};function f0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":d0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var p0={[ol]:"ENVMAP_BLENDING_MULTIPLY",[_h]:"ENVMAP_BLENDING_MIX",[yh]:"ENVMAP_BLENDING_ADD"};function m0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":p0[i.combine]||"ENVMAP_BLENDING_NONE"}function g0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=u0(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=f0(t),d=m0(t),u=i0(t),m=s0(r),v=s.createProgram(),S,p,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ir).join(`
`),S.length>0&&(S+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ir).join(`
`),p.length>0&&(p+=`
`)):(S=[au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),p=[au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rn?"#define TONE_MAPPING":"",t.toneMapping!==Rn?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Rn?t0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,jg("linearToOutputTexel",t.outputColorSpace),n0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ir).join(`
`)),a=Vl(a),a=iu(a,t),a=su(a,t),o=Vl(o),o=iu(o,t),o=su(o,t),a=ru(a),o=ru(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",t.glslVersion===Tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=f+S+a,M=f+p+o,x=eu(s,s.VERTEX_SHADER,_),E=eu(s,s.FRAGMENT_SHADER,M);s.attachShader(v,x),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(P){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(v)||"",D=s.getShaderInfoLog(x)||"",B=s.getShaderInfoLog(E)||"",R=C.trim(),U=D.trim(),k=B.trim(),O=!0,j=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,x,E);else{let G=nu(s,x,"vertex"),K=nu(s,E,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+R+`
`+G+`
`+K)}else R!==""?qe("WebGLProgram: Program Info Log:",R):(U===""||k==="")&&(j=!1);j&&(P.diagnostics={runnable:O,programLog:R,vertexShader:{log:U,prefix:S},fragmentShader:{log:k,prefix:p}})}s.deleteShader(x),s.deleteShader(E),g=new us(s,v),b=r0(s,v)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(v,$g)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=x,this.fragmentShader=E,this}var v0=0,Wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ql(e),t.set(e,n)),n}},ql=class{constructor(e){this.id=v0++,this.code=e,this.usedTimes=0}};function x0(i){return i===ci||i===js||i===er}function _0(i,e,t,n,s,r){let a=new Ps,o=new Wl,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return c.add(g),g===0?"uv":`uv${g}`}function v(g,b,I,P,C,D){let B=P.fog,R=C.geometry,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,O=e.get(g.envMap||U,k),j=u[g.type],G=n.precision;g.precision!==null&&(G=n.getMaxPrecision(g.precision),G!==g.precision&&qe("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));let K=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,W=K!==void 0?K.length:0,ie=0;R.morphAttributes.position!==void 0&&(ie=1),R.morphAttributes.normal!==void 0&&(ie=2),R.morphAttributes.color!==void 0&&(ie=3);let ye,q,ce,oe;if(j){let Pe=Pn[j];ye=Pe.vertexShader,q=Pe.fragmentShader}else{ye=g.vertexShader,q=g.fragmentShader;let Pe=o.getVertexShaderStage(g),dt=o.getFragmentShaderStage(g);o.update(g,Pe,dt),ce=Pe.id,oe=dt.id}let Me=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),Ce=C.isInstancedMesh===!0,z=C.isBatchedMesh===!0,de=!!g.map,Ee=!!g.matcap,Re=!!O,Le=Re&&O.isPMREMTexture===!0,We=!!g.aoMap,ee=!!g.lightMap,be=!!g.bumpMap&&g.wireframe===!1,xe=!!g.normalMap,Be=!!g.displacementMap,ze=!!g.emissiveMap,Ve=!!g.metalnessMap,it=!!g.roughnessMap,je=g.anisotropy>0,N=g.clearcoat>0,Tt=g.diffuseRoughness>0,lt=g.dispersion>0,ut=g.retroreflectivity>0,Y=g.iridescence>0,ge=g.sheen>0,V=g.transmission>0,Z=je&&!!g.anisotropyMap,A=N&&!!g.clearcoatMap,y=N&&!!g.clearcoatNormalMap,H=N&&!!g.clearcoatRoughnessMap,ue=Tt&&!!g.diffuseRoughnessMap,se=Y&&!!g.iridescenceMap,fe=Y&&!!g.iridescenceThicknessMap,pe=ge&&!!g.sheenColorMap,te=ge&&!!g.sheenRoughnessMap,re=!!g.specularMap,le=!!g.specularColorMap,L=!!g.specularIntensityMap,ae=V&&!!g.transmissionMap,ne=V&&!!g.thicknessMap,we=!!g.gradientMap,me=!!g.alphaMap,Se=g.alphaTest>0,He=!!g.alphaHash,Je=!!g.extensions,ve=Rn;g.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(ve=i.toneMapping);let Ge=Le?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,$e={shaderID:j,shaderType:g.type,shaderName:g.name,vertexShader:ye,fragmentShader:q,defines:g.defines,customVertexShaderID:ce,customFragmentShaderID:oe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:z,batchingColor:z&&C._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&C.instanceColor!==null,instancingMorph:Ce&&C.morphTexture!==null,outputColorSpace:Me===null?i.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:de,matcap:Ee,envMap:Re,envMapMode:Re&&O.mapping,envMapPMREM:Le,envMapMaxLod:Le?Ge.length-1:null,envMapSize:Le?Ge[0].width:null,aoMap:We,lightMap:ee,bumpMap:be,normalMap:xe,displacementMap:Be,emissiveMap:ze,normalMapObjectSpace:xe&&g.normalMapType===bh,normalMapTangentSpace:xe&&g.normalMapType===Sl,packedNormalMap:xe&&g.normalMapType===Sl&&x0(g.normalMap.format),metalnessMap:Ve,roughnessMap:it,anisotropy:je,anisotropyMap:Z,clearcoat:N,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:H,diffuseRoughness:Tt,diffuseRoughnessMap:ue,dispersion:lt,retroreflection:ut,iridescence:Y,iridescenceMap:se,iridescenceThicknessMap:fe,sheen:ge,sheenColorMap:pe,sheenRoughnessMap:te,specularMap:re,specularColorMap:le,specularIntensityMap:L,transmission:V,transmissionMap:ae,thicknessMap:ne,gradientMap:we,opaque:g.transparent===!1&&g.blending===ls&&g.alphaToCoverage===!1,alphaMap:me,alphaTest:Se,alphaHash:He,combine:g.combine,mapUv:de&&m(g.map.channel),aoMapUv:We&&m(g.aoMap.channel),lightMapUv:ee&&m(g.lightMap.channel),bumpMapUv:be&&m(g.bumpMap.channel),normalMapUv:xe&&m(g.normalMap.channel),displacementMapUv:Be&&m(g.displacementMap.channel),emissiveMapUv:ze&&m(g.emissiveMap.channel),metalnessMapUv:Ve&&m(g.metalnessMap.channel),roughnessMapUv:it&&m(g.roughnessMap.channel),anisotropyMapUv:Z&&m(g.anisotropyMap.channel),clearcoatMapUv:A&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:se&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:te&&m(g.sheenRoughnessMap.channel),specularMapUv:re&&m(g.specularMap.channel),specularColorMapUv:le&&m(g.specularColorMap.channel),specularIntensityMapUv:L&&m(g.specularIntensityMap.channel),transmissionMapUv:ae&&m(g.transmissionMap.channel),thicknessMapUv:ne&&m(g.thicknessMap.channel),alphaMapUv:me&&m(g.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(xe||je),vertexNormals:!!R.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!R.attributes.uv&&(de||me),fog:!!B,useFog:g.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||R.attributes.normal===void 0&&xe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ie,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:D.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:de&&g.map.isVideoTexture===!0&&nt.getTransfer(g.map.colorSpace)===ht,decodeVideoTextureEmissive:ze&&g.emissiveMap.isVideoTexture===!0&&nt.getTransfer(g.emissiveMap.colorSpace)===ht,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===mn,flipSided:g.side===Qt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Je&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&g.extensions.multiDraw===!0||z)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function S(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)b.push(I),b.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(p(b,g),f(b,g),b.push(i.outputColorSpace)),b.push(g.customProgramCacheKey),b.join()}function p(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbes),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function f(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function _(g){let b=u[g.type],I;if(b){let P=Pn[b];I=Hh.clone(P.uniforms)}else I=g.uniforms;return I}function M(g,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new g0(i,b,g,s),l.push(I),h.set(b,I)),I}function x(g){if(--g.usedTimes===0){let b=l.indexOf(g);l[b]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:S,getUniforms:_,acquireProgram:M,releaseProgram:x,releaseShaderCache:E,programs:l,dispose:T}}function y0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function M0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ou(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,v,S,p,f){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:m,material:v,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:p,group:f},i[e]=_):(_.id=u.id,_.object=u,_.geometry=m,_.material=v,_.materialVariant=a(u),_.groupOrder=S,_.renderOrder=u.renderOrder,_.z=p,_.group=f),e++,_}function c(u,m,v,S,p,f,_){_.reversedDepth===!0&&(p=-p);let M=o(u,m,v,S,p,f);v.transmission>0?n.push(M):v.transparent===!0?s.push(M):t.push(M)}function l(u,m,v,S,p,f){let _=o(u,m,v,S,p,f);v.transmission>0?n.unshift(_):v.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,m){t.length>1&&t.sort(u||M0),n.length>1&&n.sort(m||ou),s.length>1&&s.sort(m||ou)}function d(){for(let u=e,m=i.length;u<m;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function S0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new lu,i.set(n,[a])):s>=r.length?(a=new lu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function b0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new Qe};break;case"SpotLight":t={position:new J,direction:new J,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new J,halfWidth:new J,halfHeight:new J};break}return i[e.id]=t,t}}}function w0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var E0=0;function T0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function A0(i){let e=new b0,t=w0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new J);let s=new J,r=new wt,a=new wt;function o(l){let h=0,d=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let m=0,v=0,S=0,p=0,f=0,_=0,M=0,x=0,E=0,T=0,g=0,b=0,I=0,P=0;l.sort(T0);for(let D=0,B=l.length;D<B;D++){let R=l[D],U=R.color,k=R.intensity,O=R.distance,j=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ci?j=R.shadow.map.texture:j=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=U.r*k,d+=U.g*k,u+=U.b*k;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],k);P++}else if(R.isSunLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,W=t.get(R);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[v]=W,n.sunShadowMap[v]=j;let ie=K.getViewportCount();for(let ye=0;ye<ie;ye++)n.sunShadowMatrix[S+ye]=K.getMatrix(ye),n.sunShadowCascade[S+ye]=K._cascadeData[ye];S+=ie,v++}n.sun[m]=G,m++}else if(R.isDirectionalLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,W=t.get(R);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=R.shadow.matrix,E++}n.directional[p]=G,p++}else if(R.isSpotLight){let G=e.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(U).multiplyScalar(k),G.distance=O,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[_]=G;let K=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,K.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[_]=K.matrix,R.castShadow){let W=t.get(R);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=j,g++}_++}else if(R.isRectAreaLight){let G=e.get(R);G.color.copy(U).multiplyScalar(k),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[M]=G,M++}else if(R.isPointLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let K=R.shadow,W=t.get(R);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,n.pointShadow[f]=W,n.pointShadowMap[f]=j,n.pointShadowMatrix[f]=R.shadow.matrix,T++}n.point[f]=G,f++}else if(R.isHemisphereLight){let G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(k),G.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[x]=G,x++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==m||C.directionalLength!==p||C.pointLength!==f||C.spotLength!==_||C.rectAreaLength!==M||C.hemiLength!==x||C.numSunShadows!==v||C.numDirectionalShadows!==E||C.numPointShadows!==T||C.numSpotShadows!==g||C.numSpotMaps!==b||C.numLightProbes!==P)&&(n.sun.length=m,n.directional.length=p,n.spot.length=_,n.rectArea.length=M,n.point.length=f,n.hemi.length=x,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=P,C.sunLength=m,C.directionalLength=p,C.pointLength=f,C.spotLength=_,C.rectAreaLength=M,C.hemiLength=x,C.numSunShadows=v,C.numDirectionalShadows=E,C.numPointShadows=T,C.numSpotShadows=g,C.numSpotMaps=b,C.numLightProbes=P,n.version=E0++)}function c(l,h){let d=0,u=0,m=0,v=0,S=0,p=0,f=h.matrixWorldInverse;for(let _=0,M=l.length;_<M;_++){let x=l[_];if(x.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(f),d++}else if(x.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),u++}else if(x.isSpotLight){let E=n.spot[v];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),v++}else if(x.isRectAreaLight){let E=n.rectArea[S];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(x.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),S++}else if(x.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(f),m++}else if(x.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(f),p++}}}return{setup:o,setupView:c,state:n}}function cu(i){let e=new A0(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function R0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new cu(i),e.set(s,[o])):r>=a.length?(o=new cu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var C0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P0=`uniform sampler2D shadow_pass;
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
}`,I0=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],L0=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],hu=new wt,nr=new J,zl=new J;function D0(i,e,t){let n=new Ei,s=new _e,r=new _e,a=new rt,o=new sa,c=new ra,l={},h=t.maxTextureSize,d={[li]:Qt,[Qt]:li,[mn]:mn},u=new mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:C0,fragmentShader:P0}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let v=new Yt;v.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new yt(v,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let f=this.type;this.render=function(T,g,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===eh&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qs);let I=i.getRenderTarget(),P=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ci),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=f!==this.type;B&&g.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(U=>U.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,U=T.length;R<U;R++){let k=T[R],O=k.shadow;if(O===void 0){qe("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let j=O.getFrameExtents();s.multiply(j),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,O.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||B===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===os){if(k.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Mt(s.x,s.y,{format:ci,type:tn,minFilter:ft,magFilter:ft,generateMipmaps:!1}),O.map.texture.name=k.name+".shadowMap",O.map.depthTexture=new Gn(s.x,s.y,bn),O.map.depthTexture.name=k.name+".shadowMapDepth",O.map.depthTexture.format=zn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=zt,O.map.depthTexture.magFilter=zt}else k.isPointLight?(O.map=new sr(s.x),O.map.depthTexture=new Os(s.x,Sn)):(O.map=new Mt(s.x,s.y),O.map.depthTexture=new Gn(s.x,s.y,Sn)),O.map.depthTexture.name=k.name+".shadowMap",O.map.depthTexture.format=zn,this.type===qs?(O.map.depthTexture.compareFunction=G?wl:bl,O.map.depthTexture.minFilter=ft,O.map.depthTexture.magFilter=ft):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=zt,O.map.depthTexture.magFilter=zt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let K=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();k.isPointLight!==!0&&O.updateMatrices(k,b);let W=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let ie=0;ie<K;ie++){let ye=O.getCamera(ie);if(k.isPointLight){let q=O.camera,ce=O.matrix,oe=k.distance||q.far;oe!==q.far&&(q.far=oe,q.updateProjectionMatrix()),nr.setFromMatrixPosition(k.matrixWorld),q.position.copy(nr),zl.copy(q.position),zl.add(I0[ie]),q.up.copy(L0[ie]),q.lookAt(zl),q.updateMatrixWorld(),ce.makeTranslation(-nr.x,-nr.y,-nr.z),hu.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(hu,q.coordinateSystem,q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(O.map),i.clear());let q=O.getViewport(ie);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),D.viewport(a)}n=O.getFrustum(ie),x(g,b,ye,k,W,this.type)}O.isPointLightShadow!==!0&&this.type===os&&_(O,b),O.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(I,P,C)};function _(T,g){let b=e.update(S);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new Mt(s.x,s.y,{format:ci,type:tn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,b,u,S,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,b,m,S,null)}function M(T,g,b,I){let P=null,C=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)P=C;else if(P=b.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=P.uuid,B=g.uuid,R=l[D];R===void 0&&(R={},l[D]=R);let U=R[B];U===void 0&&(U=P.clone(),R[B]=U,g.addEventListener("dispose",E)),P=U}if(P.visible=g.visible,P.wireframe=g.wireframe,I===os?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:d[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let D=i.properties.get(P);D.light=b}return P}function x(T,g,b,I,P,C){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===os)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let R=e.update(T),U=T.material;if(Array.isArray(U)){let k=R.groups;for(let O=0,j=k.length;O<j;O++){let G=k[O],K=U[G.materialIndex];if(K&&K.visible){let W=M(T,K,I,C);T.onBeforeShadow(i,T,g,b,R,W,G),i.renderBufferDirect(b,null,R,W,T,G),T.onAfterShadow(i,T,g,b,R,W,G)}}}else if(U.visible){let k=M(T,U,I,C);T.onBeforeShadow(i,T,g,b,R,k,null),i.renderBufferDirect(b,null,R,k,T,null),T.onAfterShadow(i,T,g,b,R,k,null)}}let B=T.children;for(let R=0,U=B.length;R<U;R++)x(B[R],g,b,I,P,C)}function E(T){T.target.removeEventListener("dispose",E);for(let b in l){let I=l[b],P=T.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function N0(i,e){function t(){let L=!1,ae=new rt,ne=null,we=new rt(0,0,0,0);return{setMask:function(me){ne!==me&&!L&&(i.colorMask(me,me,me,me),ne=me)},setLocked:function(me){L=me},setClear:function(me,Se,He,Je,ve){ve===!0&&(me*=Je,Se*=Je,He*=Je),ae.set(me,Se,He,Je),we.equals(ae)===!1&&(i.clearColor(me,Se,He,Je),we.copy(ae))},reset:function(){L=!1,ne=null,we.set(-1,0,0,0)}}}function n(){let L=!1,ae=!1,ne=null,we=null,me=null;return{setReversed:function(Se){if(ae!==Se){let He=e.get("EXT_clip_control");Se?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),ae=Se;let Je=me;me=null,this.setClear(Je)}},getReversed:function(){return ae},setTest:function(Se){Se?he(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(Se){ne!==Se&&!L&&(i.depthMask(Se),ne=Se)},setFunc:function(Se){if(ae&&(Se=Nh[Se]),we!==Se){switch(Se){case Hr:i.depthFunc(i.NEVER);break;case Gr:i.depthFunc(i.ALWAYS);break;case Vr:i.depthFunc(i.LESS);break;case Ki:i.depthFunc(i.LEQUAL);break;case Wr:i.depthFunc(i.EQUAL);break;case qr:i.depthFunc(i.GEQUAL);break;case Xr:i.depthFunc(i.GREATER);break;case Yr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=Se}},setLocked:function(Se){L=Se},setClear:function(Se){me!==Se&&(me=Se,ae&&(Se=1-Se),i.clearDepth(Se))},reset:function(){L=!1,ne=null,we=null,me=null,ae=!1}}}function s(){let L=!1,ae=null,ne=null,we=null,me=null,Se=null,He=null,Je=null,ve=null;return{setTest:function(Ge){L||(Ge?he(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(Ge){ae!==Ge&&!L&&(i.stencilMask(Ge),ae=Ge)},setFunc:function(Ge,$e,Pe){(ne!==Ge||we!==$e||me!==Pe)&&(i.stencilFunc(Ge,$e,Pe),ne=Ge,we=$e,me=Pe)},setOp:function(Ge,$e,Pe){(Se!==Ge||He!==$e||Je!==Pe)&&(i.stencilOp(Ge,$e,Pe),Se=Ge,He=$e,Je=Pe)},setLocked:function(Ge){L=Ge},setClear:function(Ge){ve!==Ge&&(i.clearStencil(Ge),ve=Ge)},reset:function(){L=!1,ae=null,ne=null,we=null,me=null,Se=null,He=null,Je=null,ve=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},d={},u={},m=new WeakMap,v=[],S=null,p=!1,f=null,_=null,M=null,x=null,E=null,T=null,g=null,b=new Qe(0,0,0),I=0,P=!1,C=null,D=null,B=null,R=null,U=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,j=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=j>=2);let K=null,W={},ie=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),q=new rt().fromArray(ie),ce=new rt().fromArray(ye);function oe(L,ae,ne,we){let me=new Uint8Array(4),Se=i.createTexture();i.bindTexture(L,Se),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<ne;He++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(ae+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return Se}let Me={};Me[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(i.DEPTH_TEST),a.setFunc(Ki),be(!1),xe(nl),he(i.CULL_FACE),We(Ci);function he(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Ce(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function z(L,ae){return u[L]!==ae?(i.bindFramebuffer(L,ae),u[L]=ae,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ae),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function de(L,ae){let ne=v,we=!1;if(L){ne=m.get(ae),ne===void 0&&(ne=[],m.set(ae,ne));let me=L.textures;if(ne.length!==me.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,He=me.length;Se<He;Se++)ne[Se]=i.COLOR_ATTACHMENT0+Se;ne.length=me.length,we=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,we=!0);we&&i.drawBuffers(ne)}function Ee(L){return S!==L?(i.useProgram(L),S=L,!0):!1}let Re={[Pi]:i.FUNC_ADD,[nh]:i.FUNC_SUBTRACT,[ih]:i.FUNC_REVERSE_SUBTRACT};Re[sh]=i.MIN,Re[rh]=i.MAX;let Le={[ah]:i.ZERO,[oh]:i.ONE,[lh]:i.SRC_COLOR,[rl]:i.SRC_ALPHA,[ph]:i.SRC_ALPHA_SATURATE,[dh]:i.DST_COLOR,[hh]:i.DST_ALPHA,[ch]:i.ONE_MINUS_SRC_COLOR,[al]:i.ONE_MINUS_SRC_ALPHA,[fh]:i.ONE_MINUS_DST_COLOR,[uh]:i.ONE_MINUS_DST_ALPHA,[mh]:i.CONSTANT_COLOR,[gh]:i.ONE_MINUS_CONSTANT_COLOR,[vh]:i.CONSTANT_ALPHA,[xh]:i.ONE_MINUS_CONSTANT_ALPHA};function We(L,ae,ne,we,me,Se,He,Je,ve,Ge){if(L===Ci){p===!0&&(Ce(i.BLEND),p=!1);return}if(p===!1&&(he(i.BLEND),p=!0),L!==th){if(L!==f||Ge!==P){if((_!==Pi||E!==Pi)&&(i.blendEquation(i.FUNC_ADD),_=Pi,E=Pi),Ge)switch(L){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xs:i.blendFunc(i.ONE,i.ONE);break;case il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",L);break}else switch(L){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case il:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sl:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",L);break}M=null,x=null,T=null,g=null,b.set(0,0,0),I=0,f=L,P=Ge}return}me=me||ae,Se=Se||ne,He=He||we,(ae!==_||me!==E)&&(i.blendEquationSeparate(Re[ae],Re[me]),_=ae,E=me),(ne!==M||we!==x||Se!==T||He!==g)&&(i.blendFuncSeparate(Le[ne],Le[we],Le[Se],Le[He]),M=ne,x=we,T=Se,g=He),(Je.equals(b)===!1||ve!==I)&&(i.blendColor(Je.r,Je.g,Je.b,ve),b.copy(Je),I=ve),f=L,P=!1}function ee(L,ae){L.side===mn?Ce(i.CULL_FACE):he(i.CULL_FACE);let ne=L.side===Qt;ae&&(ne=!ne),be(ne),L.blending===ls&&L.transparent===!1?We(Ci):We(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let we=L.stencilWrite;o.setTest(we),we&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ze(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(L){C!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),C=L)}function xe(L){L!==Qc?(he(i.CULL_FACE),L!==D&&(L===nl?i.cullFace(i.BACK):L===jc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),D=L}function Be(L){L!==B&&(O&&i.lineWidth(L),B=L)}function ze(L,ae,ne){L?(he(i.POLYGON_OFFSET_FILL),(R!==ae||U!==ne)&&(R=ae,U=ne,a.getReversed()&&(ae=-ae,ne=-ne),i.polygonOffset(ae,ne))):Ce(i.POLYGON_OFFSET_FILL)}function Ve(L){L?he(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function it(L){L===void 0&&(L=i.TEXTURE0+k-1),K!==L&&(i.activeTexture(L),K=L)}function je(L,ae,ne){ne===void 0&&(K===null?ne=i.TEXTURE0+k-1:ne=K);let we=W[ne];we===void 0&&(we={type:void 0,texture:void 0},W[ne]=we),(we.type!==L||we.texture!==ae)&&(K!==ne&&(i.activeTexture(ne),K=ne),i.bindTexture(L,ae||Me[L]),we.type=L,we.texture=ae)}function N(){let L=W[K];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Tt(){try{i.compressedTexImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function lt(){try{i.compressedTexImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function ut(){try{i.texSubImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function Y(){try{i.texSubImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function ge(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function V(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function Z(){try{i.texStorage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function A(){try{i.texStorage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function y(){try{i.texImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function H(){try{i.texImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function ue(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function se(L,ae){d[L]!==ae&&(i.pixelStorei(L,ae),d[L]=ae)}function fe(L){q.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),q.copy(L))}function pe(L){ce.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ce.copy(L))}function te(L,ae){let ne=l.get(ae);ne===void 0&&(ne=new WeakMap,l.set(ae,ne));let we=ne.get(L);we===void 0&&(we=i.getUniformBlockIndex(ae,L.name),i.uniformBlockBinding(ae,we,we),ne.set(L,we))}function re(L,ae,ne){let me=l.get(ae).get(L);c[me]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,ne),c[me]=ne)}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,W={},u={},c={},m=new WeakMap,v=[],S=null,p=!1,f=null,_=null,M=null,x=null,E=null,T=null,g=null,b=new Qe(0,0,0),I=0,P=!1,C=null,D=null,B=null,R=null,U=null,q.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Ce,bindFramebuffer:z,drawBuffers:de,useProgram:Ee,setBlending:We,setMaterial:ee,setFlipSided:be,setCullFace:xe,setLineWidth:Be,setPolygonOffset:ze,setScissorTest:Ve,activeTexture:it,bindTexture:je,unbindTexture:N,compressedTexImage2D:Tt,compressedTexImage3D:lt,texImage2D:y,texImage3D:H,pixelStorei:se,getParameter:ue,updateUBOMapping:te,uniformBlockBinding:re,texStorage2D:Z,texStorage3D:A,texSubImage2D:ut,texSubImage3D:Y,compressedTexSubImage2D:ge,compressedTexSubImage3D:V,scissor:fe,viewport:pe,reset:le}}function U0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _e,h=new WeakMap,d=new Set,u,m=new WeakMap,v=new Set,S=new FinalizationRegistry(A=>v.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,y){return p?new OffscreenCanvas(A,y):Qi("canvas")}function _(A,y,H){let ue=1,se=Z(A);if((se.width>H||se.height>H)&&(ue=H/Math.max(se.width,se.height)),ue<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let fe=Math.floor(ue*se.width),pe=Math.floor(ue*se.height);u===void 0&&(u=f(fe,pe));let te=y?f(fe,pe):u;return te.width=fe,te.height=pe,te.getContext("2d").drawImage(A,0,0,fe,pe),qe("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+fe+"x"+pe+")."),te}else return"data"in A&&qe("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),A;return A}function M(A){return A.generateMipmaps}function x(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,y,H,ue,se,fe=!1){if(A!==null){if(i[A]!==void 0)return i[A];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let pe;ue&&(pe=e.get("EXT_texture_norm16"),pe||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=y;if(y===i.RED&&(H===i.FLOAT&&(te=i.R32F),H===i.HALF_FLOAT&&(te=i.R16F),H===i.UNSIGNED_BYTE&&(te=i.R8),H===i.UNSIGNED_SHORT&&pe&&(te=pe.R16_EXT),H===i.SHORT&&pe&&(te=pe.R16_SNORM_EXT)),y===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(te=i.R8UI),H===i.UNSIGNED_SHORT&&(te=i.R16UI),H===i.UNSIGNED_INT&&(te=i.R32UI),H===i.BYTE&&(te=i.R8I),H===i.SHORT&&(te=i.R16I),H===i.INT&&(te=i.R32I)),y===i.RG&&(H===i.FLOAT&&(te=i.RG32F),H===i.HALF_FLOAT&&(te=i.RG16F),H===i.UNSIGNED_BYTE&&(te=i.RG8),H===i.UNSIGNED_SHORT&&pe&&(te=pe.RG16_EXT),H===i.SHORT&&pe&&(te=pe.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(te=i.RG8UI),H===i.UNSIGNED_SHORT&&(te=i.RG16UI),H===i.UNSIGNED_INT&&(te=i.RG32UI),H===i.BYTE&&(te=i.RG8I),H===i.SHORT&&(te=i.RG16I),H===i.INT&&(te=i.RG32I)),y===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(te=i.RGB8UI),H===i.UNSIGNED_SHORT&&(te=i.RGB16UI),H===i.UNSIGNED_INT&&(te=i.RGB32UI),H===i.BYTE&&(te=i.RGB8I),H===i.SHORT&&(te=i.RGB16I),H===i.INT&&(te=i.RGB32I)),y===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),H===i.UNSIGNED_INT&&(te=i.RGBA32UI),H===i.BYTE&&(te=i.RGBA8I),H===i.SHORT&&(te=i.RGBA16I),H===i.INT&&(te=i.RGBA32I)),y===i.RGB&&(H===i.UNSIGNED_SHORT&&pe&&(te=pe.RGB16_EXT),H===i.SHORT&&pe&&(te=pe.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),y===i.RGBA){let re=fe?As:nt.getTransfer(se);H===i.FLOAT&&(te=i.RGBA32F),H===i.HALF_FLOAT&&(te=i.RGBA16F),H===i.UNSIGNED_BYTE&&(te=re===ht?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&pe&&(te=pe.RGBA16_EXT),H===i.SHORT&&pe&&(te=pe.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function g(A,y){let H;return A?y===null||y===Sn||y===Li?H=i.DEPTH24_STENCIL8:y===bn?H=i.DEPTH32F_STENCIL8:y===hs&&(H=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Sn||y===Li?H=i.DEPTH_COMPONENT24:y===bn?H=i.DEPTH_COMPONENT32F:y===hs&&(H=i.DEPTH_COMPONENT16),H}function b(A,y){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==zt&&A.minFilter!==ft?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function I(A){let y=new WeakRef(A);n.get(A).__ref=y,v.add(y),S.register(A,y,y)}function P(A){let y=n.get(A).__ref;y!==void 0&&(v.delete(y),S.unregister(y))}function C(A){B(A.target)}function D(A){R(A.target)}function B(A){A.removeEventListener("dispose",C),P(A),k(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function R(A){A.removeEventListener("dispose",D),P(A),j(A)}function U(){for(let A of v){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?R(y):B(y))}v.clear(),d.clear()}function k(A){let y=n.get(A);if(y.__webglInit===void 0)return;let H=A.source,ue=m.get(H);if(ue){let se=ue[y.__cacheKey];se.usedTimes--,se.usedTimes===0&&O(A),Object.keys(ue).length===0&&m.delete(H)}n.remove(A)}function O(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let H=A.source,ue=m.get(H);delete ue[y.__cacheKey],a.memory.textures--}function j(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&B(H),A.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(y.__webglFramebuffer[se]))for(let fe=0;fe<y.__webglFramebuffer[se].length;fe++)i.deleteFramebuffer(y.__webglFramebuffer[se][fe]);else i.deleteFramebuffer(y.__webglFramebuffer[se]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[se])}else{if(Array.isArray(y.__webglFramebuffer))for(let se=0;se<y.__webglFramebuffer.length;se++)i.deleteFramebuffer(y.__webglFramebuffer[se]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let se=0;se<y.__webglColorRenderbuffer.length;se++)y.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[se]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ue=A.textures;for(let se=0,fe=ue.length;se<fe;se++){let pe=n.get(ue[se]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(ue[se])}n.remove(A)}let G=0;function K(){G=0}function W(){return G}function ie(A){G=A}function ye(){let A=G;return A>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,A}function q(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function ce(A,y){let H=n.get(A);if(A.isVideoTexture&&ge(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let ue=A.image;if(ue===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{ee(H,A,y);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+y)}function oe(A,y){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ee(H,A,y);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+y)}function Me(A,y){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ee(H,A,y);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+y)}function he(A,y){let H=n.get(A);if(A.version>0&&H.__version!==A.version){be(H,A,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+y)}let Ce={[Bn]:i.REPEAT,[dn]:i.CLAMP_TO_EDGE,[ti]:i.MIRRORED_REPEAT},z={[zt]:i.NEAREST,[Mh]:i.NEAREST_MIPMAP_NEAREST,[Ys]:i.NEAREST_MIPMAP_LINEAR,[ft]:i.LINEAR,[ya]:i.LINEAR_MIPMAP_NEAREST,[Ht]:i.LINEAR_MIPMAP_LINEAR},de={[Eh]:i.NEVER,[El]:i.ALWAYS,[Th]:i.LESS,[bl]:i.LEQUAL,[Ah]:i.EQUAL,[wl]:i.GEQUAL,[Rh]:i.GREATER,[Ch]:i.NOTEQUAL};function Ee(A,y){if(y.type===bn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===ft||y.magFilter===ya||y.magFilter===Ys||y.magFilter===Ht||y.minFilter===ft||y.minFilter===ya||y.minFilter===Ys||y.minFilter===Ht)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Ce[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ce[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ce[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,z[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,z[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,de[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===zt||y.minFilter!==Ys&&y.minFilter!==Ht||y.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Re(A,y){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",C),I(y));let ue=y.source,se=m.get(ue);se===void 0&&(se={},m.set(ue,se));let fe=q(y);if(fe!==A.__cacheKey){se[fe]===void 0&&(se[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),se[fe].usedTimes++;let pe=se[A.__cacheKey];pe!==void 0&&(se[A.__cacheKey].usedTimes--,pe.usedTimes===0&&O(y)),A.__cacheKey=fe,A.__webglTexture=se[fe].texture}return H}function Le(A,y,H){return Math.floor(Math.floor(A/H)/y)}function We(A,y,H,ue){let fe=A.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,H,ue,y.data);else{fe.sort((L,ae)=>L.start-ae.start);let pe=0;for(let L=1;L<fe.length;L++){let ae=fe[pe],ne=fe[L],we=ae.start+ae.count,me=Le(ne.start,y.width,4),Se=Le(ae.start,y.width,4);ne.start<=we+1&&me===Se&&Le(ne.start+ne.count-1,y.width,4)===me?ae.count=Math.max(ae.count,ne.start+ne.count-ae.start):(++pe,fe[pe]=ne)}fe.length=pe+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let L=0,ae=fe.length;L<ae;L++){let ne=fe[L],we=Math.floor(ne.start/4),me=Math.ceil(ne.count/4),Se=we%y.width,He=Math.floor(we/y.width),Je=me,ve=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,He),t.texSubImage2D(i.TEXTURE_2D,0,Se,He,Je,ve,H,ue,y.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,le)}}function ee(A,y,H){let ue=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ue=i.TEXTURE_3D);let se=Re(A,y),fe=y.source;t.bindTexture(ue,A.__webglTexture,i.TEXTURE0+H);let pe=n.get(fe);if(fe.version!==pe.__version||se===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ve=nt.getPrimaries(nt.workingColorSpace),Ge=y.colorSpace===Ct?null:nt.getPrimaries(y.colorSpace),$e=y.colorSpace===Ct||ve===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let re=_(y.image,!1,s.maxTextureSize);re=V(y,re);let le=r.convert(y.format,y.colorSpace),L=r.convert(y.type),ae=T(y.internalFormat,le,L,y.normalized,y.colorSpace,y.isVideoTexture);Ee(ue,y);let ne,we=y.mipmaps,me=y.isVideoTexture!==!0,Se=pe.__version===void 0||se===!0,He=fe.dataReady,Je=b(y,re);if(y.isDepthTexture)ae=g(y.format===Vn,y.type),Se&&(me?t.texStorage2D(i.TEXTURE_2D,1,ae,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,ae,re.width,re.height,0,le,L,null));else if(y.isDataTexture)if(we.length>0){me&&Se&&t.texStorage2D(i.TEXTURE_2D,Je,ae,we[0].width,we[0].height);for(let ve=0,Ge=we.length;ve<Ge;ve++)ne=we[ve],me?He&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,ne.width,ne.height,le,L,ne.data):t.texImage2D(i.TEXTURE_2D,ve,ae,ne.width,ne.height,0,le,L,ne.data);y.generateMipmaps=!1}else me?(Se&&t.texStorage2D(i.TEXTURE_2D,Je,ae,re.width,re.height),He&&We(y,re,le,L)):t.texImage2D(i.TEXTURE_2D,0,ae,re.width,re.height,0,le,L,re.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){me&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,ae,we[0].width,we[0].height,re.depth);for(let ve=0,Ge=we.length;ve<Ge;ve++)if(ne=we[ve],y.format!==wn)if(le!==null)if(me){if(He)if(y.layerUpdates.size>0){let $e=Ll(ne.width,ne.height,y.format,y.type);for(let Pe of y.layerUpdates){let dt=ne.data.subarray(Pe*$e/ne.data.BYTES_PER_ELEMENT,(Pe+1)*$e/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,Pe,ne.width,ne.height,1,le,dt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,ne.width,ne.height,re.depth,le,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,ae,ne.width,ne.height,re.depth,0,ne.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?He&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,ne.width,ne.height,re.depth,le,L,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,ae,ne.width,ne.height,re.depth,0,le,L,ne.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{me&&Se&&t.texStorage2D(i.TEXTURE_2D,Je,ae,we[0].width,we[0].height);for(let ve=0,Ge=we.length;ve<Ge;ve++)ne=we[ve],y.format!==wn?le!==null?me?He&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,ne.width,ne.height,le,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,ae,ne.width,ne.height,0,ne.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?He&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,ne.width,ne.height,le,L,ne.data):t.texImage2D(i.TEXTURE_2D,ve,ae,ne.width,ne.height,0,le,L,ne.data)}else if(y.isDataArrayTexture)if(me){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,ae,re.width,re.height,re.depth),He)if(y.layerUpdates.size>0){let ve=Ll(re.width,re.height,y.format,y.type);for(let Ge of y.layerUpdates){let $e=re.data.subarray(Ge*ve/re.data.BYTES_PER_ELEMENT,(Ge+1)*ve/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,re.width,re.height,1,le,L,$e)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,le,L,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,re.width,re.height,re.depth,0,le,L,re.data);else if(y.isData3DTexture)me?(Se&&t.texStorage3D(i.TEXTURE_3D,Je,ae,re.width,re.height,re.depth),He&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,le,L,re.data)):t.texImage3D(i.TEXTURE_3D,0,ae,re.width,re.height,re.depth,0,le,L,re.data);else if(y.isFramebufferTexture){if(Se)if(me)t.texStorage2D(i.TEXTURE_2D,Je,ae,re.width,re.height);else{let ve=re.width,Ge=re.height;for(let $e=0;$e<Je;$e++)t.texImage2D(i.TEXTURE_2D,$e,ae,ve,Ge,0,le,L,null),ve>>=1,Ge>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let ve=i.canvas;if(ve.hasAttribute("layoutsubtree")||ve.setAttribute("layoutsubtree","true"),re.parentNode!==ve){ve.appendChild(re),d.add(y),ve.onpaint=Ge=>{let $e=Ge.changedElements;for(let Pe of d)$e.includes(Pe.image)&&(Pe.needsUpdate=!0)},ve.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,re);else{let $e=i.RGBA,Pe=i.RGBA,dt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,$e,Pe,dt,re)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(me&&Se){let ve=Z(we[0]);t.texStorage2D(i.TEXTURE_2D,Je,ae,ve.width,ve.height)}for(let ve=0,Ge=we.length;ve<Ge;ve++)ne=we[ve],me?He&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,le,L,ne):t.texImage2D(i.TEXTURE_2D,ve,ae,le,L,ne);y.generateMipmaps=!1}else if(me){if(Se){let ve=Z(re);t.texStorage2D(i.TEXTURE_2D,Je,ae,ve.width,ve.height)}He&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,L,re)}else t.texImage2D(i.TEXTURE_2D,0,ae,le,L,re);M(y)&&y.mipmapsAutoUpdate===!0&&x(ue),pe.__version=fe.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function be(A,y,H){if(y.image.length!==6)return;let ue=Re(A,y),se=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);let fe=n.get(se);if(se.version!==fe.__version||ue===!0){t.activeTexture(i.TEXTURE0+H);let pe=nt.getPrimaries(nt.workingColorSpace),te=y.colorSpace===Ct?null:nt.getPrimaries(y.colorSpace),re=y.colorSpace===Ct||pe===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let le=y.isCompressedTexture||y.image[0].isCompressedTexture,L=y.image[0]&&y.image[0].isDataTexture,ae=[];for(let Pe=0;Pe<6;Pe++)!le&&!L?ae[Pe]=_(y.image[Pe],!0,s.maxCubemapSize):ae[Pe]=L?y.image[Pe].image:y.image[Pe],ae[Pe]=V(y,ae[Pe]);let ne=ae[0],we=r.convert(y.format,y.colorSpace),me=r.convert(y.type),Se=T(y.internalFormat,we,me,y.normalized,y.colorSpace),He=y.isVideoTexture!==!0,Je=fe.__version===void 0||ue===!0,ve=se.dataReady,Ge=b(y,ne);Ee(i.TEXTURE_CUBE_MAP,y);let $e;if(y.isDepthTexture){if(Se=g(y.format===Vn,y.type),Je)if(He)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,ne.width,ne.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Se,ne.width,ne.height,0,we,me,null)}else if(le){He&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,Se,ne.width,ne.height);for(let Pe=0;Pe<6;Pe++){$e=ae[Pe].mipmaps;for(let dt=0;dt<$e.length;dt++){let Ut=$e[dt];y.format!==wn?we!==null?He?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt,0,0,Ut.width,Ut.height,we,Ut.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt,Se,Ut.width,Ut.height,0,Ut.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt,0,0,Ut.width,Ut.height,we,me,Ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt,Se,Ut.width,Ut.height,0,we,me,Ut.data)}}}else{if($e=y.mipmaps,He&&Je){$e.length>0&&Ge++;let Pe=Z(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,Se,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(L){He?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ae[Pe].width,ae[Pe].height,we,me,ae[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Se,ae[Pe].width,ae[Pe].height,0,we,me,ae[Pe].data);for(let dt=0;dt<$e.length;dt++){let Yn=$e[dt].image[Pe].image;He?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt+1,0,0,Yn.width,Yn.height,we,me,Yn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt+1,Se,Yn.width,Yn.height,0,we,me,Yn.data)}}else{He?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,we,me,ae[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Se,we,me,ae[Pe]);for(let dt=0;dt<$e.length;dt++){let Ut=$e[dt];He?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt+1,0,0,we,me,Ut.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,dt+1,Se,we,me,Ut.image[Pe])}}}M(y)&&y.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),fe.__version=se.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function xe(A,y,H,ue,se,fe){let pe=r.convert(H.format,H.colorSpace),te=r.convert(H.type),re=T(H.internalFormat,pe,te,H.normalized,H.colorSpace),le=n.get(y),L=n.get(H);if(L.__renderTarget=y,!le.__hasExternalTextures){let ae=Math.max(1,y.width>>fe),ne=Math.max(1,y.height>>fe);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,fe,re,ae,ne,y.depth,0,pe,te,null):t.texImage2D(se,fe,re,ae,ne,0,pe,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Y(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,se,L.__webglTexture,0,ut(y)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,se,L.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(A,y,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let ue=y.depthTexture,se=ue&&ue.isDepthTexture?ue.type:null,fe=g(y.stencilBuffer,se),pe=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Y(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(y),fe,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(y),fe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,fe,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,A)}else{let ue=y.textures;for(let se=0;se<ue.length;se++){let fe=ue[se],pe=r.convert(fe.format,fe.colorSpace),te=r.convert(fe.type),re=T(fe.internalFormat,pe,te,fe.normalized,fe.colorSpace);Y(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(y),re,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(y),re,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,re,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(A,y,H){let ue=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(y.depthTexture);se.__renderTarget=y;let fe=ue?y.depthTexture.image[0]:y.depthTexture.image;(!se.__webglTexture||fe.width!==y.width||fe.height!==y.height)&&(fe.width=y.width,fe.height=y.height,y.depthTexture.needsUpdate=!0),ue?he(y.depthTexture,0):ce(y.depthTexture,0);let pe=se.__webglTexture,te=ut(y),re=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,le=y.depthTexture.format===Vn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===zn)Y(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,re,pe,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,le,re,pe,0);else if(y.depthTexture.format===Vn)Y(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,re,pe,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,le,re,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(A){let y=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let ue=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ue){let se=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ue.removeEventListener("dispose",se)};ue.addEventListener("dispose",se),y.__depthDisposeCallback=se}y.__boundDepthTexture=ue}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(H)for(let ue=0;ue<6;ue++)ze(y.__webglFramebuffer[ue],A,ue);else A.texture.mipmaps.length>0?ze(y.__webglFramebuffer[0],A,0):ze(y.__webglFramebuffer,A,0);else if(H){y.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ue]),y.__webglDepthbuffer[ue]===void 0)y.__webglDepthbuffer[ue]=i.createRenderbuffer(),Be(y.__webglDepthbuffer[ue],A,!1);else{let se=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=y.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,fe)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Be(y.__webglDepthbuffer,A,!1);else{let se=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(A,y,H){let ue=n.get(A);y!==void 0&&xe(ue.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ve(A)}function je(A){let y=A.texture,H=n.get(A),ue=n.get(y);A.addEventListener("dispose",D),I(A);let se=A.textures,fe=A.isWebGLCubeRenderTarget===!0,pe=se.length>1;if(pe||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=y.version,a.memory.textures++),fe){H.__webglFramebuffer=[];for(let te=0;te<6;te++)if(y.mipmaps.length>0){H.__webglFramebuffer[te]=[];for(let re=0;re<y.mipmaps.length;re++)H.__webglFramebuffer[te][re]=i.createFramebuffer()}else H.__webglFramebuffer[te]=i.createFramebuffer()}else{if(y.mipmaps.length>0){H.__webglFramebuffer=[];for(let te=0;te<y.mipmaps.length;te++)H.__webglFramebuffer[te]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(pe)for(let te=0,re=se.length;te<re;te++){let le=n.get(se[te]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Y(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let te=0;te<se.length;te++){let re=se[te];H.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[te]);let le=r.convert(re.format,re.colorSpace),L=r.convert(re.type),ae=T(re.internalFormat,le,L,re.normalized,re.colorSpace,A.isXRRenderTarget===!0),ne=ut(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,ae,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,H.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Be(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,y);for(let te=0;te<6;te++)if(y.mipmaps.length>0)for(let re=0;re<y.mipmaps.length;re++)xe(H.__webglFramebuffer[te][re],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,re);else xe(H.__webglFramebuffer[te],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);M(y)?x(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let te=0,re=se.length;te<re;te++){let le=se[te],L=n.get(le),ae=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ae=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,L.__webglTexture),Ee(ae,le),xe(H.__webglFramebuffer,A,le,i.COLOR_ATTACHMENT0+te,ae,0),M(le)&&x(ae)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(te=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,ue.__webglTexture),Ee(te,y),y.mipmaps.length>0)for(let re=0;re<y.mipmaps.length;re++)xe(H.__webglFramebuffer[re],A,y,i.COLOR_ATTACHMENT0,te,re);else xe(H.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,te,0);M(y)?x(te):y.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Ve(A)}function N(A){let y=A.textures;for(let H=0,ue=y.length;H<ue;H++){let se=y[H];if(M(se)&&se.mipmapsAutoUpdate===!0){let fe=E(A),pe=n.get(se).__webglTexture;t.bindTexture(fe,pe),x(fe),t.unbindTexture()}}}let Tt=[];function lt(A){if(A.samples>0){if(Y(A)===!1){let y=A.textures,H=A.width,ue=A.height,se=i.COLOR_BUFFER_BIT,fe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(A),te=y.length>1;if(te)for(let le=0;le<y.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let le=0;le<y.length;le++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[le]);let L=n.get(y[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,H,ue,0,0,H,ue,se,i.NEAREST),c===!0&&(Tt.length=0,Tt.push(i.COLOR_ATTACHMENT0+le),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Tt.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let le=0;le<y.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,pe.__webglColorRenderbuffer[le]);let L=n.get(y[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ut(A){return Math.min(s.maxSamples,A.samples)}function Y(A){let y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ge(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function V(A,y){let H=A.colorSpace,ue=A.format,se=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==bi&&H!==Ct&&(nt.getTransfer(H)===ht?(ue!==wn||se!==jt)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",H)),y}function Z(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=ye,this.resetTextureUnits=K,this.getTextureUnits=W,this.setTextureUnits=ie,this.setTexture2D=ce,this.setTexture2DArray=oe,this.setTexture3D=Me,this.setTextureCube=he,this.rebindTextures=it,this.setupRenderTarget=je,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Y,this.dispose=U}function F0(i,e){function t(n,s=Ct){let r,a=nt.getTransfer(s);if(n===jt)return i.UNSIGNED_BYTE;if(n===Sa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_l)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gl)return i.BYTE;if(n===vl)return i.SHORT;if(n===hs)return i.UNSIGNED_SHORT;if(n===Ma)return i.INT;if(n===Sn)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===yl)return i.ALPHA;if(n===Ml)return i.RGB;if(n===wn)return i.RGBA;if(n===zn)return i.DEPTH_COMPONENT;if(n===Vn)return i.DEPTH_STENCIL;if(n===Zs)return i.RED;if(n===wa)return i.RED_INTEGER;if(n===ci)return i.RG;if(n===Ea)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===$s||n===Js||n===Ks||n===Qs)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$s)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$s)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Aa||n===Ra||n===Ca||n===Pa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===La||n===Da||n===Na||n===Ua||n===js||n===Fa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===La)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Da)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Na)return r.COMPRESSED_R11_EAC;if(n===Ua)return r.COMPRESSED_SIGNED_R11_EAC;if(n===js)return r.COMPRESSED_RG11_EAC;if(n===Fa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oa||n===Ba||n===za||n===ka||n===Ha||n===Ga||n===Va||n===Wa||n===qa||n===Xa||n===Ya||n===Za||n===$a||n===Ja)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oa)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ba)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ka)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ha)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ga)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Va)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wa)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qa)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ya)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Za)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$a)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ka||n===Qa||n===ja)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ka)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eo||n===to||n===er||n===no)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===eo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===er)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===no)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var O0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B0=`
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

}`,Xl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Bs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mt({vertexShader:O0,fragmentShader:B0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yl=class extends Tn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,m=null,v=null,S=typeof XRWebGLBinding<"u",p=new Xl,f={},_=t.getContextAttributes(),M=null,x=null,E=[],T=[],g=new _e,b=null,I=null,P=new an;P.viewport=new rt;let C=new an;C.viewport=new rt;let D=[P,C],B=new ga,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ce=E[q];return ce===void 0&&(ce=new ts,E[q]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(q){let ce=E[q];return ce===void 0&&(ce=new ts,E[q]=ce),ce.getGripSpace()},this.getHand=function(q){let ce=E[q];return ce===void 0&&(ce=new ts,E[q]=ce),ce.getHandSpace()};function k(q){let ce=T.indexOf(q.inputSource);if(ce===-1)return;let oe=E[ce];oe!==void 0&&(oe.update(q.inputSource,q.frame,l||a),oe.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",j);for(let q=0;q<E.length;q++){let ce=T[q];ce!==null&&(T[q]=null,E[q].disconnect(ce))}R=null,U=null,p.reset();for(let q in f)delete f[q];if(e.setRenderTarget(M),m=null,u=null,d=null,s=null,x=null,ye.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(g.width,g.height,!1),I!==null){let q=I.camera;q.fov=I.fov,q.zoom=I.zoom,q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",O),s.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,Me=null,he=null;_.depth&&(he=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=_.stencil?Vn:zn,Me=_.stencil?Li:Sn);let Ce={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ce),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Mt(u.textureWidth,u.textureHeight,{format:wn,type:jt,depthTexture:new Gn(u.textureWidth,u.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let oe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new Mt(m.framebufferWidth,m.framebufferHeight,{format:wn,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ye.setContext(s),ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(q){for(let ce=0;ce<q.removed.length;ce++){let oe=q.removed[ce],Me=T.indexOf(oe);Me>=0&&(T[Me]=null,E[Me].disconnect(oe))}for(let ce=0;ce<q.added.length;ce++){let oe=q.added[ce],Me=T.indexOf(oe);if(Me===-1){for(let Ce=0;Ce<E.length;Ce++)if(Ce>=T.length){T.push(oe),Me=Ce;break}else if(T[Ce]===null){T[Ce]=oe,Me=Ce;break}if(Me===-1)break}let he=E[Me];he&&he.connect(oe)}}function G(q,ce){ce===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ce.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ce=q.near,oe=q.far;p.texture!==null&&(p.depthNear>0&&(ce=p.depthNear),p.depthFar>0&&(oe=p.depthFar)),B.near=C.near=P.near=ce,B.far=C.far=P.far=oe,(R!==B.near||U!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),R=B.near,U=B.far),B.layers.mask=q.layers.mask|6,P.layers.mask=B.layers.mask&-5,C.layers.mask=B.layers.mask&-3;let Me=q.parent,he=B.cameras;G(B,Me);for(let Ce=0;Ce<he.length;Ce++)G(he[Ce],Me);B.projectionMatrix.copy(P.projectionMatrix),B.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&q.isPerspectiveCamera&&(I={camera:q,fov:q.fov,zoom:q.zoom}),K(q,B,Me)};function K(q,ce,oe){oe===null?q.matrix.copy(ce.matrixWorld):(q.matrix.copy(oe.matrixWorld),q.matrix.invert(),q.matrix.multiply(ce.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ce.projectionMatrix),q.projectionMatrixInverse.copy(ce.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=$r*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(q){return f[q]};let W=null;function ie(q,ce){if(h=ce.getViewerPose(l||a),v=ce,h!==null){let oe=h.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let Me=!1;oe.length!==B.cameras.length&&(B.cameras.length=0,Me=!0);for(let de=0;de<oe.length;de++){let Ee=oe[de],Re=null;if(m!==null)Re=m.getViewport(Ee);else{let We=d.getViewSubImage(u,Ee);Re=We.viewport,de===0&&(e.setRenderTargetTextures(x,We.colorTexture,We.depthStencilTexture),e.setRenderTarget(x))}let Le=D[de];Le===void 0&&(Le=new an,Le.layers.enable(de),Le.viewport=new rt,D[de]=Le),Le.matrix.fromArray(Ee.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Ee.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Re.x,Re.y,Re.width,Re.height),de===0&&(B.matrix.copy(Le.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Me===!0&&B.cameras.push(Le)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let de=d.getDepthInformation(oe[0]);de&&de.isValid&&de.texture&&p.init(de,s.renderState)}if(he&&he.includes("camera-access")&&S){e.state.unbindTexture(),d=n.getBinding();for(let de=0;de<oe.length;de++){let Ee=oe[de].camera;if(Ee){let Re=f[Ee];Re||(Re=new Bs,f[Ee]=Re);let Le=d.getCameraImage(Ee);Re.sourceTexture=Le}}}}for(let oe=0;oe<E.length;oe++){let Me=T[oe],he=E[oe];Me!==null&&he!==void 0&&he.update(Me,ce,l||a)}W&&W(q,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),v=null}let ye=new uu;ye.setAnimationLoop(ie),this.setAnimationLoop=function(q){W=q},this.dispose=function(){}}},z0=new wt,Mu=new Ye;Mu.set(-1,0,0,0,1,0,0,0,1);function k0(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Cl(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,_,M,x){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),u(p,f),f.isMeshPhysicalMaterial&&m(p,f,x)):f.isMeshMatcapMaterial?(r(p,f),v(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),S(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?c(p,f,_,M):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Qt&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Qt&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let _=e.get(f),M=_.envMap,x=_.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(z0.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Mu),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,_,M){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*_,p.scale.value=M*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,_){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Qt&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,f){f.matcap&&(p.matcap.value=f.matcap)}function S(p,f){let _=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function H0(i,e,t,n){let s={},r={};function a(_,M){let x=M.program;n.uniformBlockBinding(_,x,s[_.id])}function o(_,M){let x=s[_.id];x===void 0&&(v(_),x=c(_),s[_.id]=x,_.addEventListener("dispose",p));let E=M.program;n.updateUBOMapping(_,E);let T=e.render.frame;r[_.id]!==T&&(l(_),r[_.id]=T)}function c(_){let M=i.createBuffer(),x=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,x,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(_){let M=s[_.id],x=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,g=x.length;T<g;T++){let b=x[T];if(Array.isArray(b))for(let I=0,P=b.length;I<P;I++)h(b[I],T,I,E);else h(b,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,x,E){if(u(_,M,x,E)===!0){let T=_.__offset,g=_.value;if(Array.isArray(g)){let b=0;for(let I=0;I<g.length;I++){let P=g[I],C=S(P,!0);d(P,_.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function d(_,M,x){typeof _=="number"||typeof _=="boolean"?M[x]=_:_.isMatrix3?(M[x]=_.elements[0],M[x+1]=_.elements[1],M[x+2]=_.elements[2],M[x+3]=0,M[x+4]=_.elements[3],M[x+5]=_.elements[4],M[x+6]=_.elements[5],M[x+7]=0,M[x+8]=_.elements[6],M[x+9]=_.elements[7],M[x+10]=_.elements[8],M[x+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-x),x):_.toArray(M,x)}function u(_,M,x,E){let T=_.value,g=M+"_"+x;if(Array.isArray(T)){E[g]===void 0&&(E[g]=[]);let b=E[g],I=!1;for(let P=0;P<T.length;P++)m(T[P],b,P)===!0&&(I=!0);return I}return m(T,E,g)}function m(_,M,x){if(M[x]===void 0)return typeof _=="number"||typeof _=="boolean"?M[x]=_:ArrayBuffer.isView(_)?M[x]=_.slice():M[x]=_.clone(),!0;{let E=M[x];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return M[x]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function v(_){let M=_.uniforms,x=0,E=16;for(let g=0,b=M.length;g<b;g++){let I=Array.isArray(M[g])?M[g]:[M[g]];for(let P=0,C=I.length;P<C;P++){let D=I[P],B=Array.isArray(D.value)?D.value:[D.value],R=Array.isArray(M[g])||Array.isArray(D.value),U=x;for(let O=0,j=B.length;O<j;O++){let G=B[O],K=S(G,R),W=x%E,ie=W%K.boundary,ye=W+ie;x+=ie,ye!==0&&E-ye<K.storage&&(x+=E-ye),O===0&&(U=x),x+=K.storage}let k=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new k((x-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}let T=x%E;return T>0&&(x+=E-T),_.__size=x,_.__cache={},this}function S(_,M){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=16,x.storage=48):_.isMatrix4?(x.boundary=16,x.storage=64):_.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(x.boundary=16,x.storage=_.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(_){let M=_.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:f}}var G0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cn=null;function V0(){return Cn===null&&(Cn=new kn(G0,16,16,ci,tn),Cn.name="DFG_LUT",Cn.minFilter=ft,Cn.magFilter=ft,Cn.wrapS=dn,Cn.wrapT=dn,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}var hi=class{constructor(e={}){let{canvas:t=Ih(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=jt}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let S=m,p=new Set([Ta,Ea,wa]),f=new Set([jt,Sn,hs,Li,Sa,ba]),_=new Uint32Array(4),M=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},E=null,T=null,g=[],b=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,C=!1,D=null,B=null,R=null,U=null;this._outputColorSpace=rn;let k=0,O=0,j=null,G=-1,K=null,W=new rt,ie=new rt,ye=null,q=new Qe(0),ce=0,oe=t.width,Me=t.height,he=1,Ce=null,z=null,de=new rt(0,0,oe,Me),Ee=new rt(0,0,oe,Me),Re=!1,Le=new Ei,We=new ea,ee=!1,be=!1,xe=new wt,Be=new J,ze=new rt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function je(){return j===null?he:1}let N=n;function Tt(w,F){return t.getContext(w,F)}let lt,ut,Y,ge,V,Z,A,y,H,ue,se,fe,pe,te,re,le,L,ae,ne,we,me,Se,He;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),N===null){let F="webgl2";if(N=Tt(F,w),N===null)throw Tt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(w){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Xe("WebGLRenderer: "+w.message),w}function Je(){lt=new eg(N),lt.init(),me=new F0(N,lt),ut=new Vm(N,lt,e,me),Y=new N0(N,lt),ut.reversedDepthBuffer&&u&&Y.buffers.depth.setReversed(!0),B=N.createFramebuffer(),R=N.createFramebuffer(),U=N.createFramebuffer(),ge=new ig(N),V=new y0,Z=new U0(N,lt,Y,V,ut,me,ge),A=new jm(P),y=new rf(N),Se=new Hm(N,y),H=new tg(N,y,ge,Se),ue=new rg(N,H,y,Se,ge),ae=new sg(N,ut,Z),re=new Wm(V),se=new _0(P,A,lt,ut,Se,re),fe=new k0(P,V),pe=new S0,te=new R0(lt),L=new km(P,A,Y,ue,v,c),le=new D0(P,ue,ut),He=new H0(N,ge,ut,Y),ne=new Gm(N,lt,ge),we=new ng(N,lt,ge),ge.programs=se.programs,P.capabilities=ut,P.extensions=lt,P.properties=V,P.renderLists=pe,P.shadowMap=le,P.state=Y,P.info=ge}S!==jt&&(I=new og(S,t.width,t.height,o,s,r));let ve=new Yl(P,N);this.xr=ve,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=lt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=lt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(w){w!==void 0&&(he=w,this.setSize(oe,Me,!1))},this.getSize=function(w){return w.set(oe,Me)},this.setSize=function(w,F,Q=!0){if(ve.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=w,Me=F,t.width=Math.floor(w*he),t.height=Math.floor(F*he),Q===!0&&(t.style.width=w+"px",t.style.height=F+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(oe*he,Me*he).floor()},this.setDrawingBufferSize=function(w,F,Q){oe=w,Me=F,he=Q,t.width=Math.floor(w*Q),t.height=Math.floor(F*Q),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(S===jt){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(W)},this.getViewport=function(w){return w.copy(de)},this.setViewport=function(w,F,Q,X){w.isVector4?de.set(w.x,w.y,w.z,w.w):de.set(w,F,Q,X),Y.viewport(W.copy(de).multiplyScalar(je()).round())},this.getScissor=function(w){return w.copy(Ee)},this.setScissor=function(w,F,Q,X){w.isVector4?Ee.set(w.x,w.y,w.z,w.w):Ee.set(w,F,Q,X),Y.scissor(ie.copy(Ee).multiplyScalar(je()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(w){Y.setScissorTest(Re=w)},this.setOpaqueSort=function(w){Ce=w},this.setTransparentSort=function(w){z=w},this.getClearColor=function(w){return w.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,Q=!0){let X=0;if(w){let $=!1;if(j!==null){let Ae=j.texture.format;$=p.has(Ae)}if($){let Ae=j.texture.type,Ne=f.has(Ae),Te=L.getClearColor(),De=L.getClearAlpha(),ke=Te.r,Ze=Te.g,et=Te.b;Ne?(_[0]=ke,_[1]=Ze,_[2]=et,_[3]=De,N.clearBufferuiv(N.COLOR,0,_)):(M[0]=ke,M[1]=Ze,M[2]=et,M[3]=De,N.clearBufferiv(N.COLOR,0,M))}else X|=N.COLOR_BUFFER_BIT}F&&(X|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),L.dispose(),pe.dispose(),te.dispose(),Z.dispose(),V.dispose(),A.dispose(),ue.dispose(),H.dispose(),Se.dispose(),He.dispose(),se.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",cc),ve.removeEventListener("sessionend",hc),fi.stop()};function Ge(w){w.preventDefault(),Al("WebGLRenderer: Context Lost."),C=!0}function $e(){Al("WebGLRenderer: Context Restored."),C=!1;let w=ge.autoReset,F=le.enabled,Q=le.autoUpdate,X=le.needsUpdate,$=le.type;Je(),ge.autoReset=w,le.enabled=F,le.autoUpdate=Q,le.needsUpdate=X,le.type=$}function Pe(w){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function dt(w){let F=w.target;F.removeEventListener("dispose",dt),Ut(F)}function Ut(w){Yn(w),V.remove(w)}function Yn(w){let F=V.get(w).programs;F!==void 0&&(F.forEach(function(Q){se.releaseProgram(Q)}),w.isShaderMaterial&&se.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,Q,X,$,Ae){F===null&&(F=Ve);let Ne=$.isMesh&&$.matrixWorld.determinantAffine()<0,Te=$u(w,F,Q,X,$);Y.setMaterial(X,Ne);let De=Q.index,ke=1;if(X.wireframe===!0){if(De=H.getWireframeAttribute(Q),De===void 0)return;ke=2}let Ze=Q.drawRange,et=Q.attributes.position,Fe=Ze.start*ke,tt=(Ze.start+Ze.count)*ke;Ae!==null&&(Fe=Math.max(Fe,Ae.start*ke),tt=Math.min(tt,(Ae.start+Ae.count)*ke)),De!==null?(Fe=Math.max(Fe,0),tt=Math.min(tt,De.count)):et!=null&&(Fe=Math.max(Fe,0),tt=Math.min(tt,et.count));let At=tt-Fe;if(At<0||At===1/0)return;Se.setup($,X,Te,Q,De);let vt,pt=ne;if(De!==null&&(vt=y.get(De),pt=we,pt.setIndex(vt)),$.isMesh)X.wireframe===!0?(Y.setLineWidth(X.wireframeLinewidth*je()),pt.setMode(N.LINES)):pt.setMode(N.TRIANGLES);else if($.isLine){let Vt=X.linewidth;Vt===void 0&&(Vt=1),Y.setLineWidth(Vt*je()),$.isLineSegments?pt.setMode(N.LINES):$.isLineLoop?pt.setMode(N.LINE_LOOP):pt.setMode(N.LINE_STRIP)}else $.isPoints?pt.setMode(N.POINTS):$.isSprite&&pt.setMode(N.TRIANGLES);if($.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))pt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Vt=$._multiDrawStarts,Oe=$._multiDrawCounts,Jt=$._multiDrawCount,ct=De?y.get(De).bytesPerElement:1,pi=V.get(X).currentProgram.getUniforms();for(let Wt=0;Wt<Jt;Wt++)pi.setValue(N,"_gl_DrawID",Wt),pt.render(Vt[Wt]/ct,Oe[Wt])}else if($.isInstancedMesh)pt.renderInstances(Fe,At,$.count);else if(Q.isInstancedBufferGeometry){let Vt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Oe=Math.min(Q.instanceCount,Vt);pt.renderInstances(Fe,At,Oe)}else pt.render(Fe,At)};function lc(w,F,Q,X){D!==null&&w.isNodeMaterial&&D.setObject(X,w),ee===!0&&re.setState(w,Q,!1),w.transparent===!0&&w.side===mn&&w.forceSinglePass===!1?(w.side=Qt,w.needsUpdate=!0,_s(w,F,X),w.side=li,w.needsUpdate=!0,_s(w,F,X),w.side=mn):_s(w,F,X)}this.compile=function(w,F,Q=null){Q===null&&(Q=w),D!==null&&D.renderStart(w,F,Q),T=te.get(Q),T.init(F),b.push(T),Q.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(T.pushLight($),$.castShadow&&T.pushShadow($))}),w!==Q&&w.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(T.pushLight($),$.castShadow&&T.pushShadow($))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),be=this.localClippingEnabled,ee=re.init(this.clippingPlanes,be),ee===!0&&re.setGlobalState(this.clippingPlanes,F),D!==null&&le.render(T.state.shadowsArray,Q,F);let X=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Ae=$.material;if(Ae)if(Array.isArray(Ae))for(let Ne=0;Ne<Ae.length;Ne++){let Te=Ae[Ne];lc(Te,Q,F,$),X.add(Te)}else lc(Ae,Q,F,$),X.add(Ae)}),T=b.pop(),D!==null&&D.renderEnd(),X},this.compileAsync=function(w,F,Q=null){let X=this.compile(w,F,Q);return new Promise($=>{function Ae(){if(X.forEach(function(Ne){let De=V.get(Ne).currentProgram;(De===void 0||De.isReady())&&X.delete(Ne)}),X.size===0){$(w);return}setTimeout(Ae,10)}lt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let So=null;function Yu(w){So&&So(w)}function cc(){fi.stop()}function hc(){fi.start()}let fi=new uu;fi.setAnimationLoop(Yu),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(w){So=w,ve.setAnimationLoop(w),w===null?fi.stop():fi.start()},ve.addEventListener("sessionstart",cc),ve.addEventListener("sessionend",hc),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(w,F);let Q=ve.enabled===!0&&ve.isPresenting===!0,X=I!==null&&(j===null||Q)&&I.begin(P,j);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(F),F=ve.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,F,j),T=te.get(w,b.length),T.init(F),T.state.textureUnits=Z.getTextureUnits(),b.push(T),xe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?We.setFromArrayCamera(F):Le.setFromProjectionMatrix(xe,fn,F.reversedDepth),be=this.localClippingEnabled,ee=re.init(this.clippingPlanes,be),E=pe.get(w,g.length),E.init(),g.push(E),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let Ne=P.xr.getDepthSensingMesh();Ne!==null&&bo(Ne,F,-1/0,P.sortObjects)}bo(w,F,0,P.sortObjects),E.finish(),D!==null&&D.updateLights(T.state.lightsArray),P.sortObjects===!0&&E.sort(Ce,z),it=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,it&&L.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),ee===!0&&re.beginShadows();let $=T.state.shadowsArray;if(le.render($,w,F),ee===!0&&re.endShadows(),(X&&I.hasRenderPass())===!1){let Ne=E.opaque,Te=E.transmissive;if(T.setupLights(),F.isArrayCamera){let De=F.cameras;if(Te.length>0)for(let ke=0,Ze=De.length;ke<Ze;ke++){let et=De[ke];dc(Ne,Te,w,et)}it&&L.render(w);for(let ke=0,Ze=De.length;ke<Ze;ke++){let et=De[ke];uc(E,w,et,et.viewport)}}else Te.length>0&&dc(Ne,Te,w,F),it&&L.render(w),uc(E,w,F)}j!==null&&O===0&&(Z.updateMultisampleRenderTarget(j),Z.updateRenderTargetMipmap(j)),X&&I.end(P),w.isScene===!0&&w.onAfterRender(P,w,F),Se.resetDefaultState(),G=-1,K=null,b.pop(),b.length>0?(T=b[b.length-1],Z.setTextureUnits(T.state.textureUnits),ee===!0&&re.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,D!==null&&D.renderEnd()};function bo(w,F,Q,X){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)Q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Ne=F.isArrayCamera?We:Le;if(!w.frustumCulled||w.intersectsFrustum(Ne)){X&&ze.setFromMatrixPosition(w.matrixWorld).applyMatrix4(xe);let Te=ue.update(w),De=w.material;De.visible&&E.push(w,Te,De,Q,ze.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let Ne=F.isArrayCamera?We:Le;if(!w.frustumCulled||w.intersectsFrustum(Ne)){let Te=ue.update(w),De=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ze.copy(w.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),ze.copy(Te.boundingSphere.center)),ze.applyMatrix4(w.matrixWorld).applyMatrix4(xe)),Array.isArray(De)){let ke=Te.groups;for(let Ze=0,et=ke.length;Ze<et;Ze++){let Fe=ke[Ze],tt=De[Fe.materialIndex];tt&&tt.visible&&E.push(w,Te,tt,Q,ze.z,Fe,F)}}else De.visible&&E.push(w,Te,De,Q,ze.z,null,F)}}}let Ae=w.children;for(let Ne=0,Te=Ae.length;Ne<Te;Ne++)bo(Ae[Ne],F,Q,X)}function uc(w,F,Q,X){let{opaque:$,transmissive:Ae,transparent:Ne}=w;T.setupLightsView(Q),ee===!0&&re.setGlobalState(P.clippingPlanes,Q),X&&Y.viewport(W.copy(X)),$.length>0&&ur($,F,Q),Ae.length>0&&ur(Ae,F,Q),Ne.length>0&&ur(Ne,F,Q),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function dc(w,F,Q,X){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[X.id]===void 0){let Fe=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[X.id]=new Mt(1,1,{generateMipmaps:!0,type:Fe?tn:jt,minFilter:Ht,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let Ae=T.state.transmissionRenderTarget[X.id],Ne=X.viewport||W;Ae.setSize(Ne.z*P.transmissionResolutionScale,Ne.w*P.transmissionResolutionScale);let Te=P.getRenderTarget(),De=P.getActiveCubeFace(),ke=P.getActiveMipmapLevel();P.setRenderTarget(Ae),P.getClearColor(q),ce=P.getClearAlpha(),ce<1&&P.setClearColor(16777215,.5),P.clear(),it&&L.render(Q);let Ze=P.toneMapping;P.toneMapping=Rn;let et=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),T.setupLightsView(X),ee===!0&&re.setGlobalState(P.clippingPlanes,X),ur(w,Q,X),Z.updateMultisampleRenderTarget(Ae),Z.updateRenderTargetMipmap(Ae),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let tt=0,At=F.length;tt<At;tt++){let vt=F[tt],{object:pt,geometry:Vt,material:Oe,group:Jt}=vt;if(Oe.side===mn&&pt.layers.test(X.layers)){let ct=Oe.side;Oe.side=Qt,Oe.needsUpdate=!0,fc(pt,Q,X,Vt,Oe,Jt),Oe.side=ct,Oe.needsUpdate=!0,Fe=!0}}Fe===!0&&(Z.updateMultisampleRenderTarget(Ae),Z.updateRenderTargetMipmap(Ae))}P.setRenderTarget(Te,De,ke),P.setClearColor(q,ce),et!==void 0&&(X.viewport=et),P.toneMapping=Ze}function ur(w,F,Q){let X=F.isScene===!0?F.overrideMaterial:null;for(let $=0,Ae=w.length;$<Ae;$++){let Ne=w[$],{object:Te,geometry:De,group:ke}=Ne,Ze=Ne.material;Ze.allowOverride===!0&&X!==null&&(Ze=X),Te.layers.test(Q.layers)&&fc(Te,F,Q,De,Ze,ke)}}function fc(w,F,Q,X,$,Ae){D!==null&&$.isNodeMaterial&&D.setObject(w,$),w.onBeforeRender(P,F,Q,X,$,Ae),w.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(P,F,Q,X,w,Ae),$.transparent===!0&&$.side===mn&&$.forceSinglePass===!1?($.side=Qt,$.needsUpdate=!0,P.renderBufferDirect(Q,F,X,$,w,Ae),$.side=li,$.needsUpdate=!0,P.renderBufferDirect(Q,F,X,$,w,Ae),$.side=mn):P.renderBufferDirect(Q,F,X,$,w,Ae),w.onAfterRender(P,F,Q,X,$,Ae)}function pc(w){let F=0;for(let Q of w)Q.texture!==null&&F++;return F}function _s(w,F,Q){F.isScene!==!0&&(F=Ve);let X=V.get(w),$=T.state.lights,Ae=T.state.shadowsArray,Ne=$.state.version,Te=se.getParameters(w,$.state,Ae,F,Q,T.state.lightProbeGridArray),De=se.getProgramCacheKey(Te),ke=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,X.fog=F.fog;let Ze=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=A.get(w.envMap||X.environment,Ze),X.envMapRotation=X.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,ke===void 0&&(w.addEventListener("dispose",dt),ke=new Map,X.programs=ke,X.programVariants=new Map);let et=ke.get(De);if(et!==void 0){if(X.currentProgram===et&&X.lightsStateVersion===Ne)return gc(w,Te),et}else Te.uniforms=se.getUniforms(w),D!==null&&w.isNodeMaterial&&D.build(w,Q,Te),w.onBeforeCompile(Te,P),et=se.acquireProgram(Te,De),ke.set(De,et),X.uniforms=Te.uniforms;let Fe=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Fe.clippingPlanes=re.uniform),gc(w,Te),X.needsLights=Ku(w),X.lightsStateVersion=Ne,X.needsLights&&(Fe.ambientLightColor.value=$.state.ambient,Fe.lightProbe.value=$.state.probe,Fe.sunLights.value=$.state.sun,Fe.sunLightShadows.value=$.state.sunShadow,Fe.directionalLights.value=$.state.directional,Fe.directionalLightShadows.value=$.state.directionalShadow,Fe.spotLights.value=$.state.spot,Fe.spotLightShadows.value=$.state.spotShadow,Fe.rectAreaLights.value=$.state.rectArea,Fe.ltc_1.value=$.state.rectAreaLTC1,Fe.ltc_2.value=$.state.rectAreaLTC2,Fe.pointLights.value=$.state.point,Fe.pointLightShadows.value=$.state.pointShadow,Fe.hemisphereLights.value=$.state.hemi,Fe.sunShadowMatrix.value=$.state.sunShadowMatrix,Fe.sunShadowCascade.value=$.state.sunShadowCascade,Fe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Fe.spotLightMatrix.value=$.state.spotLightMatrix,Fe.spotLightMap.value=$.state.spotLightMap,Fe.pointShadowMatrix.value=$.state.pointShadowMatrix),X.numLightProbeGrids=pc(T.state.lightProbeGridArray),X.currentProgram=et,X.uniformsList=null,et}function Zu(w,F,Q,X,$){let Ae=V.get(w),Ne=Ae.currentProgram.id+","+X+","+$,Te=Ae.programVariants.get(Ne);return Te===void 0?(Te=_s(w,F,Q),Ae.programVariants.set(Ne,Te)):(Ae.currentProgram=Te,Ae.uniformsList=null,Ae.outputColorSpace=X,Ae.toneMapping=$),Te}function mc(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=us.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function gc(w,F){let Q=V.get(w);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function $u(w,F,Q,X,$){F.isScene!==!0&&(F=Ve),Z.resetTextureUnits();let Ae=F.fog,Ne=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?F.environment:null,Te=j===null?P.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:nt.workingColorSpace,De=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,ke=A.get(X.envMap||Ne,De),Ze=X.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,et=!!Q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Fe=!!Q.morphAttributes.position,tt=!!Q.morphAttributes.normal,At=!!Q.morphAttributes.color,vt=Rn;X.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(vt=P.toneMapping);let pt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Vt=pt!==void 0?pt.length:0,Oe=V.get(X),Jt=T.state.lights;if(ee===!0&&(be===!0||w!==K)){let St=w===K&&X.id===G;re.setState(X,w,St)}let ct=!1,pi=!1;X.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==Jt.state.version||$.isBatchedMesh&&Oe.batching===!1||!$.isBatchedMesh&&Oe.batching===!0||$.isBatchedMesh&&Oe.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Oe.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Oe.instancing===!1||!$.isInstancedMesh&&Oe.instancing===!0||$.isSkinnedMesh&&Oe.skinning===!1||!$.isSkinnedMesh&&Oe.skinning===!0||$.isInstancedMesh&&Oe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Oe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Oe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Oe.instancingMorph===!1&&$.morphTexture!==null||Oe.envMap!==ke||X.fog===!0&&Oe.fog!==Ae||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==re.numPlanes||Oe.numIntersection!==re.numIntersection)||Oe.vertexAlphas!==Ze||Oe.vertexTangents!==et||Oe.morphTargets!==Fe||Oe.morphNormals!==tt||Oe.morphColors!==At||Oe.morphTargetsCount!==Vt||Oe.numLightProbeGrids!==pc(T.state.lightProbeGridArray)?ct=!0:(Oe.outputColorSpace!==Te||Oe.toneMapping!==vt)&&(pi=!0):(ct=!0,Oe.__version=X.version);let Wt=Oe.currentProgram;(ct===!0||pi===!0)&&(Wt=pi===!0?Zu(X,F,$,Te,vt):_s(X,F,$),D&&X.isNodeMaterial&&D.onUpdateProgram(X,Wt,Oe));let dr=!1,Zn=!1,mi=!1,at=Wt.getUniforms(),Gt=Oe.uniforms;if(Y.useProgram(Wt.program)&&(dr=!0,Zn=!0,mi=!0),X.id!==G&&(G=X.id,Zn=!0),dr||K!==w){Y.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),at.setValue(N,"projectionMatrix",w.projectionMatrix),at.setValue(N,"viewMatrix",w.matrixWorldInverse);let Ft=at.map.cameraPosition;Ft!==void 0&&Ft.setValue(N,Be.setFromMatrixPosition(w.matrixWorld)),ut.logarithmicDepthBuffer&&at.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&at.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,Zn=!0,mi=!0)}if(Oe.needsLights&&(Jt.state.sunShadowMap.length>0&&at.setValue(N,"sunShadowMap",Jt.state.sunShadowMap,Z),Jt.state.directionalShadowMap.length>0&&at.setValue(N,"directionalShadowMap",Jt.state.directionalShadowMap,Z),Jt.state.spotShadowMap.length>0&&at.setValue(N,"spotShadowMap",Jt.state.spotShadowMap,Z),Jt.state.pointShadowMap.length>0&&at.setValue(N,"pointShadowMap",Jt.state.pointShadowMap,Z)),$.isSkinnedMesh){at.setOptional(N,$,"bindMatrix"),at.setOptional(N,$,"bindMatrixInverse");let St=$.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),at.setValue(N,"boneTexture",St.boneTexture,Z))}$.isBatchedMesh&&(at.setOptional(N,$,"batchingTexture"),at.setValue(N,"batchingTexture",$._matricesTexture,Z),at.setOptional(N,$,"batchingIdTexture"),at.setValue(N,"batchingIdTexture",$._indirectTexture,Z),at.setOptional(N,$,"batchingColorTexture"),$._colorsTexture!==null&&at.setValue(N,"batchingColorTexture",$._colorsTexture,Z));let vn=Q.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&ae.update($,Q,Wt),(Zn||Oe.receiveShadow!==$.receiveShadow)&&(Oe.receiveShadow=$.receiveShadow,at.setValue(N,"receiveShadow",$.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&F.environment!==null&&(Gt.envMapIntensity.value=F.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=V0()),Zn){if(at.setValue(N,"toneMappingExposure",P.toneMappingExposure),Oe.needsLights&&Ju(Gt,mi),Ae&&X.fog===!0&&fe.refreshFogUniforms(Gt,Ae),fe.refreshMaterialUniforms(Gt,X,he,Me,T.state.transmissionRenderTarget[w.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let St=x,Ft=0;for(let In of T.state.lightProbeGridArray)In.texture!==null&&(St.textures[Ft]=In.texture,St.min[Ft]=In.boundingBox.min,St.max[Ft]=In.boundingBox.max,St.resolution[Ft]=In.resolution,Ft++);for(let In in St)St[In].length=Ft;Gt.probesSH.value=St.textures,Gt.probesMin.value=St.min,Gt.probesMax.value=St.max,Gt.probesResolution.value=St.resolution}us.upload(N,mc(Oe),Gt,Z)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(us.upload(N,mc(Oe),Gt,Z),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&at.setValue(N,"center",$.center),at.setValue(N,"modelViewMatrix",$.modelViewMatrix),at.setValue(N,"normalMatrix",$.normalMatrix),at.setValue(N,"modelMatrix",$.matrixWorld),X.uniformsGroups!==void 0){let St=X.uniformsGroups;for(let Ft=0,In=St.length;Ft<In;Ft++){let xc=St[Ft];He.update(xc,Wt),He.bind(xc,Wt)}}return Wt}function Ju(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Ku(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,F,Q){let X=V.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),V.get(w.texture).__webglTexture=F,V.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let Q=V.get(w);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,Q=0){j=w,k=F,O=Q;let X=null,$=!1,Ae=!1;if(w){let Te=V.get(w);if(Te.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(N.FRAMEBUFFER,Te.__webglFramebuffer),W.copy(w.viewport),ie.copy(w.scissor),ye=w.scissorTest,Y.viewport(W),Y.scissor(ie),Y.setScissorTest(ye),G=-1;return}else if(Te.__webglFramebuffer===void 0)Z.setupRenderTarget(w);else if(Te.__hasExternalTextures)Z.rebindTextures(w,V.get(w.texture).__webglTexture,V.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ze=w.depthTexture;if(Te.__boundDepthTexture!==Ze){if(Ze!==null&&V.has(Ze)&&(w.width!==Ze.image.width||w.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(w)}}let De=w.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ae=!0);let ke=V.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ke[F])?X=ke[F][Q]:X=ke[F],$=!0):w.samples>0&&Z.useMultisampledRTT(w)===!1?X=V.get(w).__webglMultisampledFramebuffer:Array.isArray(ke)?X=ke[Q]:X=ke,W.copy(w.viewport),ie.copy(w.scissor),ye=w.scissorTest}else W.copy(de).multiplyScalar(he).floor(),ie.copy(Ee).multiplyScalar(he).floor(),ye=Re;if(Q!==0&&(X=B),Y.bindFramebuffer(N.FRAMEBUFFER,X)&&Y.drawBuffers(w,X),Y.viewport(W),Y.scissor(ie),Y.setScissorTest(ye),$){let Te=V.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,Te.__webglTexture,Q)}else if(Ae){let Te=F;for(let De=0;De<w.textures.length;De++){let ke=V.get(w.textures[De]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+De,ke.__webglTexture,Q,Te)}}else if(w!==null&&Q!==0){let Te=V.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Te.__webglTexture,Q)}G=-1};function vc(w){let F=V.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=ut.textureFormatReadable(w.format),F.__typeReadable=ut.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,Q,X,$,Ae,Ne,Te=0){if(!(w&&w.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=V.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ne!==void 0&&(De=De[Ne],Array.isArray(De)&&(De=De[0])),De){Y.bindFramebuffer(N.FRAMEBUFFER,De);try{let ke=w.textures[Te],Ze=ke.format,et=ke.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Te);let Fe=vc(ke);if(Fe.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-X&&Q>=0&&Q<=w.height-$&&N.readPixels(F,Q,X,$,me.convert(Ze),me.convert(et),Ae)}finally{let ke=j!==null?V.get(j).__webglFramebuffer:null;Y.bindFramebuffer(N.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(w,F,Q,X,$,Ae,Ne,Te=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=V.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ne!==void 0&&(De=De[Ne],Array.isArray(De)&&(De=De[0])),De)if(F>=0&&F<=w.width-X&&Q>=0&&Q<=w.height-$){Y.bindFramebuffer(N.FRAMEBUFFER,De);let ke=w.textures[Te],Ze=ke.format,et=ke.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Te);let Fe=vc(ke);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,tt),N.bufferData(N.PIXEL_PACK_BUFFER,Ae.byteLength,N.STREAM_READ),N.readPixels(F,Q,X,$,me.convert(Ze),me.convert(et),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let At=j!==null?V.get(j).__webglFramebuffer:null;Y.bindFramebuffer(N.FRAMEBUFFER,At);let vt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Dh(N,vt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,tt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ae),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(tt),N.deleteSync(vt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,Q=0){let X=Math.pow(2,-Q),$=Math.floor(w.image.width*X),Ae=Math.floor(w.image.height*X),Ne=F!==null?F.x:0,Te=F!==null?F.y:0;Z.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,Q,0,0,Ne,Te,$,Ae),Y.unbindTexture()},this.copyTextureToTexture=function(w,F,Q=null,X=null,$=0,Ae=0){let Ne,Te,De,ke,Ze,et,Fe,tt,At,vt=w.isCompressedTexture?w.mipmaps[Ae]:w.image;if(Q!==null)Ne=Q.max.x-Q.min.x,Te=Q.max.y-Q.min.y,De=Q.isBox3?Q.max.z-Q.min.z:1,ke=Q.min.x,Ze=Q.min.y,et=Q.isBox3?Q.min.z:0;else{let at=Math.pow(2,-$);Ne=Math.floor(vt.width*at),Te=Math.floor(vt.height*at),w.isDataArrayTexture?De=vt.depth:w.isData3DTexture?De=Math.floor(vt.depth*at):De=1,ke=0,Ze=0,et=0}X!==null?(Fe=X.x,tt=X.y,At=X.z):(Fe=0,tt=0,At=0);let pt=me.convert(F.format),Vt=me.convert(F.type),Oe;F.isData3DTexture?(Z.setTexture3D(F,0),Oe=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Z.setTexture2DArray(F,0),Oe=N.TEXTURE_2D_ARRAY):(Z.setTexture2D(F,0),Oe=N.TEXTURE_2D),Y.activeTexture(N.TEXTURE0),Y.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),Y.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),Y.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);let Jt=Y.getParameter(N.UNPACK_ROW_LENGTH),ct=Y.getParameter(N.UNPACK_IMAGE_HEIGHT),pi=Y.getParameter(N.UNPACK_SKIP_PIXELS),Wt=Y.getParameter(N.UNPACK_SKIP_ROWS),dr=Y.getParameter(N.UNPACK_SKIP_IMAGES);Y.pixelStorei(N.UNPACK_ROW_LENGTH,vt.width),Y.pixelStorei(N.UNPACK_IMAGE_HEIGHT,vt.height),Y.pixelStorei(N.UNPACK_SKIP_PIXELS,ke),Y.pixelStorei(N.UNPACK_SKIP_ROWS,Ze),Y.pixelStorei(N.UNPACK_SKIP_IMAGES,et);let Zn=w.isDataArrayTexture||w.isData3DTexture,mi=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let at=V.get(w),Gt=V.get(F),vn=V.get(at.__renderTarget),St=V.get(Gt.__renderTarget);Y.bindFramebuffer(N.READ_FRAMEBUFFER,vn.__webglFramebuffer),Y.bindFramebuffer(N.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Ft=0;Ft<De;Ft++)Zn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,V.get(w).__webglTexture,$,et+Ft),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,V.get(F).__webglTexture,Ae,At+Ft)),N.blitFramebuffer(ke,Ze,ke+Ne,Ze+Te,Fe,tt,Fe+Ne,tt+Te,N.DEPTH_BUFFER_BIT,N.NEAREST);Y.bindFramebuffer(N.READ_FRAMEBUFFER,null),Y.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||V.has(w)){let at=V.get(w),Gt=V.get(F);Y.bindFramebuffer(N.READ_FRAMEBUFFER,R),Y.bindFramebuffer(N.DRAW_FRAMEBUFFER,U);for(let vn=0;vn<De;vn++)Zn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,at.__webglTexture,$,et+vn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,at.__webglTexture,$),mi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gt.__webglTexture,Ae,At+vn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Gt.__webglTexture,Ae),$!==0?N.blitFramebuffer(ke,Ze,ke+Ne,Ze+Te,Fe,tt,Fe+Ne,tt+Te,N.COLOR_BUFFER_BIT,N.NEAREST):mi?N.copyTexSubImage3D(Oe,Ae,Fe,tt,At+vn,ke,Ze,Ne,Te):N.copyTexSubImage2D(Oe,Ae,Fe,tt,ke,Ze,Ne,Te);Y.bindFramebuffer(N.READ_FRAMEBUFFER,null),Y.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else mi?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Oe,Ae,Fe,tt,At,Ne,Te,De,pt,Vt,vt.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Oe,Ae,Fe,tt,At,Ne,Te,De,pt,vt.data):N.texSubImage3D(Oe,Ae,Fe,tt,At,Ne,Te,De,pt,Vt,vt):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ae,Fe,tt,Ne,Te,pt,Vt,vt.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ae,Fe,tt,vt.width,vt.height,pt,vt.data):N.texSubImage2D(N.TEXTURE_2D,Ae,Fe,tt,Ne,Te,pt,Vt,vt);Y.pixelStorei(N.UNPACK_ROW_LENGTH,Jt),Y.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ct),Y.pixelStorei(N.UNPACK_SKIP_PIXELS,pi),Y.pixelStorei(N.UNPACK_SKIP_ROWS,Wt),Y.pixelStorei(N.UNPACK_SKIP_IMAGES,dr),Ae===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&N.generateMipmap(Oe),Y.unbindTexture()},this.initRenderTarget=function(w){V.get(w).__webglFramebuffer===void 0&&Z.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Z.setTextureCube(w,0):w.isData3DTexture?Z.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Z.setTexture2DArray(w,0):Z.setTexture2D(w,0),Y.unbindTexture()},this.resetState=function(){k=0,O=0,j=null,Y.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var W0=1.7,ms=32,q0=i=>i.toFixed(4),ps=(i,e,t)=>{let n=Math.min(Math.max((t-i)/(e-i),0),1);return n*n*(3-2*n)},$l=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Zl=(i,e)=>{let t=Math.floor(i),n=i-t;return $l(t,e)*(1-n)+$l(t+1,e)*n-.5};function X0(i,e){let t=[],n=(u,m,v)=>{let S=Math.random()*6.283;for(let p=0;p<u;p++){let f=S+(p+(Math.random()-.5)*.62)/u*6.283,_=i*m*(1+(Math.random()-.5)*v);t.push([Math.cos(f)*_,Math.sin(f)*_])}};e.forEach(u=>n(...u));for(let u=0,m=t.length;u<7;u++){let v=t[Math.floor(Math.random()*m)],S=Math.random()*6.283,p=i*(.13+.07*Math.random());t.push([v[0]+Math.cos(S)*p,v[1]+Math.sin(S)*p])}let s=Math.min(t.length,ms-1),r=Math.random()*3.14,a=Math.cos(r),o=Math.sin(r),c=1.55;t.length=s,n(13,1.2,.16),n(10,1.75,.1);let l=([u,m])=>[(u*a+m*o)/c,-u*o+m*a],h=(u,m)=>[u*c*a-m*o,u*c*o+m*a];for(let u=0;u<t.length;u++)t[u]=l(t[u]);let d=[];for(let u=0;u<s;u++){let[m,v]=t[u],S=[[-3,-3,-1],[3,-3,-1],[3,3,-1],[-3,3,-1]];for(let f=0;f<t.length&&S.length;f++){if(f===u)continue;let _=t[f][0]-m,M=t[f][1]-v,x=(t[f][0]**2+t[f][1]**2-m*m-v*v)/2,E=[];for(let T=0;T<S.length;T++){let g=S[T],b=S[(T+1)%S.length],I=g[0]*_+g[1]*M-x,P=b[0]*_+b[1]*M-x;if(I<=0&&E.push(g),I<=0!=P<=0){let C=I/(I-P);E.push([g[0]+(b[0]-g[0])*C,g[1]+(b[1]-g[1])*C,I<=0?f:g[2]])}}S=E}S=S.map(f=>[...h(f[0],f[1]),f[2]]);let p=[];for(let f=0;f<S.length;f++){let _=S[f],M=S[(f+1)%S.length],x=_[2],E=u>x;E&&([_,M]=[M,_]);let T=M[0]-_[0],g=M[1]-_[1],b=Math.hypot(T,g);if(b<1e-5)continue;let I=Math.min(u,x)*61+Math.max(u,x),P=Math.max(1,Math.min(20,Math.round(b/.011))),C=[];for(let D=0;D<=P;D++){let B=D/P,U=Math.min(1,Math.min(B,1-B)*5)*(b*.21*Zl(B*2.3+3,I)+.013*Zl(B*b*34,I+7)+.005*Zl(B*b*95,I+19));C.push([_[0]+T*B-g/b*U,_[1]+g*B+T/b*U,x>=s])}E&&C.reverse(),C.pop(),p.push(...C)}p.length>2&&d.push({p})}return d}function Y0(i){let e=[],t=[],n=[],s=[],r=[],a=[],o=(m,v)=>new _e(m,v),c=[],l=i.length;i.forEach((m,v)=>{let S=0,p=0,f=0,_=m.p,M=_.length;for(let B=0;B<M;B++){let R=_[B],U=_[(B+1)%M],k=R[0]*U[1]-U[0]*R[1];f+=k,S+=(R[0]+U[0])*k,p+=(R[1]+U[1])*k}let x=S/(3*f),E=p/(3*f),T=Math.sqrt(Math.abs(f)/2),g=Math.min(.085,.022+T*.34),b=Math.min(.0062,T*.07),I=B=>b*(.12+1.5*$l(B,v*3+1)**2);c.push({x,y:E,size:T,thick:g});let P=(B,R,U,k,O,j=v)=>{e.push(B-x,R-E,U),t.push(...k),n.push(x,E),s.push(j,O)},C=_.map((B,R)=>{let U=_[(R+M-1)%M],k=_[(R+1)%M],O=k[0]-U[0],j=k[1]-U[1],G=Math.hypot(O,j)||1;return[B[0]-j/G*I(R),B[1]+O/G*I(R)]}),D=[0,0,1];for(let B of ss.triangulateShape(C.map(R=>o(R[0],R[1])),[]))for(let R of B)P(C[R][0],C[R][1],0,D,0);for(let B of ss.triangulateShape(_.map(R=>o(R[0],R[1])),[]))for(let R of B)r.push(_[R][0],_[R][1],0),a.push(v);for(let B=0;B<M;B++){let R=(B+1)%M,U=_[B],k=_[R],O=C[R],j=C[B],G=k[0]-U[0],K=k[1]-U[1],W=Math.hypot(G,K)||1,ie=[K/W,-G/W,0],ye=[ie[0]*.7,ie[1]*.7,.7],q=(Me,he,Ce,z,de,Ee)=>{for(let Re of[Me,he,Ce,Me,Ce,z])P(Re[0],Re[1],Re[2],de,Re[3],Ee)};q([j[0],j[1],0,1],[U[0],U[1],-I(B),1],[k[0],k[1],-I(R),1],[O[0],O[1],0,1],ye);let ce=.84,oe=Me=>[x+(Me[0]-x)*ce,E+(Me[1]-E)*ce,-g,3];q([U[0],U[1],-I(B),2],oe(U),oe(k),[k[0],k[1],-I(R),2],ie),U[2]&&q([U[0],U[1],0,2],[k[0],k[1],0,2],[k[0],k[1],-.075,3],[U[0],U[1],-.075,3],[-ie[0],-ie[1],0],l)}});let h=new Yt,d=(m,v,S)=>h.setAttribute(m,new It(v,S));d("position",e,3),d("normal",t,3),d("aC",n,2),d("aK",s,2);let u=new Yt;return u.setAttribute("position",new It(r,3)),u.setAttribute("aI",new It(a,1)),{g:h,h:u,info:c}}var ar="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",Jl=`uniform float uAsp; uniform vec2 uO;
  vec4 put(vec3 p){ float w = 1. - p.z / ${q0(W0)}; return vec4(p.x * 2. / uAsp, p.y * 2., -p.z * .5 * w, w); }
  vec3 turn(vec4 q, vec3 v){ return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }`,wu=`uniform vec4 uNo[4];
  float quiet(vec2 p, float soft, float asp){ float c = 0.; for (int i = 0; i < 4; i++){ vec4 r = uNo[i]; vec2 o = max(r.xy - p, p - r.zw) * vec2(asp, 1.);
    c = max(c, (1. - smoothstep(0., soft, max(o.x, o.y))) * step(.001, r.z - r.x)); } return c; }`,Eu=`uniform sampler2D tZ; uniform float uAspZ;
  float shade(vec2 uv, float z){ float s = 0.; for (int i = 1; i <= 6; i++){ float t = float(i) * .0105; float o = texture2D(tZ, uv + vec2(-.62 / uAspZ, .78) * t).r * .6 - .15; s = max(s, smoothstep(.012, .075, o - z - t * .55) * (1. - float(i) * .09)); } return s; }`,Z0="varying vec3 vP; void main(){ gl_FragColor = vec4((vP.z + .15) / .6, 0., 0., 1.); }",Su=`attribute vec2 aC, aK; uniform vec4 uP[${ms}], uQ[${ms}]; ${Jl}
  varying vec2 vRest; varying vec3 vN, vP; varying float vK, vOpen; varying vec2 vLoc;
  void main(){ int i = int(aK.x + .5); vec4 P = uP[i], Q = uQ[i];
    vec3 p = vec3(aC + uO, 0.) + P.xyz + turn(Q, position); vP = p; vN = turn(Q, normal); vK = aK.y; vOpen = P.w;
    vRest = vec2((aC.x + position.x + uO.x) / uAsp, aC.y + position.y + uO.y) + .5; vLoc = vec2(dot(position.xy, vec2(-normal.y, normal.x)), position.z);
    gl_Position = put(p); }`,$0=`uniform sampler2D tW, tS; uniform vec2 uM, uO; uniform float uAsp, uLight, uR, uDim, uFront, uSeam; uniform vec2 uPx; ${Eu} ${wu}
  varying vec2 vRest; varying vec3 vN, vP; varying float vK, vOpen; varying vec2 vLoc;
  void main(){
    vec3 tex = texture2D(tW, vRest).rgb, n = normalize(vN); float l = dot(tex, vec3(.3, .59, .11));
    vec2 dm = vec2((uM.x - .5) * uAsp, uM.y - .5) - vP.xy;
    vec3 L = normalize(vec3(dm, .42)), K = normalize(vec3(-.5, .62, .6));
    // how much of the light behind reaches here: it stands at the middle of the break
    vec2 dc = vP.xy - uO; float near = exp(-dot(dc, dc) / (uR * uR) * 1.3) * uLight, on = smoothstep(.0, .22, vOpen);
    vec3 col; float a = 0.;
    if (vK < .5){
      // the face keeps its carving; as it turns, the light on it changes
      float turned = (dot(n, L) - L.z) * exp(-dot(dm, dm) * 1.6) * 1.5 + (dot(n, K) - K.z) * 1.5;
      col = tex * max(.62, 1. + turned * on) * (1. + (.10 + .95 * min(1., near)) * on) + vec3(.70, .80, .96) * max(0., turned) * .05 * on * uDim;
      col *= 1. - .50 * shade(gl_FragCoord.xy / uPx, vP.z);
      // light from the opening licks over the edges that lean into it
      col += tex * vec3(.75, .87, 1.) * max(0., dot(n, normalize(vec3(-dc, .10))) - .06) * near * 1.6 * on;
      // a lit face stays stone: it never burns out to white
      float top = max(col.r, max(col.g, col.b)); col *= mix(1., 1. / (1. + 1.2 * max(0., top - .32)), on);
    } else if (vK < 1.5){
      // the chipped edge. First only a seam that runs outward from the blow, dark, with a thread of light in it
      float r = texture2D(tS, vRest * vec2(uAsp, 1.) * 5.3).g, r2 = texture2D(tS, vRest * vec2(uAsp, 1.) * 1.9).r, d = length(dc) / uR;
      float seam = smoothstep(0., .12, uFront - d - r2 * .35) * uSeam * (1. - quiet(vRest, .1, uAsp));
      float thread = seam * exp(-d * d * 4.) * smoothstep(.38, .8, r) * smoothstep(.3, .7, r2) * (1. - on);
      float face = max(0., dot(n, K)), toHole = max(0., dot(n, normalize(vec3(-dc, .15))));
      vec3 stoneE = (tex * .8 + vec3(.075, .081, .094) * smoothstep(.2, .7, r) * (.10 + 1.0 * face * face + .85 * toHole * near)) * mix(1., uDim, .5);
      col = mix(mix(tex, vec3(.006, .007, .009), seam * .9), stoneE, on) + vec3(.46, .60, .86) * thread * .30; a = thread * .22;
    } else {
      // the raw sides: layered, darkest under the face, burning where the light comes round the back
      float d = vK - 2., grain = texture2D(tS, vec2(vLoc.x * 2.3, vLoc.y * 7.) + vRest).r, bed = texture2D(tS, vec2(vLoc.x * .5, vLoc.y * 19.)).g;
      float pit = texture2D(tS, vec2(vLoc.x * 6.1, vLoc.y * 13.) + vRest * 3.).r;
      float rough = max(.06, .22 + 1.05 * grain + .7 * (bed - .4) - .75 * smoothstep(.52, .78, pit));
      float back = smoothstep(.0, 1., d), lit = near * (.05 + .92 * back * back * back) * rough;
      col = vec3(.046, .050, .059) * rough * (1. + 1.4 * max(0., dot(n, K))) * uDim + mix(vec3(.38, .50, .70), vec3(.88, .92, .97), min(1., lit)) * lit;
      a = lit * .55 * on;
    }
    gl_FragColor = vec4(col, a);
  }`,J0=`attribute float aI; uniform vec4 uP[${ms}]; ${Jl} varying vec2 vC; varying float vOpen, vTop;
  void main(){ vC = position.xy; vTop = position.y + uO.y; vOpen = uP[int(aI + .5)].w; gl_Position = put(vec3(position.xy + uO, 0.)); }`,K0=`uniform sampler2D tS; uniform float uLight, uR, uT; varying vec2 vC; varying float vOpen, vTop;
  void main(){
    float r = length(vC * vec2(1., .92)) / uR, core = exp(-r * r * 5.2) + .10 * exp(-r * r * 1.6);
    float s = texture2D(tS, vC * .7 + vec2(uT * .021, uT * .034)).r, s2 = texture2D(tS, vC.yx * 1.3 - uT * .027).g;
    // a hairline lets almost nothing through; the light comes as the slab comes away
    // the logo and the menu are read against the stone, never against the light
    core *= 1. - .86 * smoothstep(.30, .43, vTop);
    float I = uLight * smoothstep(.015, .34, vOpen) * core * (.45 + 1.5 * s * s2 + .35 * s);
    vec3 c = mix(vec3(.055, .085, .14), vec3(.52, .66, .88), smoothstep(.03, .55, I)); c = mix(c, vec3(.90, .935, .975), smoothstep(.62, 1.30, I));
    gl_FragColor = vec4(vec3(.004, .005, .007) + c * min(1., .30 * uLight * vOpen * (s * .8 + s2 * .6) * exp(-r * r * .9) + I * 1.05), min(1., I));
  }`,Q0=`attribute vec4 iA; attribute vec3 iB; uniform float uAge, uR; ${Jl} varying vec3 vN, vP; varying float vL;
  void main(){
    float t = uAge - .16 - iA.y * .34 - iB.z * .5, live = step(0., t) * (1. - smoothstep(1.5, 2.5, t)); t = max(t, 0.);
    vec2 dir = vec2(cos(iA.x), sin(iA.x));
    vec3 v = vec3(dir * (.05 + .34 * iB.x), .12 + .62 * iB.y);
    float drag = (1. - exp(-t * 1.5)) / 1.5;
    vec3 c = vec3(uO + dir * iA.y * uR * .8, .0) + v * drag + vec3(0., -.17 * t * t, 0.);
    vec3 ax = normalize(vec3(sin(iA.x * 7.), cos(iA.x * 5.), sin(iA.w * 9.))); float an = t * (1.4 + 5. * iA.w) + iA.x; vec4 q = vec4(ax * sin(an * .5), cos(an * .5));
    vec3 l = turn(q, position * vec3(1., .62, .45)) * iA.z * live;
    vN = turn(q, normal); vP = c + l; vL = live; gl_Position = put(vP); }`,j0=`uniform vec2 uO; uniform float uLight, uR, uDim; varying vec3 vN, vP; varying float vL;
  void main(){ vec3 n = normalize(vN); vec2 d = uO - vP.xy; float near = exp(-dot(d, d) / (uR * uR) * 1.1) * uLight;
    float back = max(0., dot(n, normalize(vec3(d, -.22))));
    vec3 c = vec3(.060, .066, .078) * (.25 + max(0., dot(n, normalize(vec3(-.5, .62, .6))))) * uDim + vec3(.86, .92, 1.) * back * near * .8;
    gl_FragColor = vec4(c, 0.); }`,ev=`uniform sampler2D tW; varying vec2 vUv; ${Eu} void main(){ gl_FragColor = vec4(texture2D(tW, vUv).rgb * (1. - .7 * shade(vUv, 0.)), 0.); }`,bu=`uniform sampler2D tW; uniform vec2 uStep; varying vec2 vUv;
  void main(){ float s = 0., w = 0.; for (int i = -6; i <= 6; i++){ float k = exp(-float(i * i) * .075); s += texture2D(tW, vUv + uStep * float(i)).a * k; w += k; } gl_FragColor = vec4(s / w); }`,tv=`uniform sampler2D tW; uniform vec2 uC; uniform float uSeed; varying vec2 vUv;
  void main(){ vec2 d = (uC - vUv) * .62; float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + uSeed) * 43758.5453), s = 0., k = 1.;
    for (int i = 0; i < 22; i++){ s += texture2D(tW, vUv + d * (float(i) + j) / 22.).a * k; k *= .945; }
    gl_FragColor = vec4(texture2D(tW, vUv).a, 0., 0., s / 12.5); }`,nv=`uniform sampler2D tW, tG, tR, tS; uniform vec2 uSh; uniform float uAsp, uT, uDim; ${wu} varying vec2 vUv;
  void main(){
    vec2 uv = vUv + uSh; vec3 c = texture2D(tW, uv).rgb;
    float g = texture2D(tG, uv).a, r = texture2D(tR, uv).a;
    vec2 p = vec2(uv.x * uAsp, uv.y);
    float sm = texture2D(tS, p * .55 + vec2(uT * .017, -uT * .012)).r * .9 + texture2D(tS, p.yx * .9 - uT * .015).g * .7;
    vec3 add = vec3(.44, .60, .94) * g * .34 + vec3(.60, .76, 1.) * r * r * (.14 + 1.55 * sm);
    add *= 1. - .8 * quiet(vUv, .16, uAsp);
    c = 1. - (1. - min(c, 1.)) * (1. - clamp(add, 0., 1.));
    gl_FragColor = vec4(c, 1.);
  }`,or=class{constructor(e,t,n,s){this.R=t,this.driven=s,this.age=0,this.goal=0,this.light=0,this.done=!1,this.held=!1,this.shut=0;let r=Y0(X0(t,n));this.n=r.info.length,this.uP=Array.from({length:ms},()=>new rt),this.uQ=Array.from({length:ms},()=>new rt(0,0,0,1)),this.u={...e,uP:{value:this.uP},uQ:{value:this.uQ},uO:{value:new _e},uR:{value:t},uLight:{value:0},uAge:{value:0},uFront:{value:0},uSeam:{value:1}},this.own=r,this.bits=r.info.map(a=>{let o=Math.hypot(a.x,a.y)/t,c=Math.atan2(a.y,a.x),l=1-ps(.05,.22,a.size),h=Math.random(),d=!s&&o>.2&&h>.84,u=(1-.62*o)*(.55+.8*Math.random()),m=(.012+.04*o)*(.4+1.1*Math.random())*(t/.42),v=(.075+.42*l+.13*(1-o))*(.5+.9*Math.random())*(Math.random()<.82?1:-1),S=c+Math.PI/2+(Math.random()-.5)*1.5;return{...a,r:o,wait:.4+o*.6+.26*(1-l)+Math.random()*.24,home:Math.random(),pull:1,hg:[Math.cos(c)*a.size*.8,Math.sin(c)*a.size*.8,-a.thick*.6],to:[Math.cos(c)*m,Math.sin(c)*m-.008,d?-.1-.06*h:(.035+.22*u+.1*l)*(s?.62:.8+.2*l)],ax:new J(Math.cos(S),Math.sin(S),(Math.random()-.5)*.9).normalize(),an:v,w:1.9+1.7*l+.5*Math.random(),p:[0,0,0],v:[0,0,0],o:0,ov:0,th:0,tv:0,ph:Math.random()*6.28}})}calm(e,t,n,s){for(let r of this.bits)r.pull=1-e((r.x+n)/t+.5,r.y+s+.5)}step(e,t,n){this.age+=e;let s=this.age,r=!0,a=0;this.driven||(this.held&&(this.shut=Math.max(this.shut,s+1.1)),this.goal=s<this.shut?1:0);for(let c=0;c<this.n;c++){let l=this.bits[c],h;if(this.driven?h=ps(l.r*.34+l.home*.08,l.r*.34+l.home*.08+.42,this.goal*1.75):!l.gone&&s>=l.wait&&(l.gone=!0,l.ov+=.55*(1-.6*l.r)),this.driven||(h=s<l.wait?0:s<this.shut+l.home*.9+(1-l.r)*.45?1:0),h*=l.pull,this.driven||h>0){let T=this.driven?5.6:l.w,g=.82;l.ov+=((h-l.o)*T*T-2*g*T*l.ov)*e}else(l.o>0||l.ov>0)&&(l.ov+=(-1.7-1.25*l.ov)*e);l.o+=l.ov*e,!this.driven&&h===0&&l.o<=0&&l.ov<0&&(l.ov<-.35?(this.thud=Math.max(this.thud||0,Math.min(1,-l.ov*l.size*5)),l.ov*=-.09,l.o=0):(l.o=0,l.ov=0)),h===0&&l.o<6e-4&&Math.abs(l.ov)<.01?(l.o=0,l.ov=0):r=!1;let d=Math.max(0,l.o),u=d*d*(3-2*Math.min(d,1))*.35+d*.65,m=d*Math.min(1,s*.4),v=l.x+this.u.uO.value.x+l.to[0]-t.x,S=l.y+this.u.uO.value.y+l.to[1]-t.y,p=Math.exp(-(v*v+S*S)/.035)*t.k*d;l.th+=(p-l.th)*Math.min(1,e*2.6);let f=this.uP[c],_=this.uQ[c],M=n?0:1;f.set(l.to[0]*u+m*.006*Math.sin(s*.7+l.ph)*M+v*l.th*.16,l.to[1]*u+m*.007*Math.sin(s*.56+l.ph*2)*M+S*l.th*.16,l.to[2]*u+m*.012*Math.sin(s*.47+l.ph*3)*M-l.th*.05,Math.min(1,d));let x=l.an*u+m*.035*Math.sin(s*.62+l.ph)*M+l.th*.22,E=Math.sin(x/2);_.set(l.ax.x*E,l.ax.y*E,l.ax.z*E,Math.cos(x/2));{let[T,g,b]=l.hg,I=_.x,P=_.y,C=_.z,D=_.w,B=P*b-C*g+D*T,R=C*T-I*b+D*g,U=I*g-P*T+D*b,k=1-.45*Math.min(1,d);f.x-=2*(P*U-C*R)*k,f.y-=2*(C*B-I*U)*k,f.z-=2*(I*R-P*B)*k}a=Math.max(a,d)}let o=this.driven?ps(.03,.55,a)*.7:ps(0,.5,a);this.light+=(o-this.light)*Math.min(1,e*(o>this.light?4.2:1.8)),this.u.uLight.value=this.light*(n?1:1+.05*Math.sin(s*2.3)+.035*Math.sin(s*5.1)),this.u.uAge.value=s,this.u.uFront.value=this.driven?this.goal*2.2:s*2.7,this.u.uSeam.value+=((this.driven?ps(0,.12,this.goal):s<this.shut||a>.12?1:0)-this.u.uSeam.value)*Math.min(1,e*(this.driven?1.8:3.4)),r&&(this.driven?this.goal<.002:s>1)&&this.u.uSeam.value<.02&&(this.done=!0)}};function Tu(i,e,t){let n={value:new _e(1,1)},s={value:null},r={uAsp:{value:1},tZ:s,uPx:n,uNo:e.uNo,tW:{value:null},tS:e.tS,uM:e.uM,uT:e.uT,uDim:e.uDim},a=(ee,be,xe,Be={})=>new mt({vertexShader:ee,fragmentShader:be,uniforms:xe,depthTest:!1,depthWrite:!1,...Be}),o={...r,uP:{value:[]},uQ:{value:[]},uO:{value:new _e},uR:{value:.4},uLight:{value:0},uAge:{value:0}},c={depthTest:!0,depthWrite:!0,side:mn},l=new pn(-1,1,1,-1,0,1),h=new en,d=new yt(new kt(2,2));d.frustumCulled=!1,h.add(d),r.uAspZ=r.uAsp;let u=a(ar,ev,{tW:{value:null},tZ:s,uAspZ:r.uAsp}),m=a(ar,bu,{tW:{value:null},uStep:{value:new _e}}),v=a(ar,tv,{tW:{value:null},uC:{value:new _e(.5,.5)},uSeed:{value:0}}),S=a(ar,nv,{tW:{value:null},tG:{value:null},tR:{value:null},tS:e.tS,uSh:{value:new _e},uAsp:r.uAsp,uT:e.uT,uDim:e.uDim,uNo:e.uNo}),p=t?30:84,f=new Ri,_=new Gs(1,0);_.computeVertexNormals(),f.setAttribute("position",_.attributes.position),f.setAttribute("normal",_.attributes.normal),f.instanceCount=p;let M=[],x=[];for(let ee=0;ee<p;ee++)M.push(Math.random()*6.283,Math.sqrt(Math.random()),.0011+.01*Math.random()**4,Math.random()),x.push(Math.random(),Math.random(),Math.random());f.setAttribute("iA",new Hn(new Float32Array(M),4)),f.setAttribute("iB",new Hn(new Float32Array(x),3));let E={minFilter:ft,magFilter:ft,depthBuffer:!1},T=new Mt(4,4,E),g=new Mt(4,4,{...E,depthBuffer:!0,samples:t?2:4}),b=new Mt(4,4,E),I=new Mt(4,4,E),P=new Mt(4,4,E),C=new Mt(4,4,{...E,depthBuffer:!0}),D=new Mt(4,4,E),B=a(ar,bu.replace(").a * k",").r * k"),{tW:{value:null},uStep:{value:new _e}});r.tW.value=T.texture;let R=new Qe,U=new Qe().setRGB(.25,0,0),k=null,O=[],j=null,G=0,K=0,W=0,ie=0,ye=ee=>{let be=new en,xe=(it,je,N)=>{let Tt=new yt(it,je);Tt.frustumCulled=!1,Tt.renderOrder=N,be.add(Tt)};ee.mats=[a(J0,K0,ee.u),a(Su,$0,ee.u,c)],xe(ee.own.h,ee.mats[0],0),xe(ee.own.g,ee.mats[1],1),ee.driven||(ee.mats.push(a(Q0,j0,ee.u,c)),xe(f,ee.mats[2],2)),ee.scene=be;let Be=a(Su,Z0,ee.u,c),ze=new en,Ve=new yt(ee.own.g,Be);return Ve.frustumCulled=!1,ze.add(Ve),ee.mats.push(Be),ee.high=ze,ee},q=ee=>{ee.own.g.dispose(),ee.own.h.dispose(),ee.mats.forEach(be=>be.dispose())},ce=(ee,be)=>{let xe=0;for(let Be of e.uNo.value){if(Be.z-Be.x<.001)continue;let ze=Math.max(Math.max(Be.x-ee,ee-Be.z)*r.uAsp.value,Math.max(Be.y-be,be-Be.w));xe=Math.max(xe,1-ps(.02,.15,ze))}return xe},oe=ee=>{let[be,xe]=e.toScreen(ee.at);ee.u.uO.value.set((be-.5)*r.uAsp.value,xe-.5)},Me=ee=>(ee.at=e.toWall(ee.x,ee.y),oe(ee),ee.calm(ce,r.uAsp.value,ee.u.uO.value.x,ee.u.uO.value.y),ee),he=[[2,.12,.6],[5,.4,.5],[8,.8,.3]],Ce=[[3,.18,.6],[6,.48,.45],[10,.84,.26]],z={blow:null,tide:null},de=window.requestIdleCallback?ee=>requestIdleCallback(ee,{timeout:4e3}):ee=>setTimeout(ee,900),Ee=!1,Re={blow:()=>ye(new or(r,.36+.07*Math.random(),he,!1)),tide:()=>ye(new or(r,.78,Ce,!0))},Le=ee=>de(()=>{!Ee&&!z[ee]&&(z[ee]=Re[ee]())}),We=ee=>{let be=z[ee]||Re[ee]();return z[ee]=null,Le(ee),be};return{get active(){return O.length>0},strike(ee,be){let xe=O.find(Ve=>!Ve.driven&&Math.hypot(Ve.u.uO.value.x-(ee-.5)*r.uAsp.value,Ve.u.uO.value.y-(be-.5))<Ve.R*.8);if(G=1,xe){xe.shut=xe.age+2.1,xe.held=!0;for(let Ve of xe.bits)Ve.ov+=.9*Math.random()*Ve.pull;return}let Be=O.filter(Ve=>!Ve.driven);if(Be.length>2&&(Be[0].shut=Math.min(Be[0].shut,Be[0].age)),Be.length>3||ce(ee,be)>.85)return;let ze=We("blow");ze.x=ee,ze.y=be,ze.shut=2.05,ze.held=!0,O.push(Me(ze))},release(){for(let ee of O)ee.held=!1},tide(ee,be,xe){if(j&&ee>.06&&Math.abs(j.u.uO.value.y-(xe-.5))>.62&&(j.goal=0,j.left=!0,j=null),!j){if(ee<.03||O.length>4)return;j=We("tide"),j.x=be,j.y=xe,O.push(Me(j))}j.goal=ee},size(ee,be,xe){let Be=Math.round(ee*xe),ze=Math.round(be*xe);r.uAsp.value=ee/be,T.setSize(Be,ze),g.setSize(Be,ze),n.value.set(Be,ze);for(let Ve of[b,I,P,C,D])Ve.setSize(Be>>2,ze>>2)},step(ee,be){let xe=e.uM.value,Be=r.uAsp.value,ze=(xe.x-.5)*Be,Ve=xe.y-.5,it=Math.hypot(ze-W,Ve-ie)/Math.max(ee,.001);K+=(Math.min(1,it*1.4)-K)*Math.min(1,ee*4),W=ze,ie=Ve,G*=Math.exp(-ee*6.5);for(let N of O)oe(N),N.driven&&N.calm(ce,Be,N.u.uO.value.x,N.u.uO.value.y),N.step(ee,{x:ze,y:Ve,k:K},be),N.thud&&(G=Math.max(G,.8*N.thud),N.thud=0);for(let N=O.length-1;N>=0;N--)O[N].done&&(q(O[N]),O[N]===j&&(j=null),O.splice(N,1));let je=e.uT.value;S.uniforms.uSh.value.set(G*.0021*Math.sin(je*71),G*.003*Math.sin(je*83+1))},draw(ee){i.setRenderTarget(T),ee();let be=(je,N)=>{d.material=je,i.setRenderTarget(N),i.render(h,l)},xe=i.autoClear,Be=i.getClearAlpha();i.getClearColor(R),i.setClearColor(U,1),i.setRenderTarget(C),i.clear(),i.autoClear=!1;for(let je of O)i.render(je.high,l);i.setClearColor(R,Be),i.autoClear=xe,B.uniforms.tW.value=C.texture,B.uniforms.uStep.value.set(.55/C.width,0),be(B,D),B.uniforms.tW.value=D.texture,B.uniforms.uStep.value.set(0,.55/C.height),be(B,C),s.value=C.texture,u.uniforms.tW.value=T.texture,be(u,g),i.autoClear=!1;for(let je of O)i.clearDepth(),i.render(je.scene,l);i.autoClear=xe;let ze=b.width,Ve=b.height,it=O[0];for(let je of O)je.light>it.light&&(it=je);m.uniforms.tW.value=g.texture,m.uniforms.uStep.value.set(1.6/ze,0),be(m,b),m.uniforms.tW.value=b.texture,m.uniforms.uStep.value.set(0,1.6/Ve),be(m,I),v.uniforms.tW.value=I.texture,it&&v.uniforms.uC.value.set(it.u.uO.value.x/r.uAsp.value+.5,it.u.uO.value.y+.5),v.uniforms.uSeed.value=e.uT.value%7,be(v,P),m.uniforms.tW.value=I.texture,m.uniforms.uStep.value.set(4.2/ze,0),be(m,b),m.uniforms.tW.value=b.texture,m.uniforms.uStep.value.set(0,4.2/Ve),be(m,I),S.uniforms.tW.value=g.texture,S.uniforms.tG.value=I.texture,S.uniforms.tR.value=P.texture,be(S,null)},async warm(){let ee=ye(new or(r,.4,he,!1));ee.x=ee.y=.5,ee.at=e.toWall(.5,.5),ee.held=!0,ee.shut=9;for(let be of[u,m,B,v,S])d.material=be,await i.compileAsync(h,l);return await i.compileAsync(ee.scene,l),await i.compileAsync(ee.high,l),be=>{O.push(ee);for(let Be=0;Be<6;Be++)ee.step(.05,{x:9,y:9,k:0},!1);this.draw(be);let xe=O.indexOf(ee);xe>=0&&O.splice(xe,1),k=ee,Le("blow"),Le("tide")}},dispose(){Ee=!0,O.forEach(q),O.length=0;for(let ee in z)z[ee]&&q(z[ee]);k&&q(k),[T,g,b,I,P,C,D,u,m,B,v,S,f].forEach(ee=>ee.dispose())}}}var ui=matchMedia("(prefers-reduced-motion: reduce)").matches,$t={l:.3182,r:.6818,m:.5,b:.0395,t:.8272,a:1920/1088},lr=4.4,iv=1.38,sv="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",cn=i=>i.toFixed(4),rv=`uniform sampler2D tG, tGh, tI, tS, tT, tK;
  uniform vec2 uRes, uM; uniform vec4 uFlash, uBox; uniform vec4 uNo[4];
  uniform float uT, uP, uY, uH, uB, uDim, uOpen;
  uniform vec2 uA, uSh;      // the two leaves' turn; the tremor of the ground
  uniform vec4 uBo;          // lightning in the clouds behind: where, how wide it glows, how bright the bolt is
  uniform float uL, uGu, uKn, uCr, uZ;   // light let through; smoke thrown out; the blow; how far the cracks ran; the eye's step back
  varying vec2 vUv;
  const vec4 D = vec4(${cn($t.l)}, ${cn($t.b)}, ${cn($t.r)}, ${cn($t.t)});
  const float MID = ${cn($t.m)}, IA = ${cn($t.a)};
  float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  // smoke that travels along a direction without ever being stretched: two copies, each fading out before it is
  float gust(vec2 p, vec2 dir, float rate, float far){
    float a = fract(uT * rate), b = fract(a + .5);
    return mix(texture2D(tS, p - dir * a * far, 1.4).r, texture2D(tS, p + .43 - dir * b * far, 1.4).g, abs(1. - 2. * a));
  }
  vec3 stone(vec2 g){ return texture2D(tG, g).rgb; }
  // the relief's normal at a point of the picture, from its height and from the fine drawing in its light
  vec3 relief(vec2 g, float k){
    vec2 e = vec2(1. / 1280., 1. / 725.);
    float hx = texture2D(tGh, g + vec2(e.x, 0.)).r - texture2D(tGh, g - vec2(e.x, 0.)).r;
    float hy = texture2D(tGh, g + vec2(0., e.y)).r - texture2D(tGh, g - vec2(0., e.y)).r;
    vec3 l3 = vec3(.33);
    float lx = dot(stone(g + vec2(e.x, 0.)) - stone(g - vec2(e.x, 0.)), l3), ly = dot(stone(g + vec2(0., e.y)) - stone(g - vec2(0., e.y)), l3);
    return normalize(vec3(-(hx * 9. + lx * 2.6) * k, -(hy * 9. + ly * 2.6) * k, 1.));
  }
  vec3 cracked(vec3 c, vec2 g, float d, float lit){
    vec2 k = g * vec2(IA, 1.) * .47 + .13; vec4 t = texture2D(tK, k);
    float nz = texture2D(tS, k * 2.1).b, run = smoothstep(.38, .66, nz);
    float grow = smoothstep(0., .22, uCr - d - t.w * .22) * run;
    float wide = .0033 * grow * (1. - .6 * smoothstep(.0, .8, d));
    float line = smoothstep(wide, wide * .35, t.z) * step(.03, grow);
    float glow = lit * exp(-d * 3.2) * (.22 + 2.4 * uKn) * (1. - .8 * uL);
    c *= 1. - .30 * smoothstep(wide * 4., wide, t.z) * grow;
    c += c * .9 * smoothstep(wide * 2.6, wide * 1.3, t.z) * step(wide, t.z) * grow;
    return mix(c, vec3(.004, .005, .007) + vec3(.86, .93, 1.05) * glow * smoothstep(wide, 0., t.z), line);
  }
  void main(){
    float asp = uRes.x / uRes.y;
    // the gate rises with the page: uY is how far (in screens) it still has to come
    vec2 p = vec2(vUv.x, vUv.y + uY) + uSh;
    vec2 eye = vec2(.5, uB + uH * .5); p = eye + (p - eye) / uZ;
    // screen -> picture. X, Y: door units (Y one door tall from its foot, X from the seam)
    float dh = D.w - D.y;
    vec2 q = vec2((p.x - .5) * asp / uH, (p.y - uB) / uH);        // in door heights
    vec2 g = vec2(MID + q.x * dh / IA, D.y + q.y * dh);
    float aL = (MID - D.x) * IA / dh, aR = (D.z - MID) * IA / dh;  // the leaves' widths in door heights
    float open = uP, L = uL;
    vec2 dS = (vUv - uM) * vec2(asp, 1.);
    float near = exp(-dot(dS, dS) / .05), tc = texture2D(tT, vUv).r;
    vec2 dF = (uFlash.xy - vUv) * vec2(asp, 1.);
    float fall = exp(-dot(dF, dF) / .8) * uFlash.z;
    vec2 sp = vec2(vUv.x * asp, p.y);
    vec2 bend = texture2D(tS, sp * .23 + uT * vec2(.004, .0022)).rg - .4;
    // away from the opening: the way the storm pushes everything
    vec2 from = q - vec2(0., .40); float fl = length(from); vec2 out2 = from / (fl + .22);
    float s1 = gust(sp * .40 + bend * .34, out2 + vec2(0., .25), .085, .16 + .30 * uGu);
    float s2 = gust(sp.yx * .72 - bend * .46 + .37, out2.yx, .13, .14 + .34 * uGu);
    float smoke = clamp(s1 * .78 + s2 * .62 - .16, 0., 1.) * (1. - .8 * clamp(tc + near * .5 * uOpen, 0., 1.));
    const vec3 COLD = vec3(.90, .95, 1.04);
    float high = 0.;   // how far the carving stands out here: smoke lies in the hollows and the figures rise from it
    vec3 col;
    bool inside = q.x > -aL && q.x < aR && q.y > 0. && q.y < 1.;
    // the eye drifts a little with the hand, so what is behind the door moves against its frame
    vec3 C = vec3((uM.x - .5) * .5, .46 + (uM.y - .5) * .18, -${cn(lr)});
    if (inside){
      // ---- what stands behind the door: a storm that turns over a black sea
      vec2 iu = vec2(.462 + (q.x * .80 - C.x * .24) * .98, clamp(.03 + q.y * .82 - (C.y - .46) * .2, .002, .998));
      const vec2 EYE = vec2(.445, .640); const float HOR = .347;
      float up = smoothstep(HOR + .01, HOR + .10, iu.y);
      vec2 rd = (iu - EYE) * vec2(.85, 1.);
      float w1 = fract(uT * .045), w2 = fract(w1 + .5), rr = exp(-dot(rd, rd) * 9.);
      vec2 torn = (texture2D(tS, iu * .5 + uT * vec2(.006, .002)).rg - .4) * .035;
      // clouds wind round the eye, faster the nearer; the sea heaves and its foam runs
      vec2 swell = vec2((texture2D(tS, iu * vec2(1.1, 2.6) + uT * vec2(.030, -.012)).r - .4) * .012, (texture2D(tS, iu * vec2(1.4, .8) + uT * vec2(.05, .03)).g - .4) * .020) * smoothstep(HOR, HOR - .12, iu.y);
      vec3 sky = vec3(0.);
      for (int i = 0; i < 2; i++){
        float f = i == 0 ? w1 : w2, an = (f - .5) * (.18 + .75 * rr) * up, sa = sin(an), ca = cos(an);
        vec2 r2 = mat2(ca, -sa, sa, ca) * rd / vec2(.85, 1.);
        vec2 at = mix(iu, EYE + r2, up) + torn * up + swell;
        if (up <= 0.) at.x += (f - .5) * .03 * (HOR - iu.y) * 3.;
        if (iu.y > HOR) at.y = max(at.y, HOR + .004); else at.y = min(at.y, HOR - .002);
        sky += texture2D(tI, at).rgb * (1. - abs(1. - 2. * f));
      }
      float sl = dot(sky, vec3(.33));
      sky = mix(vec3(sl) * COLD, sky, .5) * (1.55 + .5 * up);
      // lightning lives inside the clouds, and once in a while breaks out of them
      vec2 bo = (iu - uBo.xy) * vec2(.85, 1.);
      sky += (sl * 2.6 + sl * sl * 5.) * COLD * uBo.z * exp(-dot(bo, bo) * 14.) + sl * COLD * uBo.z * .55;
      float run = clamp((uBo.y - iu.y) / (uBo.y - HOR), 0., 1.);
      float bx = uBo.x + (texture2D(tS, vec2(iu.y * .55 + uBo.x * 7., uBo.x * 3.)).r - .45) * .34 * run + (texture2D(tS, vec2(iu.y * 2.6, uBo.x * 5.)).g - .45) * .06 + (texture2D(tS, vec2(iu.y * 9., uBo.x)).b - .45) * .012;
      float bw = abs(iu.x - bx), br = step(HOR, iu.y) * step(iu.y, uBo.y);
      sky += vec3(.86, .92, 1.) * uBo.w * br * (exp(-bw * 760.) * (1. - .5 * run) * 1.5 + exp(-bw * 55.) * .16);
      vec2 pool2 = (q - vec2(0., .45)) * vec2(1.7, 2.7);
      sky *= 1. - .74 * exp(-dot(pool2, pool2) * 1.7) * smoothstep(.45, .8, open);   // night behind the words
      // mist rolls out over the threshold
      float mist = clamp(s1 * .9 + s2 * .5 - .2, 0., 1.) * smoothstep(.34 + .5 * uGu, .0, q.y);
      sky = mix(sky, COLD * (.05 + .20 * mist), mist * .8);
      col = sky * (.10 + .90 * L) * (1. + .5 * uKn);
      // ---- the leaves
      float side = q.x < 0. ? -1. : 1.;
      float a = side < 0. ? aL : aR, X = side < 0. ? q.x : -q.x, cx = side < 0. ? C.x : -C.x;
      float ph = (side < 0. ? uA.x : uA.y) * ${cn(iv)}, cp = cos(ph), sn = sin(ph);
      float s = (a + X) / (cp - (X - cx) * sn / ${cn(lr)});
      if (s > 0. && s < a){
        float z = s * sn, t = 1. + z / ${cn(lr)}, y = C.y + t * (q.y - C.y);
        if (y > 0. && y < 1.){
          float u = s / a;
          vec2 lg = vec2(side < 0. ? mix(D.x, MID, u) : mix(D.z, MID, u), D.y + y * dh);
          vec3 alb = stone(lg); float ll = dot(alb, vec3(.33)); alb = mix(vec3(ll) * COLD, alb, .5);
          float hh = texture2D(tGh, lg).r; high = hh;
          vec3 n = relief(lg, 1.5);
          // the leaf's own axes, turned with it: its picture faces the light behind the door as it opens
          vec3 T = vec3(-side * cp, 0., sn), N = vec3(-side * sn, 0., -cp);
          vec3 wn = normalize(T * (side < 0. ? n.x : -n.x) + vec3(0., n.y, 0.) + N * n.z);
          vec3 P = vec3(side * (a - s * cp), y, z);
          vec3 l1 = normalize(vec3(0., .30, a * 2.4) - P);
          float d1 = max(dot(wn, l1), 0.) * .8 + .12;
          vec3 lm = normalize(vec3(-dS.x, -dS.y, -.22));
          float rake = max(dot(wn, lm), 0.) * exp(-dot(dS, dS) / .07) * uOpen;
          vec3 key = normalize(vec3(-.5, .7, -.5));
          vec3 c = alb * (.10 + .55 * max(dot(wn, key), 0.) * (1. - .7 * open)) * (.45 + .8 * hh);
          c += alb * COLD * d1 * L * 2.3 * (.4 + .8 * hh) * (.35 + .65 * smoothstep(0., .8, u));
          c += alb * rake * 1.3 + alb * COLD * fall * 1.5 * (.4 + .8 * hh);
          // the free edge of the leaf burns where the light passes it
          float px = 1. / (uH * uRes.y * a);
          c += COLD * (smoothstep(px * 5., 0., (1. - u) * cp + (1. - u) * .15) * .5 * smoothstep(.01, .2, ph));
          c *= 1. - .35 * smoothstep(.1, 0., u);
          // the blows crack the leaves from the seam outward; the light behind stands in the deepest of them
          c = cracked(c, lg, length(vec2((1. - u) * a * 1.5, (y - .47) * .85)), 1.);
          col = c;
        }
      }
      // closed, the seam holds a blade of light
      float blade = exp(-abs(q.x) * 260.) + exp(-abs(q.x) * 26.) * (.10 + .35 * uKn);
      col += COLD * blade * (.42 + .16 * sin(uT * .9) + 1.1 * uKn) * smoothstep(.0, .12, q.y) * smoothstep(1., .8, q.y) * (1. - smoothstep(.02, .16, uP));
      // the frame's shadow on what stands in it
      col *= smoothstep(1.0, .93, q.y) * .6 + .4;
    } else {
      // ---- the portal and its walls. Past the picture's edge it goes on mirrored, into the dark
      vec2 m = vec2(abs(g.x), g.y); m.x = m.x > 1. ? 2. - m.x : m.x;
      vec3 alb = stone(m); float ll = dot(alb, vec3(.33)); alb = mix(vec3(ll) * COLD, alb, .4);
      float hh = texture2D(tGh, m).r; high = hh * step(-.02, q.y);
      vec3 n = relief(m, 1.2);
      vec3 key = normalize(vec3(-.55, .65, .5));
      // how far from the opening, and which way: its light rakes the frame and falls on the stone before it
      vec2 o = max(vec2(-aL - q.x, -q.y), vec2(q.x - aR, q.y - 1.)); o = max(o, 0.);
      float dist = length(o);
      vec2 toDoor = vec2(clamp(q.x, -aL, aR), clamp(q.y, 0., 1.)) - q;
      float spill = exp(-dist * 6.) * (L * (1. + .9 * uBo.z) + .5 * uKn);
      vec3 lmp = normalize(vec3(-dS, .2));
      col = alb * (.08 + .50 * max(dot(n, key), 0.)) * (.5 + .7 * hh);
      col += alb * COLD * spill * 1.25 * (1. - .6 * smoothstep(.0, -.04, q.y)) * max(dot(n, normalize(vec3(toDoor + 1e-4, .10))), 0.);
      col += alb * max(dot(n, lmp), 0.) * exp(-dot(dS, dS) / .08) * 1.5 * uOpen;
      col += alb * COLD * max(dot(n, normalize(vec3(dF, .34))), 0.) * fall * 1.7;
      // the floor before the threshold: wet stone that carries the light toward you
      float fy = max(0., -q.y);
      float pool = exp(-fy * 3.2) * exp(-pow(max(0., abs(q.x) - aL * (1. + fy * .5)) * 3.4, 2.)) * smoothstep(.0, -.05, q.y) * smoothstep(aL * 1.5, aL * .7, abs(q.x)) * L;
      float wet = .35 + .9 * texture2D(tS, vec2(q.x * .9 / (.35 + fy), 1. / (.35 + fy) * .6)).r;
      col = mix(col, vec3(.013, .014, .017), smoothstep(-.03, -.10, q.y));
      col += COLD * pool * wet * .11;
      if (q.y > -.02) col = cracked(col, m, dist + .34, .5);
      // the sides and the foot go down into night
      col *= 1. - .72 * smoothstep(.55, 1.25, abs(q.x) * (asp < .9 ? .55 : 1.));
      col *= smoothstep(1.0, .90, g.y) * .94 + .06; if (g.y > 1.) col *= exp(-(g.y - 1.) * 14.);
    }
    // ---- the air. Smoke lies against the closed door and breathes; when the seal bursts it is thrown outward, and
    // what is left keeps crawling over the threshold. It is lit from the opening: its edges toward the light are paler
    vec2 bx2 = max(vec2(-aL - q.x, -q.y), vec2(q.x - aR, q.y - 1.)); float bd = length(max(bx2, 0.));
    vec2 toL = -out2 * .035;
    // how deep inside the opening this pixel is, without an edge: the same smoke hangs before the door and its frame
    float in2 = smoothstep(-.10, .16, min(min(q.x + aL, aR - q.x), min(q.y + .04, 1. - q.y))) * open;
    float sm = clamp(s1 * .85 + s2 * .65 - .18, 0., 1.), smL = clamp(gust((sp + toL) * .40 + bend * .34, out2 + vec2(0., .25), .085, .16 + .30 * uGu) * .85 + s2 * .65 - .18, 0., 1.);
    // torn by a finer grain, so no single curl of it can be read as a drawing
    float torn = texture2D(tS, sp * 1.55 - out2 * uT * .05 + bend * .5).g; sm *= .62 + .85 * torn; smL *= .62 + .85 * torn;
    float edge = clamp(.60 + (sm - smL) * 3.6, .2, 1.6);
    float hf = mix(.54, .06 - .20 * in2, smoothstep(.05, .75, open)) + .10 * uKn;
    float bank = smoothstep(hf + .42, hf - .30, q.y + (.5 - sm) * 1.05) * (.25 + .75 * sm);
    float thrown = exp(-bd * 1.5) * uGu * smoothstep(.12, .62, sm);
    float hang = smoke * mix(.50, .06, in2);
    float dens = 1. - (1. - bank * .86) * (1. - clamp(thrown, 0., 1.) * .74) * (1. - hang);
    // shafts of light through the torn smoke
    // (they leave the whole height of the seam, not one point, and only show at some distance from it)
    vec2 fr = q - vec2(0., mix(clamp(q.y, .1, .9), .45, .42)); float frl = length(fr); vec2 nd = fr / max(frl, 1e-3);
    float ray = smoothstep(.22, .92, texture2D(tS, nd * .16 + vec2(uT * .013, -uT * .009), 3.).g * .7 + texture2D(tS, nd * .40 - uT * .017, 2.).b * .4) * smoothstep(.10, .55, frl);
    float beam = exp(-bd * 2.6) * L;
    float light = beam * (.20 + .62 * uGu + .34 * uBo.z) * (1. - .5 * in2) + ray * exp(-fl * 1.05) * L * (.10 + .60 * uGu) * (1. - .7 * in2);
    light += exp(-abs(q.x) * 3.2) * smoothstep(-.3, .2, q.y) * smoothstep(1.2, .8, q.y) * (1. - L) * (.085 + .95 * uKn) + exp(-bd * 2.2) * uKn * .16;
    vec3 air = COLD * (.036 + .060 * (1. - L) * exp(-bd * 1.2) + light + .24 * fall + .035 * near * uOpen);
    // words being read keep a pool of night around them
    float shade = 0.;
    for (int i = 0; i < 4; i++){ vec4 r = uNo[i]; vec2 oo = max(r.xy - vUv, vUv - r.zw) * vec2(asp, 1.); shade = max(shade, (1. - smoothstep(0., .16, max(oo.x, oo.y))) * step(.001, r.z - r.x)); }
    shade *= mix(open, 1., smoothstep(.0, .30, bd));   // the question's own calm comes only as the door opens
    dens *= (1. - .70 * shade) * (1. - .58 * smoothstep(.38, .85, high));
    col = mix(col, air * edge * (.45 + .85 * sm), dens);
    col += COLD * ray * exp(-fl * 1.2) * L * (.012 + uGu * .13);
    col *= 1. - .54 * shade;
    col *= uDim;
    col *= 1. - smoothstep(.6, 1.2, length((vUv - .5) * vec2(asp * .6, 1.))) * .5;
    col += (h1(vUv * uRes + fract(uT) * 91.) - .5) * .014;
    // its upper edge comes out of the smoke, never as a line
    float top = (1. - p.y) / .34;
    float al = uY > .001 ? smoothstep(-.02, .75, top + (smoke - .45) * .7) : 1.;
    al = mix(1., al, smoothstep(0., .22, uY));
    gl_FragColor = vec4(col, al);
  }`;function Ru(i){let e=new kn(new Uint8Array([0,0,0,255]),1,1);e.needsUpdate=!0;let t={...i,uA:{value:new _e},uSh:{value:new _e},uBo:{value:new rt(.3,.7,0,0)},uL:{value:0},uGu:{value:0},uKn:{value:0},uCr:{value:0},uZ:{value:1},uD:{value:0},tG:{value:e},tGh:{value:e},tI:{value:e},uP:{value:0},uY:{value:1},uH:{value:.8},uB:{value:.1},uBox:{value:new rt}};return new mt({uniforms:t,vertexShader:sv,fragmentShader:rv,transparent:!0,depthTest:!1})}var Cu=Ot?["gate-m.webp","gate-h.webp","gate-storm.webp"]:["gate.webp","gate-h.webp","gate-storm.webp"];function Pu(i){let e=Ot?40:100,t=Ot?90:260,n=new Ri,s=new kt(2,2);n.index=s.index,n.setAttribute("position",s.attributes.position);let r=11,a=()=>(r=r*16807%2147483647)/2147483647,o=[];for(let d=0;d<e;d++)o.push([a(),a(),a(),Math.pow(a(),2.2),0]);o.sort((d,u)=>d[3]-u[3]);for(let d=0;d<t;d++)o.push([a(),a(),a(),a(),1]);n.setAttribute("iS",new Hn(new Float32Array(o.flatMap(d=>d.slice(0,4))),4)),n.setAttribute("iK",new Hn(new Float32Array(o.map(d=>d[4])),1)),n.instanceCount=o.length;let c=($t.r-$t.l)*$t.a/($t.t-$t.b)/2,l=new mt({uniforms:i.uniforms,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`attribute vec4 iS; attribute float iK;
  uniform vec2 uRes, uSh, uM; uniform float uT, uY, uH, uB, uZ, uD, uGu, uL;
  varying vec2 vQ, vS; varying vec4 vI; varying float vK, vA, vSoft, vZ; varying mat3 vR; varying vec3 vTo;
  float h(float n){ return fract(sin(n * 78.233 + iS.x * 311.7) * 43758.5453); }
  mat3 turn(vec3 a, float t){ a = normalize(a); float c = cos(t), s = sin(t), k = 1. - c;
    return mat3(c + a.x*a.x*k, a.x*a.y*k + a.z*s, a.x*a.z*k - a.y*s, a.x*a.y*k - a.z*s, c + a.y*a.y*k, a.y*a.z*k + a.x*s, a.x*a.z*k + a.y*s, a.y*a.z*k - a.x*s, c + a.z*a.z*k); }
  void main(){
    float asp = uRes.x / uRes.y, W = ${cn(c)};
    vI = iS; vK = iK; vQ = position.xy * 1.25; vA = 1.; vSoft = .06; vR = mat3(1.);
    vec3 P; vec2 size, along = vec2(1., 0.);
    if (iK < .5){
      // a place on the opening's edge, and the way out from it
      float e = iS.x * 3.3; vec2 at = e < 1.15 ? vec2(-W, e / 1.15) : e < 2.3 ? vec2(W, (e - 1.15) / 1.15) : vec2((e - 2.8) * 2. * W, 1.02);
      vec2 dir = normalize(vec2(at.x * 1.5, (at.y - .45) * 1.0) + (vec2(h(1.), h(2.)) - .5) * .7);
      if (abs(at.x) > W * .9 && abs(dir.x) < .55) dir.x = sign(at.x) * .55;
      float t = uD * 1.5 - h(3.) * .5, d = 1. - exp(-max(t, 0.) * 3.4), z = iS.w * 2.7;
      // the storm keeps them up: each hangs and drifts on its own slow round
      vec2 sway = vec2(sin(uT * (.13 + .12 * h(4.)) + iS.y * 40.), cos(uT * (.11 + .13 * h(5.)) + iS.z * 40.)) * .035;
      P = vec3(at + dir * d * (.05 + (.62 + .5 * iS.w) * h(6.)) + sway * d + dir * uGu * .06, z * d);
      float r = mix(.007, .044, pow(h(7.), 2.6)) * (1. - .25 * iS.w);
      size = vec2(r); vA = smoothstep(.0, .10, t);
      vSoft = .06 + .75 * smoothstep(.7, 2.4, z) + .5 * uGu * (1. - d);
      vR = turn(vec3(iS.y, iS.z, h(8.)) - .5, iS.x * 6.28 + uT * (.10 + .35 * h(9.)) * (h(10.) < .5 ? -1. : 1.) + d * 7. * h(11.));
    } else {
      // ash: born in the opening, carried out and up on the storm's breath, gone before it stops
      float f = fract(uT * (.045 + .09 * iS.z) + iS.x), a = iS.y * 6.283;
      vec2 at = vec2(cos(a) * W * 1.05, .42 + sin(a) * .55); vec2 dir = normalize(vec2(at.x, at.y - .30));
      vec2 curl = vec2(sin(f * 9. + iS.x * 30.), cos(f * 7. + iS.z * 30.));
      vec2 vel = dir * (.5 + .5 * iS.w) + curl.yx * .16;
      P = vec3(at + dir * f * (.35 + .75 * iS.w) + curl * .06 * f, iS.w * 2.4 * f);
      along = normalize(vel); float r = .0011 + .0019 * iS.z * iS.z;
      size = vec2(r * (1.6 + 5. * uGu), r); vA = smoothstep(0., .15, f) * smoothstep(1., .55, f) * (.25 + .75 * uGu) * uL;
    }
    float s = ${cn(lr)} / (${cn(lr)} - P.z);
    vec2 C = vec2((uM.x - .5) * .5, .46 + (uM.y - .5) * .18);
    vec2 c = C + (P.xy - C) * s; vZ = P.z; vS = P.xy;
    vec2 k = vQ * size * s; k = vec2(along.x * k.x - along.y * k.y, along.y * k.x + along.x * k.y);
    vec2 scr = vec2(.5 + (c.x + k.x) * uH / asp, uB + (c.y + k.y) * uH);
    vec2 eye = vec2(.5, uB + uH * .5); scr = eye + (scr - eye) * uZ - uSh * (1. + P.z); scr.y -= uY;
    vTo = normalize(vec3(clamp(P.x, -W, W) * .6 - P.x, clamp(P.y, .1, .9) - P.y, -.10 - P.z * .5) + 1e-4);
    gl_Position = vec4(scr * 2. - 1., 0., 1.);
    if (vA < .003) gl_Position = vec4(2., 2., 0., 1.);
  }`,fragmentShader:`uniform sampler2D tG; uniform vec2 uRes; uniform vec4 uFlash, uBo, uNo[4]; uniform float uL, uGu, uKn;
  varying vec2 vQ, vS; varying vec4 vI; varying float vK, vA, vSoft, vZ; varying mat3 vR; varying vec3 vTo;
  float h(float n){ return fract(sin(n * 12.9898 + vI.x * 78.233 + vI.y * 37.719) * 43758.5453); }
  void main(){
    vec2 uv = gl_FragCoord.xy / uRes / PR; float asp = uRes.x / uRes.y, shade = 0.;
    for (int i = 0; i < 4; i++){ vec4 r = uNo[i]; vec2 o = max(r.xy - uv, uv - r.zw) * vec2(asp, 1.); shade = max(shade, (1. - smoothstep(0., .10, max(o.x, o.y))) * step(.001, r.z - r.x)); }
    const vec3 COLD = vec3(.90, .95, 1.04);
    if (vK > .5){ float g = exp(-dot(vQ, vQ) * 3.5); gl_FragColor = vec4(COLD * (.55 + .5 * uBo.z), g * vA * .55 * (1. - .8 * shade)); return; }
    float front = 9., back = -9.; vec3 n = vec3(0., 0., 1.);
    for (int i = 0; i < 11; i++){
      float f = float(i), z = 1. - 2. * (f + .5) / 11., a = f * 2.39996 + h(f) * 1.5, s = sqrt(1. - z * z);
      vec3 m = normalize(vec3(cos(a) * s, sin(a) * s, z) + (vec3(h(f + 20.), h(f + 40.), h(f + 60.)) - .5) * .7);
      // long, flat pieces: that is how carved stone breaks
      float dist = (.42 + .5 * h(f + 80.)) * mix(1., .55, abs(m.z)) * mix(.75, 1.1, abs(m.x));
      m = vR * m;
      float at = (dist - dot(m.xy, vQ)) / (abs(m.z) < 1e-3 ? 1e-3 : m.z);
      if (m.z > 0.) { if (at < front){ front = at; n = m; } } else back = max(back, at);
    }
    float th = front - back, al = smoothstep(0., vSoft, th);
    if (al < .004) discard;
    vec3 o = vec3(vQ, front) * vR;
    vec3 t1 = texture2D(tG, vec2(.10 + vI.y * .1, .3 + vI.z * .4) + o.xy * .035).rgb, t2 = texture2D(tG, vec2(.88, .3 + vI.y * .4) + o.yz * .035).rgb;
    float l = dot(t1 + t2, vec3(.17)); float rough = (l - .12) * 2.;
    n = normalize(n + vec3(rough * .5, -rough * .4, 0.));
    vec3 alb = COLD * (.16 + .9 * l);
    float lit = max(dot(n, vTo), 0.), rim = pow(1. - max(n.z, 0.), 2.5) * max(dot(normalize(n.xy + 1e-4), normalize(vTo.xy + 1e-4)), 0.);
    float reach = exp(-max(length((vS - vec2(0., .45)) * vec2(1., .8)) - .5, 0.) * 1.7);
    vec3 c = alb * (.15 + .16 * max(dot(n, normalize(vec3(-.5, .7, .5))), 0.));
    c += alb * lit * reach * uL * (1.9 + 1.2 * uGu + 1.4 * uBo.z);
    c += COLD * rim * reach * uL * (.34 + .5 * uBo.z);
    c += alb * uFlash.z * .5 * max(dot(n, normalize(vec3((uFlash.xy - uv) * vec2(asp, 1.), .4))), 0.);
    c = mix(c, COLD * (.05 + .10 * uGu) * reach, .30 * (1. - smoothstep(.0, 1.6, vZ)));   // the smoke between it and the eye's far side
    c *= 1. - .40 * smoothstep(1.4, 2.7, vZ);
    gl_FragColor = vec4(c, al * vA * (1. - .85 * shade));
  }`.replace("/ PR","/ uPr").replace("uniform float uL","uniform float uPr, uL")});i.uniforms.uPr=i.uniforms.uPr||{value:1};let h=new yt(n,l);return h.frustumCulled=!1,h}function Ql(i,e){let t=($t.r-$t.l)*$t.a/($t.t-$t.b),n=i/e;if(n>.9){let r=Math.min(.8,n*.5/t);return{h:r,b:.105+(.8-r)*.4,w:r*t/n}}let s=Math.min(.6,.84*n/t);return{h:s,b:1-.115-s,w:s*t/n}}var Wn=(i,e,t)=>{let n=Math.min(Math.max((t-i)/(e-i),0),1);return n*n*(3-2*n)},Ni=.25,Kl=(i,e,t)=>i<0?0:i<e?i/e:Math.exp(-(i-e)/t),lo=[[0,0],[Ni,0],[.31,.13],[.4,.15],[.56,.47],[.64,.5],[.97,1],[1,1]],Au=i=>{for(let e=1;e<lo.length;e++)if(i<=lo[e][0]){let[t,n]=lo[e-1],[s,r]=lo[e];return n+(r-n)*Wn(t,s,i)}return i<0?0:1};function co(i,e){let t=document.querySelector("[data-gate]");if(!t)return()=>0;let n=[...t.querySelectorAll("[data-gate-calm]")],s=t.querySelector(".gate__in"),r=[...document.querySelectorAll(".sv__list, .sv__clients, .case__cta, .case__quote")],a="",o=-1,c=0,l=0,h=0,d=[[.03,.4],[.105,.7],[.185,1]],u=9,m=0,v=99,S=99,p=2,f=9,_=0,M=0,x=2.2,E={a:[0,0],sh:[0,0],bo:[.3,.7,0,0],L:0,gu:0,kn:0,cr:0,z:1,d:0},T=b=>{u<.33||(u=0,m=b)},g=()=>{c=Ue.w,l=Ue.lvh;let b=Ql(c,l),I=Ue.svh,P=(1-b.b-b.h)*l,C=b.h*l;t.style.setProperty("--dt",P.toFixed(1)+"px"),t.style.setProperty("--dh",Math.min(C,I-P).toFixed(1)+"px"),t.style.setProperty("--dw",(b.w*c).toFixed(1)+"px")};return g(),addEventListener("resize",g,{signal:e}),(!i||ui)&&t.classList.add("is-lit","is-open"),t.addEventListener("focusin",b=>{b.target.matches(":focus-visible")&&t.classList.add("is-lit","is-open")},{signal:e}),b=>{let I=t.getBoundingClientRect(),P=Ue.svh;if(I.top>P*1.05)return i&&i.gate(0,1),o=-1,0;let C=Math.max(0,Math.min(1,I.top/P)),D=ui?1:Math.max(0,Math.min(1,-I.top/Math.max(1,(I.height-P)*.9))),B=o;if(h+=b,o<0||ui)o=D;else{let ce=D-o,oe=(.095+.125*Math.abs(ce))*b;o+=Math.max(-oe*1.5,Math.min(oe,ce*(1-Math.exp(-b*6))))}for(let[ce,oe]of d)B>=0&&B<ce&&o>=ce&&T(oe);C<.3&&o<.16?(x-=b)<0&&(T(.45+Math.random()*.3),x=2.6+Math.random()*2.6):x=1.4,B>=0&&B<Ni&&o>=Ni&&(v=0,f=0,_=1,M=1);for(let ce of[.31,.56])B>=0&&B<ce&&o>=ce&&(S=0);o<Ni-.03&&(v=99),u+=b,v+=b,S+=b,f+=b;let R=m*Math.exp(-u*7)*Math.min(1,u*30),U=v<20?Math.min(1,v*9)*Math.exp(-v*.62):0,k=S<9?Math.exp(-S*5):0,O=v<20?Math.exp(-v*2.6):0,j=Math.min(1,Math.abs(o-Math.max(B,0))/Math.max(b,.001)*5);E.kn=ui?0:Math.max(R,.9*O);let G=Au(o),K=Au(o<.34?o*.92:(o-.0272*(1+3.5*Math.sin(Math.min(1,(o-.34)/.66)*Math.PI)))/.9728),W=G>.01&&G<.99?j:0;E.a[0]=Math.max(0,G+R*.034-.014*k*Math.sin(Math.min(1,S*3)*Math.PI)+W*.0035*Math.sin(h*47)),E.a[1]=Math.max(0,K+R*.026*Math.cos(u*30)+W*.0035*Math.sin(h*41+1));let ie=Math.min(G,K),ye=ui?0:.0085*R+.0125*O+.0048*k+7e-4*W;E.sh[0]=ye*Math.sin(h*61)*.7,E.sh[1]=ye*Math.sin(h*73+1.3),E.L=Math.max(Wn(0,.36,(G+K)/2),U*Wn(0,.18,v)*.8),E.cr=.16*Wn(.03,.06,o)+.18*Wn(.105,.135,o)+.22*Wn(.185,.215,o)+.54*Wn(Ni,.36,o),E.d=Wn(Ni-.005,.74,o),E.z=1-.055*(1-Wn(.1,.98,o))-.01*O,E.gu=ui?.12:Math.min(1.25,U*1+.16*E.L+(S<9?.38*Math.min(1,S*6)*Math.exp(-S*1.6):0)),!ui&&o>Ni&&(p-=b)<0&&f>1.6&&(f=0,_=.45+Math.random()*.55,M=Math.random()<.4?1:0,E.bo[0]=.22+Math.random()*.5,E.bo[1]=.68+Math.random()*.16,p=2.4+Math.random()*4),E.bo[2]=_*(.7*Kl(f,.06,.13)+Kl(f-.26,.1,.55)),E.bo[3]=M*Kl(f-.02,.03,.16),i&&i.gate((G+K)/2,C,E),!ui&&i&&(t.classList.toggle("is-lit",C<.12),t.classList.toggle("is-open",ie>(t.classList.contains("is-open")?.62:.78))),s.style.setProperty("--o",ie.toFixed(3));let q=ye>4e-4?`translate3d(${(-E.sh[0]*c*.55).toFixed(2)}px,${(E.sh[1]*l*.55).toFixed(2)}px,0)`:"";if(q!==a&&(s.style.transform=a=q),i){let ce=C>.02?r.map(oe=>oe.getBoundingClientRect()).filter(oe=>oe.bottom>0&&oe.top<P):[];i.avoid([...ce,...n.map(oe=>oe.getBoundingClientRect())].slice(0,4))}return C<.001?2:1}}var di=matchMedia("(prefers-reduced-motion: reduce)").matches,jl=matchMedia("(pointer: coarse)").matches,ho=new Map;function fo(i,e){if(ho.has(i))return ho.get(i).then(n=>(e(1,1),n));let t=ov(i,e);return ho.set(i,t),t.catch(()=>ho.delete(i)),t}var av=i=>new Promise(e=>setTimeout(e,i));async function ov(i,e){for(let t=0;;t++)try{return await lv(i,e)}catch(n){if(t>=3)throw n;await av(500*2**t)}}async function lv(i,e){let t=new AbortController,n=0,s=()=>{clearTimeout(n),n=setTimeout(()=>t.abort(),12e3)};s();try{let r=await fetch(i,{signal:t.signal});if(!r.ok)throw new Error(i+" "+r.status);let a=+r.headers.get("content-length")||0,o;if(!r.body||!a)o=await r.blob(),e(1,1);else{let c=r.body.getReader(),l=[],h=0;for(;;){let{done:d,value:u}=await c.read();if(d)break;s(),l.push(u),h+=u.length,e(h,a)}o=new Blob(l,{type:"image/webp"})}return clearTimeout(n),await cv(o)}finally{clearTimeout(n)}}async function cv(i){try{return await createImageBitmap(i,{imageOrientation:"flipY"})}catch{}let e=URL.createObjectURL(i),t=new Image;try{t.src=e,await t.decode();let n=document.createElement("canvas");n.width=t.naturalWidth,n.height=t.naturalHeight;let s=n.getContext("2d");return s.translate(0,n.height),s.scale(1,-1),s.drawImage(t,0,0),n}finally{URL.revokeObjectURL(e)}}function uo(i){if(console.warn("wall:",i),!/[?&]tani/.test(location.search))return;let e=document.createElement("pre");e.setAttribute("data-keep",""),e.style.cssText="position:fixed;left:8px;right:8px;top:90px;z-index:99;margin:0;padding:10px;background:#000;color:#fff;font:12px/1.4 monospace;white-space:pre-wrap",e.textContent=`${i&&i.name}: ${i&&i.message}
${navigator.userAgent}
${innerWidth}x${innerHeight} lvh ${Ue.lvh} dpr ${devicePixelRatio}`,document.body.append(e)}var ec="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",hv=`uniform sampler2D tPrev; uniform vec2 uA, uB; uniform float uK, uDecay, uAsp; varying vec2 vUv;
  float seg(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0., 1.); return length(pa - ba * h); }
  void main(){
    float v = texture2D(tPrev, vUv).r * uDecay;
    vec2 s = vec2(uAsp, 1.);
    float dd = seg(vUv * s, uA * s, uB * s);
    v += uK * exp(-dd * dd / .0065);
    gl_FragColor = vec4(min(v, 1.6), 0., 0., 1.);
  }`,uv=`varying vec2 vUv;
  vec2 h2(vec2 p, float n){ p = mod(p, n); return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
  float h1(vec2 p, float n){ p = mod(p, n); return fract(sin(dot(p, vec2(41.3, 289.1))) * 24634.6345); }
  float n2(vec2 p, float n){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(h1(i, n), h1(i + vec2(1, 0), n), f.x), mix(h1(i + vec2(0, 1), n), h1(i + vec2(1, 1), n), f.x), f.y); }
  // x, y: to the centre; z: to the edge; w: the shard's number (all in the square's own units)
  vec4 cut(vec2 p, float n){
    vec2 q = p * n, i = floor(q), f = fract(q), mg = vec2(0.), mr = vec2(0.); float md = 9.;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++){
      vec2 g = vec2(float(x), float(y)), r = g + h2(i + g, n) * .92 + .04 - f; float dd = dot(r, r);
      if (dd < md){ md = dd; mr = r; mg = g; }
    }
    float e = 9.;
    for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++){
      vec2 g = mg + vec2(float(x), float(y)), r = g + h2(i + g, n) * .92 + .04 - f;
      if (dot(mr - r, mr - r) > 1e-5) e = min(e, dot(.5 * (mr + r), normalize(r - mr)));
    }
    return vec4(mr / n, e / n, h1(i + mg, n));
  }
  void main(){
    // broken stone has no ruled edges
    vec2 w = vec2(n2(vUv * 22., 22.) - .5, n2(vUv * 22. + 7.3, 22.) - .5) * .016 + vec2(n2(vUv * 90., 90.) - .5, n2(vUv * 90. + 3.1, 90.) - .5) * .0058 + vec2(n2(vUv * 300., 300.) - .5, n2(vUv * 300. + 5.7, 300.) - .5) * .0016;
    vec4 a = cut(vUv + w, 8.);
    if (a.w > .42){ vec4 b = cut(vUv + w, 19.); a = vec4(b.xy, min(a.z, b.z), fract(a.w * 7.31 + b.w)); }
    gl_FragColor = vec4(a.xy + w, a.zw);
  }`,dv=`uniform sampler2D tA0, tA1, tH0, tH1, tT, tS;
  uniform vec4 uFlash; uniform float uStorm;
  uniform vec2 uRes, uImg, uM;
  uniform float uT, uOpen, uInk, uPan, uScroll, uSplit, uDim, uF;
  uniform vec4 uNo[4];
  varying vec2 vUv;
  // the menu's dive: the view closes in on the chosen name's place in the stone
  uniform float uZoom; uniform vec2 uZc; uniform float uFoot, uEdge;
  vec2 rawUv(){ return vUv; }
  vec2 zUv;
  #define vUv zUv
  #define M .95
  float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++){ s += a * n2(p); p *= 2.07; a *= .5; } return s; }
  // the column is two slices one above the other: sample both and keep the right one (no seam in the mips)
  vec3 albedo(vec2 w){
    vec3 a = texture2D(tA0, vec2(w.x, 1. - w.y / uSplit)).rgb, b = texture2D(tA1, vec2(w.x, 1. - (w.y - uSplit) / (1. - uSplit))).rgb;
    return w.y < uSplit ? a : b;
  }
  float height(vec2 w){
    float a = texture2D(tH0, vec2(w.x, 1. - w.y / uSplit)).r, b = texture2D(tH1, vec2(w.x, 1. - (w.y - uSplit) / (1. - uSplit))).r;
    return w.y < uSplit ? a : b;
  }
  float gAsp, gView;
  // the screen -> the drum: what is near the edges is turning away from you
  vec3 onDrum(vec2 p){
    float th = asin(clamp((p.x * 2. - 1.) * sin(M), -1., 1.));
    return vec3(uPan + th / M * uF * .5, uScroll + (.5 - (p.y - .5) * (1. + .1 * (1. - cos(th)))) * gView, th);
  }
  float quiet(vec2 p, float soft){
    float c = 0.;
    for (int i = 0; i < 4; i++){
      vec4 r = uNo[i]; vec2 o = max(r.xy - p, p - r.zw) * vec2(gAsp, 1.);
      c = max(c, (1. - smoothstep(0., soft, max(o.x, o.y))) * step(.001, r.z - r.x));
    }
    return c;
  }
  void main(){
    zUv = uZc + (rawUv() - uZc) / uZoom;
    float asp = uRes.x / uRes.y; gAsp = asp;
    float viewV = uF * uImg.x / uImg.y / asp; gView = viewV;   // how much of the column's height one screen shows
    vec3 dr = onDrum(vUv);
    float th = dr.z, v = dr.y;
    vec2 w = dr.xy;
    float R = uImg.y / uImg.x;                    // the column's height in turns of the drum
    // where the page asks for calm (words being read, a project being looked at) the stone holds still
    float calm = quiet(vUv, .06);

    // the hand: the trail it leaves, and a quiet presence where it rests
    vec2 dS = (vUv - uM) * vec2(asp, 1.);
    float near = exp(-dot(dS, dS) / .05);
    float tc = texture2D(tT, vUv).r;
    float lift = clamp(smoothstep(.0, 1.,  tc) + near * .38 * uOpen, 0., 1.) * (1. - calm);
    // the carving rises toward the eye under the hand: what stands high swells outward from it (parallax)
    vec2 toW = vec2(uF, -viewV);
    vec2 sw = w;
    for (int i = 0; i < 3; i++) sw = w - (vUv - uM) * toW * height(sw) * lift * .075;
    float h = height(sw);
    vec2 e = vec2(1.6 / uImg.x, 1.6 / uImg.y);
    float hx = height(sw + vec2(e.x, 0.)) - height(sw - vec2(e.x, 0.));
    float hy = height(sw - vec2(0., e.y)) - height(sw + vec2(0., e.y));
    vec3 alb = albedo(sw);
    float l = dot(alb, vec3(.3, .59, .11));
    // under a storm every stone goes toward one cold grey; its own colour is only a memory
    alb = mix(vec3(.88, .95, 1.06) * l, alb, .42);
    float lx = dot(albedo(sw + vec2(e.x, 0.)) - albedo(sw - vec2(e.x, 0.)), vec3(.33));
    float ly = dot(albedo(sw - vec2(0., e.y)) - albedo(sw + vec2(0., e.y)), vec3(.33));
    // relief reads deeper where the hand is: the same carving, more of it
    float bump = 1. + 1.4 * lift;
    vec3 n = normalize(vec3(-(hx * 9. + lx * 2.4) * bump, -(hy * 9. + ly * 2.4) * bump, 1.));
    // the drum's own curve
    n = normalize(vec3(n.x + sin(th) * .8, n.y, n.z * cos(th) + .2));

    // ---- the smoke: two torn veils that cross each other at different speeds, and the light that wanders in them
    vec2 sp = vec2(vUv.x * asp, vUv.y);
    vec2 sl = vec2(uPan * 1.6, -uScroll * R * 1.1);
    vec2 bend = texture2D(tS, sp * .21 + sl * .3 + uT * vec2(.0040, .0022)).rg - .4;
    float s1 = texture2D(tS, sp * .40 + sl * .7 + bend * .34 + uT * vec2(.0130, -.0050)).r;
    float s2 = texture2D(tS, sp.yx * .63 + sl.yx * 1.1 - bend * .42 + uT * vec2(-.0110, .0170) + .37).r;
    float smoke = clamp(s1 * .78 + s2 * .62 - .16, 0., 1.);
    float glow = texture2D(tS, sp * .13 + sl * .2 + uT * vec2(-.0060, .0035) + .61, 5.).r;
    glow = smoothstep(.30, .62, glow);
    // the hand parts it
    float part = clamp(tc * 1.1 + near * .55 * uOpen, 0., 1.) * (1. - calm);
    smoke *= (1. - .88 * part) * uStorm;

    // a slow key that walks across the carving, let through only where the clouds are thin
    float kt = uT * .07;
    vec3 Lk = normalize(vec3(-.55 + .45 * sin(kt), .6 + .12 * cos(kt * 1.3), .55));
    float key = max(dot(n, Lk), 0.);
    // the hand is a low raking lamp: it skims the stone, so every edge of the carving catches it
    vec3 Lm = normalize(vec3(-dS, .16 + .1 * (1. - lift)));
    float rake = max(dot(n, Lm), 0.) * exp(-dot(dS, dS) / .09);
    vec3 V = vec3(0., 0., 1.);
    float spec = pow(max(dot(reflect(-Lm, n), V), 0.), 48.) * (.35 + .65 * h) * exp(-dot(dS, dS) / .12);
    float spec2 = pow(max(dot(reflect(-Lk, n), V), 0.), 60.);
    float thin = glow * (.35 + .65 * (1. - smoke));
    vec3 col = alb * (.085 + key * (.20 + 2.9 * thin)) * (.5 + .75 * h) * (.75 + .8 * l);
    // far lightning: a cold light from one side of the sky that is there and gone
    vec2 dF = (uFlash.xy - vUv) * vec2(asp, 1.);
    float fall = exp(-dot(dF, dF) / .55) * uFlash.z;
    float fl = max(dot(n, normalize(vec3(dF, .34))), 0.) * fall;
    col += alb * vec3(.80, .90, 1.10) * fl * 2.1 * (.45 + .75 * h);
    // the lamp's light: cool silver on the faces, a breath of champagne on the polished crowns
    col += alb * vec3(.92, .95, 1.) * rake * lift * 1.05 * (.6 + .7 * h);
    col += vec3(1., .93, .8) * spec * lift * .5 * (.5 + l);
    col += vec3(.75, .8, .9) * (spec * .08 * (1. - lift) + spec2 * .035 * thin) * (.4 + l);
    // under the hand the hollows sink into shadow, so the raised parts stand clear of the stone
    col *= mix(1., .45 + .75 * smoothstep(.08, .55, h), lift * .8);
    // old stone has no mirrors: the brightest faces are held back
    float top = dot(col, vec3(.3, .59, .11)); col /= 1. + max(0., top - .46) * 1.0;
    // the veil itself: it hides the stone, and shows only where some light finds it
    vec3 air = vec3(.62, .70, .84) * (.020 + .105 * glow + .40 * fall + .06 * near * uOpen);
    col = mix(col, air * (.25 + 1.1 * smoke), smoke * .74);
    col *= .3 + .7 * cos(th);
    col *= uDim;
    // the column fades to night above its top and below its foot
    col *= smoothstep(-.02, .03, v) * smoothstep(1.02, .97, v);
    // a faint spill of the lamp in the air in front of the stone
    col += vec3(.8, .84, .92) * near * lift * .025 * uDim;
    // the stone steps back behind words that are being read
    col *= 1. - .62 * quiet(vUv, .2);
    // vignette and grain
    col *= 1. - smoothstep(.55, 1.15, length((vUv - .5) * vec2(asp * .62, 1.))) * .8;
    col += (h1(vUv * uRes + fract(uT) * 91.) - .5) * .014;
    // on a phone the browser's own bars are the colour of the night: the stone sinks into it at both ends
    if (uEdge > .5){
      float y = rawUv().y;
      col = mix(vec3(.0235, .0235, .0275), col, smoothstep(0., .075, 1. - y) * smoothstep(uFoot - .01, uFoot + .085, y));
    }
    // the menu: the wall spreads like ink from the corner it was called from
    float a = 1.;
    if (uInk > .5){
      vec2 q = vec2((vUv.x - 1.) * asp, vUv.y - 1.);
      float reach = length(q) / length(vec2(asp, 1.));
      float edge = reach + (fbm(vUv * 3.2 + uT * .05) - .5) * .42;
      a = smoothstep(edge - .02, edge + .06, uOpen * 1.6 - .25);
    }
    gl_FragColor = vec4(col, a);
  }`;function po(i,e,t={}){let n=!!t.menu,s=null;for(let Y of["high-performance","default"])try{s=new hi({canvas:i,alpha:n,antialias:!1,premultipliedAlpha:!1,powerPreference:Y});break}catch(ge){if(Y==="default")return uo(ge),null}let r=Math.min(devicePixelRatio||1,Ot?1.5:1.25);s.outputColorSpace=bi,s.setPixelRatio(r),s.setClearColor(328966,n?0:1);let a=new en,o=new pn(-1,1,1,-1,0,1),c=new yt(new kt(2,2));a.add(c);let l=()=>new Mt(192,108,{type:tn,minFilter:ft,magFilter:ft,depthBuffer:!1}),h=l(),d=l(),u=new mt({uniforms:{tPrev:{value:null},uA:{value:new _e},uB:{value:new _e},uK:{value:0},uDecay:{value:.98},uAsp:{value:1}},vertexShader:ec,fragmentShader:hv,depthTest:!1}),m=new Et;m.wrapS=m.wrapT=Bn,m.minFilter=Ht,m.colorSpace=Ct,m.flipY=!1;let v=new Mt(Ot?768:1024,Ot?768:1024,{type:tn,minFilter:ft,magFilter:ft,wrapS:Bn,wrapT:Bn,depthBuffer:!1}),S=new mt({vertexShader:ec,fragmentShader:uv,depthTest:!1}),p={tK:{value:v.texture},tS:{value:m},uStorm:{value:t.storm??1},uFlash:{value:new rt(.5,1,0,0)},tA0:{value:null},tA1:{value:null},tH0:{value:null},tH1:{value:null},tT:{value:null},uRes:{value:new _e(1,1)},uImg:{value:new _e(1920,7400)},uM:{value:new _e(.5,.5)},uT:{value:0},uOpen:{value:n?0:1},uInk:{value:n?1:0},uPan:{value:t.pan??Math.random()},uScroll:{value:0},uSplit:{value:.5},uDim:{value:t.dim??1},uF:{value:.6},uNo:{value:[0,1,2,3].map(()=>new rt)},uFoot:{value:0},uEdge:{value:Ot?1:0},uZoom:{value:1},uZc:{value:new _e(.5,.5)}},f=new mt({uniforms:p,vertexShader:ec,fragmentShader:dv,transparent:n,depthTest:!1}),_=t.gate?Ru({uRes:p.uRes,uM:p.uM,uFlash:p.uFlash,uNo:p.uNo,uT:p.uT,tS:p.tS,tK:p.tK,tT:p.tT,uDim:{value:1},uOpen:p.uOpen}):null,M=_?new en:null;_&&M.add(Pu(_));let x=!1,E=.95,T=()=>p.uF.value*p.uImg.value.x/p.uImg.value.y/(Ue.w/Ue.lvh),g=(Y,ge)=>{let V=Math.asin(Math.min(1,Math.max(-1,(Y*2-1)*Math.sin(E))));return[p.uPan.value+V/E*p.uF.value*.5,p.uScroll.value+(.5-(ge-.5)*(1+.1*(1-Math.cos(V))))*T()]},b=([Y,ge])=>{let V=Math.min(1.5,Math.max(-1.5,(Y-p.uPan.value)/(p.uF.value*.5)*E));return[(Math.sin(V)/Math.sin(E)+1)/2,.5-((ge-p.uScroll.value)/T()-.5)/(1+.1*(1-Math.cos(V)))]},I=n||di?null:Tu(s,{tS:p.tS,uM:p.uM,uT:p.uT,uDim:p.uDim,uNo:p.uNo,toWall:g,toScreen:b},Ot),P=!1,C=()=>{c.material=f,s.render(a,o)},D={zoom:1,scroll:t.scroll??0,dim:t.dim??1,open:n?0:1,want:n?0:1,spin:t.spin??.006,kick:0,brk:0,running:!1},B=new _e(.5,.5),R=new _e(.5,.5),U=new _e(.5,.5),k=0,O=0,j=0,G=0,K=!1,W=!1,ie=t.signal,ye=9,q=Y=>{R.set(Y.clientX/Ue.w,1-Y.clientY/Ue.lvh),ye=0};addEventListener("pointermove",q,{passive:!0,signal:ie}),jl&&addEventListener("pointerdown",q,{passive:!0,signal:ie});let ce=i.previousElementSibling&&i.previousElementSibling.matches(".still")?i.previousElementSibling:null,oe=Y=>{i.classList.toggle("is-live",Y),ce&&ce.classList.toggle("is-off",Y)};i.addEventListener("webglcontextlost",()=>{W||oe(!1)},{signal:ie}),i.addEventListener("webglcontextrestored",()=>{!W&&K&&oe(!0)},{signal:ie}),i.addEventListener("webglcontextrestored",()=>{W||(c.material=S,s.setRenderTarget(v),s.render(a,o),s.setRenderTarget(null))},{signal:ie});let Me=2.4,he=9,Ce=0,z=[.5,.5],de=(Y,ge,V)=>{he=0,Ce=V,p.uFlash.value.x=Y,p.uFlash.value.y=ge,Me=4.5+Math.random()*6},Ee=(Y,ge,V)=>Y<0?0:Y<ge?Y/ge:Math.exp(-(Y-ge)/V);function Re(Y){he+=Y,!di&&(Me-=Y)<0&&de(Math.random()<.5?Math.random()*.3:.7+Math.random()*.3,.45+Math.random()*.6,.55+Math.random()*.45),p.uFlash.value.z=Ce*(.55*Ee(he,.09,.16)+Ee(he-.3,.12,.62));let ge=_&&x?_.uniforms.uY.value:1,V=ge>0&&ge<1?Math.min(1,5*ge*(1-ge)):0;!I||!P||(V>D.brk?I.tide(V*.6,.5,.12):I.tide(D.brk,z[0],z[1]),I.active&&I.step(Y,!1))}if(I){let Y=Z=>Z.target.closest&&Z.target.closest("a, button, video, input, select, textarea, label, [data-menu]"),ge={x:0,y:0,t:0},V=Z=>{let A=Z.clientX/Ue.w,y=1-Z.clientY/Ue.lvh,H=_&&x?_.uniforms.uY.value:1;!P||H<1&&y<1-H||(I.strike(A,y),Me>1.2&&he>2&&de(A,y+.3,.3))};addEventListener("pointerdown",Z=>{if(Z.button||Y(Z)){ge.t=0;return}ge.x=Z.clientX,ge.y=Z.clientY,ge.t=performance.now(),Z.pointerType!=="touch"&&V(Z)},{passive:!0,signal:ie}),addEventListener("pointerup",Z=>{Z.pointerType==="touch"&&ge.t&&performance.now()-ge.t<450&&Math.hypot(Z.clientX-ge.x,Z.clientY-ge.y)<10&&V(Z),I.release()},{passive:!0,signal:ie});for(let Z of["pointercancel","blur"])addEventListener(Z,()=>I.release(),{signal:ie})}let Le=0,We=0,ee=0;function be(){let Y=Ue.w,ge=Ue.lvh;if(Y===Le&&ge===We&&r===ee)return;Le=Y,We=ge,ee=r,s.setSize(Y,ge,!1),I&&I.size(Y,ge,r),_&&(_.uniforms.uPr.value=r),p.uRes.value.set(Y,ge),u.uniforms.uAsp.value=Y/ge;let V=Y/ge;if(_){let Z=Ql(Y,ge);_.uniforms.uH.value=Z.h,_.uniforms.uB.value=Z.b}p.uF.value=Math.min(Math.max(.56*V/1.6,.34),.78)}let xe=Ot?["wall-m0.webp","wall-m1.webp","wall-mh0.webp","wall-mh1.webp","smoke.webp"]:["wall-0.webp","wall-1.webp","wall-h0.webp","wall-h1.webp","smoke.webp"],Be=xe.map(()=>0),ze=xe.map(()=>1),Ve=Promise.all(xe.map((Y,ge)=>fo(`${e}assets/img/${Y}`,(V,Z)=>{Be[ge]=V,ze[ge]=Z,t.onProgress&&t.onProgress(Be.reduce((A,y)=>A+y,0)/Math.max(1,ze.reduce((A,y)=>A+y,0)))}))).then(Y=>{if(W)throw new Error("gone");m.image=Y.pop(),m.needsUpdate=!0;let ge=Y.map(A=>{let y=new Et(A);return y.colorSpace=Ct,y.flipY=!1,y.wrapS=Bn,y.wrapT=dn,y.minFilter=Ht,y.magFilter=ft,y.anisotropy=4,y.generateMipmaps=!0,y.needsUpdate=!0,y});[p.tA0.value,p.tA1.value,p.tH0.value,p.tH1.value]=ge;let V=Y[0].height,Z=Y[1].height;p.uImg.value.set(Y[0].width,V+Z),p.uSplit.value=V/(V+Z),be(),addEventListener("resize",be,{signal:ie}),c.material=S,s.setRenderTarget(v),s.render(a,o),s.setRenderTarget(null),c.material=f,s.compile(a,o),s.render(a,o),K=!0,oe(!0),I&&I.warm().then(A=>{W||(A(C),s.setRenderTarget(null),K&&C(),P=!0)}).catch(A=>uo(A))});Ve.catch(Y=>{W||uo(Y)});let it=()=>new Promise(Y=>"requestIdleCallback"in window?requestIdleCallback(Y,{timeout:1500}):setTimeout(Y,300));_&&Ve.then(async()=>{let Y=await Promise.all(Cu.map(V=>fo(`${e}assets/img/${V}`,()=>{}))),ge=["tG","tGh","tI"];for(let V=0;V<3;V++){if(await it(),W)return;let Z=new Et(Y[V]);Z.colorSpace=Ct,Z.flipY=!1,Z.anisotropy=4,Z.minFilter=Ht,Z.wrapS=Z.wrapT=ti,Z.needsUpdate=!0,_.uniforms[ge[V]].value=Z,s.initTexture(Z)}await it(),!W&&(c.material=_,await s.compileAsync(a,o),c.material=f,!W&&(await s.compileAsync(M,o),!W&&(x=!0)))}).catch(Y=>{W||uo(Y)});let je=0,N=0,Tt=Y=>{!Ot||Y>200||(N++,je+=Y>24?1:0,!(N<90)&&(je>45&&r>.9&&(r=Math.max(.9,r-.3),s.setPixelRatio(r),be()),N=je=0))};function lt(Y){if(W)return;if(t.hold&&t.hold()){j=requestAnimationFrame(lt);return}Tt(Y-O);let ge=Math.min(Math.max(Y-O,0)/1e3,1/20);O=Y,G+=ge,ye+=ge,jl&&!di&&ye>2.5&&R.set(.5+.34*Math.sin(G*.31),.66+.2*Math.cos(G*.23)),Ot&&(p.uFoot.value+=(Math.max(0,1-innerHeight/Ue.lvh)-p.uFoot.value)*Math.min(1,ge*8)),D.open+=(D.want-D.open)*Math.min(1,ge*(D.want?1.7:2.6)),Math.abs(D.want-D.open)<.002&&(D.open=D.want),B.lerp(R,Math.min(1,ge*(jl&&ye>2.5?1.2:9)));let V=B.distanceTo(U)/Math.max(ge,.001);k+=(V-k)*Math.min(1,ge*8);let Z=di?0:Math.min(1.35,k*.95)*D.open;Re(ge),D.kick*=Math.exp(-ge*1.6),p.uPan.value+=(di?0:D.spin+D.kick)*ge,u.uniforms.tPrev.value=h.texture,u.uniforms.uA.value.copy(U),u.uniforms.uB.value.copy(B),u.uniforms.uK.value=Z*ge*9,u.uniforms.uDecay.value=Math.exp(-ge/.9),c.material=u,s.setRenderTarget(d),s.render(a,o),[h,d]=[d,h],c.material=f,s.setRenderTarget(null),p.tT.value=h.texture,p.uT.value=G,p.uOpen.value=D.open,p.uM.value.copy(B),p.uScroll.value+=(D.scroll-p.uScroll.value)*Math.min(1,ge*6),p.uDim.value+=(D.dim-p.uDim.value)*Math.min(1,ge*3),p.uZoom.value+=(D.zoom-p.uZoom.value)*Math.min(1,ge*1.9);let A=_&&x?_.uniforms.uY.value:1;if(A>0&&(I&&I.active?I.draw(C):s.render(a,o)),A<1&&(c.material=_,s.autoClear=A<=0,s.render(a,o),s.autoClear=!1,_.uniforms.uL.value>.001&&s.render(M,o),s.autoClear=!0),U.copy(B),n&&D.open===0&&D.want===0){D.running=!1,j=0,s.setClearColor(0,0),s.clear();return}j=requestAnimationFrame(lt)}function ut(){D.running||!K||(D.running=!0,O=performance.now(),j=requestAnimationFrame(lt))}return{loaded:Ve,run:ut,size:be,stop(){cancelAnimationFrame(j),j=0,D.running=!1},destroy(){W=!0,cancelAnimationFrame(j),j=0,D.running=!1,I&&I.dispose(),h.dispose(),d.dispose(),v.dispose(),u.dispose(),S.dispose(),f.dispose(),_&&_.dispose(),M&&M.children.forEach(Y=>{Y.geometry.dispose(),Y.material.dispose()}),s.dispose(),s.forceContextLoss()},set scroll(Y){D.scroll=Y},set dim(Y){D.dim=Y},kick(Y){D.kick+=Y},gate(Y,ge,V){if(!_)return;let Z=_.uniforms;Z.uP.value=Y,Z.uY.value=ge,V&&(Z.uA.value.set(V.a[0],V.a[1]),Z.uSh.value.set(V.sh[0],V.sh[1]),Z.uBo.value.set(...V.bo),Z.uL.value=V.L,Z.uGu.value=V.gu,Z.uKn.value=V.kn,Z.uCr.value=V.cr,Z.uZ.value=V.z,Z.uD.value=V.d)},shatter(Y,ge,V){D.brk=di?0:Y,ge!==void 0&&(z=[ge,V])},thunder:(Y,ge,V)=>{!di&&he>1.6&&de(Y,ge,V)},avoid(Y){let ge=Ue.w,V=Ue.lvh;p.uNo.value.forEach((Z,A)=>{let y=Y[A];!y||y.width<1||y.bottom<0||y.top>V?Z.set(0,0,0,0):Z.set(y.left/ge,1-y.bottom/V,y.right/ge,1-y.top/V)})},open(Y){D.want=Y?1:0,Y&&(D.zoom=1,p.uZoom.value=1),Ve.then(ut)},dive(Y,ge){di||(p.uZc.value.set(Y/Ue.w,1-ge/Ue.lvh),D.zoom=1.7)},get viewV(){return T()}}}var cr=matchMedia("(prefers-reduced-motion: reduce)").matches,tc=matchMedia("(pointer: coarse)").matches,mo={wide:{file:"ceil-wide.webp",c:[.438,.324],at:[.5,.18],zoom:1.17},tall:{file:"ceil-tall.webp",c:[.484,.219],at:[.5,.2],zoom:1.08}},fv="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",pv=`uniform sampler2D tImg;
  uniform vec2 uRes, uImg, uC, uAt, uM, uPar;
  uniform float uT, uOpen, uZoom, uRot, uRise, uDim, uCalm;
  uniform vec4 uNo;
  varying vec2 vUv;
  float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++){ s += a * n2(p); p *= 2.07; a *= .5; } return s; }
  float lum(vec3 c){ return dot(c, vec3(.3, .59, .11)); }
  float pool0(vec2 p){
    vec2 o = max(uNo.xy - p, p - uNo.zw) * vec2(uRes.x / uRes.y, 1.);
    return (1. - smoothstep(0., .22, max(o.x, o.y))) * step(.001, uNo.z - uNo.x);
  }
  vec3 img(vec2 u, float b){ return texture2D(tImg, vec2(u.x, 1. - u.y), b).rgb; }
  void main(){
    float asp = uRes.x / uRes.y, ia = uImg.x / uImg.y;
    // the picture covers the screen (y down, like the picture)
    vec2 sc = asp > ia ? vec2(1., ia / asp) : vec2(asp / ia, 1.);
    vec2 p = vec2(vUv.x, 1. - vUv.y);
    // the opening of light stands above the names, never behind them
    vec2 u0 = uC + (p - uAt) * sc;
    // around the opening of light: the vault turns, the eye rises toward it, the near walls lean with the hand
    vec2 px = vec2(ia, 1.);
    vec2 q = (u0 - uC) * px;
    float cr = cos(uRot), sr = sin(uRot);
    q = mat2(cr, -sr, sr, cr) * q / uZoom;
    float near = clamp(length(q) / .62, 0., 1.4);
    q -= uPar * near * near * .045;
    vec2 u = uC + q / px;
    // past the picture's edge the vault sinks into night (never a hard border, never a mirror)
    float rim = smoothstep(1.03, .985, u.y) * smoothstep(-.03, .015, u.y) * smoothstep(-.03, .015, u.x) * smoothstep(1.03, .985, u.x);
    u = 1. - abs(1. - abs(u));
    vec3 a = img(u, 0.);
    float l = lum(a);
    // the carving's relief, read from the soft light of the picture itself
    vec2 e = 1.5 / uImg;
    float hx = lum(img(u + vec2(e.x, 0.), 1.)) - lum(img(u - vec2(e.x, 0.), 1.));
    float hy = lum(img(u + vec2(0., e.y), 1.)) - lum(img(u - vec2(0., e.y), 1.));
    vec3 n = normalize(vec3(-hx * 7., hy * 7., 1.));
    // the hand: a low lamp that skims the stucco
    vec2 dS = (p - uM) * vec2(asp, 1.);
    float fall = exp(-dot(dS, dS) / .1) * uOpen * (1. - uCalm) * .85;
    vec3 Lm = normalize(vec3(dS.x, -dS.y, .22));
    float rake = max(dot(n, Lm), 0.);
    float spec = pow(max(dot(reflect(-Lm, n), vec3(0., 0., 1.)), 0.), 22.) * .65;
    vec3 col = a * (.9 + .25 * l);
    col += a * vec3(.9, .94, 1.) * rake * fall * .95;
    col += vec3(1., .96, .9) * spec * fall * (.25 + .6 * l);
    col *= mix(1., .55 + .6 * smoothstep(.05, .5, l), fall * .7);
    // one light only: the opening leads, the side windows and lesser lights stay below it
    float dC = length((u - uC) * px);
    float lead = exp(-dC * dC / .02);
    float hi = smoothstep(.45, .95, lum(col));
    col *= mix(1., .62, hi * (1. - lead));
    col *= 1. + .18 * lead;
    // light falls from the opening: soft shafts through the dusty air of the hall
    vec2 cS = uC;
    float rays = 0., w = 1.;
    vec2 st = (cS - u) / 18.;
    vec2 r = u;
    for (int i = 0; i < 18; i++){
      r += st;
      rays += smoothstep(.62, .95, lum(img(r, 2.5))) * w;
      w *= .93;
    }
    float breath = .85 + .15 * sin(uT * .45);
    float dust = .75 + .5 * fbm(u * 6. + vec2(0., -uT * .03));
    // a few broad shafts, slowly turning, fading toward the names
    float ang = atan((u.y - uC.y) * px.y, (u.x - uC.x) * px.x);
    float shafts = .55 + .45 * smoothstep(.35, .9, n2(vec2(ang * 3.2 + uT * .02, 0.)) );
    col += vec3(.86, .88, .9) * rays * .055 * breath * dust * shafts * (1. - .7 * pool0(p));
    // the opening itself breathes, and when a page is chosen the eye rises into it
    float dc = length((u - uC) * px);
    col += vec3(1., .97, .92) * exp(-dc * dc / .012) * (.05 * breath + 1.6 * uRise);
    col = mix(col, vec3(.86, .87, .88), smoothstep(.0, 1., uRise) * exp(-dc * dc / (.03 + .6 * uRise)) * .72);
    // the names stand in a quiet pool of night
    float pool = pool0(p);
    col *= 1. - .36 * pool;
    // grade: deep cool blacks, a breath of warmth in the highest lights
    col = pow(max(col, 0.), vec3(1.06, 1.04, 1.));
    col *= mix(vec3(.93, .95, 1.), vec3(1.03, 1., .95), smoothstep(.35, .9, lum(col)));
    col *= uDim * rim;
    // a little night under the header, so the logo and Close never sit on a lit angel
    col *= 1. - .45 * (1. - smoothstep(0., 120. / uRes.y, p.y));
    // and a little at the foot, where the address and the languages sit
    col *= 1. - .38 * (1. - smoothstep(0., 150. / uRes.y, 1. - p.y));
    // a soft shoulder: even the opening is light, never blown white paper
    col = mix(col, .8 + .2 * (1. - exp(-(col - .8) * 2.5)), step(.8, col));
    col *= 1. - smoothstep(.5, 1.2, length((vUv - .5) * vec2(asp * .7, 1.))) * .75;
    col += (h1(vUv * uRes + fract(uT) * 91.) - .5) * .016;
    // the menu spreads like ink from the corner it was called from
    vec2 k = vec2((vUv.x - 1.) * asp, vUv.y - 1.);
    float reach = length(k) / length(vec2(asp, 1.));
    float edge = reach + (fbm(vUv * 3.2 + uT * .05) - .5) * .42;
    float alpha = smoothstep(edge - .02, edge + .06, uOpen * 1.6 - .25);
    gl_FragColor = vec4(col, alpha);
  }`;function Iu(i,e){let t=null;for(let R of["high-performance","default"])try{t=new hi({canvas:i,alpha:!0,antialias:!1,premultipliedAlpha:!1,powerPreference:R});break}catch(U){if(R==="default")return console.warn("ceiling:",U),null}let n=Math.min(devicePixelRatio||1,Ot?1.5:1.25);t.setPixelRatio(n),t.setClearColor(328966,0);let s=new en,r=new pn(-1,1,1,-1,0,1),a={tImg:{value:null},uRes:{value:new _e(1,1)},uImg:{value:new _e(1,1)},uC:{value:new _e(.5,.3)},uAt:{value:new _e(.5,.2)},uM:{value:new _e(.5,.5)},uPar:{value:new _e},uT:{value:0},uOpen:{value:0},uZoom:{value:1.2},uRot:{value:0},uRise:{value:0},uDim:{value:.82},uCalm:{value:0},uNo:{value:new rt}},o=new mt({uniforms:a,vertexShader:fv,fragmentShader:pv,transparent:!0,depthTest:!1});s.add(new yt(new kt(2,2),o));let c=1.08,l={open:0,want:0,zoom:1.2,rise:0,riseWant:0,running:!1},h=new _e(.5,.5),d=new _e(.5,.5),u=0,m=0,v=0,S=!1,p=!1,f=9,_="",M=R=>{d.set(R.clientX/Ue.w,R.clientY/Ue.lvh),f=0};addEventListener("pointermove",M,{passive:!0}),tc&&addEventListener("pointerdown",M,{passive:!0});let x={},E=()=>Ue.w/Ue.lvh>1?"wide":"tall";function T(R){return x[R]||(x[R]=fo(`${e}assets/img/${mo[R].file}`,()=>{}).then(U=>{if(p)throw new Error("gone");let k=new Et(U);return k.colorSpace=Ct,k.flipY=!1,k.wrapS=k.wrapT=ti,k.minFilter=Ht,k.magFilter=ft,k.generateMipmaps=!0,k.anisotropy=4,k.needsUpdate=!0,{tex:k,w:U.width,h:U.height}})),x[R].catch(()=>{delete x[R]}),x[R]}function g(R){return T(R).then(U=>{p||(_=R,a.tImg.value=U.tex,a.uImg.value.set(U.w,U.h),a.uC.value.set(...mo[R].c),a.uAt.value.set(...mo[R].at),c=mo[R].zoom)})}let b=0,I=0;function P(){let R=Ue.w,U=Ue.lvh;R===b&&U===I||(b=R,I=U,t.setSize(R,U,!1),a.uRes.value.set(R,U),S&&E()!==_&&g(E()))}addEventListener("resize",P);let C=g(E()).then(()=>{P(),t.compile(s,r),t.render(s,r),S=!0});C.catch(R=>console.warn("ceiling:",R));function D(R){if(p)return;let U=Math.min(Math.max(R-m,0)/1e3,1/20);m=R,v+=U,f+=U,tc&&!cr&&f>2.5&&d.set(.5+.3*Math.sin(v*.27),.45+.22*Math.cos(v*.21)),l.open+=(l.want-l.open)*Math.min(1,U*(l.want?1.6:2.6)),Math.abs(l.want-l.open)<.002&&(l.open=l.want),h.lerp(d,Math.min(1,U*(tc&&f>2.5?1.2:5)));let k=c+(cr?0:.02*Math.sin(v*.11)),O=l.riseWant?c*2.4:l.want?k:c+.16;if(l.zoom+=(O-l.zoom)*Math.min(1,U*(l.riseWant?3.2:1.1)),l.rise+=(l.riseWant-l.rise)*Math.min(1,U*4),a.uZoom.value=l.zoom,a.uRot.value=cr?0:.045*Math.sin(v*.06)+(1-l.open)*.08,a.uPar.value.set((h.x-.5)*2,(h.y-.5)*2).multiplyScalar(cr?0:1),a.uM.value.copy(h),a.uT.value=v,a.uOpen.value=l.open,a.uRise.value=l.rise,t.render(s,r),l.open===0&&l.want===0){l.running=!1,u=0,l.zoom=c+.16,l.rise=l.riseWant=0,t.clear();return}u=requestAnimationFrame(D)}function B(){l.running||!S||(l.running=!0,m=performance.now(),u=requestAnimationFrame(D))}return{loaded:C,size:P,open(R){l.want=R?1:0,R&&(l.riseWant=0),C.then(B)},dive(){cr||(l.riseWant=1)},avoid(R){let U=R&&R[0];if(!U||U.width<1){a.uNo.value.set(0,0,0,0),a.uCalm.value=0;return}let k=U.left/Ue.w,O=U.top/Ue.lvh,j=U.right/Ue.w,G=U.bottom/Ue.lvh;a.uNo.value.set(k,O,j,G);let K=a.uM.value,W=K.x>k&&K.x<j&&K.y>O&&K.y<G;a.uCalm.value+=((W?.55:0)-a.uCalm.value)*.08},destroy(){p=!0,cancelAnimationFrame(u),o.dispose(),t.dispose(),t.forceContextLoss()}}}var qn=document,Lu=qn.documentElement,Du=matchMedia("(prefers-reduced-motion: reduce)").matches,nc=89.6,xt={scroll:null,covered:!1,sound:null,menu:null};function Nu(i){xt.scroll=window.__scroll=Du?null:wc();let e=qn.querySelector("[data-hd]"),t=scrollY;addEventListener("scroll",()=>{let n=scrollY;e&&e.classList.toggle("is-hidden",n>t&&n>160&&!Lu.classList.contains("menu-open")),t=n},{passive:!0}),xt.sound=mv(i),xt.menu=gv(i)}function mv(i){let e="larisel-sound",t=null,n=null,s=null,r=null,a=null,o=0,c=localStorage.getItem(e)!=="0"&&!Du,l=!1,h=()=>qn.querySelector("[data-sound]"),d=()=>{let p=h();p&&(p.setAttribute("aria-pressed",c),p.classList.toggle("is-on",c))};d();let u=()=>{if(a)return a;let p=window.AudioContext||window.webkitAudioContext;if(!p)return Promise.reject();t=new p,n=t.createGain(),n.gain.value=0;let f=t.createBiquadFilter();return f.type="lowpass",f.frequency.value=9e3,n.connect(f).connect(t.destination),a=fetch(`${i}assets/audio/ambient.mp3`).then(_=>_.arrayBuffer()).then(_=>t.decodeAudioData(_)).then(_=>{s=_,o=_.duration>nc+.02?Math.min(.06,(_.duration-nc)/2):0}),a};async function m(){try{await u()}catch{return}t.state==="suspended"&&await t.resume(),r||(r=t.createBufferSource(),r.buffer=s,r.loop=!0,r.loopStart=o,r.loopEnd=o+nc,r.connect(n),r.start(0,o));let p=n.gain;p.cancelScheduledValues(t.currentTime),p.setValueAtTime(p.value,t.currentTime),p.linearRampToValueAtTime(.34,t.currentTime+2.4),l=!0}function v(){if(!t||!n)return;let p=n.gain;p.cancelScheduledValues(t.currentTime),p.setValueAtTime(p.value,t.currentTime),p.linearRampToValueAtTime(0,t.currentTime+.7)}let S=()=>{c&&!l&&m()};return["pointerdown","keydown","touchstart"].forEach(p=>addEventListener(p,S,{passive:!0})),qn.addEventListener("click",p=>{p.target.closest("[data-sound]")&&(p.stopPropagation(),c=!c,localStorage.setItem(e,c?"1":"0"),d(),c?m():v())}),qn.addEventListener("visibilitychange",()=>{t&&(qn.hidden?t.suspend():c&&l&&t.resume())}),{ui:d}}function gv(i){let e=()=>qn.querySelector("[data-menu]"),t=qn.querySelector("[data-menu-panel]"),n=t&&t.querySelector("[data-relief]");if(!t)return{warm(){},set(){}};let s=null,r=!1,a=0,o=0,c=!1,l=()=>{if(!(s||r||!n)){if(s=Iu(n,i),!s){r=!0,t.classList.add("rm--flat");return}s.loaded.catch(()=>{r=!0,s=null,t.classList.add("rm--flat")})}},h=()=>{if(!s||t.hidden){c=!1;return}let u=t.querySelector(".rm__nav");u&&s.avoid([u.getBoundingClientRect()]),requestAnimationFrame(h)},d=u=>{let m=e();if(!m||m.getAttribute("aria-expanded")==="true"===u)return;m.setAttribute("aria-expanded",u),Lu.classList.toggle("menu-open",u);let v=m.querySelector("span");v&&(v.textContent=u?m.dataset.close:m.dataset.open),clearTimeout(a),clearTimeout(o),u?(t.classList.remove("is-leaving"),l(),t.hidden=!1,s&&s.size(),requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.add("is-open"))),xt.scroll&&xt.scroll.stop(),s&&(s.open(!0),c||(c=!0,s.loaded.then(()=>requestAnimationFrame(h)))),o=setTimeout(()=>{xt.covered=!0},1300)):(xt.covered=!1,t.classList.remove("is-open"),xt.scroll&&xt.scroll.start(),s&&s.open(!1),a=setTimeout(()=>{t.hidden=!0,t.classList.remove("is-leaving")},1e3)),dispatchEvent(new CustomEvent("larisel:menu",{detail:{open:u}}))};return qn.addEventListener("click",u=>{u.target.closest("[data-menu]")&&d(e().getAttribute("aria-expanded")!=="true")}),addEventListener("keydown",u=>{u.key==="Escape"&&d(!1)}),{set:d,dive(u,m){s&&s.dive(u,m)},warm(){let u=()=>l();"requestIdleCallback"in window?requestIdleCallback(u,{timeout:2500}):setTimeout(u,1200)}}}var gs=document,ic=gs.documentElement,sc=matchMedia("(prefers-reduced-motion: reduce)").matches,vv=matchMedia("(hover: hover) and (pointer: fine)").matches,Xn=(i,e=gs)=>e.querySelector(i),Pt=(i,e=gs)=>[...e.querySelectorAll(i)];function Uu(i){let e=(f,_,M,x={})=>f.addEventListener(_,M,{...x,signal:i}),t=[];i.addEventListener("abort",()=>t.forEach(f=>f.disconnect())),!Xn("[data-loader]")&&!Xn("[data-stage]")&&!Xn("[data-wall]")&&ic.classList.add("is-loaded"),Pt("[data-ink]").forEach(f=>{let _=M=>{[...M.childNodes].forEach(x=>{if(x.nodeType===3){let E=gs.createDocumentFragment();x.textContent.split(/([ \t\n\r]+)/).forEach(T=>{if(!T)return;if(/^[ \t\n\r]+$/.test(T)){E.append(T);return}let g=gs.createElement("span");g.className="w";let b=gs.createElement("span");b.textContent=T,g.append(b),E.append(g)}),x.replaceWith(E)}else x.nodeType===1&&_(x)})};_(f),Pt(".w > span",f).forEach((M,x)=>M.style.setProperty("--i",x))});let n=new IntersectionObserver(f=>f.forEach(_=>{_.isIntersecting&&(_.target.classList.add("is-in"),n.unobserve(_.target))}),{rootMargin:"0px 0px -12% 0px"});t.push(n);let s=()=>!i.aborted&&Pt("[data-ink],[data-reveal]").forEach(f=>n.observe(f));ic.classList.contains("is-loaded")?s():e(window,"larisel:ready",s,{once:!0});let r=new Set,a=new Set,o=0,c=scrollY,l=0,h=f=>{if(i.aborted)return;if(setTimeout(()=>requestAnimationFrame(h),90),Math.abs(scrollY-c)>6){c=scrollY,o=f+170;return}if(f<o||f<l||ic.classList.contains("menu-open"))return;c=scrollY;let _=Pt("video[data-lazy-video]").find(E=>!E.paused&&!a.has(E));if(_){_.pause();return}let M=[...a].find(E=>E.paused&&!sc&&!E.dataset.off)||null;if(M){!M.src&&M.dataset.src&&(M.src=M.dataset.src),M.play().catch(()=>{M.dataset.off=1}),l=f+260;return}let x=[...r].find(E=>!E.src&&E.dataset.src);x&&(x.preload="auto",x.src=x.dataset.src,x.load(),l=f+400)},d=new IntersectionObserver(f=>f.forEach(_=>{a[_.isIntersecting?"add":"delete"](_.target),delete _.target.dataset.off})),u=new IntersectionObserver(f=>f.forEach(_=>r[_.isIntersecting?"add":"delete"](_.target)),{rootMargin:"160% 0px"});t.push(d,u),Pt("video[data-lazy-video]").forEach(f=>{d.observe(f),u.observe(f)}),requestAnimationFrame(h),i.addEventListener("abort",()=>Pt("video").forEach(f=>{try{f.pause()}catch{}}));let m=Xn("[data-hd]"),v=Pt("[data-dark],[data-end],.is-dark-page main");if(m){let f=()=>{let _=!1;v.forEach(M=>{let x=M.getBoundingClientRect();x.top<=36&&x.bottom>36&&(_=!0)}),m.classList.toggle("on-dark",_)};e(window,"scroll",f,{passive:!0}),f()}Pt("[data-index]").forEach(f=>{let _=Pt("[data-idx]",f),M=Pt("[data-screen]",f),x=E=>{M.forEach((T,g)=>{T.classList.toggle("is-on",g===E);let b=Xn("video",T);b&&(g===E?(b.src||(b.src=b.dataset.src),b.play().catch(()=>{})):b.pause())}),_.forEach((T,g)=>T.classList.toggle("is-on",g===E))};if(_.forEach((E,T)=>{E.addEventListener("pointerenter",()=>x(T)),E.addEventListener("focus",()=>x(T))}),!vv){let E=new IntersectionObserver(T=>T.forEach(g=>{g.isIntersecting&&x(+g.target.dataset.idx)}),{rootMargin:"-45% 0px -45% 0px"});t.push(E),_.forEach(T=>E.observe(T))}_[0]&&_[0].classList.add("is-on")});let S=Xn("[data-worklist]");if(S){let f=0,_=Pt("[data-filter]"),M=C=>{_.forEach(D=>D.setAttribute("aria-pressed",D.dataset.filter===C)),Pt(".wl__item",S).forEach(D=>D.classList.toggle("is-out",C!=="all"&&D.dataset.cat!==C)),Pt(".wl__item:not(.is-out) .wl__name sup",S).forEach((D,B)=>{D.textContent=String(B+1).padStart(2,"0")})};_.forEach(C=>C.addEventListener("click",()=>{M(C.dataset.filter),history.replaceState(history.state,"",C.dataset.filter==="all"?location.pathname:"#"+C.dataset.filter)}));let x=location.hash.slice(1);x&&_.some(C=>C.dataset.filter===x)&&M(x);let E=Xn("[data-peek]"),T=E&&Xn("video",E),g=0;i.addEventListener("abort",()=>clearTimeout(g));let b=C=>{C&&(Pt(".wl__row",S).forEach(D=>D.classList.toggle("is-on",D===C)),T&&T.dataset.cur!==C.dataset.preview&&(E.classList.add("is-swap"),clearTimeout(g),g=setTimeout(()=>{E.style.setProperty("--z",C.style.getPropertyValue("--z")||"1.02"),E.style.setProperty("--o",C.style.getPropertyValue("--o")||"50% 0"),E.style.setProperty("--f",C.style.getPropertyValue("--f")||"none"),T.dataset.cur=C.dataset.preview,T.removeAttribute("src"),T.load(),T.poster=C.dataset.poster,E.classList.remove("is-swap"),g=setTimeout(()=>{T.src=C.dataset.preview,T.play().catch(()=>{})},420)},200)))},I=()=>b(Pt(".wl__item:not(.is-out) .wl__row",S)[0]);Pt(".wl__row",S).forEach(C=>{C.addEventListener("pointermove",()=>{f||(f=1,b(C))}),C.addEventListener("pointerenter",()=>{f&&b(C)}),C.addEventListener("focus",()=>b(C))}),_.forEach(C=>C.addEventListener("click",I));let P=scrollY;e(window,"scroll",()=>{if(Math.abs(scrollY-P)<3||innerWidth<=860)return;P=scrollY,f=0;let C=S.getBoundingClientRect(),D=innerHeight;if(C.bottom<0)return;let B=D*(.42+.2*Math.min(1,Math.max(0,-C.top/Math.max(1,C.height)))),R=null,U=1e9;Pt(".wl__item:not(.is-out) .wl__row",S).forEach(k=>{let O=k.getBoundingClientRect(),j=Math.abs(O.top+O.height/2-B);j<U&&(U=j,R=k)}),R&&!R.classList.contains("is-on")&&b(R)},{passive:!0}),E&&getComputedStyle(E).display!=="none"?I():Pt(".wl__row",S)[0]?.classList.add("is-on")}let p=Xn("[data-grow]");if(p&&!sc){let f=()=>{let _=p.getBoundingClientRect(),M=innerHeight,x=Math.min(Math.max((M-_.top)/(M*.9),0),1);p.style.setProperty("--g",x.toFixed(3))};e(window,"scroll",f,{passive:!0}),f()}Pt("[data-year]").forEach(f=>f.textContent=new Date().getFullYear()),Pt("[data-top]").forEach(f=>f.addEventListener("click",()=>window.__scroll?window.__scroll.scrollTo(0,{duration:2.2}):scrollTo({top:0,behavior:sc?"auto":"smooth"})))}var gn=document,vs=gn.documentElement,rc=matchMedia("(prefers-reduced-motion: reduce)").matches,hr=(i,e,t)=>{let n=Math.min(Math.max((t-i)/(e-i),0),1);return n*n*(3-2*n)};function Fu(i,{base:e,sc:t,signal:n,hold:s,arrived:r}){let a=null,o=new Promise(oe=>a=oe);gn.querySelectorAll('a[href^="#"]').forEach(oe=>oe.addEventListener("click",Me=>{let he=gn.querySelector(oe.getAttribute("href"));he&&t&&(Me.preventDefault(),t.scrollTo(he,{duration:2}))})),r&&gn.querySelector("[data-loader]")?.remove();let c=gn.querySelector("[data-loader]"),l=c&&c.querySelector("[data-count-n]"),h=0,d=0,u=!1,m=!1,v=()=>{if(!n.aborted){if(h+=(d-h)*.1+(d>h?.2:0),h>d&&(h=d),l&&(l.textContent=String(Math.round(h)).padStart(3,"0")),u&&h>=99.6){l&&(l.textContent="100"),S();return}requestAnimationFrame(v)}};function S(){m||(m=!0,vs.classList.add("is-loaded"),vs.classList.remove("is-loading"),dispatchEvent(new Event("larisel:ready")),t&&t.start(),setTimeout(()=>c&&c.remove(),1800),a())}vs.classList.add("is-loading"),requestAnimationFrame(v),t&&t.stop();let p=()=>{vs.classList.add("no-wall"),d=100,u=!0},f=po(i,e,{spin:.005,pan:Ot?.785:void 0,gate:!0,signal:n,hold:s,onProgress:oe=>{d=Math.max(d,oe*94)}});f?(n.addEventListener("abort",()=>f.destroy()),f.loaded.then(()=>{n.aborted||(d=100,u=!0,f.run(),r&&(h=100))}).catch(oe=>{n.aborted||(console.warn(oe),p())})):p();let _=setTimeout(()=>{d=100,u=!0},Ot?5e3:12e3);n.addEventListener("abort",()=>clearTimeout(_));let M=[...gn.querySelectorAll("[data-fly]")],x=gn.querySelector("[data-strip]"),E=x&&x.querySelector("[data-track]"),T=[...gn.querySelectorAll("[data-dim]")],g=gn.querySelector("[data-scroll-hint]"),b=gn.querySelector(".hero__text"),I=gn.querySelector(".say__p"),P=Ue.svh,C=1,D=()=>{P=Ue.svh,C=Math.max(1,vs.scrollHeight-P)};addEventListener("resize",D,{signal:n});let B=new ResizeObserver(D);B.observe(gn.body),n.addEventListener("abort",()=>B.disconnect()),D();let R=oe=>{let Me=oe.getBoundingClientRect();return Math.min(Math.max(-Me.top/Math.max(1,Me.height-P),0),1)};if(x&&E&&!rc){let oe=x.querySelector(".strip__pin"),Me=0,he=0,Ce=0,z=0,de=0,Ee=0,Re=!1,Le=0,We=()=>Math.max(1,x.offsetHeight-P)/Math.max(1,E.offsetWidth-Ue.w),ee=()=>t?t.scroll:scrollY,be=xe=>{xe=Math.max(0,Math.min(C,xe)),t?t.scrollTo(xe,{immediate:!0,force:!0}):scrollTo(0,xe)};oe.addEventListener("touchstart",xe=>{let Be=xe.touches[0];Me=Ce=Be.clientX,he=Be.clientY,z=performance.now(),de=0,Ee=0,Re=!1,cancelAnimationFrame(Le)},{passive:!0}),oe.addEventListener("touchmove",xe=>{let Be=xe.touches[0],ze=Be.clientX-Me,Ve=Be.clientY-he;if(!Ee&&Math.hypot(ze,Ve)>8&&(Ee=Math.abs(ze)>Math.abs(Ve)?1:2),Ee!==1)return;xe.preventDefault(),Re=!0;let it=performance.now(),je=Be.clientX-Ce;de=de*.6+je/Math.max(1,it-z)*.4,Ce=Be.clientX,z=it,be(ee()-je*We())},{passive:!1}),oe.addEventListener("touchend",()=>{if(Ee!==1)return;let xe=de,Be=performance.now(),ze=Ve=>{let it=Math.min(40,Ve-Be);Be=Ve,xe*=Math.pow(.94,it/16.7),!(Math.abs(xe)<.02)&&(be(ee()-xe*it*We()),Le=requestAnimationFrame(ze))};Le=requestAnimationFrame(ze)},{passive:!0}),E.addEventListener("click",xe=>{Re&&(xe.preventDefault(),Re=!1)},!0)}let U=new WeakMap,k=(oe,Me,he)=>{let Ce=U.get(oe);Ce||U.set(oe,Ce={}),Ce[Me]!==he&&(Ce[Me]=he,oe.style.setProperty(Me,he))},O=M.map(oe=>[oe.querySelector(".fly__card"),oe.querySelector(".fly__cap")]),j=co(f,n),G=M.map(()=>0),K=M.map(()=>0),W=performance.now(),ie=null,ye=0,q=!1;function ce(oe){if(n.aborted)return;let Me=Math.min((oe-W)/1e3,1/20);if(W=oe,s()){requestAnimationFrame(ce);return}let he=t?t.scroll:scrollY;if(f){f.scroll=he/C*Math.max(0,1-f.viewV),ie!==null&&!rc&&f.kick(Math.max(-60,Math.min(60,he-ie))*4e-5),ie=he;let Ee=1;for(let Re of T){let Le=Re.getBoundingClientRect();Le.top<P*.5&&Le.bottom>P*.5&&(Ee=+Re.dataset.dim)}f.dim=Ee}let Ce=[];if(he<P*.8&&b&&Ce.push(b.getBoundingClientRect()),M.forEach((Ee,Re)=>{Ee.classList.contains("is-here")&&Ce.push(...O[Re].map(Le=>Le.getBoundingClientRect()))}),I){let Ee=I.getBoundingClientRect();Ee.bottom>0&&Ee.top<P&&Ce.push(Ee)}j(Me)||f&&f.avoid(Ce.slice(0,4)),k(vs,"--hero-out",hr(.05,.6,he/P).toFixed(3)),g&&g.classList.toggle("is-gone",he>30);let z=1-Math.exp(-Me*(rc?60:7)),de=M.map(R);if(M.forEach((Ee,Re)=>{let Le=de[Re],We=hr(-.02,.22,Le),ee=hr(.8,1.02,Le);We<.07&&(We=0),ee>.9&&(ee=1),G[Re]+=(We-G[Re])*z,K[Re]+=(ee-K[Re])*z;let be=G[Re],xe=K[Re];k(Ee,"--e",be.toFixed(4)),k(Ee,"--x",xe.toFixed(4)),Ee.classList.toggle("is-here",be>.72&&xe<.1)}),f){let Ee=0,Re=0;M.forEach((Le,We)=>{let ee=M[We+1],be=ee?G[We+1]:1-hr(0,.7,x?x.getBoundingClientRect().top/P:0),xe=K[We]*(1-hr(0,.38,be))*(.62+.38*(We+1)/M.length);xe>Ee&&(Ee=xe,Re=We+1)}),f.shatter(Ee,Re%2?.66:.34,.54),Ee>.55&&ye<=.55&&f.thunder(Re%2?.8:.2,.9,.6+.25*Re/M.length),ye=Ee}if(x&&E){let Ee=R(x);k(E,"--p",Ee.toFixed(4));let Re=Ue.w/2,Le=Ee>0&&Ee<1||!q;q=!0,Le&&[...E.children].map(ee=>{let be=ee.getBoundingClientRect();return Math.max(-1,Math.min(1,(be.left+be.width/2-Re)/Re))}).forEach((ee,be)=>k(E.children[be],"--k",ee.toFixed(3))),x.classList.toggle("is-here",Ee>.02&&Ee<.98)}requestAnimationFrame(ce)}return requestAnimationFrame(ce),{ready:o}}var xv=matchMedia("(prefers-reduced-motion: reduce)").matches,BM=matchMedia("(pointer: coarse)").matches,gt=(i,e)=>i+Math.random()*(e-i),_v=`uniform vec2 uRes, uPos, uSize; uniform float uRot, uFlap;
  varying vec2 vUv; varying float vShade;
  void main(){
    vUv = uv;
    vec2 q = position.xy * uSize;
    q.x *= uFlap;
    // a wing folding up turns its face from the light
    vShade = .5 + .5 * uFlap;
    float c = cos(uRot), s = sin(uRot);
    q = vec2(c * q.x - s * q.y, s * q.x + c * q.y);
    gl_Position = vec4((uPos + q) / uRes * 2. - 1., 0., 1.);
  }`,yv=`uniform sampler2D uTex; uniform float uLight, uAlpha;
  varying vec2 vUv; varying float vShade;
  void main(){
    vec4 t = texture2D(uTex, vUv);
    // graded into the garden's own light: a little of the colour gives way to a warm grey
    vec3 c = mix(t.rgb, vec3(dot(t.rgb, vec3(.3, .59, .11))) * vec3(1.04, .98, .9), .24) * vShade * uLight;
    gl_FragColor = vec4(c, t.a * uAlpha);
  }`,Mv=`uniform vec2 uRes, uPos, uSize; uniform float uRot, uPhase, uSwim, uTurn, uFlat;
  varying vec2 vUv; varying vec2 vW;
  void main(){
    vUv = uv;
    vec2 q = position.xy;                         // y: tail -.5 .. head .5
    float tail = .5 - q.y;
    q.x += sin(q.y * 6.2 - uPhase) * tail * tail * .34 * uSwim + uTurn * tail * tail * .5;
    q *= uSize;
    float c = cos(uRot), s = sin(uRot);
    q = vec2(c * q.x - s * q.y, s * q.x + c * q.y);
    q.y *= uFlat;
    vec2 P = uPos + q;
    vW = P;
    gl_Position = vec4(P / uRes * 2. - 1., 0., 1.);
  }`,Sv=`uniform sampler2D uTex; uniform float uLight, uAlpha, uT, uSurf;
  varying vec2 vUv; varying vec2 vW;
  void main(){
    // seen through dark water: the image wavers, its colour cools and sinks
    vec2 uv = vUv + vec2(sin(vW.y * .09 + uT * 2.1), cos(vW.x * .07 + uT * 1.7)) * .006;
    vec4 t = texture2D(uTex, uv, 1.3);
    // under dark water the colours sink toward its own cold green-black
    vec3 c = mix(t.rgb, vec3(dot(t.rgb, vec3(.3, .59, .11))) * vec3(.5, .62, .6), .35) * vec3(.72, .84, .86) * uLight;
    // light falling through the ripples
    float caus = .82 + .3 * sin(vW.x * .05 + sin(vW.y * .08 + uT) * 2. + uT * 1.3) * sin(vW.y * .06 - uT * .9);
    c *= caus;
    // the nearer the surface line, the more the water's own sheen hides the fish
    float a = t.a * uAlpha * smoothstep(0., 26., uSurf - vW.y);
    gl_FragColor = vec4(c, a);
  }`,bv=`attribute float aSize; attribute float aGlow; uniform float uDpr; varying float vGlow;
  void main(){ vGlow = aGlow; gl_PointSize = aSize * uDpr; gl_Position = vec4(position.xy, 0., 1.); }`,wv=`varying float vGlow;
  void main(){
    vec2 d = gl_PointCoord - .5; float r = length(d) * 2.;
    float core = exp(-r * r * 22.), halo = exp(-r * r * 3.2) * .35;
    gl_FragColor = vec4(vec3(.86, .95, .55) * (core + halo) * vGlow, 1.);
  }`;function Ou(i,e,t){let{hz:n,onRing:s,res:r}=t,a=new Ai,o=W=>a.load(`${e}assets/img/fauna/${W}.webp`,ie=>{ie.colorSpace=Ct,ie.anisotropy=4}),c={bf1:o("bf1"),bf2:o("bf2"),moth:o("moth"),dfly:o("dfly"),koi:o("koi"),koi2:o("koi2")},l=()=>Ue.w,h=()=>Ue.lvh,d=Math.min(innerWidth,innerHeight)<700,u=d?.72:1,m=[],v=[{k:"bf1",n:d?1:2,size:64,flapHz:7.5,speed:90},{k:"bf2",n:1,size:60,flapHz:8.5,speed:100},{k:"moth",n:1,size:40,flapHz:13,speed:70,moth:!0},{k:"dfly",n:d?0:1,size:76,flapHz:38,speed:260,dfly:!0}];for(let W of v)for(let ie=0;ie<W.n;ie++){let ye={uRes:{value:r},uPos:{value:new _e},uSize:{value:new _e(W.size*u,W.size*u)},uRot:{value:0},uFlap:{value:1},uTex:{value:c[W.k]},uLight:{value:1},uAlpha:{value:0}},q=new yt(new kt(1,1),new mt({uniforms:ye,vertexShader:_v,fragmentShader:yv,transparent:!0,depthTest:!1,depthWrite:!1}));q.renderOrder=3,q.frustumCulled=!1,i.add(q),m.push({...W,U:ye,m:q,p:new _e(gt(.1,.9)*l(),gt(.5,.9)*h()),v:new _e,t:new _e,next:0,phase:gt(0,6),rest:0,rot:0,delay:gt(.6,3.5)})}let S=()=>({x0:l()*.06,x1:l()*.94,y0:h()*(n()+.04),y1:h()*.9}),p=W=>{let ie=S();W.t.set(gt(ie.x0,ie.x1),gt(ie.y0,ie.y1)),!W.dfly&&Math.random()<.45&&W.t.set(l()*gt(.32,.68),h()*gt(n()+.1,n()+.5)),W.dfly&&Math.abs(W.t.x/l()-.5)<.16&&(W.t.x=l()*(Math.random()<.5?gt(.12,.32):gt(.68,.88))),W.next=W.dfly?gt(.25,.9):gt(1.6,4.2),W.dfly&&(W.rest=gt(.6,2.2))},f=[],_=d?2:3;for(let W=0;W<_;W++){let ie=W===1?"koi2":"koi",ye={uRes:{value:r},uPos:{value:new _e},uSize:{value:new _e(1,1)},uRot:{value:0},uPhase:{value:0},uSwim:{value:0},uTurn:{value:0},uFlat:{value:.55},uTex:{value:c[ie]},uLight:{value:1},uAlpha:{value:0},uT:{value:0},uSurf:{value:0}},q=new yt(new kt(1,1,1,24),new mt({uniforms:ye,vertexShader:Mv,fragmentShader:Sv,transparent:!0,depthTest:!1,depthWrite:!1}));q.renderOrder=1,q.frustumCulled=!1,i.add(q);let ce=gt(0,6.28);f.push({U:ye,m:q,p:new _e(gt(.15,.85)*l(),gt(.15,.7)*h()*n()),head:ce,speed:30,want:ce,phase:0,len:gt(110,150)*u*(W===1?1.1:1),turn:0,ring:gt(4,9),fear:0,delay:gt(.5,2.5)})}let M=d?16:30,x=new Float32Array(M*3),E=new Float32Array(M),T=new Float32Array(M),g=[...Array(M)].map(()=>({x:gt(.05,.95),y:gt(0,1),ph:gt(0,6.28),sp:gt(.25,.7),a:gt(0,6.28),s:gt(5,12)})),b=new Yt;b.setAttribute("position",new Kt(x,3)),b.setAttribute("aSize",new Kt(E,1)),b.setAttribute("aGlow",new Kt(T,1));let I=new mt({uniforms:{uDpr:{value:Math.min(devicePixelRatio||1,1.5)}},vertexShader:bv,fragmentShader:wv,transparent:!0,blending:Xs,depthTest:!1,depthWrite:!1}),P=new Ns(b,I);P.renderOrder=4,P.frustumCulled=!1,i.add(P);let C=new _e(-1e4,-1e4),D=new _e,B=!1,R=0,U=0,k=0,O=null,j=(W,ie)=>{let ye=performance.now(),q=h()-ie,ce=Math.max(1,ye-k)/1e3;B&&D.set((W-R)/ce,(q-U)/ce),B=!0,C.set(W,q),R=W,U=q,k=ye};addEventListener("pointermove",W=>j(W.clientX,W.clientY),{passive:!0,signal:t.signal}),addEventListener("pointerdown",W=>{j(W.clientX,W.clientY),O=new _e(W.clientX,h()-W.clientY)},{passive:!0,signal:t.signal});let G=(W,ie,ye)=>ye*Math.exp(-((W-C.x)**2+(ie-C.y)**2)/(300*150)),K=0;return function(ie,ye,q,ce){if(xv){m.forEach(z=>z.m.visible=!1),f.forEach(z=>z.m.visible=!1),P.visible=!1;return}K+=((ce?1:0)-K)*Math.min(1,ie*1.2),D.multiplyScalar(Math.exp(-ie*6));let oe=D.length(),Me=l(),he=h(),Ce=he*n();for(let z of m){if(z.delay-=ie,z.delay>0){z.U.uAlpha.value=0;continue}z.next-=ie,z.next<=0&&p(z);let de=z.t.clone().sub(z.p),Ee=z.p.distanceTo(C);z.moth&&q>.2&&Ee<420&&de.copy(C).add(new _e(Math.sin(ye*2.3)*40,Math.cos(ye*1.7)*30)).sub(z.p);let Re=de.multiplyScalar(z.dfly?6:1.1);!z.moth&&oe>900&&Ee<260&&Re.add(z.p.clone().sub(C).setLength(2600)),O&&z.p.distanceTo(O)<300&&(z.v.add(z.p.clone().sub(O).setLength(z.dfly?600:380)),z.next=0),z.dfly||Re.add(new _e(Math.sin(ye*1.3+z.phase)*120,Math.sin(ye*z.flapHz*.5+z.phase)*260)),z.dfly&&z.rest>0&&z.p.distanceTo(z.t)<30&&(z.rest-=ie,Re.set(Math.sin(ye*9)*60,Math.cos(ye*7)*60),z.v.multiplyScalar(Math.exp(-ie*8))),z.v.add(Re.multiplyScalar(ie));let Le=z.speed*(oe>900&&Ee<260?2.4:1)*(z.dfly?1.8:1);z.v.length()>Le&&z.v.setLength(Le),z.v.multiplyScalar(Math.exp(-ie*(z.dfly?2.6:.7))),z.p.addScaledVector(z.v,ie);let We=Math.atan2(z.v.y,z.v.x)-Math.PI/2,be=(z.dfly?We:Math.max(-.6,Math.min(.6,Math.atan2(-z.v.x,220))))-z.rot;be=Math.atan2(Math.sin(be),Math.cos(be)),z.rot+=be*Math.min(1,ie*(z.dfly?10:3)),z.phase+=ie*z.flapHz*Math.PI*2*(z.moth&&Ee<200?1.3:1);let xe=Math.abs(Math.cos(z.phase*.5));z.U.uFlap.value=z.dfly?.9+.1*xe:.12+.88*xe,z.U.uPos.value.copy(z.p),z.U.uRot.value=z.rot,z.U.uLight.value=.42+1.5*G(z.p.x,z.p.y,q),z.U.uAlpha.value=K*Math.min(1,-z.delay+1)*(1-Math.max(0,(z.p.y/he-.82)/.12))}for(let z of f){z.delay-=ie;let de={x0:Me*.04,x1:Me*.96,y0:14,y1:Math.max(20,Ce-22)},Ee=C.y<Ce&&C.y>0,Re=z.want,Le=34*u;Math.random()<ie*.25&&(z.want=z.head+gt(-1.2,1.2)),Ee&&z.p.distanceTo(C)<420&&z.fear<=0&&(Re=Math.atan2(C.y-z.p.y,C.x-z.p.x),Le=z.p.distanceTo(C)<70?12:48*u),O&&z.p.distanceTo(O)<260&&O.y<Ce&&(z.fear=2.2,z.want=Math.atan2(z.p.y-O.y,z.p.x-O.x)),z.fear>0&&(z.fear-=ie,Re=z.want,Le=190*u);let We=Math.cos(Re),ee=Math.sin(Re);z.p.x<de.x0+70?We=Math.abs(We)+.4:z.p.x>de.x1-70&&(We=-Math.abs(We)-.4),z.p.y<de.y0+24?ee=Math.abs(ee)+.2:z.p.y>de.y1-18&&(ee=-Math.abs(ee)-.2),Re=Math.atan2(ee,We);let be=Re-z.head;be=Math.atan2(Math.sin(be),Math.cos(be));let xe=z.fear>0?4:1.1,Be=Math.max(-xe,Math.min(xe,be*2))*ie;z.head+=Be,z.turn+=(-(Be/ie)*.5-z.turn)*Math.min(1,ie*4),z.speed+=(Le-z.speed)*Math.min(1,ie*(z.fear>0?5:1)),z.p.x+=Math.cos(z.head)*z.speed*ie,z.p.y+=Math.sin(z.head)*z.speed*ie*.55,z.p.x=Math.max(de.x0,Math.min(de.x1,z.p.x)),z.p.y=Math.max(de.y0,Math.min(de.y1,z.p.y)),z.phase+=ie*(2.2+z.speed*.05);let ze=1-z.p.y/Math.max(1,Ce),Ve=z.len*(.6+.55*ze);z.U.uSize.value.set(Ve,Ve),z.U.uPos.value.copy(z.p),z.U.uRot.value=z.head-Math.PI/2,z.U.uPhase.value=z.phase,z.U.uSwim.value=.5+Math.min(1,z.speed/120)*.5,z.U.uTurn.value=Math.max(-.6,Math.min(.6,z.turn)),z.U.uFlat.value=.5+.2*ze,z.U.uT.value=ye,z.U.uSurf.value=Ce,z.U.uLight.value=(.26+.22*ze)*(1+1.6*G(z.p.x,z.p.y,q)),z.U.uAlpha.value=K*Math.max(0,Math.min(1,-z.delay))*(.38+.3*ze),z.ring-=ie,z.ring<=0&&(z.ring=gt(5,11),s&&s(z.p.x+Math.cos(z.head)*Ve*.4,he-(z.p.y+Math.sin(z.head)*Ve*.2),.9))}for(let z=0;z<M;z++){let de=g[z];de.a+=Math.sin(ye*.3+de.ph)*.8*ie,de.x+=Math.cos(de.a)*de.sp*.012*ie,de.y+=Math.sin(de.a)*de.sp*.01*ie+Math.sin(ye*.7+de.ph)*.002*ie,(de.x<.02||de.x>.98)&&(de.a=Math.PI-de.a),(de.y<0||de.y>1)&&(de.a=-de.a),de.x=Math.max(.02,Math.min(.98,de.x)),de.y=Math.max(0,Math.min(1,de.y));let Ee=n()+.02+de.y*(.6-n()*.3);x[z*3]=de.x*2-1,x[z*3+1]=Ee*2-1,E[z]=de.s*2.6*u;let Re=Math.pow(.5+.5*Math.sin(ye*(1.1+de.sp)+de.ph*3),3);T[z]=K*(.15+.85*Re)*(1+1.2*G(de.x*Me,Ee*he,q))*.9}b.attributes.position.needsUpdate=b.attributes.aSize.needsUpdate=b.attributes.aGlow.needsUpdate=!0,O=null}}var Nt=document,vo=Nt.documentElement,go=matchMedia("(prefers-reduced-motion: reduce)").matches,Ui=matchMedia("(pointer: coarse)").matches,Ev=(i,e,t)=>{let n=Math.min(Math.max((t-i)/(e-i),0),1);return n*n*(3-2*n)};function zu(i,e){let t=i.dataset.mode||"wall";return t==="wall"?Tv(i,e):Dv(i,e,t)}function Tv(i,{base:e,sc:t,signal:n,hold:s}){vo.classList.add("is-loaded"),dispatchEvent(new Event("larisel:ready"));let r=po(i,e,{dim:.36,spin:.0035,scroll:.1,gate:!!Nt.querySelector("[data-gate]"),signal:n,hold:s}),a=[...Nt.querySelectorAll(".page-h, .wl__stage, .case__head, .case__screen, .case__big, .built")],o=co(r,n),c=null,l=performance.now(),h=u=>{if(n.aborted)return;let m=Math.min(.05,Math.max(0,(u-l)/1e3));if(l=u,r&&!s()){let v=t?t.scroll:scrollY,S=Math.max(1,vo.scrollHeight-Ue.svh);r.scroll=.06+v/S*Math.max(0,.9-r.viewV),c!==null&&!go&&r.kick(Math.max(-60,Math.min(60,v-c))*3e-5),c=v,o(m)||r.avoid(a.map(p=>p.getBoundingClientRect()).filter(p=>p.bottom>0&&p.top<Ue.lvh).slice(0,4))}requestAnimationFrame(h)};return requestAnimationFrame(h),r?(n.addEventListener("abort",()=>r.destroy()),{ready:r.loaded.then(()=>{n.aborted||(r.run(),i.classList.add("is-on"))}).catch(()=>{})}):{ready:Promise.resolve()}}var Av=()=>Nt.querySelector(".hd__logo .mark path").getAttribute("d");function Bu(i,e,t,n,s,r){let a=.158*t,o=.1*t,c=.036*t,l=.07*t,h=.05*t,d=n;for(let u of e)if(u==="I"){if(!r){let m=d+o,v=m+a,S=d,p=v+o,f=s,_=s+t;i.beginPath(),i.moveTo(S,f),i.lineTo(p,f),i.lineTo(p,f+c),i.quadraticCurveTo(v,f+c,v,f+c+l),i.lineTo(v,_-c-l),i.quadraticCurveTo(v,_-c,p,_-c),i.lineTo(p,_),i.lineTo(S,_),i.lineTo(S,_-c),i.quadraticCurveTo(m,_-c,m,_-c-l),i.lineTo(m,f+c+l),i.quadraticCurveTo(m,f+c,S,f+c),i.closePath(),i.fill()}d+=a+2*o+h}else if(u==="V"){let m=.8*t,v=.16*t,S=.055*t,p=s,f=s+t;if(!r){let _=d+o,M=d+o+m,x=d+o+m*.52;i.beginPath(),i.moveTo(_,p),i.lineTo(_+v,p),i.lineTo(x+.012*t,f-.2*t),i.lineTo(M-S,p),i.lineTo(M,p),i.lineTo(x+.03*t,f),i.lineTo(x-.03*t,f),i.closePath(),i.fill();let E=(T,g)=>{i.beginPath(),i.moveTo(T-g/2-o*.9,p),i.lineTo(T+g/2+o*.9,p),i.lineTo(T+g/2+o*.9,p+c),i.quadraticCurveTo(T+g/2,p+c,T+g/2,p+c+l),i.lineTo(T-g/2,p+c+l),i.quadraticCurveTo(T-g/2,p+c,T-g/2-o*.9,p+c),i.closePath(),i.fill()};E(_+v/2,v),E(M-S/2,S)}d+=m+2*o+h}return d-n-h}function Rv(i){let n,s=Nt.createElement("canvas"),r=s.getContext("2d");if(i==="mark"){n=640*1890/1760,s.width=Math.round(n+2*.55*640),s.height=Math.round(640*(1+2*.55)),r.fillStyle="#fff";let o=640/1760;r.setTransform(o,0,0,-o,.55*640+40*o,.55*640+1650*o),r.fill(new Path2D(Av()))}else n=Bu(null,i,640,0,0,!0),s.width=Math.round(n+2*.55*640),s.height=Math.round(640*(1+2*.55)),r.fillStyle="#fff",Bu(r,i,640,.55*640,.55*640,!1);let a=new Fs(s);return a.colorSpace=Ct,a.minFilter=Ht,a.generateMipmaps=!0,a.anisotropy=4,a.userData={aspect:n/640,pad:.55},a}var Cv="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",Pv=`uniform sampler2D tF0, tF1, tG0, tG1, tB0, tB1, tW;
  uniform vec2 uPush; uniform float uLamp;
  uniform vec2 uWt; uniform float uRk;
  uniform vec2 uRes, uM;
  uniform float uT, uMix, uHz, uGH, uFH, uCX, uFA, uGA0, uGA1, uPad, uOn, uWave, uGS0, uGS1, uGW0, uGW1;
  varying vec2 vUv;
  float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }
  // one garden: its flowers and its mark of light, at a point of the screen (y up, 0 at the bottom)
  const vec3 white0 = vec3(1., .992, .975);
  vec3 garden(sampler2D tF, sampler2D tG, sampler2D tB, float ga, float gk, float gw, float gv, vec2 p, float asp, out float glow){
    float cx = uCX + (uM.x - .5) * .012;
    // the hand is a lamp held in the garden, and a breath of air that pushes the stems aside
    vec2 hd = (p - uM) * vec2(asp, 1.);
    float hr = dot(hd, hd);
    float lamp = exp(-hr / .018) * uLamp, lampW = exp(-hr / .07) * uLamp;
    float push = exp(-hr / .045);
    // the night wind: the tops of the plants sway, the roots hold still
    float hgt = clamp((p.y - uHz) / uFH, 0., 1.);
    float sway = sin(uT * .55 + p.x * 2.3) * .55 + sin(uT * .93 + p.x * 5.7 + 1.7) * .3 + sin(uT * 1.7 + p.y * 9.) * .15;
    vec2 pf = p - vec2(sway * .0042 * hgt * hgt, 0.) - uPush * push * (.25 + .75 * hgt);
    // the flowers rise from just under the water line, centred on the mark
    vec2 fu = vec2((pf.x - cx) * asp / (uFH * uFA) + .5, (pf.y - uHz + .04) / uFH);
    float fe = smoothstep(0., .14, fu.x) * smoothstep(1., .86, fu.x) * smoothstep(1., .8, fu.y) * step(0., fu.y);
    vec3 f = texture2D(tF, vec2(fu.x, fu.y)).rgb * fe;
    // a second garden further back, wider and out of focus: the frame never ends in black at its sides
    float cb = uCX - (uM.x - .5) * .02;
    vec2 pb = p - vec2(sway * .0025 * hgt, 0.) - uPush * push * .35;
    vec2 bu = vec2((pb.x - cb) * asp / (uFH * 1.55 * uFA) + .5, (pb.y - uHz + .03) / (uFH * 1.22));
    float be = smoothstep(0., .1, bu.x) * smoothstep(1., .9, bu.x) * smoothstep(1., .72, bu.y) * step(0., bu.y);
    vec3 bk = texture2D(tB, vec2(1. - bu.x, bu.y), 2.2).rgb * be;
    float fm = smoothstep(.08, .24, max(f.r, max(f.g, f.b)));
    // the mark stands on the water
    float gh = min(uGH * gk, .8 * asp / max(ga, .05));
    vec2 gs = vec2(gh * ga, gh) * (1. + 2. * uPad);
    vec2 gu = vec2((p.x - cx) * asp, p.y - uHz - gh * .5) / gs + .5;
    float inb = step(0., gu.x) * step(gu.x, 1.) * step(0., gu.y) * step(gu.y, 1.);
    float g = texture2D(tG, gu).r * inb * gv;
    // a clearing in the flowers around the mark, so it always stands free of them
    vec2 cq = (gu - vec2(.5, .44)) / vec2(.3, .36);
    float clear = 1. - smoothstep(.55, 1.15, length(cq));
    f *= 1. - .82 * clear; fm *= 1. - clear;
    // the halo: the mark's own blurred light, faded out before the edge of its canvas
    float win = smoothstep(0., .3, gu.x) * smoothstep(1., .7, gu.x) * smoothstep(0., .3, gu.y) * smoothstep(1., .7, gu.y);
    float halo = (texture2D(tG, gu, 3.).r * .35 + texture2D(tG, gu, 4.5).r * .55 + texture2D(tG, gu, 6.).r * .7) * inb * win * gv;
    glow = halo;
    // the flowers are lit by the mark; where they cross it they stand dark against the light
    // the flowers keep to the dark: a little of their colour, most of it where the mark lights them
    // they are photographed backlit, so the photograph already carries their light: keep its colour and
    // its own rims, and let the mark only lift what stands near it
    f = mix(vec3(dot(f, vec3(.3, .59, .11))), f, .94);
    float rim = fm * (1. - smoothstep(.0, .5, fm - .5)) * smoothstep(.0, .25, halo);
    float near = smoothstep(.0, .5, halo);
    vec3 col = f * (.5 + .9 * near) * (.85 + .15 * smoothstep(1., .3, abs(fu.x - .5) * 2.)) + white0 * rim * .08;
    // the far garden stays in the dark behind the near one, lifted only where the light reaches it
    col += bk * (1. - fm) * (.2 + .45 * near + .9 * lampW) * (1. - .7 * clear);
    // the lamp: petals near the hand glow warm through, their edges catch a bright rim
    float fl = max(f.r, max(f.g, f.b));
    col += f * lamp * 2.1 + vec3(1., .9, .74) * lamp * smoothstep(.12, .5, fl) * .22;
    col += vec3(1., .93, .8) * lampW * .028;
    // the top of the screen is where words are set: the garden steps back under them
    col *= .3 + .7 * smoothstep(.97, .64, p.y);
    vec3 white = vec3(1., .992, .975);
    // a petal in front of the light lets it through: it glows in its own colour instead of going black
    // our letter burns white; a chapter's numeral is quieter, the warm white of old bone, so the flowers lead
    vec3 bone = mix(vec3(1., .955, .89), white, step(.99, gw));
    vec3 lit = bone * (1. - fm * .8) + f * fm * 1.5;
    col = mix(col, lit, g);
    col += white * halo * .16 * (1. - g);
    return col;
  }
  // a change of chapter: the next garden comes up through the last one (a long dissolve, never a dip into black)
  float ss1(float m){ return smoothstep(.12, .78, m); } float ss2(float m){ return smoothstep(.22, .88, m); }
  vec3 scene(vec2 p, float asp, out float glow){
    float gA, gB;
    float a = 1. - ss1(uMix), b = ss2(uMix);
    // the two marks never stand together: the old one withdraws early, the new one rises once it has gone
    float va = clamp((1. - smoothstep(.06, .34, uMix)) / max(a, .001), 0., 1.), vb = clamp(smoothstep(.48, .84, uMix) / max(b, .001), 0., 1.);
    vec3 c = vec3(0.);
    glow = 0.;
    // the garden that leaves drifts gently toward you, the one that comes settles back from a little closer:
    // the change reads as a slow breath of the camera, not a cut
    vec2 o = vec2(uCX, uHz);
    vec2 pa = o + (p - o) / (1. + .045 * smoothstep(0., 1., uMix));
    vec2 pb = o + (p - o) / (1.035 - .035 * smoothstep(0., 1., uMix));
    if (a > .001) { c += garden(tF0, tG0, tB0, uGA0, uGS0, uGW0, va, pa, asp, gA) * a; glow += gA * a; }
    if (b > .001) { c += garden(tF1, tG1, tB1, uGA1, uGS1, uGW1, vb, pb, asp, gB) * b; glow += gB * b; }
    return c;
  }
  void main(){}`,Iv=`void main(){
    float asp = uRes.x / uRes.y;
    vec2 p = vUv;
    vec3 col = vec3(.016, .016, .019);
    float glow;
    // the water's edge is not ruled: it rises and falls a little along its length and breathes slowly
    float hz = uHz + (n2(vec2(p.x * 34., 2.7)) - .5) * .0042 + (n2(vec2(p.x * 7., uT * .15)) - .5) * .003;
    if (p.y >= hz) {
      col += scene(p, asp, glow);
    } else {
      // the water: the garden upside down, broken into slow ripples, darker the nearer it comes
      float dz = hz - p.y;
      float k = 1. + dz * 4.;
      // two swells of different length that drift against each other, so no two strokes ripple alike;
      // the line where the mark touches the water stays still
      float rip = sin(dz * 520. / k - uT * 1.6 + sin(p.x * 31. + uT * .4) * 1.4 + n2(vec2(p.x * 26., dz * 40.)) * 3.) * .5
                + sin(dz * 230. / (1. + dz * 2.) - uT * 1.1 + p.x * 13. + n2(vec2(p.x * 19., uT * .1)) * 4.) * .5;
      rip *= smoothstep(.0, .018, dz);
      rip += uWave * sin(dz * 80. - uT * 5.) * exp(-dz * 3.);
      // the rings a hand leaves on the water (a damped wave field, as in the Gypsy Girl contact pool)
      vec2 wv = vec2(p.x, dz / uHz);
      // read the slope two cells wide: the field's cell-to-cell flicker cancels out, the rings stay
      vec2 g = vec2(texture2D(tW, wv + vec2(uWt.x * 2., 0.)).r - texture2D(tW, wv - vec2(uWt.x * 2., 0.)).r,
                    texture2D(tW, wv + vec2(0., uWt.y * 2.)).r - texture2D(tW, wv - vec2(0., uWt.y * 2.)).r) * .55 * uRk;
      vec2 q = vec2(p.x + rip * .0022 * k + g.x * .07, hz + dz * 1.05 + rip * .0016 * k + g.y * .05);
      vec3 r = scene(q, asp, glow);
      // the surface breaks the picture into thin horizontal slivers
      float streak = .45 + .55 * smoothstep(.15, .85, n2(vec2(p.x * 4.5 + sin(dz * 30.) * .6, dz * 95. * (1. + .4 * n2(vec2(p.x * 2., 3.))) - uT * .45)));
      // sharp where the mark meets the water, softer and darker as it comes toward you
      col += r * .5 * streak * exp(-dz * 4.5);
      // a thin cold sheen where the water meets the light
      col += vec3(.8, .85, .95) * glow * .05 * exp(-dz * 40.);
      // the rings catch a cold sheen of the light above
      // the rings catch the light: brightest where the mark's light lies on the water, a faint cold edge elsewhere
      float crest = max(0., g.y) * 1.6 + abs(g.x) * .6;
      col += vec3(.78, .84, .95) * crest * (.12 + 1.6 * glow + 2.2 * dot(r, vec3(.33))) * exp(-dz * 1.2);
    }
    col *= uOn;
    col *= 1. - smoothstep(.45, 1.1, length((vUv - vec2(.5, .45)) * vec2(asp * .55, 1.))) * .6;
    col += (h1(vUv * uRes + fract(uT) * 91.) - .5) * .012;
    gl_FragColor = vec4(col, 1.);
  }`;function Lv(i,e){let t=[...Nt.querySelectorAll("[data-ch]")],n=[...Nt.querySelectorAll("[data-pin]")];if(!t.length)return;let s=o=>t[o].offsetTop-(o?Ue.svh*.5:0),r=()=>{let o=0;return t.forEach((c,l)=>{scrollY>=s(l)-2&&(o=l)}),o},a=()=>{let o=r();n.forEach((c,l)=>c.classList.toggle("is-here",l===o)),Nt.querySelector(".gnav__b[data-ch-go]")?.classList.toggle("is-off",o<1),Nt.querySelector(".gnav__n[data-ch-go]")?.classList.toggle("is-off",o>=t.length-1)};Nt.querySelectorAll("[data-ch-go]").forEach(o=>o.addEventListener("click",()=>{let c=Math.max(0,s(Math.max(0,Math.min(t.length-1,r()+ +o.dataset.chGo)))+4);i?i.scrollTo(c,{duration:1.6}):scrollTo(0,c)})),addEventListener("scroll",a,{passive:!0,signal:e}),a()}function Dv(i,{base:e,sc:t,signal:n,hold:s},r){let a;try{a=new hi({canvas:i,antialias:!1,powerPreference:"high-performance"})}catch{return i.classList.add("stage--off"),vo.classList.add("is-loaded"),dispatchEvent(new Event("larisel:ready")),Lv(t,n),{ready:Promise.resolve()}}let o=!1;i.addEventListener("webglcontextlost",()=>{o||i.classList.add("is-lost")},{signal:n}),i.addEventListener("webglcontextrestored",()=>i.classList.remove("is-lost"),{signal:n}),n.addEventListener("abort",()=>{o=!0,a.dispose(),a.forceContextLoss()}),a.setPixelRatio(Math.min(devicePixelRatio||1,1.5));let c=new en,l=new pn(-1,1,1,-1,0,1),h=new kn(new Uint8Array(4),1,1);h.needsUpdate=!0;let d={tW:{value:h},uWt:{value:new _e(.005,.01)},uRk:{value:Ui?1.9:1},tF0:{value:h},tF1:{value:h},tG0:{value:h},tG1:{value:h},tB0:{value:h},tB1:{value:h},uPush:{value:new _e},uLamp:{value:0},uRes:{value:new _e(1,1)},uM:{value:new _e(.5,.5)},uT:{value:0},uMix:{value:0},uHz:{value:.3},uGH:{value:.42},uFH:{value:.8},uCX:{value:.5},uFA:{value:4/3},uGA0:{value:1},uGA1:{value:1},uPad:{value:.55},uOn:{value:0},uWave:{value:0},uGS0:{value:1},uGS1:{value:1},uGW0:{value:1},uGW1:{value:1}},u=new mt({uniforms:d,vertexShader:Cv,fragmentShader:Pv.replace("void main(){}",Iv)});c.add(new yt(new kt(2,2),u));let m=r==="contact"?[{g:"mark",f:"irismix",b:"laurelmix"}]:[{g:"mark",f:"laurelmix",b:"irismix",k:.7},{g:"I",f:"peony",b:"laurel",k:.86},{g:"II",f:"olive",b:"asphodel",k:.86},{g:"III",f:"pomegranate",b:"peony",k:.82},{g:"IV",f:"asphodel",b:"olive",k:.84},{g:"V",f:"iris2",b:"irismix",k:.86}],v={},S={},p=new Ai,f=V=>S[V]||(S[V]=new Promise(Z=>p.load(`${e}assets/img/flora/${V}.webp`,A=>{A.colorSpace=Ct,A.minFilter=Ht,A.anisotropy=4,Z(A)},void 0,()=>Z(h)))),_=V=>v[V]||(v[V]=Rv(V)),M=[...Nt.querySelectorAll("[data-pin]")],x=null,E=()=>{let V=Ue.w,Z=Ue.lvh,A=V/Z,y=A<.9;a.setSize(V,Z,!1),d.uRes.value.set(V,Z);let H=r==="contact",ue=Z<500&&A>1.2;if(d.uHz.value=H?y?.5:.36:y?.4:.27,d.uGH.value=H?y?.16:.29:y?.24:.4,d.uFH.value=H?y?.38:.62:y?.5:.78,d.uCX.value=.5,x=null,ue)d.uCX.value=.74,d.uHz.value=.3,d.uGH.value=.4,d.uFH.value=.72;else if(y){let se=Ue.svh,fe=H?84:118,pe=18,te=(re,le)=>{let L=Math.min(re-pe,Z*.62);return{hz:1-L/Z,gh:Math.min(le,Math.max(60,L-fe)/Z)}};if(H){let re=Nt.querySelector(".cx__in"),le=te(se-parseFloat(getComputedStyle(re).bottom)-re.offsetHeight,.2);d.uHz.value=le.hz,d.uGH.value=le.gh}else{let re=me=>se-parseFloat(getComputedStyle(me).paddingBottom),le=M.map(me=>me.querySelector(".ab__txt")),L=Math.min(...M.slice(1).map((me,Se)=>re(me)-le[Se+1].offsetHeight)),ae=parseFloat(getComputedStyle(M[0]).paddingTop)+le[0].offsetHeight+pe,ne=Math.min(.24*Z,Math.max(70,(se-130-ae)/.7));x=[{hz:1-Math.max(.6*Z,ae+ne*.7)/Z,gh:ne/Z},te(L,.24)],d.uHz.value=x[0].hz,d.uGH.value=x[0].gh}d.uFH.value=Math.min(H?.42:.5,(1-d.uHz.value)*.84)}},T=0,g=0,b,I,P,C=null,D=0,B=()=>{let V=Ue.w,Z=Ue.lvh*d.uHz.value;T=Math.round(Math.min(220,Math.max(56,V/7))),g=Math.max(24,Math.min(180,Math.round(T*Z/V))),b=new Float32Array(T*g),I=new Float32Array(T*g),P=new Uint8Array(T*g).fill(128),C&&C.dispose(),C=new kn(P,T,g,Zs,jt),C.minFilter=C.magFilter=ft,C.needsUpdate=!0,d.tW.value=C,d.uWt.value.set(1/T,1/g)},R=(V,Z,A)=>{let y=Ue.lvh*(1-d.uHz.value);if(go||Z<y||!T)return;let H=Math.round(V/Ue.w*(T-1)),ue=Math.round((Z-y)/(Ue.lvh-y)*(g-1));for(let se=-3;se<=3;se++)for(let fe=-3;fe<=3;fe++){let pe=H+fe,te=ue+se;pe<1||te<1||pe>=T-1||te>=g-1||(b[te*T+pe]+=A*Math.exp(-(fe*fe+se*se)/3))}D=0},U=()=>{if(D>240)return;for(let A=1;A<g-1;A++)for(let y=1;y<T-1;y++){let H=A*T+y;I[H]=((b[H-1]+b[H+1]+b[H-T]+b[H+T])*.5-I[H])*.982}let V=b;b=I,I=V;let Z=0;for(let A=0;A<b.length;A++){let y=b[A];Z+=y<0?-y:y,P[A]=Math.max(0,Math.min(255,128+y*90))}D=Z<.5?D+1:0,C.needsUpdate=!0},k=0,O=0,j=()=>{Ue.w===k&&Ue.lvh===O||(k=Ue.w,O=Ue.lvh,E(),B())};j(),addEventListener("resize",j,{signal:n}),Nt.fonts&&Nt.fonts.ready.then(()=>{n.aborted||E()});let G=-1,K=-1,W=(V,Z)=>{if(G>=0){let A=Math.min(1,Math.hypot(V-G,Z-K)/24);A>.05&&R(V,Z,(Ui?3.2:1.6)*A)}G=V,K=Z};addEventListener("pointermove",V=>W(V.clientX,V.clientY),{passive:!0,signal:n}),addEventListener("pointerdown",V=>{R(V.clientX,V.clientY,Ui?4.2:3.2),G=V.clientX,K=V.clientY},{passive:!0,signal:n}),addEventListener("touchmove",V=>{let Z=V.touches[0];Z&&W(Z.clientX,Z.clientY)},{passive:!0,signal:n}),addEventListener("touchend",()=>{G=K=-1},{passive:!0,signal:n});let ie=-1,ye=0,q=0,ce=1,oe=0,Me=0,he=performance.now(),Ce=0,z=0,de=new _e(.5,.5),Ee=new _e(.5,.5),Re=new _e(.5,.5),Le=0,We=0,ee=0,be=new _e,xe=new _e;addEventListener("pointermove",V=>{Ee.set(V.clientX/Ue.w,1-V.clientY/Ue.lvh),Le=1,ee=0},{passive:!0,signal:n}),addEventListener("pointerdown",V=>{Ee.set(V.clientX/Ue.w,1-V.clientY/Ue.lvh),Ui&&de.copy(Ee),Le=1,ee=0},{passive:!0,signal:n}),Nt.documentElement.addEventListener("pointerleave",()=>{Le=0},{signal:n}),addEventListener("touchend",()=>{Le=0},{passive:!0,signal:n}),addEventListener("blur",()=>{Le=0},{signal:n});let Be=Ou(c,e,{hz:()=>d.uHz.value,res:d.uRes.value,onRing:(V,Z,A)=>R(V,Z,A),signal:n}),ze=[],Ve=V=>Promise.all([f(m[V].f),f(m[V].b)]).then(([Z,A])=>{ze[V]={g:_(m[V].g),f:Z,bk:A}}),it=(V,Z)=>{let A=m[Z],y=ze[Z];return y?(d["tG"+V].value=y.g,d["uGA"+V].value=y.g.userData.aspect,d["tF"+V].value=y.f,d["tB"+V].value=y.bk,d["uGS"+V].value=A.k||1,d["uGW"+V].value=A.g==="mark"?1:.9,y.f.image&&(d.uFA.value=y.f.image.width/y.f.image.height),!0):!1},je=(V,Z)=>Ve(Z).then(()=>it(V,Z)),N=[...Nt.querySelectorAll("[data-ch]")],Tt=Nt.querySelector(".gnav__b[data-ch-go]"),lt=Nt.querySelector(".gnav__n[data-ch-go]"),ut=V=>{let Z=t?t.scroll:scrollY,A=Ue.svh,y=Math.max(0,Math.min(N.length-1,Math.round(N.findIndex(ue=>ue.offsetTop+ue.offsetHeight*.3>Z+1))+V)),H=N[y].offsetTop+N[y].offsetHeight*.25-A*.5+1;t?t.scrollTo(Math.max(0,H),{duration:2.4}):scrollTo({top:Math.max(0,H),behavior:go?"auto":"smooth"})};Nt.querySelectorAll("[data-ch-go]").forEach(V=>V.addEventListener("click",()=>ut(+V.dataset.chGo)));let Y=Promise.all([je(0,0),je(1,Math.min(1,m.length-1))]).then(()=>{n.aborted||(a.compile(c,l),vo.classList.add("is-loaded"),dispatchEvent(new Event("larisel:ready")),ie=0,m.forEach((V,Z)=>Ve(Z)))});function ge(V){if(n.aborted)return;if(s()){he=V,requestAnimationFrame(ge);return}let Z=Math.min((V-he)/1e3,1/20);he=V,Me+=Z,de.lerp(Ee,Math.min(1,Z*(Ui?8:5)));let A=de.clone().sub(Re).divideScalar(Math.max(Z,.001));if(Re.copy(de),A.clampLength(0,2.5),xe.addScaledVector(A,Z*1.6).addScaledVector(be,-Z*38).multiplyScalar(Math.exp(-Z*4.5)),be.addScaledVector(xe,Z),ee+=Z,We+=((ee>6&&!Ui?.55:Le)-We)*Math.min(1,Z*(Le>We?3:1.4)),ie>=0&&(Ce=Math.min(1,Ce+Z*.5)),N.length&&ie>=0){let y=t?t.scroll:scrollY,H=Ue.svh,ue=0;N.forEach((le,L)=>{let ae=le.offsetTop;y+H*.5>=ae&&(ue=L+Math.min(1,Math.max(0,(y+H*.5-ae-le.offsetHeight*.62)/(le.offsetHeight*.38))))}),ue=Math.min(ue,m.length-1);let se=oe+(ue-oe)*(1-Math.exp(-Z*3.2));Math.abs(ue-se)<5e-4&&(se=ue);let fe=Math.floor(se),pe=Math.min(fe+1,m.length-1);fe!==q&&!ze[fe]||pe!==ce&&!ze[pe]?se=Math.min(Math.max(se,q),q+.999):(fe!==q&&it(0,fe)&&(q=fe),pe!==ce&&it(1,pe)&&(ce=pe)),oe=se;let te=oe-q;if(x){let le=Ev(.1,.9,oe);d.uHz.value=x[0].hz+(x[1].hz-x[0].hz)*le,d.uGH.value=x[0].gh+(x[1].gh-x[0].gh)*le}ye=te,z=Math.max(z*Math.exp(-Z*1.2),Math.sin(Math.PI*Math.min(1,te)));let re=le=>le===q&&te<.4||le===q+1&&te>.6;N.forEach((le,L)=>le.classList.toggle("is-here",re(L))),M.forEach((le,L)=>{let ae=re(L);le.classList.contains("is-here")&&!ae&&(le.classList.add("was-here"),clearTimeout(le._t),le._t=setTimeout(()=>le.classList.remove("was-here"),1500)),ae&&(clearTimeout(le._t),le.classList.remove("was-here")),le.classList.toggle("is-here",ae)}),Tt&&Tt.classList.toggle("is-off",ue<.5),lt&&lt.classList.toggle("is-off",ue>m.length-1.5)}U(),Be(Z,Me,We,ie>=0),d.uPush.value.copy(be),d.uLamp.value=go?0:We,d.uMix.value=ye,d.uT.value=Me,d.uM.value.copy(de),d.uOn.value=Ce*Ce*(3-2*Ce),d.uWave.value=z,a.render(c,l),requestAnimationFrame(ge)}return requestAnimationFrame(ge),{ready:Y}}var ot=document,hn=ot.documentElement,Mo=matchMedia("(prefers-reduced-motion: reduce)").matches,oc=ot.body.dataset.base||"/",ku=i=>i.matches("[data-hd], [data-menu-panel], [data-sound], [data-veil], [data-keep], script"),yo=i=>new Promise(e=>setTimeout(e,i));Nu(oc);history.scrollRestoration="manual";var xs=ot.createElement("div");xs.className="veil";xs.setAttribute("data-veil","");xs.setAttribute("aria-hidden","true");ot.body.append(xs);var Nv=Mo?0:480,ac=null;function Gu(i){let e=new AbortController,t=e.signal,n={base:oc,sc:xt.scroll,signal:t,hold:()=>xt.covered,arrived:i};xt.scroll&&xt.scroll.feel(...ot.querySelector("[data-wall]")?[.95,.8]:ot.querySelector("[data-worklist]")?[.6,.5]:ot.querySelector("[data-grow]")?[.8,.65]:[.85,.6]),Uu(t);let s=ot.querySelector("[data-wall]"),r=ot.querySelector("[data-stage]"),a=null;try{a=s?Fu(s,n):r?zu(r,n):null}catch(c){console.warn(c)}let o=Promise.all([a&&a.ready,Promise.race([yc(t),yo(1800)])]).catch(()=>{});return ac={ctl:e,ready:o},o.then(()=>{hn.classList.add("is-booted"),xt.menu.warm()}),o}Gu(!1);var xo=new Map,Vu=i=>(xo.has(i)||xo.set(i,fetch(i,{credentials:"same-origin"}).then(e=>{if(!e.ok||!(e.headers.get("content-type")||"").includes("html"))throw new Error(e.status);return e.text()}).catch(e=>{throw xo.delete(i),e})),xo.get(i)),Wu=i=>{if(!i||!i.href||i.target&&i.target!=="_self"||i.hasAttribute("download")||i.dataset.reload!==void 0)return null;let e=new URL(i.href,location.href);return e.origin!==location.origin||!e.pathname.startsWith(oc)||/\.[a-z0-9]{2,5}$/i.test(e.pathname)&&!e.pathname.endsWith(".html")?null:e},_o=!1;async function qu(i,{push:e=!0,y:t=0,flight:n=null}={}){if(_o){n&&n.abort();return}_o=!0,hn.classList.toggle("is-flight",!!n);let s=hn.classList.contains("menu-open"),r;try{let c=s?yo(Mo?0:480):Hu(!0);[r]=await Promise.all([Vu(i.href),c])}catch{n&&n.abort(),location.href=i.href;return}let a=new DOMParser().parseFromString(r,"text/html");if(!a.body||!a.querySelector("main")){location.href=i.href;return}e&&(history.replaceState({...history.state||{},y:xt.scroll?xt.scroll.scroll:scrollY},""),history.pushState({y:0},"",i.href)),Fv(a),s||hn.classList.add("is-arriving"),xt.scroll?(xt.scroll.resize(),xt.scroll.scrollTo(t,{immediate:!0,force:!0})):scrollTo(0,t);let o=Gu(!0);if(i.hash&&i.hash.length>1){let c=ot.getElementById(decodeURIComponent(i.hash.slice(1)));c&&c.scrollIntoView()}n&&n.land(ot.querySelector(".case__title")),await Promise.race([o,yo(1800)]),s?xt.menu.set(!1):(hn.offsetWidth,requestAnimationFrame(()=>{hn.classList.remove("is-arriving"),Hu(!1)})),_o=!1,n&&setTimeout(()=>hn.classList.remove("is-flight"),1600)}function Uv(i){let e=i.getBoundingClientRect(),t=getComputedStyle(i),n=parseFloat(t.fontSize),s=parseFloat(t.lineHeight)||n,r=[...i.childNodes].filter(h=>h.nodeType===3).map(h=>h.textContent).join("").trim(),a=e.top+(s-n)/2,o=ot.createElement("div");o.className="flight",o.setAttribute("data-keep",""),o.setAttribute("aria-hidden","true"),o.textContent=r,Object.assign(o.style,{left:e.left+"px",top:a+"px",fontSize:n+"px",fontWeight:t.fontWeight,letterSpacing:t.letterSpacing}),ot.body.append(o),i.style.visibility="hidden";let c=!1,l=()=>{c||(c=!0,o.remove(),i.style.visibility="")};return{abort:l,land(h){if(!h||Mo){l();return}h.style.transition="none",h.classList.add("is-in","is-landing"),h.offsetWidth,h.style.transition="",requestAnimationFrame(()=>{let d=h.getBoundingClientRect(),u=getComputedStyle(h),m=parseFloat(u.fontSize),v=parseFloat(u.lineHeight)||m,S=m/n,p=d.left-e.left,f=d.top+(v-m)/2-a;o.style.letterSpacing=u.letterSpacing,o.animate([{transform:"none"},{transform:`translate(${p}px, ${f}px) scale(${S})`}],{duration:1150,easing:"cubic-bezier(.65, 0, .25, 1)",fill:"forwards"}).finished.then(()=>{h.classList.remove("is-landing"),o.animate([{opacity:1},{opacity:0}],{duration:380,easing:"ease-out",fill:"forwards"}).finished.then(()=>{c=!0,o.remove()})}).catch(l)})}}}function Hu(i){return hn.classList.toggle("is-leaving",i),xs.classList.toggle("is-on",i),yo(i?Nv:0)}function Fv(i){ac&&ac.ctl.abort(),ot.title=i.title,hn.lang=i.documentElement.lang||hn.lang,["meta[name=description]","link[rel=canonical]","meta[property='og:title']","meta[property='og:description']","meta[property='og:url']","meta[property='og:locale']"].forEach(h=>{let d=ot.head.querySelector(h),u=i.head.querySelector(h);d&&u&&d.replaceWith(u.cloneNode(!0))}),ot.head.querySelectorAll("link[rel=alternate]").forEach(h=>h.remove()),i.head.querySelectorAll("link[rel=alternate]").forEach(h=>ot.head.append(h.cloneNode(!0))),hn.classList.remove("is-loaded","is-loading","no-wall","is-leaving","is-arriving"),["--hero-out","--press"].forEach(h=>hn.style.removeProperty(h)),ot.body.className=i.body.className,ot.body.dataset.lang=i.body.dataset.lang||"";let e=ot.querySelector("[data-hd]"),t=i.querySelector("[data-hd]");if(e&&t){let h=e.querySelector("[data-menu]")?.getAttribute("aria-expanded")==="true";e.innerHTML=t.innerHTML;let d=e.querySelector("[data-menu]");d&&h&&(d.setAttribute("aria-expanded","true"),d.querySelector("span").textContent=d.dataset.close),e.classList.remove("is-hidden")}let n=ot.querySelector("[data-menu-panel]"),s=i.querySelector("[data-menu-panel]");n&&s&&([...n.children].forEach(h=>{h.matches("[data-relief]")||h.remove()}),[...s.children].forEach(h=>{h.matches("[data-relief]")||n.append(ot.importNode(h,!0))}));let r=ot.querySelector("[data-sound]"),a=i.querySelector("[data-sound]");r&&a&&r.setAttribute("aria-label",a.getAttribute("aria-label")),[...ot.body.children].forEach(h=>{ku(h)||h.remove()});let o=ot.querySelector("[data-hd]"),c=ot.querySelector("[data-sound]"),l=!0;[...i.body.children].forEach(h=>{if(h.matches("[data-hd]")){l=!1;return}if(ku(h)||h.matches("[data-loader]"))return;let d=ot.importNode(h,!0);l&&o?ot.body.insertBefore(d,o):ot.body.insertBefore(d,c||xs)}),xt.sound.ui()}ot.addEventListener("click",i=>{if(i.defaultPrevented||i.button!==0||i.metaKey||i.ctrlKey||i.shiftKey||i.altKey)return;let e=i.target.closest("a"),t=Wu(e);if(!t)return;if(t.pathname===location.pathname&&t.search===location.search){if(t.hash)return;i.preventDefault(),hn.classList.contains("menu-open")?xt.menu.set(!1):xt.scroll?xt.scroll.scrollTo(0,{duration:2}):scrollTo(0,0);return}if(i.preventDefault(),e.closest(".rm__nav")){e.classList.add("is-going"),e.parentElement.classList.add("is-going"),e.closest(".rm").classList.add("is-leaving");let s=e.getBoundingClientRect();xt.menu.dive(s.left+s.width/2,s.top+s.height/2)}let n=e.matches(".wl__row")&&!_o&&e.querySelector(".wl__name");qu(t,{flight:n&&!Mo?Uv(n):null})});var Xu=i=>{let e=Wu(i.target.closest&&i.target.closest("a"));e&&e.pathname!==location.pathname&&Vu(e.href).catch(()=>{})};ot.addEventListener("pointerover",Xu,{passive:!0});ot.addEventListener("touchstart",Xu,{passive:!0});addEventListener("popstate",i=>qu(new URL(location.href),{push:!1,y:i.state&&i.state.y||0}));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
