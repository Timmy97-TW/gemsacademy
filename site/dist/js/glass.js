/* Liquid Glass (MIT, github.com/bilalgursen/liquid-glass), bundled for GEMS Academy. */
var To=Symbol.for("tiny.element"),Ro=Symbol.for("tiny.portal"),hn=Symbol.for("tiny.fragment");function Et(t,e,r){return{$$:To,type:t,props:e||{},key:r??null}}var wn=Et;function $n(t,e,r=null){return{$$:Ro,children:t,container:e,key:r}}var kn=null,Tn=0,ro=t=>{let e=kn.hooks;return Tn===e.length&&e.push(t()),e[Tn++]},or=(t,e)=>!!t&&!!e&&t.length===e.length&&t.every((r,l)=>Object.is(r,e[l]));function Hn(t){let e=kn,r=ro(()=>({value:typeof t=="function"?t():t,set:null}));return r.set||(r.set=l=>{let i=typeof l=="function"?l(r.value):l;Object.is(i,r.value)||(r.value=i,lr(e))}),[r.value,r.set]}function Bt(t){return ro(()=>({current:t}))}function rr(t,e,r){let l=ro(()=>({kind:t,deps:void 0,cleanup:void 0,pending:null,first:!0}));(l.first||!r||!or(r,l.deps))&&(l.pending=e),l.first=!1,l.deps=r}function _t(t,e){rr("passive",t,e)}var ar=/^(zIndex|opacity|flex|flexGrow|flexShrink|order|lineHeight|fontWeight|zoom|scale|aspectRatio|columnCount|gridRow|gridColumn|tabSize)$/,ao=[],so=[];function Lo(t){return t==null||typeof t=="boolean"?"empty":typeof t=="string"||typeof t=="number"?"text":Array.isArray(t)?"list":t.$$===Ro?"portal":t.$$===To?t.type===hn?"list":typeof t.type=="function"?"comp":t.type==="style"&&t.props.href&&t.props.precedence?"sheet":"host":"empty"}var Wn=t=>Array.isArray(t)?t:t.props.children===void 0?[]:[t.props.children],sr=(t,e)=>t.kind===Lo(e)&&(t.kind==="text"||t.kind==="empty"||t.kind==="list"||t.kind==="sheet"?!0:t.kind==="portal"?t.v.container===e.container:t.v.type===e.type);function oo(t,e,r,l){if(e==="children"||e==="ref"||e==="key")return;if(e==="style"){for(let s in l||{})(!r||!(s in r))&&(t.style[s]="");for(let s in r||{}){let w=r[s];l&&Object.is(l[s],w)||(s.startsWith("--")?t.style.setProperty(s,w):t.style[s]=typeof w=="number"&&w!==0&&!ar.test(s)?`${w}px`:w==null?"":String(w))}return}if(/^on[A-Z]/.test(e)){let s=e.slice(2).toLowerCase();l&&t.removeEventListener(s,l),r&&t.addEventListener(s,r);return}let i=e==="className"?"class":e==="htmlFor"?"for":e;r==null||r===!1?/^(aria|data)-/.test(i)&&r===!1?t.setAttribute(i,"false"):t.removeAttribute(i):t.setAttribute(i,r===!0?/^(aria|data)-/.test(i)?"true":"":String(r))}var Xn=(t,e)=>{typeof t=="function"?t(e):t&&(t.current=e)};function ir(t){let{href:e,precedence:r,children:l}=t.props;if([...document.querySelectorAll("style[data-href]")].some(w=>w.getAttribute("data-href")===e))return;let i=document.createElement("style");i.setAttribute("data-href",e),i.setAttribute("data-precedence",r),i.textContent=Array.isArray(l)?l.join(""):String(l??"");let s=[...document.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]')].filter(w=>w.getAttribute("data-precedence")===r).pop();s?s.after(i):document.head.insertBefore(i,document.head.firstChild)}function dn(t,e,r=null){let l=Lo(t),i={kind:l,v:t,into:e,kids:[],dom:null,hooks:null,dead:!1};if(l==="text")i.dom=document.createTextNode(String(t)),e.insertBefore(i.dom,r);else if(l==="sheet")ir(t);else if(l==="host"){let s=i.dom=document.createElement(t.type);for(let w in t.props)oo(s,w,t.props[w]);i.kids=Wn(t).map(w=>dn(w,s)),e.insertBefore(s,r),Xn(t.props.ref,s)}else l==="list"?i.kids=Wn(t).map(s=>dn(s,e,r)):l==="portal"?i.kids=[dn(t.children,t.container)]:l==="comp"&&(i.hooks=[],i.kids=[dn(io(i),e,r)],lo(i));return i}function io(t){let[e,r]=[kn,Tn];kn=t,Tn=0;try{return t.v.type(t.v.props)}finally{kn=e,Tn=r}}function lo(t){for(let e of t.hooks)e.pending&&(e.kind==="layout"?ao:so).push(e)}function Co(t){if(t.kind==="host"||t.kind==="text")return t.dom;if(t.kind==="portal")return null;for(let e of t.kids){let r=Co(e);if(r)return r}return null}function _n(t){t.dead=!0;for(let e of t.kids)_n(e);if(t.hooks){for(let e of t.hooks)if(e.cleanup){let r=e.cleanup;e.cleanup=void 0,r()}}t.kind==="host"&&(Xn(t.v.props.ref,null),t.dom.remove()),t.kind==="text"&&t.dom.remove()}function Rn(t,e){if(!sr(t,e)){let l=t.kind==="portal"?null:Co(t)?.nextSibling??null;return _n(t),dn(e,t.into,l)}let r=t.v;if(t.v=e,t.kind==="text")String(r)!==String(e)&&(t.dom.data=String(e));else if(t.kind==="host"){for(let l in r.props)l in e.props||oo(t.dom,l,void 0,r.props[l]);for(let l in e.props)Object.is(r.props[l],e.props[l])||oo(t.dom,l,e.props[l],r.props[l]);Eo(t,Wn(e),t.dom),r.props.ref!==e.props.ref&&(Xn(r.props.ref,null),Xn(e.props.ref,t.dom))}else t.kind==="list"?Eo(t,Wn(e),t.into):t.kind==="portal"?t.kids=[Rn(t.kids[0],e.children)]:t.kind==="comp"&&(t.kids=[Rn(t.kids[0],io(t))],lo(t));return t}function Eo(t,e,r){let l=[];for(let i=0;i<e.length;i++)l.push(i<t.kids.length?Rn(t.kids[i],e[i]):dn(e[i],r));for(let i=e.length;i<t.kids.length;i++)_n(t.kids[i]);t.kids=l}function Un(t){let e=t.splice(0);for(let r of e)if(r.cleanup){let l=r.cleanup;r.cleanup=void 0,l()}for(let r of e){let l=r.pending;if(r.pending=null,l){let i=l();r.cleanup=typeof i=="function"?i:void 0}}}var to=new Set,no=!1;function lr(t){to.add(t),!no&&(no=!0,queueMicrotask(()=>{no=!1;let e=[...to];to.clear();for(let r of e)r.dead||(r.kids=[Rn(r.kids[0],io(r))],lo(r));Un(ao),Un(so)}))}var ko=t=>{let e=new MessageChannel;e.port1.onmessage=()=>{e.port1.close(),t()},e.port2.postMessage(0)};function Bo(t){let e=null;return{render(r){ko(()=>{e=e?Rn(e,r):dn(r,t),Un(ao),ko(()=>Un(so))})},unmount(){e&&_n(e),e=null}}}var Ln=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function tn(t,e){let r=[],l=0,i=0;for(let s=0;s<t.length;s++){let w=t[s];w==="("?l++:w===")"?l--:w===e&&l===0&&(r.push(t.slice(i,s)),i=s+1)}return r.push(t.slice(i)),r.map(s=>s.trim()).filter(Boolean)}var Cn=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function yn(t,e){if(!t)return e/2;let r=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return r?e*Number(r[1])/100+(r[2]==="-"?-1:1)*Number(r[3]):/^-?[\d.]/.test(t)?Cn(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function ho(t,e,r){let[l,i,s,w]=tn(t," ");return w?[l==="right"?e-yn(i,e):yn(i,e),s==="bottom"?r-yn(w,r):yn(w,r)]:((l==="top"||l==="bottom"||i==="left"||i==="right")&&([l,i]=[i,l]),[yn(l,e),yn(i,r)])}var Ao=new WeakMap;function vn(t,e=""){let r=Ao.get(t);if(r&&r.key===e)return r.ok;let l=!1;try{let i=document.createElement("canvas");i.width=i.height=1;let s=i.getContext("2d",{willReadFrequently:!0});s&&(s.drawImage(t,0,0,1,1),s.getImageData(0,0,1,1),l=!0)}catch{}return Ao.set(t,{key:e,ok:l}),l}var uo=new WeakMap;function fo(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let r=uo.get(t);if(!r){let l=r=new Set;uo.set(t,l),t.addEventListener("load",()=>{uo.delete(t),l.forEach(i=>i())},{once:!0})}return r.add(e),!1}var ur=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},Vn=new Map;function Io(t){let e=Vn.get(t);return e||(Vn.size>200&&Vn.clear(),e=new Image,ur(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,Vn.set(t,e)),e}function Go(t,e,r,l,i,s,w){let b=w.objectFit,C=i.w,p=i.h;if(b!=="fill"){let D=Math.min(i.w/r,i.h/l),A=b==="cover"?Math.max(i.w/r,i.h/l):b==="none"?1:b==="scale-down"?Math.min(1,D):D;C=r*A,p=l*A}let[u,m]=ho(w.objectPosition,i.w-C,i.h-p),T=s>0||C>i.w+.5||p>i.h+.5;T&&(t.save(),t.beginPath(),t.roundRect(i.x,i.y,i.w,i.h,s),t.clip()),t.drawImage(e,i.x+u,i.y+m,C,p),T&&t.restore()}var Do=new WeakMap,Fo=!1;function cr(t,e,r,l,i,s){if(Fo)return;let w=`${r}|${s}|${Math.round(l.w)}x${Math.round(l.h)}`,b=Do.get(e);if(!b||b.key!==w){let C=e.cloneNode(!0),p=[e,...e.querySelectorAll("*")],u=[C,...C.querySelectorAll("*")];p.forEach((T,D)=>{let A=getComputedStyle(T),P=u[D];P.removeAttribute("class"),P.style.fill=A.fill,P.style.stroke=A.stroke,P.style.animation="none"}),C.setAttribute("xmlns","http://www.w3.org/2000/svg"),C.setAttribute("width",String(l.w)),C.setAttribute("height",String(l.h)),C.style.color=r;let m=new Image;m.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(C))}`,b={key:w,image:m},Do.set(e,b)}fo(b.image,i)&&(vn(b.image)?t.drawImage(b.image,l.x,l.y,l.w,l.h):Fo=!0)}function Po(t,e){let r=[];for(let l of t){let i=tn(l," "),s=[];for(;i.length&&/^-?[\d.]+(%|px)$/.test(i[i.length-1]);)s.unshift(i.pop());if(!i.length)continue;let w=i.join(" ").replace(/currentcolor/gi,e);s.length||r.push({color:w,at:null,px:!1});for(let b of s)r.push({color:w,at:parseFloat(b),px:b.endsWith("px")})}return r.length>1?r:null}function dr(t,e){let r=/^url\((['"]?)(.*)\1\)$/.exec(t);if(r)return{kind:"url",src:r[2]};let l=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!l)return null;let i=!!l[1],s=tn(l[3],","),w=s[0]??"",b=w.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),C=b===""&&w!=="";if(l[2]==="linear"){let A=Math.PI,P="",j=C;if(/^to\s/.test(b)){let M=/top/.test(b)?"t":/bottom/.test(b)?"b":"",F=/left/.test(b)?"l":/right/.test(b)?"r":"";M&&F?P=M+F:A={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[M||F]??Math.PI,j=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(b)){let M=parseFloat(b);A=b.endsWith("turn")?M*Math.PI*2:b.endsWith("grad")?M*Math.PI/200:b.endsWith("rad")?M:M*Math.PI/180,j=!0}let K=Po(j?s.slice(1):s,e);return K&&{kind:"linear",repeating:i,stops:K,angle:A,corner:P}}let p=C||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(b),[u="",m="center"]=p?b.split(/\s*\bat\s+/):[],T=u.match(/-?[\d.]+(px|%)/g)??[],D=Po(p?s.slice(1):s,e);return D&&{kind:"radial",repeating:i,stops:D,circle:/circle/.test(u)||T.length===1,extent:/(closest|farthest)-(side|corner)/.exec(u)?.[0]??"farthest-corner",size:T,at:m}}var qn=new Map;function hr(t){let e=t.backgroundImage,r=/currentcolor/i.test(e)?`${e}|${t.color}`:e,l=qn.get(r);return l||(qn.size>300&&qn.clear(),l=tn(e,",").map(i=>dr(i,t.color)),qn.set(r,l)),l}function No(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let r=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return r?`${r[1]} / 0)`:t}function Oo(t,e,r,l=1){let i=t.map(u=>u.at===null?null:u.px?u.at/Math.max(e,1e-6):u.at/100);i[0]===null&&(i[0]=0),i[i.length-1]===null&&(i[i.length-1]=1);for(let u=1;u<i.length;u++){if(i[u]===null){let m=u;for(;i[m]===null;)m++;let T=i[u-1],D=Math.max(i[m],T);for(let A=u;A<m;A++)i[A]=T+(D-T)*(A-u+1)/(m-u+1)}i[u]=Math.max(i[u],i[u-1])}let s=[];t.forEach((u,m)=>{let T=i[m],D=t[m-1],A=t[m+1],P=!Ln(u.color),j=P&&!!D&&Ln(D.color),K=P&&!!A&&Ln(A.color);j&&s.push([T,No(D.color)]),K&&s.push([T,No(A.color)]),!j&&!K&&s.push([T,u.color])});let w=s[0][0],b=s[s.length-1][0],C=b-w;if(r&&C>1e-4){let u=Math.floor(-w/C),m=Math.ceil((l-w)/C)-u;if(m>200)return null;let T=s;s=[];for(let D=u;D<u+m;D++)for(let[A,P]of T)s.push([A+D*C,P]);w+=u*C,b=w+m*C}let p=Math.max(b-w,.02/Math.max(e,1e-6));return{from:w,to:w+p,stops:s.map(([u,m])=>[Math.min(1,Math.max(0,(u-w)/p)),m])}}function fr(t,e,r,l){if(e.kind==="linear"){let A=e.angle;if(e.corner){let te=Math.atan2(l,r);A={tr:te,br:Math.PI-te,bl:Math.PI+te,tl:-te}[e.corner]??te}let P=Math.sin(A),j=Math.cos(A),K=Math.abs(r*P)+Math.abs(l*j),M=Oo(e.stops,K,e.repeating);if(!M)return;let F=te=>r/2+P*K*(te-.5),he=te=>l/2-j*K*(te-.5),k=t.createLinearGradient(F(M.from),he(M.from),F(M.to),he(M.to));for(let[te,fe]of M.stops)k.addColorStop(te,fe);t.fillStyle=k,t.fillRect(0,0,r,l);return}let[i,s]=ho(e.at,r,l),w=[Math.abs(i),Math.abs(r-i)],b=[Math.abs(s),Math.abs(l-s)],C=e.extent.startsWith("closest")?Math.min:Math.max,p=C(...w),u=C(...b);if(e.size.length?(p=Cn(e.size[0],r),u=e.size[1]?Cn(e.size[1],l):p):e.circle?p=u=e.extent.endsWith("corner")?Math.hypot(p,u):C(p,u):e.extent.endsWith("corner")&&(p*=Math.SQRT2,u*=Math.SQRT2),p<.01||u<.01)return;let m=Oo(e.stops,p,e.repeating,Math.hypot(Math.max(...w)/p,Math.max(...b)/u));if(!m)return;let T=Math.max(0,p*m.from),D=t.createRadialGradient(0,0,T,0,0,Math.max(p*m.to,T+.001));for(let[A,P]of m.stops)D.addColorStop(A,P);t.save(),t.translate(i,s),t.scale(1,u/p),t.fillStyle=D,t.fillRect(-i,-s*p/u,r,l*p/u),t.restore()}function mr(t,e,r,l,i){let s=hr(e),w=tn(e.backgroundSize,","),b=tn(e.backgroundPosition,","),C=tn(e.backgroundRepeat,",");for(let p=s.length-1;p>=0;p--){let u=s[p];if(!u)continue;let m=null,T=r.w,D=r.h;if(u.kind==="url"){if(m=Io(u.src),!fo(m,i)||!vn(m))continue;T=m.naturalWidth,D=m.naturalHeight}let A=w[p%w.length]??"auto";if(A==="cover"||A==="contain"){let $=(A==="cover"?Math.max:Math.min)(r.w/T,r.h/D);T*=$,D*=$}else{let[$="auto",S="auto"]=tn(A," "),Q=T/D;$!=="auto"&&(T=Cn($,r.w)),S!=="auto"&&(D=Cn(S,r.h)),m&&$!=="auto"&&S==="auto"&&(D=T/Q),m&&$==="auto"&&S!=="auto"&&(T=D*Q)}if(!(T>=.5&&D>=.5))continue;let[P,j]=ho(b[p%b.length]??"0% 0%",r.w-T,r.h-D),K=C[p%C.length]??"repeat",[M,F=M]=K.split(" "),he=K!=="repeat-y"&&M!=="no-repeat",k=K!=="repeat-x"&&F!=="no-repeat",te=r.x+P,fe=r.y+j,le=he?Math.floor((l.x-te)/T):0,me=he?Math.floor((l.x+l.w-te-.01)/T):0,st=k?Math.floor((l.y-fe)/D):0,Ie=k?Math.floor((l.y+l.h-fe-.01)/D):0;if(!((me-le+1)*(Ie-st+1)>400))try{for(let $=st;$<=Ie;$++)for(let S=le;S<=me;S++)t.save(),t.translate(te+S*T,fe+$*D),m?t.drawImage(m,0,0,T,D):fr(t,u,T,D),t.restore()}catch{t.restore()}}}function pr(t,e,r,l,i,s,w,b){let C=e.textContent??"",p=C.replace(/\s+/g," ").trim();if(!p)return;b.selectNodeContents(e);let u=[...b.getClientRects()].filter(F=>F.width>.5);if(!u.some(w))return;let m=r.textTransform;m==="uppercase"?p=p.toLocaleUpperCase(s):m==="lowercase"?p=p.toLocaleLowerCase(s):m==="capitalize"&&(p=p.replace(/(^|\s)(\S)/g,(F,he,k)=>he+k.toUpperCase()));let T=r.direction==="rtl";t.font=`${r.fontStyle} ${r.fontWeight} ${r.fontSize} ${r.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=r.letterSpacing==="normal"?"0px":r.letterSpacing),t.direction=T?"rtl":"ltr",t.textAlign="left",t.fillStyle=r.color,t.textBaseline="alphabetic";let D=t.measureText("Hg\u0130\u015F"),A=D.fontBoundingBoxAscent,P=D.fontBoundingBoxDescent,j=t.measureText(" ").width,K=p.split(" "),M=0;u.forEach((F,he)=>{let k="";if(he===u.length-1)k=K.slice(M).join(" ");else for(;M<K.length;){let le=k?`${k} ${K[M]}`:K[M];if(k&&t.measureText(le).width>F.width+1)break;k=le,M++}if(!k||!w(F))return;let te=he===0&&!T&&/^\s/.test(C)&&F.width-t.measureText(k).width>j*.5?j:0,fe=F.top-i+(F.height-(A+P))/2+A;t.fillText(k,F.left-l+te,fe)})}var Jt;function gr(t,e,r,l){let i=t.getTransform(),s=i.a,w=i.d,b=Math.max(0,Math.floor(e.x*s+i.e)),C=Math.max(0,Math.floor(e.y*w+i.f)),p=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*s+i.e))-b,u=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*w+i.f))-C;if(p<1||u<1)return;let m=Math.ceil(l*s*3);Jt??(Jt=document.createElement("canvas")),Jt.width=p+2*m,Jt.height=u+2*m;let T=Jt.getContext("2d");T&&(T.imageSmoothingEnabled=!1,T.drawImage(t.canvas,b,C,p,u,m,m,p,u),T.drawImage(Jt,m,m,1,u,0,m,m,u),T.drawImage(Jt,m+p-1,m,1,u,m+p,m,m,u),T.drawImage(Jt,0,m,p+2*m,1,0,0,p+2*m,m),T.drawImage(Jt,0,m+u-1,p+2*m,1,0,m+u,p+2*m,m),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,r),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(b,C,p,u),t.filter=`blur(${l*s}px)`,t.drawImage(Jt,b-m,C-m),t.restore())}function br(t,e){let r=t.position!=="static",l=(r||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return l?[l<0?0:3,l]:[r||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function xr(t,e){if(!t||t==="none")return null;let r=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(r){let P=new Path2D;return P.addPath(new Path2D(r[1]),new DOMMatrix().translate(e.x,e.y)),P}let l=/^inset\((.*)\)$/s.exec(t);if(!l)return null;let[i,s=""]=l[1].split(/\s+round\s+/),w=(P,j)=>P.endsWith("%")?parseFloat(P)/100*j:parseFloat(P)||0,b=i.trim().split(/\s+/),C=w(b[0],e.h),p=w(b[1]??b[0],e.w),u=w(b[2]??b[0],e.h),m=w(b[3]??b[1]??b[0],e.w),T=Math.max(0,e.w-m-p),D=Math.max(0,e.h-C-u),A=new Path2D;return A.roundRect(e.x+m,e.y+C,T,D,Math.min(s?w(s.trim().split(/\s+/)[0],Math.min(T,D)):0,T/2,D/2)),A}var zo=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1,co;function wr(t){if(co?.of===t)return co.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return co={of:t,is:e},e}function mo(t,e,r){let{origin:l,region:i,pinnedIn:s,skip:w,onStale:b,cacheKey:C=document.documentElement.className,found:p}=r,u=l.left,m=l.top,T=[],D=M=>!i||M.right>i.left&&M.left<i.right&&M.bottom>i.top&&M.top<i.bottom,A=wr(document.documentElement.lang),P=document.createRange(),j=(M,F,he=!1,k=getComputedStyle(M),te)=>{if(w?.(M)||k.display==="none"||k.visibility==="hidden")return;let fe=F*Number(k.opacity);if(fe<.01)return;if(!he&&M!==e&&(k.position==="fixed"||k.position==="sticky")){T.push({element:M,opacity:F}),p?.pinned.push(M);return}let le=()=>{let $=/flex|grid/.test(k.display),S=[];for(let Q of M.childNodes){if(!(Q instanceof Element)){S.push({node:Q,childStyle:null,layer:1,z:0});continue}let J=getComputedStyle(Q),ve;if(J.position!=="fixed"&&J.position!=="sticky"&&J.display!=="contents"&&(ve=Q.getBoundingClientRect(),zo(ve)||!D(ve)))continue;let[Y,_]=br(J,$);S.push({node:Q,childStyle:J,layer:Y,z:_,rect:ve})}S.sort((Q,J)=>Q.layer-J.layer||Q.z-J.z);for(let{node:Q,childStyle:J,rect:ve}of S)J?j(Q,fe,!1,J,ve):Q.nodeType===Node.TEXT_NODE&&(t.globalAlpha=fe,pr(t,Q,k,u,m,A,D,P))};if(k.display==="contents"){le();return}let me=te??M.getBoundingClientRect();if(zo(me)||!D(me))return;if(p){if(he)p.touched=!0;else if(!p.loose){let $=M.style;p.loose=k.animationName!=="none"||k.backgroundImage!=="none"&&k.backgroundAttachment.includes("fixed")||!!$&&!!($.transform||$.translate||$.rotate||$.scale)}}let st={x:me.left-u,y:me.top-m,w:me.width,h:me.height},Ie=xr(k.clipPath,st);Ie&&(t.save(),t.clip(Ie));try{K(M,k,me,st,fe,le)}finally{Ie&&t.restore()}},K=(M,F,he,k,te,fe)=>{let le=Math.min(parseFloat(F.borderTopLeftRadius)||0,he.width/2,he.height/2),me=/blur\(([\d.]+)px\)/.exec(F.backdropFilter);me&&gr(t,k,le,Number(me[1])),t.globalAlpha=te;let st=F.backgroundClip!=="text";if(st&&Ln(F.backgroundColor)&&(t.beginPath(),t.roundRect(k.x,k.y,k.w,k.h,le),t.fillStyle=F.backgroundColor,t.fill()),st&&F.backgroundImage!=="none"){let S={...k};i&&(S.x=Math.max(k.x,i.left-u),S.y=Math.max(k.y,i.top-m),S.w=Math.min(k.x+k.w,i.right-u)-S.x,S.h=Math.min(k.y+k.h,i.bottom-m)-S.y);let Q=F.backgroundAttachment.includes("fixed")?{x:-u,y:-m,w:innerWidth,h:innerHeight}:k;t.save(),t.beginPath(),t.roundRect(k.x,k.y,k.w,k.h,le),t.clip(),mr(t,F,Q,S,b),t.restore()}let Ie=parseFloat(F.borderTopWidth)||0;if(Ie>0&&F.borderTopStyle!=="none"&&Ln(F.borderTopColor)&&(t.beginPath(),t.roundRect(k.x+Ie/2,k.y+Ie/2,k.w-Ie,k.h-Ie,Math.max(0,le-Ie/2)),t.lineWidth=Ie,t.strokeStyle=F.borderTopColor,t.setLineDash(F.borderTopStyle==="dashed"?[4,3]:[]),t.stroke(),t.setLineDash([])),M instanceof SVGSVGElement){cr(t,M,F.color,k,b,C);return}if(M instanceof HTMLCanvasElement){M.width&&M.height&&vn(M)&&t.drawImage(M,k.x,k.y,k.w,k.h);return}if(M instanceof HTMLImageElement){let S=M.currentSrc||M.src;if(!S)return;let Q=M.complete&&M.naturalWidth&&vn(M,S)?M:Io(S);fo(Q,b)&&vn(Q,S)&&Go(t,Q,Q.naturalWidth,Q.naturalHeight,k,le,F);return}if(M instanceof HTMLVideoElement){M.readyState>=2&&M.videoWidth&&vn(M,M.currentSrc)&&Go(t,M,M.videoWidth,M.videoHeight,k,le,F);return}let $=M!==e&&F.overflow!=="visible"&&M!==document.body&&M!==document.documentElement;$&&(t.save(),t.beginPath(),t.roundRect(k.x,k.y,k.w,k.h,le),t.clip()),fe(),$&&t.restore()};j(e,1);for(let M=0;M<T.length;M++){if(s){let F=T[M].element.getBoundingClientRect();if(!(F.right>s.left&&F.left<s.right&&F.bottom>s.top&&F.top<s.bottom))continue}j(T[M].element,T[M].opacity,!0)}t.globalAlpha=1}function Yn(t,e,r,l,i){mo(t,e,{...i,origin:r,region:{left:r.left-l,top:r.top-l,right:r.left+r.width+l,bottom:r.top+r.height+l}})}function Ye(t,e,{omega:r,zeta:l},i){let s=t.x-e;if(l>.9995){let C=t.v+r*s,p=Math.exp(-r*i);t.x=e+(s+C*i)*p,t.v=(t.v-r*C*i)*p}else{let C=r*Math.sqrt(1-l*l),p=(t.v+l*r*s)/C,u=Math.exp(-l*r*i),m=Math.cos(C*i),T=Math.sin(C*i),D=(s*m+p*T)*u;t.x=e+D,t.v=u*C*(p*m-s*T)-l*r*D}let w=Math.max(1,Math.abs(e)),b=Math.abs(t.x-e)<5e-4*w&&Math.abs(t.v)<.005*w;return b&&(t.x=e,t.v=0),!b}var Bn={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},de={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},go={...Bn,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},yr={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Wo={...Bn,stack:3.5,hold:.5},Ur={...go,stack:Wo.stack,hold:Wo.hold},pt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},gt={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},we={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Vt={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function bo(t){return Vt.on?Math.min(Math.max(Vt.reach*t,Vt.reachMin),Math.max(Vt.reachMin,Vt.reachMax)):0}var Xt={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},po=new WeakSet;var $o=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Xo(t,e,r=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*r/e+1)):0}var pe=(t,e,r)=>t+(e-t)*r,I=(t,e=0,r=1)=>Math.max(e,Math.min(r,t)),Wt=(t,e,r)=>{let l=I((r-t)/(e-t));return l*l*(3-2*l)},fn=(t,e,r)=>[pe(t[0],e[0],r),pe(t[1],e[1],r),pe(t[2],e[2],r)],Ho=t=>`rgb(${Math.round(t[0]*255)} ${Math.round(t[1]*255)} ${Math.round(t[2]*255)})`,vr=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Kn(t){for(let e=t;e;e=e.parentElement){let r=getComputedStyle(e).backgroundColor;if(vr(r))return r}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var Mn=120,Uo=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Mr=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Sr=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, \xD7 this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (\xD7 its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + \u03A3 r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    outsideCol *= share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function Er(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!e)return null;let r=(n,o)=>{let h=e.createShader(n);return h?(e.shaderSource(h,o),e.compileShader(h),h):null},l=r(e.VERTEX_SHADER,Mr),i=r(e.FRAGMENT_SHADER,Sr),s=e.createProgram();if(!l||!i||!s)return null;if(e.attachShader(s,l),e.attachShader(s,i),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS)){for(let n of[l,i])e.getShaderParameter(n,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(n));return null}e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let w=e.getAttribLocation(s,"a");e.enableVertexAttribArray(w),e.vertexAttribPointer(w,2,e.FLOAT,!1,0,0);let b=()=>{let n=document.createElement("canvas");return{canvas:n,ctx:n.getContext("2d")}},C=n=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},p=n=>{let o=e.createTexture();return e.bindTexture(e.TEXTURE_2D,o),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),C(n),n&&e.generateMipmap(e.TEXTURE_2D),o},u=b(),m=(n,o,h,c)=>{let a=o.width,d=o.height;if(!n.tex||n.w!==a||n.h!==d?(n.tex&&e.deleteTexture(n.tex),n.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,n.tex),C(h),e.texStorage2D(e.TEXTURE_2D,h?Math.floor(Math.log2(Math.max(a,d)))+1:1,e.RGBA8,a,d),n.w=a,n.h=d,c=null):e.bindTexture(e.TEXTURE_2D,n.tex),c&&u.ctx){let f=Math.min(a,Math.max(u.canvas.width,c.w)),y=Math.min(d,Math.max(u.canvas.height,c.h));(u.canvas.width!==f||u.canvas.height!==y)&&(u.canvas.width=f,u.canvas.height=y),c={x:Math.min(c.x,a-f),y:Math.min(c.y,d-y),w:f,h:y};let x=u.ctx;x.globalCompositeOperation="copy",x.imageSmoothingEnabled=!1,x.drawImage(o,c.x,c.y,c.w,c.h,0,0,c.w,c.h),e.texSubImage2D(e.TEXTURE_2D,0,c.x,d-c.y-c.h,e.RGBA,e.UNSIGNED_BYTE,u.canvas)}else c=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,o);return h&&e.generateMipmap(e.TEXTURE_2D),c??null},T=b(),D=b();if(!T.ctx||!D.ctx)return null;let A=12,P=new Map,j=0,K=(n,o)=>{let h=b();return h.canvas.width=n,h.canvas.height=o,h},M=(n,o,h,c)=>{let a=`${n}x${o}|${h}x${c}`,d=P.get(a);if(!d){if(P.size>=A){let f="",y=1/0;for(let[B,g]of P)g.used<y&&([f,y]=[B,g.used]);let x=P.get(f);for(let B of x?[x.back,x.front]:[])B&&(B.canvas.width=B.canvas.height=0);P.delete(f)}P.set(a,d={back:K(n,o),front:null,used:0})}return h&&!d.front&&(d.front=K(h,c)),d.used=++j,d},F={most:2},he=(n,o)=>{let h=n.refraction;if(!h||n.blob?.material||I(h.blurMix??1)<1)return 0;let c=Math.max(0,h.blur??0)*Math.min(1,Math.max(.05,n.tune?.frostEdge??1))*o;return c>0?I(Math.floor(Math.log2(c*.8)-.5),0,F.most):0},k=new Map,te=b();if(!te.ctx)return null;let fe=[],le=new Map,me=.5,st=400,Ie=2e3,$=!1,S=!1,Q={back:p(!0),front:p(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Q.front),e.activeTexture(e.TEXTURE0);let J=120;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(s,"uBack"),0),e.uniform1i(e.getUniformLocation(s,"uFront"),1),e.uniform1i(e.getUniformLocation(s,"uAround"),2);let ve={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(s,"uFrostPic"),3);let Y=e.getUniformLocation(s,"uFrostPass"),_=0,ne={tex:null,fbo:null,w:0,h:0,broken:!1},At=(n,o)=>{if(ne.broken)return!1;if(ne.tex&&ne.w>=n&&ne.h>=o)return!0;let h=Math.max(ne.w,n),c=Math.max(ne.h,o);return ne.tex&&e.deleteTexture(ne.tex),ne.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,ne.tex),C(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,h,c),ne.fbo??(ne.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,ne.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ne.tex,0),ne.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),ne.w=h,ne.h=c,!ne.broken},Ft=new Map,ct=n=>(Ft.has(n)||Ft.set(n,e.getUniformLocation(s,n)),Ft.get(n)??null),je=[],Ke=[],He=[],E=(n,o,h,c,a)=>{Ke.push(n),He.push(h===void 0?1:c===void 0?2:a===void 0?3:4),je.push(o,h??0,c??0,a??0)},Ut=new Map,nt=()=>{for(let n=0;n<Ke.length;n++){let o=n*4,h=je[o],c=je[o+1],a=je[o+2],d=je[o+3],f=Ut.get(Ke[n]);if(f&&f[0]===h&&f[1]===c&&f[2]===a&&f[3]===d)continue;f?[f[0],f[1],f[2],f[3]]=[h,c,a,d]:Ut.set(Ke[n],f=[h,c,a,d]);let y=ct(Ke[n]);He[n]===1?e.uniform1f(y,h):He[n]===2?e.uniform2f(y,h,c):He[n]===3?e.uniform3f(y,h,c,a):e.uniform4f(y,h,c,a,d)}},qt=new WeakMap,_e=new Set,Pt=window.matchMedia("(prefers-reduced-motion: reduce)"),vt=!1,Nt=document.createElement("canvas");Nt.width=Nt.height=1;let v=Nt.getContext("2d",{willReadFrequently:!0}),Mt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,ot=new Map,kt=n=>{if(!v)return[1,1,1,1];let o=Mt.test(n)&&!/currentcolor/i.test(n),h=o?ot.get(n):void 0;if(h)return[h[0],h[1],h[2],h[3]];let c=document.createElement("span");c.style.color=n,document.body.appendChild(c);let a=getComputedStyle(c).color;c.remove(),v.clearRect(0,0,1,1),v.fillStyle=a,v.fillRect(0,0,1,1);let[d,f,y,x]=v.getImageData(0,0,1,1).data;return o&&(ot.size>400&&ot.clear(),ot.set(n,[d/255,f/255,y/255,x/255])),[d/255,f/255,y/255,x/255]},xe={x:0,y:0,active:!1,moved:!1,mix:0},ie={x:0,y:0,over:null,id:-1},ue=new Map,L=!1,W=n=>n.canvas.parentElement,N=n=>!!n.blob&&Math.abs(ie.x-(n.sx-n.bodyX+n.blob.x))<=n.blob.hx&&Math.abs(ie.y-(n.sy+n.blob.y))<=n.blob.hy,H=(n,o)=>{if((Math.abs(ie.x-o.sx)>o.hx||Math.abs(ie.y-o.sy)>o.hy)&&!N(o))return!1;if(o.free)return!0;let h=W(n);return!!h&&ie.over instanceof Node&&h.contains(ie.over)&&!h.matches(':disabled, [data-disabled], [aria-disabled="true"]')},oe=n=>{let o=W(n);for(let[h,c]of ue){let a=W(h);if(h!==n&&!c.free&&h.visible&&o&&a&&a!==o&&o.contains(a)&&H(h,c))return!1}return!0},Re=(n,o,h)=>{let c=ue.get(n);if(!c)return!1;let a=c.press||c.key,d=pt.on&&a?pt.press:0;if(h){let f=c.glow.x!==d;return c.glow.x=d,c.glow.v=0,f}return Ye(c.glow,d,a?{omega:2*Math.PI/Math.max(pt.rise,.01),zeta:I(1-pt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(pt.fade,.01),zeta:1},o)},Me=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Ee=new Map,Ae=(n,o=!1)=>{if(o)return{...Ae(n),...yr};if(n<=0)return Bn;if(n>=1)return go;let h={...Bn};for(let c of Object.keys(h))h[c]=pe(Bn[c],go[c],n);return h},Je=(n,o,h,c,a,d=!1,f=!1)=>{let y=W(n);if(!y)return null;let x=Ee.get(n);x||Ee.set(n,x={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let B=y.getBoundingClientRect();x.glow.x<.08&&(x.spread.x=x.spread.v=0),x.x=o===void 0?0:I(o-(B.left+B.width/2),-B.width/2,B.width/2),x.y=h===void 0?0:I(h-(B.top+B.height/2),-B.height/2,B.height/2),x.choice=!!c,x.halo=d,x.brief=f,x.height=(c??a??y).offsetHeight,x.small=c?0:1-Wt(2,2.4,(a??y).offsetWidth/Math.max(x.height,1));let g=Ae(x.small,x.brief);return x.level=Math.min(Math.max(x.glow.x,0)+(c?g.select:1),g.stack),x.hold=g.hold,ae(),x},We=(n,o,h)=>{let c=Ee.get(n);if(!c)return!1;if(h){let B=c.glow.x!==0;return c.glow.x=c.glow.v=c.spread.x=c.spread.v=c.hold=0,B}let a=c.by!==-1||c.key||c.hold>0,d=c.hold>0;c.hold=Math.max(0,c.hold-o);let f=Ae(c.small,c.brief),y=Ye(c.glow,a?c.level:0,{omega:a?f.riseSpeed:f.fadeSpeed,zeta:1},o),x=Ye(c.spread,a||c.glow.x>.004?1:0,{omega:f.spreadSpeed,zeta:1},o);return d||y||x&&c.glow.x>.004},bt=n=>{let o=Ee.get(n);if(!o||o.glow.x<=.004)return;let h=Ae(o.small,o.brief),c=Math.max(.5,n.grow??1),a=I(o.spread.x),d=o.choice?h.selectReach+h.selectSpread*a:h.reach+h.spread*a;return{x:o.x/c,y:o.y/c,r:o.height*d,amount:Math.max(0,o.glow.x)*h.amount,blob:1,halo:o.halo?{around:"body",amount:h.halo}:void 0}},rt=new Map,Gt=n=>{let o=rt.get(n);return o||rt.set(n,o={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),o},Dt=(n,o)=>{let h=n.getBoundingClientRect();return{x:h.left+h.width/2-o.x.x,y:h.top+h.height/2-o.y.x}},Tt=(n,o)=>{o.by=null,n.held=!1},Rt=(n,o,h)=>{let c=rt.get(n);if(!c&&n.grow===void 0)return!1;let a=W(n);if(!a)return!1;let d=c??Gt(n);d.by&&(n.pull!==!0||!we.on)&&Tt(n,d);let f=1,y=1,x=!1;if(h)d.x.x=d.x.v=d.y.x=d.y.v=d.driftX=d.driftY=0;else if(d.by||d.x.x!==0||d.y.x!==0||d.x.v!==0||d.y.v!==0||d.driftX!==0||d.driftY!==0){let qe=Math.max(a.offsetWidth,1),Xe=Math.max(a.offsetHeight,1),Ce=Math.max(qe,Xe),Ge=Ce<=we.smallUntil,ee=0,Be=0,X=d.by;if(X){let V=Dt(a,d),$e=Ge?X.nowX-X.x-(V.x-X.cx):X.nowX-I(X.nowX,V.x-qe/2,V.x+qe/2),Z=Ge?X.nowY-X.y-(V.y-X.cy):X.nowY-I(X.nowY,V.y-Xe/2,V.y+Xe/2),ye=Ge?we.smallReach+we.smallReachPerPx*Ce:Math.min(we.reachMax,we.reach+we.reachPerPx*Ce);ee=Xo($e,ye,we.resistance),Be=Xo(Z,ye,we.resistance),o>0&&(d.driftX+=((V.x-X.lastX)/o-d.driftX)*Math.min(1,o*we.driftIn),d.driftY+=((V.y-X.lastY)/o-d.driftY)*Math.min(1,o*we.driftIn)),X.lastX=V.x,X.lastY=V.y}else d.driftX=Math.abs(d.driftX)<1?0:d.driftX*Math.exp(-o*we.driftOut),d.driftY=Math.abs(d.driftY)<1?0:d.driftY*Math.exp(-o*we.driftOut);let De=X?{omega:2*Math.PI/(we.follow+we.followPerPx*X.size),zeta:1}:{omega:2*Math.PI/we.release,zeta:1-we.releaseBounce},at=Ye(d.x,ee,De,o),Fe=Ye(d.y,Be,De,o),lt=Ge?we.smallStretchMax:we.stretchMax,q=(V,$e,Z)=>Math.min(lt,we.stretch*Math.abs(V.x)/$e+we.stretchPerSpeed*Math.abs(V.v)+we.stretchPerDrift*Math.abs(Z)),yt=q(d.x,qe,d.driftX),Ue=q(d.y,Xe,d.driftY);f=(1+yt)/Math.sqrt(1+Ue),y=(1+Ue)/Math.sqrt(1+yt),x=!!X||at||Fe||d.driftX!==0||d.driftY!==0}let B=Math.abs(d.x.x)>.01||Math.abs(d.y.x)>.01,g=`${d.x.x.toFixed(3)}px`,U=`${d.y.x.toFixed(3)}px`,z=B?d.own?`calc(${d.own[0]} + ${g}) calc(${d.own[1]??"0px"} + ${U})`:`${g} ${U}`:"",G=n.grow??1,se=Math.abs(f-1)<1e-4&&Math.abs(y-1)<1e-4,Le=se?G===1?"":G.toFixed(4):`${(G*f).toFixed(5)} ${(G*y).toFixed(5)}`;(z!==d.moved||Le!==d.scaled)&&(x=!0),z!==d.moved&&(a.style.translate=d.moved=z),Le!==d.scaled&&(a.style.scale=d.scaled=Le);let O=n.pulled??(n.pulled={x:0,y:0,sx:1,sy:1});return O.x=B?d.x.x:0,O.y=B?d.y.x:0,O.sx=se?1:f,O.sy=se?1:y,x},ce=n=>{let o=xe.x-n.screenX,h=xe.y-n.screenY,c=Math.hypot(o,h),a=n.cursorLight?xe.mix:0;return{aim:a>0&&c>.5?Math.round(Math.atan2(h,o)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:a}},Qt=(n,o)=>{let h=pt.on&&o.pointerLight!==!1?I(n.glow.x):0;if(h<=0)return null;let c=.2126*o.surface[0]+.7152*o.surface[1]+.0722*o.surface[2],a=n.onBlob&&n.blob?Math.max(n.blob.hx,n.blob.hy):Math.max(o.hx,o.hy),d=I(pt.size*2*a,pt.sizeMin,Math.max(pt.sizeMin,pt.sizeMax));return[n.x,n.y,d,h*I(pe(pt.strengthDark,pt.strength,Wt(.25,.6,c)))]},it=4,Gn=Array.from({length:it},(n,o)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(h=>`${h}[${o}]`)),Dn=Array.from({length:it},(n,o)=>`uNearPair[${o}]`),Ot=Gn[0].length*4+2,mn=n=>n.refraction?n.strength*Math.max(0,n.tune?.mirror??1)*I((1-n.refraction.frost)/.4):0,Fn=n=>{let o=n.reflection?I(n.reflection.height*de.reach,de.reachMin,Math.max(de.reachMin,de.reachMax)):0;return{deep:Math.max(.01,de.depth)*Math.max(1,Math.min(n.hx,n.hy,o||1/0)),reach:mn(n)>0&&n.reflection?o:0,soft:Math.max(0,de.soft)*o}},ke=new Map,pn=new Set,nn=!1,Pn=(n,o)=>{let h=W(n);if(!h||!o||o.width<2||o.height<2)return null;let c=o.scale&&o.scale>0?o.scale:1,a=Math.max(0,Math.min(o.radius,o.hx-.5,o.hy-.5)),d=o.refraction?(o.band??0)*o.unit:0;return{v:n,m:o,host:h,g:c,sx:o.screenX,sy:o.screenY,x:o.screenX+o.bodyX*c,y:o.screenY,hx:Math.max(o.hx,.5*o.unit)*c,hy:Math.max(o.hy,.5*o.unit)*c,r:a*c,fr:Math.min(Math.max(a,d),Math.max(0,Math.min(o.hx,o.hy)-.5))*c,rest:Mn*o.unit*c,du:o.unit*c}},Nn=(n,o,h,c,a)=>{let d=1/n.du,f=o.m,y=f.refraction,x=f.border?Math.max(0,f.borderWidth??1):0,B=f.border??f.color;a.push((o.x-n.sx)*d,(o.y-n.sy)*d,o.hx*d,o.hy*d),a.push(o.r*d,o.fr*d,Math.max(h*d,.001),Math.max(f.bevel,2)*o.du*d),a.push(f.color[0],f.color[1],f.color[2],y?I(y.frost):0),a.push(B[0],B[1],B[2],x>0?I(f.borderAlpha??1):0),a.push((y?.refract??0)*o.du*d,y?1:0,x*o.g*d,ce(f).aim),a.push(f.shadow*f.strength,f.shadowSoftness*o.du*d,f.shadowOffset*o.du*d,o.du*d);let g=Fn(f),U=mn(n.m);a.push(g.deep*o.g*d,g.reach*o.g*d,g.soft*o.g*d,U>0?mn(f)/U:0);let z=f.glow??bt(o.v);z?a.push((o.sx+z.x*o.g-n.sx)*d,(o.sy+z.y*o.g-n.sy)*d,z.r*o.g*d,Math.max(0,z.amount)):a.push(0,0,1,0);let G=ue.get(o.v),se=G?Qt(G,f):null;se?a.push((o.sx+se[0]*o.g-n.sx)*d,(o.sy+se[1]*o.g-n.sy)*d,se[2]*o.g*d,se[3]):a.push(0,0,1,0),a.push(n.host.compareDocumentPosition(o.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,c)},re=n=>{let o=[],h=new Set;for(let f of _e){if(f.button!==!0||!f.visible)continue;h.add(f);let y=n.get(f);y===void 0&&n.set(f,y=f.lens(!1));let x=Pn(f,y);x&&o.push(x)}pn=h;let c=new Set,a=new Set,d=new Set;for(let f of o){let y=[];for(let z of o){if(z===f||f.host.contains(z.host)||z.host.contains(f.host))continue;let G=bo(Math.min(f.rest,z.rest));if(G<=0)continue;let se=Math.max(Math.abs(z.x-f.x)-f.hx-z.hx,Math.abs(z.y-f.y)-f.hy-z.hy),Le=G*(1-Wt(.5,1,se/G));Le>.05&&y.push({b:z,gap:se,k:Le,join:(1-Wt(G/4,G/2,se))*I(Vt.light)})}y.sort((z,G)=>z.gap-G.gap);let x=[],B=[];for(let{b:z,k:G,join:se}of y.slice(0,it))Nn(f,z,G,se,x),B.push(z.host);let g=ke.get(f.v);((g?.length??0)!==x.length||x.some((z,G)=>z!==g[G]))&&c.add(f.v),x.length?(ke.set(f.v,x),d.add(f.v)):ke.delete(f.v);let U=f.v.near??[];(U.length!==B.length||B.some(z=>!U.includes(z)))&&(f.v.near=B.length?B:void 0,a.add(f.v))}for(let f of[...ke.keys()])d.has(f)||(ke.delete(f),c.add(f));return{changed:c,regrouped:a}},dt={grain:32,most:.85},Qe=(n,o,h,c,a,d)=>{let f=o.refraction;if(!f?.part||d||(f.blur??0)>0||(f.radial??0)>0||f.bezel&&f.bezel.depth>0||f.magnify<=-1||o.blob||o.droplet&&o.droplet.r>0||o.droplets?.length||n.button===!0&&Vt.on&&ke.get(n)?.length)return null;let y=o.unit,x=f.magnify>=0?1:1/(1+f.magnify),B=Math.max(o.hx,y/2)+2,g=Math.max(o.hy,y/2)+2,U=Math.abs(f.refract)*(1+.35*Math.abs(f.dispersion))*y,z=Math.max(f.blurCenter,f.blurEdge)+Math.log2(Math.max(y*h/2.27,.001)),G=2**(Math.ceil(Math.max(z,0))+2)+4,se=(Ce,Ge,ee)=>{let Be=Math.max(0,Math.floor(I(Ce*h,0,ee)-G)),X=Math.min(ee,Math.ceil(I(Ge*h,0,ee)+G)),De=Math.min(ee,Math.ceil((X-Be)/dt.grain)*dt.grain);return[Math.max(0,Math.min(Be,ee-De)),De]},[Le,O]=se(o.cx+Math.min(0,x*(o.bodyX-B))-U,o.cx+Math.max(0,x*(o.bodyX+B))+U,c),[qe,Xe]=se(o.cy-x*g-U,o.cy+x*g+U,a);return O*Xe<dt.most*c*a?{x:Le,y:qe,w:O,h:Xe}:null},Ze=(n,o)=>!n||!!o&&n.x<=o.x&&n.y<=o.y&&n.x+n.w>=o.x+o.w&&n.y+n.h>=o.y+o.h,et={pad:3,most:.85},xt=(n,o,h,c,a,d)=>{if(a||d||n.blob||n.droplet&&n.droplet.r>0||n.droplets?.length)return null;let f=n.unit,y=Math.max(n.hx/f,.5),x=Math.max(n.hy/f,.5),B=y,g=x,U=x;if(n.shadow*n.strength>0){let Ce=n.shadowSoftness,Ge=n.shadowOffset;if(!(Ce>0)||!Number.isFinite(Ge))return null;B=y+1.5*Ce,g=x+Math.max(0,Ce-Ge,1.5*Ce-1.6*Ge),U=x+Math.max(0,Ce+Ge,1.5*Ce+1.6*Ge)}let z=f*o,G=(n.cx+n.bodyX)/f,se=n.cy/f,Le=Math.max(0,Math.floor((G-B)*z)-et.pad),O=Math.min(h,Math.ceil((G+B)*z)+et.pad),qe=Math.max(0,Math.floor((se-g)*z)-et.pad),Xe=Math.min(c,Math.ceil((se+U)*z)+et.pad);return O>Le&&Xe>qe&&(O-Le)*(Xe-qe)<et.most*h*c?{x:Le,y:qe,w:O-Le,h:Xe-qe}:null},Lt=(n,o,h,c)=>{let a=c!==void 0?c:n.lens(o),d=qt.get(n);if(d||qt.set(n,d={sent:[],box:""}),!a||a.width<2||a.height<2){n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height),d.sent.length=0;return}let f=`${a.left}|${a.top}|${a.width}|${a.height}`;if(f!==d.box){d.box=f;let R=n.canvas.style;R.left=`${a.left}px`,R.top=`${a.top}px`,R.width=`${a.width}px`,R.height=`${a.height}px`}let y=Math.min(window.devicePixelRatio||1,2),x=Math.max(2,Math.round(a.width*y)),B=Math.max(2,Math.round(a.height*y));(n.canvas.width!==x||n.canvas.height!==B)&&(n.canvas.width=x,n.canvas.height=B,d.sent.length=0);let g=a.unit,U=a.refraction,z=!0,G,se,Le=!!U&&U.paint.length>1,O=he(a,y),qe=U?.part?Qe(n,a,y,x,B,O):null;if(U){G=k.get(n),G||k.set(n,G={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});let R=performance.now(),ze=G.w===x&&G.h===B&&G.skip===O,Te=Ze(G.held,qe);if(z=!h&&ze&&Te&&R-G.at<J,!z){let Se=O?Math.max(2,Math.ceil(x/2**O)):x,Kt=O?Math.max(2,Math.ceil(B/2**O)):B,mt=M(Se,Kt,Le?x:0,Le?B:0);mt.back.ctx.setTransform(1,0,0,1,0,0),mt.back.ctx.clearRect(0,0,Se,Kt),O?mt.back.ctx.setTransform(Se/a.width,0,0,Kt/a.height,0,0):mt.back.ctx.setTransform(y,0,0,y,0,0),Le&&mt.front&&(mt.front.ctx.setTransform(1,0,0,1,0,0),mt.front.ctx.clearRect(0,0,x,B),mt.front.ctx.setTransform(y,0,0,y,0,0)),z=U.paint(mt.back.ctx,(mt.front??D).ctx)===!1&&ze&&Te,z||(se=mt,G.w=x,G.h=B,G.skip=O,G.at=R)}}je.length=Ke.length=He.length=0;let Xe=U?I((1-U.frost)/.4):0,Ce=a.strength*Math.max(0,a.tune?.mirror??1)*Xe,Ge=Ce>.001?a.reflection:void 0;if(o&&a.reflection&&!Ge){let R=le.get(n);R&&(R.due=!0)}let ee;if(Ge){let R=le.get(n);R||le.set(n,R={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});let ze=R,Te=I(Ge.height*de.reach,de.reachMin,Math.max(de.reachMin,de.reachMax)),Se=Math.max(2,Math.ceil((a.width+2*Te)*me)),Kt=Math.max(2,Math.ceil((a.height+2*Te)*me)),mt=performance.now();if((o||Ge.live&&h||R.w!==Se||R.h!==Kt||R.reach!==Te)&&(R.due=!0),R.due&&R.w&&$&&!Ge.live&&mt-R.at<Ie)R.busy=!0;else if(R.due&&R.w&&mt-R.at<st)R.timer||(R.timer=window.setTimeout(()=>{ze.timer=0,le.get(n)===ze&&(n.repaint=!0,ae())},st-(mt-R.at)));else if(R.due){R.due=!1,(te.canvas.width!==Se||te.canvas.height!==Kt)&&(te.canvas.width=Se,te.canvas.height=Kt);let In=te.ctx;In.setTransform(1,0,0,1,0,0),In.clearRect(0,0,Se,Kt),In.setTransform(me,0,0,me,Te*me,Te*me),Ge.paint(In,Te),ee=R,R.w=Se,R.h=Kt,R.at=mt,R.left=a.left,R.top=a.top,R.reach=Te,fe.push(R),z=!1}E("uAroundBox",(R.left-a.left-R.reach)/g,(R.top-a.top-R.reach)/g,R.w/me/g,R.h/me/g),E("uAroundScale",me*g),E("uReach",Te/g)}else E("uAroundBox",0,0,1,1),E("uAroundScale",1),E("uReach",0);E("uTextured",U?1:0),E("uRefract",U?.refract??0),E("uMag",U?.magnify??0),E("uDisp",U?.dispersion??0),E("uBlurCenter",U?.blurCenter??0),E("uBlurEdge",U?.blurEdge??0),E("uBlurShift",Math.log2(Math.max(g*y/2.27,.001))),E("uFrost",U?.frost??0),E("uBackSkip",O),E("uFrostBlur",Math.max(0,U?.blur??0)/g),E("uFrostMix",I(U?.blurMix??1));let Be=Math.max(0,U?.radial??0);E("uRadial",Be*window.innerWidth/g,Be*window.innerHeight/g);let X=U?.bezel&&U.bezel.depth>0?U.bezel:void 0;E("uBezel",X?X.depth/g:0,X?X.bend/g:0,X?I(X.zoom??1,.25,8):1,X?Math.max(0,X.split??0):0),E("uBezelShine",X?I(X.shine??0):0),E("uCssPx",1/g),E("uSize",x,B),E("uUnit",g*y),E("uDevicePx",1/(g*y)),E("uCenter",a.cx/g,a.cy/g),E("uHalf",Math.max(a.hx/g,.5),Math.max(a.hy/g,.5));let De=Math.max(0,Math.min(a.radius,a.hx-.5,a.hy-.5)/g);E("uRadius",De);let at=U?X?X.depth/g:a.band??0:0;E("uBand",at);let Fe=R=>Math.min(Math.max(R,at),Math.max(0,(Math.min(a.hx,a.hy)-.5)/g));E("uFieldRadius",Fe(De));let[lt,q,yt,Ue]=a.corners?a.corners.map(R=>Math.max(0,Math.min(R,a.hx-.5,a.hy-.5)/g)):[De,De,De,De];E("uCorners",lt,q,yt,Ue),E("uFieldCorners",Fe(lt),Fe(q),Fe(yt),Fe(Ue)),E("uBodyX",a.bodyX/g),E("uDrop",(a.droplet?.x??0)/g,(a.droplet?.r??0)/g,(a.droplet?.k??0)/g);let V=a.droplets,$e=V?Math.min(Uo.length,V.length):0;E("uDropCount",$e);for(let R=0;R<$e;R++)E(Uo[R],V[R].x/g,V[R].y/g,V[R].r/g,V[R].k/g);let Z=a.blob;E("uBlob",(Z?.x??0)/g,(Z?.y??0)/g,(Z?.hx??0)/g,(Z?.hy??0)/g),E("uBlobShape",(Z?.r??0)/g,(Z?.k??0)/g),E("uBlobNeck",(Z?.neck?.x??0)/g,(Z?.neck?.w??0)/g),E("uBlobFade",Z?.fade?.amount??0,Z?.fade?.reach??.5);let ye=Z?.material;E("uBlobMat",I(ye?.frost??0),Math.max(0,ye?.blur??0)/g,Math.max(.05,ye?.bendCurve??1.6),.35*Math.max(.05,ye?.bendDepth??1)),E("uBlobLine",Math.max(0,ye?.borderWidth??0)/g,I(ye?.borderAlpha??0),ye?1:0,I(ye?.borderShade??1));let Pe=ye?.color??a.color;E("uBlobLook",Pe[0],Pe[1],Pe[2],Math.max(0,ye?.saturation??a.tune?.saturation??1)),E("uBevel",Math.max(a.bevel,2));let be=a.tune??{};E("uRim",.55*a.strength*(be.rim??1)),E("uCaustic",.08*a.strength*(be.caustic??1)),E("uInner",.1*a.strength*(be.inner??1)),E("uTopRefl",.3*a.strength*(be.reflection??1)),E("uTopBase",.02*a.strength*(be.reflection??1)),E("uRimWidth",Math.max(.05,be.rimWidth??1)),E("uFresnel",.02*(be.fresnel??1));let Ne=a.reflection?I(a.reflection.height*de.reach,de.reachMin,Math.max(de.reachMin,de.reachMax)):0,En=Math.max(.01,de.depth)*Math.max(1,Math.min(a.hx,a.hy,Ne||1/0))/g;E("uMirror",I(de.line)*Ce,de.band*Ce,En,I(de.dim)),E("uSoft",Math.max(0,de.soft)*Ne/g);let jt=Math.max(de.near+de.mid+de.far,.001);E("uSeen",de.near/jt,de.mid/jt,de.far/jt,Math.max(0,de.gain)),E("uBounce",Math.max(0,de.bounce),I(de.tint)*Xe),E("uFall",Math.max(.05,de.fall)),E("uUnder",Math.max(0,de.under),Math.max(de.under+.001,de.underFull)),E("uBendCurve",Math.max(.05,be.bendCurve??1.6)),E("uEdgeBand",.35*Math.max(.05,be.bendDepth??1)),E("uSaturation",Math.max(0,be.saturation??1)),E("uFrostEdge",Math.max(.05,be.frostEdge??1)),E("uShadow",a.shadow*a.strength),E("uShadowSoft",a.shadowSoftness),E("uShadowOffset",a.shadowOffset),E("uShadowFlush",a.shadowFlush?1:0),E("uSurface",...a.surface),E("uColor",...a.color),E("uEdgeClear",a.edgeClear),E("uBorder",...a.border??a.color);let Zt=a.outline&&a.outline.alpha>0?Math.max(0,a.outline.width):0;E("uBorderWidth",a.border?(Math.max(0,a.borderWidth??1)+Zt)/g:0),E("uOutline",...a.outline?.color??a.color,Zt?I(a.outline.alpha):0),E("uOutlineWidth",Zt/g),E("uBorderAlpha",I(a.borderAlpha??1));let{aim:sn,mix:zn}=ce(a);E("uLightDir",Math.cos(sn),Math.sin(sn)),E("uLightMix",zn);let St=a.glow??bt(n);E("uGlow",(St?.x??0)/g,(St?.y??0)/g,(St?.r??0)/g,Math.max(0,St?.amount??0)),E("uGlowHalo",St?.halo?St.halo.around==="blob"&&Z?2:1:0,I(St?.halo?.amount??0)),E("uGlowBlob",I(St?.blob??1));let ge=ue.get(n),Ht=a.lightOf&&a.lightOf!==n?ue.get(a.lightOf):void 0;if(Ht)ge={...Ht,x:Ht.x+Ht.sx-Ht.bodyX-a.screenX,y:Ht.y+Ht.sy-a.screenY};else if(pt.on&&a.pointerLight!==!1){if(!ge){let ze=W(n);ge={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!ze&&getComputedStyle(ze).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},ue.set(n,ge)}ge.sx=a.screenX+a.bodyX,ge.sy=a.screenY,ge.hx=a.hx,ge.hy=a.hy,ge.bodyX=a.bodyX,ge.blob=Z?{x:Z.x,y:Z.y,hx:Z.hx,hy:Z.hy}:null;let R=ge.press||ie.id!==-1&&H(n,ge)&&oe(n);R!==ge.press&&(L=!0,R&&(ge.x=ie.x-a.screenX,ge.y=ie.y-a.screenY,ge.onBlob=N(ge)&&(Math.abs(ie.x-ge.sx)>ge.hx||Math.abs(ie.y-ge.sy)>ge.hy))),ge.press=R}let en=ge?Qt(ge,a):null;en?E("uLight",en[0]/g,en[1]/g,en[2]/g,en[3]):E("uLight",0,0,1,0);let It=n.button===!0&&Vt.on?ke.get(n):void 0,ln=It?Math.min(it,It.length/Ot):0;E("uNearCount",ln),ln&&E("uNearFade",Math.max(.01,Vt.lightFade));for(let R=0;R<ln;R++){let ze=Gn[R];for(let Te=0;Te<ze.length;Te++){let Se=R*Ot+Te*4;E(ze[Te],It[Se],It[Se+1],It[Se+2],It[Se+3])}E(Dn[R],It[R*Ot+Ot-2],It[R*Ot+Ot-1])}if(z&&d.sent.length===je.length&&je.every((R,ze)=>R===d.sent[ze]))return;d.sent=je.slice(),(t.width<x||t.height<B)&&(t.width=Math.max(t.width,x),t.height=Math.max(t.height,B)),e.viewport(0,0,x,B),e.activeTexture(e.TEXTURE0),G&&se?G.held=m(G.back,se.back.canvas,!0,qe):e.bindTexture(e.TEXTURE_2D,G?.back.tex??Q.back),e.activeTexture(e.TEXTURE1),G&&se?.front&&Le?m(G.front,se.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,Le&&G?.front.tex||Q.front),e.activeTexture(e.TEXTURE2),ee?m(ee.pic,te.canvas,!0):e.bindTexture(e.TEXTURE_2D,Ge&&le.get(n)?.pic.tex||Q.back),nt();let tt=U&&!Z?.material?Math.max(0,U.blur??0)*Math.min(1,Math.max(.05,be.frostEdge??1))*y:0,Oe=tt>=ve.sigma&&4*a.hx*a.hy*y*y>=ve.area?Math.min(ve.most,Math.floor(tt/ve.texel)):0,un=Oe>=2?Math.ceil(x/Oe)+1:0,cn=Oe>=2?Math.ceil(B/Oe)+1:0;if(Oe>=2&&At(un,cn)){let R=1/(Oe*ne.w),ze=1/(Oe*ne.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Q.front),e.bindFramebuffer(e.FRAMEBUFFER,ne.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,un,cn),e.uniform4f(Y,1,Oe,R,ze),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,x,B),e.bindTexture(e.TEXTURE_2D,ne.tex),e.uniform4f(Y,2,Oe,R,ze),_=2}else _&&(e.uniform4f(Y,0,1,0,0),_=0);let ut=xt(a,y,x,B,ln,!!St?.halo);ut&&(e.enable(e.SCISSOR_TEST),e.scissor(ut.x,B-ut.y-ut.h,ut.w,ut.h)),e.drawArrays(e.TRIANGLES,0,3),n.ctx.clearRect(0,0,x,B),ut?(e.disable(e.SCISSOR_TEST),n.ctx.drawImage(t,ut.x,t.height-B+ut.y,ut.w,ut.h,ut.x,ut.y,ut.w,ut.h)):n.ctx.drawImage(t,0,t.height-B,x,B,0,0,x,B),n.drawn?.()},zt=new Set,$t=n=>{let o=!1;for(let h of[...zt])h(n)?o=!0:zt.delete(h);return o},wt=!1,Yt=0,Ct=n=>{let o=Yt?Math.min((n-Yt)/1e3,.03333333333333333):.016666666666666666;Yt=n,wt=$t(o),wt?requestAnimationFrame(Ct):Yt=0},on=()=>{wt||!zt.size||(wt=!0,requestAnimationFrame(Ct))},ht=0,ft=0,rn=n=>{if(ht=0,vt)return;let o=ft?Math.min((n-ft)/1e3,1/30):1/60;ft=n;let h=Pt.matches,c=xe.active&&!h?1:0,a=xe.mix;xe.mix+=(c-xe.mix)*Math.min(1,o*6),Math.abs(xe.mix-c)<.002&&(xe.mix=c);let d=xe.moved||xe.mix!==a;xe.moved=!1;let f=xe.mix!==c;$=S||f,$t(o)&&(f=$=!0);let y=Vt.on;if(!y&&ke.size){for(let g of ke.keys())g.near=void 0,g.dirty=!0;ke.clear()}let x=[],B=nn;nn=!1;for(let g of _e){let U=g.step(o,h),z=Rt(g,o,h),G=U||z,se=Re(g,o,h),Le=We(g,o,h),O=se||Le;(G||O)&&(f=$=!0);let qe=y&&g.button===!0;if(qe&&g.visible!==pn.has(g)&&(B=!0),!g.visible)continue;let Xe=g.repaint===!0;if(G||O||g.dirty||Xe||d){let Ce=g.dirty;g.dirty=!1,g.repaint=!1,qe?x.push({v:g,refresh:Ce,repaint:G||Ce||Xe}):Lt(g,Ce,G||Ce||Xe)}}if(y&&(x.length||B)){let g=new Map;for(let G of x)g.set(G.v,G.v.lens(G.refresh));let{changed:U,regrouped:z}=re(g);for(let G of x)Lt(G.v,G.refresh,G.repaint||z.has(G.v),g.get(G.v));for(let G of U)G.visible&&!x.some(se=>se.v===G)&&Lt(G,!1,z.has(G),g.get(G))}if(L&&(f=!0),L=!1,f)for(let g of fe)g.busy=!0;if(fe.length=0,S=f,f)ae();else{ht||(ft=0);let g=!1;for(let[U,z]of le)z.busy&&(z.busy=!1,z.due=!0,z.at=0,U.repaint=!0,g=!0);g&&ae()}},ae=()=>{!ht&&!vt&&(ht=requestAnimationFrame(rn))},Ve=()=>{for(let n of _e)n.dirty=!0;ae()};window.addEventListener("pointermove",n=>{n.pointerType==="mouse"&&(xe.x=n.clientX,xe.y=n.clientY,xe.active=!0,xe.moved=!0,ae())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{xe.active=!1,xe.moved=!0,ae()}),window.addEventListener("pointerdown",n=>{if(!we.on||n.button!==0||Pt.matches||!(n.target instanceof Node)||po.has(n))return;let o=null,h=null;for(let d of _e){let f=W(d);if(!(d.pull!==!0||!f||!f.contains(n.target)||f.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(rt.get(d)?.by)return;(!h||h.contains(f))&&(o=d,h=f)}}if(!o||!h)return;let c=Gt(o);if(!c.moved){let d=getComputedStyle(h).translate;c.own=!d||d==="none"?null:d.split(" ")}let a=Dt(h,c);c.by={id:n.pointerId,x:n.clientX,y:n.clientY,nowX:n.clientX,nowY:n.clientY,cx:a.x,cy:a.y,lastX:a.x,lastY:a.y,size:Math.max(h.offsetWidth,h.offsetHeight)},c.driftX=c.driftY=0,o.held=!0,ae()},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{for(let o of rt.values())o.by?.id===n.pointerId&&(o.by.nowX=n.clientX,o.by.nowY=n.clientY,ae())},{passive:!0,capture:!0});let Sn=n=>{for(let[o,h]of rt)h.by?.id===n.pointerId&&(Tt(o,h),ae())};window.addEventListener("pointerup",Sn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Sn,{passive:!0,capture:!0});let gn=()=>{xe.moved=!0,ae()};window.addEventListener("pointermove",n=>{!pt.on||n.pointerId!==ie.id||(ie.x=n.clientX,ie.y=n.clientY,ie.over=n.target,gn())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{!pt.on||n.button!==0||po.has(n)||(ie.x=n.clientX,ie.y=n.clientY,ie.over=n.target,ie.id=n.pointerId,gn())},{passive:!0,capture:!0});let On=n=>{if(n.pointerId===ie.id){ie.id=-1;for(let o of ue.values())o.press=!1;gn()}};window.addEventListener("pointerup",On,{passive:!0,capture:!0}),window.addEventListener("pointercancel",On,{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{if(n.button!==0||po.has(n)||!(n.target instanceof Node))return;let o=n.target instanceof Element?n.target.closest(Me):null,h=o&&!o.matches('[data-disabled], [aria-disabled="true"]')?o:null,c=null,a=null;for(let f of _e){let y=W(f);!y||y.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(f.button===!0?!(f.pressArea??y).contains(n.target):!h||f.choices===!1||!f.visible||!y.contains(h))||(!a||a.contains(y))&&(c=f,a=y)}let d=c&&Je(c,n.clientX,n.clientY,c.button===!0?void 0:h??void 0);d&&(d.by=n.pointerId)},{passive:!0,capture:!0});let bn=n=>{for(let o of Ee.values())o.by===n.pointerId&&(o.by=-1,ae())};window.addEventListener("pointerup",bn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",bn,{passive:!0,capture:!0});let xn=n=>{if(n.key!==" "&&n.key!=="Enter")return;let o=n.type==="keydown";if(o&&n.repeat)return;if(!o){for(let y of Ee.values())y.key=!1;return ae()}let h=document.activeElement;if(!h)return;let c=h.closest(Me),a=c&&!c.matches('[data-disabled], [aria-disabled="true"]')?c:null,d=null,f=null;for(let y of _e){let x=W(y);if(!(!x||x.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(y.button===!0){if(!h.contains(y.canvas))continue;let B=Je(y);B&&(B.key=!0)}else a&&y.choices!==!1&&y.visible&&x.contains(a)&&(!f||f.contains(x))&&(d=y,f=x)}if(d&&a){let y=a.getBoundingClientRect(),x=Je(d,y.left+y.width/2,y.top+y.height/2,a);x&&(x.key=!0)}ae()};window.addEventListener("keydown",xn,!0),window.addEventListener("keyup",xn,!0),window.addEventListener("focusout",()=>{for(let n of Ee.values())n.key=!1;ae()},!0);let an=n=>{if(n.key!==" "&&n.key!=="Enter")return;let o=n.type==="keydown";if(o&&(!pt.on||n.repeat))return;let h=document.activeElement;for(let[c,a]of ue){let d=o&&!a.free&&!!h&&h.contains(c.canvas);d&&!a.key&&!a.press&&(a.x=a.bodyX,a.y=0),a.key=d}ae()};return window.addEventListener("keydown",an,!0),window.addEventListener("keyup",an,!0),window.addEventListener("focusout",()=>{for(let n of ue.values())n.key=!1;ae()},!0),new MutationObserver(Ve).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Ve).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Ve),window.addEventListener("resize",Ve,{passive:!0}),t.addEventListener("webglcontextlost",()=>{vt=!0;for(let n of _e)n.lost(),n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height);for(let[n,o]of rt){let h=W(n);n.held=!1,h&&o.moved&&(h.style.translate=""),h&&o.scaled&&(h.style.scale="")}rt.clear(),on(),jn=void 0}),{add:n=>{_e.add(n),nn=!0,ae()},remove:n=>{_e.delete(n),ue.delete(n),Ee.delete(n),n.button===!0&&(nn=!0,ae()),ke.delete(n),pn.delete(n),n.near=void 0;let o=rt.get(n);if(o){rt.delete(n),n.held=!1;let a=W(n);a&&o.moved&&(a.style.translate=""),a&&o.scaled&&(a.style.scale="")}let h=le.get(n);h&&(le.delete(n),clearTimeout(h.timer),e.deleteTexture(h.pic.tex));let c=k.get(n);c&&(k.delete(n),e.deleteTexture(c.back.tex),e.deleteTexture(c.front.tex))},wake:ae,light:(n,o)=>{n.button===!0||o?.press?Je(n,void 0,void 0,void 0,o?.on,o?.press===!0&&n.button!==!0,o?.brief):Je(n,void 0,void 0,o?.on??W(n)??void 0,void 0,!1,o?.brief)},lit:n=>(Ee.get(n)?.glow.x??0)>.004||(ue.get(n)?.glow.x??0)>.004,drive:n=>(zt.add(n),vt?on():ae(),()=>void zt.delete(n)),resolveColor:kt}}var jn;function Jn(){return typeof window>"u"?null:(jn===void 0&&(jn=Er()),jn)}var _o=1.08,kr=1.04,Vo=.08,Tr=6,Rr=.25,qo=new WeakMap;var Yo=.16,jo=.15,Qn={x:24,y:20},An={amount:.5,in:30,out:5,even:4,back:12},Zn={after:120,apart:50},Ko=0,Jo=0;function Lr(t,e){let r=()=>{let l=Math.max(Ko,Jo+Zn.after)-performance.now();if(l>0)return t(window.setTimeout(r,l));Ko=performance.now()+Zn.apart,t(0),e()};t(window.setTimeout(r,Zn.after))}var xo=24,wo=128,Cr=`
${$o}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;function yo(){return Et("style",{href:"liquid-glass",precedence:"default",children:Cr})}function vo({material:t="clear",droplet:e="none",tint:r=.6,blur:l=0,backdrop:i,live:s=!1,slack:w=0,except:b,trigger:C,disabled:p=!1,swell:u=!0,pulse:m,pulseHold:T,pull:D=!0,restHeight:A,optics:P}){let j=Bt(null),K=Bt(e);K.current=e;let M=Math.max(0,typeof w=="number"?w:w.x??0),F=Math.max(0,typeof w=="number"?w:w.y??0),he=typeof w=="object"&&!!w.fixedWidth,k=Bt({tint:r,blur:l,optics:P,restHeight:A});k.current={tint:r,blur:l,optics:P,restHeight:A};let te=Bt(null);_t(()=>te.current?.(),[e,r,l,P,A]);let fe=Bt(null),le=Bt(T);le.current=T;let me=Bt(null),st=Bt(e);_t(()=>{let $=st.current;st.current=e,$!==e&&$!=="none"&&e!=="none"&&me.current?.()},[e]);let Ie=Bt(m);return _t(()=>{Object.is(Ie.current,m)||(Ie.current=m,fe.current?.())},[m]),_t(()=>{let $=j.current,S=$?.parentElement,Q=$?.getContext("2d"),J=p?null:Jn();if(!$||!S||!Q||!J)return;let ve=t==="clear",Y=0,_=0,ne=!1,At=null,Ft=null,ct=[1,1,1],je=[[1,1,1],[1,1,1]],Ke=null,He=1,E=null,Ut=!1,nt=1,qt=!1,_e=!1,Pt=!1,vt=!1,Nt=!1,v={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},Mt={x:0,v:0},ot={x:0,v:0},kt={x:0,v:0},xe={x:1,v:0},ie={x:0,v:0},ue=[],L=[],W=(re,dt,Qe,Ze)=>{let et=`${dt.toFixed(1)}|${Qe.toFixed(3)}|${Ze.toFixed(3)}`;if(L[re]===et)return;L[re]=et;let xt=ue[re].el.style;xt.setProperty("--glass-drop-x",`${dt.toFixed(1)}px`),xt.setProperty("--glass-drop-size",Qe.toFixed(3)),xt.setProperty("--glass-drop-out",Ze.toFixed(3))},N=0,H=0,oe=[],Re=0,Me=0,Ee=0,Ae=!1,Je=()=>{Ae=!1,vt?(ot.v+=Qn.x,kt.v+=Qn.y):Ee=Yo},We=0,bt=0,rt="",Gt="",Dt="",Tt=re=>{rt!==re&&(rt=re,re?S.style.setProperty("--glass-bend",re):S.style.removeProperty("--glass-bend"))},Rt=()=>1+2*Tr/Math.max(Y,1),ce={canvas:$,ctx:Q,dirty:!0,visible:!1,button:u,pull:D&&u,grow:1,step:(re,dt)=>{if(dt){Mt.x=ot.x=kt.x=Mt.v=ot.v=kt.v=0,ie.x=ne&&K.current==="apart"?1:0,ie.v=0;for(let ae of oe)ae.x=ie.x,ae.v=0;return Re=ie.x?0:1,bt=vt?1:0,Me=Ee=We=0,Ae=!1,Tt(""),xe.x=1,ce.grow=1,nt!==1&&(ce.dirty=!0),nt=1,!1}let Qe=Me>0;Me=Math.max(0,Me-re);let Ze=Ee>0;Ee=Math.max(0,Ee-re);let et=vt||Qe||Ze?1:0,xt=Pt||u&&ce.held===!0||Qe,Lt=xt?Math.min(_o,Rt()):et?Math.min(kr,Rt()):1,zt=Ye(Mt,xt?1:0,gt.press,re),$t=Ye(ot,et,gt.hoverX,re),wt=Ye(kt,et,gt.hoverY,re),Yt=Ye(xe,Lt,gt.press,re),Ct=K.current==="apart"&&ce.visible&&!Pt,on=ue.length>0,ht=ne?Ye(ie,Ct?1:0,on?Ct?gt.budBody:gt.budIn:Ct?gt.dropletOut:gt.dropletIn,re):!1;H=on&&Ct?H+re:0;for(let ae=0;ae<ue.length;ae++){let Ve=Ct&&H>=Xt.wait+(ae?Xt.lead+(ae-1)*Xt.stagger:0);(Ye(oe[ae]??(oe[ae]={x:0,v:0}),Ve?1:0,Ve?gt.budOut:gt.budIn,re)||Ct&&!Ve)&&(ht=!0)}Re=I(Re+(Ct?-1:1)*re*12),Ae&&(Ct||ie.x<jo)&&Je(),We=I(We+((Qe?1:0)-We)*Math.min(1,re*(Qe?An.in:An.out))),!Qe&&We<.004&&(We=0),bt=I(bt+(et-bt)*Math.min(1,re*(et>bt?An.even:An.back)));let ft=We*An.amount*2*Vo;Tt(We?`${(1+ft*(ot.x-bt)*_/Math.max(Y,1)).toFixed(4)} ${(1+ft*(kt.x-bt)).toFixed(4)}`:""),ce.grow=xe.x;let rn=1-nt>.004;return nt=rn?nt+(1-nt)*Math.min(1,re*14):1,zt||$t||wt||Yt||ht||Qe||Ze||Ae||We>0||rn||ve&&s&&ce.visible},lens:re=>{if(re){Y=S.offsetWidth,_=S.offsetHeight;let ee=getComputedStyle(S),Be=q=>q.endsWith("%")?Math.min(Y,_)*parseFloat(q)/100:parseFloat(q)||0,X=Be(ee.borderTopLeftRadius);At=X>=Math.min(Y,_)/2-.5?null:X;let De=[X,Be(ee.borderTopRightRadius),Be(ee.borderBottomRightRadius),Be(ee.borderBottomLeftRadius)];Ft=At!==null&&De.some(q=>Math.abs(q-X)>.01)?De:null;let at=ne,Fe=K.current==="none"?[]:[...S.children].filter(q=>q.hasAttribute("data-glass-drop"));ne=Fe.length>0,ue=Fe.length>1?Fe.map(q=>({x:q.offsetLeft+S.clientLeft+q.offsetWidth/2-Y/2,y:q.offsetTop+S.clientTop+q.offsetHeight/2-_/2,r:q.offsetWidth/2,el:q})).sort((q,yt)=>q.x-yt.x).slice(0,4):[],L.length=0,N=ue.length?Math.max(0,Y/2-(ue[0].x-ue[0].r-Math.max(0,ue[1].x-ue[1].r-ue[0].x-ue[0].r))):0,ne!==at&&J.wake();let lt=J.resolveColor(Kn(S.parentElement));if(ct=[lt[0],lt[1],lt[2]],ve){let q=k.current.optics,yt=.2126*ct[0]+.7152*ct[1]+.0722*ct[2],Ue=q?.tintColor||getComputedStyle(S).getPropertyValue("--glass-tint").trim()||(yt>.5?"":q?.dark?.tintColor??""),V=Ue?J.resolveColor(Ue):null,$e=V?[V[0],V[1],V[2]]:yt>.5?[1,1,1]:[0,0,0],Z=.2126*$e[0]+.7152*$e[1]+.0722*$e[2]>.5?"light":"dark";S.dataset.glassTone!==Z&&(S.dataset.glassTone=Z),Ut=Z==="dark",je=[$e,$e];let ye=Ut?{...q,...q?.dark}:q,Pe=ye?.borderColor&&(ye.borderAlpha??0)>0?J.resolveColor(ye.borderColor):null;Ke=Pe?[[Pe[0],Pe[1],Pe[2]],[Pe[0],Pe[1],Pe[2]]]:null,He=Pe?I((ye?.borderAlpha??0)*Pe[3]):1;let be=(ye?.outlineAlpha??0)>0?J.resolveColor(ye?.outlineColor||"#000000"):null;E=be?{color:[be[0],be[1],be[2]],alpha:I((ye?.outlineAlpha??0)*be[3])}:null,nt=1,_e=!0}else{let q="glassReady"in S.dataset,yt=S.style.transition;S.style.transition="none",q&&delete S.dataset.glassReady;let Ue=getComputedStyle(S),V=J.resolveColor(Ue.backgroundColor),$e=Ue.borderTopStyle==="solid"&&parseFloat(Ue.borderTopWidth)||0,Z=J.resolveColor(Ue.borderTopColor),ye=Ue.backgroundImage!=="none"||Ue.borderTopStyle!=="solid"&&Ue.borderTopStyle!=="none";q&&(S.dataset.glassReady="",getComputedStyle(S).backgroundColor),S.style.transition=yt;let Pe=fn(ct,[V[0],V[1],V[2]],V[3]),be=$e>0&&Z[3]>.02?fn(Pe,[Z[0],Z[1],Z[2]],Z[3]):null;qt=ye||V[3]<.02&&!be;let Ne=_e?fn(je[0],je[1],nt):Pe,En=_e&&Ke?fn(Ke[0],Ke[1],nt):be??Pe,jt=_e&&(Ne.some((Zt,sn)=>Math.abs(Zt-Pe[sn])>.004)||!!Ke!=!!be);je=[Ne,Pe],Ke=be?[En,be]:null,nt=jt?0:1,_e=!0,jt&&J.wake()}}if(Y<2||_<2)return null;if(qt)return Nt&&(Nt=!1,delete S.dataset.glassReady),null;let dt=I(Mt.x,-.12,1.15),Qe=Math.max(.5,xe.x),Ze=pe(1,Math.min(_o,Rt()),dt)/Qe,et=_*Vo/Qe,xt=ue.length>0,Lt=ne?I(ie.x,0,xt?1.2:1.06):0,zt=xt?N*Lt:_*(1+Rr)*Lt,$t=Math.max(1,k.current.restHeight??_),wt=_/2*Ze+et*kt.x,Yt=(Y/2-_/2)*Ze+et*pe(ot.x-kt.x,ot.x*.5,Wt(0,.15,Lt)),Ct=xt?Math.ceil((ue[ue.length-1].x-(Y/2-N))*Xt.overshoot)+2:0,on=Math.max(Y/2*Ze+et*ot.x,!xt&&Lt>.001?Yt+wt:0),ht=ce.pulled?.sx??1,ft=ce.pulled?.sy??1,rn=ht===1&&ft===1?0:Math.max(Y,_)<=we.smallUntil?we.smallStretchMax:we.stretchMax,ae=u?Math.ceil(bo(_)/4)+3:0,Ve=k.current.optics,Sn=(Ve?.shadow??1)>0,gn=(u?34:34*.6)*Math.max(.05,Ve?.shadowSoftness??1)*1.5,On=((u?22:22*.5)*Math.max(0,Ve?.shadowOffset??1)*1.6+gn)/Mn,bn=Sn&&(Ve?.shadowSoftness??1)>1?Math.ceil($t*gn/Mn)+8:0,xn=Ve?.bendMode!=="bezel"?0:Ve.bendDepth===void 0?Math.min(.3*Math.min(Y,_),36):I(Ve.bendDepth)*Math.min(Y,_)/2,an=xn>0?{depth:xn,bend:(Ve?.refraction??2)*.5*xn,zoom:Ve?.zoom,split:.2*Math.max(0,Ve?.dispersion??.6),shine:Ve?.rimShine}:void 0,n=an&&an.bend<0?Math.ceil(-an.bend)+2:0,o=Math.max(8,Math.ceil(on*(1+rn)-Y/2+2),ae,Ct,bn,n),h=Math.max(10,Math.ceil(wt*(1+rn)-_/2+2),ae,Math.ceil(bn/3),n),c=Math.max(Sn?Math.round($t*Math.max(.8,On+.08)+4)+(bn?8:0):h,n),a=h+(M>0||F>0?(xo-(Math.ceil(_)+h+c)%xo)%xo:0),d=M>0&&!he?(wo-(Math.ceil(Y)+2*o)%wo)%wo:0,f=`${o+Y/2}px ${a+_/2}px`,y=ht===1&&ft===1?"":`${(1/ht).toFixed(6)} ${(1/ft).toFixed(6)}`;(y!==Gt||y&&f!==Dt)&&($.style.transformOrigin=Dt=f,$.style.scale=Gt=y);let x=S.getBoundingClientRect(),B=I(Mt.x),g=$t/Mn,U=pe(Mn*.42,62,B),z=At===null?999:At*(wt/(_/2)),G=Ft?Ft.map(ee=>ee*(wt/(_/2))):void 0,{tint:se,blur:Le,optics:O}=k.current,qe=Math.max(I(O?.light??1,0,3),1e-4),Xe=_*.34*ft*Wt(0,.15,Lt)*(1-Wt(.8,1,Lt)),Ce=Math.hypot(wt*ft,zt*Ze*ht/2)-wt*ft,Ge=xt?ue.flatMap((ee,Be)=>{let X=Math.min(oe[Be]?.x??0,1+Xt.overshoot),De=pe(Xt.seed,1,Wt(0,Math.min(1,Xt.grown+Be*Xt.grownStep),X)),at=pe(pe(ue[0].x,ee.x,I(Xt.from)),ee.x,X);if(W(Be,at-ee.x,De,I(X)),X<=.001)return[];let Fe=$t*Xt.softness*Wt(0,.15,X)*(1-Wt(.8,1,X));return[{x:at,y:ee.y,r:ee.r*De,k:Fe*(1-.6*Re)}]}):void 0;return{left:-o-S.clientLeft,top:-a-S.clientTop,width:Y+2*o+d,height:_+a+c,unit:g,cx:o+Y/2,cy:a+_/2,hx:((Y/2-zt/2)*Ze+et*ot.x)*ht,hy:wt*ft,radius:z,corners:G,bodyX:-zt/2*Ze*ht,droplets:Ge,droplet:!xt&&Lt>.001?{x:Yt*ht,r:wt*ft,k:pe(Xe,Math.min(Xe,4*Ce),Re)}:void 0,bevel:(At===null?U:Math.min(U,z/g*1.2))*Math.max(.05,O?.bevel??1),band:At===null||ne?void 0:U*.35*Math.max(.05,O?.bendDepth??1),shadow:.12*pe(.55,1,B)*Math.max(0,O?.shadow??1)/qe,shadowSoftness:34*pe(.6,1,B)*Math.max(.05,O?.shadowSoftness??1),shadowOffset:22*pe(.5,1,B)*Math.max(0,O?.shadowOffset??1),shadowFlush:O?.shadowFlush,strength:qe,tune:O&&{rim:O.rim,rimWidth:O.rimWidth,fresnel:O.fresnel,inner:O.inner,reflection:O.reflection,caustic:O.caustic,mirror:O.mirror,bendCurve:O.bendCurve,bendDepth:O.bendDepth,saturation:O.saturation,frostEdge:O.frostEdge},color:fn(je[0],je[1],nt),border:Ke?fn(Ke[0],Ke[1],nt):void 0,borderAlpha:ve?He:void 0,borderWidth:ve?O?.borderWidth:void 0,outline:ve&&E?{...E,width:Math.max(0,O?.outlineWidth??1)}:void 0,surface:ct,edgeClear:.2,cursorLight:O?.cursorLight??!0,pointerLight:!0,reflection:ve?{height:$t,live:s,paint:(ee,Be)=>{let X=S.getBoundingClientRect(),De={left:X.left+(X.width-Y)/2-o,top:X.top+(X.height-_)/2-a,width:Y+2*o+d,height:_+a+c};Yn(ee,(i?S.closest(i):null)??document.body,De,Be,{skip:at=>at===S||at.hasAttribute("data-glass-skip")||!!b&&at.matches(b),onStale:it})}}:void 0,refraction:ve?{paint:ee=>{ee.translate(o,a);let Be=Ho(ct),X=Be!==v.fill;v.fill=Be,ee.fillStyle=Be,ee.fillRect(-o,-a,Y+2*o+d,_+a+c);let De=(i?S.closest(i):null)??document.body,at=S.getBoundingClientRect(),Fe=at.left+(at.width-Y)/2,lt=at.top+(at.height-_)/2,q=ee.canvas,yt=`${q.width}:${q.height}:${Math.round(Fe*2)}:${Math.round(lt*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,Ue=performance.now();v.ctx||(v.ctx=v.canvas.getContext("2d"));let V={left:Fe-o,top:lt-a,right:Fe+Y+o,bottom:lt+_+c},$e=Fe-v.lx+scrollX-v.sx,Z=lt-v.ly+scrollY-v.sy,ye=v.pinned.filter(tt=>{let Oe=tt.getBoundingClientRect();return Oe.width>0&&Oe.height>0&&Oe.right>V.left&&Oe.left<V.right&&Oe.bottom>V.top&&Oe.top<V.bottom}),Pe=scrollX===v.sx&&scrollY===v.sy?ye.every(tt=>v.painted.includes(tt)):v.rigid&&!ye.length&&!v.pins.some(tt=>tt.right>$e-o&&tt.left<$e+Y+o&&tt.bottom>Z-a&&tt.top<Z+_+c),be=!s&&Pe&&v.size===`${q.width}:${q.height}`&&Math.abs($e)<.05&&Math.abs(Z)<.05,Ne=ee.getTransform(),En=yt!==v.key,jt=!s&&v.ex+v.ey>0&&Pe&&Ne.a===v.a&&Ne.d===v.d&&$e-o>v.box.left-.05&&Z-a>v.box.top-.05&&$e+Y+o<v.box.right+.05&&Z+_+c<v.box.bottom+.05,Zt=v.scrolled;v.scrolled=!1,v.near!==ce.near&&(v.near=ce.near,v.stale=!0);let sn=Ue-v.at>(s?12:120),zn=be&&Zt,St=!!v.ctx&&(v.stale||(jt?X:En&&!be||sn&&!zn));if(clearTimeout(v.timer),v.timer=0,v.ctx&&St){v.stale=!1,v.key=yt,v.at=Ue,v.size=`${q.width}:${q.height}`,v.lx=Fe,v.ly=lt,v.sx=scrollX,v.sy=scrollY;let tt=s?0:M,Oe=s?0:F,un=Math.round(tt*Ne.a),cn=Math.round(Oe*Ne.d);v.ex=un,v.ey=cn,v.a=Ne.a,v.d=Ne.d,v.e=Ne.e,v.f=Ne.f,v.box={left:-o-tt,top:-a-Oe,right:Y+o+tt,bottom:_+c+Oe};let ut={left:V.left-tt,top:V.top-Oe,right:V.right+tt,bottom:V.bottom+Oe};(v.canvas.width!==q.width+2*un||v.canvas.height!==q.height+2*cn)&&(v.canvas.width=q.width+2*un,v.canvas.height=q.height+2*cn);let R=v.ctx;R.setTransform(1,0,0,1,0,0),R.clearRect(0,0,v.canvas.width,v.canvas.height),R.setTransform(Ne.a,Ne.b,Ne.c,Ne.d,Ne.e+un,Ne.f+cn);let ze={pinned:[],touched:!1,loose:!1};mo(R,De,{origin:{left:Fe,top:lt},region:ut,pinnedIn:V,skip:Te=>Te===S||Te.hasAttribute("data-glass-skip")||!!ce.near?.includes(Te)||!!b&&Te.matches(b),onStale:()=>{v.stale=!0,ce.dirty=!0,J.wake()},found:ze}),v.pinned=ze.pinned,v.rigid=!ze.loose,v.painted=[],v.pins=[];for(let Te of ze.touched?ze.pinned:[]){let Se=Te.getBoundingClientRect();Se.width>0&&Se.height>0&&Se.right>V.left&&Se.left<V.right&&Se.bottom>V.top&&Se.top<V.bottom&&(v.painted.push(Te),v.pins.push({left:Se.left-Fe,top:Se.top-lt,right:Se.right-Fe,bottom:Se.bottom-lt}))}}ee.save(),ee.setTransform(1,0,0,1,0,0);let ge=jt&&!St,Ht=ge?-Math.round(v.ex+v.a*$e+v.e-Ne.e):-v.ex,en=ge?-Math.round(v.ey+v.d*Z+v.f-Ne.f):-v.ey;ee.drawImage(v.canvas,Ht,en),ee.restore(),(ge?!be||!Zt&&Ue-v.at>Zn.after:zn&&sn&&!St)&&Lr(tt=>v.timer=tt,()=>{v.stale=!0,ce.repaint=!0,J.wake()});let It=`${q.width}:${q.height}:${Ht}:${en}`,ln=It!==v.read;return v.read=It,ge&&ln&&(Jo=Ue),St||X||ln},refract:pe(44,37,B)*Math.max(0,O?.refraction??1),magnify:Math.max(0,O?.magnify??0),dispersion:Math.max(0,O?.dispersion??.12),blurCenter:Math.max(0,O?.clearBlur??.35),blurEdge:Math.max(0,O?.clearBlurEdge??2.2),frost:I(Ut?O?.dark?.tint??se:se),blur:Le,blurMix:O?.frostMix,radial:O?.bendMode==="radial"?.065*Math.max(0,O?.refraction??1):void 0,bezel:an}:void 0,screenX:x.left+x.width/2,screenY:x.top+x.height/2,scale:x.width/Math.max(Y*ht,.001)}},drawn:()=>{Nt||(Nt=!0,S.dataset.glassReady="")},lost:()=>{delete S.dataset.glassReady,ce.grow=1}},Qt=()=>S.matches(":disabled, [aria-disabled='true']"),it=()=>{ce.dirty=!0,J.wake()};te.current=it,me.current=()=>{!u||S.matches(":disabled")||(ne&&K.current==="merged"&&ie.x>=jo?Ae=!0:Je(),it())},fe.current=()=>{!u||S.matches(":disabled")||(vt&&(ot.v+=Qn.x,kt.v+=Qn.y),Me=Math.max(0,le.current??Yo),J.light(ce),it())},qo.set(S,()=>{J.light(ce),it()});let Gn=()=>qo.delete(S),Dn=()=>{!u||Qt()||(Pt=!0,J.wake())},Ot=()=>{Pt=!1,J.wake()},mn=re=>{!u||re.pointerType!=="mouse"||Qt()||(vt=!0,it())},Fn=()=>{Pt=!1,vt=!1,it()},ke=(C?S.closest(C):null)??S;ke!==S&&(ce.pressArea=ke),ke.addEventListener("pointerdown",Dn),ke.addEventListener("pointerup",Ot),ke.addEventListener("pointercancel",Ot),ke.addEventListener("pointerenter",mn),ke.addEventListener("pointerleave",Fn);let pn=new IntersectionObserver(([re])=>{ce.visible=re.isIntersecting,it()});pn.observe(S);let nn=new ResizeObserver(it);nn.observe(S),S.addEventListener("glass-measure",it);let Pn=new MutationObserver(it);Pn.observe(S,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let Nn=re=>{let dt=re.target instanceof Element?re.target:null;if(!dt)v.scrolled=!0;else if(dt.contains(S))v.stale=!0;else{let Qe=dt.getBoundingClientRect(),Ze=$.getBoundingClientRect();if(!(Qe.right>Ze.left&&Qe.left<Ze.right&&Qe.bottom>Ze.top&&Qe.top<Ze.bottom))return}ce.repaint=!0,J.wake()};return ve&&addEventListener("scroll",Nn,{passive:!0,capture:!0}),J.add(ce),()=>{J.remove(ce),clearTimeout(v.timer),Q.clearRect(0,0,$.width,$.height),pn.disconnect(),nn.disconnect(),S.removeEventListener("glass-measure",it),Pn.disconnect(),removeEventListener("scroll",Nn,{capture:!0}),ke.removeEventListener("pointerdown",Dn),ke.removeEventListener("pointerup",Ot),ke.removeEventListener("pointercancel",Ot),ke.removeEventListener("pointerenter",mn),ke.removeEventListener("pointerleave",Fn),delete S.dataset.glassReady,delete S.dataset.glassTone,S.style.removeProperty("--glass-bend");for(let re of ue)for(let dt of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])re.el.style.removeProperty(dt);$.style.scale="",te.current=null,fe.current=null,me.current=null,Gn()}},[t,i,s,M,F,he,b,C,p,u,D]),wn(hn,{children:[Et(yo,{}),Et("canvas",{ref:j,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var Mo=80,eo=Mo*1.35/120,Br=.12,Ar=.35,Gr=100,Dr=80;function Qo(t,e,r){let l=getComputedStyle(t).borderTopLeftRadius;return l.endsWith("%")?Math.min(e,r)*parseFloat(l)/100:parseFloat(l)||0}var Zo=new WeakMap;function er(t,e,r,l,i,s,w,b){let C=Zo.get(e);C||Zo.set(e,C=new Map);let p=C.get(r);if(!p){let u=e.cloneNode(!0);u.removeAttribute("class"),u.setAttribute("xmlns","http://www.w3.org/2000/svg"),u.setAttribute("width",String(s)),u.setAttribute("height",String(w)),u.style.color=r,p=new Image,p.onload=b,p.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(u))}`,C.set(r,p)}p.complete&&p.naturalWidth&&t.drawImage(p,l,i,s,w)}var tr=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Fr(t,e,r,l,i,s){let w=r.getBoundingClientRect(),b;try{b=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}let C=p=>{if(p instanceof HTMLCanvasElement||p.hasAttribute("data-glass-highlight"))return;let u=getComputedStyle(p);if(u.display==="none"||u.visibility==="hidden")return;let m=p.getBoundingClientRect(),T=m.left-w.left,D=m.top-w.top;if(p instanceof SVGSVGElement){if(m.width<1||m.height<1)return;er(t,p,i(u.color),T,D,m.width,m.height,s),er(e,p,l,T,D,m.width,m.height,s);return}if(u.display!=="contents"&&m.width>1&&m.height>1){let A=Math.min(parseFloat(u.borderTopLeftRadius)||0,m.width/2,m.height/2);tr(u.backgroundColor)&&(t.beginPath(),t.roundRect(T,D,m.width,m.height,A),t.fillStyle=u.backgroundColor,t.fill());let P=parseFloat(u.borderTopWidth)||0;P>0&&u.borderTopStyle!=="none"&&tr(u.borderTopColor)&&(t.beginPath(),t.roundRect(T+P/2,D+P/2,m.width-P,m.height-P,Math.max(0,A-P/2)),t.lineWidth=P,t.strokeStyle=u.borderTopColor,t.stroke())}for(let A of p.childNodes)if(A instanceof Element)C(A);else if(A.nodeType===Node.TEXT_NODE&&A.textContent?.trim()){let P=document.createRange();P.selectNodeContents(A);let j=P.getBoundingClientRect();if(j.width<1)continue;let K=A.textContent.trim(),M=u.textTransform==="uppercase"?K.toLocaleUpperCase(b):u.textTransform==="lowercase"?K.toLocaleLowerCase(b):K;for(let[F,he]of[[t,i(u.color)],[e,l]]){F.font=`${u.fontStyle} ${u.fontWeight} ${u.fontSize} ${u.fontFamily}`,F.letterSpacing=u.letterSpacing==="normal"?"0px":u.letterSpacing,F.textAlign="left",F.textBaseline="alphabetic";let k=F.measureText(M);F.fillStyle=he,F.fillText(M,j.left-w.left,j.top-w.top+(j.height-k.fontBoundingBoxAscent-k.fontBoundingBoxDescent)/2+k.fontBoundingBoxAscent)}}};C(r)}function nr({value:t,disabled:e=!1}){let r=Bt(null),l=Bt(null);return _t(()=>{let i=r.current,s=i?.parentElement,w=i?.getContext("2d"),b=e?null:Jn();if(!i||!s||!w||!b)return;let C=window.matchMedia("(prefers-reduced-motion: reduce)"),p=null,u=!1,m=!1,T=-1,D=!1,A=null,P=null,j=!1,K=!1,M=0,F=0,he=null,k=[0,0,0],te=[1,1,1],fe="white",le=[1,1,1],me=L=>{let[W,N,H]=L.map(oe=>oe<=.04045?oe/12.92:((oe+.055)/1.055)**2.4);return .2126*W+.7152*N+.0722*H},st=L=>{let W=b.resolveColor(L),N=me([0,1,2].map(oe=>pe(le[oe],W[oe],W[3]))),H=me(le);return(Math.max(N,H)+.05)/(Math.min(N,H)+.05)},Ie=L=>st(fe)>=st(L)?fe:L,$={x:0,v:0},S={x:0,v:0},Q={x:0,v:0},J={x:0,v:0},ve={x:0,v:0},Y={x:0,v:0},_={x:1,v:0},ne=L=>{$.x=L.x,S.x=L.y,Q.x=L.w,J.x=L.h,ve.x=L.r??Math.min(L.w,L.h)/2,$.v=S.v=Q.v=J.v=ve.v=0},At=()=>[...s.querySelectorAll('[role="radio"], [role="tab"]')].map(L=>{let W=s.getBoundingClientRect(),N=L.getBoundingClientRect();return{el:L,x:N.left-W.left+N.width/2,y:N.top-W.top+N.height/2,w:N.width,h:N.height}}),Ft=(L,W)=>{let N=null,H=1/0;for(let oe of At()){let Re=Math.abs(oe.x-L)+Math.abs(oe.y-W)*4;Re<H&&(H=Re,N=oe)}return N},ct=()=>{u=!1,Y.x=Y.v=0,j=K=!1,_.x=1,_.v=0,he?.cancel(),he=null,p&&ne(p),delete s.dataset.glassMoving,delete s.dataset.glassTraveling,He.dirty=!0,setTimeout(()=>{let L=s.querySelector("[data-glass-highlight]")?.parentElement;!u&&L&&(fe=getComputedStyle(L).color)},400)},je=!1,Ke=()=>{u||!p||(ne(p),u=!0)},He={canvas:i,ctx:w,dirty:!1,visible:!1,step:(L,W)=>{if(!u||!p)return!1;if(W)return ct(),!1;let N=p;if(A!==null){let Dt=At(),Tt=Ft(A,P??S.x);if(Tt&&Dt.length){let Rt=Dt.map(ce=>ce.x);N={x:I(A,Math.min(...Rt),Math.max(...Rt)),y:Tt.y,w:Tt.w,h:Tt.h,r:p.r}}}else j&&(N={x:$.x,y:S.x,w:Q.x,h:J.x,r:p.r});let H=A!==null?gt.drag:gt.slide,oe=Ye($,N.x,H,L),Re=Ye(S,N.y,H,L),Me=Ye(Q,N.w,H,L),Ee=Ye(J,N.h,H,L),Ae=N.r!==null&&Ye(ve,N.r,H,L),Je=A===null&&Math.hypot($.x-N.x,S.x-N.y)>p.w*.06;je&&!Je&&!m&&!j&&!K&&b.light(He,{brief:!0}),je=Je;let We=m||Je||j;!We||K?delete s.dataset.glassTraveling:"glassMoving"in s.dataset&&(s.dataset.glassTraveling="");let bt=Ye(Y,We?1:0,gt.press,L),rt=Ye(_,K?0:1,gt.press,L);if(K&&_.x<.02)return ct(),!1;let Gt=oe||Re||Me||Ee||bt||Ae||rt;return!Gt&&!m&&!j&&!b.lit(He)&&ct(),Gt},lens:()=>{if(!u||!p)return null;let L=I(_.x,0,1.15);if(L<.02)return null;let W=I(Y.x,-.12,1.15),N=I(Y.x),H=1-N,oe=16,Re=Math.max(p.h,J.x),Me=Math.round(Re*.3+6),Ee=Math.round(Re*1.1+8),Ae=s.getBoundingClientRect(),Je=J.x/Mo*L,We=1+Ar*W,bt=Q.x/2*(1+Br*W)*L,rt=J.x/2*We*L,Gt=pe(Mo*.42,62*eo,N),Dt=p.r===null,Tt=Dt?999:Math.min(ve.x*We*L,bt,rt);return{left:-oe,top:-Me,width:s.offsetWidth+2*oe,height:s.offsetHeight+Me+Ee,unit:Je,cx:oe+$.x,cy:Me+S.x,hx:bt,hy:rt,radius:Tt,bodyX:0,bevel:Dt?Gt:Math.min(Gt,Tt/Je*1.2),band:Dt?void 0:Gt*.35,shadow:.12*pe(.55,1,N),shadowSoftness:34*eo*pe(.6,1,N),shadowOffset:22*eo*pe(.5,1,N),strength:N,color:k,surface:te,edgeClear:0,refraction:{paint:(Rt,ce)=>{Rt.translate(oe,Me),ce.translate(oe,Me),Fr(Rt,ce,s,fe,Ie,()=>{He.dirty=!0,b.wake()})},refract:pe(6,37,N)*eo*pe(.06,1,N),magnify:.12*N,dispersion:.12*N,blurCenter:pe(.35,4,H),blurEdge:pe(2.2,4,H),frost:H},cursorLight:!0,pointerLight:!0,reflection:{height:Re,paint:(Rt,ce)=>{Yn(Rt,document.body,{left:Ae.left-oe,top:Ae.top-Me,width:s.offsetWidth+2*oe,height:s.offsetHeight+Me+Ee},ce,{skip:Qt=>Qt===i||Qt.hasAttribute("data-glass-skip"),onStale:()=>{He.dirty=!0,b.wake()}})}},screenX:Ae.left+$.x,screenY:Ae.top+S.x}},drawn:()=>{!u||"glassMoving"in s.dataset||(s.dataset.glassMoving="",s.dataset.glassTraveling="")},lost:()=>{clearTimeout(M),clearTimeout(F),m=!1,T=-1,A=P=null,ct()}},E=()=>{let L=s.querySelector("[data-glass-highlight]"),W=L?.parentElement;if(!L||!W)return null;let N=s.getBoundingClientRect(),H=W.getBoundingClientRect();if(H.width<2||H.height<2)return null;let oe=b.resolveColor(getComputedStyle(L).backgroundColor);k=[oe[0],oe[1],oe[2]];let Re=b.resolveColor(Kn(s.parentElement));te=[Re[0],Re[1],Re[2]];let Me=b.resolveColor(getComputedStyle(s).backgroundColor);le=[pe(Re[0],Me[0],Me[3]),pe(Re[1],Me[1],Me[3]),pe(Re[2],Me[2],Me[3])];let Ee=getComputedStyle(W);u||(fe=Ee.color);let Ae=Qo(L,H.width,H.height);(Ee.overflowX!=="visible"||Ee.overflowY!=="visible")&&(Ae=Math.max(Ae,Qo(W,H.width,H.height)));let Je=H.width,We=H.height;return{x:H.left-N.left+Je/2,y:H.top-N.top+We/2,w:Je,h:We,r:Ae>=Math.min(Je,We)/2-.5?null:Ae}},Ut=L=>{let W=fe,N=p,H=E();if(!(H&&N&&Math.abs(H.x-N.x)<.5&&Math.abs(H.y-N.y)<.5&&Math.abs(H.w-N.w)<.5&&Math.abs(H.h-N.h)<.5&&H.r===N.r)){if(j&&(j=K=!1,clearTimeout(F),he?.cancel(),he=null),!L||D||!H||!N||!He.visible||C.matches){p=H,u&&!m&&ct();return}fe=W,Ke(),p=H,b.wake()}};l.current=Ut,Ut(!1);let nt=0,qt=0,_e=!1,Pt=L=>L.clientX-s.getBoundingClientRect().left,vt=()=>{if(M=0,!m||u||!p||!He.visible)return;let L=A??nt,W=Ft(L,qt);if(!W)return;let N=At().map(oe=>oe.x);ne({x:I(L,Math.min(...N),Math.max(...N)),y:W.y,w:W.w,h:W.h,r:p.r}),_.x=_.v=0,Y.x=1,Y.v=0,j=u=!0,A=L,P=qt;let H=s.querySelector("[data-glass-highlight]");he=H?.animate([{opacity:getComputedStyle(H).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"})??null,b.wake()},Nt=()=>{F=0,!(!j||m)&&(K=!0,he?.reverse(),b.wake())},v=L=>{if(L.pointerId!==T)return;let W=Pt(L);!_e&&Math.abs(W-nt)<4||(_e=!0,A=W,M&&(clearTimeout(M),vt()),b.wake())},Mt=L=>{if(L.pointerId===T){if(T=-1,removeEventListener("pointermove",v),removeEventListener("pointerup",Mt),removeEventListener("pointercancel",Mt),clearTimeout(M),M=0,m=!1,_e&&A!==null&&L.type==="pointerup"){let W=Ft(A,P??S.x);W&&!W.el.querySelector("[data-glass-highlight]")?(W.el.dispatchEvent(new MouseEvent("mousedown",{bubbles:!0,cancelable:!0,button:0})),W.el.click()):j=!1}j&&(L.type==="pointercancel"?Nt():F=window.setTimeout(Nt,Dr)),A=P=null,b.wake()}},ot=L=>{if(D=!1,L.button!==0||T!==-1||C.matches||!p||!He.visible)return;let W=L.target instanceof Element?L.target.closest('[role="radio"], [role="tab"]'):null;if(!W)return;clearTimeout(M),clearTimeout(F),K&&ct(),m=!0,T=L.pointerId,_e=!1,nt=Pt(L),qt=L.clientY-s.getBoundingClientRect().top,!u&&!W.querySelector("[data-glass-highlight]")&&!W.matches(':disabled, [aria-disabled="true"], [data-disabled]')?M=window.setTimeout(vt,Gr):Ke(),addEventListener("pointermove",v),addEventListener("pointerup",Mt),addEventListener("pointercancel",Mt),b.wake()},kt=()=>{D=!0};s.addEventListener("pointerdown",ot),s.addEventListener("keydown",kt,{capture:!0});let xe=s.style.touchAction;s.style.touchAction="pan-y";let ie=new IntersectionObserver(([L])=>{He.visible=L.isIntersecting});ie.observe(s);let ue=new ResizeObserver(()=>{u||Ut(!1)});return ue.observe(s),b.add(He),()=>{b.remove(He),w.clearRect(0,0,i.width,i.height),ie.disconnect(),ue.disconnect(),s.removeEventListener("pointerdown",ot),s.removeEventListener("keydown",kt,{capture:!0}),removeEventListener("pointermove",v),removeEventListener("pointerup",Mt),removeEventListener("pointercancel",Mt),clearTimeout(M),clearTimeout(F),he?.cancel(),s.style.touchAction=xe,l.current=null,delete s.dataset.glassMoving,delete s.dataset.glassTraveling}},[e]),_t(()=>{l.current?.(!0)},[t]),wn(hn,{children:[Et(yo,{}),Et("canvas",{ref:r,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var Pr={bendMode:"radial",borderColor:"#0e2c3a",borderAlpha:.1,borderWidth:1,frostMix:1,frostEdge:1,saturation:1.5,refraction:1,bendDepth:.7,bendCurve:12,dispersion:0,magnify:0,light:0,cursorLight:!1,shadow:0},Nr=matchMedia("(prefers-reduced-motion: reduce)"),Or=380;function zr({link:t,track:e}){let r=()=>[...e.querySelectorAll('[role="radio"]')],[l,i]=Hn(()=>r().findIndex(s=>s.classList.contains("is-on")));return _t(()=>{let s=l,w=u=>{let m=r(),T=e.querySelector("[data-glass-highlight]");m.forEach((D,A)=>{D.classList.toggle("is-on",A===u),D.setAttribute("aria-checked",String(A===u))}),T&&m[u]&&m[u].prepend(T),i(u)},b=0,C=u=>{u.defaultPrevented||u.button!==0||u.metaKey||u.ctrlKey||u.shiftKey||u.altKey||Nr.matches||!e.querySelector("canvas")||getComputedStyle(r()[s]??e).display==="none"||(u.preventDefault(),!b&&(w(s===0?1:0),b=window.setTimeout(()=>location.assign(t.href),Or)))},p=u=>{u.persisted&&(clearTimeout(b),b=0,w(s))};return t.addEventListener("click",C),addEventListener("pageshow",p),()=>{t.removeEventListener("click",C),removeEventListener("pageshow",p),clearTimeout(b)}},[]),$n(Et(nr,{value:l}),e)}function Ir(){let[t]=Hn(()=>{let e=s=>(s.setAttribute("data-glass-host",""),s),r=[...document.querySelectorAll(".nav__bar")].map(e),l=[...document.querySelectorAll(".btn--primary")].map(e),i=[...document.querySelectorAll(".nav a.lang")].map(s=>({link:s,track:s.querySelector(".lang__track")})).filter(s=>!!s.track&&!!s.track.querySelector("[data-glass-highlight]"));for(let{track:s}of i)e(s);return{bars:r,buttons:l,langs:i}});return wn(hn,{children:[t.bars.map((e,r)=>$n(Et(vo,{material:"clear",tint:.72,blur:10,swell:!1,optics:Pr}),e,`bar${r}`)),t.buttons.map((e,r)=>$n(Et(vo,{material:"tinted"}),e,`btn${r}`)),t.langs.map((e,r)=>Et(zr,{...e},r))]})}var So=document.createElement("div");So.hidden=!0;document.body.append(So);Bo(So).render(Et(Ir,{}));
