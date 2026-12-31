var mi=document,ju=["[data-ink]","[data-reveal]",".fly__card",".fly__cap",".strip__card",".say__p",".case__screen",".case__big",".case__phone",".case__quote",".case__built",".case__task",".case__cta",".proof__plate",".wl__stage",".wl__item",".sv__list",".gate__in"],ed=i=>new Promise(e=>{let t=()=>i-- >0?requestAnimationFrame(t):e();t()}),vc=new Set;async function xc(i){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=ju.filter(l=>!vc.has(l)&&mi.querySelector(l));if(!e.length)return;let t=mi.createElement("div");t.className="warm",t.setAttribute("aria-hidden","true"),t.setAttribute("data-keep",""),t.inert=!0;let n=[],s=[],r=new Set;for(let l of e){if(vc.add(l),l[0]==="."){s.push(mi.querySelector(l));continue}for(let u of mi.querySelectorAll(l)){let d=getComputedStyle(u),h=l+d.fontFamily.slice(0,12)+d.fontStyle+Math.round(parseFloat(d.fontSize));!r.has(h)&&r.size<16&&(r.add(h),s.push(u))}}for(let l of s){let u=l.cloneNode(!0),d=mi.createElement("div");[u,...u.querySelectorAll("*")].forEach(h=>{h.removeAttribute("id"),h.tagName==="VIDEO"&&(h.removeAttribute("src"),delete h.dataset.src),h.tagName==="A"&&h.removeAttribute("href")}),u.style.setProperty("--g",".5"),u.style.setProperty("--k",".4"),n.push(u),d.append(u),t.append(d)}mi.body.append(t);try{await Promise.race([mi.fonts.ready,new Promise(l=>setTimeout(l,1200))])}catch{}let a=[.1,.5,1,1,1],o=[0,0,0,.3,.7],c=0;for(let l of[8,6,4.5,3.2,2.2,1.5,1,.6,.3,.1,0]){if(i.aborted)break;t.style.setProperty("--b",l+"px"),t.style.setProperty("--t",l*2+"px"),t.style.setProperty("--a",1-l/12),t.classList.toggle("is-still",!l);let u=c++%5;for(let d of n)d.style.setProperty("--e",a[u]),d.style.setProperty("--x",o[u]);await ed(3)}t.remove()}var _c=document,yc=i=>{let e=_c.createElement("div");return e.setAttribute("data-keep",""),e.setAttribute("aria-hidden","true"),e.style.cssText=`position:fixed;top:0;left:0;width:0;height:100vh;height:${i};visibility:hidden;pointer-events:none`,_c.body.append(e),e},td=yc("100lvh"),nd=yc("100svh"),Ue={w:innerWidth,lvh:innerHeight,svh:innerHeight},Mc=()=>{Ue.w=innerWidth,Ue.lvh=td.offsetHeight||innerHeight,Ue.svh=nd.offsetHeight||innerHeight};Mc();addEventListener("resize",Mc);var Ut=matchMedia("(pointer: coarse)").matches||Math.min(screen.width,screen.height)<=600;var gi=document,pr=gi.documentElement,Sc=5.4;function bc(){let i=matchMedia("(pointer: fine)").matches&&matchMedia("(hover: hover)").matches,e=.9,t=.8,n=0,s=null,r=0,a=Sc,o=0,c=0,l=0,u=0,d=0,h=scrollY,m=h,v=0,M=h,p=0,f=!1,x=0,b=null,y=C=>Math.min(p,Math.max(0,C)),E=()=>{p=Math.max(0,pr.scrollHeight-innerHeight),m=y(m)};function T(C){if(!f)return;let L=Math.min(.05,Math.max(0,(C-x)/1e3));if(x=C,b){let B=Math.min(1,(C-b.t0)/b.ms),ee=B<.5?8*B**4:1-(-2*B+2)**4/2;h=m=b.from+(y(b.to)-b.from)*ee,v=0,B===1&&(b=null,f=!1)}else{let B=h-m,ee=Math.exp(-a*L),O=v+a*B;h=m+(B+O*L)*ee,v=(v-a*O*L)*ee,Math.abs(m-h)<.3&&Math.abs(v)<5&&(h=m,v=0,f=!1)}scrollTo(0,h),M=scrollY,f&&requestAnimationFrame(T)}let g=()=>{f||(f=!0,x=performance.now(),requestAnimationFrame(T))},S=C=>{b=null,a=Sc,f||(h=m=scrollY);let L=t*innerHeight;m=y(Math.min(h+L,Math.max(h-L,m+C))),g()},F=(C,L)=>C.reduce((B,ee,O)=>Math.abs(ee-L)<Math.abs(C[B]-L)?O:B,0),P=C=>{let L=s(),B=F(L,f&&!b?m:scrollY)+C;return B<0||B>=L.length?!1:(E(),b=null,f||(h=scrollY,v=0),r=B,m=y(L[B]),a=3.1,g(),!0)},U=C=>{let L=performance.now(),B=Math.abs(C),ee=L-o>170,O=B>=50&&Math.abs(B-c)<1,X=B>l*1.9+6;l=ee?B:l*.75+B*.25,o=L,c=B,(ee||u*C<0)&&(u=0),u+=C,!(Math.abs(u)<24||(f?Math.abs(m-h)/innerHeight:0)>(ee||X?.34:O?.07:0))&&(!f&&!ee&&!X&&!O||(u=0,P(Math.sign(C))))},N=()=>{clearTimeout(d),s&&i&&(d=setTimeout(()=>{if(s&&!f&&!n){let C=s();Math.abs(C[F(C,scrollY)]-scrollY)>2?P(0):r=F(C,scrollY)}},320))},z=(C,L)=>{for(;C&&C.nodeType===1&&C!==gi.body&&C!==pr;C=C.parentElement){let B=getComputedStyle(C).overflowY;if((B==="auto"||B==="scroll")&&C.scrollHeight>C.clientHeight+1&&(L<0?C.scrollTop>0:C.scrollTop+C.clientHeight<C.scrollHeight-1))return!0}return!1};if(i){addEventListener("wheel",L=>{if(L.ctrlKey||L.defaultPrevented)return;if(n){L.preventDefault();return}if(Math.abs(L.deltaX)>Math.abs(L.deltaY)||z(L.target,L.deltaY))return;L.preventDefault();let B=L.deltaY*(L.deltaMode===1?16:L.deltaMode===2?innerHeight:1);if(s){U(B);return}S(B*e)},{passive:!1});let C={PageDown:()=>.8*innerHeight,PageUp:()=>-.8*innerHeight,ArrowDown:()=>110,ArrowUp:()=>-110," ":L=>innerHeight*(L.shiftKey?-.8:.8)};addEventListener("keydown",L=>{let B=L.target;if(L.defaultPrevented||L.ctrlKey||L.metaKey||L.altKey||n||B.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(B.tagName))return;if(L.key==="Home"||L.key==="End"){L.preventDefault(),A.scrollTo(L.key==="Home"?0:1e9,{duration:2.2});return}if(!C[L.key]||L.key===" "&&B.closest("button, a, [role=button]"))return;L.preventDefault();let ee=C[L.key](L);s?L.repeat||P(Math.sign(ee)):S(ee)})}addEventListener("scroll",()=>{Math.abs(scrollY-M)>2&&(h=m=M=scrollY,v=0,b=null,f=!1,N())},{passive:!0}),addEventListener("touchstart",()=>{b&&(b=null,f=!1)},{passive:!0}),addEventListener("resize",()=>{E(),s&&i&&A.scrollTo(s()[r]||0,{immediate:!0})}),new ResizeObserver(E).observe(gi.body),E();let A={get scroll(){return f?h:scrollY},stop(){n=1,b=null,f=!1,m=h=scrollY,v=0},start(){n=0},resize:E,steps(C){s=C,r=0,C?N():clearTimeout(d)},step(C){return!!(s&&i)&&(P(C),!0)},feel(C,L){e=C,t=L},scrollTo(C,{immediate:L=!1,duration:B=1.8}={}){E();let ee=y(typeof C=="number"?C:C.getBoundingClientRect().top+scrollY);if(L){b=null,f=!1,v=0,h=m=ee,scrollTo(0,ee),M=scrollY,N();return}h=scrollY,b={from:h,to:ee,t0:performance.now(),ms:B*1e3},g()}};return i&&id(A),A}function id(i){let e=gi.createElement("div"),t=gi.createElement("i"),n=10;e.className="sb",e.setAttribute("aria-hidden","true"),e.setAttribute("data-keep",""),e.append(t),gi.body.append(e),pr.classList.add("has-sb");let s=0,r=1,a=0,o=n,c=null,l=0,u=!1,d=()=>{u=!1,c||(o=n+(a?scrollY/a:0)*r),t.style.transform=`translate3d(0, ${o.toFixed(1)}px, 0)`},h=()=>{let M=innerHeight,p=pr.scrollHeight,f=M-2*n;a=Math.max(0,p-M),s=Math.max(48,f*M/Math.max(1,p)),r=Math.max(1,f-s),t.style.height=s+"px",e.hidden=a<2,d()},m=()=>{e.classList.add("is-awake"),clearTimeout(l),l=setTimeout(()=>c||e.classList.remove("is-awake"),1200)};t.addEventListener("pointerdown",M=>{M.button||(M.preventDefault(),M.stopPropagation(),h(),c={d:M.clientY-o},t.setPointerCapture(M.pointerId),m())}),t.addEventListener("pointermove",M=>{c&&(o=Math.min(n+r,Math.max(n,M.clientY-c.d)),d(),i.scrollTo((o-n)/r*a,{immediate:!0}))});let v=()=>{c&&(c=null,m())};for(let M of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(M,v);e.addEventListener("pointerdown",M=>{M.button||M.target===t||(M.preventDefault(),i.scrollTo(Math.min(1,Math.max(0,(M.clientY-n-s/2)/r))*a,{duration:1.6}),m())}),e.addEventListener("pointerenter",m),addEventListener("scroll",()=>{u||(u=!0,requestAnimationFrame(d)),m()},{passive:!0}),addEventListener("resize",h),new ResizeObserver(h).observe(gi.body),h()}var Kc=0,jo=1,Qc=2;var Xs=1,jc=2,as=3,oi=0,Qt=1,mn=2,Ai=0,os=1,Ys=2,el=3,tl=4,eh=5;var Ri=100,th=101,nh=102,ih=103,sh=104,rh=200,ah=201,oh=202,lh=203,nl=204,il=205,ch=206,hh=207,uh=208,dh=209,fh=210,ph=211,mh=212,gh=213,vh=214,Gr=0,Vr=1,Wr=2,$i=3,qr=4,Xr=5,Yr=6,Zr=7,sl=0,xh=1,_h=2,Rn=0,rl=1,al=2,ol=3,ll=4,cl=5,hl=6,ul=7;var dl=300,Ci=301,ls=302,xa=303,_a=304,Bn=1e3,dn=1001,ei=1002,Ot=1003,yh=1004;var Zs=1005;var dt=1006,ya=1007;var zt=1008;var jt=1009,fl=1010,pl=1011,cs=1012,Ma=1013,Sn=1014,bn=1015,tn=1016,Sa=1017,ba=1018,Pi=1020,ml=35902,gl=35899,vl=1021,xl=1022,wn=1023,zn=1026,Gn=1027,$s=1028,wa=1029,li=1030,Ea=1031;var Ta=1033,Js=33776,Ks=33777,Qs=33778,js=33779,Aa=35840,Ra=35841,Ca=35842,Pa=35843,Ia=36196,La=37492,Da=37496,Na=37488,Ua=37489,er=37490,Fa=37491,Oa=37808,Ba=37809,za=37810,ka=37811,Ha=37812,Ga=37813,Va=37814,Wa=37815,qa=37816,Xa=37817,Ya=37818,Za=37819,$a=37820,Ja=37821,Ka=36492,Qa=36494,ja=36495,eo=36283,to=36284,tr=36285,no=36286;var As=2300,$r=2301,zr=2302,Vo=2303,Wo=2400,qo=2401,Xo=2402;var Mh=3200;var _l=0,Sh=1,Rt="",rn="srgb",Si="srgb-linear",Rs="linear",ct="srgb";var kr=7680;var bh=519,wh=512,Eh=513,Th=514,yl=515,Ah=516,Rh=517,Ml=518,Sl=519,Ch=35044;var bl="300 es",fn=2e3,Cs=2001;function sd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function rd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ji(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ph(){let i=Ji("canvas");return i.style.display="block",i}var wc={},Ki=null;function wl(...i){let e="THREE."+i.shift();Ki?Ki("log",e,...i):console.log(e,...i)}function Ih(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=Ih(i);let e="THREE."+i.shift();if(Ki)Ki("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function qe(...i){i=Ih(i);let e="THREE."+i.shift();if(Ki)Ki("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ts(...i){let e=i.join(" ");e in wc||(wc[e]=!0,We(...i))}function Lh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Dh={[Gr]:Gr,[Wr]:Yr,[qr]:qr,[$i]:Xr,[Vr]:Vr,[Yr]:Wr,[Zr]:Zr,[Xr]:$i},Tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var So=Math.PI/180,Jr=180/Math.PI;function nr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function ad(i,e){return(i%e+e)%e}function bo(i,e,t){return(1-t)*i+t*e}function Nh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function El(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function od(i,e){if(e.constructor===Float32Array)return i;let t=El(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ld(i,e){if(e.constructor===Float32Array)return i;let t=El(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pl=class Pl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pl.prototype.isVector2=!0;var Te=Pl,An=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],m=r[a+1],v=r[a+2],M=r[a+3];if(d!==M||c!==h||l!==m||u!==v){let p=c*h+l*m+u*v+d*M;p<0&&(h=-h,m=-m,v=-v,M=-M,p=-p);let f=1-o;if(p<.9995){let x=Math.acos(p),b=Math.sin(x);f=Math.sin(f*x)/b,o=Math.sin(o*x)/b,c=c*f+h*o,l=l*f+m*o,u=u*f+v*o,d=d*f+M*o}else{c=c*f+h*o,l=l*f+m*o,u=u*f+v*o,d=d*f+M*o;let x=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=x,l*=x,u*=x,d*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],h=r[a+1],m=r[a+2],v=r[a+3];return e[t]=o*v+u*d+c*m-l*h,e[t+1]=c*v+u*h+l*d-o*m,e[t+2]=l*v+u*m+o*h-c*d,e[t+3]=u*v-o*d-c*h-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),h=c(n/2),m=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*m*v,this._y=l*m*d-h*u*v,this._z=l*u*v+h*m*d,this._w=l*u*d-h*m*v;break;case"YXZ":this._x=h*u*d+l*m*v,this._y=l*m*d-h*u*v,this._z=l*u*v-h*m*d,this._w=l*u*d+h*m*v;break;case"ZXY":this._x=h*u*d-l*m*v,this._y=l*m*d+h*u*v,this._z=l*u*v+h*m*d,this._w=l*u*d-h*m*v;break;case"ZYX":this._x=h*u*d-l*m*v,this._y=l*m*d+h*u*v,this._z=l*u*v-h*m*d,this._w=l*u*d+h*m*v;break;case"YZX":this._x=h*u*d+l*m*v,this._y=l*m*d+h*u*v,this._z=l*u*v-h*m*d,this._w=l*u*d-h*m*v;break;case"XZY":this._x=h*u*d-l*m*v,this._y=l*m*d-h*u*v,this._z=l*u*v+h*m*d,this._w=l*u*d+h*m*v;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Il=class Il{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ec.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ec.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wo.copy(this).projectOnVector(e),this.sub(wo)}reflect(e){return this.sub(wo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Il.prototype.isVector3=!0;var ie=Il,wo=new ie,Ec=new An,Ll=class Ll{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],m=n[5],v=n[8],M=s[0],p=s[3],f=s[6],x=s[1],b=s[4],y=s[7],E=s[2],T=s[5],g=s[8];return r[0]=a*M+o*x+c*E,r[3]=a*p+o*b+c*T,r[6]=a*f+o*y+c*g,r[1]=l*M+u*x+d*E,r[4]=l*p+u*b+d*T,r[7]=l*f+u*y+d*g,r[2]=h*M+m*x+v*E,r[5]=h*p+m*b+v*T,r[8]=h*f+m*y+v*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*r,m=l*r-a*c,v=t*d+n*h+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/v;return e[0]=d*M,e[1]=(s*l-u*n)*M,e[2]=(o*n-s*a)*M,e[3]=h*M,e[4]=(u*t-s*c)*M,e[5]=(s*r-o*t)*M,e[6]=m*M,e[7]=(n*c-l*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eo.makeScale(e,t)),this}rotate(e){return Ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eo.makeRotation(-e)),this}translate(e,t){return Ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ll.prototype.isMatrix3=!0;var Xe=Ll,Eo=new Xe,Tc=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ac=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cd(){let i={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ct&&(s.r=On(s.r),s.g=On(s.g),s.b=On(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rt?Rs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Si]:{primaries:e,whitePoint:n,transfer:Rs,toXYZ:Tc,fromXYZ:Ac,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Tc,fromXYZ:Ac,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var tt=cd();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ni,Kr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ni===void 0&&(Ni=Ji("canvas")),Ni.width=e.width,Ni.height=e.height;let s=Ni.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ni}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ji("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=On(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(On(t[n]/255)*255):t[n]=On(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hd=0,Qi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(To(s[a].image)):r.push(To(s[a]))}else r=To(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function To(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var ud=0,Ao=new ie,wt=class i extends Tn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=dn,s=dn,r=dt,a=zt,o=wn,c=jt,l=i.DEFAULT_ANISOTROPY,u=Rt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=nr(),this.name="",this.source=new Qi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ao).x}get height(){return this.source.getSize(Ao).y}get depth(){return this.source.getSize(Ao).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bn:e.x=e.x-Math.floor(e.x);break;case dn:e.x=e.x<0?0:1;break;case ei:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bn:e.y=e.y-Math.floor(e.y);break;case dn:e.y=e.y<0?0:1;break;case ei:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wt.DEFAULT_IMAGE=null;wt.DEFAULT_MAPPING=dl;wt.DEFAULT_ANISOTROPY=1;var Dl=class Dl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],m=c[5],v=c[9],M=c[2],p=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-M)<.01&&Math.abs(v-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+M)<.1&&Math.abs(v+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(m+1)/2,E=(f+1)/2,T=(u+h)/4,g=(d+M)/4,S=(v+p)/4;return b>y&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=g/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=S/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-v)*(p-v)+(d-M)*(d-M)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(p-v)/x,this.y=(d-M)/x,this.z=(h-u)/x,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dl.prototype.isVector4=!0;var it=Dl,Qr=class extends Tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qi(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yt=class extends Qr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ps=class extends wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jr=class extends wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var va=class va{constructor(e,t,n,s,r,a,o,c,l,u,d,h,m,v,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,d,h,m,v,M,p)}set(e,t,n,s,r,a,o,c,l,u,d,h,m,v,M,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=h,f[3]=m,f[7]=v,f[11]=M,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new va().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ui.setFromMatrixColumn(e,0).length(),r=1/Ui.setFromMatrixColumn(e,1).length(),a=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,m=a*d,v=o*u,M=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=m+v*l,t[5]=h-M*l,t[9]=-o*c,t[2]=M-h*l,t[6]=v+m*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,m=c*d,v=l*u,M=l*d;t[0]=h+M*o,t[4]=v*o-m,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=m*o-v,t[6]=M+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,m=c*d,v=l*u,M=l*d;t[0]=h-M*o,t[4]=-a*d,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*u,t[9]=M-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,m=a*d,v=o*u,M=o*d;t[0]=c*u,t[4]=v*l-m,t[8]=h*l+M,t[1]=c*d,t[5]=M*l+h,t[9]=m*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,m=a*l,v=o*c,M=o*l;t[0]=c*u,t[4]=M-h*d,t[8]=v*d+m,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=m*d+v,t[10]=h-M*d}else if(e.order==="XZY"){let h=a*c,m=a*l,v=o*c,M=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+M,t[5]=a*u,t[9]=m*d-v,t[2]=v*d-m,t[6]=o*u,t[10]=M*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dd,e,fd)}lookAt(e,t,n){let s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),Zn.crossVectors(n,nn),Zn.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),Zn.crossVectors(n,nn)),Zn.normalize(),mr.crossVectors(nn,Zn),s[0]=Zn.x,s[4]=mr.x,s[8]=nn.x,s[1]=Zn.y,s[5]=mr.y,s[9]=nn.y,s[2]=Zn.z,s[6]=mr.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],m=n[13],v=n[2],M=n[6],p=n[10],f=n[14],x=n[3],b=n[7],y=n[11],E=n[15],T=s[0],g=s[4],S=s[8],F=s[12],P=s[1],U=s[5],N=s[9],z=s[13],A=s[2],C=s[6],L=s[10],B=s[14],ee=s[3],O=s[7],X=s[11],V=s[15];return r[0]=a*T+o*P+c*A+l*ee,r[4]=a*g+o*U+c*C+l*O,r[8]=a*S+o*N+c*L+l*X,r[12]=a*F+o*z+c*B+l*V,r[1]=u*T+d*P+h*A+m*ee,r[5]=u*g+d*U+h*C+m*O,r[9]=u*S+d*N+h*L+m*X,r[13]=u*F+d*z+h*B+m*V,r[2]=v*T+M*P+p*A+f*ee,r[6]=v*g+M*U+p*C+f*O,r[10]=v*S+M*N+p*L+f*X,r[14]=v*F+M*z+p*B+f*V,r[3]=x*T+b*P+y*A+E*ee,r[7]=x*g+b*U+y*C+E*O,r[11]=x*S+b*N+y*L+E*X,r[15]=x*F+b*z+y*B+E*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],m=e[14],v=e[3],M=e[7],p=e[11],f=e[15],x=c*m-l*h,b=o*m-l*d,y=o*h-c*d,E=a*m-l*u,T=a*h-c*u,g=a*d-o*u;return t*(M*x-p*b+f*y)-n*(v*x-p*E+f*T)+s*(v*b-M*E+f*g)-r*(v*y-M*T+p*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],m=e[11],v=e[12],M=e[13],p=e[14],f=e[15],x=t*o-n*a,b=t*c-s*a,y=t*l-r*a,E=n*c-s*o,T=n*l-r*o,g=s*l-r*c,S=u*M-d*v,F=u*p-h*v,P=u*f-m*v,U=d*p-h*M,N=d*f-m*M,z=h*f-m*p,A=x*z-b*N+y*U+E*P-T*F+g*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=(o*z-c*N+l*U)*C,e[1]=(s*N-n*z-r*U)*C,e[2]=(M*g-p*T+f*E)*C,e[3]=(h*T-d*g-m*E)*C,e[4]=(c*P-a*z-l*F)*C,e[5]=(t*z-s*P+r*F)*C,e[6]=(p*y-v*g-f*b)*C,e[7]=(u*g-h*y+m*b)*C,e[8]=(a*N-o*P+l*S)*C,e[9]=(n*P-t*N-r*S)*C,e[10]=(v*T-M*y+f*x)*C,e[11]=(d*y-u*T-m*x)*C,e[12]=(o*F-a*U-c*S)*C,e[13]=(t*U-n*F+s*S)*C,e[14]=(M*b-v*E-p*x)*C,e[15]=(u*E-d*b+h*x)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,h=r*l,m=r*u,v=r*d,M=a*u,p=a*d,f=o*d,x=c*l,b=c*u,y=c*d,E=n.x,T=n.y,g=n.z;return s[0]=(1-(M+f))*E,s[1]=(m+y)*E,s[2]=(v-b)*E,s[3]=0,s[4]=(m-y)*T,s[5]=(1-(h+f))*T,s[6]=(p+x)*T,s[7]=0,s[8]=(v+b)*g,s[9]=(p-x)*g,s[10]=(1-(h+M))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ui.set(s[0],s[1],s[2]).length(),o=Ui.set(s[4],s[5],s[6]).length(),c=Ui.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xn.copy(this);let l=1/a,u=1/o,d=1/c;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=u,xn.elements[5]*=u,xn.elements[6]*=u,xn.elements[8]*=d,xn.elements[9]*=d,xn.elements[10]*=d,t.setFromRotationMatrix(xn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=fn,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),m=(n+s)/(n-s),v,M;if(c)v=r/(a-r),M=a*r/(a-r);else if(o===fn)v=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Cs)v=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=fn,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),m=-(n+s)/(n-s),v,M;if(c)v=1/(a-r),M=a/(a-r);else if(o===fn)v=-2/(a-r),M=-(a+r)/(a-r);else if(o===Cs)v=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=v,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};va.prototype.isMatrix4=!0;var bt=va,Ui=new ie,xn=new bt,dd=new ie(0,0,0),fd=new ie(1,1,1),Zn=new ie,mr=new ie,nn=new ie,Rc=new bt,Cc=new An,ti=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cc.setFromEuler(this),this.setFromQuaternion(Cc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pd=0,Pc=new ie,Fi=new An,Ln=new bt,gr=new ie,Ms=new ie,md=new ie,gd=new An,Ic=new ie(1,0,0),Lc=new ie(0,1,0),Dc=new ie(0,0,1),Nc={type:"added"},vd={type:"removed"},Oi={type:"childadded",child:null},Ro={type:"childremoved",child:null},on=class i extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ie,t=new ti,n=new An,s=new ie(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new Xe}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(Ic,e)}rotateY(e){return this.rotateOnAxis(Lc,e)}rotateZ(e){return this.rotateOnAxis(Dc,e)}translateOnAxis(e,t){return Pc.copy(e).applyQuaternion(this.quaternion),this.position.add(Pc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ic,e)}translateY(e){return this.translateOnAxis(Lc,e)}translateZ(e){return this.translateOnAxis(Dc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gr.copy(e):gr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(Ms,gr,this.up):Ln.lookAt(gr,Ms,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Fi.setFromRotationMatrix(Ln),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nc),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vd),Ro.child=e,this.dispatchEvent(Ro),Ro.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nc),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,e,md),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,gd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};on.DEFAULT_UP=new ie(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mi=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},xd={type:"move"},ji=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ie,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ie),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ie,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ie,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let M of e.hand.values()){let p=t.getJointPose(M,n),f=this._getHandJoint(l,M);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,v=.005;l.inputState.pinching&&h>m+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=m-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},vr={h:0,s:0,l:0};function Co(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=ad(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Co(a,r,e+1/3),this.g=Co(a,r,e),this.b=Co(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=Uh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return tt.workingToColorSpace(qt.copy(this),e),Math.round(nt(qt.r*255,0,255))*65536+Math.round(nt(qt.g*255,0,255))*256+Math.round(nt(qt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(qt.copy(this),t);let n=qt.r,s=qt.g,r=qt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=rn){tt.workingToColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,s=qt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(vr);let n=bo($n.h,vr.h,t),s=bo($n.s,vr.s,t),r=bo($n.l,vr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Qe;Qe.NAMES=Uh;var en=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_n=new ie,Dn=new ie,Po=new ie,Nn=new ie,Bi=new ie,zi=new ie,Uc=new ie,Io=new ie,Lo=new ie,Do=new ie,No=new it,Uo=new it,Fo=new it,jn=class i{constructor(e=new ie,t=new ie,n=new ie){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_n.subVectors(e,t),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_n.subVectors(s,t),Dn.subVectors(n,t),Po.subVectors(e,t);let a=_n.dot(_n),o=_n.dot(Dn),c=_n.dot(Po),l=Dn.dot(Dn),u=Dn.dot(Po),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,m=(l*c-o*u)*h,v=(a*u-o*c)*h;return r.set(1-m-v,v,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Nn.x),c.addScaledVector(a,Nn.y),c.addScaledVector(o,Nn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return No.setScalar(0),Uo.setScalar(0),Fo.setScalar(0),No.fromBufferAttribute(e,t),Uo.fromBufferAttribute(e,n),Fo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(No,r.x),a.addScaledVector(Uo,r.y),a.addScaledVector(Fo,r.z),a}static isFrontFacing(e,t,n,s){return _n.subVectors(n,t),Dn.subVectors(e,t),_n.cross(Dn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),_n.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Bi.subVectors(s,n),zi.subVectors(r,n),Io.subVectors(e,n);let c=Bi.dot(Io),l=zi.dot(Io);if(c<=0&&l<=0)return t.copy(n);Lo.subVectors(e,s);let u=Bi.dot(Lo),d=zi.dot(Lo);if(u>=0&&d<=u)return t.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(Bi,a);Do.subVectors(e,r);let m=Bi.dot(Do),v=zi.dot(Do);if(v>=0&&m<=v)return t.copy(r);let M=m*l-c*v;if(M<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(zi,o);let p=u*v-m*d;if(p<=0&&d-u>=0&&m-v>=0)return Uc.subVectors(r,s),o=(d-u)/(d-u+(m-v)),t.copy(s).addScaledVector(Uc,o);let f=1/(p+M+h);return a=M*f,o=h*f,t.copy(n).addScaledVector(Bi,a).addScaledVector(zi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ni=class{constructor(e=new ie(1/0,1/0,1/0),t=new ie(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)),xr.applyMatrix4(e.matrixWorld),this.union(xr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ss),_r.subVectors(this.max,Ss),ki.subVectors(e.a,Ss),Hi.subVectors(e.b,Ss),Gi.subVectors(e.c,Ss),Jn.subVectors(Hi,ki),Kn.subVectors(Gi,Hi),vi.subVectors(ki,Gi);let t=[0,-Jn.z,Jn.y,0,-Kn.z,Kn.y,0,-vi.z,vi.y,Jn.z,0,-Jn.x,Kn.z,0,-Kn.x,vi.z,0,-vi.x,-Jn.y,Jn.x,0,-Kn.y,Kn.x,0,-vi.y,vi.x,0];return!Oo(t,ki,Hi,Gi,_r)||(t=[1,0,0,0,1,0,0,0,1],!Oo(t,ki,Hi,Gi,_r))?!1:(yr.crossVectors(Jn,Kn),t=[yr.x,yr.y,yr.z],Oo(t,ki,Hi,Gi,_r))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Un=[new ie,new ie,new ie,new ie,new ie,new ie,new ie,new ie],yn=new ie,xr=new ni,ki=new ie,Hi=new ie,Gi=new ie,Jn=new ie,Kn=new ie,vi=new ie,Ss=new ie,_r=new ie,yr=new ie,xi=new ie;function Oo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xi.fromArray(i,r);let o=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),c=e.dot(xi),l=t.dot(xi),u=n.dot(xi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var At=new ie,Mr=new Te,_d=0,Jt=class extends Tn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_d++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ch,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=e!==void 0?El(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix3(e),this.setXY(t,Mr.x,Mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):od(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ld(e,this.array)}};var Ls=class extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ds=class extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xt=class extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},yd=new ni,bs=new ie,Bo=new ie,bi=class{constructor(e=new ie,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);let t=bs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(bs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(Bo)),this.expandByPoint(bs.copy(e.center).sub(Bo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Md=0,un=new bt,zo=new on,Vi=new ie,sn=new ni,ws=new ni,Ft=new ie,Kt=class i extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sd(e)?Ds:Ls)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return zo.lookAt(e),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ie(-1/0,-1/0,-1/0),new ie(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ie,1/0);return}if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Ft.addVectors(sn.min,ws.min),sn.expandByPoint(Ft),Ft.addVectors(sn.max,ws.max),sn.expandByPoint(Ft)):(sn.expandByPoint(ws.min),sn.expandByPoint(ws.max))}sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ft.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ft));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ft.fromBufferAttribute(o,l),c&&(Vi.fromBufferAttribute(e,l),Ft.add(Vi)),s=Math.max(s,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new ie,c[F]=new ie;let u=new ie,d=new ie,h=new ie,m=new Te,v=new Te,M=new Te,p=new ie,f=new ie;function x(F,P,U){l[F]=l[P]=l[U]=1,u.fromBufferAttribute(n,F),d.fromBufferAttribute(n,P),h.fromBufferAttribute(n,U),m.fromBufferAttribute(r,F),v.fromBufferAttribute(r,P),M.fromBufferAttribute(r,U),d.sub(u),h.sub(u),v.sub(m),M.sub(m);let N=1/(v.x*M.y-M.x*v.y);isFinite(N)&&(p.copy(d).multiplyScalar(M.y).addScaledVector(h,-v.y).multiplyScalar(N),f.copy(h).multiplyScalar(v.x).addScaledVector(d,-M.x).multiplyScalar(N),o[F].add(p),o[P].add(p),o[U].add(p),c[F].add(f),c[P].add(f),c[U].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let F=0,P=b.length;F<P;++F){let U=b[F],N=U.start,z=U.count;for(let A=N,C=N+z;A<C;A+=3)x(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let y=new ie,E=new ie,T=new ie,g=new ie;function S(F){T.fromBufferAttribute(s,F),g.copy(T);let P=o[F];y.copy(P),y.sub(T.multiplyScalar(T.dot(P))).normalize(),E.crossVectors(g,P);let N=E.dot(c[F])<0?-1:1;a.setXYZW(F,y.x,y.y,y.z,N)}for(let F=0,P=n.count;F<P;++F)l[F]&&S(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new ie,r=new ie,a=new ie,o=new ie,c=new ie,l=new ie,u=new ie,d=new ie;if(e)for(let h=0,m=e.count;h<m;h+=3){let v=e.getX(h+0),M=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,p),o.add(u),c.add(u),l.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),m=0,v=0;for(let M=0,p=c.length;M<p;M++){o.isInterleavedBufferAttribute?m=c[M]*o.data.stride+o.offset:m=c[M]*u;for(let f=0;f<u;f++)h[v++]=l[m++]}return new Jt(h,u,d)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],m=e(h,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let m=l[d];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ko=new ie,Sd=new ie,bd=new Xe,Mn=class{constructor(e=new ie(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ko.subVectors(n,t).cross(Sd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ko),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bd.getNormalMatrix(e),s=this.coplanarPoint(ko).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wd=0,ii=class extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=os,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Fn=new ie,Ho=new ie,Sr=new ie,br=new ie,Ns=class{constructor(e=new ie,t=new ie(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ho.copy(e).add(t).multiplyScalar(.5),Sr.copy(t).sub(e).normalize(),br.copy(this.origin).sub(Ho);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Sr),o=br.dot(this.direction),c=-br.dot(Sr),l=br.lengthSq(),u=Math.abs(1-a*a),d,h,m,v;if(u>0)if(d=a*c-o,h=a*o-c,v=r*u,d>=0)if(h>=-v)if(h<=v){let M=1/u;d*=M,h*=M,m=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*c)+l;else h<=-v?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+h*(h+2*c)+l):h<=v?(d=0,h=Math.min(Math.max(-r,-c),r),m=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ho).addScaledVector(Sr,h),m}intersectSphere(e,t){if(e.radius<0)return null;Fn.subVectors(e.center,this.origin);let n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,m=e.z-a.z,v=t.x-a.x,M=t.y-a.y,p=t.z-a.z,f=n.x-a.x,x=n.y-a.y,b=n.z-a.z,y=Math.abs(c),E=Math.abs(l),T=Math.abs(u),g,S,F,P,U,N,z,A,C,L,B,ee;if(y>=E&&y>=T?(F=c,N=d,C=v,ee=f,c>=0?(g=l,S=u,P=h,U=m,z=M,A=p,L=x,B=b):(g=u,S=l,P=m,U=h,z=p,A=M,L=b,B=x)):E>=T?(F=l,N=h,C=M,ee=x,l>=0?(g=u,S=c,P=m,U=d,z=p,A=v,L=b,B=f):(g=c,S=u,P=d,U=m,z=v,A=p,L=f,B=b)):(F=u,N=m,C=p,ee=b,u>=0?(g=c,S=l,P=d,U=h,z=v,A=M,L=f,B=x):(g=l,S=c,P=h,U=d,z=M,A=v,L=x,B=f)),F===0)return null;let O=g/F,X=S/F,V=1/F,j=P-O*N,fe=U-X*N,Z=z-O*C,le=A-X*C,oe=L-O*ee,ye=B-X*ee,ce=oe*le-ye*Z,Re=j*ye-fe*oe,G=Z*fe-le*j;if(s){if(ce<0||Re<0||G<0)return null}else if((ce<0||Re<0||G<0)&&(ce>0||Re>0||G>0))return null;let he=ce+Re+G;if(he===0)return null;let Ae=V*(ce*N+Re*C+G*ee);return(he>0?Ae<0:Ae>0)?null:this.at(Ae/he,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ea=class extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fc=new bt,_i=new Ns,wr=new bi,Oc=new ie,Er=new ie,Tr=new ie,Ar=new ie,Go=new ie,Rr=new ie,Bc=new ie,Cr=new ie,_t=class extends on{constructor(e=new Kt,t=new ea){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Rr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(Go.fromBufferAttribute(d,e),a?Rr.addScaledVector(Go,u):Rr.addScaledVector(Go.sub(t),u))}t.add(Rr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(wr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(wr,Oc)===null||_i.origin.distanceToSquared(Oc)>(e.far-e.near)**2))&&(Fc.copy(r).invert(),_i.copy(e.ray).applyMatrix4(Fc),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,M=h.length;v<M;v++){let p=h[v],f=a[p.materialIndex],x=Math.max(p.start,m.start),b=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let y=x,E=b;y<E;y+=3){let T=o.getX(y),g=o.getX(y+1),S=o.getX(y+2);s=Pr(this,f,e,n,l,u,d,T,g,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let p=v,f=M;p<f;p+=3){let x=o.getX(p),b=o.getX(p+1),y=o.getX(p+2);s=Pr(this,a,e,n,l,u,d,x,b,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,M=h.length;v<M;v++){let p=h[v],f=a[p.materialIndex],x=Math.max(p.start,m.start),b=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let y=x,E=b;y<E;y+=3){let T=y,g=y+1,S=y+2;s=Pr(this,f,e,n,l,u,d,T,g,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let p=v,f=M;p<f;p+=3){let x=p,b=p+1,y=p+2;s=Pr(this,a,e,n,l,u,d,x,b,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Ed(i,e,t,n,s,r,a,o){let c;if(e.side===Qt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===oi,o),c===null)return null;Cr.copy(o),Cr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Cr);return l<t.near||l>t.far?null:{distance:l,point:Cr.clone(),object:i}}function Pr(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Er),i.getVertexPosition(c,Tr),i.getVertexPosition(l,Ar);let u=Ed(i,e,t,n,Er,Tr,Ar,Bc);if(u){let d=new ie;jn.getBarycoord(Bc,Er,Tr,Ar,d),s&&(u.uv=jn.getInterpolatedAttribute(s,o,c,l,d,new Te)),r&&(u.uv1=jn.getInterpolatedAttribute(r,o,c,l,d,new Te)),a&&(u.normal=jn.getInterpolatedAttribute(a,o,c,l,d,new ie),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new ie,materialIndex:0};jn.getNormal(Er,Tr,Ar,h.normal),u.face=h,u.barycoord=d}return u}var kn=class extends wt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Ot,u=Ot,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var es=class extends Jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var yi=new bi,Td=new Te(.5,.5),Ir=new ie,wi=class{constructor(e=new Mn,t=new Mn,n=new Mn,s=new Mn,r=new Mn,a=new Mn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],m=r[7],v=r[8],M=r[9],p=r[10],f=r[11],x=r[12],b=r[13],y=r[14],E=r[15];if(s[0].setComponents(l-a,m-u,f-v,E-x).normalize(),s[1].setComponents(l+a,m+u,f+v,E+x).normalize(),s[2].setComponents(l+o,m+d,f+M,E+b).normalize(),s[3].setComponents(l-o,m-d,f-M,E-b).normalize(),n)s[4].setComponents(c,h,p,y).normalize(),s[5].setComponents(l-c,m-h,f-p,E-y).normalize();else if(s[4].setComponents(l-c,m-h,f-p,E-y).normalize(),t===fn)s[5].setComponents(l+c,m+h,f+p,E+y).normalize();else if(t===Cs)s[5].setComponents(c,h,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){yi.center.set(0,0,0);let t=Td.distanceTo(e.center);return yi.radius=.7071067811865476+t,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ir.x=s.normal.x>0?e.max.x:e.min.x,Ir.y=s.normal.y>0?e.max.y:e.min.y,Ir.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zc=new bt,ta=class i{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];zc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new wi),n[s].setFromProjectionMatrix(zc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new wi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var na=class extends ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kc=new bt,Yo=new Ns,Lr=new bi,Dr=new ie,Us=class extends on{constructor(e=new Kt,t=new na){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(s),Lr.radius+=r,e.ray.intersectsSphere(Lr)===!1)return;kc.copy(s).invert(),Yo.copy(e.ray).applyMatrix4(kc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let v=h,M=m;v<M;v++){let p=l.getX(v);Dr.fromBufferAttribute(d,p),Hc(Dr,p,c,s,e,t,this)}}else{let h=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=h,M=m;v<M;v++)Dr.fromBufferAttribute(d,v),Hc(Dr,v,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hc(i,e,t,n,s,r,a){let o=Yo.distanceSqToPoint(i);if(o<t){let c=new ie;Yo.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Fs=class extends wt{constructor(e=[],t=Ci,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Os=class extends wt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hn=class extends wt{constructor(e,t,n=Sn,s,r,a,o=Ot,c=Ot,l,u=zn,d=1){if(u!==zn&&u!==Gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Bs=class extends Hn{constructor(e,t=Sn,n=Ci,s,r,a=Ot,o=Ot,c,l=zn){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zs=class extends wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ts=class i extends Kt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,m=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(d,2));function v(M,p,f,x,b,y,E,T,g,S,F){let P=y/g,U=E/S,N=y/2,z=E/2,A=T/2,C=g+1,L=S+1,B=0,ee=0,O=new ie;for(let X=0;X<L;X++){let V=X*U-z;for(let j=0;j<C;j++){let fe=j*P-N;O[M]=fe*x,O[p]=V*b,O[f]=A,l.push(O.x,O.y,O.z),O[M]=0,O[p]=0,O[f]=T>0?1:-1,u.push(O.x,O.y,O.z),d.push(j/g),d.push(1-X/S),B+=1}}for(let X=0;X<S;X++)for(let V=0;V<g;V++){let j=h+V+C*X,fe=h+V+C*(X+1),Z=h+(V+1)+C*(X+1),le=h+(V+1)+C*X;c.push(j,fe,le),c.push(fe,Z,le),ee+=6}o.addGroup(m,ee,F),m+=ee,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ad(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Fh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Ld(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let u=o,d=c;for(let h=t;h<s;h+=t){let m=i[h],v=i[h+1];m<o&&(o=m),v<c&&(c=v),m>u&&(u=m),v>d&&(d=v)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return ks(r,a,t,o,c,l,0),a}function Fh(i,e,t,n,s){let r;if(s===Vd(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Gc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Gc(a/n|0,i[a],i[a+1],r);return r&&ns(r,r.next)&&(Gs(r),r=r.next),r}function Ei(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ns(t,t.next)||St(t.prev,t,t.next)===0)){if(Gs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ks(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Od(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Cd(i,n,s,r):Rd(i)){e.push(c.i,i.i,l.i),Gs(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Pd(Ei(i),e),ks(i,e,t,n,s,r,2)):a===2&&Id(i,e,t,n,s,r):ks(Ei(i),e,t,n,s,r,1);break}}}function Rd(i){let e=i.prev,t=i,n=i.next;if(St(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),d=Math.min(o,c,l),h=Math.max(s,r,a),m=Math.max(o,c,l),v=n.next;for(;v!==e;){if(v.x>=u&&v.x<=h&&v.y>=d&&v.y<=m&&Es(s,o,r,c,a,l,v.x,v.y)&&St(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Cd(i,e,t,n){let s=i.prev,r=i,a=i.next;if(St(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,h=a.y,m=Math.min(o,c,l),v=Math.min(u,d,h),M=Math.max(o,c,l),p=Math.max(u,d,h),f=Zo(m,v,e,t,n),x=Zo(M,p,e,t,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=f&&y&&y.z<=x;){if(b.x>=m&&b.x<=M&&b.y>=v&&b.y<=p&&b!==s&&b!==a&&Es(o,u,c,d,l,h,b.x,b.y)&&St(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=m&&y.x<=M&&y.y>=v&&y.y<=p&&y!==s&&y!==a&&Es(o,u,c,d,l,h,y.x,y.y)&&St(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=f;){if(b.x>=m&&b.x<=M&&b.y>=v&&b.y<=p&&b!==s&&b!==a&&Es(o,u,c,d,l,h,b.x,b.y)&&St(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=x;){if(y.x>=m&&y.x<=M&&y.y>=v&&y.y<=p&&y!==s&&y!==a&&Es(o,u,c,d,l,h,y.x,y.y)&&St(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Pd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ns(n,s)&&Bh(n,t,t.next,s)&&Hs(n,s)&&Hs(s,n)&&(e.push(n.i,t.i,s.i),Gs(t),Gs(t.next),t=i=s),t=t.next}while(t!==i);return Ei(t)}function Id(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&kd(a,o)){let c=zh(a,o);a=Ei(a,a.next),c=Ei(c,c.next),ks(a,e,t,n,s,r,0),ks(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ld(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Fh(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(zd(l))}s.sort(Dd);for(let r=0;r<s.length;r++)t=Nd(s[r],t);return t}function Dd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Nd(i,e){let t=Ud(i,e);if(!t)return e;let n=zh(t,i);return Ei(n,n.next),Ei(t,t.next)}function Ud(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ns(i,t))return t;do{if(ns(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Oh(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Hs(t,i)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&Fd(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function Fd(i,e){return St(i.prev,i,e.prev)<0&&St(e.next,i,i.next)<0}function Od(i,e,t,n){let s=i;do s.z===0&&(s.z=Zo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Bd(s)}function Bd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Zo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function zd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Oh(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Es(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Oh(i,e,t,n,s,r,a,o)}function kd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Hd(i,e)&&(Hs(i,e)&&Hs(e,i)&&Gd(i,e)&&(St(i.prev,i,e.prev)||St(i,e.prev,e))||ns(i,e)&&St(i.prev,i,i.next)>0&&St(e.prev,e,e.next)>0)}function St(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ns(i,e){return i.x===e.x&&i.y===e.y}function Bh(i,e,t,n){let s=Ur(St(i,e,t)),r=Ur(St(i,e,n)),a=Ur(St(t,n,i)),o=Ur(St(t,n,e));return!!(s!==r&&a!==o||s===0&&Nr(i,t,e)||r===0&&Nr(i,n,e)||a===0&&Nr(t,i,n)||o===0&&Nr(t,e,n))}function Nr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ur(i){return i>0?1:i<0?-1:0}function Hd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Hs(i,e){return St(i.prev,i,i.next)<0?St(i,e,i.next)>=0&&St(i,i.prev,e)>=0:St(i,e,i.prev)<0||St(i,i.next,e)<0}function Gd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zh(i,e){let t=$o(i.i,i.x,i.y),n=$o(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Gc(i,e,t,n){let s=$o(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Gs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $o(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vd(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Jo=class{static triangulate(e,t,n=2){return Ad(e,t,n)}},is=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Vc(e),Wc(n,e);let a=e.length;t.forEach(Vc);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Wc(n,t[c]);let o=Jo.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Vc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Wc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Bt=class i extends Kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=e/o,h=t/c,m=[],v=[],M=[],p=[];for(let f=0;f<u;f++){let x=f*h-a;for(let b=0;b<l;b++){let y=b*d-r;v.push(y,-x,0),M.push(0,0,1),p.push(b/o),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let x=0;x<o;x++){let b=x+l*f,y=x+l*(f+1),E=x+1+l*(f+1),T=x+1+l*f;m.push(b,y,T),m.push(y,E,T)}this.setIndex(m),this.setAttribute("position",new Xt(v,3)),this.setAttribute("normal",new Xt(M,3)),this.setAttribute("uv",new Xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ii(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(qc(s))s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(qc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=Ii(i[t]);for(let s in n)e[s]=n[s]}return e}function qc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Tl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var kh={clone:Ii,merge:Yt},qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pt=class extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qd,this.fragmentShader=Xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ii(e.uniforms),this.uniformsGroups=Wd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"v4":this.uniforms[n].value=new it().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ia=class extends pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var sa=class extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ra=class extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var si=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},aa=class extends si{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wo,endingEnd:Wo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qo:r=e,o=2*t-n;break;case Xo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case qo:a=e,c=2*n-t;break;case Xo:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,m=this._weightNext,v=(n-t)/(s-t),M=v*v,p=M*v,f=-h*p+2*h*M-h*v,x=(1+h)*p+(-1.5-2*h)*M+(-.5+h)*v+1,b=(-1-m)*p+(1.5+m)*M+.5*v,y=m*p-m*M;for(let E=0;E!==o;++E)r[E]=f*a[u+E]+x*a[l+E]+b*a[c+E]+y*a[d+E];return r}},oa=class extends si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*u;return r}},la=class extends si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ca=class extends si{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let v=(n-t)/(s-t),M=1-v;for(let p=0;p!==o;++p)r[p]=a[l+p]*M+a[c+p]*v;return r}let h=o*2,m=e-1;for(let v=0;v!==o;++v){let M=a[l+v],p=a[c+v],f=m*h+v*2,x=d[f],b=d[f+1],y=e*h+v*2,E=u[y],T=u[y+1],g=Zd(n,t,x,E,s);r[v]=Hh(g,M,b,T,p)}return r}};function Hh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Yd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Zd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Hh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Yd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wi(t,this.TimeBufferType),this.values=Wi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wi(e.times,Array),values:Wi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Fr(e.settings)&&(n.settings={inTangents:Wi(e.settings.inTangents,Array),outTangents:Wi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ca(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case As:t=this.InterpolantFactoryMethodDiscrete;break;case $r:t=this.InterpolantFactoryMethodLinear;break;case zr:t=this.InterpolantFactoryMethodSmooth;break;case Vo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return As;case this.InterpolantFactoryMethodLinear:return $r;case this.InterpolantFactoryMethodSmooth:return zr;case this.InterpolantFactoryMethodBezier:return Vo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Fr(this.settings)&&(Xc(this.settings.inTangents,e),Xc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Fr(this.settings)&&(Yc(this.settings.inTangents,e),Yc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){qe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){qe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&rd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){qe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zr,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,h=d-n,m=d+n;for(let v=0;v!==n;++v){let M=t[d+v];if(M!==t[h+v]||M!==t[m+v]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let m=0;m!==n;++m)t[h+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Yc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=$r;var ri=class extends ln{constructor(e,t,n){super(e,t,n)}};ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=As;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};ha.prototype.ValueTypeName="color";var ua=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};ua.prototype.ValueTypeName="number";var da=class extends si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)An.slerpFlat(r,0,a,l-o,a,l,c);return r}},Vs=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new da(this.times,this.values,this.getValueSize(),e)}};Vs.prototype.ValueTypeName="quaternion";Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends ln{constructor(e,t,n){super(e,t,n)}};ai.prototype.ValueTypeName="string";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=As;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};fa.prototype.ValueTypeName="vector";var Hr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Zc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Zc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Zc(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var pa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let m=l[d],v=l[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gh=new pa,ss=class{constructor(e){this.manager=e!==void 0?e:Gh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ss.DEFAULT_MATERIAL_NAME="__DEFAULT";var qi=new WeakMap,ma=class extends ss{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Hr.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=qi.get(a);d===void 0&&(d=[],qi.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Ji("img");function c(){u(),t&&t(this);let d=qi.get(this)||[];for(let h=0;h<d.length;h++){let m=d[h];m.onLoad&&m.onLoad(this)}qi.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),Hr.remove(`image:${e}`);let h=qi.get(this)||[];for(let m=0;m<h.length;m++){let v=h[m];v.onError&&v.onError(d)}qi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Hr.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ti=class extends ss{constructor(e){super(e)}load(e,t,n,s){let r=new wt,a=new ma(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Or=new ie,Br=new An,En=new ie,Ws=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Or,Br,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Or,Br,En.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Or,Br,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Or,Br,En.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qn=new ie,$c=new Te,Jc=new Te,an=class extends Ws{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z)}getViewSize(e,t){return this.getViewBounds(e,$c,Jc),t.subVectors(Jc,$c)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(So*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var pn=class extends Ws{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var qs=class extends Kt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Xi=-90,Yi=1,rs=class extends on{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Xi,Yi,e,t);s.layers=this.layers,this.add(s);let r=new an(Xi,Yi,e,t);r.layers=this.layers,this.add(r);let a=new an(Xi,Yi,e,t);a.layers=this.layers,this.add(a);let o=new an(Xi,Yi,e,t);o.layers=this.layers,this.add(o);let c=new an(Xi,Yi,e,t);c.layers=this.layers,this.add(c);let l=new an(Xi,Yi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,m),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},ga=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Al="\\[\\]\\.:\\/",$d=new RegExp("["+Al+"]","g"),Rl="[^"+Al+"]",Jd="[^"+Al.replace("\\.","")+"]",Kd=/((?:WC+[\/:])*)/.source.replace("WC",Rl),Qd=/(WCOD+)?/.source.replace("WCOD",Jd),jd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rl),ef=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rl),tf=new RegExp("^"+Kd+Qd+jd+ef+"$"),nf=["material","materials","bones","map"],Ko=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($d,"")}static parseTrackName(e){let t=tf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Ko;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zv=new Float32Array(1);var Nl=class Nl{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Nl.prototype.isMatrix2=!0;var Qo=Nl;function Cl(i,e,t,n){let s=sf(n);switch(t){case vl:return i*e;case $s:return i*e/s.components*s.byteLength;case wa:return i*e/s.components*s.byteLength;case li:return i*e*2/s.components*s.byteLength;case Ea:return i*e*2/s.components*s.byteLength;case xl:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case Ta:return i*e*4/s.components*s.byteLength;case Js:case Ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qs:case js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ra:case Pa:return Math.max(i,16)*Math.max(e,8)/4;case Aa:case Ca:return Math.max(i,8)*Math.max(e,8)/2;case Ia:case La:case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Da:case er:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ka:case Qa:case ja:return Math.ceil(i/4)*Math.ceil(e/4)*16;case eo:case to:return Math.ceil(i/4)*Math.ceil(e/4)*8;case tr:case no:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sf(i){switch(i){case jt:case fl:return{byteLength:1,components:1};case cs:case pl:case tn:return{byteLength:2,components:1};case Sa:case ba:return{byteLength:2,components:4};case Sn:case Ma:case bn:return{byteLength:4,components:1};case ml:case gl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function hu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function af(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((m,v)=>m.start-v.start);let h=0;for(let m=1;m<d.length;m++){let v=d[h],M=d[m];M.start<=v.start+v.count+1?v.count=Math.max(v.count,M.start+M.count-v.start):(++h,d[h]=M)}d.length=h+1;for(let m=0,v=d.length;m<v;m++){let M=d[m];i.bufferSubData(l,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lf=`#ifdef USE_ALPHAHASH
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
#endif`,cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ff=`#ifdef USE_AOMAP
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
#endif`,pf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mf=`#ifdef USE_BATCHING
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
#endif`,gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yf=`#ifdef USE_IRIDESCENCE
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
#endif`,Mf=`#ifdef USE_BUMPMAP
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
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pf=`#define PI 3.141592653589793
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
} // validated`,If=`vec3 transformedNormal = objectNormal;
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
#endif`,Lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Df=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ff="gl_FragColor = linearToOutputTexel( gl_FragColor );",Of=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yf=`#ifdef USE_GRADIENTMAP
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
}`,Zf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qf=`#ifdef USE_ENVMAP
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
#endif`,jf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ip=`PhysicalMaterial material;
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
#endif`,sp=`uniform sampler2D dfgLUT;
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
}`,rp=`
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gp=`#if defined( USE_POINTS_UV )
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
#endif`,vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sp=`#ifdef USE_MORPHTARGETS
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
#endif`,bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cp=`#ifdef USE_NORMALMAP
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
#endif`,Pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qp=`float getShadowMask() {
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
}`,Xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yp=`#ifdef USE_SKINNING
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
#endif`,Zp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,Jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,em=`#ifdef USE_TRANSMISSION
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
#endif`,tm=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,om=`uniform sampler2D t2D;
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform float backgroundBlurriness;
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`#include <common>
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
}`,fm=`#if DEPTH_PACKING == 3200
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
}`,pm=`#define DISTANCE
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
}`,mm=`#define DISTANCE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`uniform float scale;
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
}`,_m=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Sm=`#define LAMBERT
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
}`,bm=`#define LAMBERT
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
}`,wm=`#define MATCAP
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
}`,Em=`#define MATCAP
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
}`,Tm=`#define NORMAL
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
}`,Am=`#define NORMAL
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
}`,Rm=`#define PHONG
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
}`,Cm=`#define PHONG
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
}`,Pm=`#define STANDARD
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
}`,Im=`#define STANDARD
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
}`,Lm=`#define TOON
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
}`,Dm=`#define TOON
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
}`,Nm=`uniform float size;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Om=`uniform vec3 color;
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
}`,Bm=`uniform float rotation;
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
}`,zm=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:of,alphahash_pars_fragment:lf,alphamap_fragment:cf,alphamap_pars_fragment:hf,alphatest_fragment:uf,alphatest_pars_fragment:df,aomap_fragment:ff,aomap_pars_fragment:pf,batching_pars_vertex:mf,batching_vertex:gf,begin_vertex:vf,beginnormal_vertex:xf,bsdfs:_f,iridescence_fragment:yf,bumpmap_pars_fragment:Mf,clipping_planes_fragment:Sf,clipping_planes_pars_fragment:bf,clipping_planes_pars_vertex:wf,clipping_planes_vertex:Ef,color_fragment:Tf,color_pars_fragment:Af,color_pars_vertex:Rf,color_vertex:Cf,common:Pf,defaultnormal_vertex:If,displacementmap_pars_vertex:Lf,displacementmap_vertex:Df,emissivemap_fragment:Nf,emissivemap_pars_fragment:Uf,colorspace_fragment:Ff,colorspace_pars_fragment:Of,envmap_fragment:Bf,envmap_common_pars_fragment:zf,envmap_pars_fragment:kf,envmap_pars_vertex:Hf,envmap_physical_pars_fragment:Qf,envmap_vertex:Gf,fog_vertex:Vf,fog_pars_vertex:Wf,fog_fragment:qf,fog_pars_fragment:Xf,gradientmap_pars_fragment:Yf,lightmap_pars_fragment:Zf,lights_lambert_fragment:$f,lights_lambert_pars_fragment:Jf,lights_pars_begin:Kf,lights_toon_fragment:jf,lights_toon_pars_fragment:ep,lights_phong_fragment:tp,lights_phong_pars_fragment:np,lights_physical_fragment:ip,lights_physical_pars_fragment:sp,lights_fragment_begin:rp,lights_fragment_maps:ap,lights_fragment_end:op,lightprobes_pars_fragment:lp,logdepthbuf_fragment:cp,logdepthbuf_pars_fragment:hp,logdepthbuf_pars_vertex:up,logdepthbuf_vertex:dp,map_fragment:fp,map_pars_fragment:pp,map_particle_fragment:mp,map_particle_pars_fragment:gp,metalnessmap_fragment:vp,metalnessmap_pars_fragment:xp,morphinstance_vertex:_p,morphcolor_vertex:yp,morphnormal_vertex:Mp,morphtarget_pars_vertex:Sp,morphtarget_vertex:bp,normal_fragment_begin:wp,normal_fragment_maps:Ep,normal_pars_fragment:Tp,normal_pars_vertex:Ap,normal_vertex:Rp,normalmap_pars_fragment:Cp,clearcoat_normal_fragment_begin:Pp,clearcoat_normal_fragment_maps:Ip,clearcoat_pars_fragment:Lp,iridescence_pars_fragment:Dp,opaque_fragment:Np,packing:Up,premultiplied_alpha_fragment:Fp,project_vertex:Op,dithering_fragment:Bp,dithering_pars_fragment:zp,roughnessmap_fragment:kp,roughnessmap_pars_fragment:Hp,shadowmap_pars_fragment:Gp,shadowmap_pars_vertex:Vp,shadowmap_vertex:Wp,shadowmask_pars_fragment:qp,skinbase_vertex:Xp,skinning_pars_vertex:Yp,skinning_vertex:Zp,skinnormal_vertex:$p,specularmap_fragment:Jp,specularmap_pars_fragment:Kp,tonemapping_fragment:Qp,tonemapping_pars_fragment:jp,transmission_fragment:em,transmission_pars_fragment:tm,uv_pars_fragment:nm,uv_pars_vertex:im,uv_vertex:sm,worldpos_vertex:rm,background_vert:am,background_frag:om,backgroundCube_vert:lm,backgroundCube_frag:cm,cube_vert:hm,cube_frag:um,depth_vert:dm,depth_frag:fm,distance_vert:pm,distance_frag:mm,equirect_vert:gm,equirect_frag:vm,linedashed_vert:xm,linedashed_frag:_m,meshbasic_vert:ym,meshbasic_frag:Mm,meshlambert_vert:Sm,meshlambert_frag:bm,meshmatcap_vert:wm,meshmatcap_frag:Em,meshnormal_vert:Tm,meshnormal_frag:Am,meshphong_vert:Rm,meshphong_frag:Cm,meshphysical_vert:Pm,meshphysical_frag:Im,meshtoon_vert:Lm,meshtoon_frag:Dm,points_vert:Nm,points_frag:Um,shadow_vert:Fm,shadow_frag:Om,sprite_vert:Bm,sprite_frag:zm},De={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Pn={basic:{uniforms:Yt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Yt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Yt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Yt([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Yt([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Yt([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Yt([De.points,De.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Yt([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Yt([De.common,De.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Yt([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Yt([De.sprite,De.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Yt([De.common,De.displacementmap,{referencePosition:{value:new ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Yt([De.lights,De.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Pn.physical={uniforms:Yt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var io={r:0,b:0,g:0},km=new bt,uu=new Xe;uu.set(-1,0,0,0,1,0,0,0,1);function Hm(i,e,t,n,s,r){let a=new Qe(0),o=s===!0?0:1,c,l,u=null,d=0,h=null;function m(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){let y=x.backgroundBlurriness>0;b=e.get(b,y)}return b}function v(x){let b=!1,y=m(x);y===null?p(a,o):y&&y.isColor&&(p(y,1),b=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(x,b){let y=m(b);y&&y.isCubeTexture?(l===void 0&&(l=new _t(new ts(1,1,1),new pt({name:"BackgroundCubeMaterial",uniforms:Ii(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(km.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(uu),l.material.toneMapped=tt.getTransfer(y.colorSpace)!==ct,(u!==y||d!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new _t(new Bt(2,2),new pt({name:"BackgroundMaterial",uniforms:Ii(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=tt.getTransfer(y.colorSpace)!==ct,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,b){x.getRGB(io,Tl(i)),t.buffers.color.setClear(io.r,io.g,io.b,b,r)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,b=1){a.set(x),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,p(a,o)},render:v,addToRenderList:M,dispose:f}}function Gm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(U,N,z,A,C){let L=!1,B=d(U,A,z,N);r!==B&&(r=B,l(r.object)),L=m(U,A,z,C),L&&v(U,A,z,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,y(U,N,z,A),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function d(U,N,z,A){let C=A.wireframe===!0,L=n[N.id];L===void 0&&(L={},n[N.id]=L);let B=U.isInstancedMesh===!0?U.id:0,ee=L[B];ee===void 0&&(ee={},L[B]=ee);let O=ee[z.id];O===void 0&&(O={},ee[z.id]=O);let X=O[C];return X===void 0&&(X=h(c()),O[C]=X),X}function h(U){let N=[],z=[],A=[];for(let C=0;C<t;C++)N[C]=0,z[C]=0,A[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:z,attributeDivisors:A,object:U,attributes:{},index:null}}function m(U,N,z,A){let C=r.attributes,L=N.attributes,B=0,ee=z.getAttributes();for(let O in ee)if(ee[O].location>=0){let V=C[O],j=L[O];if(j===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(j=U.instanceColor)),V===void 0||V.attribute!==j||j&&V.data!==j.data)return!0;B++}return r.attributesNum!==B||r.index!==A}function v(U,N,z,A){let C={},L=N.attributes,B=0,ee=z.getAttributes();for(let O in ee)if(ee[O].location>=0){let V=L[O];V===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(V=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(V=U.instanceColor));let j={};j.attribute=V,V&&V.data&&(j.data=V.data),C[O]=j,B++}r.attributes=C,r.attributesNum=B,r.index=A}function M(){let U=r.newAttributes;for(let N=0,z=U.length;N<z;N++)U[N]=0}function p(U){f(U,0)}function f(U,N){let z=r.newAttributes,A=r.enabledAttributes,C=r.attributeDivisors;z[U]=1,A[U]===0&&(i.enableVertexAttribArray(U),A[U]=1),C[U]!==N&&(i.vertexAttribDivisor(U,N),C[U]=N)}function x(){let U=r.newAttributes,N=r.enabledAttributes;for(let z=0,A=N.length;z<A;z++)N[z]!==U[z]&&(i.disableVertexAttribArray(z),N[z]=0)}function b(U,N,z,A,C,L,B){B===!0?i.vertexAttribIPointer(U,N,z,C,L):i.vertexAttribPointer(U,N,z,A,C,L)}function y(U,N,z,A){M();let C=A.attributes,L=z.getAttributes(),B=N.defaultAttributeValues;for(let ee in L){let O=L[ee];if(O.location>=0){let X=C[ee];if(X===void 0&&(ee==="instanceMatrix"&&U.instanceMatrix&&(X=U.instanceMatrix),ee==="instanceColor"&&U.instanceColor&&(X=U.instanceColor)),X!==void 0){let V=X.normalized,j=X.itemSize,fe=e.get(X);if(fe===void 0)continue;let Z=fe.buffer,le=fe.type,oe=fe.bytesPerElement,ye=le===i.INT||le===i.UNSIGNED_INT||X.gpuType===Ma;if(X.isInterleavedBufferAttribute){let ce=X.data,Re=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,G=X.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let he=0;he<O.locationSize;he++)f(O.location+he,ce.meshPerAttribute);U.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let he=0;he<O.locationSize;he++)p(O.location+he);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let he=0;he<O.locationSize;he++)b(O.location+he,j/O.locationSize,le,V,Re*oe,(G+j/O.locationSize*he)*oe,ye)}else{if(X.isInstancedBufferAttribute){for(let ce=0;ce<O.locationSize;ce++)f(O.location+ce,X.meshPerAttribute);U.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ce=0;ce<O.locationSize;ce++)p(O.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ce=0;ce<O.locationSize;ce++)b(O.location+ce,j/O.locationSize,le,V,j*oe,j/O.locationSize*ce*oe,ye)}}else if(B!==void 0){let V=B[ee];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(O.location,V);break;case 3:i.vertexAttrib3fv(O.location,V);break;case 4:i.vertexAttrib4fv(O.location,V);break;default:i.vertexAttrib1fv(O.location,V)}}}}x()}function E(){F();for(let U in n){let N=n[U];for(let z in N){let A=N[z];for(let C in A){let L=A[C];for(let B in L)u(L[B].object),delete L[B];delete A[C]}}delete n[U]}}function T(U){if(n[U.id]===void 0)return;let N=n[U.id];for(let z in N){let A=N[z];for(let C in A){let L=A[C];for(let B in L)u(L[B].object),delete L[B];delete A[C]}}delete n[U.id]}function g(U){for(let N in n){let z=n[N];for(let A in z){let C=z[A];if(C[U.id]===void 0)continue;let L=C[U.id];for(let B in L)u(L[B].object),delete L[B];delete C[U.id]}}}function S(U){for(let N in n){let z=n[N],A=U.isInstancedMesh===!0?U.id:0,C=z[A];if(C!==void 0){for(let L in C){let B=C[L];for(let ee in B)u(B[ee].object),delete B[ee];delete C[L]}delete z[A],Object.keys(z).length===0&&delete n[N]}}}function F(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:p,disableUnusedAttributes:x}}function Vm(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let m=0;m<u;m++)h+=l[m];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Wm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==wn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==jt&&g!==bn&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(We("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:y,maxSamples:E,samples:T}}function qm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Mn,o=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||n!==0||s;return s=h,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,m){let v=d.clippingPlanes,M=d.clipIntersection,p=d.clipShadows,f=i.get(d);if(!s||v===null||v.length===0||r&&!p)r?u(null):l();else{let x=r?0:n,b=x*4,y=f.clippingState||null;c.value=y,y=u(v,h,b,m);for(let E=0;E!==b;++E)y[E]=t[E];f.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,m,v){let M=d!==null?d.length:0,p=null;if(M!==0){if(p=c.value,v!==!0||p===null){let f=m+M*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<f)&&(p=new Float32Array(f));for(let b=0,y=m;b!==M;++b,y+=4)a.copy(d[b]).applyMatrix4(x,o),a.normal.toArray(p,y),p[y+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}var rr=class extends yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ts(5,5,5),r=new pt({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Ai});r.uniforms.tEquirect.value=t;let a=new _t(s,r),o=t.minFilter;return t.minFilter===zt&&(t.minFilter=dt),new rs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Vh=256,Xm=3,Ym=20,du=256,fu=16,Zm=3,$m=new ie,Jm=new Qe,ro=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rs(1,10,null),this._boxMesh=new _t(new ts(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=$m}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,m=c.autoClearDepth,v=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor(Jm));let p=new rs(n,s,u);return p.position.copy(o),p.update(c,e),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=m,c.autoClearStencil=v,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vh,Nh(e))}_fromTexture(e,t){e.mapping===Ci||e.mapping===ls?this._setSize(e.image.length===0?Vh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Wh(e,!1,!1),n=Math.log2(e)-Xm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ci||e.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Km(),this._integrationMaterial=Qm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/fu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Zm)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(du*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=jm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Wh(i,e,t){return new rr(i,{minFilter:zt,generateMipmaps:e,type:tn,colorSpace:Si,depthBuffer:t})}function ar(i,e,t){return new pt({name:i,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:Qt,blending:Ai,depthTest:!1,depthWrite:!1})}function Km(){return ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${du}u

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
	`)}function Qm(){return ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fu}},`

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
	`)}function jm(){return ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ym}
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
	`)}function qh(){return ar("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xh(){return ar("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function eg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===xa||m===_a)if(e.has(h)){let v=e.get(h).texture;return o(v,h.mapping)}else{let v=h.image;if(v&&v.height>0){let M=new rr(v.height);return M.fromEquirectangularTexture(i,h),e.set(h,M),h.addEventListener("dispose",l),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,v=m===xa||m===_a,M=m===Ci||m===ls;if(v||M){let p=t.get(h),f=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return n===null&&(n=new ro(i)),p=v?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let x=h.image;return v&&x&&x.height>0||M&&x&&c(x)?(n===null&&(n=new ro(i)),p=v?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,m){return m===xa?h.mapping=Ci:m===_a&&(h.mapping=ls),h}function c(h){let m=0,v=6;for(let M=0;M<v;M++)h[M]!==void 0&&m++;return m===v}function l(h){let m=h.target;m.removeEventListener("dispose",l);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function tg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ts("WebGLRenderer: "+n+" extension not supported."),s}}}function ng(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){c(v.target)}function c(v){v.index!==null&&e.remove(v.index);for(let p in v.attributes)e.remove(v.attributes[p]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let M=r.get(v);M&&(e.remove(M),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(v){let M=v.attributes;for(let p in M)e.update(M[p],i.ARRAY_BUFFER)}function d(v){let M=v.index,p=v.attributes.position,f=0;if(p===void 0)return;let x=M!==null?M.array.length:p.array.length/3-1,b=p.count>=65535?Ds:Ls,y=new b(Math.ceil(x/3)*6,1),E=y.array;if(M!==null){let g=M.array;f=M.version;for(let S=0,F=0;S<x;S+=3){let P=g[S+0],U=g[S+1],N=g[S+2];E[F++]=P,E[F++]=U,E[F++]=U,E[F++]=N,E[F++]=N,E[F++]=P}}else{f=p.version;for(let g=0,S=0;g<x;g+=3){let F=g+0,P=g+1,U=g+2;E[S++]=F,E[S++]=P,E[S++]=P,E[S++]=U,E[S++]=U,E[S++]=F}}y.version=f;let T=r.get(v);T&&e.remove(T),r.set(v,y)}function h(v){let M=r.get(v);if(M){let p=v.index;p!==null&&M.version<p.version&&d(v)}else d(v);return r.get(v)}function m(){for(let v in s){let M=s[v].deref();M!==void 0&&c(M)}}return{get:l,update:u,getWireframeAttribute:h,dispose:m}}function ig(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function l(d,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,d*a,m),t.update(h,n,m))}function u(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,m);let M=0;for(let p=0;p<m;p++)M+=h[p];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function sg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function rg(i,e,t){let n=new WeakMap,s=new it;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let F=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",F)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],b=0;m===!0&&(b=1),v===!0&&(b=2),M===!0&&(b=3);let y=o.attributes.position.count*b,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*E*4*d),g=new Ps(T,y,E,d);g.type=bn,g.needsUpdate=!0;let S=b*4;for(let P=0;P<d;P++){let U=p[P],N=f[P],z=x[P],A=y*E*4*P;for(let C=0;C<U.count;C++){let L=C*S;m===!0&&(s.fromBufferAttribute(U,C),T[A+L+0]=s.x,T[A+L+1]=s.y,T[A+L+2]=s.z,T[A+L+3]=0),v===!0&&(s.fromBufferAttribute(N,C),T[A+L+4]=s.x,T[A+L+5]=s.y,T[A+L+6]=s.z,T[A+L+7]=0),M===!0&&(s.fromBufferAttribute(z,C),T[A+L+8]=s.x,T[A+L+9]=s.y,T[A+L+10]=s.z,T[A+L+11]=z.itemSize===4?s.w:1)}}h={count:d,texture:g,size:new Te(y,E)},n.set(o,h),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let M=0;M<l.length;M++)m+=l[M];let v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function ag(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var og={[rl]:"LINEAR_TONE_MAPPING",[al]:"REINHARD_TONE_MAPPING",[ol]:"CINEON_TONE_MAPPING",[ll]:"ACES_FILMIC_TONE_MAPPING",[hl]:"AGX_TONE_MAPPING",[ul]:"NEUTRAL_TONE_MAPPING",[cl]:"CUSTOM_TONE_MAPPING"};function lg(i,e,t,n,s,r){let a=new yt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Kt;u.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let d=new ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new _t(u,d),m=new pn(-1,1,1,-1,0,1),v=null,M=null,p=!1,f,x=null,b=[],y=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),c!==null&&c.setSize(E,T);for(let g=0;g<b.length;g++){let S=b[g];S.setSize&&S.setSize(E,T)}},this.setEffects=function(E){b=E,y=b.length>0&&b[0].isRenderPass===!0;let T=a.width,g=a.height;b.length>0&&o===null&&(o=new yt(T,g,{type:tn,depthBuffer:!1,stencilBuffer:!1}),c=new yt(T,g,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&b.some(F=>F.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new Hn(T,g),r===!0&&(l.format=Gn,l.type=Pi)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let F=0;F<b.length;F++){let P=b[F];P.setSize&&P.setSize(T,g),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(E,T){if(p||E.toneMapping===Rn&&b.length===0)return!1;if(x=T,T!==null){let g=T.width,S=T.height;(a.width!==g||a.height!==S)&&this.setSize(g,S)}return y===!1&&E.setRenderTarget(a),f=E.toneMapping,E.toneMapping=Rn,!0},this.hasRenderPass=function(){return y},this.end=function(E,T){E.toneMapping=f,p=!0;let g=a,S=o;for(let F=0;F<b.length;F++){let P=b[F];P.enabled!==!1&&(P.render(E,S,g,T),P.needsSwap!==!1&&(g=S,S=S===o?c:o))}if(v!==E.outputColorSpace||M!==E.toneMapping){v=E.outputColorSpace,M=E.toneMapping,d.defines={},tt.getTransfer(v)===ct&&(d.defines.SRGB_TRANSFER="");let F=og[M];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,E.setRenderTarget(x),E.render(h,m),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var pu=new wt,mu=new Hn(1,1),gu=new Bs(1),vu=new Ps,xu=new jr,_u=new Fs,Yh=[],Zh=[],$h=new Float32Array(16),Jh=new Float32Array(9),Kh=new Float32Array(4);function us(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Yh[s];if(r===void 0&&(r=new Float32Array(s),Yh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ao(i,e){let t=Zh[e];t===void 0&&(t=new Int32Array(e),Zh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;Kh.set(n),i.uniformMatrix2fv(this.addr,!1,Kh),It(t,n)}}function pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;Jh.set(n),i.uniformMatrix3fv(this.addr,!1,Jh),It(t,n)}}function mg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;$h.set(n),i.uniformMatrix4fv(this.addr,!1,$h),It(t,n)}}function gg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function oo(i){return i.version===0&&(i.compareFunction=Sl,i.needsUpdate=!0),i}function wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=oo(mu):r=pu,t.setTexture2D(e||r,s)}function Eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xu,s)}function Tg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=oo(gu):r=_u,t.setTextureCube(e||r,s)}function Ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||vu,s)}function Rg(i){switch(i){case 5126:return cg;case 35664:return hg;case 35665:return ug;case 35666:return dg;case 35674:return fg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return vg;case 35668:case 35672:return xg;case 35669:case 35673:return _g;case 5125:return yg;case 36294:return Mg;case 36295:return Sg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Ag}}function Cg(i,e){i.uniform1fv(this.addr,e)}function Pg(i,e){let t=us(e,this.size,2);i.uniform2fv(this.addr,t)}function Ig(i,e){let t=us(e,this.size,3);i.uniform3fv(this.addr,t)}function Lg(i,e){let t=us(e,this.size,4);i.uniform4fv(this.addr,t)}function Dg(i,e){let t=us(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ng(i,e){let t=us(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ug(i,e){let t=us(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fg(i,e){i.uniform1iv(this.addr,e)}function Og(i,e){i.uniform2iv(this.addr,e)}function Bg(i,e){i.uniform3iv(this.addr,e)}function zg(i,e){i.uniform4iv(this.addr,e)}function kg(i,e){i.uniform1uiv(this.addr,e)}function Hg(i,e){i.uniform2uiv(this.addr,e)}function Gg(i,e){i.uniform3uiv(this.addr,e)}function Vg(i,e){i.uniform4uiv(this.addr,e)}function Wg(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=oo(mu):a=pu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function qg(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||xu,r[a])}function Xg(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=oo(gu):a=_u;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Yg(i,e,t){let n=this.cache,s=e.length,r=ao(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||vu,r[a])}function Zg(i){switch(i){case 5126:return Cg;case 35664:return Pg;case 35665:return Ig;case 35666:return Lg;case 35674:return Dg;case 35675:return Ng;case 35676:return Ug;case 5124:case 35670:return Fg;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return zg;case 5125:return kg;case 36294:return Hg;case 36295:return Gg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return Yg}}var Ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rg(t.type)}},Bl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zg(t.type)}},zl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ul=/(\w+)(\])?(\[|\.)?/g;function Qh(i,e){i.seq.push(e),i.map[e.id]=e}function $g(i,e,t){let n=i.name,s=n.length;for(Ul.lastIndex=0;;){let r=Ul.exec(n),a=Ul.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Qh(t,l===void 0?new Ol(o,i,e):new Bl(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new zl(o),Qh(t,d)),t=d}}}var hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);$g(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function jh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Jg=37297,Kg=0;function Qg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var eu=new Xe;function jg(i){tt._getMatrix(eu,tt.workingColorSpace,i);let e=`mat3( ${eu.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Rs:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function tu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Qg(i.getShaderSource(e),o)}else return r}function e0(i,e){let t=jg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var t0={[rl]:"Linear",[al]:"Reinhard",[ol]:"Cineon",[ll]:"ACESFilmic",[hl]:"AgX",[ul]:"Neutral",[cl]:"Custom"};function n0(i,e){let t=t0[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var so=new ie;function i0(){tt.getLuminanceCoefficients(so);let i=so.x.toFixed(4),e=so.y.toFixed(4),t=so.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function r0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function a0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function sr(i){return i!==""}function nu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function iu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var o0=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(i){return i.replace(o0,l0)}function l0(i,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kl(t)}var c0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function su(i){return i.replace(c0,h0)}function h0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ru(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var u0={[Xs]:"SHADOWMAP_TYPE_PCF",[as]:"SHADOWMAP_TYPE_VSM"};function d0(i){return u0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var f0={[ls]:"ENVMAP_MODE_REFRACTION"};function p0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":f0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var m0={[sl]:"ENVMAP_BLENDING_MULTIPLY",[xh]:"ENVMAP_BLENDING_MIX",[_h]:"ENVMAP_BLENDING_ADD"};function g0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":m0[i.combine]||"ENVMAP_BLENDING_NONE"}function v0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=d0(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=p0(t),d=g0(t),h=s0(t),m=r0(r),v=s.createProgram(),M,p,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(sr).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(sr).join(`
`),p.length>0&&(p+=`
`)):(M=[ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),p=[ru(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rn?"#define TONE_MAPPING":"",t.toneMapping!==Rn?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Rn?n0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,e0("linearToOutputTexel",t.outputColorSpace),i0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sr).join(`
`)),a=kl(a),a=nu(a,t),a=iu(a,t),o=kl(o),o=nu(o,t),o=iu(o,t),a=su(a),o=su(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",t.glslVersion===bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=f+M+a,b=f+p+o,y=jh(s,s.VERTEX_SHADER,x),E=jh(s,s.FRAGMENT_SHADER,b);s.attachShader(v,y),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(y)||"",z=s.getShaderInfoLog(E)||"",A=U.trim(),C=N.trim(),L=z.trim(),B=!0,ee=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,y,E);else{let O=tu(s,y,"vertex"),X=tu(s,E,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+A+`
`+O+`
`+X)}else A!==""?We("WebGLProgram: Program Info Log:",A):(C===""||L==="")&&(ee=!1);ee&&(P.diagnostics={runnable:B,programLog:A,vertexShader:{log:C,prefix:M},fragmentShader:{log:L,prefix:p}})}s.deleteShader(y),s.deleteShader(E),g=new hs(s,v),S=a0(s,v)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(v,Jg)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=E,this}var x0=0,Hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gl(e),t.set(e,n)),n}},Gl=class{constructor(e){this.id=x0++,this.code=e,this.usedTimes=0}};function _0(i){return i===li||i===er||i===tr}function y0(i,e,t,n,s,r){let a=new Is,o=new Hl,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return c.add(g),g===0?"uv":`uv${g}`}function v(g,S,F,P,U,N){let z=P.fog,A=U.geometry,C=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,L=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=e.get(g.envMap||C,L),ee=h[g.type],O=n.precision;g.precision!==null&&(O=n.getMaxPrecision(g.precision),O!==g.precision&&We("WebGLProgram.getParameters:",g.precision,"not supported, using",O,"instead."));let X=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,V=X!==void 0?X.length:0,j=0;A.morphAttributes.position!==void 0&&(j=1),A.morphAttributes.normal!==void 0&&(j=2),A.morphAttributes.color!==void 0&&(j=3);let fe,Z,le,oe;if(ee){let Le=Pn[ee];fe=Le.vertexShader,Z=Le.fragmentShader}else{fe=g.vertexShader,Z=g.fragmentShader;let Le=o.getVertexShaderStage(g),ht=o.getFragmentShaderStage(g);o.update(g,Le,ht),le=Le.id,oe=ht.id}let ye=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),Re=U.isInstancedMesh===!0,G=U.isBatchedMesh===!0,he=!!g.map,Ae=!!g.matcap,q=!!B,ue=q&&B.isPMREMTexture===!0,Me=!!g.aoMap,we=!!g.lightMap,Ie=!!g.bumpMap&&g.wireframe===!1,be=!!g.normalMap,Ze=!!g.displacementMap,Ge=!!g.emissiveMap,Ve=!!g.metalnessMap,ut=!!g.roughnessMap,Et=g.anisotropy>0,H=g.clearcoat>0,kt=g.diffuseRoughness>0,rt=g.dispersion>0,lt=g.retroreflectivity>0,Y=g.iridescence>0,Se=g.sheen>0,de=g.transmission>0,pe=Et&&!!g.anisotropyMap,R=H&&!!g.clearcoatMap,_=H&&!!g.clearcoatNormalMap,D=H&&!!g.clearcoatRoughnessMap,W=kt&&!!g.diffuseRoughnessMap,Q=Y&&!!g.iridescenceMap,ae=Y&&!!g.iridescenceThicknessMap,me=Se&&!!g.sheenColorMap,te=Se&&!!g.sheenRoughnessMap,se=!!g.specularMap,ve=!!g.specularColorMap,I=!!g.specularIntensityMap,re=de&&!!g.transmissionMap,$=de&&!!g.thicknessMap,xe=!!g.gradientMap,_e=!!g.alphaMap,Ee=g.alphaTest>0,ze=!!g.alphaHash,$e=!!g.extensions,ge=Rn;g.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(ge=i.toneMapping);let He=ue?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Je={shaderID:ee,shaderType:g.type,shaderName:g.name,vertexShader:fe,fragmentShader:Z,defines:g.defines,customVertexShaderID:le,customFragmentShaderID:oe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:O,batching:G,batchingColor:G&&U._colorsTexture!==null,instancing:Re,instancingColor:Re&&U.instanceColor!==null,instancingMorph:Re&&U.morphTexture!==null,outputColorSpace:ye===null?i.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:he,matcap:Ae,envMap:q,envMapMode:q&&B.mapping,envMapPMREM:ue,envMapMaxLod:ue?He.length-1:null,envMapSize:ue?He[0].width:null,aoMap:Me,lightMap:we,bumpMap:Ie,normalMap:be,displacementMap:Ze,emissiveMap:Ge,normalMapObjectSpace:be&&g.normalMapType===Sh,normalMapTangentSpace:be&&g.normalMapType===_l,packedNormalMap:be&&g.normalMapType===_l&&_0(g.normalMap.format),metalnessMap:Ve,roughnessMap:ut,anisotropy:Et,anisotropyMap:pe,clearcoat:H,clearcoatMap:R,clearcoatNormalMap:_,clearcoatRoughnessMap:D,diffuseRoughness:kt,diffuseRoughnessMap:W,dispersion:rt,retroreflection:lt,iridescence:Y,iridescenceMap:Q,iridescenceThicknessMap:ae,sheen:Se,sheenColorMap:me,sheenRoughnessMap:te,specularMap:se,specularColorMap:ve,specularIntensityMap:I,transmission:de,transmissionMap:re,thicknessMap:$,gradientMap:xe,opaque:g.transparent===!1&&g.blending===os&&g.alphaToCoverage===!1,alphaMap:_e,alphaTest:Ee,alphaHash:ze,combine:g.combine,mapUv:he&&m(g.map.channel),aoMapUv:Me&&m(g.aoMap.channel),lightMapUv:we&&m(g.lightMap.channel),bumpMapUv:Ie&&m(g.bumpMap.channel),normalMapUv:be&&m(g.normalMap.channel),displacementMapUv:Ze&&m(g.displacementMap.channel),emissiveMapUv:Ge&&m(g.emissiveMap.channel),metalnessMapUv:Ve&&m(g.metalnessMap.channel),roughnessMapUv:ut&&m(g.roughnessMap.channel),anisotropyMapUv:pe&&m(g.anisotropyMap.channel),clearcoatMapUv:R&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:_&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:W&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:me&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:te&&m(g.sheenRoughnessMap.channel),specularMapUv:se&&m(g.specularMap.channel),specularColorMapUv:ve&&m(g.specularColorMap.channel),specularIntensityMapUv:I&&m(g.specularIntensityMap.channel),transmissionMapUv:re&&m(g.transmissionMap.channel),thicknessMapUv:$&&m(g.thicknessMap.channel),alphaMapUv:_e&&m(g.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(be||Et),vertexNormals:!!A.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!A.attributes.uv&&(he||_e),fog:!!z,useFog:g.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||A.attributes.normal===void 0&&be===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:j,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:he&&g.map.isVideoTexture===!0&&tt.getTransfer(g.map.colorSpace)===ct,decodeVideoTextureEmissive:Ge&&g.emissiveMap.isVideoTexture===!0&&tt.getTransfer(g.emissiveMap.colorSpace)===ct,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===mn,flipSided:g.side===Qt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:$e&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&g.extensions.multiDraw===!0||G)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function M(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let F in g.defines)S.push(F),S.push(g.defines[F]);return g.isRawShaderMaterial===!1&&(p(S,g),f(S,g),S.push(i.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function p(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function f(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function x(g){let S=h[g.type],F;if(S){let P=Pn[S];F=kh.clone(P.uniforms)}else F=g.uniforms;return F}function b(g,S){let F=u.get(S);return F!==void 0?++F.usedTimes:(F=new v0(i,S,g,s),l.push(F),u.set(S,F)),F}function y(g){if(--g.usedTimes===0){let S=l.indexOf(g);l[S]=l[l.length-1],l.pop(),u.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:M,getUniforms:x,acquireProgram:b,releaseProgram:y,releaseShaderCache:E,programs:l,dispose:T}}function M0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function S0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function au(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ou(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,v,M,p,f){let x=i[e];return x===void 0?(x={id:h.id,object:h,geometry:m,material:v,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:p,group:f},i[e]=x):(x.id=h.id,x.object=h,x.geometry=m,x.material=v,x.materialVariant=a(h),x.groupOrder=M,x.renderOrder=h.renderOrder,x.z=p,x.group=f),e++,x}function c(h,m,v,M,p,f,x){x.reversedDepth===!0&&(p=-p);let b=o(h,m,v,M,p,f);v.transmission>0?n.push(b):v.transparent===!0?s.push(b):t.push(b)}function l(h,m,v,M,p,f){let x=o(h,m,v,M,p,f);v.transmission>0?n.unshift(x):v.transparent===!0?s.unshift(x):t.unshift(x)}function u(h,m){t.length>1&&t.sort(h||S0),n.length>1&&n.sort(m||au),s.length>1&&s.sort(m||au)}function d(){for(let h=e,m=i.length;h<m;h++){let v=i[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function b0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ou,i.set(n,[a])):s>=r.length?(a=new ou,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function w0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ie,color:new Qe};break;case"SpotLight":t={position:new ie,direction:new ie,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ie,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ie,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new ie,halfWidth:new ie,halfHeight:new ie};break}return i[e.id]=t,t}}}function E0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var T0=0;function A0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function R0(i){let e=new w0,t=E0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new ie);let s=new ie,r=new bt,a=new bt;function o(l){let u=0,d=0,h=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let m=0,v=0,M=0,p=0,f=0,x=0,b=0,y=0,E=0,T=0,g=0,S=0,F=0,P=0;l.sort(A0);for(let N=0,z=l.length;N<z;N++){let A=l[N],C=A.color,L=A.intensity,B=A.distance,ee=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===li?ee=A.shadow.map.texture:ee=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=C.r*L,d+=C.g*L,h+=C.b*L;else if(A.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(A.sh.coefficients[O],L);P++}else if(A.isSunLight){let O=e.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let X=A.shadow,V=t.get(A);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[v]=V,n.sunShadowMap[v]=ee;let j=X.getViewportCount();for(let fe=0;fe<j;fe++)n.sunShadowMatrix[M+fe]=X.getMatrix(fe),n.sunShadowCascade[M+fe]=X._cascadeData[fe];M+=j,v++}n.sun[m]=O,m++}else if(A.isDirectionalLight){let O=e.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let X=A.shadow,V=t.get(A);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=ee,n.directionalShadowMatrix[p]=A.shadow.matrix,E++}n.directional[p]=O,p++}else if(A.isSpotLight){let O=e.get(A);O.position.setFromMatrixPosition(A.matrixWorld),O.color.copy(C).multiplyScalar(L),O.distance=B,O.coneCos=Math.cos(A.angle),O.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),O.decay=A.decay,n.spot[x]=O;let X=A.shadow;if(A.map&&(n.spotLightMap[S]=A.map,S++,X.updateMatrices(A),A.castShadow&&F++),n.spotLightMatrix[x]=X.matrix,A.castShadow){let V=t.get(A);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=ee,g++}x++}else if(A.isRectAreaLight){let O=e.get(A);O.color.copy(C).multiplyScalar(L),O.halfWidth.set(A.width*.5,0,0),O.halfHeight.set(0,A.height*.5,0),n.rectArea[b]=O,b++}else if(A.isPointLight){let O=e.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),O.distance=A.distance,O.decay=A.decay,A.castShadow){let X=A.shadow,V=t.get(A);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,V.shadowCameraNear=X.camera.near,V.shadowCameraFar=X.camera.far,n.pointShadow[f]=V,n.pointShadowMap[f]=ee,n.pointShadowMatrix[f]=A.shadow.matrix,T++}n.point[f]=O,f++}else if(A.isHemisphereLight){let O=e.get(A);O.skyColor.copy(A.color).multiplyScalar(L),O.groundColor.copy(A.groundColor).multiplyScalar(L),n.hemi[y]=O,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let U=n.hash;(U.sunLength!==m||U.directionalLength!==p||U.pointLength!==f||U.spotLength!==x||U.rectAreaLength!==b||U.hemiLength!==y||U.numSunShadows!==v||U.numDirectionalShadows!==E||U.numPointShadows!==T||U.numSpotShadows!==g||U.numSpotMaps!==S||U.numLightProbes!==P)&&(n.sun.length=m,n.directional.length=p,n.spot.length=x,n.rectArea.length=b,n.point.length=f,n.hemi.length=y,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-F,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=P,U.sunLength=m,U.directionalLength=p,U.pointLength=f,U.spotLength=x,U.rectAreaLength=b,U.hemiLength=y,U.numSunShadows=v,U.numDirectionalShadows=E,U.numPointShadows=T,U.numSpotShadows=g,U.numSpotMaps=S,U.numLightProbes=P,n.version=T0++)}function c(l,u){let d=0,h=0,m=0,v=0,M=0,p=0,f=u.matrixWorldInverse;for(let x=0,b=l.length;x<b;x++){let y=l[x];if(y.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(f),d++}else if(y.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),h++}else if(y.isSpotLight){let E=n.spot[v];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),v++}else if(y.isRectAreaLight){let E=n.rectArea[M];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(y.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),M++}else if(y.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(f),m++}else if(y.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(f),p++}}}return{setup:o,setupView:c,state:n}}function lu(i){let e=new R0(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function C0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new lu(i),e.set(s,[o])):r>=a.length?(o=new lu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var P0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I0=`uniform sampler2D shadow_pass;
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
}`,L0=[new ie(1,0,0),new ie(-1,0,0),new ie(0,1,0),new ie(0,-1,0),new ie(0,0,1),new ie(0,0,-1)],D0=[new ie(0,-1,0),new ie(0,-1,0),new ie(0,0,1),new ie(0,0,-1),new ie(0,-1,0),new ie(0,-1,0)],cu=new bt,ir=new ie,Fl=new ie;function N0(i,e,t){let n=new wi,s=new Te,r=new Te,a=new it,o=new sa,c=new ra,l={},u=t.maxTextureSize,d={[oi]:Qt,[Qt]:oi,[mn]:mn},h=new pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:P0,fragmentShader:I0}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let v=new Kt;v.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new _t(v,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xs;let f=this.type;this.render=function(T,g,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===jc&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xs);let F=i.getRenderTarget(),P=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ai),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=f!==this.type;z&&g.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(C=>C.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,C=T.length;A<C;A++){let L=T[A],B=L.shadow;if(B===void 0){We("WebGLShadowMap:",L,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ee=B.getFrameExtents();s.multiply(ee),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,B.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=O,B.map===null||z===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===as){if(L.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new yt(s.x,s.y,{format:li,type:tn,minFilter:dt,magFilter:dt,generateMipmaps:!1}),B.map.texture.name=L.name+".shadowMap",B.map.depthTexture=new Hn(s.x,s.y,bn),B.map.depthTexture.name=L.name+".shadowMapDepth",B.map.depthTexture.format=zn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ot,B.map.depthTexture.magFilter=Ot}else L.isPointLight?(B.map=new rr(s.x),B.map.depthTexture=new Bs(s.x,Sn)):(B.map=new yt(s.x,s.y),B.map.depthTexture=new Hn(s.x,s.y,Sn)),B.map.depthTexture.name=L.name+".shadowMap",B.map.depthTexture.format=zn,this.type===Xs?(B.map.depthTexture.compareFunction=O?Ml:yl,B.map.depthTexture.minFilter=dt,B.map.depthTexture.magFilter=dt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ot,B.map.depthTexture.magFilter=Ot);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let X=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();L.isPointLight!==!0&&B.updateMatrices(L,S);let V=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let j=0;j<X;j++){let fe=B.getCamera(j);if(L.isPointLight){let Z=B.camera,le=B.matrix,oe=L.distance||Z.far;oe!==Z.far&&(Z.far=oe,Z.updateProjectionMatrix()),ir.setFromMatrixPosition(L.matrixWorld),Z.position.copy(ir),Fl.copy(Z.position),Fl.add(L0[j]),Z.up.copy(D0[j]),Z.lookAt(Fl),Z.updateMatrixWorld(),le.makeTranslation(-ir.x,-ir.y,-ir.z),cu.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(cu,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,j),i.clear();else{j===0&&(i.setRenderTarget(B.map),i.clear());let Z=B.getViewport(j);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(a)}n=B.getFrustum(j),y(g,S,fe,L,V,this.type)}B.isPointLightShadow!==!0&&this.type===as&&x(B,S),B.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(F,P,U)};function x(T,g){let S=e.update(M);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new yt(s.x,s.y,{format:li,type:tn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,S,h,M,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,S,m,M,null)}function b(T,g,S,F){let P=null,U=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)P=U;else if(P=S.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let N=P.uuid,z=g.uuid,A=l[N];A===void 0&&(A={},l[N]=A);let C=A[z];C===void 0&&(C=P.clone(),A[z]=C,g.addEventListener("dispose",E)),P=C}if(P.visible=g.visible,P.wireframe=g.wireframe,F===as?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:d[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let N=i.properties.get(P);N.light=S}return P}function y(T,g,S,F,P,U){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===as)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let A=e.update(T),C=T.material;if(Array.isArray(C)){let L=A.groups;for(let B=0,ee=L.length;B<ee;B++){let O=L[B],X=C[O.materialIndex];if(X&&X.visible){let V=b(T,X,F,U);T.onBeforeShadow(i,T,g,S,A,V,O),i.renderBufferDirect(S,null,A,V,T,O),T.onAfterShadow(i,T,g,S,A,V,O)}}}else if(C.visible){let L=b(T,C,F,U);T.onBeforeShadow(i,T,g,S,A,L,null),i.renderBufferDirect(S,null,A,L,T,null),T.onAfterShadow(i,T,g,S,A,L,null)}}let z=T.children;for(let A=0,C=z.length;A<C;A++)y(z[A],g,S,F,P,U)}function E(T){T.target.removeEventListener("dispose",E);for(let S in l){let F=l[S],P=T.target.uuid;P in F&&(F[P].dispose(),delete F[P])}}}function U0(i,e){function t(){let I=!1,re=new it,$=null,xe=new it(0,0,0,0);return{setMask:function(_e){$!==_e&&!I&&(i.colorMask(_e,_e,_e,_e),$=_e)},setLocked:function(_e){I=_e},setClear:function(_e,Ee,ze,$e,ge){ge===!0&&(_e*=$e,Ee*=$e,ze*=$e),re.set(_e,Ee,ze,$e),xe.equals(re)===!1&&(i.clearColor(_e,Ee,ze,$e),xe.copy(re))},reset:function(){I=!1,$=null,xe.set(-1,0,0,0)}}}function n(){let I=!1,re=!1,$=null,xe=null,_e=null;return{setReversed:function(Ee){if(re!==Ee){let ze=e.get("EXT_clip_control");Ee?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),re=Ee;let $e=_e;_e=null,this.setClear($e)}},getReversed:function(){return re},setTest:function(Ee){Ee?ce(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(Ee){$!==Ee&&!I&&(i.depthMask(Ee),$=Ee)},setFunc:function(Ee){if(re&&(Ee=Dh[Ee]),xe!==Ee){switch(Ee){case Gr:i.depthFunc(i.NEVER);break;case Vr:i.depthFunc(i.ALWAYS);break;case Wr:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case qr:i.depthFunc(i.EQUAL);break;case Xr:i.depthFunc(i.GEQUAL);break;case Yr:i.depthFunc(i.GREATER);break;case Zr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=Ee}},setLocked:function(Ee){I=Ee},setClear:function(Ee){_e!==Ee&&(_e=Ee,re&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){I=!1,$=null,xe=null,_e=null,re=!1}}}function s(){let I=!1,re=null,$=null,xe=null,_e=null,Ee=null,ze=null,$e=null,ge=null;return{setTest:function(He){I||(He?ce(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(He){re!==He&&!I&&(i.stencilMask(He),re=He)},setFunc:function(He,Je,Le){($!==He||xe!==Je||_e!==Le)&&(i.stencilFunc(He,Je,Le),$=He,xe=Je,_e=Le)},setOp:function(He,Je,Le){(Ee!==He||ze!==Je||$e!==Le)&&(i.stencilOp(He,Je,Le),Ee=He,ze=Je,$e=Le)},setLocked:function(He){I=He},setClear:function(He){ge!==He&&(i.clearStencil(He),ge=He)},reset:function(){I=!1,re=null,$=null,xe=null,_e=null,Ee=null,ze=null,$e=null,ge=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},d={},h={},m=new WeakMap,v=[],M=null,p=!1,f=null,x=null,b=null,y=null,E=null,T=null,g=null,S=new Qe(0,0,0),F=0,P=!1,U=null,N=null,z=null,A=null,C=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ee=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=ee>=1):O.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=ee>=2);let X=null,V={},j=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),Z=new it().fromArray(j),le=new it().fromArray(fe);function oe(I,re,$,xe){let _e=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(I,Ee),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<$;ze++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(re+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return Ee}let ye={};ye[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc($i),Ie(!1),be(jo),ce(i.CULL_FACE),Me(Ai);function ce(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function Re(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function G(I,re){return h[I]!==re?(i.bindFramebuffer(I,re),h[I]=re,I===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=re),I===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=re),!0):!1}function he(I,re){let $=v,xe=!1;if(I){$=m.get(re),$===void 0&&($=[],m.set(re,$));let _e=I.textures;if($.length!==_e.length||$[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,ze=_e.length;Ee<ze;Ee++)$[Ee]=i.COLOR_ATTACHMENT0+Ee;$.length=_e.length,xe=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,xe=!0);xe&&i.drawBuffers($)}function Ae(I){return M!==I?(i.useProgram(I),M=I,!0):!1}let q={[Ri]:i.FUNC_ADD,[th]:i.FUNC_SUBTRACT,[nh]:i.FUNC_REVERSE_SUBTRACT};q[ih]=i.MIN,q[sh]=i.MAX;let ue={[rh]:i.ZERO,[ah]:i.ONE,[oh]:i.SRC_COLOR,[nl]:i.SRC_ALPHA,[fh]:i.SRC_ALPHA_SATURATE,[uh]:i.DST_COLOR,[ch]:i.DST_ALPHA,[lh]:i.ONE_MINUS_SRC_COLOR,[il]:i.ONE_MINUS_SRC_ALPHA,[dh]:i.ONE_MINUS_DST_COLOR,[hh]:i.ONE_MINUS_DST_ALPHA,[ph]:i.CONSTANT_COLOR,[mh]:i.ONE_MINUS_CONSTANT_COLOR,[gh]:i.CONSTANT_ALPHA,[vh]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(I,re,$,xe,_e,Ee,ze,$e,ge,He){if(I===Ai){p===!0&&(Re(i.BLEND),p=!1);return}if(p===!1&&(ce(i.BLEND),p=!0),I!==eh){if(I!==f||He!==P){if((x!==Ri||E!==Ri)&&(i.blendEquation(i.FUNC_ADD),x=Ri,E=Ri),He)switch(I){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ys:i.blendFunc(i.ONE,i.ONE);break;case el:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qe("WebGLState: Invalid blending: ",I);break}else switch(I){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case el:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tl:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",I);break}b=null,y=null,T=null,g=null,S.set(0,0,0),F=0,f=I,P=He}return}_e=_e||re,Ee=Ee||$,ze=ze||xe,(re!==x||_e!==E)&&(i.blendEquationSeparate(q[re],q[_e]),x=re,E=_e),($!==b||xe!==y||Ee!==T||ze!==g)&&(i.blendFuncSeparate(ue[$],ue[xe],ue[Ee],ue[ze]),b=$,y=xe,T=Ee,g=ze),($e.equals(S)===!1||ge!==F)&&(i.blendColor($e.r,$e.g,$e.b,ge),S.copy($e),F=ge),f=I,P=!1}function we(I,re){I.side===mn?Re(i.CULL_FACE):ce(i.CULL_FACE);let $=I.side===Qt;re&&($=!$),Ie($),I.blending===os&&I.transparent===!1?Me(Ai):Me(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let xe=I.stencilWrite;o.setTest(xe),xe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ge(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(I){U!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),U=I)}function be(I){I!==Kc?(ce(i.CULL_FACE),I!==N&&(I===jo?i.cullFace(i.BACK):I===Qc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),N=I}function Ze(I){I!==z&&(B&&i.lineWidth(I),z=I)}function Ge(I,re,$){I?(ce(i.POLYGON_OFFSET_FILL),(A!==re||C!==$)&&(A=re,C=$,a.getReversed()&&(re=-re,$=-$),i.polygonOffset(re,$))):Re(i.POLYGON_OFFSET_FILL)}function Ve(I){I?ce(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function ut(I){I===void 0&&(I=i.TEXTURE0+L-1),X!==I&&(i.activeTexture(I),X=I)}function Et(I,re,$){$===void 0&&(X===null?$=i.TEXTURE0+L-1:$=X);let xe=V[$];xe===void 0&&(xe={type:void 0,texture:void 0},V[$]=xe),(xe.type!==I||xe.texture!==re)&&(X!==$&&(i.activeTexture($),X=$),i.bindTexture(I,re||ye[I]),xe.type=I,xe.texture=re)}function H(){let I=V[X];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function kt(){try{i.compressedTexImage2D(...arguments)}catch(I){qe("WebGLState:",I)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(I){qe("WebGLState:",I)}}function lt(){try{i.texSubImage2D(...arguments)}catch(I){qe("WebGLState:",I)}}function Y(){try{i.texSubImage3D(...arguments)}catch(I){qe("WebGLState:",I)}}function Se(){try{i.compressedTexSubImage2D(...arguments)}catch(I){qe("WebGLState:",I)}}function de(){try{i.compressedTexSubImage3D(...arguments)}catch(I){qe("WebGLState:",I)}}function pe(){try{i.texStorage2D(...arguments)}catch(I){qe("WebGLState:",I)}}function R(){try{i.texStorage3D(...arguments)}catch(I){qe("WebGLState:",I)}}function _(){try{i.texImage2D(...arguments)}catch(I){qe("WebGLState:",I)}}function D(){try{i.texImage3D(...arguments)}catch(I){qe("WebGLState:",I)}}function W(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function Q(I,re){d[I]!==re&&(i.pixelStorei(I,re),d[I]=re)}function ae(I){Z.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function me(I){le.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),le.copy(I))}function te(I,re){let $=l.get(re);$===void 0&&($=new WeakMap,l.set(re,$));let xe=$.get(I);xe===void 0&&(xe=i.getUniformBlockIndex(re,I.name),i.uniformBlockBinding(re,xe,xe),$.set(I,xe))}function se(I,re,$){let _e=l.get(re).get(I);c[_e]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,_e,$),c[_e]=$)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},X=null,V={},h={},c={},m=new WeakMap,v=[],M=null,p=!1,f=null,x=null,b=null,y=null,E=null,T=null,g=null,S=new Qe(0,0,0),F=0,P=!1,U=null,N=null,z=null,A=null,C=null,Z.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Re,bindFramebuffer:G,drawBuffers:he,useProgram:Ae,setBlending:Me,setMaterial:we,setFlipSided:Ie,setCullFace:be,setLineWidth:Ze,setPolygonOffset:Ge,setScissorTest:Ve,activeTexture:ut,bindTexture:Et,unbindTexture:H,compressedTexImage2D:kt,compressedTexImage3D:rt,texImage2D:_,texImage3D:D,pixelStorei:Q,getParameter:W,updateUBOMapping:te,uniformBlockBinding:se,texStorage2D:pe,texStorage3D:R,texSubImage2D:lt,texSubImage3D:Y,compressedTexSubImage2D:Se,compressedTexSubImage3D:de,scissor:ae,viewport:me,reset:ve}}function F0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Te,u=new WeakMap,d=new Set,h,m=new WeakMap,v=new Set,M=new FinalizationRegistry(R=>v.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,_){return p?new OffscreenCanvas(R,_):Ji("canvas")}function x(R,_,D){let W=1,Q=pe(R);if((Q.width>D||Q.height>D)&&(W=D/Math.max(Q.width,Q.height)),W<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ae=Math.floor(W*Q.width),me=Math.floor(W*Q.height);h===void 0&&(h=f(ae,me));let te=_?f(ae,me):h;return te.width=ae,te.height=me,te.getContext("2d").drawImage(R,0,0,ae,me),We("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ae+"x"+me+")."),te}else return"data"in R&&We("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function b(R){return R.generateMipmaps}function y(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,_,D,W,Q,ae=!1){if(R!==null){if(i[R]!==void 0)return i[R];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let me;W&&(me=e.get("EXT_texture_norm16"),me||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=_;if(_===i.RED&&(D===i.FLOAT&&(te=i.R32F),D===i.HALF_FLOAT&&(te=i.R16F),D===i.UNSIGNED_BYTE&&(te=i.R8),D===i.UNSIGNED_SHORT&&me&&(te=me.R16_EXT),D===i.SHORT&&me&&(te=me.R16_SNORM_EXT)),_===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(te=i.R8UI),D===i.UNSIGNED_SHORT&&(te=i.R16UI),D===i.UNSIGNED_INT&&(te=i.R32UI),D===i.BYTE&&(te=i.R8I),D===i.SHORT&&(te=i.R16I),D===i.INT&&(te=i.R32I)),_===i.RG&&(D===i.FLOAT&&(te=i.RG32F),D===i.HALF_FLOAT&&(te=i.RG16F),D===i.UNSIGNED_BYTE&&(te=i.RG8),D===i.UNSIGNED_SHORT&&me&&(te=me.RG16_EXT),D===i.SHORT&&me&&(te=me.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(te=i.RG8UI),D===i.UNSIGNED_SHORT&&(te=i.RG16UI),D===i.UNSIGNED_INT&&(te=i.RG32UI),D===i.BYTE&&(te=i.RG8I),D===i.SHORT&&(te=i.RG16I),D===i.INT&&(te=i.RG32I)),_===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(te=i.RGB8UI),D===i.UNSIGNED_SHORT&&(te=i.RGB16UI),D===i.UNSIGNED_INT&&(te=i.RGB32UI),D===i.BYTE&&(te=i.RGB8I),D===i.SHORT&&(te=i.RGB16I),D===i.INT&&(te=i.RGB32I)),_===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),D===i.UNSIGNED_INT&&(te=i.RGBA32UI),D===i.BYTE&&(te=i.RGBA8I),D===i.SHORT&&(te=i.RGBA16I),D===i.INT&&(te=i.RGBA32I)),_===i.RGB&&(D===i.UNSIGNED_SHORT&&me&&(te=me.RGB16_EXT),D===i.SHORT&&me&&(te=me.RGB16_SNORM_EXT),D===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),_===i.RGBA){let se=ae?Rs:tt.getTransfer(Q);D===i.FLOAT&&(te=i.RGBA32F),D===i.HALF_FLOAT&&(te=i.RGBA16F),D===i.UNSIGNED_BYTE&&(te=se===ct?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT&&me&&(te=me.RGBA16_EXT),D===i.SHORT&&me&&(te=me.RGBA16_SNORM_EXT),D===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function g(R,_){let D;return R?_===null||_===Sn||_===Pi?D=i.DEPTH24_STENCIL8:_===bn?D=i.DEPTH32F_STENCIL8:_===cs&&(D=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Sn||_===Pi?D=i.DEPTH_COMPONENT24:_===bn?D=i.DEPTH_COMPONENT32F:_===cs&&(D=i.DEPTH_COMPONENT16),D}function S(R,_){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ot&&R.minFilter!==dt?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function F(R){let _=new WeakRef(R);n.get(R).__ref=_,v.add(_),M.register(R,_,_)}function P(R){let _=n.get(R).__ref;_!==void 0&&(v.delete(_),M.unregister(_))}function U(R){z(R.target)}function N(R){A(R.target)}function z(R){R.removeEventListener("dispose",U),P(R),L(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function A(R){R.removeEventListener("dispose",N),P(R),ee(R)}function C(){for(let R of v){let _=R.deref();_!==void 0&&(_.isRenderTarget===!0?A(_):z(_))}v.clear(),d.clear()}function L(R){let _=n.get(R);if(_.__webglInit===void 0)return;let D=R.source,W=m.get(D);if(W){let Q=W[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(R),Object.keys(W).length===0&&m.delete(D)}n.remove(R)}function B(R){let _=n.get(R);i.deleteTexture(_.__webglTexture);let D=R.source,W=m.get(D);delete W[_.__cacheKey],a.memory.textures--}function ee(R){let _=n.get(R);_.__depthDisposeCallback&&_.__depthDisposeCallback();let D=R.depthTexture;if(D&&D.renderTarget===R&&z(D),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(_.__webglFramebuffer[Q]))for(let ae=0;ae<_.__webglFramebuffer[Q].length;ae++)i.deleteFramebuffer(_.__webglFramebuffer[Q][ae]);else i.deleteFramebuffer(_.__webglFramebuffer[Q]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Q])}else{if(Array.isArray(_.__webglFramebuffer))for(let Q=0;Q<_.__webglFramebuffer.length;Q++)i.deleteFramebuffer(_.__webglFramebuffer[Q]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Q=0;Q<_.__webglColorRenderbuffer.length;Q++)_.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Q]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let W=R.textures;for(let Q=0,ae=W.length;Q<ae;Q++){let me=n.get(W[Q]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(W[Q])}n.remove(R)}let O=0;function X(){O=0}function V(){return O}function j(R){O=R}function fe(){let R=O;return R>=s.maxTextures&&We("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,R}function Z(R){let _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.mipmapsAutoUpdate),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function le(R,_){let D=n.get(R);if(R.isVideoTexture&&Se(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&D.__version!==R.version){let W=R.image;if(W===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{we(D,R,_);return}}else R.isExternalTexture&&(D.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+_)}function oe(R,_){let D=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&D.__version!==R.version){we(D,R,_);return}else R.isExternalTexture&&(D.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+_)}function ye(R,_){let D=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&D.__version!==R.version){we(D,R,_);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+_)}function ce(R,_){let D=n.get(R);if(R.version>0&&D.__version!==R.version){Ie(D,R,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+_)}let Re={[Bn]:i.REPEAT,[dn]:i.CLAMP_TO_EDGE,[ei]:i.MIRRORED_REPEAT},G={[Ot]:i.NEAREST,[yh]:i.NEAREST_MIPMAP_NEAREST,[Zs]:i.NEAREST_MIPMAP_LINEAR,[dt]:i.LINEAR,[ya]:i.LINEAR_MIPMAP_NEAREST,[zt]:i.LINEAR_MIPMAP_LINEAR},he={[wh]:i.NEVER,[Sl]:i.ALWAYS,[Eh]:i.LESS,[yl]:i.LEQUAL,[Th]:i.EQUAL,[Ml]:i.GEQUAL,[Ah]:i.GREATER,[Rh]:i.NOTEQUAL};function Ae(R,_){if(_.type===bn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===dt||_.magFilter===ya||_.magFilter===Zs||_.magFilter===zt||_.minFilter===dt||_.minFilter===ya||_.minFilter===Zs||_.minFilter===zt)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Re[_.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Re[_.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Re[_.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,G[_.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,G[_.minFilter]),_.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,he[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ot||_.minFilter!==Zs&&_.minFilter!==zt||_.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function q(R,_){let D=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",U),F(_));let W=_.source,Q=m.get(W);Q===void 0&&(Q={},m.set(W,Q));let ae=Z(_);if(ae!==R.__cacheKey){Q[ae]===void 0&&(Q[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),Q[ae].usedTimes++;let me=Q[R.__cacheKey];me!==void 0&&(Q[R.__cacheKey].usedTimes--,me.usedTimes===0&&B(_)),R.__cacheKey=ae,R.__webglTexture=Q[ae].texture}return D}function ue(R,_,D){return Math.floor(Math.floor(R/D)/_)}function Me(R,_,D,W){let ae=R.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,D,W,_.data);else{ae.sort((I,re)=>I.start-re.start);let me=0;for(let I=1;I<ae.length;I++){let re=ae[me],$=ae[I],xe=re.start+re.count,_e=ue($.start,_.width,4),Ee=ue(re.start,_.width,4);$.start<=xe+1&&_e===Ee&&ue($.start+$.count-1,_.width,4)===_e?re.count=Math.max(re.count,$.start+$.count-re.start):(++me,ae[me]=$)}ae.length=me+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let I=0,re=ae.length;I<re;I++){let $=ae[I],xe=Math.floor($.start/4),_e=Math.ceil($.count/4),Ee=xe%_.width,ze=Math.floor(xe/_.width),$e=_e,ge=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(i.TEXTURE_2D,0,Ee,ze,$e,ge,D,W,_.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function we(R,_,D){let W=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(W=i.TEXTURE_3D);let Q=q(R,_),ae=_.source;t.bindTexture(W,R.__webglTexture,i.TEXTURE0+D);let me=n.get(ae);if(ae.version!==me.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+D),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ge=tt.getPrimaries(tt.workingColorSpace),He=_.colorSpace===Rt?null:tt.getPrimaries(_.colorSpace),Je=_.colorSpace===Rt||ge===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let se=x(_.image,!1,s.maxTextureSize);se=de(_,se);let ve=r.convert(_.format,_.colorSpace),I=r.convert(_.type),re=T(_.internalFormat,ve,I,_.normalized,_.colorSpace,_.isVideoTexture);Ae(W,_);let $,xe=_.mipmaps,_e=_.isVideoTexture!==!0,Ee=me.__version===void 0||Q===!0,ze=ae.dataReady,$e=S(_,se);if(_.isDepthTexture)re=g(_.format===Gn,_.type),Ee&&(_e?t.texStorage2D(i.TEXTURE_2D,1,re,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,re,se.width,se.height,0,ve,I,null));else if(_.isDataTexture)if(xe.length>0){_e&&Ee&&t.texStorage2D(i.TEXTURE_2D,$e,re,xe[0].width,xe[0].height);for(let ge=0,He=xe.length;ge<He;ge++)$=xe[ge],_e?ze&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,$.width,$.height,ve,I,$.data):t.texImage2D(i.TEXTURE_2D,ge,re,$.width,$.height,0,ve,I,$.data);_.generateMipmaps=!1}else _e?(Ee&&t.texStorage2D(i.TEXTURE_2D,$e,re,se.width,se.height),ze&&Me(_,se,ve,I)):t.texImage2D(i.TEXTURE_2D,0,re,se.width,se.height,0,ve,I,se.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){_e&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,re,xe[0].width,xe[0].height,se.depth);for(let ge=0,He=xe.length;ge<He;ge++)if($=xe[ge],_.format!==wn)if(ve!==null)if(_e){if(ze)if(_.layerUpdates.size>0){let Je=Cl($.width,$.height,_.format,_.type);for(let Le of _.layerUpdates){let ht=$.data.subarray(Le*Je/$.data.BYTES_PER_ELEMENT,(Le+1)*Je/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Le,$.width,$.height,1,ve,ht)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,$.width,$.height,se.depth,ve,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,re,$.width,$.height,se.depth,0,$.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,$.width,$.height,se.depth,ve,I,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,re,$.width,$.height,se.depth,0,ve,I,$.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{_e&&Ee&&t.texStorage2D(i.TEXTURE_2D,$e,re,xe[0].width,xe[0].height);for(let ge=0,He=xe.length;ge<He;ge++)$=xe[ge],_.format!==wn?ve!==null?_e?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,$.width,$.height,ve,$.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,re,$.width,$.height,0,$.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?ze&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,$.width,$.height,ve,I,$.data):t.texImage2D(i.TEXTURE_2D,ge,re,$.width,$.height,0,ve,I,$.data)}else if(_.isDataArrayTexture)if(_e){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,re,se.width,se.height,se.depth),ze)if(_.layerUpdates.size>0){let ge=Cl(se.width,se.height,_.format,_.type);for(let He of _.layerUpdates){let Je=se.data.subarray(He*ge/se.data.BYTES_PER_ELEMENT,(He+1)*ge/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,se.width,se.height,1,ve,I,Je)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ve,I,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,se.width,se.height,se.depth,0,ve,I,se.data);else if(_.isData3DTexture)_e?(Ee&&t.texStorage3D(i.TEXTURE_3D,$e,re,se.width,se.height,se.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ve,I,se.data)):t.texImage3D(i.TEXTURE_3D,0,re,se.width,se.height,se.depth,0,ve,I,se.data);else if(_.isFramebufferTexture){if(Ee)if(_e)t.texStorage2D(i.TEXTURE_2D,$e,re,se.width,se.height);else{let ge=se.width,He=se.height;for(let Je=0;Je<$e;Je++)t.texImage2D(i.TEXTURE_2D,Je,re,ge,He,0,ve,I,null),ge>>=1,He>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let ge=i.canvas;if(ge.hasAttribute("layoutsubtree")||ge.setAttribute("layoutsubtree","true"),se.parentNode!==ge){ge.appendChild(se),d.add(_),ge.onpaint=He=>{let Je=He.changedElements;for(let Le of d)Je.includes(Le.image)&&(Le.needsUpdate=!0)},ge.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let Je=i.RGBA,Le=i.RGBA,ht=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Je,Le,ht,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(_e&&Ee){let ge=pe(xe[0]);t.texStorage2D(i.TEXTURE_2D,$e,re,ge.width,ge.height)}for(let ge=0,He=xe.length;ge<He;ge++)$=xe[ge],_e?ze&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,ve,I,$):t.texImage2D(i.TEXTURE_2D,ge,re,ve,I,$);_.generateMipmaps=!1}else if(_e){if(Ee){let ge=pe(se);t.texStorage2D(i.TEXTURE_2D,$e,re,ge.width,ge.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,I,se)}else t.texImage2D(i.TEXTURE_2D,0,re,ve,I,se);b(_)&&_.mipmapsAutoUpdate===!0&&y(W),me.__version=ae.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function Ie(R,_,D){if(_.image.length!==6)return;let W=q(R,_),Q=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+D);let ae=n.get(Q);if(Q.version!==ae.__version||W===!0){t.activeTexture(i.TEXTURE0+D);let me=tt.getPrimaries(tt.workingColorSpace),te=_.colorSpace===Rt?null:tt.getPrimaries(_.colorSpace),se=_.colorSpace===Rt||me===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ve=_.isCompressedTexture||_.image[0].isCompressedTexture,I=_.image[0]&&_.image[0].isDataTexture,re=[];for(let Le=0;Le<6;Le++)!ve&&!I?re[Le]=x(_.image[Le],!0,s.maxCubemapSize):re[Le]=I?_.image[Le].image:_.image[Le],re[Le]=de(_,re[Le]);let $=re[0],xe=r.convert(_.format,_.colorSpace),_e=r.convert(_.type),Ee=T(_.internalFormat,xe,_e,_.normalized,_.colorSpace),ze=_.isVideoTexture!==!0,$e=ae.__version===void 0||W===!0,ge=Q.dataReady,He=S(_,$);Ae(i.TEXTURE_CUBE_MAP,_);let Je;if(_.isDepthTexture){if(Ee=g(_.format===Gn,_.type),$e)if(ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ee,$.width,$.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ee,$.width,$.height,0,xe,_e,null)}else if(ve){ze&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,Ee,$.width,$.height);for(let Le=0;Le<6;Le++){Je=re[Le].mipmaps;for(let ht=0;ht<Je.length;ht++){let Dt=Je[ht];_.format!==wn?xe!==null?ze?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ht,0,0,Dt.width,Dt.height,xe,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ht,Ee,Dt.width,Dt.height,0,Dt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ht,0,0,Dt.width,Dt.height,xe,_e,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ht,Ee,Dt.width,Dt.height,0,xe,_e,Dt.data)}}}else{if(Je=_.mipmaps,ze&&$e){Je.length>0&&He++;let Le=pe(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,Ee,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(I){ze?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,re[Le].width,re[Le].height,xe,_e,re[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ee,re[Le].width,re[Le].height,0,xe,_e,re[Le].data);for(let ht=0;ht<Je.length;ht++){let Xn=Je[ht].image[Le].image;ze?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ht+1,0,0,Xn.width,Xn.height,xe,_e,Xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ht+1,Ee,Xn.width,Xn.height,0,xe,_e,Xn.data)}}else{ze?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,xe,_e,re[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ee,xe,_e,re[Le]);for(let ht=0;ht<Je.length;ht++){let Dt=Je[ht];ze?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ht+1,0,0,xe,_e,Dt.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ht+1,Ee,xe,_e,Dt.image[Le])}}}b(_)&&_.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ae.__version=Q.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function be(R,_,D,W,Q,ae){let me=r.convert(D.format,D.colorSpace),te=r.convert(D.type),se=T(D.internalFormat,me,te,D.normalized,D.colorSpace),ve=n.get(_),I=n.get(D);if(I.__renderTarget=_,!ve.__hasExternalTextures){let re=Math.max(1,_.width>>ae),$=Math.max(1,_.height>>ae);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,ae,se,re,$,_.depth,0,me,te,null):t.texImage2D(Q,ae,se,re,$,0,me,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Y(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,Q,I.__webglTexture,0,lt(_)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,Q,I.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(R,_,D){if(i.bindRenderbuffer(i.RENDERBUFFER,R),_.depthBuffer){let W=_.depthTexture,Q=W&&W.isDepthTexture?W.type:null,ae=g(_.stencilBuffer,Q),me=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Y(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt(_),ae,_.width,_.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt(_),ae,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ae,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,R)}else{let W=_.textures;for(let Q=0;Q<W.length;Q++){let ae=W[Q],me=r.convert(ae.format,ae.colorSpace),te=r.convert(ae.type),se=T(ae.internalFormat,me,te,ae.normalized,ae.colorSpace);Y(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt(_),se,_.width,_.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt(_),se,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,se,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(R,_,D){let W=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(_.depthTexture);Q.__renderTarget=_;let ae=W?_.depthTexture.image[0]:_.depthTexture.image;(!Q.__webglTexture||ae.width!==_.width||ae.height!==_.height)&&(ae.width=_.width,ae.height=_.height,_.depthTexture.needsUpdate=!0),W?ce(_.depthTexture,0):le(_.depthTexture,0);let me=Q.__webglTexture,te=lt(_),se=W?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,ve=_.depthTexture.format===Gn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===zn)Y(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,se,me,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,ve,se,me,0);else if(_.depthTexture.format===Gn)Y(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,se,me,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,ve,se,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(R){let _=n.get(R),D=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){let W=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),W){let Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,W.removeEventListener("dispose",Q)};W.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=W}if(R.depthTexture&&!_.__autoAllocateDepthBuffer)if(D)for(let W=0;W<6;W++)Ge(_.__webglFramebuffer[W],R,W);else R.texture.mipmaps.length>0?Ge(_.__webglFramebuffer[0],R,0):Ge(_.__webglFramebuffer,R,0);else if(D){_.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[W]),_.__webglDepthbuffer[W]===void 0)_.__webglDepthbuffer[W]=i.createRenderbuffer(),Ze(_.__webglDepthbuffer[W],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=_.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ae)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ze(_.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(R,_,D){let W=n.get(R);_!==void 0&&be(W.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Ve(R)}function Et(R){let _=R.texture,D=n.get(R),W=n.get(_);R.addEventListener("dispose",N),F(R);let Q=R.textures,ae=R.isWebGLCubeRenderTarget===!0,me=Q.length>1;if(me||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=_.version,a.memory.textures++),ae){D.__webglFramebuffer=[];for(let te=0;te<6;te++)if(_.mipmaps.length>0){D.__webglFramebuffer[te]=[];for(let se=0;se<_.mipmaps.length;se++)D.__webglFramebuffer[te][se]=i.createFramebuffer()}else D.__webglFramebuffer[te]=i.createFramebuffer()}else{if(_.mipmaps.length>0){D.__webglFramebuffer=[];for(let te=0;te<_.mipmaps.length;te++)D.__webglFramebuffer[te]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(me)for(let te=0,se=Q.length;te<se;te++){let ve=n.get(Q[te]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Y(R)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let te=0;te<Q.length;te++){let se=Q[te];D.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[te]);let ve=r.convert(se.format,se.colorSpace),I=r.convert(se.type),re=T(se.internalFormat,ve,I,se.normalized,se.colorSpace,R.isXRRenderTarget===!0),$=lt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,re,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,D.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),Ze(D.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,_);for(let te=0;te<6;te++)if(_.mipmaps.length>0)for(let se=0;se<_.mipmaps.length;se++)be(D.__webglFramebuffer[te][se],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,se);else be(D.__webglFramebuffer[te],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);b(_)?y(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(me){for(let te=0,se=Q.length;te<se;te++){let ve=Q[te],I=n.get(ve),re=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(re=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,I.__webglTexture),Ae(re,ve),be(D.__webglFramebuffer,R,ve,i.COLOR_ATTACHMENT0+te,re,0),b(ve)&&y(re)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(te=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,W.__webglTexture),Ae(te,_),_.mipmaps.length>0)for(let se=0;se<_.mipmaps.length;se++)be(D.__webglFramebuffer[se],R,_,i.COLOR_ATTACHMENT0,te,se);else be(D.__webglFramebuffer,R,_,i.COLOR_ATTACHMENT0,te,0);b(_)?y(te):_.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ve(R)}function H(R){let _=R.textures;for(let D=0,W=_.length;D<W;D++){let Q=_[D];if(b(Q)&&Q.mipmapsAutoUpdate===!0){let ae=E(R),me=n.get(Q).__webglTexture;t.bindTexture(ae,me),y(ae),t.unbindTexture()}}}let kt=[];function rt(R){if(R.samples>0){if(Y(R)===!1){let _=R.textures,D=R.width,W=R.height,Q=i.COLOR_BUFFER_BIT,ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(R),te=_.length>1;if(te)for(let ve=0;ve<_.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ve=0;ve<_.length;ve++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[ve]);let I=n.get(_[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,D,W,0,0,D,W,Q,i.NEAREST),c===!0&&(kt.length=0,kt.push(i.COLOR_ATTACHMENT0+ve),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&kt.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let ve=0;ve<_.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,me.__webglColorRenderbuffer[ve]);let I=n.get(_[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let _=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function lt(R){return Math.min(s.maxSamples,R.samples)}function Y(R){let _=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Se(R){let _=a.render.frame;u.get(R)!==_&&(u.set(R,_),R.update())}function de(R,_){let D=R.colorSpace,W=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||D!==Si&&D!==Rt&&(tt.getTransfer(D)===ct?(W!==wn||Q!==jt)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",D)),_}function pe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=fe,this.resetTextureUnits=X,this.getTextureUnits=V,this.setTextureUnits=j,this.setTexture2D=le,this.setTexture2DArray=oe,this.setTexture3D=ye,this.setTextureCube=ce,this.rebindTextures=ut,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Y,this.dispose=C}function O0(i,e){function t(n,s=Rt){let r,a=tt.getTransfer(s);if(n===jt)return i.UNSIGNED_BYTE;if(n===Sa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ml)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fl)return i.BYTE;if(n===pl)return i.SHORT;if(n===cs)return i.UNSIGNED_SHORT;if(n===Ma)return i.INT;if(n===Sn)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===vl)return i.ALPHA;if(n===xl)return i.RGB;if(n===wn)return i.RGBA;if(n===zn)return i.DEPTH_COMPONENT;if(n===Gn)return i.DEPTH_STENCIL;if(n===$s)return i.RED;if(n===wa)return i.RED_INTEGER;if(n===li)return i.RG;if(n===Ea)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===Js||n===Ks||n===Qs||n===js)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Aa||n===Ra||n===Ca||n===Pa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ia||n===La||n===Da||n===Na||n===Ua||n===er||n===Fa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ia||n===La)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Da)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Na)return r.COMPRESSED_R11_EAC;if(n===Ua)return r.COMPRESSED_SIGNED_R11_EAC;if(n===er)return r.COMPRESSED_RG11_EAC;if(n===Fa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oa||n===Ba||n===za||n===ka||n===Ha||n===Ga||n===Va||n===Wa||n===qa||n===Xa||n===Ya||n===Za||n===$a||n===Ja)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ba)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ka)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ha)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ga)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Va)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ya)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Za)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$a)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ka||n===Qa||n===ja)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ka)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eo||n===to||n===tr||n===no)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===eo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===no)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var B0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z0=`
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

}`,Vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pt({vertexShader:B0,fragmentShader:z0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new Bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wl=class extends Tn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,m=null,v=null,M=typeof XRWebGLBinding<"u",p=new Vl,f={},x=t.getContextAttributes(),b=null,y=null,E=[],T=[],g=new Te,S=null,F=null,P=new an;P.viewport=new it;let U=new an;U.viewport=new it;let N=[P,U],z=new ga,A=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let le=E[Z];return le===void 0&&(le=new ji,E[Z]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Z){let le=E[Z];return le===void 0&&(le=new ji,E[Z]=le),le.getGripSpace()},this.getHand=function(Z){let le=E[Z];return le===void 0&&(le=new ji,E[Z]=le),le.getHandSpace()};function L(Z){let le=T.indexOf(Z.inputSource);if(le===-1)return;let oe=E[le];oe!==void 0&&(oe.update(Z.inputSource,Z.frame,l||a),oe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",ee);for(let Z=0;Z<E.length;Z++){let le=T[Z];le!==null&&(T[Z]=null,E[Z].disconnect(le))}A=null,C=null,p.reset();for(let Z in f)delete f[Z];if(e.setRenderTarget(b),m=null,h=null,d=null,s=null,y=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),F!==null){let Z=F.camera;Z.fov=F.fov,Z.zoom=F.zoom,Z.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",B),s.addEventListener("inputsourceschange",ee),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ye=null,ce=null;x.depth&&(ce=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=x.stencil?Gn:zn,ye=x.stencil?Pi:Sn);let Re={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Re),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new yt(h.textureWidth,h.textureHeight,{format:wn,type:jt,depthTexture:new Hn(h.textureWidth,h.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let oe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new yt(m.framebufferWidth,m.framebufferHeight,{format:wn,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ee(Z){for(let le=0;le<Z.removed.length;le++){let oe=Z.removed[le],ye=T.indexOf(oe);ye>=0&&(T[ye]=null,E[ye].disconnect(oe))}for(let le=0;le<Z.added.length;le++){let oe=Z.added[le],ye=T.indexOf(oe);if(ye===-1){for(let Re=0;Re<E.length;Re++)if(Re>=T.length){T.push(oe),ye=Re;break}else if(T[Re]===null){T[Re]=oe,ye=Re;break}if(ye===-1)break}let ce=E[ye];ce&&ce.connect(oe)}}function O(Z,le){le===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(le.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let le=Z.near,oe=Z.far;p.texture!==null&&(p.depthNear>0&&(le=p.depthNear),p.depthFar>0&&(oe=p.depthFar)),z.near=U.near=P.near=le,z.far=U.far=P.far=oe,(A!==z.near||C!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),A=z.near,C=z.far),z.layers.mask=Z.layers.mask|6,P.layers.mask=z.layers.mask&-5,U.layers.mask=z.layers.mask&-3;let ye=Z.parent,ce=z.cameras;O(z,ye);for(let Re=0;Re<ce.length;Re++)O(ce[Re],ye);z.projectionMatrix.copy(P.projectionMatrix),z.projectionMatrixInverse.copy(P.projectionMatrixInverse),F===null&&Z.isPerspectiveCamera&&(F={camera:Z,fov:Z.fov,zoom:Z.zoom}),X(Z,z,ye)};function X(Z,le,oe){oe===null?Z.matrix.copy(le.matrixWorld):(Z.matrix.copy(oe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(le.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(le.projectionMatrix),Z.projectionMatrixInverse.copy(le.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Jr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(Z){c=Z,h!==null&&(h.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(z)},this.getCameraTexture=function(Z){return f[Z]};let V=null;function j(Z,le){if(u=le.getViewerPose(l||a),v=le,u!==null){let oe=u.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let ye=!1;oe.length!==z.cameras.length&&(z.cameras.length=0,ye=!0);for(let he=0;he<oe.length;he++){let Ae=oe[he],q=null;if(m!==null)q=m.getViewport(Ae);else{let Me=d.getViewSubImage(h,Ae);q=Me.viewport,he===0&&(e.setRenderTargetTextures(y,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(y))}let ue=N[he];ue===void 0&&(ue=new an,ue.layers.enable(he),ue.viewport=new it,N[he]=ue),ue.matrix.fromArray(Ae.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(Ae.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(q.x,q.y,q.width,q.height),he===0&&(z.matrix.copy(ue.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ye===!0&&z.cameras.push(ue)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let he=d.getDepthInformation(oe[0]);he&&he.isValid&&he.texture&&p.init(he,s.renderState)}if(ce&&ce.includes("camera-access")&&M){e.state.unbindTexture(),d=n.getBinding();for(let he=0;he<oe.length;he++){let Ae=oe[he].camera;if(Ae){let q=f[Ae];q||(q=new zs,f[Ae]=q);let ue=d.getCameraImage(Ae);q.sourceTexture=ue}}}}for(let oe=0;oe<E.length;oe++){let ye=T[oe],ce=E[oe];ye!==null&&ce!==void 0&&ce.update(ye,le,l||a)}V&&V(Z,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),v=null}let fe=new hu;fe.setAnimationLoop(j),this.setAnimationLoop=function(Z){V=Z},this.dispose=function(){}}},k0=new bt,yu=new Xe;yu.set(-1,0,0,0,1,0,0,0,1);function H0(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Tl(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,x,b,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),h(p,f),f.isMeshPhysicalMaterial&&m(p,f,y)):f.isMeshMatcapMaterial?(r(p,f),v(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),M(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?c(p,f,x,b):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Qt&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Qt&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let x=e.get(f),b=x.envMap,y=x.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(k0.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(yu),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,x,b){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*x,p.scale.value=b*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function h(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,x){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Qt&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,f){f.matcap&&(p.matcap.value=f.matcap)}function M(p,f){let x=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G0(i,e,t,n){let s={},r={};function a(x,b){let y=b.program;n.uniformBlockBinding(x,y,s[x.id])}function o(x,b){let y=s[x.id];y===void 0&&(v(x),y=c(x),s[x.id]=y,x.addEventListener("dispose",p));let E=b.program;n.updateUBOMapping(x,E);let T=e.render.frame;r[x.id]!==T&&(l(x),r[x.id]=T)}function c(x){let b=i.createBuffer(),y=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(x){let b=s[x.id],y=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,g=y.length;T<g;T++){let S=y[T];if(Array.isArray(S))for(let F=0,P=S.length;F<P;F++)u(S[F],T,F,E);else u(S,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,b,y,E){if(h(x,b,y,E)===!0){let T=x.__offset,g=x.value;if(Array.isArray(g)){let S=0;for(let F=0;F<g.length;F++){let P=g[F],U=M(P,!0);d(P,x.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}function d(x,b,y){typeof x=="number"||typeof x=="boolean"?b[y]=x:x.isMatrix3?(b[y]=x.elements[0],b[y+1]=x.elements[1],b[y+2]=x.elements[2],b[y+3]=0,b[y+4]=x.elements[3],b[y+5]=x.elements[4],b[y+6]=x.elements[5],b[y+7]=0,b[y+8]=x.elements[6],b[y+9]=x.elements[7],b[y+10]=x.elements[8],b[y+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-y),y):x.toArray(b,y)}function h(x,b,y,E){let T=x.value,g=b+"_"+y;if(Array.isArray(T)){E[g]===void 0&&(E[g]=[]);let S=E[g],F=!1;for(let P=0;P<T.length;P++)m(T[P],S,P)===!0&&(F=!0);return F}return m(T,E,g)}function m(x,b,y){if(b[y]===void 0)return typeof x=="number"||typeof x=="boolean"?b[y]=x:ArrayBuffer.isView(x)?b[y]=x.slice():b[y]=x.clone(),!0;{let E=b[y];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return b[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function v(x){let b=x.uniforms,y=0,E=16;for(let g=0,S=b.length;g<S;g++){let F=Array.isArray(b[g])?b[g]:[b[g]];for(let P=0,U=F.length;P<U;P++){let N=F[P],z=Array.isArray(N.value)?N.value:[N.value],A=Array.isArray(b[g])||Array.isArray(N.value),C=y;for(let B=0,ee=z.length;B<ee;B++){let O=z[B],X=M(O,A),V=y%E,j=V%X.boundary,fe=V+j;y+=j,fe!==0&&E-fe<X.storage&&(y+=E-fe),B===0&&(C=y),y+=X.storage}let L=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new L((y-C)/Float32Array.BYTES_PER_ELEMENT),N.__offset=C}}let T=y%E;return T>0&&(y+=E-T),x.__size=y,x.__cache={},this}function M(x,b){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):We("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(x){let b=x.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:f}}var V0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cn=null;function W0(){return Cn===null&&(Cn=new kn(V0,16,16,li,tn),Cn.name="DFG_LUT",Cn.minFilter=dt,Cn.magFilter=dt,Cn.wrapS=dn,Cn.wrapT=dn,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}var ci=class{constructor(e={}){let{canvas:t=Ph(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:m=jt}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let M=m,p=new Set([Ta,Ea,wa]),f=new Set([jt,Sn,cs,Pi,Sa,ba]),x=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,T=null,g=[],S=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,U=!1,N=null,z=null,A=null,C=null;this._outputColorSpace=rn;let L=0,B=0,ee=null,O=-1,X=null,V=new it,j=new it,fe=null,Z=new Qe(0),le=0,oe=t.width,ye=t.height,ce=1,Re=null,G=null,he=new it(0,0,oe,ye),Ae=new it(0,0,oe,ye),q=!1,ue=new wi,Me=new ta,we=!1,Ie=!1,be=new bt,Ze=new ie,Ge=new it,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function Et(){return ee===null?ce:1}let H=n;function kt(w,k){return t.getContext(w,k)}let rt,lt,Y,Se,de,pe,R,_,D,W,Q,ae,me,te,se,ve,I,re,$,xe,_e,Ee,ze;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Le,!1),H===null){let k="webgl2";if(H=kt(k,w),H===null)throw kt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(w){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),qe("WebGLRenderer: "+w.message),w}function $e(){rt=new tg(H),rt.init(),_e=new O0(H,rt),lt=new Wm(H,rt,e,_e),Y=new U0(H,rt),lt.reversedDepthBuffer&&h&&Y.buffers.depth.setReversed(!0),z=H.createFramebuffer(),A=H.createFramebuffer(),C=H.createFramebuffer(),Se=new sg(H),de=new M0,pe=new F0(H,rt,Y,de,lt,_e,Se),R=new eg(P),_=new af(H),Ee=new Gm(H,_),D=new ng(H,_,Se,Ee),W=new ag(H,D,_,Ee,Se),re=new rg(H,lt,pe),se=new qm(de),Q=new y0(P,R,rt,lt,Ee,se),ae=new H0(P,de),me=new b0,te=new C0(rt),I=new Hm(P,R,Y,W,v,c),ve=new N0(P,W,lt),ze=new G0(H,Se,lt,Y),$=new Vm(H,rt,Se),xe=new ig(H,rt,Se),Se.programs=Q.programs,P.capabilities=lt,P.extensions=rt,P.properties=de,P.renderLists=me,P.shadowMap=ve,P.state=Y,P.info=Se}M!==jt&&(F=new lg(M,t.width,t.height,o,s,r));let ge=new Wl(P,H);this.xr=ge,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let w=rt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=rt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(w){w!==void 0&&(ce=w,this.setSize(oe,ye,!1))},this.getSize=function(w){return w.set(oe,ye)},this.setSize=function(w,k,ne=!0){if(ge.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=w,ye=k,t.width=Math.floor(w*ce),t.height=Math.floor(k*ce),ne===!0&&(t.style.width=w+"px",t.style.height=k+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(oe*ce,ye*ce).floor()},this.setDrawingBufferSize=function(w,k,ne){oe=w,ye=k,ce=ne,t.width=Math.floor(w*ne),t.height=Math.floor(k*ne),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(M===jt){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(V)},this.getViewport=function(w){return w.copy(he)},this.setViewport=function(w,k,ne,J){w.isVector4?he.set(w.x,w.y,w.z,w.w):he.set(w,k,ne,J),Y.viewport(V.copy(he).multiplyScalar(Et()).round())},this.getScissor=function(w){return w.copy(Ae)},this.setScissor=function(w,k,ne,J){w.isVector4?Ae.set(w.x,w.y,w.z,w.w):Ae.set(w,k,ne,J),Y.scissor(j.copy(Ae).multiplyScalar(Et()).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(w){Y.setScissorTest(q=w)},this.setOpaqueSort=function(w){Re=w},this.setTransparentSort=function(w){G=w},this.getClearColor=function(w){return w.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,ne=!0){let J=0;if(w){let K=!1;if(ee!==null){let Pe=ee.texture.format;K=p.has(Pe)}if(K){let Pe=ee.texture.type,Fe=f.has(Pe),Ce=I.getClearColor(),Ne=I.getClearAlpha(),ke=Ce.r,Ye=Ce.g,je=Ce.b;Fe?(x[0]=ke,x[1]=Ye,x[2]=je,x[3]=Ne,H.clearBufferuiv(H.COLOR,0,x)):(b[0]=ke,b[1]=Ye,b[2]=je,b[3]=Ne,H.clearBufferiv(H.COLOR,0,b))}else J|=H.COLOR_BUFFER_BIT}k&&(J|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(J|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&H.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),I.dispose(),me.dispose(),te.dispose(),pe.dispose(),de.dispose(),R.dispose(),W.dispose(),D.dispose(),Ee.dispose(),ze.dispose(),Q.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",oc),ge.removeEventListener("sessionend",lc),di.stop()};function He(w){w.preventDefault(),wl("WebGLRenderer: Context Lost."),U=!0}function Je(){wl("WebGLRenderer: Context Restored."),U=!1;let w=Se.autoReset,k=ve.enabled,ne=ve.autoUpdate,J=ve.needsUpdate,K=ve.type;$e(),Se.autoReset=w,ve.enabled=k,ve.autoUpdate=ne,ve.needsUpdate=J,ve.type=K}function Le(w){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ht(w){let k=w.target;k.removeEventListener("dispose",ht),Dt(k)}function Dt(w){Xn(w),de.remove(w)}function Xn(w){let k=de.get(w).programs;k!==void 0&&(k.forEach(function(ne){Q.releaseProgram(ne)}),w.isShaderMaterial&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,ne,J,K,Pe){k===null&&(k=Ve);let Fe=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ce=Ju(w,k,ne,J,K);Y.setMaterial(J,Fe);let Ne=ne.index,ke=1;if(J.wireframe===!0){if(Ne=D.getWireframeAttribute(ne),Ne===void 0)return;ke=2}let Ye=ne.drawRange,je=ne.attributes.position,Oe=Ye.start*ke,et=(Ye.start+Ye.count)*ke;Pe!==null&&(Oe=Math.max(Oe,Pe.start*ke),et=Math.min(et,(Pe.start+Pe.count)*ke)),Ne!==null?(Oe=Math.max(Oe,0),et=Math.min(et,Ne.count)):je!=null&&(Oe=Math.max(Oe,0),et=Math.min(et,je.count));let Tt=et-Oe;if(Tt<0||Tt===1/0)return;Ee.setup(K,J,Ce,ne,Ne);let gt,ft=$;if(Ne!==null&&(gt=_.get(Ne),ft=xe,ft.setIndex(gt)),K.isMesh)J.wireframe===!0?(Y.setLineWidth(J.wireframeLinewidth*Et()),ft.setMode(H.LINES)):ft.setMode(H.TRIANGLES);else if(K.isLine){let Gt=J.linewidth;Gt===void 0&&(Gt=1),Y.setLineWidth(Gt*Et()),K.isLineSegments?ft.setMode(H.LINES):K.isLineLoop?ft.setMode(H.LINE_LOOP):ft.setMode(H.LINE_STRIP)}else K.isPoints?ft.setMode(H.POINTS):K.isSprite&&ft.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))ft.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Gt=K._multiDrawStarts,Be=K._multiDrawCounts,$t=K._multiDrawCount,ot=Ne?_.get(Ne).bytesPerElement:1,fi=de.get(J).currentProgram.getUniforms();for(let Vt=0;Vt<$t;Vt++)fi.setValue(H,"_gl_DrawID",Vt),ft.render(Gt[Vt]/ot,Be[Vt])}else if(K.isInstancedMesh)ft.renderInstances(Oe,Tt,K.count);else if(ne.isInstancedBufferGeometry){let Gt=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Be=Math.min(ne.instanceCount,Gt);ft.renderInstances(Oe,Tt,Be)}else ft.render(Oe,Tt)};function ac(w,k,ne,J){N!==null&&w.isNodeMaterial&&N.setObject(J,w),we===!0&&se.setState(w,ne,!1),w.transparent===!0&&w.side===mn&&w.forceSinglePass===!1?(w.side=Qt,w.needsUpdate=!0,ys(w,k,J),w.side=oi,w.needsUpdate=!0,ys(w,k,J),w.side=mn):ys(w,k,J)}this.compile=function(w,k,ne=null){ne===null&&(ne=w),N!==null&&N.renderStart(w,k,ne),T=te.get(ne),T.init(k),S.push(T),ne.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),w!==ne&&w.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),Ie=this.localClippingEnabled,we=se.init(this.clippingPlanes,Ie),we===!0&&se.setGlobalState(this.clippingPlanes,k),N!==null&&ve.render(T.state.shadowsArray,ne,k);let J=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Pe=K.material;if(Pe)if(Array.isArray(Pe))for(let Fe=0;Fe<Pe.length;Fe++){let Ce=Pe[Fe];ac(Ce,ne,k,K),J.add(Ce)}else ac(Pe,ne,k,K),J.add(Pe)}),T=S.pop(),N!==null&&N.renderEnd(),J},this.compileAsync=function(w,k,ne=null){let J=this.compile(w,k,ne);return new Promise(K=>{function Pe(){if(J.forEach(function(Fe){let Ne=de.get(Fe).currentProgram;(Ne===void 0||Ne.isReady())&&J.delete(Fe)}),J.size===0){K(w);return}setTimeout(Pe,10)}rt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let yo=null;function Zu(w){yo&&yo(w)}function oc(){di.stop()}function lc(){di.start()}let di=new hu;di.setAnimationLoop(Zu),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(w){yo=w,ge.setAnimationLoop(w),w===null?di.stop():di.start()},ge.addEventListener("sessionstart",oc),ge.addEventListener("sessionend",lc),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;N!==null&&N.renderStart(w,k);let ne=ge.enabled===!0&&ge.isPresenting===!0,J=F!==null&&(ee===null||ne)&&F.begin(P,ee);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(k),k=ge.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,k,ee),T=te.get(w,S.length),T.init(k),T.state.textureUnits=pe.getTextureUnits(),S.push(T),be.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Me.setFromArrayCamera(k):ue.setFromProjectionMatrix(be,fn,k.reversedDepth),Ie=this.localClippingEnabled,we=se.init(this.clippingPlanes,Ie),E=me.get(w,g.length),E.init(),g.push(E),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let Fe=P.xr.getDepthSensingMesh();Fe!==null&&Mo(Fe,k,-1/0,P.sortObjects)}Mo(w,k,0,P.sortObjects),E.finish(),N!==null&&N.updateLights(T.state.lightsArray),P.sortObjects===!0&&E.sort(Re,G),ut=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,ut&&I.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),we===!0&&se.beginShadows();let K=T.state.shadowsArray;if(ve.render(K,w,k),we===!0&&se.endShadows(),(J&&F.hasRenderPass())===!1){let Fe=E.opaque,Ce=E.transmissive;if(T.setupLights(),k.isArrayCamera){let Ne=k.cameras;if(Ce.length>0)for(let ke=0,Ye=Ne.length;ke<Ye;ke++){let je=Ne[ke];hc(Fe,Ce,w,je)}ut&&I.render(w);for(let ke=0,Ye=Ne.length;ke<Ye;ke++){let je=Ne[ke];cc(E,w,je,je.viewport)}}else Ce.length>0&&hc(Fe,Ce,w,k),ut&&I.render(w),cc(E,w,k)}ee!==null&&B===0&&(pe.updateMultisampleRenderTarget(ee),pe.updateRenderTargetMipmap(ee)),J&&F.end(P),w.isScene===!0&&w.onAfterRender(P,w,k),Ee.resetDefaultState(),O=-1,X=null,S.pop(),S.length>0?(T=S[S.length-1],pe.setTextureUnits(T.state.textureUnits),we===!0&&se.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,N!==null&&N.renderEnd()};function Mo(w,k,ne,J){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)ne=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Fe=k.isArrayCamera?Me:ue;if(!w.frustumCulled||w.intersectsFrustum(Fe)){J&&Ge.setFromMatrixPosition(w.matrixWorld).applyMatrix4(be);let Ce=W.update(w),Ne=w.material;Ne.visible&&E.push(w,Ce,Ne,ne,Ge.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let Fe=k.isArrayCamera?Me:ue;if(!w.frustumCulled||w.intersectsFrustum(Fe)){let Ce=W.update(w),Ne=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ge.copy(w.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Ge.copy(Ce.boundingSphere.center)),Ge.applyMatrix4(w.matrixWorld).applyMatrix4(be)),Array.isArray(Ne)){let ke=Ce.groups;for(let Ye=0,je=ke.length;Ye<je;Ye++){let Oe=ke[Ye],et=Ne[Oe.materialIndex];et&&et.visible&&E.push(w,Ce,et,ne,Ge.z,Oe,k)}}else Ne.visible&&E.push(w,Ce,Ne,ne,Ge.z,null,k)}}}let Pe=w.children;for(let Fe=0,Ce=Pe.length;Fe<Ce;Fe++)Mo(Pe[Fe],k,ne,J)}function cc(w,k,ne,J){let{opaque:K,transmissive:Pe,transparent:Fe}=w;T.setupLightsView(ne),we===!0&&se.setGlobalState(P.clippingPlanes,ne),J&&Y.viewport(V.copy(J)),K.length>0&&dr(K,k,ne),Pe.length>0&&dr(Pe,k,ne),Fe.length>0&&dr(Fe,k,ne),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function hc(w,k,ne,J){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[J.id]===void 0){let Oe=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[J.id]=new yt(1,1,{generateMipmaps:!0,type:Oe?tn:jt,minFilter:zt,samples:Math.max(4,lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let Pe=T.state.transmissionRenderTarget[J.id],Fe=J.viewport||V;Pe.setSize(Fe.z*P.transmissionResolutionScale,Fe.w*P.transmissionResolutionScale);let Ce=P.getRenderTarget(),Ne=P.getActiveCubeFace(),ke=P.getActiveMipmapLevel();P.setRenderTarget(Pe),P.getClearColor(Z),le=P.getClearAlpha(),le<1&&P.setClearColor(16777215,.5),P.clear(),ut&&I.render(ne);let Ye=P.toneMapping;P.toneMapping=Rn;let je=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),T.setupLightsView(J),we===!0&&se.setGlobalState(P.clippingPlanes,J),dr(w,ne,J),pe.updateMultisampleRenderTarget(Pe),pe.updateRenderTargetMipmap(Pe),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let et=0,Tt=k.length;et<Tt;et++){let gt=k[et],{object:ft,geometry:Gt,material:Be,group:$t}=gt;if(Be.side===mn&&ft.layers.test(J.layers)){let ot=Be.side;Be.side=Qt,Be.needsUpdate=!0,uc(ft,ne,J,Gt,Be,$t),Be.side=ot,Be.needsUpdate=!0,Oe=!0}}Oe===!0&&(pe.updateMultisampleRenderTarget(Pe),pe.updateRenderTargetMipmap(Pe))}P.setRenderTarget(Ce,Ne,ke),P.setClearColor(Z,le),je!==void 0&&(J.viewport=je),P.toneMapping=Ye}function dr(w,k,ne){let J=k.isScene===!0?k.overrideMaterial:null;for(let K=0,Pe=w.length;K<Pe;K++){let Fe=w[K],{object:Ce,geometry:Ne,group:ke}=Fe,Ye=Fe.material;Ye.allowOverride===!0&&J!==null&&(Ye=J),Ce.layers.test(ne.layers)&&uc(Ce,k,ne,Ne,Ye,ke)}}function uc(w,k,ne,J,K,Pe){N!==null&&K.isNodeMaterial&&N.setObject(w,K),w.onBeforeRender(P,k,ne,J,K,Pe),w.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(P,k,ne,J,w,Pe),K.transparent===!0&&K.side===mn&&K.forceSinglePass===!1?(K.side=Qt,K.needsUpdate=!0,P.renderBufferDirect(ne,k,J,K,w,Pe),K.side=oi,K.needsUpdate=!0,P.renderBufferDirect(ne,k,J,K,w,Pe),K.side=mn):P.renderBufferDirect(ne,k,J,K,w,Pe),w.onAfterRender(P,k,ne,J,K,Pe)}function dc(w){let k=0;for(let ne of w)ne.texture!==null&&k++;return k}function ys(w,k,ne){k.isScene!==!0&&(k=Ve);let J=de.get(w),K=T.state.lights,Pe=T.state.shadowsArray,Fe=K.state.version,Ce=Q.getParameters(w,K.state,Pe,k,ne,T.state.lightProbeGridArray),Ne=Q.getProgramCacheKey(Ce),ke=J.programs;J.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,J.fog=k.fog;let Ye=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;J.envMap=R.get(w.envMap||J.environment,Ye),J.envMapRotation=J.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,ke===void 0&&(w.addEventListener("dispose",ht),ke=new Map,J.programs=ke,J.programVariants=new Map);let je=ke.get(Ne);if(je!==void 0){if(J.currentProgram===je&&J.lightsStateVersion===Fe)return pc(w,Ce),je}else Ce.uniforms=Q.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,ne,Ce),w.onBeforeCompile(Ce,P),je=Q.acquireProgram(Ce,Ne),ke.set(Ne,je),J.uniforms=Ce.uniforms;let Oe=J.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Oe.clippingPlanes=se.uniform),pc(w,Ce),J.needsLights=Qu(w),J.lightsStateVersion=Fe,J.needsLights&&(Oe.ambientLightColor.value=K.state.ambient,Oe.lightProbe.value=K.state.probe,Oe.sunLights.value=K.state.sun,Oe.sunLightShadows.value=K.state.sunShadow,Oe.directionalLights.value=K.state.directional,Oe.directionalLightShadows.value=K.state.directionalShadow,Oe.spotLights.value=K.state.spot,Oe.spotLightShadows.value=K.state.spotShadow,Oe.rectAreaLights.value=K.state.rectArea,Oe.ltc_1.value=K.state.rectAreaLTC1,Oe.ltc_2.value=K.state.rectAreaLTC2,Oe.pointLights.value=K.state.point,Oe.pointLightShadows.value=K.state.pointShadow,Oe.hemisphereLights.value=K.state.hemi,Oe.sunShadowMatrix.value=K.state.sunShadowMatrix,Oe.sunShadowCascade.value=K.state.sunShadowCascade,Oe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Oe.spotLightMatrix.value=K.state.spotLightMatrix,Oe.spotLightMap.value=K.state.spotLightMap,Oe.pointShadowMatrix.value=K.state.pointShadowMatrix),J.numLightProbeGrids=dc(T.state.lightProbeGridArray),J.currentProgram=je,J.uniformsList=null,je}function $u(w,k,ne,J,K){let Pe=de.get(w),Fe=Pe.currentProgram.id+","+J+","+K,Ce=Pe.programVariants.get(Fe);return Ce===void 0?(Ce=ys(w,k,ne),Pe.programVariants.set(Fe,Ce)):(Pe.currentProgram=Ce,Pe.uniformsList=null,Pe.outputColorSpace=J,Pe.toneMapping=K),Ce}function fc(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=hs.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function pc(w,k){let ne=de.get(w);ne.outputColorSpace=k.outputColorSpace,ne.batching=k.batching,ne.batchingColor=k.batchingColor,ne.instancing=k.instancing,ne.instancingColor=k.instancingColor,ne.instancingMorph=k.instancingMorph,ne.skinning=k.skinning,ne.morphTargets=k.morphTargets,ne.morphNormals=k.morphNormals,ne.morphColors=k.morphColors,ne.morphTargetsCount=k.morphTargetsCount,ne.numClippingPlanes=k.numClippingPlanes,ne.numIntersection=k.numClipIntersection,ne.vertexAlphas=k.vertexAlphas,ne.vertexTangents=k.vertexTangents,ne.toneMapping=k.toneMapping}function Ju(w,k,ne,J,K){k.isScene!==!0&&(k=Ve),pe.resetTextureUnits();let Pe=k.fog,Fe=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?k.environment:null,Ce=ee===null?P.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:tt.workingColorSpace,Ne=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,ke=R.get(J.envMap||Fe,Ne),Ye=J.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,je=!!ne.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Oe=!!ne.morphAttributes.position,et=!!ne.morphAttributes.normal,Tt=!!ne.morphAttributes.color,gt=Rn;J.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(gt=P.toneMapping);let ft=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Gt=ft!==void 0?ft.length:0,Be=de.get(J),$t=T.state.lights;if(we===!0&&(Ie===!0||w!==X)){let Mt=w===X&&J.id===O;se.setState(J,w,Mt)}let ot=!1,fi=!1;J.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==$t.state.version||K.isBatchedMesh&&Be.batching===!1||!K.isBatchedMesh&&Be.batching===!0||K.isBatchedMesh&&Be.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Be.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Be.instancing===!1||!K.isInstancedMesh&&Be.instancing===!0||K.isSkinnedMesh&&Be.skinning===!1||!K.isSkinnedMesh&&Be.skinning===!0||K.isInstancedMesh&&Be.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Be.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Be.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Be.instancingMorph===!1&&K.morphTexture!==null||Be.envMap!==ke||J.fog===!0&&Be.fog!==Pe||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==se.numPlanes||Be.numIntersection!==se.numIntersection)||Be.vertexAlphas!==Ye||Be.vertexTangents!==je||Be.morphTargets!==Oe||Be.morphNormals!==et||Be.morphColors!==Tt||Be.morphTargetsCount!==Gt||Be.numLightProbeGrids!==dc(T.state.lightProbeGridArray)?ot=!0:(Be.outputColorSpace!==Ce||Be.toneMapping!==gt)&&(fi=!0):(ot=!0,Be.__version=J.version);let Vt=Be.currentProgram;(ot===!0||fi===!0)&&(Vt=fi===!0?$u(J,k,K,Ce,gt):ys(J,k,K),N&&J.isNodeMaterial&&N.onUpdateProgram(J,Vt,Be));let fr=!1,Yn=!1,pi=!1,st=Vt.getUniforms(),Ht=Be.uniforms;if(Y.useProgram(Vt.program)&&(fr=!0,Yn=!0,pi=!0),J.id!==O&&(O=J.id,Yn=!0),fr||X!==w){Y.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),st.setValue(H,"projectionMatrix",w.projectionMatrix),st.setValue(H,"viewMatrix",w.matrixWorldInverse);let Nt=st.map.cameraPosition;Nt!==void 0&&Nt.setValue(H,Ze.setFromMatrixPosition(w.matrixWorld)),lt.logarithmicDepthBuffer&&st.setValue(H,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&st.setValue(H,"isOrthographic",w.isOrthographicCamera===!0),X!==w&&(X=w,Yn=!0,pi=!0)}if(Be.needsLights&&($t.state.sunShadowMap.length>0&&st.setValue(H,"sunShadowMap",$t.state.sunShadowMap,pe),$t.state.directionalShadowMap.length>0&&st.setValue(H,"directionalShadowMap",$t.state.directionalShadowMap,pe),$t.state.spotShadowMap.length>0&&st.setValue(H,"spotShadowMap",$t.state.spotShadowMap,pe),$t.state.pointShadowMap.length>0&&st.setValue(H,"pointShadowMap",$t.state.pointShadowMap,pe)),K.isSkinnedMesh){st.setOptional(H,K,"bindMatrix"),st.setOptional(H,K,"bindMatrixInverse");let Mt=K.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),st.setValue(H,"boneTexture",Mt.boneTexture,pe))}K.isBatchedMesh&&(st.setOptional(H,K,"batchingTexture"),st.setValue(H,"batchingTexture",K._matricesTexture,pe),st.setOptional(H,K,"batchingIdTexture"),st.setValue(H,"batchingIdTexture",K._indirectTexture,pe),st.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&st.setValue(H,"batchingColorTexture",K._colorsTexture,pe));let vn=ne.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&re.update(K,ne,Vt),(Yn||Be.receiveShadow!==K.receiveShadow)&&(Be.receiveShadow=K.receiveShadow,st.setValue(H,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&k.environment!==null&&(Ht.envMapIntensity.value=k.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=W0()),Yn){if(st.setValue(H,"toneMappingExposure",P.toneMappingExposure),Be.needsLights&&Ku(Ht,pi),Pe&&J.fog===!0&&ae.refreshFogUniforms(Ht,Pe),ae.refreshMaterialUniforms(Ht,J,ce,ye,T.state.transmissionRenderTarget[w.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Mt=y,Nt=0;for(let In of T.state.lightProbeGridArray)In.texture!==null&&(Mt.textures[Nt]=In.texture,Mt.min[Nt]=In.boundingBox.min,Mt.max[Nt]=In.boundingBox.max,Mt.resolution[Nt]=In.resolution,Nt++);for(let In in Mt)Mt[In].length=Nt;Ht.probesSH.value=Mt.textures,Ht.probesMin.value=Mt.min,Ht.probesMax.value=Mt.max,Ht.probesResolution.value=Mt.resolution}hs.upload(H,fc(Be),Ht,pe)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(hs.upload(H,fc(Be),Ht,pe),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&st.setValue(H,"center",K.center),st.setValue(H,"modelViewMatrix",K.modelViewMatrix),st.setValue(H,"normalMatrix",K.normalMatrix),st.setValue(H,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){let Mt=J.uniformsGroups;for(let Nt=0,In=Mt.length;Nt<In;Nt++){let gc=Mt[Nt];ze.update(gc,Vt),ze.bind(gc,Vt)}}return Vt}function Ku(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Qu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(w,k,ne){let J=de.get(w);J.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),de.get(w.texture).__webglTexture=k,de.get(w.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ne,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let ne=de.get(w);ne.__webglFramebuffer=k,ne.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,ne=0){ee=w,L=k,B=ne;let J=null,K=!1,Pe=!1;if(w){let Ce=de.get(w);if(Ce.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(H.FRAMEBUFFER,Ce.__webglFramebuffer),V.copy(w.viewport),j.copy(w.scissor),fe=w.scissorTest,Y.viewport(V),Y.scissor(j),Y.setScissorTest(fe),O=-1;return}else if(Ce.__webglFramebuffer===void 0)pe.setupRenderTarget(w);else if(Ce.__hasExternalTextures)pe.rebindTextures(w,de.get(w.texture).__webglTexture,de.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ye=w.depthTexture;if(Ce.__boundDepthTexture!==Ye){if(Ye!==null&&de.has(Ye)&&(w.width!==Ye.image.width||w.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(w)}}let Ne=w.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Pe=!0);let ke=de.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ke[k])?J=ke[k][ne]:J=ke[k],K=!0):w.samples>0&&pe.useMultisampledRTT(w)===!1?J=de.get(w).__webglMultisampledFramebuffer:Array.isArray(ke)?J=ke[ne]:J=ke,V.copy(w.viewport),j.copy(w.scissor),fe=w.scissorTest}else V.copy(he).multiplyScalar(ce).floor(),j.copy(Ae).multiplyScalar(ce).floor(),fe=q;if(ne!==0&&(J=z),Y.bindFramebuffer(H.FRAMEBUFFER,J)&&Y.drawBuffers(w,J),Y.viewport(V),Y.scissor(j),Y.setScissorTest(fe),K){let Ce=de.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ce.__webglTexture,ne)}else if(Pe){let Ce=k;for(let Ne=0;Ne<w.textures.length;Ne++){let ke=de.get(w.textures[Ne]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ne,ke.__webglTexture,ne,Ce)}}else if(w!==null&&ne!==0){let Ce=de.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ce.__webglTexture,ne)}O=-1};function mc(w){let k=de.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=lt.textureFormatReadable(w.format),k.__typeReadable=lt.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,ne,J,K,Pe,Fe,Ce=0){if(!(w&&w.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=de.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ne=Ne[Fe],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){Y.bindFramebuffer(H.FRAMEBUFFER,Ne);try{let ke=w.textures[Ce],Ye=ke.format,je=ke.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);let Oe=mc(ke);if(Oe.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-J&&ne>=0&&ne<=w.height-K&&H.readPixels(k,ne,J,K,_e.convert(Ye),_e.convert(je),Pe)}finally{let ke=ee!==null?de.get(ee).__webglFramebuffer:null;Y.bindFramebuffer(H.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(w,k,ne,J,K,Pe,Fe,Ce=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=de.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ne=Ne[Fe],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(k>=0&&k<=w.width-J&&ne>=0&&ne<=w.height-K){Y.bindFramebuffer(H.FRAMEBUFFER,Ne);let ke=w.textures[Ce],Ye=ke.format,je=ke.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);let Oe=mc(ke);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,et),H.bufferData(H.PIXEL_PACK_BUFFER,Pe.byteLength,H.STREAM_READ),H.readPixels(k,ne,J,K,_e.convert(Ye),_e.convert(je),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Tt=ee!==null?de.get(ee).__webglFramebuffer:null;Y.bindFramebuffer(H.FRAMEBUFFER,Tt);let gt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Lh(H,gt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,et),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Pe),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(et),H.deleteSync(gt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,ne=0){let J=Math.pow(2,-ne),K=Math.floor(w.image.width*J),Pe=Math.floor(w.image.height*J),Fe=k!==null?k.x:0,Ce=k!==null?k.y:0;pe.setTexture2D(w,0),H.copyTexSubImage2D(H.TEXTURE_2D,ne,0,0,Fe,Ce,K,Pe),Y.unbindTexture()},this.copyTextureToTexture=function(w,k,ne=null,J=null,K=0,Pe=0){let Fe,Ce,Ne,ke,Ye,je,Oe,et,Tt,gt=w.isCompressedTexture?w.mipmaps[Pe]:w.image;if(ne!==null)Fe=ne.max.x-ne.min.x,Ce=ne.max.y-ne.min.y,Ne=ne.isBox3?ne.max.z-ne.min.z:1,ke=ne.min.x,Ye=ne.min.y,je=ne.isBox3?ne.min.z:0;else{let st=Math.pow(2,-K);Fe=Math.floor(gt.width*st),Ce=Math.floor(gt.height*st),w.isDataArrayTexture?Ne=gt.depth:w.isData3DTexture?Ne=Math.floor(gt.depth*st):Ne=1,ke=0,Ye=0,je=0}J!==null?(Oe=J.x,et=J.y,Tt=J.z):(Oe=0,et=0,Tt=0);let ft=_e.convert(k.format),Gt=_e.convert(k.type),Be;k.isData3DTexture?(pe.setTexture3D(k,0),Be=H.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(pe.setTexture2DArray(k,0),Be=H.TEXTURE_2D_ARRAY):(pe.setTexture2D(k,0),Be=H.TEXTURE_2D),Y.activeTexture(H.TEXTURE0),Y.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,k.flipY),Y.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Y.pixelStorei(H.UNPACK_ALIGNMENT,k.unpackAlignment);let $t=Y.getParameter(H.UNPACK_ROW_LENGTH),ot=Y.getParameter(H.UNPACK_IMAGE_HEIGHT),fi=Y.getParameter(H.UNPACK_SKIP_PIXELS),Vt=Y.getParameter(H.UNPACK_SKIP_ROWS),fr=Y.getParameter(H.UNPACK_SKIP_IMAGES);Y.pixelStorei(H.UNPACK_ROW_LENGTH,gt.width),Y.pixelStorei(H.UNPACK_IMAGE_HEIGHT,gt.height),Y.pixelStorei(H.UNPACK_SKIP_PIXELS,ke),Y.pixelStorei(H.UNPACK_SKIP_ROWS,Ye),Y.pixelStorei(H.UNPACK_SKIP_IMAGES,je);let Yn=w.isDataArrayTexture||w.isData3DTexture,pi=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let st=de.get(w),Ht=de.get(k),vn=de.get(st.__renderTarget),Mt=de.get(Ht.__renderTarget);Y.bindFramebuffer(H.READ_FRAMEBUFFER,vn.__webglFramebuffer),Y.bindFramebuffer(H.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Nt=0;Nt<Ne;Nt++)Yn&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,de.get(w).__webglTexture,K,je+Nt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,de.get(k).__webglTexture,Pe,Tt+Nt)),H.blitFramebuffer(ke,Ye,ke+Fe,Ye+Ce,Oe,et,Oe+Fe,et+Ce,H.DEPTH_BUFFER_BIT,H.NEAREST);Y.bindFramebuffer(H.READ_FRAMEBUFFER,null),Y.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||w.isRenderTargetTexture||de.has(w)){let st=de.get(w),Ht=de.get(k);Y.bindFramebuffer(H.READ_FRAMEBUFFER,A),Y.bindFramebuffer(H.DRAW_FRAMEBUFFER,C);for(let vn=0;vn<Ne;vn++)Yn?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,st.__webglTexture,K,je+vn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,st.__webglTexture,K),pi?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ht.__webglTexture,Pe,Tt+vn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ht.__webglTexture,Pe),K!==0?H.blitFramebuffer(ke,Ye,ke+Fe,Ye+Ce,Oe,et,Oe+Fe,et+Ce,H.COLOR_BUFFER_BIT,H.NEAREST):pi?H.copyTexSubImage3D(Be,Pe,Oe,et,Tt+vn,ke,Ye,Fe,Ce):H.copyTexSubImage2D(Be,Pe,Oe,et,ke,Ye,Fe,Ce);Y.bindFramebuffer(H.READ_FRAMEBUFFER,null),Y.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else pi?w.isDataTexture||w.isData3DTexture?H.texSubImage3D(Be,Pe,Oe,et,Tt,Fe,Ce,Ne,ft,Gt,gt.data):k.isCompressedArrayTexture?H.compressedTexSubImage3D(Be,Pe,Oe,et,Tt,Fe,Ce,Ne,ft,gt.data):H.texSubImage3D(Be,Pe,Oe,et,Tt,Fe,Ce,Ne,ft,Gt,gt):w.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Pe,Oe,et,Fe,Ce,ft,Gt,gt.data):w.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Pe,Oe,et,gt.width,gt.height,ft,gt.data):H.texSubImage2D(H.TEXTURE_2D,Pe,Oe,et,Fe,Ce,ft,Gt,gt);Y.pixelStorei(H.UNPACK_ROW_LENGTH,$t),Y.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ot),Y.pixelStorei(H.UNPACK_SKIP_PIXELS,fi),Y.pixelStorei(H.UNPACK_SKIP_ROWS,Vt),Y.pixelStorei(H.UNPACK_SKIP_IMAGES,fr),Pe===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&H.generateMipmap(Be),Y.unbindTexture()},this.initRenderTarget=function(w){de.get(w).__webglFramebuffer===void 0&&pe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?pe.setTextureCube(w,0):w.isData3DTexture?pe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?pe.setTexture2DArray(w,0):pe.setTexture2D(w,0),Y.unbindTexture()},this.resetState=function(){L=0,B=0,ee=null,Y.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var q0=1.7,ms=32,X0=i=>i.toFixed(4),fs=(i,e,t)=>{let n=Math.min(Math.max((t-i)/(e-i),0),1);return n*n*(3-2*n)},Yl=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},ps=(i,e)=>{let t=Math.floor(i),n=i-t;return Yl(t,e)*(1-n)+Yl(t+1,e)*n-.5};function*Y0(i,e){let t=[],n=(h,m,v)=>{let M=Math.random()*6.283;for(let p=0;p<h;p++){let f=M+(p+(Math.random()-.5)*.62)/h*6.283,x=i*m*(1+(Math.random()-.5)*v);t.push([Math.cos(f)*x,Math.sin(f)*x])}};e.forEach(h=>n(...h));for(let h=0,m=t.length;h<1;h++){let v=t[Math.floor(Math.random()*m)],M=Math.random()*6.283,p=i*(.13+.07*Math.random());t.push([v[0]+Math.cos(M)*p,v[1]+Math.sin(M)*p])}let s=Math.min(t.length,ms-1),r=Math.random()*3.14,a=Math.cos(r),o=Math.sin(r),c=1.7;t.length=s,n(13,1.2,.16),n(10,1.75,.1);let l=([h,m])=>[(h*a+m*o)/c,-h*o+m*a],u=(h,m)=>[h*c*a-m*o,h*c*o+m*a];for(let h=0;h<t.length;h++)t[h]=l(t[h]);let d=[];for(let h=0;h<s;h++){let[m,v]=t[h],M=[[-3,-3,-1],[3,-3,-1],[3,3,-1],[-3,3,-1]];for(let f=0;f<t.length&&M.length;f++){if(f===h)continue;let x=t[f][0]-m,b=t[f][1]-v,y=(t[f][0]**2+t[f][1]**2-m*m-v*v)/2,E=[];for(let T=0;T<M.length;T++){let g=M[T],S=M[(T+1)%M.length],F=g[0]*x+g[1]*b-y,P=S[0]*x+S[1]*b-y;if(F<=0&&E.push(g),F<=0!=P<=0){let U=F/(F-P);E.push([g[0]+(S[0]-g[0])*U,g[1]+(S[1]-g[1])*U,F<=0?f:g[2]])}}M=E}M=M.map(f=>[...u(f[0],f[1]),f[2]]);let p=[];for(let f=0;f<M.length;f++){let x=M[f],b=M[(f+1)%M.length],y=x[2],E=h>y;E&&([x,b]=[b,x]);let T=b[0]-x[0],g=b[1]-x[1],S=Math.hypot(T,g);if(S<1e-5)continue;let F=Math.min(h,y)*61+Math.max(h,y),P=Math.max(1,Math.min(40,Math.round(S/.0058))),U=[];for(let N=0;N<=P;N++){let z=N/P,C=Math.min(1,Math.min(z,1-z)*5)*(S*.21*ps(z*2.3+3,F)+.013*ps(z*S*34,F+7)+.0046*ps(z*S*95,F+19)+.0022*ps(z*S*210,F+31));U.push([x[0]+T*z-g/S*C,x[1]+g*z+T/S*C,y>=s])}E&&U.reverse(),U.pop(),p.push(...U)}p.length>2&&d.push({p}),yield}return d}function*Z0(i){let e=[],t=[],n=[],s=[],r=[],a=[],o=(m,v)=>new Te(m,v),c=[],l=i.length;for(let m=0;m<i.length;m++){let v=i[m],M=0,p=0,f=0,x=v.p,b=x.length;for(let z=0;z<b;z++){let A=x[z],C=x[(z+1)%b],L=A[0]*C[1]-C[0]*A[1];f+=L,M+=(A[0]+C[0])*L,p+=(A[1]+C[1])*L}let y=M/(3*f),E=p/(3*f),T=Math.sqrt(Math.abs(f)/2),g=Math.min(.085,.022+T*.34),S=Math.min(.0062,T*.07),F=z=>S*(.12+1.5*Yl(z,m*3+1)**2);c.push({x:y,y:E,size:T,thick:g});let P=(z,A,C,L,B,ee=m)=>{e.push(z-y,A-E,C),t.push(...L),n.push(y,E),s.push(ee,B)},U=x.map((z,A)=>{let C=x[(A+b-1)%b],L=x[(A+1)%b],B=L[0]-C[0],ee=L[1]-C[1],O=Math.hypot(B,ee)||1;return[z[0]-ee/O*F(A),z[1]+B/O*F(A)]}),N=[0,0,1];for(let z of is.triangulateShape(U.map(A=>o(A[0],A[1])),[]))for(let A of z)P(U[A][0],U[A][1],0,N,0);for(let z of is.triangulateShape(x.map(A=>o(A[0],A[1])),[]))for(let A of z)r.push(x[A][0],x[A][1],0),a.push(m);for(let z=0;z<b;z++){let A=(z+1)%b,C=x[z],L=x[A],B=U[A],ee=U[z],O=L[0]-C[0],X=L[1]-C[1],V=Math.hypot(O,X)||1,j=[X/V,-O/V,0],fe=[j[0]*.7,j[1]*.7,.7],Z=(ye,ce,Re,G,he,Ae)=>{for(let q of[ye,ce,Re,ye,Re,G])P(q[0],q[1],q[2],he,q[3],Ae)};Z([ee[0],ee[1],0,1],[C[0],C[1],-F(z),1],[L[0],L[1],-F(A),1],[B[0],B[1],0,1],fe);let le=ye=>4e-4+.0038*Math.max(0,.5+ps(ye/9,m*5+2)*1.2+.25*ps(ye/2.3,m*5+3))**1.3,oe=(ye,ce)=>{let Re=x[(ce+b-1)%b],G=x[(ce+1)%b],he=Math.hypot(G[0]-Re[0],G[1]-Re[1])||1;return[ye[0]+(G[1]-Re[1])/he*le(ce),ye[1]-(G[0]-Re[0])/he*le(ce),-Math.min(g,.034),3]};Z([C[0],C[1],-F(z),2],oe(C,z),oe(L,A),[L[0],L[1],-F(A),2],j),C[2]&&Z([C[0],C[1],0,2],[L[0],L[1],0,2],[L[0],L[1],-.075,3],[C[0],C[1],-.075,3],[-j[0],-j[1],0],l)}yield}let u=new Kt,d=(m,v,M)=>u.setAttribute(m,new Xt(v,M));d("position",e,3),d("normal",t,3),d("aC",n,2),d("aK",s,2);let h=new Kt;return h.setAttribute("position",new Xt(r,3)),h.setAttribute("aI",new Xt(a,1)),{g:u,h,info:c}}function*ql(i,e){return yield*Z0(yield*Y0(i,e))}var Xl=i=>{let e;do e=i.next();while(!e.done);return e.value},or="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",bu=`uniform float uAsp; uniform vec2 uO;
  vec4 put(vec3 p){ float w = 1. - p.z / ${X0(q0)}; return vec4(p.x * 2. / uAsp, p.y * 2., -p.z * .5 * w, w); }
  vec3 turn(vec4 q, vec3 v){ return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }`,wu=`uniform vec4 uNo[4];
  float quiet(vec2 p, float soft, float asp){ float c = 0.; for (int i = 0; i < 4; i++){ vec4 r = uNo[i]; vec2 o = max(r.xy - p, p - r.zw) * vec2(asp, 1.);
    c = max(c, (1. - smoothstep(0., soft, max(o.x, o.y))) * step(.001, r.z - r.x)); } return c; }`,Eu=`float lamp(sampler2D t, vec2 c, float R, float time){
    float r = length(c * vec2(1., .92)) / R;
    float a = texture2D(t, c * .46 + .21 + vec2(time * .006, time * .009)).r, b = texture2D(t, c.yx * 1.25 - time * .012).g;
    return exp(-r * r * 2.6) * smoothstep(.34, .62, a * .85 + b * .35); }`,Tu=`uniform sampler2D tZ; uniform float uAspZ;
  float shade(vec2 uv, float z){ float s = 0.; for (int i = 1; i <= 6; i++){ float t = float(i) * .0062; float o = texture2D(tZ, uv + vec2(-.62 / uAspZ, .78) * t).r * .2 - .05; s = max(s, smoothstep(.002, .022, o - z - t * .30) * (1. - float(i) * .09)); } return s; }`,$0="varying vec3 vP; void main(){ gl_FragColor = vec4((vP.z + .05) / .2, 0., 0., 1.); }",Mu=`attribute vec2 aC, aK; uniform vec4 uP[${ms}], uQ[${ms}]; ${bu}
  varying vec2 vRest; varying vec3 vN, vP; varying float vK, vOpen; varying vec2 vLoc;
  void main(){ int i = int(aK.x + .5); vec4 P = uP[i], Q = uQ[i];
    vec3 p = vec3(aC + uO, 0.) + P.xyz + turn(Q, position); vP = p; vN = turn(Q, normal); vK = aK.y; vOpen = P.w;
    vRest = vec2((aC.x + position.x + uO.x) / uAsp, aC.y + position.y + uO.y) + .5; vLoc = vec2(dot(position.xy, vec2(-normal.y, normal.x)), position.z);
    gl_Position = put(p); }`,J0=`uniform sampler2D tW, tS; uniform vec2 uM, uO; uniform float uAsp, uLight, uR, uDim, uFront, uSeam; uniform vec2 uPx; ${Tu} ${wu} ${Eu}
  uniform float uT; varying vec2 vRest; varying vec3 vN, vP; varying float vK, vOpen; varying vec2 vLoc;
  void main(){
    vec3 tex = texture2D(tW, vRest).rgb, n = normalize(vN); float l = dot(tex, vec3(.3, .59, .11));
    vec2 dm = vec2((uM.x - .5) * uAsp, uM.y - .5) - vP.xy;
    vec3 L = normalize(vec3(dm, .42)), K = normalize(vec3(-.5, .62, .6));
    // how much of the light behind reaches here: it stands at the middle of the break
    vec2 dc = vP.xy - uO; float near = lamp(tS, vRest * vec2(uAsp, 1.) - vec2(.5 * uAsp, .5) - uO, uR, uT) * uLight, on = smoothstep(.0, .22, vOpen);
    vec3 col; float a = 0.;
    if (vK < .5){
      // the face keeps its carving; as it turns, the light on it changes
      float turned = (dot(n, L) - L.z) * exp(-dot(dm, dm) * 1.6) * 2.2 + (dot(n, K) - K.z) * 2.4;
      col = tex * max(.62, 1. + turned * on) * (1. + .22 * min(1., near) * on) + vec3(.70, .80, .96) * max(0., turned) * .05 * on * uDim;
      col *= 1. - .50 * shade(gl_FragCoord.xy / uPx, vP.z);
      // light from the opening licks over the edges that lean into it
      col += tex * vec3(.75, .87, 1.) * max(0., dot(n, normalize(vec3(-dc, .10))) - .06) * near * .9 * on;
      // a lit face stays stone: it never burns out to white
      float top = max(col.r, max(col.g, col.b)); col *= mix(1., 1. / (1. + 1.2 * max(0., top - .32)), on);
    } else if (vK < 1.5){
      // the chipped edge. First only a seam that runs outward from the blow, dark, with a thread of light in it
      float r = texture2D(tS, vRest * vec2(uAsp, 1.) * 5.3).g, r2 = texture2D(tS, vRest * vec2(uAsp, 1.) * 1.9).r, d = length(dc) / uR;
      float seam = smoothstep(0., .12, uFront - d - r2 * .35) * uSeam * (1. - quiet(vRest, .1, uAsp));
      float thread = seam * exp(-d * d * 4.) * smoothstep(.38, .8, r) * smoothstep(.3, .7, r2) * (1. - on);
      float face = max(0., dot(n, K)), toHole = max(0., dot(n, normalize(vec3(-dc, .15))));
      vec3 stoneE = (tex * .8 + vec3(.075, .081, .094) * smoothstep(.2, .7, r) * (.10 + 1.0 * face * face + .5 * toHole * near)) * mix(1., uDim, .5) + vec3(.60, .72, .92) * near * (.16 + .42 * r);
      col = mix(mix(tex, vec3(.006, .007, .009), seam * .5), stoneE, on) + vec3(.46, .60, .86) * thread * .16; a = thread * .10;
    } else {
      // the raw sides: layered, darkest under the face, burning where the light comes round the back
      float d = vK - 2., grain = texture2D(tS, vec2(vLoc.x * 2.3, vLoc.y * 7.) + vRest).r, bed = texture2D(tS, vec2(vLoc.x * .5, vLoc.y * 19.)).g;
      float pit = texture2D(tS, vec2(vLoc.x * 6.1, vLoc.y * 13.) + vRest * 3.).r;
      float rough = max(.06, .22 + 1.05 * grain + .7 * (bed - .4) - .75 * smoothstep(.52, .78, pit));
      float back = smoothstep(.0, 1., d), lit = near * (.06 + 1.15 * back * back) * rough;
      col = vec3(.046, .050, .059) * rough * (1. + 1.4 * max(0., dot(n, K))) * uDim + mix(vec3(.38, .50, .70), vec3(.88, .92, .97), min(1., lit)) * lit;
      a = lit * .5 * on;
    }
    gl_FragColor = vec4(col, a);
  }`,K0=`attribute float aI; uniform vec4 uP[${ms}]; ${bu} varying vec2 vC; varying float vOpen, vTop;
  void main(){ vC = position.xy; vTop = position.y + uO.y; vOpen = uP[int(aI + .5)].w; gl_Position = put(vec3(position.xy + uO, 0.)); }`,Q0=`${Eu} uniform sampler2D tS; uniform float uLight, uR, uT; varying vec2 vC; varying float vOpen, vTop;
  void main(){
    // the logo and the menu are read against the stone, never against the light
    float I = uLight * lamp(tS, vC, uR, uT) * (1. - .86 * smoothstep(.30, .43, vTop)) * 1.9;
    vec3 c = mix(vec3(.10, .15, .24), vec3(.62, .74, .92), smoothstep(.02, .5, I)); c = mix(c, vec3(.80, .88, .98), smoothstep(.6, 1.3, I));
    gl_FragColor = vec4(vec3(.004, .005, .007) + c * min(1., I * 1.15), min(1., I));
  }`,j0=`uniform sampler2D tW; varying vec2 vUv; ${Tu} void main(){ gl_FragColor = vec4(texture2D(tW, vUv).rgb * (1. - .7 * shade(vUv, 0.)), 0.); }`,Su=`uniform sampler2D tW; uniform vec2 uStep; varying vec2 vUv;
  void main(){ float s = 0., w = 0.; for (int i = -6; i <= 6; i++){ float k = exp(-float(i * i) * .075); s += texture2D(tW, vUv + uStep * float(i)).a * k; w += k; } gl_FragColor = vec4(s / w); }`,ev=`uniform sampler2D tW; uniform vec2 uC; uniform float uSeed; varying vec2 vUv;
  void main(){ vec2 d = (uC - vUv) * .62; float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + uSeed) * 43758.5453), s = 0., k = 1.;
    for (int i = 0; i < 22; i++){ s += texture2D(tW, vUv + d * (float(i) + j) / 22.).a * k; k *= .945; }
    gl_FragColor = vec4(texture2D(tW, vUv).a, 0., 0., s / 12.5); }`,tv=`uniform sampler2D tW, tG, tR, tS; uniform vec2 uSh; uniform float uAsp, uT, uDim; ${wu} varying vec2 vUv;
  void main(){
    vec2 uv = vUv + uSh; vec3 c = texture2D(tW, uv).rgb;
    float g = texture2D(tG, uv).a, r = texture2D(tR, uv).a;
    vec2 p = vec2(uv.x * uAsp, uv.y);
    float sm = texture2D(tS, p * .55 + vec2(uT * .017, -uT * .012)).r * .9 + texture2D(tS, p.yx * .9 - uT * .015).g * .7;
    vec3 add = vec3(.44, .58, .88) * g * .50 + vec3(.60, .76, 1.) * r * (.05 + .50 * sm);
    float still = 1. - .8 * quiet(vUv, .16, uAsp); add *= still;
    // the stone beside a seam is lit by it: its own carving shows in that light, not a fog over it
    c += c * vec3(.86, .94, 1.) * min(g * 5.4, 2.1) * still;
    c = 1. - (1. - min(c, 1.)) * (1. - clamp(add, 0., 1.));
    gl_FragColor = vec4(c, 1.);
  }`,Zl=class{constructor(e,t,n,s){this.R=t,this.driven=s,this.age=0,this.goal=0,this.light=0,this.done=!1,this.held=!1,this.shut=0,this.n=n.info.length,this.uP=Array.from({length:ms},()=>new it),this.uQ=Array.from({length:ms},()=>new it(0,0,0,1)),this.u={...e,uP:{value:this.uP},uQ:{value:this.uQ},uO:{value:new Te},uR:{value:t},uLight:{value:0},uAge:{value:0},uFront:{value:0},uSeam:{value:1}},this.own=n,this.bits=n.info.map(r=>{let a=Math.hypot(r.x,r.y)/t,o=Math.atan2(r.y,r.x),c=1-fs(.05,.22,r.size),l=Math.random(),u=(.0022+.0084*a)*(.4+1*Math.random())*(s?1.25:1),d=(.016+.03*Math.random()+.022*c)*(Math.random()<.5?1:-1),h=o+Math.PI/2+(Math.random()-.5)*1.5;return{...r,r:a,holds:a>.45&&Math.random()<.42?.1:1,wait:.16+a*.55+Math.random()*.16,home:Math.random(),pull:1,hg:[Math.cos(o)*r.size*.8,Math.sin(o)*r.size*.8,-r.thick*.6],to:[Math.cos(o)*u,Math.sin(o)*u,.004+.017*l],ax:new ie(Math.cos(h),Math.sin(h),(Math.random()-.5)*.9).normalize(),an:d,w:3.1+.9*c+.5*Math.random(),p:[0,0,0],v:[0,0,0],o:0,ov:0,th:0,tv:0,ph:Math.random()*6.28}})}calm(e,t,n,s){for(let r of this.bits)r.pull=r.holds*(1-e((r.x+n)/t+.5,r.y+s+.5))}step(e,t,n){this.age+=e;let s=this.age,r=!0,a=0;this.driven||(this.held&&(this.shut=Math.max(this.shut,s+.9)),this.goal=s<this.shut?1:0);for(let c=0;c<this.n;c++){let l=this.bits[c],u;this.driven?u=fs(l.r*.34+l.home*.08,l.r*.34+l.home*.08+.42,this.goal*1.75):!l.gone&&s>=l.wait&&(l.gone=!0,l.ov+=.5*(1-.5*l.r)),this.driven||(u=s<l.wait?0:s<this.shut+l.home*.9+(1-l.r)*.45?1:0),u*=l.pull;{let T=this.driven?5.2:u>0?l.w:2.1;l.ov+=((u-l.o)*T*T-2*T*l.ov)*e}l.o+=l.ov*e,u===0&&l.o<6e-4&&Math.abs(l.ov)<.01?(l.o=0,l.ov=0):r=!1;let d=Math.max(0,l.o),h=d*d*(3-2*Math.min(d,1))*.35+d*.65,m=d*Math.min(1,s*.4),v=l.x+this.u.uO.value.x+l.to[0]-t.x,M=l.y+this.u.uO.value.y+l.to[1]-t.y,p=Math.exp(-(v*v+M*M)/.035)*t.k*d;l.th+=(p-l.th)*Math.min(1,e*2.6);let f=this.uP[c],x=this.uQ[c],b=n?0:1;f.set(l.to[0]*h+m*7e-4*Math.sin(s*.7+l.ph)*b+v*l.th*.022,l.to[1]*h+m*8e-4*Math.sin(s*.56+l.ph*2)*b+M*l.th*.022,l.to[2]*h+m*.0022*Math.sin(s*.47+l.ph*3)*b-l.th*.006,Math.min(1,d));let y=l.an*h+m*.0045*Math.sin(s*.62+l.ph)*b+l.th*.03,E=Math.sin(y/2);x.set(l.ax.x*E,l.ax.y*E,l.ax.z*E,Math.cos(y/2));{let[T,g,S]=l.hg,F=x.x,P=x.y,U=x.z,N=x.w,z=P*S-U*g+N*T,A=U*T-F*S+N*g,C=F*g-P*T+N*S,L=1-.45*Math.min(1,d);f.x-=2*(P*C-U*A)*L,f.y-=2*(U*z-F*C)*L,f.z-=2*(F*A-P*z)*L}a=Math.max(a,d)}let o=this.driven?fs(.12,.8,a)*.72:fs(.14,.85,a);this.light+=(o-this.light)*Math.min(1,e*(o>this.light?4.6:3.6)),this.u.uLight.value=this.light*(n?1:1+.05*Math.sin(s*2.3)+.035*Math.sin(s*5.1)),this.u.uAge.value=s,this.u.uFront.value=this.driven?this.goal*2.2:s*2.7,this.u.uSeam.value+=((this.driven?fs(0,.12,this.goal):s<this.shut||a>.12?1:0)-this.u.uSeam.value)*Math.min(1,e*(this.driven?1.8:3.4)),r&&(this.driven?this.goal<.002:s>1)&&this.u.uSeam.value<.02&&(this.done=!0)}};function Au(i,e,t){let n={value:new Te(1,1)},s={value:null},r={uAsp:{value:1},tZ:s,uPx:n,uNo:e.uNo,tW:{value:null},tS:e.tS,uM:e.uM,uT:e.uT,uDim:e.uDim},a=(q,ue,Me,we={})=>new pt({vertexShader:q,fragmentShader:ue,uniforms:Me,depthTest:!1,depthWrite:!1,...we}),o={...r,uP:{value:[]},uQ:{value:[]},uO:{value:new Te},uR:{value:.4},uLight:{value:0},uAge:{value:0}},c={depthTest:!0,depthWrite:!0,side:mn},l=new pn(-1,1,1,-1,0,1),u=new en,d=new _t(new Bt(2,2));d.frustumCulled=!1,u.add(d),r.uAspZ=r.uAsp;let h=a(or,j0,{tW:{value:null},tZ:s,uAspZ:r.uAsp}),m=a(or,Su,{tW:{value:null},uStep:{value:new Te}}),v=a(or,ev,{tW:{value:null},uC:{value:new Te(.5,.5)},uSeed:{value:0}}),M=a(or,tv,{tW:{value:null},tG:{value:null},tR:{value:null},tS:e.tS,uSh:{value:new Te},uAsp:r.uAsp,uT:e.uT,uDim:e.uDim,uNo:e.uNo}),p={minFilter:dt,magFilter:dt,depthBuffer:!1},f=new yt(4,4,p),x=new yt(4,4,{...p,depthBuffer:!0,samples:t?2:4}),b=new yt(4,4,p),y=new yt(4,4,p),E=new yt(4,4,p),T=new yt(4,4,{...p,depthBuffer:!0}),g=new yt(4,4,p),S=a(or,Su.replace(").a * k",").r * k"),{tW:{value:null},uStep:{value:new Te}});r.tW.value=f.texture;let F=new Qe,P=new Qe().setRGB(.25,0,0),U=null,N=[],z=null,A=0,C=0,L=0,B=0,ee=q=>{let ue=new en,Me=(Ze,Ge,Ve)=>{let ut=new _t(Ze,Ge);ut.frustumCulled=!1,ut.renderOrder=Ve,ue.add(ut)};q.mats=[a(K0,Q0,q.u),a(Mu,J0,q.u,c)],Me(q.own.h,q.mats[0],0),Me(q.own.g,q.mats[1],1),q.scene=ue;let we=a(Mu,$0,q.u,c),Ie=new en,be=new _t(q.own.g,we);return be.frustumCulled=!1,Ie.add(be),q.mats.push(we),q.high=Ie,q},O=q=>{q.own.g.dispose(),q.own.h.dispose(),q.mats.forEach(ue=>ue.dispose())},X=(q,ue)=>{let Me=0;for(let we of e.uNo.value){if(we.z-we.x<.001)continue;let Ie=Math.max(Math.max(we.x-q,q-we.z)*r.uAsp.value,Math.max(we.y-ue,ue-we.w));Me=Math.max(Me,1-fs(.02,.15,Ie))}return Me},V=q=>{let[ue,Me]=e.toScreen(q.at);q.u.uO.value.set((ue-.5)*r.uAsp.value,Me-.5)},j=q=>(q.at=e.toWall(q.x,q.y),V(q),q.calm(X,r.uAsp.value,q.u.uO.value.x,q.u.uO.value.y),q),fe=[[1,.08,.6],[3,.58,.4],[4,1,.24]],Z=[[2,.2,.6],[4,.58,.4],[6,.96,.24]],le={blow:null,tide:null},oe={blow:null,tide:null},ye=!1,ce={blow:()=>.4+.08*Math.random(),tide:()=>.78},Re={blow:fe,tide:Z},G=(q,ue,Me)=>ee(new Zl(r,ue,Me,q==="tide")),he=q=>{if(le[q]||oe[q])return;let ue=ce[q](),Me=oe[q]={R:ue,run:ql(ue,Re[q])},we=()=>{if(ye||oe[q]!==Me)return;if(Me.stone){le[q]=G(q,ue,Me.stone),oe[q]=null;return}let Ie=performance.now(),be;do be=Me.run.next();while(!be.done&&performance.now()-Ie<1);be.done&&(Me.stone=be.value),setTimeout(we,24)};setTimeout(we,24)},Ae=(q,ue)=>{let Me=le[q],we=oe[q];return!Me&&ue&&(Me=we?G(q,we.R,we.stone||Xl(we.run)):G(q,.44,Xl(ql(.44,Re[q]))),oe[q]=null),Me&&(le[q]=null),he(q),Me};return{get active(){return N.length>0},strike(q,ue){let Me=N.find(be=>!be.driven&&Math.hypot(be.u.uO.value.x-(q-.5)*r.uAsp.value,be.u.uO.value.y-(ue-.5))<be.R*.8);if(A=.32,Me){Me.shut=Me.age+1.5,Me.held=!0;for(let be of Me.bits)be.ov+=.35*Math.random()*be.pull;return}let we=N.filter(be=>!be.driven);if(we.length>2&&(we[0].shut=Math.min(we[0].shut,we[0].age)),we.length>3||X(q,ue)>.85)return;let Ie=Ae("blow",!0);Ie.x=q,Ie.y=ue,Ie.shut=1.7,Ie.held=!0,N.push(j(Ie))},release(){for(let q of N)q.held=!1},tide(q,ue,Me){if(z&&q>.06&&Math.abs(z.u.uO.value.y-(Me-.5))>.62&&(z.goal=0,z.left=!0,z=null),!z){if(q<.03||N.length>4)return;let we=Ae("tide");if(!we)return;z=we,z.x=ue,z.y=Me,N.push(j(z))}z.goal=q},size(q,ue,Me){let we=Math.round(q*Me),Ie=Math.round(ue*Me);r.uAsp.value=q/ue,f.setSize(we,Ie),x.setSize(we,Ie),n.value.set(we,Ie);for(let be of[b,y,E,T,g])be.setSize(we>>2,Ie>>2)},step(q,ue){let Me=e.uM.value,we=r.uAsp.value,Ie=(Me.x-.5)*we,be=Me.y-.5,Ze=Math.hypot(Ie-L,be-B)/Math.max(q,.001);C+=(Math.min(1,Ze*1.4)-C)*Math.min(1,q*4),L=Ie,B=be,A*=Math.exp(-q*6.5);for(let Ve of N)V(Ve),Ve.driven&&Ve.calm(X,we,Ve.u.uO.value.x,Ve.u.uO.value.y),Ve.step(q,{x:Ie,y:be,k:C},ue);for(let Ve=N.length-1;Ve>=0;Ve--)N[Ve].done&&(O(N[Ve]),N[Ve]===z&&(z=null),N.splice(Ve,1));let Ge=e.uT.value;M.uniforms.uSh.value.set(A*.0021*Math.sin(Ge*71),A*.003*Math.sin(Ge*83+1))},draw(q){i.setRenderTarget(f),q();let ue=(Ge,Ve)=>{d.material=Ge,i.setRenderTarget(Ve),i.render(u,l)},Me=i.autoClear,we=i.getClearAlpha();i.getClearColor(F),i.setClearColor(P,1),i.setRenderTarget(T),i.clear(),i.autoClear=!1;for(let Ge of N)i.render(Ge.high,l);i.setClearColor(F,we),i.autoClear=Me,S.uniforms.tW.value=T.texture,S.uniforms.uStep.value.set(.55/T.width,0),ue(S,g),S.uniforms.tW.value=g.texture,S.uniforms.uStep.value.set(0,.55/T.height),ue(S,T),s.value=T.texture,h.uniforms.tW.value=f.texture,ue(h,x),i.autoClear=!1;for(let Ge of N)i.clearDepth(),i.render(Ge.scene,l);i.autoClear=Me;let Ie=b.width,be=b.height,Ze=N[0];for(let Ge of N)Ge.light>Ze.light&&(Ze=Ge);m.uniforms.tW.value=x.texture,m.uniforms.uStep.value.set(1.6/Ie,0),ue(m,b),m.uniforms.tW.value=b.texture,m.uniforms.uStep.value.set(0,1.6/be),ue(m,y),v.uniforms.tW.value=y.texture,Ze&&v.uniforms.uC.value.set(Ze.u.uO.value.x/r.uAsp.value+.5,Ze.u.uO.value.y+.5),v.uniforms.uSeed.value=e.uT.value%7,ue(v,E),m.uniforms.tW.value=y.texture,m.uniforms.uStep.value.set(4.2/Ie,0),ue(m,b),m.uniforms.tW.value=b.texture,m.uniforms.uStep.value.set(0,4.2/be),ue(m,y),M.uniforms.tW.value=x.texture,M.uniforms.tG.value=y.texture,M.uniforms.tR.value=E.texture,ue(M,null)},async warm(){let q=G("blow",.4,Xl(ql(.4,fe)));q.x=q.y=.5,q.at=e.toWall(.5,.5),q.held=!0,q.shut=9;for(let ue of[h,m,S,v,M])d.material=ue,await i.compileAsync(u,l);return await i.compileAsync(q.scene,l),await i.compileAsync(q.high,l),ue=>{N.push(q);for(let we=0;we<6;we++)q.step(.05,{x:9,y:9,k:0},!1);this.draw(ue);let Me=N.indexOf(q);Me>=0&&N.splice(Me,1),U=q,he("blow"),he("tide")}},dispose(){ye=!0,N.forEach(O),N.length=0;for(let q in le)le[q]&&O(le[q]);U&&O(U),[f,x,b,y,E,T,g,h,m,S,v,M].forEach(q=>q.dispose())}}}var hi=matchMedia("(prefers-reduced-motion: reduce)").matches,Zt={l:.3182,r:.6818,m:.5,b:.0395,t:.8272,a:1920/1088},lr=4.4,nv=1.38,iv="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",cn=i=>i.toFixed(4),sv=`uniform sampler2D tG, tGh, tI, tS, tT, tK;
  uniform vec2 uRes, uM; uniform vec4 uFlash, uBox; uniform vec4 uNo[4];
  uniform float uT, uP, uY, uH, uB, uDim, uOpen;
  uniform vec2 uA, uSh;      // the two leaves' turn; the tremor of the ground
  uniform vec4 uBo;          // lightning in the clouds behind: where, how wide it glows, how bright the bolt is
  uniform float uL, uGu, uKn, uCr, uZ;   // light let through; smoke thrown out; the blow; how far the cracks ran; the eye's step back
  varying vec2 vUv;
  const vec4 D = vec4(${cn(Zt.l)}, ${cn(Zt.b)}, ${cn(Zt.r)}, ${cn(Zt.t)});
  const float MID = ${cn(Zt.m)}, IA = ${cn(Zt.a)};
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
      float ph = (side < 0. ? uA.x : uA.y) * ${cn(nv)}, cp = cos(ph), sn = sin(ph);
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
  }`;function Cu(i){let e=new kn(new Uint8Array([0,0,0,255]),1,1);e.needsUpdate=!0;let t={...i,uA:{value:new Te},uSh:{value:new Te},uBo:{value:new it(.3,.7,0,0)},uL:{value:0},uGu:{value:0},uKn:{value:0},uCr:{value:0},uZ:{value:1},uD:{value:0},tG:{value:e},tGh:{value:e},tI:{value:e},uP:{value:0},uY:{value:1},uH:{value:.8},uB:{value:.1},uBox:{value:new it}};return new pt({uniforms:t,vertexShader:iv,fragmentShader:sv,transparent:!0,depthTest:!1})}var Pu=Ut?["gate-m.webp","gate-h.webp","gate-storm.webp"]:["gate.webp","gate-h.webp","gate-storm.webp"];function Iu(i){let e=Ut?40:100,t=Ut?90:260,n=new qs,s=new Bt(2,2);n.index=s.index,n.setAttribute("position",s.attributes.position);let r=11,a=()=>(r=r*16807%2147483647)/2147483647,o=[];for(let d=0;d<e;d++)o.push([a(),a(),a(),Math.pow(a(),2.2),0]);o.sort((d,h)=>d[3]-h[3]);for(let d=0;d<t;d++)o.push([a(),a(),a(),a(),1]);n.setAttribute("iS",new es(new Float32Array(o.flatMap(d=>d.slice(0,4))),4)),n.setAttribute("iK",new es(new Float32Array(o.map(d=>d[4])),1)),n.instanceCount=o.length;let c=(Zt.r-Zt.l)*Zt.a/(Zt.t-Zt.b)/2,l=new pt({uniforms:i.uniforms,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`attribute vec4 iS; attribute float iK;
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
  }`.replace("/ PR","/ uPr").replace("uniform float uL","uniform float uPr, uL")});i.uniforms.uPr=i.uniforms.uPr||{value:1};let u=new _t(n,l);return u.frustumCulled=!1,u}function Jl(i,e){let t=(Zt.r-Zt.l)*Zt.a/(Zt.t-Zt.b),n=i/e;if(n>.9){let r=Math.min(.8,n*.5/t);return{h:r,b:.105+(.8-r)*.4,w:r*t/n}}let s=Math.min(.6,.84*n/t);return{h:s,b:1-.115-s,w:s*t/n}}var Vn=(i,e,t)=>{let n=Math.min(Math.max((t-i)/(e-i),0),1);return n*n*(3-2*n)},Li=.25,$l=(i,e,t)=>i<0?0:i<e?i/e:Math.exp(-(i-e)/t),lo=[[0,0],[Li,0],[.31,.13],[.4,.15],[.56,.47],[.64,.5],[.97,1],[1,1]],Ru=i=>{for(let e=1;e<lo.length;e++)if(i<=lo[e][0]){let[t,n]=lo[e-1],[s,r]=lo[e];return n+(r-n)*Vn(t,s,i)}return i<0?0:1};function co(i,e){let t=document.querySelector("[data-gate]");if(!t)return()=>0;let n=[...t.querySelectorAll("[data-gate-calm]")],s=t.querySelector(".gate__in"),r=[...document.querySelectorAll(".sv__list, .sv__clients, .case__cta, .case__quote")],a="",o=-1,c=0,l=0,u=0,d=[[.03,.4],[.105,.7],[.185,1]],h=9,m=0,v=99,M=99,p=2,f=9,x=0,b=0,y=2.2,E={a:[0,0],sh:[0,0],bo:[.3,.7,0,0],L:0,gu:0,kn:0,cr:0,z:1,d:0},T=S=>{h<.33||(h=0,m=S)},g=()=>{c=Ue.w,l=Ue.lvh;let S=Jl(c,l),F=Ue.svh,P=(1-S.b-S.h)*l,U=S.h*l;t.style.setProperty("--dt",P.toFixed(1)+"px"),t.style.setProperty("--dh",Math.min(U,F-P).toFixed(1)+"px"),t.style.setProperty("--dw",(S.w*c).toFixed(1)+"px")};return g(),addEventListener("resize",g,{signal:e}),(!i||hi)&&t.classList.add("is-lit","is-open"),t.addEventListener("focusin",S=>{S.target.matches(":focus-visible")&&t.classList.add("is-lit","is-open")},{signal:e}),S=>{let F=t.getBoundingClientRect(),P=Ue.svh;if(F.top>P*1.05)return i&&i.gate(0,1),o=-1,0;let U=Math.max(0,Math.min(1,F.top/P)),N=hi?1:Math.max(0,Math.min(1,-F.top/Math.max(1,(F.height-P)*.9))),z=o;if(u+=S,o<0||hi)o=N;else{let le=N-o,oe=(.095+.125*Math.abs(le))*S;o+=Math.max(-oe*1.5,Math.min(oe,le*(1-Math.exp(-S*6))))}for(let[le,oe]of d)z>=0&&z<le&&o>=le&&T(oe);U<.3&&o<.16?(y-=S)<0&&(T(.45+Math.random()*.3),y=2.6+Math.random()*2.6):y=1.4,z>=0&&z<Li&&o>=Li&&(v=0,f=0,x=1,b=1);for(let le of[.31,.56])z>=0&&z<le&&o>=le&&(M=0);o<Li-.03&&(v=99),h+=S,v+=S,M+=S,f+=S;let A=m*Math.exp(-h*7)*Math.min(1,h*30),C=v<20?Math.min(1,v*9)*Math.exp(-v*.62):0,L=M<9?Math.exp(-M*5):0,B=v<20?Math.exp(-v*2.6):0,ee=Math.min(1,Math.abs(o-Math.max(z,0))/Math.max(S,.001)*5);E.kn=hi?0:Math.max(A,.9*B);let O=Ru(o),X=Ru(o<.34?o*.92:(o-.0272*(1+3.5*Math.sin(Math.min(1,(o-.34)/.66)*Math.PI)))/.9728),V=O>.01&&O<.99?ee:0;E.a[0]=Math.max(0,O+A*.034-.014*L*Math.sin(Math.min(1,M*3)*Math.PI)+V*.0035*Math.sin(u*47)),E.a[1]=Math.max(0,X+A*.026*Math.cos(h*30)+V*.0035*Math.sin(u*41+1));let j=Math.min(O,X),fe=hi?0:.0085*A+.0125*B+.0048*L+7e-4*V;E.sh[0]=fe*Math.sin(u*61)*.7,E.sh[1]=fe*Math.sin(u*73+1.3),E.L=Math.max(Vn(0,.36,(O+X)/2),C*Vn(0,.18,v)*.8),E.cr=.16*Vn(.03,.06,o)+.18*Vn(.105,.135,o)+.22*Vn(.185,.215,o)+.54*Vn(Li,.36,o),E.d=Vn(Li-.005,.74,o),E.z=1-.055*(1-Vn(.1,.98,o))-.01*B,E.gu=hi?.12:Math.min(1.25,C*1+.16*E.L+(M<9?.38*Math.min(1,M*6)*Math.exp(-M*1.6):0)),!hi&&o>Li&&(p-=S)<0&&f>1.6&&(f=0,x=.45+Math.random()*.55,b=Math.random()<.4?1:0,E.bo[0]=.22+Math.random()*.5,E.bo[1]=.68+Math.random()*.16,p=2.4+Math.random()*4),E.bo[2]=x*(.7*$l(f,.06,.13)+$l(f-.26,.1,.55)),E.bo[3]=b*$l(f-.02,.03,.16),i&&i.gate((O+X)/2,U,E),!hi&&i&&(t.classList.toggle("is-lit",U<.12),t.classList.toggle("is-open",j>(t.classList.contains("is-open")?.62:.78))),s.style.setProperty("--o",j.toFixed(3));let Z=fe>4e-4?`translate3d(${(-E.sh[0]*c*.55).toFixed(2)}px,${(E.sh[1]*l*.55).toFixed(2)}px,0)`:"";if(Z!==a&&(s.style.transform=a=Z),i){let le=U>.02?r.map(oe=>oe.getBoundingClientRect()).filter(oe=>oe.bottom>0&&oe.top<P):[];i.avoid([...le,...n.map(oe=>oe.getBoundingClientRect())].slice(0,4))}return U<.001?2:1}}var ui=matchMedia("(prefers-reduced-motion: reduce)").matches,Kl=matchMedia("(pointer: coarse)").matches,ho=new Map;function fo(i,e){if(ho.has(i))return ho.get(i).then(n=>(e(1,1),n));let t=av(i,e);return ho.set(i,t),t.catch(()=>ho.delete(i)),t}var rv=i=>new Promise(e=>setTimeout(e,i));async function av(i,e){for(let t=0;;t++)try{return await ov(i,e)}catch(n){if(t>=3)throw n;await rv(500*2**t)}}async function ov(i,e){let t=new AbortController,n=0,s=()=>{clearTimeout(n),n=setTimeout(()=>t.abort(),12e3)};s();try{let r=await fetch(i,{signal:t.signal});if(!r.ok)throw new Error(i+" "+r.status);let a=+r.headers.get("content-length")||0,o;if(!r.body||!a)o=await r.blob(),e(1,1);else{let c=r.body.getReader(),l=[],u=0;for(;;){let{done:d,value:h}=await c.read();if(d)break;s(),l.push(h),u+=h.length,e(u,a)}o=new Blob(l,{type:"image/webp"})}return clearTimeout(n),await lv(o)}finally{clearTimeout(n)}}async function lv(i){try{return await createImageBitmap(i,{imageOrientation:"flipY"})}catch{}let e=URL.createObjectURL(i),t=new Image;try{t.src=e,await t.decode();let n=document.createElement("canvas");n.width=t.naturalWidth,n.height=t.naturalHeight;let s=n.getContext("2d");return s.translate(0,n.height),s.scale(1,-1),s.drawImage(t,0,0),n}finally{URL.revokeObjectURL(e)}}function uo(i){if(console.warn("wall:",i),!/[?&]tani/.test(location.search))return;let e=document.createElement("pre");e.setAttribute("data-keep",""),e.style.cssText="position:fixed;left:8px;right:8px;top:90px;z-index:99;margin:0;padding:10px;background:#000;color:#fff;font:12px/1.4 monospace;white-space:pre-wrap",e.textContent=`${i&&i.name}: ${i&&i.message}
${navigator.userAgent}
${innerWidth}x${innerHeight} lvh ${Ue.lvh} dpr ${devicePixelRatio}`,document.body.append(e)}var Ql="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",cv=`uniform sampler2D tPrev; uniform vec2 uA, uB; uniform float uK, uDecay, uAsp; varying vec2 vUv;
  float seg(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0., 1.); return length(pa - ba * h); }
  void main(){
    float v = texture2D(tPrev, vUv).r * uDecay;
    vec2 s = vec2(uAsp, 1.);
    float dd = seg(vUv * s, uA * s, uB * s);
    v += uK * exp(-dd * dd / .0065);
    gl_FragColor = vec4(min(v, 1.6), 0., 0., 1.);
  }`,hv=`varying vec2 vUv;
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
  }`,uv=`uniform sampler2D tA0, tA1, tH0, tH1, tT, tS;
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
    col += alb * vec3(.80, .90, 1.10) * fl * 2.35 * (.45 + .75 * h);
    // the lamp's light: cool silver on the faces, a breath of champagne on the polished crowns
    col += alb * vec3(.92, .95, 1.) * rake * lift * 1.05 * (.6 + .7 * h);
    col += vec3(1., .93, .8) * spec * lift * .5 * (.5 + l);
    col += vec3(.75, .8, .9) * (spec * .08 * (1. - lift) + spec2 * .035 * thin) * (.4 + l);
    // under the hand the hollows sink into shadow, so the raised parts stand clear of the stone
    col *= mix(1., .45 + .75 * smoothstep(.08, .55, h), lift * .8);
    // old stone has no mirrors: the brightest faces are held back
    float top = dot(col, vec3(.3, .59, .11)); col /= 1. + max(0., top - .46) * 1.0;
    // the veil itself: it hides the stone, and shows only where some light finds it
    vec3 air = vec3(.62, .70, .84) * (.020 + .105 * glow + .46 * fall + .06 * near * uOpen);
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
  }`;function po(i,e,t={}){let n=!!t.menu,s=null;for(let Y of["high-performance","default"])try{s=new ci({canvas:i,alpha:n,antialias:!1,premultipliedAlpha:!1,powerPreference:Y});break}catch(Se){if(Y==="default")return uo(Se),null}let r=Math.min(devicePixelRatio||1,Ut?1.5:1.25);s.outputColorSpace=Si,s.setPixelRatio(r),s.setClearColor(328966,n?0:1);let a=new en,o=new pn(-1,1,1,-1,0,1),c=new _t(new Bt(2,2));a.add(c);let l=()=>new yt(192,108,{type:tn,minFilter:dt,magFilter:dt,depthBuffer:!1}),u=l(),d=l(),h=new pt({uniforms:{tPrev:{value:null},uA:{value:new Te},uB:{value:new Te},uK:{value:0},uDecay:{value:.98},uAsp:{value:1}},vertexShader:Ql,fragmentShader:cv,depthTest:!1}),m=new wt;m.wrapS=m.wrapT=Bn,m.minFilter=zt,m.colorSpace=Rt,m.flipY=!1;let v=new yt(Ut?768:1024,Ut?768:1024,{type:tn,minFilter:dt,magFilter:dt,wrapS:Bn,wrapT:Bn,depthBuffer:!1}),M=new pt({vertexShader:Ql,fragmentShader:hv,depthTest:!1}),p={tK:{value:v.texture},tS:{value:m},uStorm:{value:t.storm??1},uFlash:{value:new it(.5,1,0,0)},tA0:{value:null},tA1:{value:null},tH0:{value:null},tH1:{value:null},tT:{value:null},uRes:{value:new Te(1,1)},uImg:{value:new Te(1920,7400)},uM:{value:new Te(.5,.5)},uT:{value:0},uOpen:{value:n?0:1},uInk:{value:n?1:0},uPan:{value:t.pan??Math.random()},uScroll:{value:0},uSplit:{value:.5},uDim:{value:t.dim??1},uF:{value:.6},uNo:{value:[0,1,2,3].map(()=>new it)},uFoot:{value:0},uEdge:{value:Ut?1:0},uZoom:{value:1},uZc:{value:new Te(.5,.5)}},f=new pt({uniforms:p,vertexShader:Ql,fragmentShader:uv,transparent:n,depthTest:!1}),x=t.gate?Cu({uRes:p.uRes,uM:p.uM,uFlash:p.uFlash,uNo:p.uNo,uT:p.uT,tS:p.tS,tK:p.tK,tT:p.tT,uDim:{value:1},uOpen:p.uOpen}):null,b=x?new en:null;x&&b.add(Iu(x));let y=!1,E=.95,T=()=>p.uF.value*p.uImg.value.x/p.uImg.value.y/(Ue.w/Ue.lvh),g=(Y,Se)=>{let de=Math.asin(Math.min(1,Math.max(-1,(Y*2-1)*Math.sin(E))));return[p.uPan.value+de/E*p.uF.value*.5,p.uScroll.value+(.5-(Se-.5)*(1+.1*(1-Math.cos(de))))*T()]},S=([Y,Se])=>{let de=Math.min(1.5,Math.max(-1.5,(Y-p.uPan.value)/(p.uF.value*.5)*E));return[(Math.sin(de)/Math.sin(E)+1)/2,.5-((Se-p.uScroll.value)/T()-.5)/(1+.1*(1-Math.cos(de)))]},F=n||ui?null:Au(s,{tS:p.tS,uM:p.uM,uT:p.uT,uDim:p.uDim,uNo:p.uNo,toWall:g,toScreen:S},Ut),P=!1,U=()=>{c.material=f,s.render(a,o)},N={zoom:1,scroll:t.scroll??0,dim:t.dim??1,open:n?0:1,want:n?0:1,spin:t.spin??.006,kick:0,brk:0,running:!1},z=new Te(.5,.5),A=new Te(.5,.5),C=new Te(.5,.5),L=0,B=0,ee=0,O=0,X=!1,V=!1,j=t.signal,fe=9,Z=Y=>{A.set(Y.clientX/Ue.w,1-Y.clientY/Ue.lvh),fe=0};addEventListener("pointermove",Z,{passive:!0,signal:j}),Kl&&addEventListener("pointerdown",Z,{passive:!0,signal:j});let le=i.previousElementSibling&&i.previousElementSibling.matches(".still")?i.previousElementSibling:null,oe=Y=>{i.classList.toggle("is-live",Y),le&&le.classList.toggle("is-off",Y)};i.addEventListener("webglcontextlost",()=>{V||oe(!1)},{signal:j}),i.addEventListener("webglcontextrestored",()=>{!V&&X&&oe(!0)},{signal:j}),i.addEventListener("webglcontextrestored",()=>{V||(c.material=M,s.setRenderTarget(v),s.render(a,o),s.setRenderTarget(null))},{signal:j});let ye=2.4,ce=9,Re=0,G=[.5,.5],he=(Y,Se,de)=>{ce=0,Re=de,p.uFlash.value.x=Y,p.uFlash.value.y=Se,ye=4.2+Math.random()*5},Ae=(Y,Se,de)=>Y<0?0:Y<Se?Y/Se:Math.exp(-(Y-Se)/de);function q(Y){ce+=Y,!ui&&(ye-=Y)<0&&he(Math.random()<.5?Math.random()*.3:.7+Math.random()*.3,.45+Math.random()*.6,.62+Math.random()*.38),p.uFlash.value.z=Re*(.55*Ae(ce,.09,.16)+Ae(ce-.3,.12,.62));let Se=x&&y?x.uniforms.uY.value:1,de=Se>0&&Se<1?Math.min(1,5*Se*(1-Se)):0;!F||!P||(de>N.brk?F.tide(de*.6,.5,.12):F.tide(N.brk,G[0],G[1]),F.active&&F.step(Y,!1))}if(F){let Y=pe=>pe.target.closest&&pe.target.closest("a, button, video, input, select, textarea, label, [data-menu]"),Se={x:0,y:0,t:0},de=pe=>{let R=pe.clientX/Ue.w,_=1-pe.clientY/Ue.lvh,D=x&&y?x.uniforms.uY.value:1;!P||D<1&&_<1-D||(F.strike(R,_),ye>1.2&&ce>2&&he(R,_+.3,.3))};addEventListener("pointerdown",pe=>{if(pe.button||Y(pe)){Se.t=0;return}Se.x=pe.clientX,Se.y=pe.clientY,Se.t=performance.now(),pe.pointerType!=="touch"&&de(pe)},{passive:!0,signal:j}),addEventListener("pointerup",pe=>{pe.pointerType==="touch"&&Se.t&&performance.now()-Se.t<450&&Math.hypot(pe.clientX-Se.x,pe.clientY-Se.y)<10&&de(pe),F.release()},{passive:!0,signal:j});for(let pe of["pointercancel","blur"])addEventListener(pe,()=>F.release(),{signal:j})}let ue=0,Me=0,we=0;function Ie(){let Y=Ue.w,Se=Ue.lvh;if(Y===ue&&Se===Me&&r===we)return;ue=Y,Me=Se,we=r,s.setSize(Y,Se,!1),F&&F.size(Y,Se,r),x&&(x.uniforms.uPr.value=r),p.uRes.value.set(Y,Se),h.uniforms.uAsp.value=Y/Se;let de=Y/Se;if(x){let pe=Jl(Y,Se);x.uniforms.uH.value=pe.h,x.uniforms.uB.value=pe.b}p.uF.value=Math.min(Math.max(.56*de/1.6,.34),.78)}let be=Ut?["wall-m0.webp","wall-m1.webp","wall-mh0.webp","wall-mh1.webp","smoke.webp"]:["wall-0.webp","wall-1.webp","wall-h0.webp","wall-h1.webp","smoke.webp"],Ze=be.map(()=>0),Ge=be.map(()=>1),Ve=Promise.all(be.map((Y,Se)=>fo(`${e}assets/img/${Y}`,(de,pe)=>{Ze[Se]=de,Ge[Se]=pe,t.onProgress&&t.onProgress(Ze.reduce((R,_)=>R+_,0)/Math.max(1,Ge.reduce((R,_)=>R+_,0)))}))).then(Y=>{if(V)throw new Error("gone");m.image=Y.pop(),m.needsUpdate=!0;let Se=Y.map(R=>{let _=new wt(R);return _.colorSpace=Rt,_.flipY=!1,_.wrapS=Bn,_.wrapT=dn,_.minFilter=zt,_.magFilter=dt,_.anisotropy=4,_.generateMipmaps=!0,_.needsUpdate=!0,_});[p.tA0.value,p.tA1.value,p.tH0.value,p.tH1.value]=Se;let de=Y[0].height,pe=Y[1].height;p.uImg.value.set(Y[0].width,de+pe),p.uSplit.value=de/(de+pe),Ie(),addEventListener("resize",Ie,{signal:j}),c.material=M,s.setRenderTarget(v),s.render(a,o),s.setRenderTarget(null),c.material=f,s.compile(a,o),s.render(a,o),X=!0,oe(!0),F&&F.warm().then(R=>{V||(R(U),s.setRenderTarget(null),X&&U(),P=!0)}).catch(R=>uo(R))});Ve.catch(Y=>{V||uo(Y)});let ut=()=>new Promise(Y=>"requestIdleCallback"in window?requestIdleCallback(Y,{timeout:1500}):setTimeout(Y,300));x&&Ve.then(async()=>{let Y=await Promise.all(Pu.map(de=>fo(`${e}assets/img/${de}`,()=>{}))),Se=["tG","tGh","tI"];for(let de=0;de<3;de++){if(await ut(),V)return;let pe=new wt(Y[de]);pe.colorSpace=Rt,pe.flipY=!1,pe.anisotropy=4,pe.minFilter=zt,pe.wrapS=pe.wrapT=ei,pe.needsUpdate=!0,x.uniforms[Se[de]].value=pe,s.initTexture(pe)}await ut(),!V&&(c.material=x,await s.compileAsync(a,o),c.material=f,!V&&(await s.compileAsync(b,o),!V&&(y=!0)))}).catch(Y=>{V||uo(Y)});let Et=0,H=0,kt=Y=>{!Ut||Y>200||(H++,Et+=Y>24?1:0,!(H<90)&&(Et>45&&r>.9&&(r=Math.max(.9,r-.3),s.setPixelRatio(r),Ie()),H=Et=0))};function rt(Y){if(V)return;if(t.hold&&t.hold()){ee=requestAnimationFrame(rt);return}kt(Y-B);let Se=Math.min(Math.max(Y-B,0)/1e3,1/20);B=Y,O+=Se,fe+=Se,Kl&&!ui&&fe>2.5&&A.set(.5+.34*Math.sin(O*.31),.66+.2*Math.cos(O*.23)),Ut&&(p.uFoot.value+=(Math.max(0,1-innerHeight/Ue.lvh)-p.uFoot.value)*Math.min(1,Se*8)),N.open+=(N.want-N.open)*Math.min(1,Se*(N.want?1.7:2.6)),Math.abs(N.want-N.open)<.002&&(N.open=N.want),z.lerp(A,Math.min(1,Se*(Kl&&fe>2.5?1.2:9)));let de=z.distanceTo(C)/Math.max(Se,.001);L+=(de-L)*Math.min(1,Se*8);let pe=ui?0:Math.min(1.35,L*.95)*N.open;q(Se),N.kick*=Math.exp(-Se*1.6),p.uPan.value+=(ui?0:N.spin+N.kick)*Se,h.uniforms.tPrev.value=u.texture,h.uniforms.uA.value.copy(C),h.uniforms.uB.value.copy(z),h.uniforms.uK.value=pe*Se*9,h.uniforms.uDecay.value=Math.exp(-Se/.9),c.material=h,s.setRenderTarget(d),s.render(a,o),[u,d]=[d,u],c.material=f,s.setRenderTarget(null),p.tT.value=u.texture,p.uT.value=O,p.uOpen.value=N.open,p.uM.value.copy(z),p.uScroll.value+=(N.scroll-p.uScroll.value)*Math.min(1,Se*6),p.uDim.value+=(N.dim-p.uDim.value)*Math.min(1,Se*3),p.uZoom.value+=(N.zoom-p.uZoom.value)*Math.min(1,Se*1.9);let R=x&&y?x.uniforms.uY.value:1;if(R>0&&(F&&F.active?F.draw(U):s.render(a,o)),R<1&&(c.material=x,s.autoClear=R<=0,s.render(a,o),s.autoClear=!1,x.uniforms.uL.value>.001&&s.render(b,o),s.autoClear=!0),C.copy(z),n&&N.open===0&&N.want===0){N.running=!1,ee=0,s.setClearColor(0,0),s.clear();return}ee=requestAnimationFrame(rt)}function lt(){N.running||!X||(N.running=!0,B=performance.now(),ee=requestAnimationFrame(rt))}return{loaded:Ve,run:lt,size:Ie,stop(){cancelAnimationFrame(ee),ee=0,N.running=!1},destroy(){V=!0,cancelAnimationFrame(ee),ee=0,N.running=!1,F&&F.dispose(),u.dispose(),d.dispose(),v.dispose(),h.dispose(),M.dispose(),f.dispose(),x&&x.dispose(),b&&b.children.forEach(Y=>{Y.geometry.dispose(),Y.material.dispose()}),s.dispose(),s.forceContextLoss()},set scroll(Y){N.scroll=Y},set dim(Y){N.dim=Y},kick(Y){N.kick+=Y},gate(Y,Se,de){if(!x)return;let pe=x.uniforms;pe.uP.value=Y,pe.uY.value=Se,de&&(pe.uA.value.set(de.a[0],de.a[1]),pe.uSh.value.set(de.sh[0],de.sh[1]),pe.uBo.value.set(...de.bo),pe.uL.value=de.L,pe.uGu.value=de.gu,pe.uKn.value=de.kn,pe.uCr.value=de.cr,pe.uZ.value=de.z,pe.uD.value=de.d)},shatter(Y,Se,de){N.brk=ui?0:Y,Se!==void 0&&(G=[Se,de])},thunder:(Y,Se,de)=>{!ui&&ce>1.6&&he(Y,Se,de)},avoid(Y){let Se=Ue.w,de=Ue.lvh;p.uNo.value.forEach((pe,R)=>{let _=Y[R];!_||_.width<1||_.bottom<0||_.top>de?pe.set(0,0,0,0):pe.set(_.left/Se,1-_.bottom/de,_.right/Se,1-_.top/de)})},open(Y){N.want=Y?1:0,Y&&(N.zoom=1,p.uZoom.value=1),Ve.then(lt)},dive(Y,Se){ui||(p.uZc.value.set(Y/Ue.w,1-Se/Ue.lvh),N.zoom=1.7)},get viewV(){return T()}}}var cr=matchMedia("(prefers-reduced-motion: reduce)").matches,jl=matchMedia("(pointer: coarse)").matches,mo={wide:{file:"ceil-wide.webp",c:[.438,.324],at:[.5,.18],zoom:1.17},tall:{file:"ceil-tall.webp",c:[.484,.219],at:[.5,.2],zoom:1.08}},dv="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",fv=`uniform sampler2D tImg;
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
  }`;function Lu(i,e){let t=null;for(let A of["high-performance","default"])try{t=new ci({canvas:i,alpha:!0,antialias:!1,premultipliedAlpha:!1,powerPreference:A});break}catch(C){if(A==="default")return console.warn("ceiling:",C),null}let n=Math.min(devicePixelRatio||1,Ut?1.5:1.25);t.setPixelRatio(n),t.setClearColor(328966,0);let s=new en,r=new pn(-1,1,1,-1,0,1),a={tImg:{value:null},uRes:{value:new Te(1,1)},uImg:{value:new Te(1,1)},uC:{value:new Te(.5,.3)},uAt:{value:new Te(.5,.2)},uM:{value:new Te(.5,.5)},uPar:{value:new Te},uT:{value:0},uOpen:{value:0},uZoom:{value:1.2},uRot:{value:0},uRise:{value:0},uDim:{value:.82},uCalm:{value:0},uNo:{value:new it}},o=new pt({uniforms:a,vertexShader:dv,fragmentShader:fv,transparent:!0,depthTest:!1});s.add(new _t(new Bt(2,2),o));let c=1.08,l={open:0,want:0,zoom:1.2,rise:0,riseWant:0,running:!1},u=new Te(.5,.5),d=new Te(.5,.5),h=0,m=0,v=0,M=!1,p=!1,f=9,x="",b=A=>{d.set(A.clientX/Ue.w,A.clientY/Ue.lvh),f=0};addEventListener("pointermove",b,{passive:!0}),jl&&addEventListener("pointerdown",b,{passive:!0});let y={},E=()=>Ue.w/Ue.lvh>1?"wide":"tall";function T(A){return y[A]||(y[A]=fo(`${e}assets/img/${mo[A].file}`,()=>{}).then(C=>{if(p)throw new Error("gone");let L=new wt(C);return L.colorSpace=Rt,L.flipY=!1,L.wrapS=L.wrapT=ei,L.minFilter=zt,L.magFilter=dt,L.generateMipmaps=!0,L.anisotropy=4,L.needsUpdate=!0,{tex:L,w:C.width,h:C.height}})),y[A].catch(()=>{delete y[A]}),y[A]}function g(A){return T(A).then(C=>{p||(x=A,a.tImg.value=C.tex,a.uImg.value.set(C.w,C.h),a.uC.value.set(...mo[A].c),a.uAt.value.set(...mo[A].at),c=mo[A].zoom)})}let S=0,F=0;function P(){let A=Ue.w,C=Ue.lvh;A===S&&C===F||(S=A,F=C,t.setSize(A,C,!1),a.uRes.value.set(A,C),M&&E()!==x&&g(E()))}addEventListener("resize",P);let U=g(E()).then(()=>{P(),t.compile(s,r),t.render(s,r),M=!0});U.catch(A=>console.warn("ceiling:",A));function N(A){if(p)return;let C=Math.min(Math.max(A-m,0)/1e3,1/20);m=A,v+=C,f+=C,jl&&!cr&&f>2.5&&d.set(.5+.3*Math.sin(v*.27),.45+.22*Math.cos(v*.21)),l.open+=(l.want-l.open)*Math.min(1,C*(l.want?1.6:2.6)),Math.abs(l.want-l.open)<.002&&(l.open=l.want),u.lerp(d,Math.min(1,C*(jl&&f>2.5?1.2:5)));let L=c+(cr?0:.02*Math.sin(v*.11)),B=l.riseWant?c*2.4:l.want?L:c+.16;if(l.zoom+=(B-l.zoom)*Math.min(1,C*(l.riseWant?3.2:1.1)),l.rise+=(l.riseWant-l.rise)*Math.min(1,C*4),a.uZoom.value=l.zoom,a.uRot.value=cr?0:.045*Math.sin(v*.06)+(1-l.open)*.08,a.uPar.value.set((u.x-.5)*2,(u.y-.5)*2).multiplyScalar(cr?0:1),a.uM.value.copy(u),a.uT.value=v,a.uOpen.value=l.open,a.uRise.value=l.rise,t.render(s,r),l.open===0&&l.want===0){l.running=!1,h=0,l.zoom=c+.16,l.rise=l.riseWant=0,t.clear();return}h=requestAnimationFrame(N)}function z(){l.running||!M||(l.running=!0,m=performance.now(),h=requestAnimationFrame(N))}return{loaded:U,size:P,open(A){l.want=A?1:0,A&&(l.riseWant=0),U.then(z)},dive(){cr||(l.riseWant=1)},avoid(A){let C=A&&A[0];if(!C||C.width<1){a.uNo.value.set(0,0,0,0),a.uCalm.value=0;return}let L=C.left/Ue.w,B=C.top/Ue.lvh,ee=C.right/Ue.w,O=C.bottom/Ue.lvh;a.uNo.value.set(L,B,ee,O);let X=a.uM.value,V=X.x>L&&X.x<ee&&X.y>B&&X.y<O;a.uCalm.value+=((V?.55:0)-a.uCalm.value)*.08},destroy(){p=!0,cancelAnimationFrame(h),o.dispose(),t.dispose(),t.forceContextLoss()}}}var Wn=document,Du=Wn.documentElement,Nu=matchMedia("(prefers-reduced-motion: reduce)").matches,ec=89.6,vt={scroll:null,covered:!1,sound:null,menu:null};function Uu(i){vt.scroll=window.__scroll=Nu?null:bc();let e=Wn.querySelector("[data-hd]"),t=scrollY;addEventListener("scroll",()=>{let n=scrollY;e&&e.classList.toggle("is-hidden",n>t&&n>160&&!Du.classList.contains("menu-open")),t=n},{passive:!0}),vt.sound=pv(i),vt.menu=mv(i)}function pv(i){let e="larisel-sound",t=null,n=null,s=null,r=null,a=null,o=0,c=localStorage.getItem(e)!=="0"&&!Nu,l=!1,u=()=>Wn.querySelector("[data-sound]"),d=()=>{let p=u();p&&(p.setAttribute("aria-pressed",c),p.classList.toggle("is-on",c))};d();let h=()=>{if(a)return a;let p=window.AudioContext||window.webkitAudioContext;if(!p)return Promise.reject();t=new p,n=t.createGain(),n.gain.value=0;let f=t.createBiquadFilter();return f.type="lowpass",f.frequency.value=9e3,n.connect(f).connect(t.destination),a=fetch(`${i}assets/audio/ambient.mp3`).then(x=>x.arrayBuffer()).then(x=>t.decodeAudioData(x)).then(x=>{s=x,o=x.duration>ec+.02?Math.min(.06,(x.duration-ec)/2):0}),a};async function m(){try{await h()}catch{return}t.state==="suspended"&&await t.resume(),r||(r=t.createBufferSource(),r.buffer=s,r.loop=!0,r.loopStart=o,r.loopEnd=o+ec,r.connect(n),r.start(0,o));let p=n.gain;p.cancelScheduledValues(t.currentTime),p.setValueAtTime(p.value,t.currentTime),p.linearRampToValueAtTime(.34,t.currentTime+2.4),l=!0}function v(){if(!t||!n)return;let p=n.gain;p.cancelScheduledValues(t.currentTime),p.setValueAtTime(p.value,t.currentTime),p.linearRampToValueAtTime(0,t.currentTime+.7)}let M=()=>{c&&!l&&m()};return["pointerdown","keydown","touchstart"].forEach(p=>addEventListener(p,M,{passive:!0})),Wn.addEventListener("click",p=>{p.target.closest("[data-sound]")&&(p.stopPropagation(),c=!c,localStorage.setItem(e,c?"1":"0"),d(),c?m():v())}),Wn.addEventListener("visibilitychange",()=>{t&&(Wn.hidden?t.suspend():c&&l&&t.resume())}),{ui:d}}function mv(i){let e=()=>Wn.querySelector("[data-menu]"),t=Wn.querySelector("[data-menu-panel]"),n=t&&t.querySelector("[data-relief]");if(!t)return{warm(){},set(){}};let s=null,r=!1,a=0,o=0,c=!1,l=()=>{if(!(s||r||!n)){if(s=Lu(n,i),!s){r=!0,t.classList.add("rm--flat");return}s.loaded.catch(()=>{r=!0,s=null,t.classList.add("rm--flat")})}},u=()=>{if(!s||t.hidden){c=!1;return}let h=t.querySelector(".rm__nav");h&&s.avoid([h.getBoundingClientRect()]),requestAnimationFrame(u)},d=h=>{let m=e();if(!m||m.getAttribute("aria-expanded")==="true"===h)return;m.setAttribute("aria-expanded",h),Du.classList.toggle("menu-open",h);let v=m.querySelector("span");v&&(v.textContent=h?m.dataset.close:m.dataset.open),clearTimeout(a),clearTimeout(o),h?(t.classList.remove("is-leaving"),l(),t.hidden=!1,s&&s.size(),requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.add("is-open"))),vt.scroll&&vt.scroll.stop(),s&&(s.open(!0),c||(c=!0,s.loaded.then(()=>requestAnimationFrame(u)))),o=setTimeout(()=>{vt.covered=!0},1300)):(vt.covered=!1,t.classList.remove("is-open"),vt.scroll&&vt.scroll.start(),s&&s.open(!1),a=setTimeout(()=>{t.hidden=!0,t.classList.remove("is-leaving")},1e3)),dispatchEvent(new CustomEvent("larisel:menu",{detail:{open:h}}))};return Wn.addEventListener("click",h=>{h.target.closest("[data-menu]")&&d(e().getAttribute("aria-expanded")!=="true")}),addEventListener("keydown",h=>{h.key==="Escape"&&d(!1)}),{set:d,dive(h,m){s&&s.dive(h,m)},warm(){let h=()=>l();"requestIdleCallback"in window?requestIdleCallback(h,{timeout:2500}):setTimeout(h,1200)}}}var gs=document,tc=gs.documentElement,nc=matchMedia("(prefers-reduced-motion: reduce)").matches,gv=matchMedia("(hover: hover) and (pointer: fine)").matches,qn=(i,e=gs)=>e.querySelector(i),Ct=(i,e=gs)=>[...e.querySelectorAll(i)];function Fu(i){let e=(f,x,b,y={})=>f.addEventListener(x,b,{...y,signal:i}),t=[];i.addEventListener("abort",()=>t.forEach(f=>f.disconnect())),!qn("[data-loader]")&&!qn("[data-stage]")&&!qn("[data-wall]")&&tc.classList.add("is-loaded"),Ct("[data-ink]").forEach(f=>{let x=b=>{[...b.childNodes].forEach(y=>{if(y.nodeType===3){let E=gs.createDocumentFragment();y.textContent.split(/([ \t\n\r]+)/).forEach(T=>{if(!T)return;if(/^[ \t\n\r]+$/.test(T)){E.append(T);return}let g=gs.createElement("span");g.className="w";let S=gs.createElement("span");S.textContent=T,g.append(S),E.append(g)}),y.replaceWith(E)}else y.nodeType===1&&x(y)})};x(f),Ct(".w > span",f).forEach((b,y)=>b.style.setProperty("--i",y))});let n=new IntersectionObserver(f=>f.forEach(x=>{x.isIntersecting&&(x.target.classList.add("is-in"),n.unobserve(x.target))}),{rootMargin:"0px 0px -12% 0px"});t.push(n);let s=()=>!i.aborted&&Ct("[data-ink],[data-reveal]").forEach(f=>n.observe(f));tc.classList.contains("is-loaded")?s():e(window,"larisel:ready",s,{once:!0});let r=new Set,a=new Set,o=0,c=scrollY,l=0,u=f=>{if(i.aborted)return;if(setTimeout(()=>requestAnimationFrame(u),90),Math.abs(scrollY-c)>6){c=scrollY,o=f+170;return}if(f<o||f<l||tc.classList.contains("menu-open"))return;c=scrollY;let x=Ct("video[data-lazy-video]").find(E=>!E.paused&&!a.has(E));if(x){x.pause();return}let b=[...a].find(E=>E.paused&&!nc&&!E.dataset.off)||null;if(b){!b.src&&b.dataset.src&&(b.src=b.dataset.src),b.play().catch(()=>{b.dataset.off=1}),l=f+260;return}let y=[...r].find(E=>!E.src&&E.dataset.src);y&&(y.preload="auto",y.src=y.dataset.src,y.load(),l=f+400)},d=new IntersectionObserver(f=>f.forEach(x=>{a[x.isIntersecting?"add":"delete"](x.target),delete x.target.dataset.off})),h=new IntersectionObserver(f=>f.forEach(x=>r[x.isIntersecting?"add":"delete"](x.target)),{rootMargin:"160% 0px"});t.push(d,h),Ct("video[data-lazy-video]").forEach(f=>{d.observe(f),h.observe(f)}),requestAnimationFrame(u),i.addEventListener("abort",()=>Ct("video").forEach(f=>{try{f.pause()}catch{}}));let m=qn("[data-hd]"),v=Ct("[data-dark],[data-end],.is-dark-page main");if(m){let f=()=>{let x=!1;v.forEach(b=>{let y=b.getBoundingClientRect();y.top<=36&&y.bottom>36&&(x=!0)}),m.classList.toggle("on-dark",x)};e(window,"scroll",f,{passive:!0}),f()}Ct("[data-index]").forEach(f=>{let x=Ct("[data-idx]",f),b=Ct("[data-screen]",f),y=E=>{b.forEach((T,g)=>{T.classList.toggle("is-on",g===E);let S=qn("video",T);S&&(g===E?(S.src||(S.src=S.dataset.src),S.play().catch(()=>{})):S.pause())}),x.forEach((T,g)=>T.classList.toggle("is-on",g===E))};if(x.forEach((E,T)=>{E.addEventListener("pointerenter",()=>y(T)),E.addEventListener("focus",()=>y(T))}),!gv){let E=new IntersectionObserver(T=>T.forEach(g=>{g.isIntersecting&&y(+g.target.dataset.idx)}),{rootMargin:"-45% 0px -45% 0px"});t.push(E),x.forEach(T=>E.observe(T))}x[0]&&x[0].classList.add("is-on")});let M=qn("[data-worklist]");if(M){let f=Ct("[data-filter]"),x=O=>{f.forEach(X=>X.setAttribute("aria-pressed",X.dataset.filter===O)),Ct(".wl__item",M).forEach(X=>X.classList.toggle("is-out",O!=="all"&&X.dataset.cat!==O)),Ct(".wl__item:not(.is-out) .wl__name sup",M).forEach((X,V)=>{X.textContent=String(V+1).padStart(2,"0")})};f.forEach(O=>O.addEventListener("click",()=>{x(O.dataset.filter),history.replaceState(history.state,"",O.dataset.filter==="all"?location.pathname:"#"+O.dataset.filter)}));let b=location.hash.slice(1);b&&f.some(O=>O.dataset.filter===b)&&x(b);let y=qn("[data-peek]"),E=y&&qn("video",y),T=0,g=null;i.addEventListener("abort",()=>clearTimeout(T));let S=(O,X)=>[["--z","1.02"],["--o","50% 0"],["--f","none"]].forEach(([V,j])=>O.style.setProperty(V,X.style.getPropertyValue(V)||j)),F=O=>{if(!E||i.aborted||E.dataset.cur===O.dataset.preview)return;let X=!E.dataset.cur;E.dataset.cur=O.dataset.preview;let V=()=>!i.aborted&&E.dataset.cur===O.dataset.preview,j=Z=>{if(!V())return;S(E,O),E.poster=O.dataset.poster,E.src=O.dataset.preview;let le=()=>{V()&&Z&&Z.classList.remove("is-on")};E.addEventListener("playing",()=>setTimeout(le,60),{once:!0,signal:i}),E.play().catch(le)};if(X){j(null);return}let fe=N[P=1-P];fe.classList.remove("is-on"),fe.style.zIndex=++U,fe.src=O.dataset.poster,S(fe,O),fe.decode().catch(()=>{}).then(()=>{V()&&(fe.classList.add("is-on"),setTimeout(()=>{V()&&(N[P?0:1].classList.remove("is-on"),j(fe))},640))})},P=0,U=0,N=E?[0,1].map(()=>{let O=new Image;return O.className="wl__still",O.alt="",y.append(O),O}):[],z=(O,X=90)=>{!O||O===g||(g=O,Ct(".wl__row",M).forEach(V=>V.classList.toggle("is-on",V===O)),clearTimeout(T),T=setTimeout(()=>F(O),X))},A=()=>z(Ct(".wl__item:not(.is-out) .wl__row",M)[0],0),C=scrollY,L=-1e9,B=-1,ee=-1;e(window,"pointermove",O=>{if(O.pointerType==="touch")return;if(performance.now()-L<380||B<0){B=O.clientX,ee=O.clientY;return}if(Math.hypot(O.clientX-B,O.clientY-ee)<14)return;let X=O.target.closest&&O.target.closest(".wl__row");X&&M.contains(X)&&z(X)},{passive:!0}),Ct(".wl__row",M).forEach(O=>O.addEventListener("focus",()=>{O.matches(":focus-visible")&&z(O)})),f.forEach(O=>O.addEventListener("click",A)),e(window,"scroll",()=>{if(L=performance.now(),Math.abs(scrollY-C)<3||innerWidth<=860)return;C=scrollY;let O=M.getBoundingClientRect(),X=innerHeight;if(O.bottom<0)return;let V=X*(.42+.2*Math.min(1,Math.max(0,-O.top/Math.max(1,O.height)))),j=le=>{let oe=le.getBoundingClientRect();return Math.abs(oe.top+oe.height/2-V)},fe=null,Z=1e9;Ct(".wl__item:not(.is-out) .wl__row",M).forEach(le=>{let oe=j(le);oe<Z&&(Z=oe,fe=le)}),fe&&fe!==g&&(!g||g.closest(".is-out")||j(g)-Z>26)&&z(fe,170)},{passive:!0}),y&&getComputedStyle(y).display!=="none"?A():Ct(".wl__row",M)[0]?.classList.add("is-on")}let p=qn("[data-grow]");if(p&&!nc){let f=()=>{let x=p.getBoundingClientRect(),b=innerHeight,y=Math.min(Math.max((b-x.top)/(b*.9),0),1);p.style.setProperty("--g",y.toFixed(3))};e(window,"scroll",f,{passive:!0}),f()}Ct("[data-year]").forEach(f=>f.textContent=new Date().getFullYear()),Ct("[data-top]").forEach(f=>f.addEventListener("click",()=>window.__scroll?window.__scroll.scrollTo(0,{duration:2.2}):scrollTo({top:0,behavior:nc?"auto":"smooth"})))}var gn=document,vs=gn.documentElement,ic=matchMedia("(prefers-reduced-motion: reduce)").matches,hr=(i,e,t)=>{let n=Math.min(Math.max((t-i)/(e-i),0),1);return n*n*(3-2*n)};function Ou(i,{base:e,sc:t,signal:n,hold:s,arrived:r}){let a=null,o=new Promise(oe=>a=oe);gn.querySelectorAll('a[href^="#"]').forEach(oe=>oe.addEventListener("click",ye=>{let ce=gn.querySelector(oe.getAttribute("href"));ce&&t&&(ye.preventDefault(),t.scrollTo(ce,{duration:2}))})),r&&gn.querySelector("[data-loader]")?.remove();let c=gn.querySelector("[data-loader]"),l=c&&c.querySelector("[data-count-n]"),u=0,d=0,h=!1,m=!1,v=()=>{if(!n.aborted){if(u+=(d-u)*.1+(d>u?.2:0),u>d&&(u=d),l&&(l.textContent=String(Math.round(u)).padStart(3,"0")),h&&u>=99.6){l&&(l.textContent="100"),M();return}requestAnimationFrame(v)}};function M(){m||(m=!0,vs.classList.add("is-loaded"),vs.classList.remove("is-loading"),dispatchEvent(new Event("larisel:ready")),t&&t.start(),setTimeout(()=>c&&c.remove(),1800),a())}vs.classList.add("is-loading"),requestAnimationFrame(v),t&&t.stop();let p=()=>{vs.classList.add("no-wall"),d=100,h=!0},f=po(i,e,{spin:.005,pan:Ut?.785:void 0,gate:!0,signal:n,hold:s,onProgress:oe=>{d=Math.max(d,oe*94)}});f?(n.addEventListener("abort",()=>f.destroy()),f.loaded.then(()=>{n.aborted||(d=100,h=!0,f.run(),r&&(u=100))}).catch(oe=>{n.aborted||(console.warn(oe),p())})):p();let x=setTimeout(()=>{d=100,h=!0},Ut?5e3:12e3);n.addEventListener("abort",()=>clearTimeout(x));let b=[...gn.querySelectorAll("[data-fly]")],y=gn.querySelector("[data-strip]"),E=y&&y.querySelector("[data-track]"),T=[...gn.querySelectorAll("[data-dim]")],g=gn.querySelector("[data-scroll-hint]"),S=gn.querySelector(".hero__text"),F=gn.querySelector(".say__p"),P=Ue.svh,U=1,N=()=>{P=Ue.svh,U=Math.max(1,vs.scrollHeight-P)};addEventListener("resize",N,{signal:n});let z=new ResizeObserver(N);z.observe(gn.body),n.addEventListener("abort",()=>z.disconnect()),N();let A=oe=>{let ye=oe.getBoundingClientRect();return Math.min(Math.max(-ye.top/Math.max(1,ye.height-P),0),1)};if(y&&E&&!ic){let oe=y.querySelector(".strip__pin"),ye=0,ce=0,Re=0,G=0,he=0,Ae=0,q=!1,ue=0,Me=()=>Math.max(1,y.offsetHeight-P)/Math.max(1,E.offsetWidth-Ue.w),we=()=>t?t.scroll:scrollY,Ie=be=>{be=Math.max(0,Math.min(U,be)),t?t.scrollTo(be,{immediate:!0,force:!0}):scrollTo(0,be)};oe.addEventListener("touchstart",be=>{let Ze=be.touches[0];ye=Re=Ze.clientX,ce=Ze.clientY,G=performance.now(),he=0,Ae=0,q=!1,cancelAnimationFrame(ue)},{passive:!0}),oe.addEventListener("touchmove",be=>{let Ze=be.touches[0],Ge=Ze.clientX-ye,Ve=Ze.clientY-ce;if(!Ae&&Math.hypot(Ge,Ve)>8&&(Ae=Math.abs(Ge)>Math.abs(Ve)?1:2),Ae!==1)return;be.preventDefault(),q=!0;let ut=performance.now(),Et=Ze.clientX-Re;he=he*.6+Et/Math.max(1,ut-G)*.4,Re=Ze.clientX,G=ut,Ie(we()-Et*Me())},{passive:!1}),oe.addEventListener("touchend",()=>{if(Ae!==1)return;let be=he,Ze=performance.now(),Ge=Ve=>{let ut=Math.min(40,Ve-Ze);Ze=Ve,be*=Math.pow(.94,ut/16.7),!(Math.abs(be)<.02)&&(Ie(we()-be*ut*Me()),ue=requestAnimationFrame(Ge))};ue=requestAnimationFrame(Ge)},{passive:!0}),E.addEventListener("click",be=>{q&&(be.preventDefault(),q=!1)},!0)}let C=new WeakMap,L=(oe,ye,ce)=>{let Re=C.get(oe);Re||C.set(oe,Re={}),Re[ye]!==ce&&(Re[ye]=ce,oe.style.setProperty(ye,ce))},B=b.map(oe=>[oe.querySelector(".fly__card"),oe.querySelector(".fly__cap")]),ee=co(f,n),O=b.map(()=>0),X=b.map(()=>0),V=performance.now(),j=null,fe=0,Z=!1;function le(oe){if(n.aborted)return;let ye=Math.min((oe-V)/1e3,1/20);if(V=oe,s()){requestAnimationFrame(le);return}let ce=t?t.scroll:scrollY;if(f){f.scroll=ce/U*Math.max(0,1-f.viewV),j!==null&&!ic&&f.kick(Math.max(-60,Math.min(60,ce-j))*4e-5),j=ce;let Ae=1;for(let q of T){let ue=q.getBoundingClientRect();ue.top<P*.5&&ue.bottom>P*.5&&(Ae=+q.dataset.dim)}f.dim=Ae}let Re=[];if(ce<P*.8&&S&&Re.push(S.getBoundingClientRect()),b.forEach((Ae,q)=>{Ae.classList.contains("is-here")&&Re.push(...B[q].map(ue=>ue.getBoundingClientRect()))}),F){let Ae=F.getBoundingClientRect();Ae.bottom>0&&Ae.top<P&&Re.push(Ae)}ee(ye)||f&&f.avoid(Re.slice(0,4)),L(vs,"--hero-out",hr(.05,.6,ce/P).toFixed(3)),g&&g.classList.toggle("is-gone",ce>30);let G=1-Math.exp(-ye*(ic?60:7)),he=b.map(A);if(b.forEach((Ae,q)=>{let ue=he[q],Me=hr(-.02,.22,ue),we=hr(.8,1.02,ue);Me<.07&&(Me=0),we>.9&&(we=1),O[q]+=(Me-O[q])*G,X[q]+=(we-X[q])*G;let Ie=O[q],be=X[q];L(Ae,"--e",Ie.toFixed(4)),L(Ae,"--x",be.toFixed(4)),Ae.classList.toggle("is-here",Ie>.72&&be<.1)}),f){let Ae=0,q=0;b.forEach((ue,Me)=>{let we=b[Me+1],Ie=we?O[Me+1]:1-hr(0,.7,y?y.getBoundingClientRect().top/P:0),be=X[Me]*(1-hr(0,.38,Ie))*(.62+.38*(Me+1)/b.length);be>Ae&&(Ae=be,q=Me+1)}),f.shatter(Ae,q%2?.66:.34,.54),Ae>.55&&fe<=.55&&f.thunder(q%2?.8:.2,.9,.6+.25*q/b.length),fe=Ae}if(y&&E){let Ae=A(y);L(E,"--p",Ae.toFixed(4));let q=Ue.w/2,ue=Ae>0&&Ae<1||!Z;Z=!0,ue&&[...E.children].map(we=>{let Ie=we.getBoundingClientRect();return Math.max(-1,Math.min(1,(Ie.left+Ie.width/2-q)/q))}).forEach((we,Ie)=>L(E.children[Ie],"--k",we.toFixed(3))),y.classList.toggle("is-here",Ae>.02&&Ae<.98)}requestAnimationFrame(le)}return requestAnimationFrame(le),{ready:o}}var vv=matchMedia("(prefers-reduced-motion: reduce)").matches,zM=matchMedia("(pointer: coarse)").matches,mt=(i,e)=>i+Math.random()*(e-i),xv=`uniform vec2 uRes, uPos, uSize; uniform float uRot, uFlap;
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
  }`,_v=`uniform sampler2D uTex; uniform float uLight, uAlpha;
  varying vec2 vUv; varying float vShade;
  void main(){
    vec4 t = texture2D(uTex, vUv);
    // graded into the garden's own light: a little of the colour gives way to a warm grey
    vec3 c = mix(t.rgb, vec3(dot(t.rgb, vec3(.3, .59, .11))) * vec3(1.04, .98, .9), .24) * vShade * uLight;
    gl_FragColor = vec4(c, t.a * uAlpha);
  }`,yv=`uniform vec2 uRes, uPos, uSize; uniform float uRot, uPhase, uSwim, uTurn, uFlat;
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
  }`,Mv=`uniform sampler2D uTex; uniform float uLight, uAlpha, uT, uSurf;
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
  }`,Sv=`attribute float aSize; attribute float aGlow; uniform float uDpr; varying float vGlow;
  void main(){ vGlow = aGlow; gl_PointSize = aSize * uDpr; gl_Position = vec4(position.xy, 0., 1.); }`,bv=`varying float vGlow;
  void main(){
    vec2 d = gl_PointCoord - .5; float r = length(d) * 2.;
    float core = exp(-r * r * 22.), halo = exp(-r * r * 3.2) * .35;
    gl_FragColor = vec4(vec3(.86, .95, .55) * (core + halo) * vGlow, 1.);
  }`;function Bu(i,e,t){let{hz:n,onRing:s,res:r}=t,a=new Ti,o=V=>a.load(`${e}assets/img/fauna/${V}.webp`,j=>{j.colorSpace=Rt,j.anisotropy=4}),c={bf1:o("bf1"),bf2:o("bf2"),moth:o("moth"),dfly:o("dfly"),koi:o("koi"),koi2:o("koi2")},l=()=>Ue.w,u=()=>Ue.lvh,d=Math.min(innerWidth,innerHeight)<700,h=d?.72:1,m=[],v=[{k:"bf1",n:d?1:2,size:64,flapHz:7.5,speed:90},{k:"bf2",n:1,size:60,flapHz:8.5,speed:100},{k:"moth",n:1,size:40,flapHz:13,speed:70,moth:!0},{k:"dfly",n:d?0:1,size:76,flapHz:38,speed:260,dfly:!0}];for(let V of v)for(let j=0;j<V.n;j++){let fe={uRes:{value:r},uPos:{value:new Te},uSize:{value:new Te(V.size*h,V.size*h)},uRot:{value:0},uFlap:{value:1},uTex:{value:c[V.k]},uLight:{value:1},uAlpha:{value:0}},Z=new _t(new Bt(1,1),new pt({uniforms:fe,vertexShader:xv,fragmentShader:_v,transparent:!0,depthTest:!1,depthWrite:!1}));Z.renderOrder=3,Z.frustumCulled=!1,i.add(Z),m.push({...V,U:fe,m:Z,p:new Te(mt(.1,.9)*l(),mt(.5,.9)*u()),v:new Te,t:new Te,next:0,phase:mt(0,6),rest:0,rot:0,delay:mt(.6,3.5)})}let M=()=>({x0:l()*.06,x1:l()*.94,y0:u()*(n()+.04),y1:u()*.9}),p=V=>{let j=M();V.t.set(mt(j.x0,j.x1),mt(j.y0,j.y1)),!V.dfly&&Math.random()<.45&&V.t.set(l()*mt(.32,.68),u()*mt(n()+.1,n()+.5)),V.dfly&&Math.abs(V.t.x/l()-.5)<.16&&(V.t.x=l()*(Math.random()<.5?mt(.12,.32):mt(.68,.88))),V.next=V.dfly?mt(.25,.9):mt(1.6,4.2),V.dfly&&(V.rest=mt(.6,2.2))},f=[],x=d?2:3;for(let V=0;V<x;V++){let j=V===1?"koi2":"koi",fe={uRes:{value:r},uPos:{value:new Te},uSize:{value:new Te(1,1)},uRot:{value:0},uPhase:{value:0},uSwim:{value:0},uTurn:{value:0},uFlat:{value:.55},uTex:{value:c[j]},uLight:{value:1},uAlpha:{value:0},uT:{value:0},uSurf:{value:0}},Z=new _t(new Bt(1,1,1,24),new pt({uniforms:fe,vertexShader:yv,fragmentShader:Mv,transparent:!0,depthTest:!1,depthWrite:!1}));Z.renderOrder=1,Z.frustumCulled=!1,i.add(Z);let le=mt(0,6.28);f.push({U:fe,m:Z,p:new Te(mt(.15,.85)*l(),mt(.15,.7)*u()*n()),head:le,speed:30,want:le,phase:0,len:mt(110,150)*h*(V===1?1.1:1),turn:0,ring:mt(4,9),fear:0,delay:mt(.5,2.5)})}let b=d?16:30,y=new Float32Array(b*3),E=new Float32Array(b),T=new Float32Array(b),g=[...Array(b)].map(()=>({x:mt(.05,.95),y:mt(0,1),ph:mt(0,6.28),sp:mt(.25,.7),a:mt(0,6.28),s:mt(5,12)})),S=new Kt;S.setAttribute("position",new Jt(y,3)),S.setAttribute("aSize",new Jt(E,1)),S.setAttribute("aGlow",new Jt(T,1));let F=new pt({uniforms:{uDpr:{value:Math.min(devicePixelRatio||1,1.5)}},vertexShader:Sv,fragmentShader:bv,transparent:!0,blending:Ys,depthTest:!1,depthWrite:!1}),P=new Us(S,F);P.renderOrder=4,P.frustumCulled=!1,i.add(P);let U=new Te(-1e4,-1e4),N=new Te,z=!1,A=0,C=0,L=0,B=null,ee=(V,j)=>{let fe=performance.now(),Z=u()-j,le=Math.max(1,fe-L)/1e3;z&&N.set((V-A)/le,(Z-C)/le),z=!0,U.set(V,Z),A=V,C=Z,L=fe};addEventListener("pointermove",V=>ee(V.clientX,V.clientY),{passive:!0,signal:t.signal}),addEventListener("pointerdown",V=>{ee(V.clientX,V.clientY),B=new Te(V.clientX,u()-V.clientY)},{passive:!0,signal:t.signal});let O=(V,j,fe)=>fe*Math.exp(-((V-U.x)**2+(j-U.y)**2)/(300*150)),X=0;return function(j,fe,Z,le){if(vv){m.forEach(G=>G.m.visible=!1),f.forEach(G=>G.m.visible=!1),P.visible=!1;return}X+=((le?1:0)-X)*Math.min(1,j*1.2),N.multiplyScalar(Math.exp(-j*6));let oe=N.length(),ye=l(),ce=u(),Re=ce*n();for(let G of m){if(G.delay-=j,G.delay>0){G.U.uAlpha.value=0;continue}G.next-=j,G.next<=0&&p(G);let he=G.t.clone().sub(G.p),Ae=G.p.distanceTo(U);G.moth&&Z>.2&&Ae<420&&he.copy(U).add(new Te(Math.sin(fe*2.3)*40,Math.cos(fe*1.7)*30)).sub(G.p);let q=he.multiplyScalar(G.dfly?6:1.1);!G.moth&&oe>900&&Ae<260&&q.add(G.p.clone().sub(U).setLength(2600)),B&&G.p.distanceTo(B)<300&&(G.v.add(G.p.clone().sub(B).setLength(G.dfly?600:380)),G.next=0),G.dfly||q.add(new Te(Math.sin(fe*1.3+G.phase)*120,Math.sin(fe*G.flapHz*.5+G.phase)*260)),G.dfly&&G.rest>0&&G.p.distanceTo(G.t)<30&&(G.rest-=j,q.set(Math.sin(fe*9)*60,Math.cos(fe*7)*60),G.v.multiplyScalar(Math.exp(-j*8))),G.v.add(q.multiplyScalar(j));let ue=G.speed*(oe>900&&Ae<260?2.4:1)*(G.dfly?1.8:1);G.v.length()>ue&&G.v.setLength(ue),G.v.multiplyScalar(Math.exp(-j*(G.dfly?2.6:.7))),G.p.addScaledVector(G.v,j);let Me=Math.atan2(G.v.y,G.v.x)-Math.PI/2,Ie=(G.dfly?Me:Math.max(-.6,Math.min(.6,Math.atan2(-G.v.x,220))))-G.rot;Ie=Math.atan2(Math.sin(Ie),Math.cos(Ie)),G.rot+=Ie*Math.min(1,j*(G.dfly?10:3)),G.phase+=j*G.flapHz*Math.PI*2*(G.moth&&Ae<200?1.3:1);let be=Math.abs(Math.cos(G.phase*.5));G.U.uFlap.value=G.dfly?.9+.1*be:.12+.88*be,G.U.uPos.value.copy(G.p),G.U.uRot.value=G.rot,G.U.uLight.value=.42+1.5*O(G.p.x,G.p.y,Z),G.U.uAlpha.value=X*Math.min(1,-G.delay+1)*(1-Math.max(0,(G.p.y/ce-.82)/.12))}for(let G of f){G.delay-=j;let he={x0:ye*.04,x1:ye*.96,y0:14,y1:Math.max(20,Re-22)},Ae=U.y<Re&&U.y>0,q=G.want,ue=34*h;Math.random()<j*.25&&(G.want=G.head+mt(-1.2,1.2)),Ae&&G.p.distanceTo(U)<420&&G.fear<=0&&(q=Math.atan2(U.y-G.p.y,U.x-G.p.x),ue=G.p.distanceTo(U)<70?12:48*h),B&&G.p.distanceTo(B)<260&&B.y<Re&&(G.fear=2.2,G.want=Math.atan2(G.p.y-B.y,G.p.x-B.x)),G.fear>0&&(G.fear-=j,q=G.want,ue=190*h);let Me=Math.cos(q),we=Math.sin(q);G.p.x<he.x0+70?Me=Math.abs(Me)+.4:G.p.x>he.x1-70&&(Me=-Math.abs(Me)-.4),G.p.y<he.y0+24?we=Math.abs(we)+.2:G.p.y>he.y1-18&&(we=-Math.abs(we)-.2),q=Math.atan2(we,Me);let Ie=q-G.head;Ie=Math.atan2(Math.sin(Ie),Math.cos(Ie));let be=G.fear>0?4:1.1,Ze=Math.max(-be,Math.min(be,Ie*2))*j;G.head+=Ze,G.turn+=(-(Ze/j)*.5-G.turn)*Math.min(1,j*4),G.speed+=(ue-G.speed)*Math.min(1,j*(G.fear>0?5:1)),G.p.x+=Math.cos(G.head)*G.speed*j,G.p.y+=Math.sin(G.head)*G.speed*j*.55,G.p.x=Math.max(he.x0,Math.min(he.x1,G.p.x)),G.p.y=Math.max(he.y0,Math.min(he.y1,G.p.y)),G.phase+=j*(2.2+G.speed*.05);let Ge=1-G.p.y/Math.max(1,Re),Ve=G.len*(.6+.55*Ge);G.U.uSize.value.set(Ve,Ve),G.U.uPos.value.copy(G.p),G.U.uRot.value=G.head-Math.PI/2,G.U.uPhase.value=G.phase,G.U.uSwim.value=.5+Math.min(1,G.speed/120)*.5,G.U.uTurn.value=Math.max(-.6,Math.min(.6,G.turn)),G.U.uFlat.value=.5+.2*Ge,G.U.uT.value=fe,G.U.uSurf.value=Re,G.U.uLight.value=(.26+.22*Ge)*(1+1.6*O(G.p.x,G.p.y,Z)),G.U.uAlpha.value=X*Math.max(0,Math.min(1,-G.delay))*(.38+.3*Ge),G.ring-=j,G.ring<=0&&(G.ring=mt(5,11),s&&s(G.p.x+Math.cos(G.head)*Ve*.4,ce-(G.p.y+Math.sin(G.head)*Ve*.2),.9))}for(let G=0;G<b;G++){let he=g[G];he.a+=Math.sin(fe*.3+he.ph)*.8*j,he.x+=Math.cos(he.a)*he.sp*.012*j,he.y+=Math.sin(he.a)*he.sp*.01*j+Math.sin(fe*.7+he.ph)*.002*j,(he.x<.02||he.x>.98)&&(he.a=Math.PI-he.a),(he.y<0||he.y>1)&&(he.a=-he.a),he.x=Math.max(.02,Math.min(.98,he.x)),he.y=Math.max(0,Math.min(1,he.y));let Ae=n()+.02+he.y*(.6-n()*.3);y[G*3]=he.x*2-1,y[G*3+1]=Ae*2-1,E[G]=he.s*2.6*h;let q=Math.pow(.5+.5*Math.sin(fe*(1.1+he.sp)+he.ph*3),3);T[G]=X*(.15+.85*q)*(1+1.2*O(he.x*ye,Ae*ce,Z))*.9}S.attributes.position.needsUpdate=S.attributes.aSize.needsUpdate=S.attributes.aGlow.needsUpdate=!0,B=null}}var Lt=document,xs=Lt.documentElement,ur=matchMedia("(prefers-reduced-motion: reduce)").matches,Di=matchMedia("(pointer: coarse)").matches,wv=(i,e,t)=>{let n=Math.min(Math.max((t-i)/(e-i),0),1);return n*n*(3-2*n)};function ku(i,e){let t=i.dataset.mode||"wall";return t==="wall"?Ev(i,e):Lv(i,e,t)}function Ev(i,{base:e,sc:t,signal:n,hold:s}){xs.classList.add("is-loaded"),dispatchEvent(new Event("larisel:ready"));let r=po(i,e,{dim:.36,spin:.0035,scroll:.1,gate:!!Lt.querySelector("[data-gate]"),signal:n,hold:s}),a=[...Lt.querySelectorAll(".page-h, .wl__stage, .case__head, .case__screen, .case__big, .built")],o=co(r,n),c=null,l=performance.now(),u=h=>{if(n.aborted)return;let m=Math.min(.05,Math.max(0,(h-l)/1e3));if(l=h,r&&!s()){let v=t?t.scroll:scrollY,M=Math.max(1,xs.scrollHeight-Ue.svh);r.scroll=.06+v/M*Math.max(0,.9-r.viewV),c!==null&&!ur&&r.kick(Math.max(-60,Math.min(60,v-c))*3e-5),c=v,o(m)||r.avoid(a.map(p=>p.getBoundingClientRect()).filter(p=>p.bottom>0&&p.top<Ue.lvh).slice(0,4))}requestAnimationFrame(u)};return requestAnimationFrame(u),r?(n.addEventListener("abort",()=>r.destroy()),{ready:r.loaded.then(()=>{n.aborted||(r.run(),i.classList.add("is-on"))}).catch(()=>{})}):{ready:Promise.resolve()}}var Tv=()=>Lt.querySelector(".hd__logo .mark path").getAttribute("d");function zu(i,e,t,n,s,r){let a=.158*t,o=.1*t,c=.036*t,l=.07*t,u=.05*t,d=n;for(let h of e)if(h==="I"){if(!r){let m=d+o,v=m+a,M=d,p=v+o,f=s,x=s+t;i.beginPath(),i.moveTo(M,f),i.lineTo(p,f),i.lineTo(p,f+c),i.quadraticCurveTo(v,f+c,v,f+c+l),i.lineTo(v,x-c-l),i.quadraticCurveTo(v,x-c,p,x-c),i.lineTo(p,x),i.lineTo(M,x),i.lineTo(M,x-c),i.quadraticCurveTo(m,x-c,m,x-c-l),i.lineTo(m,f+c+l),i.quadraticCurveTo(m,f+c,M,f+c),i.closePath(),i.fill()}d+=a+2*o+u}else if(h==="V"){let m=.8*t,v=.16*t,M=.055*t,p=s,f=s+t;if(!r){let x=d+o,b=d+o+m,y=d+o+m*.52;i.beginPath(),i.moveTo(x,p),i.lineTo(x+v,p),i.lineTo(y+.012*t,f-.2*t),i.lineTo(b-M,p),i.lineTo(b,p),i.lineTo(y+.03*t,f),i.lineTo(y-.03*t,f),i.closePath(),i.fill();let E=(T,g)=>{i.beginPath(),i.moveTo(T-g/2-o*.9,p),i.lineTo(T+g/2+o*.9,p),i.lineTo(T+g/2+o*.9,p+c),i.quadraticCurveTo(T+g/2,p+c,T+g/2,p+c+l),i.lineTo(T-g/2,p+c+l),i.quadraticCurveTo(T-g/2,p+c,T-g/2-o*.9,p+c),i.closePath(),i.fill()};E(x+v/2,v),E(b-M/2,M)}d+=m+2*o+u}return d-n-u}function Av(i){let n,s=Lt.createElement("canvas"),r=s.getContext("2d");if(i==="mark"){n=640*1890/1760,s.width=Math.round(n+2*.55*640),s.height=Math.round(640*(1+2*.55)),r.fillStyle="#fff";let o=640/1760;r.setTransform(o,0,0,-o,.55*640+40*o,.55*640+1650*o),r.fill(new Path2D(Tv()))}else n=zu(null,i,640,0,0,!0),s.width=Math.round(n+2*.55*640),s.height=Math.round(640*(1+2*.55)),r.fillStyle="#fff",zu(r,i,640,.55*640,.55*640,!1);let a=new Os(s);return a.colorSpace=Rt,a.minFilter=zt,a.generateMipmaps=!0,a.anisotropy=4,a.userData={aspect:n/640,pad:.55},a}var Rv="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",Cv=`uniform sampler2D tF0, tF1, tG0, tG1, tB0, tB1, tW;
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
  vec3 garden(sampler2D tF, sampler2D tG, sampler2D tB, float ga, float gk, float gw, float gf, float gb, vec2 p, float asp, out float glow){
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
    vec3 f = texture2D(tF, vec2(fu.x, fu.y), gb * 3.6).rgb * fe;
    // a second garden further back, wider and out of focus: the frame never ends in black at its sides
    float cb = uCX - (uM.x - .5) * .02;
    vec2 pb = p - vec2(sway * .0025 * hgt, 0.) - uPush * push * .35;
    vec2 bu = vec2((pb.x - cb) * asp / (uFH * 1.55 * uFA) + .5, (pb.y - uHz + .03) / (uFH * 1.22));
    float be = smoothstep(0., .1, bu.x) * smoothstep(1., .9, bu.x) * smoothstep(1., .72, bu.y) * step(0., bu.y);
    vec3 bk = texture2D(tB, vec2(1. - bu.x, bu.y), 2.2 + gb * 2.).rgb * be;
    float fm = smoothstep(.08, .24, max(f.r, max(f.g, f.b)));
    // the mark stands on the water
    float gh = min(uGH * gk, .8 * asp / max(ga, .05));
    vec2 gs = vec2(gh * ga, gh) * (1. + 2. * uPad);
    vec2 gu = vec2((p.x - cx) * asp, p.y - uHz - gh * .5) / gs + .5;
    float inb = step(0., gu.x) * step(gu.x, 1.) * step(0., gu.y) * step(gu.y, 1.);
    // the light stands in the letter like water in a glass: it sinks into the pool and rises out of it
    float gv = smoothstep(0., .30, gf * 1.30 - (p.y - uHz) / gh);
    float g = texture2D(tG, gu).r * inb * gv;
    // a clearing in the flowers around the mark, so it always stands free of them
    vec2 cq = (gu - vec2(.5, .44)) / vec2(.3, .36);
    float clear = 1. - smoothstep(.55, 1.15, length(cq));
    f *= 1. - .82 * clear; fm *= 1. - clear;
    // the halo: the mark's own blurred light, faded out before the edge of its canvas
    float win = smoothstep(0., .3, gu.x) * smoothstep(1., .7, gu.x) * smoothstep(0., .3, gu.y) * smoothstep(1., .7, gu.y);
    float halo = (texture2D(tG, gu, 3.).r * .35 + texture2D(tG, gu, 4.5).r * .55 + texture2D(tG, gu, 6.).r * .7) * inb * win * gf * (.35 + .65 * gv);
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
  float ss1(float m){ return smoothstep(.14, .70, m); } float ss2(float m){ return smoothstep(.34, .92, m); }
  vec3 scene(vec2 p, float asp, out float glow){
    float gA, gB;
    float a = 1. - ss1(uMix), b = ss2(uMix);
    // the two marks never stand together: the light of the old one sinks into the water, then the new one fills
    float va = 1. - smoothstep(.03, .52, uMix), vb = smoothstep(.38, .95, uMix);
    // the garden that leaves goes out of focus, the next one comes into it
    float ba = smoothstep(.10, .66, uMix), bb = 1. - smoothstep(.36, .94, uMix);
    vec3 c = vec3(0.);
    glow = 0.;
    // the garden that leaves drifts gently toward you, the one that comes settles back from a little closer:
    // the change reads as a slow breath of the camera, not a cut
    vec2 o = vec2(uCX, uHz);
    vec2 pa = o + (p - o) / (1. + .07 * smoothstep(0., 1., uMix));
    vec2 pb = o + (p - o) / (1.06 - .06 * smoothstep(0., 1., uMix));
    if (a > .001) { c += garden(tF0, tG0, tB0, uGA0, uGS0, uGW0, va, ba, pa, asp, gA) * a; glow += gA * a; }
    if (b > .001) { c += garden(tF1, tG1, tB1, uGA1, uGS1, uGW1, vb, bb, pb, asp, gB) * b; glow += gB * b; }
    return c;
  }
  void main(){}`,Pv=`void main(){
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
                    texture2D(tW, wv + vec2(0., uWt.y * 2.)).r - texture2D(tW, wv - vec2(0., uWt.y * 2.)).r) * uRk;
      vec2 q = vec2(p.x + rip * .0022 * k + g.x * .16, hz + dz * 1.05 + rip * .0016 * k + g.y * .12);
      vec3 r = scene(q, asp, glow);
      // the surface breaks the picture into thin horizontal slivers
      float streak = .45 + .55 * smoothstep(.15, .85, n2(vec2(p.x * 4.5 + sin(dz * 30.) * .6, dz * 95. * (1. + .4 * n2(vec2(p.x * 2., 3.))) - uT * .45)));
      // sharp where the mark meets the water, softer and darker as it comes toward you
      col += r * .5 * streak * exp(-dz * 4.5);
      // a thin cold sheen where the water meets the light
      col += vec3(.8, .85, .95) * glow * .05 * exp(-dz * 40.);
      // while one mark goes and the next comes, their light is in the pool: the water never goes dark between two chapters
      float pool = smoothstep(.12, .40, uMix) * (1. - smoothstep(.52, .84, uMix)), px = (p.x - uCX) * asp;
      col += vec3(.80, .87, .98) * pool * streak * (.62 * exp(-dz * 58. - px * px * 34.) + .13 * exp(-dz * 13. - px * px * 9.)) * (.75 + .25 * rip);
      // the rings catch the light: brightest where the mark's light lies on the water, a faint cold edge elsewhere
      // each ring is a slope that turns to the garden's light: a fine bright line on the side that faces it, a dark one
      // behind it. The light stands over the middle of the water, and the hand's own lamp lies wherever the hand is
      vec2 toL = normalize(vec2((uCX - p.x) * asp * .6, dz + .16)); float slope = dot(g, toL);
      vec2 hw = (p - uM) * vec2(asp, 1.); float hand = exp(-dot(hw, hw) / .09) * uLamp;
      float lit = clamp(slope * 3.2, 0., 1.), dark = clamp(-slope * 3.2, 0., 1.);
      float reach = .34 + .50 * exp(-pow((p.x - uCX) * asp, 2.) * 1.6) + .30 * hand;
      col *= 1. - .45 * dark;
      col += vec3(.66, .74, .88) * lit * reach * .145 + vec3(1., .97, .92) * pow(lit, 3.) * reach * .11;
      col += vec3(.78, .84, .95) * lit * (.5 * glow + 1.2 * dot(r, vec3(.33))) * exp(-dz * 1.2);
    }
    col *= uOn;
    col *= 1. - smoothstep(.45, 1.1, length((vUv - vec2(.5, .45)) * vec2(asp * .55, 1.))) * .6;
    col += (h1(vUv * uRes + fract(uT) * 91.) - .5) * .012;
    gl_FragColor = vec4(col, 1.);
  }`;function Iv(i,e){let t=[...Lt.querySelectorAll("[data-ch]")],n=[...Lt.querySelectorAll("[data-pin]")];if(!t.length)return;let s=o=>t[o].offsetTop-(o?Ue.svh*.4:0),r=()=>{let o=0;return t.forEach((c,l)=>{scrollY>=s(l)-2&&(o=l)}),o},a=()=>{let o=r();n.forEach((c,l)=>c.classList.toggle("is-here",l===o)),Lt.querySelector(".gnav__b[data-ch-go]")?.classList.toggle("is-off",o<1),Lt.querySelector(".gnav__n[data-ch-go]")?.classList.toggle("is-off",o>=t.length-1)};Lt.querySelectorAll("[data-ch-go]").forEach(o=>o.addEventListener("click",()=>{let c=t[Math.max(0,Math.min(t.length-1,r()+ +o.dataset.chGo))].offsetTop;i?i.scrollTo(c,{duration:1.6}):scrollTo(0,c)})),addEventListener("scroll",a,{passive:!0,signal:e}),a()}function Lv(i,{base:e,sc:t,signal:n,hold:s},r){let a;try{a=new ci({canvas:i,antialias:!1,powerPreference:"high-performance"})}catch{return i.classList.add("stage--off"),xs.classList.add("is-loaded"),dispatchEvent(new Event("larisel:ready")),Iv(t,n),{ready:Promise.resolve()}}let o=!1;i.addEventListener("webglcontextlost",()=>{o||i.classList.add("is-lost")},{signal:n}),i.addEventListener("webglcontextrestored",()=>i.classList.remove("is-lost"),{signal:n}),n.addEventListener("abort",()=>{o=!0,a.dispose(),a.forceContextLoss()}),a.setPixelRatio(Math.min(devicePixelRatio||1,1.5));let c=new en,l=new pn(-1,1,1,-1,0,1),u=new kn(new Uint8Array(4),1,1);u.needsUpdate=!0;let d={tW:{value:u},uWt:{value:new Te(.005,.01)},uRk:{value:Di?1.9:1},tF0:{value:u},tF1:{value:u},tG0:{value:u},tG1:{value:u},tB0:{value:u},tB1:{value:u},uPush:{value:new Te},uLamp:{value:0},uRes:{value:new Te(1,1)},uM:{value:new Te(.5,.5)},uT:{value:0},uMix:{value:0},uHz:{value:.3},uGH:{value:.42},uFH:{value:.8},uCX:{value:.5},uFA:{value:4/3},uGA0:{value:1},uGA1:{value:1},uPad:{value:.55},uOn:{value:0},uWave:{value:0},uGS0:{value:1},uGS1:{value:1},uGW0:{value:1},uGW1:{value:1}},h=new pt({uniforms:d,vertexShader:Rv,fragmentShader:Cv.replace("void main(){}",Pv)});c.add(new _t(new Bt(2,2),h));let m=r==="contact"?[{g:"mark",f:"irismix",b:"laurelmix"}]:[{g:"mark",f:"laurelmix",b:"irismix",k:.7},{g:"I",f:"peony",b:"laurel",k:.86},{g:"II",f:"olive",b:"asphodel",k:.86},{g:"III",f:"pomegranate",b:"peony",k:.82},{g:"IV",f:"asphodel",b:"olive",k:.84},{g:"V",f:"iris2",b:"irismix",k:.86}],v={},M={},p=new Ti,f=D=>M[D]||(M[D]=new Promise(W=>p.load(`${e}assets/img/flora/${D}.webp`,Q=>{Q.colorSpace=Rt,Q.minFilter=zt,Q.anisotropy=4,W(Q)},void 0,()=>W(u)))),x=D=>v[D]||(v[D]=Av(D)),b=[...Lt.querySelectorAll("[data-pin]")],y=null,E=()=>{let D=Ue.w,W=Ue.lvh,Q=D/W,ae=Q<.9;a.setSize(D,W,!1),d.uRes.value.set(D,W);let me=r==="contact",te=W<500&&Q>1.2;if(d.uHz.value=me?ae?.5:.36:ae?.4:.27,d.uGH.value=me?ae?.16:.29:ae?.24:.4,d.uFH.value=me?ae?.38:.62:ae?.5:.78,d.uCX.value=.5,y=null,te)d.uCX.value=.74,d.uHz.value=.3,d.uGH.value=.4,d.uFH.value=.72;else if(ae){let se=Ue.svh,ve=me?84:118,I=18,re=($,xe)=>{let _e=Math.min($-I,W*.62);return{hz:1-_e/W,gh:Math.min(xe,Math.max(60,_e-ve)/W)}};if(me){let $=Lt.querySelector(".cx__in"),xe=re(se-parseFloat(getComputedStyle($).bottom)-$.offsetHeight,.2);d.uHz.value=xe.hz,d.uGH.value=xe.gh}else{let $=ge=>se-parseFloat(getComputedStyle(ge).paddingBottom),xe=b.map(ge=>ge.querySelector(".ab__txt")),_e=Math.min(...b.slice(1).map((ge,He)=>$(ge)-xe[He+1].offsetHeight)),Ee=parseFloat(getComputedStyle(b[0]).paddingTop)+xe[0].offsetHeight+I,ze=Math.min(.24*W,Math.max(70,(se-130-Ee)/.7));y=[{hz:1-Math.max(.6*W,Ee+ze*.7)/W,gh:ze/W},re(_e,.24)],d.uHz.value=y[0].hz,d.uGH.value=y[0].gh}d.uFH.value=Math.min(me?.42:.5,(1-d.uHz.value)*.84)}},T=2.4,g=0,S=0,F,P,U,N=null,z=0,A=()=>{let D=Ue.w,W=Ue.lvh*d.uHz.value;g=Math.round(Math.min(400,Math.max(110,D/4))),S=Math.max(48,Math.min(190,Math.round(g*W/D*T))),F=new Float32Array(g*S),P=new Float32Array(g*S),U=new Uint8Array(g*S).fill(128),N&&N.dispose(),N=new kn(U,g,S,$s,jt),N.minFilter=N.magFilter=dt,N.needsUpdate=!0,d.tW.value=N,d.uWt.value.set(1/g,1/S)},C=(D,W,Q)=>{let ae=Ue.lvh*(1-d.uHz.value);if(ur||W<ae||!g)return;let me=Math.round(D/Ue.w*(g-1)),te=Math.round((W-ae)/(Ue.lvh-ae)*(S-1));for(let se=-4;se<=4;se++)for(let ve=-4;ve<=4;ve++){let I=me+ve,re=te+se;I<1||re<1||I>=g-1||re>=S-1||(F[re*g+I]+=Q*Math.exp(-(ve*ve+se*se)/4.5))}z=0},L=0,B=D=>{if(z>240||(L=Math.min(L+D*60,4),L<1))return;for(;L>=1;L--)ee();let W=0;for(let Q=0;Q<F.length;Q++){let ae=F[Q];W+=ae<0?-ae:ae,U[Q]=Math.max(0,Math.min(255,128+ae*90))}z=W<6?z+1:0,N.needsUpdate=!0},ee=()=>{for(let W=1;W<S-1;W++)for(let Q=1;Q<g-1;Q++){let ae=W*g+Q;P[ae]=((F[ae-1]+F[ae+1]+F[ae-g]+F[ae+g])*.5-P[ae])*.984}let D=F;F=P,P=D},O=0,X=0,V=()=>{Ue.w===O&&Ue.lvh===X||(O=Ue.w,X=Ue.lvh,E(),A())};V(),addEventListener("resize",V,{signal:n}),Lt.fonts&&Lt.fonts.ready.then(()=>{n.aborted||E()});let j=-1,fe=-1,Z=(D,W)=>{if(j<0){j=D,fe=W;return}let Q=Math.hypot(D-j,W-fe);if(Q<5)return;let ae=Math.min(12,Math.ceil(Q/16)),me=(Di?1:.46)*Math.min(1,.35+Q/50)/Math.sqrt(ae);for(let te=1;te<=ae;te++)C(j+(D-j)*te/ae,fe+(W-fe)*te/ae,me);j=D,fe=W};addEventListener("pointermove",D=>Z(D.clientX,D.clientY),{passive:!0,signal:n}),addEventListener("pointerdown",D=>{C(D.clientX,D.clientY,Di?2.6:2.1),j=D.clientX,fe=D.clientY},{passive:!0,signal:n}),addEventListener("touchmove",D=>{let W=D.touches[0];W&&Z(W.clientX,W.clientY)},{passive:!0,signal:n}),addEventListener("touchend",()=>{j=fe=-1},{passive:!0,signal:n});let le=-1,oe=0,ye=0,ce=1,Re=0,G=0,he=performance.now(),Ae=0,q=0,ue=new Te(.5,.5),Me=new Te(.5,.5),we=new Te(.5,.5),Ie=0,be=0,Ze=0,Ge=0,Ve=new Te,ut=new Te;addEventListener("pointermove",D=>{Me.set(D.clientX/Ue.w,1-D.clientY/Ue.lvh),Ie=1,Ze=0},{passive:!0,signal:n}),addEventListener("pointerdown",D=>{Me.set(D.clientX/Ue.w,1-D.clientY/Ue.lvh),Di&&ue.copy(Me),Ie=1,Ze=0},{passive:!0,signal:n}),Lt.documentElement.addEventListener("pointerleave",()=>{Ie=0},{signal:n}),addEventListener("touchend",()=>{Ie=0},{passive:!0,signal:n}),addEventListener("blur",()=>{Ie=0},{signal:n});let Et=Bu(c,e,{hz:()=>d.uHz.value,res:d.uRes.value,onRing:(D,W,Q)=>C(D,W,Q),signal:n}),H=[],kt=D=>Promise.all([f(m[D].f),f(m[D].b)]).then(([W,Q])=>{H[D]={g:x(m[D].g),f:W,bk:Q}}),rt=(D,W)=>{let Q=m[W],ae=H[W];return ae?(d["tG"+D].value=ae.g,d["uGA"+D].value=ae.g.userData.aspect,d["tF"+D].value=ae.f,d["tB"+D].value=ae.bk,d["uGS"+D].value=Q.k||1,d["uGW"+D].value=Q.g==="mark"?1:.9,ae.f.image&&(d.uFA.value=ae.f.image.width/ae.f.image.height),!0):!1},lt=(D,W)=>kt(W).then(()=>rt(D,W)),Y=[...Lt.querySelectorAll("[data-ch]")],Se=Lt.querySelector(".gnav__b[data-ch-go]"),de=Lt.querySelector(".gnav__n[data-ch-go]"),pe=D=>{if(t&&t.step(D))return;let W=scrollY,Q=Y.reduce((ae,me,te)=>Math.abs(me.offsetTop-W)<Math.abs(Y[ae].offsetTop-W)?te:ae,0);scrollTo({top:Y[Math.max(0,Math.min(Y.length-1,Q+D))].offsetTop,behavior:ur?"auto":"smooth"})};if(Y.length&&(xs.classList.add("is-steps"),t&&t.steps(()=>Y.map(D=>D.offsetTop)),n.addEventListener("abort",()=>{xs.classList.remove("is-steps"),t&&t.steps(null)}),ur)){let D=0;addEventListener("wheel",W=>{if(W.ctrlKey||Math.abs(W.deltaY)<Math.abs(W.deltaX))return;W.preventDefault();let Q=performance.now(),ae=Q-D>220;D=Q,ae&&Math.abs(W.deltaY)>3&&pe(Math.sign(W.deltaY))},{passive:!1,signal:n})}Lt.querySelectorAll("[data-ch-go]").forEach(D=>D.addEventListener("click",()=>pe(+D.dataset.chGo)));let R=Promise.all([lt(0,0),lt(1,Math.min(1,m.length-1))]).then(()=>{if(n.aborted)return;a.compile(c,l),xs.classList.add("is-loaded"),dispatchEvent(new Event("larisel:ready")),le=0;let D=()=>new Promise(W=>"requestIdleCallback"in window?requestIdleCallback(W,{timeout:1200}):setTimeout(W,160));(async()=>{for(let W=0;W<m.length;W++){await kt(W);for(let Q of[H[W].g,H[W].f,H[W].bk]){if(await D(),n.aborted)return;a.initTexture(Q)}}})()});function _(D){if(n.aborted)return;if(s()){he=D,requestAnimationFrame(_);return}let W=Math.min((D-he)/1e3,1/20);he=D,G+=W,ue.lerp(Me,Math.min(1,W*(Di?8:5)));let Q=ue.clone().sub(we).divideScalar(Math.max(W,.001));if(we.copy(ue),Q.clampLength(0,2.5),ut.addScaledVector(Q,W*1.6).addScaledVector(Ve,-W*38).multiplyScalar(Math.exp(-W*4.5)),Ve.addScaledVector(ut,W),Ze+=W,be+=((Ze>6&&!Di?.55:Ie)-be)*Math.min(1,W*(Ie>be?3:1.4)),le>=0&&(Ae=Math.min(1,Ae+W*.5)),Y.length&&le>=0){let ae=t?t.scroll:scrollY,me=0;Y.forEach(($,xe)=>{ae>=$.offsetTop-1&&(me=xe+Math.min(1,Math.max(0,((ae-$.offsetTop)/$.offsetHeight-.1)/.8)))}),me=Math.min(me,m.length-1);let te=Re+(me-Re)*(1-Math.exp(-W*3.6));Math.abs(me-te)<5e-4&&(te=me);let se=Math.floor(te),ve=Math.min(se+1,m.length-1);se!==ye&&!H[se]||ve!==ce&&!H[ve]?te=Math.min(Math.max(te,ye),ye+.999):(se!==ye&&rt(0,se)&&(ye=se),ve!==ce&&rt(1,ve)&&(ce=ve)),Re=te;let I=Re-ye;if((Ge<.34&&I>=.34||Ge<.56&&I>=.56||Ge>.56&&I<=.56||Ge>.3&&I<=.3)&&Math.abs(I-Ge)<.3)for(let $=-4;$<=4;$++)C(d.uCX.value*Ue.w+$*d.uGH.value*Ue.lvh*.07,Ue.lvh*(1-d.uHz.value)+10,.62);if(Ge=I,y){let $=wv(.1,.9,Re);d.uHz.value=y[0].hz+(y[1].hz-y[0].hz)*$,d.uGH.value=y[0].gh+(y[1].gh-y[0].gh)*$}oe=I,q=Math.max(q*Math.exp(-W*1.2),Math.sin(Math.PI*Math.min(1,I)));let re=$=>$===ye&&I<.05||$===ye+1&&I>.62;Y.forEach(($,xe)=>$.classList.toggle("is-here",re(xe))),b.forEach(($,xe)=>{let _e=re(xe);$.classList.contains("is-here")&&!_e&&($.classList.add("was-here"),clearTimeout($._t),$._t=setTimeout(()=>$.classList.remove("was-here"),1500)),_e&&(clearTimeout($._t),$.classList.remove("was-here")),$.classList.toggle("is-here",_e)}),Se&&Se.classList.toggle("is-off",me<.5),de&&de.classList.toggle("is-off",me>m.length-1.5)}B(W),Et(W,G,be,le>=0),d.uPush.value.copy(Ve),d.uLamp.value=ur?0:be,d.uMix.value=oe,d.uT.value=G,d.uM.value.copy(ue),d.uOn.value=Ae*Ae*(3-2*Ae),d.uWave.value=q,a.render(c,l),requestAnimationFrame(_)}return requestAnimationFrame(_),{ready:R}}var at=document,hn=at.documentElement,_o=matchMedia("(prefers-reduced-motion: reduce)").matches,rc=at.body.dataset.base||"/",Hu=i=>i.matches("[data-hd], [data-menu-panel], [data-sound], [data-veil], [data-keep], script"),xo=i=>new Promise(e=>setTimeout(e,i));Uu(rc);history.scrollRestoration="manual";var _s=at.createElement("div");_s.className="veil";_s.setAttribute("data-veil","");_s.setAttribute("aria-hidden","true");at.body.append(_s);var Dv=_o?0:480,sc=null;function Vu(i){let e=new AbortController,t=e.signal,n={base:rc,sc:vt.scroll,signal:t,hold:()=>vt.covered,arrived:i};vt.scroll&&vt.scroll.feel(...at.querySelector("[data-wall]")?[.95,.8]:at.querySelector("[data-worklist]")?[.6,.5]:at.querySelector("[data-grow]")?[.8,.65]:[.85,.6]),Fu(t);let s=at.querySelector("[data-wall]"),r=at.querySelector("[data-stage]"),a=null;try{a=s?Ou(s,n):r?ku(r,n):null}catch(c){console.warn(c)}let o=Promise.all([a&&a.ready,Promise.race([xc(t),xo(1800)])]).catch(()=>{});return sc={ctl:e,ready:o},o.then(()=>{hn.classList.add("is-booted"),vt.menu.warm()}),o}Vu(!1);var go=new Map,Wu=i=>(go.has(i)||go.set(i,fetch(i,{credentials:"same-origin"}).then(e=>{if(!e.ok||!(e.headers.get("content-type")||"").includes("html"))throw new Error(e.status);return e.text()}).catch(e=>{throw go.delete(i),e})),go.get(i)),qu=i=>{if(!i||!i.href||i.target&&i.target!=="_self"||i.hasAttribute("download")||i.dataset.reload!==void 0)return null;let e=new URL(i.href,location.href);return e.origin!==location.origin||!e.pathname.startsWith(rc)||/\.[a-z0-9]{2,5}$/i.test(e.pathname)&&!e.pathname.endsWith(".html")?null:e},vo=!1;async function Xu(i,{push:e=!0,y:t=0,flight:n=null}={}){if(vo){n&&n.abort();return}vo=!0,hn.classList.toggle("is-flight",!!n);let s=hn.classList.contains("menu-open"),r;try{let c=s?xo(_o?0:480):Gu(!0);[r]=await Promise.all([Wu(i.href),c])}catch{n&&n.abort(),location.href=i.href;return}let a=new DOMParser().parseFromString(r,"text/html");if(!a.body||!a.querySelector("main")){location.href=i.href;return}e&&(history.replaceState({...history.state||{},y:vt.scroll?vt.scroll.scroll:scrollY},""),history.pushState({y:0},"",i.href)),Uv(a),s||hn.classList.add("is-arriving"),vt.scroll?(vt.scroll.resize(),vt.scroll.scrollTo(t,{immediate:!0,force:!0})):scrollTo(0,t);let o=Vu(!0);if(i.hash&&i.hash.length>1){let c=at.getElementById(decodeURIComponent(i.hash.slice(1)));c&&c.scrollIntoView()}n&&n.land(at.querySelector(".case__title")),await Promise.race([o,xo(1800)]),s?vt.menu.set(!1):(hn.offsetWidth,requestAnimationFrame(()=>{hn.classList.remove("is-arriving"),Gu(!1)})),vo=!1,n&&setTimeout(()=>hn.classList.remove("is-flight"),1600)}function Nv(i){let e=i.getBoundingClientRect(),t=getComputedStyle(i),n=parseFloat(t.fontSize),s=parseFloat(t.lineHeight)||n,r=[...i.childNodes].filter(u=>u.nodeType===3).map(u=>u.textContent).join("").trim(),a=e.top+(s-n)/2,o=at.createElement("div");o.className="flight",o.setAttribute("data-keep",""),o.setAttribute("aria-hidden","true"),o.textContent=r,Object.assign(o.style,{left:e.left+"px",top:a+"px",fontSize:n+"px",fontWeight:t.fontWeight,letterSpacing:t.letterSpacing}),at.body.append(o),i.style.visibility="hidden";let c=!1,l=()=>{c||(c=!0,o.remove(),i.style.visibility="")};return{abort:l,land(u){if(!u||_o){l();return}u.style.transition="none",u.classList.add("is-in","is-landing"),u.offsetWidth,u.style.transition="",requestAnimationFrame(()=>{let d=u.getBoundingClientRect(),h=getComputedStyle(u),m=parseFloat(h.fontSize),v=parseFloat(h.lineHeight)||m,M=m/n,p=d.left-e.left,f=d.top+(v-m)/2-a;o.style.letterSpacing=h.letterSpacing,o.animate([{transform:"none"},{transform:`translate(${p}px, ${f}px) scale(${M})`}],{duration:1150,easing:"cubic-bezier(.65, 0, .25, 1)",fill:"forwards"}).finished.then(()=>{u.classList.remove("is-landing"),o.animate([{opacity:1},{opacity:0}],{duration:380,easing:"ease-out",fill:"forwards"}).finished.then(()=>{c=!0,o.remove()})}).catch(l)})}}}function Gu(i){return hn.classList.toggle("is-leaving",i),_s.classList.toggle("is-on",i),xo(i?Dv:0)}function Uv(i){sc&&sc.ctl.abort(),at.title=i.title,hn.lang=i.documentElement.lang||hn.lang,["meta[name=description]","link[rel=canonical]","meta[property='og:title']","meta[property='og:description']","meta[property='og:url']","meta[property='og:locale']"].forEach(u=>{let d=at.head.querySelector(u),h=i.head.querySelector(u);d&&h&&d.replaceWith(h.cloneNode(!0))}),at.head.querySelectorAll("link[rel=alternate]").forEach(u=>u.remove()),i.head.querySelectorAll("link[rel=alternate]").forEach(u=>at.head.append(u.cloneNode(!0))),hn.classList.remove("is-loaded","is-loading","no-wall","is-leaving","is-arriving"),["--hero-out","--press"].forEach(u=>hn.style.removeProperty(u)),at.body.className=i.body.className,at.body.dataset.lang=i.body.dataset.lang||"";let e=at.querySelector("[data-hd]"),t=i.querySelector("[data-hd]");if(e&&t){let u=e.querySelector("[data-menu]")?.getAttribute("aria-expanded")==="true";e.innerHTML=t.innerHTML;let d=e.querySelector("[data-menu]");d&&u&&(d.setAttribute("aria-expanded","true"),d.querySelector("span").textContent=d.dataset.close),e.classList.remove("is-hidden")}let n=at.querySelector("[data-menu-panel]"),s=i.querySelector("[data-menu-panel]");n&&s&&([...n.children].forEach(u=>{u.matches("[data-relief]")||u.remove()}),[...s.children].forEach(u=>{u.matches("[data-relief]")||n.append(at.importNode(u,!0))}));let r=at.querySelector("[data-sound]"),a=i.querySelector("[data-sound]");r&&a&&r.setAttribute("aria-label",a.getAttribute("aria-label")),[...at.body.children].forEach(u=>{Hu(u)||u.remove()});let o=at.querySelector("[data-hd]"),c=at.querySelector("[data-sound]"),l=!0;[...i.body.children].forEach(u=>{if(u.matches("[data-hd]")){l=!1;return}if(Hu(u)||u.matches("[data-loader]"))return;let d=at.importNode(u,!0);l&&o?at.body.insertBefore(d,o):at.body.insertBefore(d,c||_s)}),vt.sound.ui()}at.addEventListener("click",i=>{if(i.defaultPrevented||i.button!==0||i.metaKey||i.ctrlKey||i.shiftKey||i.altKey)return;let e=i.target.closest("a"),t=qu(e);if(!t)return;if(t.pathname===location.pathname&&t.search===location.search){if(t.hash)return;i.preventDefault(),hn.classList.contains("menu-open")?vt.menu.set(!1):vt.scroll?vt.scroll.scrollTo(0,{duration:2}):scrollTo(0,0);return}if(i.preventDefault(),e.closest(".rm__nav")){e.classList.add("is-going"),e.parentElement.classList.add("is-going"),e.closest(".rm").classList.add("is-leaving");let s=e.getBoundingClientRect();vt.menu.dive(s.left+s.width/2,s.top+s.height/2)}let n=e.matches(".wl__row")&&!vo&&e.querySelector(".wl__name");Xu(t,{flight:n&&!_o?Nv(n):null})});var Yu=i=>{let e=qu(i.target.closest&&i.target.closest("a"));e&&e.pathname!==location.pathname&&Wu(e.href).catch(()=>{})};at.addEventListener("pointerover",Yu,{passive:!0});at.addEventListener("touchstart",Yu,{passive:!0});addEventListener("popstate",i=>Xu(new URL(location.href),{push:!1,y:i.state&&i.state.y||0}));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
