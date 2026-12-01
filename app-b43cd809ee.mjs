var _=class{withFields(t){let n=Object.keys(this).map(r=>r in t?t[r]:this[r]);return new this.constructor(...n)}},aa=class{static fromArray(t,n){return qn(t,n)}[Symbol.iterator](){return new kf(this)}toArray(){return[...this]}atLeastLength(t){let n=this;for(;t-- >0&&n;)n=n.tail;return n!==void 0}hasLength(t){let n=this;for(;t-- >0&&n;)n=n.tail;return t===-1&&n instanceof w}countLength(){let t=this,n=0;for(;t;)t=t.tail,n++;return n-1}};function d(e,t){return new so(e,t)}function qn(e,t){let n=t||x;for(let r=e.length-1;r>=0;--r)n=new so(e[r],n);return n}var kf=class{#e;constructor(t){this.#e=t}next(){if(this.#e instanceof w)return{done:!0};{let{head:t,tail:n}=this.#e;return this.#e=n,{value:t,done:!1}}}},w=class extends aa{},x=new w,B0=()=>x,yf=e=>e instanceof w,so=class extends aa{constructor(t,n){super(),this.head=t,this.tail=n}},Qi=(e,t)=>new so(e,t),ur=e=>e instanceof so,el=e=>e.head,Or=e=>e.tail,oo=class{bitSize;byteSize;bitOffset;rawBuffer;constructor(t,n,r){if(!(t instanceof Uint8Array))throw globalThis.Error("BitArray can only be constructed from a Uint8Array");if(this.bitSize=n??t.length*8,this.byteSize=Math.trunc((this.bitSize+7)/8),this.bitOffset=r??0,this.bitSize<0)throw globalThis.Error(`BitArray bit size is invalid: ${this.bitSize}`);if(this.bitOffset<0||this.bitOffset>7)throw globalThis.Error(`BitArray bit offset is invalid: ${this.bitOffset}`);if(t.length!==Math.trunc((this.bitOffset+this.bitSize+7)/8))throw globalThis.Error("BitArray buffer length is invalid");this.rawBuffer=t}byteAt(t){if(!(t<0||t>=this.byteSize))return Yi(this.rawBuffer,this.bitOffset,t)}equals(t){if(this.bitSize!==t.bitSize)return!1;let n=Math.trunc(this.bitSize/8);if(this.bitOffset===0&&t.bitOffset===0){for(let s=0;s<n;s++)if(this.rawBuffer[s]!==t.rawBuffer[s])return!1;let r=this.bitSize%8;if(r){let s=8-r;if(this.rawBuffer[n]>>s!==t.rawBuffer[n]>>s)return!1}}else{for(let s=0;s<n;s++){let o=Yi(this.rawBuffer,this.bitOffset,s),i=Yi(t.rawBuffer,t.bitOffset,s);if(o!==i)return!1}let r=this.bitSize%8;if(r){let s=Yi(this.rawBuffer,this.bitOffset,n),o=Yi(t.rawBuffer,t.bitOffset,n),i=8-r;if(s>>i!==o>>i)return!1}}return!0}get buffer(){if(this.bitOffset!==0||this.bitSize%8!==0)throw new globalThis.Error("BitArray.buffer does not support unaligned bit arrays");return this.rawBuffer}get length(){if(this.bitOffset!==0||this.bitSize%8!==0)throw new globalThis.Error("BitArray.length does not support unaligned bit arrays");return this.rawBuffer.length}};function Yi(e,t,n){if(t===0)return e[n]??0;{let r=e[n]<<t&255,s=e[n+1]>>8-t;return r|s}}var ca=class{constructor(t){this.value=t}};var fa=class e extends _{static isResult(t){return t instanceof e}},$=class extends fa{constructor(t){super(),this[0]=t}isOk(){return!0}},st=e=>new $(e),rs=e=>e instanceof $,tl=e=>e[0],y=class extends fa{constructor(t){super(),this[0]=t}isOk(){return!1}},pt=e=>new y(e),O0=e=>e instanceof y;function $t(e,t){let n=[e,t];for(;n.length;){let r=n.pop(),s=n.pop();if(r===s)continue;if(!A0(r)||!A0(s)||!am(r,s)||nm(r,s)||rm(r,s)||sm(r,s)||om(r,s)||im(r,s)||lm(r,s))return!1;let i=Object.getPrototypeOf(r);if(i!==null&&typeof i.equals=="function")try{if(r.equals(s))continue;return!1}catch{}let[f,a]=tm(r),u=f(r),l=f(s);if(u.length!==l.length)return!1;for(let c of u)n.push(a(r,c),a(s,c))}return!0}function tm(e){if(e instanceof Map)return[t=>t.keys(),(t,n)=>t.get(n)];{let t=e instanceof globalThis.Error?["message"]:[];return[n=>[...t,...Object.keys(n)],(n,r)=>n[r]]}}function nm(e,t){return e instanceof Date&&(e>t||e<t)}function rm(e,t){return!(e instanceof oo)&&e.buffer instanceof ArrayBuffer&&e.BYTES_PER_ELEMENT&&!(e.byteLength===t.byteLength&&e.every((n,r)=>n===t[r]))}function sm(e,t){return Array.isArray(e)&&e.length!==t.length}function om(e,t){return e instanceof Map&&e.size!==t.size}function im(e,t){return e instanceof Set&&(e.size!=t.size||[...e].some(n=>!t.has(n)))}function lm(e,t){return e instanceof RegExp&&(e.source!==t.source||e.flags!==t.flags)}function A0(e){return typeof e=="object"&&e!==null}function am(e,t){return typeof e!="object"&&typeof t!="object"&&(!e||!t)||[Promise,WeakSet,WeakMap,Function].some(r=>e instanceof r)?!1:e.constructor===t.constructor}function ua(e,t){return t===0?0:e%t}function pa(e,t){return Math.trunc(io(e,t))}function io(e,t){return t===0?0:e/t}function Un(e,t,n,r,s,o,i){let f=new globalThis.Error(o);f.gleam_error=e,f.file=t,f.module=n,f.line=r,f.function=s,f.fn=s;for(let a in i)f[a]=i[a];return f}var qt=class extends _{},lo=new qt,D0=()=>lo;var Ut=class extends _{},ao=new Ut,F0=()=>ao;var Pf=class extends _{},co=new Pf,j0=()=>co;var g=class extends _{constructor(t){super(),this[0]=t}};var Jt=class extends _{},S=new Jt;var N0=new WeakMap,Rf=new DataView(new ArrayBuffer(8)),Tf=0;function Ef(e){let t=N0.get(e);if(t!==void 0)return t;let n=Tf++;return Tf===2147483647&&(Tf=0),N0.set(e,n),n}function q0(e,t){return e^t+2654435769+(e<<6)+(e>>2)|0}function Cf(e){let t=0,n=e.length;for(let r=0;r<n;r++)t=Math.imul(31,t)+e.charCodeAt(r)|0;return t}function z0(e){Rf.setFloat64(0,e);let t=Rf.getInt32(0),n=Rf.getInt32(4);return Math.imul(73244475,t>>16^t)^n}function cm(e){return Cf(e.toString())}function fm(e){let t=Object.getPrototypeOf(e);if(t!==null&&typeof t.hashCode=="function")try{let r=e.hashCode(e);if(typeof r=="number")return r}catch{}if(e instanceof Promise||e instanceof WeakSet||e instanceof WeakMap)return Ef(e);if(e instanceof Date)return z0(e.getTime());let n=0;if(e instanceof ArrayBuffer&&(e=new Uint8Array(e)),Array.isArray(e)||e instanceof Uint8Array)for(let r=0;r<e.length;r++)n=Math.imul(31,n)+Tn(e[r])|0;else if(e instanceof Set)e.forEach(r=>{n=n+Tn(r)|0});else if(e instanceof Map)e.forEach((r,s)=>{n=n+q0(Tn(r),Tn(s))|0});else{let r=Object.keys(e);for(let s=0;s<r.length;s++){let o=r[s],i=e[o];n=n+q0(Tn(i),Cf(o))|0}}return n}function Tn(e){if(e===null)return 1108378658;if(e===void 0)return 1108378659;if(e===!0)return 1108378657;if(e===!1)return 1108378656;switch(typeof e){case"number":return z0(e);case"string":return Cf(e);case"bigint":return cm(e);case"object":return fm(e);case"symbol":return Ef(e);case"function":return Ef(e);default:return 0}}var zn=class{constructor(t,n){this.size=t,this.root=n}},da=5,um=(1<<da)-1,fo=Symbol(),rl=Symbol(),V0=$m(0),G0=new zn(0,V0),pm=pt(void 0);function ha(e,t,n,r){return{datamap:t,nodemap:n,data:r,[rl]:e}}function $m(e){return ha(e,0,0,[])}function dm(e,t){if(e[rl]===t)return e;let n=e.data.slice(0);return ha(t,e.datamap,e.nodemap,n)}function vf(e,t,n,r){return e.data[n]===r||(e=dm(e,t),e.data[n]=r),e}function U0(e,t,n,r,s,o){let i=e.data,f=i.length,a=new Array(f+2),u=0,l=0;for(;u<r;)a[l++]=i[u++];for(a[l++]=s,a[l++]=o;u<f;)a[l++]=i[u++];return ha(t,e.datamap|n,e.nodemap,a)}function os(){return G0}function ol(e){return e.size}function is(e,t){let n=Lf(e.root,t,Tn(t));return n!==fo?st(n):pm}function Sf(e,t){return Lf(e.root,t,Tn(t))!==fo}function Lf(e,t,n){for(let s=0;s<32;s+=da){let o=e.data,i=J0(n,s);if(e.nodemap&i)e=o[o.length-1-sl(e.nodemap,i)];else if(e.datamap&i){let f=Math.imul(sl(e.datamap,i),2);return $t(t,o[f])?o[f+1]:fo}else return fo}let r=e.data;for(let s=0;s<r.length;s+=2)if($t(t,r[s]))return r[s+1];return fo}function _a(e){return{generation:H0(e),root:e.root,size:e.size,dict:e}}function If(e){return e.root===e.dict.root?e.dict:new zn(e.size,e.root)}function H0(e){let t=e.root;if(t[rl]<Number.MAX_SAFE_INTEGER)return t[rl]+1;let n=[t];for(;n.length;){let r=n.pop();r[rl]=0;let s=data.length-Mf(r.nodemap);for(let o=s;o<r.data.length;++o)n.push(r.data[o])}return 1}var $a=_a(G0);function po(e,t,n){$a.generation=H0(e),$a.size=e.size;let r=Tn(t),s=uo($a,e.root,t,n,r,0);return s===e.root?e:new zn($a.size,s)}function W0(e,t,n){let r=Tn(e);return n.root=uo(n,n.root,e,t,r,0),n}function K0(e,t,n,r){let s=Tn(e),o=Lf(r.root,e,s);return o!==fo&&(n=t(o)),r.root=uo(r,r.root,e,n,s,0),r}function uo(e,t,n,r,s,o){let i=t.data,f=e.generation;if(o>32){for(let M=0;M<i.length;M+=2)if($t(n,i[M]))return vf(t,f,M+1,r);return e.size+=1,U0(t,f,0,i.length,n,r)}let a=J0(s,o);if(t.nodemap&a){let M=i.length-1-sl(t.nodemap,a),B=i[M];return B=uo(e,B,n,r,s,o+da),vf(t,f,M,B)}let u=Math.imul(sl(t.datamap,a),2);if((t.datamap&a)===0)return e.size+=1,U0(t,f,a,u,n,r);if($t(n,i[u]))return vf(t,f,u+1,r);let l=o+da,c=V0;c=uo(e,c,n,r,s,l);let p=i[u],h=i[u+1],m=Tn(p);c=uo(e,c,p,h,m,l),e.size-=1;let b=i.length,P=b-1-sl(t.nodemap,a),v=new Array(b-1),L=0,I=0;for(;L<u;)v[I++]=i[L++];for(L+=2;L<=P;)v[I++]=i[L++];for(v[I++]=c;L<b;)v[I++]=i[L++];return ha(f,t.datamap^a,t.nodemap|a,v)}function Dr(e,t,n){let r=[e.root];for(;r.length;){let s=r.pop(),o=s.data,i=o.length-Mf(s.nodemap);for(let f=0;f<i;f+=2)t=n(t,o[f],o[f+1]);for(let f=i;f<o.length;++f)r.push(o[f])}return t}function Mf(e){return e-=e>>>1&1431655765,e=(e&858993459)+(e>>>2&858993459),Math.imul(e+(e>>>4)&252645135,16843009)>>>24}function sl(e,t){return Mf(e&t-1)}function J0(e,t){return 1<<(e>>>t&um)}function hm(e,t){for(;;){let n=e,r=t;if(r instanceof w)return If(n);{let s=r.tail,o=r.head[0],i=r.head[1];e=W0(o,i,n),t=s}}}function Fr(e){return hm(_a(os()),e)}function _m(e,t,n){let r;ol(t)>=ol(n)?r=[t,n,e]:r=[n,t,(c,p,h)=>e(c,h,p)];let o=r,i=o[0],f=o[1],a=o[2],u=_a(i),l=Dr(f,u,(c,p,h)=>K0(p,b=>a(p,b,h),h,c));return If(l)}function mm(e,t,n){return _m((r,s,o)=>n(s,o),e,t)}function Z0(e,t){return mm(e,t,(n,r)=>r)}function X0(e,t){return Dr(e,void 0,(n,r,s)=>(t(r,s),n))}function Q0(e){return e>=0?e:e*-1}function ma(e,t){return e>t?e:t}function Af(e,t){return e<t?e:t}function $o(e,t,n){if(t>=n){let o=Af(e,t);return ma(o,n)}else{let o=Af(e,n);return ma(o,t)}}function ed(e,t){return e===t?ao:e<t?lo:co}var pr=class extends _{},Gn=new pr,Bf=class extends _{},il=new Bf;function wm(e,t){for(;;){let n=e,r=t;if(n instanceof w)return r;e=n.tail,t=r+1}}function ft(e){return wm(e,0)}function xm(e,t,n){for(;;){let r=e,s=t,o=n;if(r instanceof w)return o;{let i=r.head,f=r.tail;s(i)?(e=f,t=s,n=o+1):(e=f,t=s,n=o)}}}function nd(e,t){return xm(e,t,0)}function mo(e,t){for(;;){let n=e,r=t;if(n instanceof w)return r;{let s=n.head;e=n.tail,t=d(s,r)}}}function E(e){return mo(e,x)}function cs(e,t){for(;;){let n=e,r=t;if(n instanceof w)return!1;{let s=n.head;if($t(s,r))return!0;e=n.tail,t=r}}}function gm(e,t,n){for(;;){let r=e,s=t,o=n;if(r instanceof w)return E(o);{let i=r.head,f=r.tail,a;s(i)?a=d(i,o):a=o;let l=a;e=f,t=s,n=l}}}function Hn(e,t){return gm(e,t,x)}function bm(e,t,n){for(;;){let r=e,s=t,o=n;if(r instanceof w)return E(o);{let i=r.head,f=r.tail,a,u=s(i);if(u instanceof $){let c=u[0];a=d(c,o)}else a=o;let l=a;e=f,t=s,n=l}}}function Of(e,t){return bm(e,t,x)}function km(e,t,n){for(;;){let r=e,s=t,o=n;if(r instanceof w)return E(o);{let i=r.head;e=r.tail,t=s,n=d(s(i),o)}}}function $e(e,t){return km(e,t,x)}function ym(e,t,n,r){for(;;){let s=e,o=t,i=n,f=r;if(s instanceof w)return E(f);{let a=s.head,u=s.tail,l=d(o(a,i),f);e=u,t=o,n=i+1,r=l}}}function rd(e,t){return ym(e,t,0,x)}function Pm(e,t,n){for(;;){let r=e,s=t,o=n;if(r instanceof w)return new $(E(o));{let i=r.head,f=r.tail,a=s(i);if(a instanceof $){let u=a[0];e=f,t=s,n=d(u,o)}else return a}}}function Pt(e,t){return Pm(e,t,x)}function sd(e,t){for(;;){let n=e,r=t;if(r<=0)return n;if(n instanceof w)return n;e=n.tail,t=r-1}}function Rm(e,t){for(;;){let n=e,r=t;if(n instanceof w)return r;{let s=n.head;e=n.tail,t=d(s,r)}}}function at(e,t){return Rm(E(e),t)}function wa(e,t){return d(t,e)}function Tm(e,t){for(;;){let n=e,r=t;if(n instanceof w)return E(r);{let s=n.head;e=n.tail,t=mo(s,r)}}}function wo(e){return Tm(e,x)}function od(e,t){return wo($e(e,t))}function Rt(e,t,n){for(;;){let r=e,s=t,o=n;if(r instanceof w)return s;{let i=r.head;e=r.tail,t=o(s,i),n=o}}}function xa(e,t,n){for(;;){let r=e,s=t,o=n;if(r instanceof w)return new $(s);{let i=r.head,f=r.tail,a=o(s,i);if(a instanceof $){let u=a[0];e=f,t=u,n=o}else return a}}}function zt(e,t){for(;;){let n=e,r=t;if(n instanceof w)return new y(void 0);{let s=n.head,o=n.tail;if(r(s))return new $(s);e=o,t=r}}}function vm(e,t){for(;;){let n=e,r=t;if(n instanceof w)return new y(void 0);{let s=n.head,o=n.tail,i=r(s);if(i instanceof $)return i;e=o,t=r}}}function ga(e,t){for(;;){let n=e,r=t;if(n instanceof w)return!1;{let s=n.head,o=n.tail,i=r(s);if(i)return i;e=o,t=r}}}function Em(e,t,n){for(;;){let r=e,s=t,o=n;if(r instanceof w)return E(o);if(s instanceof w)return E(o);{let i=r.head,f=r.tail,a=s.head,u=s.tail;e=f,t=u,n=d([i,a],o)}}}function ba(e,t){return Em(e,t,x)}function Cm(e,t,n){for(;;){let r=e,s=t,o=n;if(r instanceof w)return E(o);{let i=r.head,f=r.tail;Sf(s,i)?(e=f,t=s,n=o):(e=f,t=po(s,i,void 0),n=d(i,o))}}}function id(e){return Cm(e,os(),x)}function Sm(e,t,n,r){for(;;){let s=e,o=t,i=n,f=r;if(s instanceof w)return mo(o,f);if(o instanceof w)return mo(s,f);{let a=s.head,u=s.tail,l=o.head,c=o.tail,p=i(a,l);p instanceof qt?(e=s,t=c,n=i,r=d(l,f)):p instanceof Ut?(e=u,t=o,n=i,r=d(a,f)):(e=u,t=o,n=i,r=d(a,f))}}}function Lm(e,t,n){for(;;){let r=e,s=t,o=n;if(r instanceof w)return E(o);{let i=r.tail;if(i instanceof w){let f=r.head;return E(d(E(f),o))}else{let f=r.head,a=i.head,u=i.tail,l=Sm(f,a,s,x);e=u,t=s,n=d(l,o)}}}}function Im(e,t,n,r){for(;;){let s=e,o=t,i=n,f=r;if(s instanceof w)return mo(o,f);if(o instanceof w)return mo(s,f);{let a=s.head,u=s.tail,l=o.head,c=o.tail,p=i(a,l);p instanceof qt?(e=u,t=o,n=i,r=d(a,f)):p instanceof Ut?(e=s,t=c,n=i,r=d(l,f)):(e=s,t=c,n=i,r=d(l,f))}}}function Mm(e,t,n){for(;;){let r=e,s=t,o=n;if(r instanceof w)return E(o);{let i=r.tail;if(i instanceof w){let f=r.head;return E(d(E(f),o))}else{let f=r.head,a=i.head,u=i.tail,l=Im(f,a,s,x);e=u,t=s,n=d(l,o)}}}}function Am(e,t,n){for(;;){let r=e,s=t,o=n;if(r instanceof w)return r;if(s instanceof pr){if(r.tail instanceof w)return r.head;e=Mm(r,o,x),t=il,n=o}else if(r.tail instanceof w){let i=r.head;return E(i)}else e=Lm(r,o,x),t=Gn,n=o}}function Bm(e,t,n,r,s,o){for(;;){let i=e,f=t,a=n,u=r,l=s,c=o,p=d(l,a);if(i instanceof w)return u instanceof pr?d(E(p),c):d(p,c);{let h=i.head,m=i.tail,b=f(l,h);if(u instanceof pr)if(b instanceof qt)e=m,t=f,n=p,r=u,s=h,o=c;else if(b instanceof Ut)e=m,t=f,n=p,r=u,s=h,o=c;else{let P;u instanceof pr?P=d(E(p),c):P=d(p,c);let v=P;if(m instanceof w)return d(d(h,x),v);{let L=m.head,I=m.tail,M,B=f(h,L);B instanceof qt||B instanceof Ut?M=Gn:M=il;let H=M;e=I,t=f,n=d(h,x),r=H,s=L,o=v}}else if(b instanceof qt){let P;u instanceof pr?P=d(E(p),c):P=d(p,c);let v=P;if(m instanceof w)return d(d(h,x),v);{let L=m.head,I=m.tail,M,B=f(h,L);B instanceof qt||B instanceof Ut?M=Gn:M=il;let H=M;e=I,t=f,n=d(h,x),r=H,s=L,o=v}}else if(b instanceof Ut){let P;u instanceof pr?P=d(E(p),c):P=d(p,c);let v=P;if(m instanceof w)return d(d(h,x),v);{let L=m.head,I=m.tail,M,B=f(h,L);B instanceof qt||B instanceof Ut?M=Gn:M=il;let H=M;e=I,t=f,n=d(h,x),r=H,s=L,o=v}}else e=m,t=f,n=p,r=u,s=h,o=c}}}function ka(e,t){if(e instanceof w)return e;{let n=e.tail;if(n instanceof w)return e;{let r=e.head,s=n.head,o=n.tail,i,f=t(r,s);f instanceof qt||f instanceof Ut?i=Gn:i=il;let a=i,u=Bm(o,t,d(r,x),a,s,x);return Am(u,Gn,t)}}}function Om(e,t,n){for(;;){let r=e,s=t,o=n;if(r instanceof w)return[E(o),x];{let i=r.head,f=r.tail;if(s(i))e=f,t=s,n=d(i,o);else return[E(o),r]}}}function ld(e,t){return Om(e,t,x)}function fs(e,t){return vm(e,n=>{let r=n[0],s=n[1];return $t(r,t)?new $(s):new y(void 0)})}function ll(e,t){for(;;){let n=e,r=t;if(n instanceof w)return;{let s=n.head,o=n.tail;r(s),e=o,t=r}}}function ad(e,t){for(;;){let n=e,r=t;if(n instanceof w)return new $(void 0);{let s=n.head,o=n.tail,i=r(s);if(i instanceof $)e=o,t=r;else return i}}}function cd(e){for(;;){let t=e;if(t instanceof w)return new y(void 0);{let n=t.tail;if(n instanceof w){let r=t.head;return new $(r)}else e=n}}}var Df=class extends _{},Kb=new Df;var Nf=class extends _{},tk=new Nf,qf=class extends _{},nk=new qf;function Pa(e,t){if(t==="")return Ff(e);{let r=e,s=jf(r,t);return $e(s,Ye)}}function qm(e,t){for(;;){let n=e,r=t;if(n instanceof w)return r;{let s=n.head;e=n.tail,t=r+s}}}function pd(e){return qm(e,"")}function $d(e){let n=hd(e);return Ta(n)}function dd(e){let n=_d(e);return n}var us=class extends _{constructor(t,n,r){super(),this.expected=t,this.found=n,this.path=r}},wd=(e,t,n)=>new us(e,t,n);var Kn=class extends _{constructor(t){super(),this.function=t}};var Hm=new Kn(Wm),xd=new Kn(Km);var jr=new Kn(Jm);function $r(e,t){let n=t.function(e),r=n[0],s=n[1];return s instanceof w?new $(r):new y(s)}function Uf(e,t,n){let r=n(e);return r instanceof $?[r[0],x]:[r[0],d(new us(t,ls(e),x),x)]}function Wm(e){return Uf(e,"Float",yd)}function ps(e,t){return new Kn(n=>{let r=e.function(n),s=r[0],o=r[1];return[t(s),o]})}function Km(e){return Uf(e,"Int",Pd)}function Jm(e){return Uf(e,"String",Rd)}function Zm(e,t,n){for(;;){let r=e,s=t,o=n;if(o instanceof w)return s;{let i=o.head,f=o.tail,a=i.function(r),u=a;if(a[1]instanceof w)return u;e=r,t=s,n=f}}}function gd(e,t){return new Kn(n=>{let r=e.function(n),s=r;return r[1]instanceof w?s:Zm(n,s,t)})}function Xm(e){let t=gd(jr,d(ps(xd,xe),d(ps(Hm,Zt),x))),n=$r(e,t);return n instanceof $?n[0]:"<"+ls(e)+">"}function va(e,t){let n=$e(t,s=>{let i=s;return Xm(i)}),r=$e(e[1],s=>new us(s.expected,s.found,at(n,s.path)));return[e[0],r]}function Ea(e){return new Kn(t=>kd(t,e.function,(n,r)=>va(n,d(r,x)),0,x))}function Ym(e,t,n,r,s){for(;;){let o=e,i=t,f=n,a=r,u=s;if(o instanceof w){let c=f(a);return va(c,E(i))}else{let l=o.head,c=o.tail,p=bd(a,l);if(p instanceof $){let h=p[0];if(h instanceof g){let m=h[0];e=c,t=d(l,i),n=f,r=m,s=u}else return u(a,d(l,i))}else{let h=p[0],P=[f(a)[0],d(new us(h,ls(a),x),x)];return va(P,E(i))}}}}function Ca(e,t,n){return new Kn(r=>{let s=Ym(e,x,t.function,r,(l,c)=>{let m=[t.function(l)[0],d(new us("Field","Nothing",x),x)];return va(m,E(c))}),o=s[0],i=s[1],f=n(o).function(r),a=f[0],u=f[1];return[a,at(i,u)]})}function $s(e){return new Kn(t=>[e,x])}function cl(e,t,n){return Ca(d(e,x),t,n)}var Vf=void 0;function Ye(e){return e}function vn(e){return/^[-+]?(\d+)$/.test(e)?st(parseInt(e)):pt(Vf)}function Gf(e){return/^[-+]?(\d+)\.(\d+)([eE][-+]?\d+)?$/.test(e)?st(parseFloat(e)):pt(Vf)}function xe(e){return e.toString()}function Ff(e){let t=vd(e);return fl(t?Array.from(t).map(n=>n.segment):e.match(/./gsu))}var Td;function vd(e){if(globalThis.Intl&&Intl.Segmenter)return Td||=new Intl.Segmenter,Td.segment(e)[Symbol.iterator]()}function Ra(e){let t,n=vd(e);return n?t=n.next().value?.segment:t=e.match(/./su)?.[0],t?st([t,e.slice(t.length)]):pt(Vf)}function jf(e,t){return fl(e.split(t))}function al(e,t){return e.startsWith(t)}var Ed=[" ","	",`
`,"\v","\f","\r","\x85","\u2028","\u2029"].join(""),t2=new RegExp(`^[${Ed}]*`),n2=new RegExp(`[${Ed}]*$`);function hd(e){return e.replace(t2,"")}function Ta(e){return e.replace(n2,"")}function Hf(e){return Math.round(e)}function Wf(e){return Math.trunc(e)}function ho(){let e=Math.random();return e===1?ho():e}function ls(e){if(typeof e=="string")return"String";if(typeof e=="boolean")return"Bool";if(r2(e))return"Result";if(Sa(e))return"List";if(e instanceof oo)return"BitArray";if(e instanceof zn)return"Dict";if(Number.isInteger(e))return"Int";if(Array.isArray(e))return"Array";if(typeof e=="number")return"Float";if(e===null)return"Nil";if(e===void 0)return"Nil";{let t=typeof e;return t.charAt(0).toUpperCase()+t.slice(1)}}function an(e){return new TextEncoder().encode(e).length}var Wk=-(2**31),Kk=2**31-1,Jk=2**32,Zk=Number.MAX_SAFE_INTEGER,Xk=Number.MIN_SAFE_INTEGER;function _d(e){return new zf().inspect(e)}function Zt(e){let t=e.toString().replace("+","");if(t.indexOf(".")>=0)return t;{let n=t.indexOf("e");return n>=0?t.slice(0,n)+".0"+t.slice(n):t+".0"}}var zf=class{#e=new Set;inspect(t){let n=typeof t;if(t===!0)return"True";if(t===!1)return"False";if(t===null)return"//js(null)";if(t===void 0)return"Nil";if(n==="string")return this.#i(t);if(n==="bigint"||Number.isInteger(t))return t.toString();if(n==="number")return Zt(t);if(t instanceof ca)return this.#o(t);if(t instanceof oo)return this.#n(t);if(t instanceof RegExp)return`//js(${t})`;if(t instanceof Date)return`//js(Date("${t.toISOString()}"))`;if(t instanceof globalThis.Error)return`//js(${t.toString()})`;if(t instanceof Function){let s=[];for(let o of Array(t.length).keys())s.push(String.fromCharCode(o+97));return`//fn(${s.join(", ")}) { ... }`}if(this.#e.size===this.#e.add(t).size)return"//js(circular reference)";let r;if(Array.isArray(t))r=`#(${t.map(s=>this.inspect(s)).join(", ")})`;else if(Sa(t))r=this.#t(t);else if(t instanceof _)r=this.#s(t);else if(t instanceof zn)r=this.#r(t);else{if(t instanceof Set)return`//js(Set(${[...t].map(s=>this.inspect(s)).join(", ")}))`;r=this.#a(t)}return this.#e.delete(t),r}#a(t){let n=Object.getPrototypeOf(t)?.constructor?.name||"Object",r=[];for(let i of Object.keys(t))r.push(`${this.inspect(i)}: ${this.inspect(t[i])}`);let s=r.length?" "+r.join(", ")+" ":"";return`//js(${n==="Object"?"":n+" "}{${s}})`}#r(t){let n="dict.from_list([",r=!0;return n=Dr(t,n,(s,o,i)=>(r||(s=s+", "),r=!1,s+"#("+this.inspect(o)+", "+this.inspect(i)+")")),n+"])"}#s(t){let n=Object.keys(t).map(r=>{let s=this.inspect(t[r]);return isNaN(parseInt(r))?`${r}: ${s}`:s}).join(", ");return n?`${t.constructor.name}(${n})`:t.constructor.name}#t(t){if(yf(t))return"[]";let n='charlist.from_string("',r="[",s=t;for(;ur(s);){let o=s.head;s=s.tail,r!=="["&&(r+=", "),r+=this.inspect(o),n&&(Number.isInteger(o)&&o>=32&&o<=126?n+=String.fromCharCode(o):n=null)}return n?n+'")':r+"]"}#i(t){let n='"';for(let r=0;r<t.length;r++){let s=t[r];switch(s){case`
`:n+="\\n";break;case"\r":n+="\\r";break;case"	":n+="\\t";break;case"\f":n+="\\f";break;case"\\":n+="\\\\";break;case'"':n+='\\"';break;default:s<" "||s>"~"&&s<"\xA0"?n+="\\u{"+s.charCodeAt(0).toString(16).toUpperCase().padStart(4,"0")+"}":n+=s}}return n+='"',n}#o(t){return`//utfcodepoint(${String.fromCodePoint(t.value)})`}#n(t){if(t.bitSize===0)return"<<>>";let n="<<";for(let r=0;r<t.byteSize-1;r++)n+=t.byteAt(r).toString(),n+=", ";if(t.byteSize*8===t.bitSize)n+=t.byteAt(t.byteSize-1).toString();else{let r=t.bitSize%8;n+=t.byteAt(t.byteSize-1)>>8-r,n+=`:size(${r})`}return n+=">>",n}};function bd(e,t){if(e instanceof zn){let r=is(e,t);return st(r.isOk()?new g(r[0]):new Jt)}if(e instanceof WeakMap||e instanceof Map){let r={},s=e.get(t,r);return s===r?st(new Jt):st(new g(s))}let n=Number.isInteger(t);if(n&&t>=0&&t<8&&Sa(e)){let r=0;for(let s of e){if(r===t)return st(new g(s));r++}return pt("Indexable")}return n&&Array.isArray(e)||e&&typeof e=="object"||e&&Object.getPrototypeOf(e)===Object.prototype?t in e?st(new g(e[t])):st(new Jt):pt(n?"Indexable":"Dict")}function kd(e,t,n,r,s){if(!(Sa(e)||Array.isArray(e))){let i=wd("List",ls(e),s);return[s,fl([i])]}let o=[];for(let i of e){let f=t(i),[a,u]=f;if(ur(u)){let[l,c]=n(f,r.toString());return[s,c]}o.push(a),r++}return[fl(o),s]}function yd(e){return typeof e=="number"?st(e):pt(0)}function Pd(e){return Number.isInteger(e)?st(e):pt(0)}function Rd(e){return typeof e=="string"?st(e):pt("")}function fl(e){let t=B0(),n=e.length;for(;n--;)t=Qi(e[n],t);return t}function Sa(e){return yf(e)||ur(e)}function r2(e){return rs(e)||O0(e)}function Cd(e,t){return e>t?e:t}function Sd(e,t){return e<t?e:t}function Ld(e,t,n){if(t>=n){let o=Sd(e,t);return Cd(o,n)}else{let o=Sd(e,n);return Cd(o,t)}}function Kf(e){return e>=0?e:0-e}function s2(e){return-1*e}function as(e){return e>=0?Hf(e):0-Hf(s2(e))}function X(e,t){if(e instanceof $){let n=e[0];return new $(t(n))}else return e}function xo(e,t){if(e instanceof $)return e;{let n=e[0];return new y(t(n))}}function R(e,t){if(e instanceof $){let n=e[0];return t(n)}else return e}function go(e,t){return e instanceof $?e[0]:t}function Id(e,t){return e instanceof $?e:new y(t)}var Jf=class extends _{},o2=new Jf;var Zf=class extends _{},_y=new Zf;var Xf=class extends _{},my=new Xf,Yf=class extends _{},wy=new Yf;var Qf=class extends _{},xy=new Qf;var eu=class extends _{},gy=new eu;var tu=class extends _{},vy=new tu;var nu=class extends _{},Ey=new nu;var ru=class extends _{},Cy=new ru;var su=class extends _{},Zy=new su;var ou=class extends _{},eP=new ou;var iu=class extends _{},a2=new iu;var lu=class extends _{},tP=new lu;var au=class extends _{},c2=new au;var cu=class extends _{},fP=new cu;function Bd(e,t,n){return e?t:n()}function hs(e){return e}function fu(e){return JSON.stringify(e)}function Dd(e){return Object.fromEntries(e)}function Fd(e){let t=[];for(;ur(e);)t.push(el(e)),e=Or(e);return t}function jd(e){try{let t=JSON.parse(e);return st(t)}catch(t){return pt(p2(t,e))}}function p2(e,t){return $2(e)?Nd():d2(e,t)}function $2(e){return/((unexpected (end|eof))|(end of data)|(unterminated string)|(json( parse error|\.parse)\: expected '(\:|\}|\])'))/i.test(e.message)}function d2(e,t){let n=[h2,_2,w2,m2];for(let r of n){let s=r(e,t);if(s)return s}return bo("")}function h2(e){let n=/unexpected token '(.)', ".+" is not valid JSON/i.exec(e.message);if(!n)return null;let r=La(n[1]);return bo(r)}function _2(e){let n=/unexpected token (.) in JSON at position (\d+)/i.exec(e.message);if(!n)return null;let r=La(n[1]);return bo(r)}function m2(e,t){let r=/(unexpected character|expected .*) at line (\d+) column (\d+)/i.exec(e.message);if(!r)return null;let s=Number(r[2]),o=Number(r[3]),i=x2(s,o,t),f=La(t[i]);return bo(f)}function w2(e){let n=/unexpected (identifier|token) "(.)"/i.exec(e.message);if(!n)return null;let r=La(n[2]);return bo(r)}function La(e){return"0x"+e.charCodeAt(0).toString(16).toUpperCase()}function x2(e,t,n){if(e===1)return t-1;let r=1,s=0;return n.split("").find((o,i)=>(o===`
`&&(r+=1),r===e?(s=i+t,!0):!1)),s}var uu=class extends _{},g2=new uu,Nd=()=>g2;var pu=class extends _{constructor(t){super(),this[0]=t}},bo=e=>new pu(e);var $u=class extends _{constructor(t){super(),this[0]=t}};function b2(e,t){return R(jd(e),n=>{let r=$r(n,t);return xo(r,s=>new $u(s))})}function qd(e,t){return b2(e,t)}function Ud(e){return fu(e)}function _s(e){return e}function hu(e){return e}function Ia(e){return Dd(e)}function k2(e){return Fd(e)}function Ma(e,t){let r=$e(e,t);return k2(r)}function ul(e){return e.replaceAll(/[><&"']/g,t=>{switch(t){case">":return"&gt;";case"<":return"&lt;";case"'":return"&#39;";case"&":return"&amp;";case'"':return"&quot;";default:return t}})}var U=x,ko=new y(void 0);function jt(e){return d(e,U)}var y2=j0(),P2=D0(),R2=F0();function Aa(e,t){return e.name===t.name?R2:e.name<t.name?P2:y2}var fn=class extends _{constructor(t,n,r){super(),this.kind=t,this.name=n,this.value=r}};var ws=class extends _{constructor(t,n,r){super(),this.kind=t,this.name=n,this.value=r}};var Nt=class extends _{constructor(t,n,r,s,o,i,f,a){super(),this.kind=t,this.name=n,this.handler=r,this.include=s,this.prevent_default=o,this.stop_propagation=i,this.debounce=f,this.throttle=a}};var yo=class extends _{constructor(t,n,r){super(),this.prevent_default=t,this.stop_propagation=n,this.message=r}};var mu=class extends _{constructor(t){super(),this.kind=t}};var wu=0,xu=1,gu=2,bu=0,ku=new mu(bu);var yu=2;function Zd(e,t){return new fn(wu,e,t)}function Xd(e,t){return new ws(xu,e,t)}function Yd(e,t,n,r,s,o,i){return new Nt(gu,e,t,n,r,s,o,i)}function C2(e,t){for(;;){let n=e,r=t;if(n instanceof w)return r;{let s=n.head;if(s instanceof fn){let o=s.name;if(o==="")e=n.tail,t=r;else if(o==="class"){let i=s.value;if(i==="")e=n.tail,t=r;else{let f=n.tail;if(f instanceof w){let a=s;e=f,t=d(a,r)}else{let a=f.head;if(a instanceof fn&&a.name==="class"){let u=s.kind,l=i,c=f.tail,p=a.value,h=l+" "+p,m=new fn(u,"class",h);e=d(m,c),t=r}else{let u=s;e=f,t=d(u,r)}}}}else if(o==="style"){let i=s.value;if(i==="")e=n.tail,t=r;else{let f=n.tail;if(f instanceof w){let a=s;e=f,t=d(a,r)}else{let a=f.head;if(a instanceof fn&&a.name==="style"){let u=s.kind,l=i,c=f.tail,p=a.value,h=l+";"+p,m=new fn(u,"style",h);e=d(m,c),t=r}else{let u=s;e=f,t=d(u,r)}}}}else{let i=s;e=n.tail,t=d(i,r)}}else{let o=s;e=n.tail,t=d(o,r)}}}}function Pu(e){if(e instanceof w)return e;if(e.tail instanceof w)return e;{let n=ka(e,(r,s)=>Aa(s,r));return C2(n,U)}}function K(e,t){return Zd(e,t)}function Qd(e,t){return Xd(e,t)}function e1(e,t){return t?K(e,""):Qd(e,hu(!1))}function z(e){return K("class",e)}function Ba(e){return K("id",e)}function t1(e,t){return e===""||t===""?z(""):K("style",e+":"+t+";")}function n1(e){return K("href",e)}function r1(e){return K("target",e)}function s1(e){return e1("disabled",e)}function o1(e){return K("max",e)}function i1(e){return K("min",e)}function Oa(e){return e1("selected",e)}function l1(e){return K("step",e)}function a1(e){return K("type",e)}function Nr(e){return K("value",e)}var $l=class extends _{constructor(t,n,r){super(),this.synchronous=t,this.before_paint=n,this.after_paint=r}};var Fa=new $l(U,U,U);function It(){return Fa}function Xt(e){let t=n=>{let r=n.dispatch;return e(r)};return new $l(jt(t),Fa.before_paint,Fa.after_paint)}function xs(e){return Rt(e,Fa,(t,n)=>new $l(Rt(n.synchronous,t.synchronous,wa),Rt(n.before_paint,t.before_paint,wa),Rt(n.after_paint,t.after_paint,wa)))}function ot(){return null}function gs(e,t){return e?.get(t)}function Ro(e,t,n){return e?.get(t)??n()}function Jn(e,t){return e&&e.has(t)}function un(e,t,n){return e??=new Map,e.set(t,n),e}function ja(e,t){return e?.delete(t),e}function c1(e,t){return typeof e=="number"&&typeof t=="number"?e===t||e!==e&&t!==t:e===t}function f1(e,t){for(;;){let n=e,r=t;if(n instanceof w)return r instanceof w;if(r instanceof w)return!1;{let s=n.head,o=n.tail,i=r.head,f=r.tail,a=c1(s,i);if(a)e=o,t=f;else return a}}}var pn=class extends _{constructor(t,n,r,s){super(),this.kind=t,this.key=n,this.children=r,this.keyed_children=s}};var $n=class extends _{constructor(t,n,r,s,o,i,f,a,u){super(),this.kind=t,this.key=n,this.namespace=r,this.tag=s,this.attributes=o,this.children=i,this.keyed_children=f,this.self_closing=a,this.void=u}};var Cn=class extends _{constructor(t,n,r){super(),this.kind=t,this.key=n,this.content=r}};var dn=class extends _{constructor(t,n,r,s,o,i){super(),this.kind=t,this.key=n,this.namespace=r,this.tag=s,this.attributes=o,this.inner_html=i}};var Vt=class extends _{constructor(t,n,r,s){super(),this.kind=t,this.key=n,this.mapper=r,this.child=s}};var bs=class extends _{constructor(t,n,r,s){super(),this.kind=t,this.key=n,this.dependencies=r,this.view=s}};var ks=0,Ur=1,To=2,Ru=3,qr=4,Tu=5;function vu(e,t,n){return new pn(ks,e,t,n)}function vo(e,t,n,r,s,o,i,f){return new $n(Ur,e,t,n,Pu(r),s,o,i,f)}function Eo(e,t){return t===""?e==="area"||e==="base"||e==="br"||e==="col"||e==="embed"||e==="hr"||e==="img"||e==="input"||e==="link"||e==="meta"||e==="param"||e==="source"||e==="track"?!0:e==="wbr":!1}function Eu(e,t){return new Cn(To,e,t)}function p1(e,t,n,r,s){return new dn(Ru,e,t,n,Pu(r),s)}function $1(e,t){if(e instanceof Vt){let n=e.mapper;return new Vt(qr,e.key,r=>t(n(r)),e.child)}else return new Vt(qr,e.key,t,e)}function d1(e,t,n){return new bs(Tu,e,t,n)}function Na(e,t){if(t instanceof pn)return new pn(t.kind,e,t.children,t.keyed_children);if(t instanceof $n)return new $n(t.kind,e,t.namespace,t.tag,t.attributes,t.children,t.keyed_children,t.self_closing,t.void);if(t instanceof Cn)return new Cn(t.kind,e,t.content);if(t instanceof dn)return new dn(t.kind,e,t.namespace,t.tag,t.attributes,t.inner_html);if(t instanceof Vt){let n=t.child;return new Vt(t.kind,e,t.mapper,Na(e,n))}else{let n=t.view;return new bs(t.kind,e,t.dependencies,()=>Na(e,n()))}}var Cu=class extends _{},$4=new Cu,Su=class extends _{},d4=new Su,Lu=class extends _{},h4=new Lu,Iu=class extends _{},_4=new Iu,Mu=class extends _{},m4=new Mu;function Et(e,t,n){return vo("","",e,t,n,ot(),!1,Eo(e,""))}function zr(e,t,n,r){return vo("",e,t,n,r,ot(),!1,Eo(t,e))}function ys(e){return Eu("",e)}function Zn(){return Eu("","")}function Au(e,t,n,r){return p1("",e,t,n,r)}function h1(e,t){return d1("",e,t)}function _1(e){return e}function m1(e,t){return $1(e,t)}function rt(e){return ys(e)}function it(e,t){return Et("div",e,t)}function Bu(e,t){return Et("p",e,t)}function w1(e,t){return Et("pre",e,t)}function x1(e,t){return Et("a",e,t)}function g1(e,t){return Et("code",e,t)}function dr(e,t){return Et("span",e,t)}function Ou(e,t){return zr("http://www.w3.org/2000/svg","svg",e,t)}function b1(e){return Et("canvas",e,U)}function Vr(e,t){return Et("button",e,t)}function k1(e){return Et("input",e,U)}function y1(e,t){return Et("label",e,t)}function _l(e,t){return Et("option",e,d(ys(t),x))}function Du(e,t){return Et("select",e,t)}function P1(e,t){return Et("details",e,t)}function R1(e,t){return Et("summary",e,t)}var Ua=class extends _{constructor(t,n,r,s,o){super(),this.index=t,this.path=n,this.removed=r,this.changes=s,this.children=o}};var ju=class extends _{constructor(t,n){super(),this.kind=t,this.content=n}};var Nu=class extends _{constructor(t,n){super(),this.kind=t,this.inner_html=n}};var qu=class extends _{constructor(t,n,r){super(),this.kind=t,this.added=n,this.removed=r}};var Uu=class extends _{constructor(t,n,r){super(),this.kind=t,this.key=n,this.before=r}};var zu=class extends _{constructor(t,n,r){super(),this.kind=t,this.index=n,this.with=r}};var Vu=class extends _{constructor(t,n){super(),this.kind=t,this.index=n}};var Gu=class extends _{constructor(t,n,r){super(),this.kind=t,this.children=n,this.before=r}};var Hu=0,Wu=1,Ku=2,Ju=3,Zu=4,Xu=5,Yu=6;function Ps(e,t,n,r){return new Ua(e,U,t,n,r)}function T1(e){return new ju(Hu,e)}function v1(e){return new Nu(Wu,e)}function Qu(e,t){return new qu(Ku,e,t)}function E1(e,t){return new Uu(Ju,e,t)}function C1(e){return new Vu(Zu,e)}function hr(e,t){return new zu(Xu,e,t)}function ep(e,t){return new Gu(Yu,e,t)}function S1(e,t){return new Ua(t,d(e.index,e.path),e.removed,e.changes,e.children)}var za=class extends _{},B2=new za,Va=class extends _{constructor(t,n){super(),this.key=t,this.parent=n}},Ga=class extends _{constructor(t,n){super(),this.index=t,this.parent=n}},tp=class extends _{constructor(t){super(),this.parent=t}},Wa="\r",Ha="	",np=`
`,rp=B2;function I1(e){if(e instanceof w)return"";{let t=e.tail;return pd(t)}}function sp(e,t,n){for(;;){let r=e,s=t,o=n;if(s instanceof za)return I1(o);if(s instanceof Va){let i=s.key,f=s.parent;e=r,t=f,n=d(Ha,d(i,o))}else if(s instanceof Ga){let i=s.index,f=s.parent,a=d(Ha,d(xe(i),o));e=r,t=f,n=a}else if(r){let i=s.parent;if(o instanceof w)e=r,t=i,n=o;else{let f=o.tail;e=r,t=i,n=d(Wa,f)}}else return I1(o)}}function O2(e){return sp(!0,e,U)}function D2(e,t){for(;;){let n=e,r=t;if(r instanceof w)return!1;{let s=r.head,o=r.tail,i=al(n,s);if(i)return i;e=n,t=o}}}function M1(e,t){return t instanceof w?!1:D2(O2(e),t)}function A1(e){return Pa(e,Wa)}function Gt(e,t,n){return n===""?new Ga(t,e):new Va(n,e)}function Ka(e){return new tp(e)}function op(e,t){return sp(!1,e,d(np,d(t,U)))}function ml(e){return sp(!1,e,U)}var _r=class extends _{constructor(t,n,r,s,o){super(),this.events=t,this.vdoms=n,this.old_vdoms=r,this.dispatched_paths=s,this.next_dispatched_paths=o}},mr=class extends _{constructor(t,n){super(),this.handlers=t,this.children=n}},wl=class extends _{constructor(t,n){super(),this.mapper=t,this.events=n}},ip=class extends _{constructor(t,n,r){super(),this.handlers=t,this.children=n,this.vdoms=r}},Za=class extends _{constructor(t,n){super(),this.path=t,this.handler=n}},Xa=class extends _{constructor(t){super(),this.path=t}};function F2(e,t){return n=>e(t(n))}function F1(){return new mr(ot(),ot())}function j1(){return new _r(F1(),ot(),ot(),U,U)}function N1(e,t,n,r){return un(e,op(t,n),r)}function O1(e,t,n){return Rt(n,e,(r,s)=>{if(s instanceof Nt){let o=s.name,i=s.handler;return N1(r,t,o,i)}else return r})}function Ja(e,t,n,r,s,o){for(;;){let i=e,f=t,a=n,u=r,l=s,c=o,p=l+1;if(c instanceof w)return new ip(i,f,a);{let h=c.head;if(h instanceof pn){let m=c.tail,b=h.key,P=h.children,v=Gt(u,l,b),L=Ja(i,f,a,v,0,P),I=L.handlers,M=L.children,B=L.vdoms;e=I,t=M,n=B,r=u,s=p,o=m}else if(h instanceof $n){let m=c.tail,b=h.key,P=h.attributes,v=h.children,L=Gt(u,l,b),I=O1(i,L,P),M=Ja(I,f,a,L,0,v),B=M.handlers,H=M.children,te=M.vdoms;e=B,t=H,n=te,r=u,s=p,o=m}else if(h instanceof Cn){let m=c.tail;e=i,t=f,n=a,r=u,s=p,o=m}else if(h instanceof dn){let m=c.tail,b=h.key,P=h.attributes,v=Gt(u,l,b);e=O1(i,v,P),t=f,n=a,r=u,s=p,o=m}else if(h instanceof Vt){let m=c.tail,b=h.key,P=h.mapper,v=h.child,L=Gt(u,l,b),I=Ja(ot(),ot(),a,Ka(L),0,jt(v)),M=I.vdoms,B=new mr(I.handlers,I.children),H=new wl(P,B),te=un(f,ml(L),H);e=i,t=te,n=M,r=u,s=p,o=m}else{let m=c.tail,b=h.view,P=b(),v=un(a,b,P),L=l,I=d(P,m);e=i,t=f,n=v,r=u,s=L,o=I}}}}function ap(e,t,n,r,s){let o=e.vdoms,i=t.handlers,f=t.children,a=Ja(i,f,o,n,r,s),u=a.handlers,l=a.children,c=a.vdoms;return[new _r(e.events,c,e.old_vdoms,e.dispatched_paths,e.next_dispatched_paths),new mr(u,l)]}function cp(e,t,n,r,s){let o=jt(s);return ap(e,t,n,r,o)}function q1(e){return new _r(e.events,ot(),e.vdoms,e.next_dispatched_paths,U)}function U1(e){return e.events}function z1(e,t){return new _r(t,e.vdoms,e.old_vdoms,e.dispatched_paths,e.next_dispatched_paths)}function fp(e){return e.vdoms}function V1(e,t,n){return Ro(e.old_vdoms,t,n)}function G1(e,t,n){let r=Ro(e.old_vdoms,t,n),s=un(e.vdoms,n,r);return new _r(e.events,s,e.old_vdoms,e.dispatched_paths,e.next_dispatched_paths)}function H1(e,t,n){let r=un(e.vdoms,t,n);return new _r(e.events,r,e.old_vdoms,e.dispatched_paths,e.next_dispatched_paths)}function W1(e,t,n){return Ro(e.children,t,()=>new wl(n,F1())).events}function K1(e,t,n,r){let s=new wl(n,r),o=un(e.children,t,s);return new mr(e.handlers,o)}function Co(e,t,n,r){let s=N1(e.handlers,t,n,r);return new mr(s,e.children)}function J1(e,t,n){return ja(e,op(t,n))}function Ya(e,t,n){let r=J1(e.handlers,t,n);return new mr(r,e.children)}function D1(e,t,n){return Rt(n,e,(r,s)=>{if(s instanceof Nt){let o=s.name;return J1(r,t,o)}else return r})}function lp(e,t,n,r,s,o){for(;;){let i=e,f=t,a=n,u=r,l=s,c=o,p=l+1;if(c instanceof w)return new mr(i,f);{let h=c.head;if(h instanceof pn){let m=c.tail,b=h.key,P=h.children,v=Gt(u,l,b),L=lp(i,f,a,v,0,P),I=L.handlers,M=L.children;e=I,t=M,n=a,r=u,s=p,o=m}else if(h instanceof $n){let m=c.tail,b=h.key,P=h.attributes,v=h.children,L=Gt(u,l,b),I=D1(i,L,P),M=lp(I,f,a,L,0,v),B=M.handlers,H=M.children;e=B,t=H,n=a,r=u,s=p,o=m}else if(h instanceof Cn){let m=c.tail;e=i,t=f,n=a,r=u,s=p,o=m}else if(h instanceof dn){let m=c.tail,b=h.key,P=h.attributes,v=Gt(u,l,b);e=D1(i,v,P),t=f,n=a,r=u,s=p,o=m}else if(h instanceof Vt){let m=c.tail,b=h.key,P=Gt(u,l,b),v=ja(f,ml(P));e=i,t=v,n=a,r=u,s=p,o=m}else{let m=c.tail,b=h.view;if(Jn(a,b)){let v=gs(a,b),L=d(v,m);e=i,t=f,n=a,r=u,s=l,o=L}else e=i,t=f,n=a,r=u,s=p,o=m}}}}function Qa(e,t,n,r,s){return lp(t.handlers,t.children,e.old_vdoms,n,r,jt(s))}function wr(e,t,n,r,s,o){let i=Qa(e,t,n,r,s);return cp(e,i,n,r,o)}function j2(e,t,n){for(;;){let r=e,s=t,o=n;if(s instanceof w)return ko;{let i=s.tail;if(i instanceof w){let f=s.head;if(Jn(r.handlers,f)){let u=gs(r.handlers,f);return new $(ps(u,l=>new yo(l.prevent_default,l.stop_propagation,o(l.message))))}else return ko}else{let f=s.head,a=i;if(Jn(r.children,f)){let l=gs(r.children,f),c=F2(o,l.mapper);e=l.events,t=a,n=c}else return ko}}}}function Z1(e,t,n,r){let s=A1(t+np+n),o=j2(e.events,s,hs);if(o instanceof $){let i=o[0],f=$r(r,i);if(f instanceof $){let a=f[0];return new Za(t,a)}else return new Xa(t)}else return new Xa(t)}function X1(e,t){let n=d(t.path,e.next_dispatched_paths),r=new _r(e.events,e.vdoms,e.old_vdoms,e.dispatched_paths,n);if(t instanceof Za){let s=t.handler;return[r,new $(s)]}else return[r,ko]}function ec(e,t){return M1(t,e.dispatched_paths)}var tc=class extends _{constructor(t){super(),this.message=t}};var rc=e=>e instanceof tc;var pp=class extends _{constructor(t,n){super(),this.name=t,this.data=n}};var sc=e=>e instanceof pp;var nc=class extends _{},N2=new nc;var oc=e=>e instanceof nc;var ic=class extends _{constructor(t,n,r,s,o){super(),this.name=t,this.init=n,this.update=r,this.view=s,this.config=o}};var lc=class extends _{constructor(t,n,r,s,o,i,f,a,u,l,c,p,h,m){super(),this.open_shadow_root=t,this.adopt_styles=n,this.delegates_focus=r,this.attributes=s,this.properties=o,this.contexts=i,this.is_form_associated=f,this.on_form_autofill=a,this.on_form_reset=u,this.on_form_restore=l,this.on_form_disabled=c,this.on_connect=p,this.on_adopt=h,this.on_disconnect=m}};var Q1=new lc(!0,!0,!1,U,U,U,!1,S,S,S,S,S,S,S);var Xn=(e,t)=>{if(e===t)return!0;if(e==null||t==null)return!1;let n=typeof e;return n!==typeof t||n!=="object"||e.constructor!==t.constructor?!1:Array.isArray(e)?q2(e,t):U2(e,t)},q2=(e,t)=>{let n=e.length;if(n!==t.length)return!1;for(;n--;)if(!Xn(e[n],t[n]))return!1;return!0},U2=(e,t)=>{let n=Object.keys(e),r=n.length;if(Object.keys(t).length!==r)return!1;for(;r--;){let s=n[r];if(!Object.hasOwn(t,s)||!Xn(e[s],t[s]))return!1}return!0};var $p=class extends _{constructor(t,n){super(),this.patch=t,this.cache=n}};var cc=class extends _{constructor(t,n,r){super(),this.patch=t,this.cache=n,this.events=r}},dp=class extends _{constructor(t,n,r){super(),this.added=t,this.removed=n,this.events=r}};function th(e,t,n,r,s,o,i){for(;;){let f=e,a=t,u=n,l=r,c=s,p=o,h=i;if(l instanceof w){if(c instanceof w)return new dp(p,h,u);{let m=c.head;if(m instanceof Nt){let b=m,P=c.tail,v=m.name,L=m.handler,I=Co(u,a,v,L),M=d(b,p);e=f,t=a,n=I,r=l,s=P,o=M,i=h}else{let b=m,P=c.tail,v=d(b,p);e=f,t=a,n=u,r=l,s=P,o=v,i=h}}}else if(c instanceof w){let m=l.head;if(m instanceof Nt){let b=m,P=l.tail,v=m.name,L=Ya(u,a,v),I=d(b,h);e=f,t=a,n=L,r=P,s=c,o=p,i=I}else{let b=m,P=l.tail,v=d(b,h);e=f,t=a,n=u,r=P,s=c,o=p,i=v}}else{let m=l.head,b=l.tail,P=c.head,v=c.tail,L=Aa(m,P);if(L instanceof qt)if(m instanceof Nt){let I=m.name;e=f,t=a,n=Ya(u,a,I),r=b,s=c,o=p,i=d(m,h)}else e=f,t=a,n=u,r=b,s=c,o=p,i=d(m,h);else if(L instanceof Ut)if(m instanceof fn)if(P instanceof fn){let I,M=P.name;M==="value"||M==="checked"||M==="selected"?I=f||m.value!==P.value:I=m.value!==P.value;let B=I,H;B?H=d(P,p):H=p;let te=H;e=f,t=a,n=u,r=b,s=v,o=te,i=h}else if(P instanceof Nt){let I=P.name,M=P.handler;e=f,t=a,n=Co(u,a,I,M),r=b,s=v,o=d(P,p),i=d(m,h)}else e=f,t=a,n=u,r=b,s=v,o=d(P,p),i=d(m,h);else if(m instanceof ws)if(P instanceof ws){let I,M=P.name;M==="scrollLeft"||M==="scrollRight"?I=!0:M==="value"?I=f||!Xn(m.value,P.value):M==="checked"?I=f||!Xn(m.value,P.value):M==="selected"?I=f||!Xn(m.value,P.value):I=!Xn(m.value,P.value);let B=I,H;B?H=d(P,p):H=p;let te=H;e=f,t=a,n=u,r=b,s=v,o=te,i=h}else if(P instanceof Nt){let I=P.name,M=P.handler;e=f,t=a,n=Co(u,a,I,M),r=b,s=v,o=d(P,p),i=d(m,h)}else e=f,t=a,n=u,r=b,s=v,o=d(P,p),i=d(m,h);else if(P instanceof Nt){let I=P.name,M=P.handler,B=m.prevent_default.kind!==P.prevent_default.kind||m.stop_propagation.kind!==P.stop_propagation.kind||m.debounce!==P.debounce||m.throttle!==P.throttle,H;B?H=d(P,p):H=p;let te=H;e=f,t=a,n=Co(u,a,I,M),r=b,s=v,o=te,i=h}else{let I=m.name;e=f,t=a,n=Ya(u,a,I),r=b,s=v,o=d(P,p),i=d(m,h)}else if(P instanceof Nt){let I=P.name,M=P.handler;e=f,t=a,n=Co(u,a,I,M),r=l,s=v,o=d(P,p),i=h}else e=f,t=a,n=u,r=l,s=v,o=d(P,p),i=h}}}function z2(e,t,n,r){return n==="input"&&t===""?ec(e,r):n==="select"&&t===""?ec(e,r):n==="textarea"&&t===""?ec(e,r):!1}function ac(e,t,n,r,s,o,i,f,a,u,l,c,p,h){for(;;){let m=e,b=t,P=n,v=r,L=s,I=o,M=i,B=f,H=a,te=u,ae=l,re=c,we=p,Xe=h;if(m instanceof w)if(P instanceof w){let yt,Lt=Rs();if(te instanceof w)if(ae instanceof w)yt=Ps(H,M,te,ae);else if(!Lt&&ae.tail instanceof w&&M===0){let ce=ae.head;yt=S1(ce,H)}else yt=Ps(H,M,te,ae);else yt=Ps(H,M,te,ae);let ge=yt;return new cc(ge,we,Xe)}else{let yt=ap(we,Xe,re,B,P),Lt=yt[0],ge=yt[1],ce=ep(P,B-I),se=d(ce,te),fe=Ps(H,M,se,ae);return new cc(fe,Lt,ge)}else if(P instanceof w){let yt=m.head,Lt=m.tail;if(yt.key===""||!Jn(L,yt.key)){let ce=Qa(we,Xe,re,B,yt);e=Lt,t=b,n=P,r=v,s=L,o=I,i=M+1,f=B,a=H,u=te,l=ae,c=re,p=we,h=ce}else e=Lt,t=b,n=P,r=v,s=L,o=I,i=M,f=B,a=H,u=te,l=ae,c=re,p=we,h=Xe}else{let yt=m.head,Lt=P.head;if(yt.key!==Lt.key){let ge=m.tail,ce=P.tail,se=Jn(b,Lt.key);if(Jn(v,yt.key))if(se)if(Jn(L,yt.key))e=ge,t=b,n=P,r=v,s=L,o=I-1,i=M,f=B,a=H,u=te,l=ae,c=re,p=we,h=Xe;else{let oe=gs(b,Lt.key),ie=B-I,Y=d(E1(Lt.key,ie),te),pe=un(L,Lt.key,void 0);e=d(oe,m),t=b,n=P,r=v,s=pe,o=I+1,i=M,f=B,a=H,u=Y,l=ae,c=re,p=we,h=Xe}else{let J=B-I,oe=cp(we,Xe,re,B,Lt),ie=oe[0],Y=oe[1],pe=ep(jt(Lt),J),he=d(pe,te);e=m,t=b,n=ce,r=v,s=L,o=I+1,i=M,f=B+1,a=H,u=he,l=ae,c=re,p=ie,h=Y}else if(se){let J=B-I,oe=d(C1(J),te),ie=Qa(we,Xe,re,B,yt);e=ge,t=b,n=P,r=v,s=L,o=I-1,i=M,f=B,a=H,u=oe,l=ae,c=re,p=we,h=ie}else{let J=hr(B-I,Lt),oe=wr(we,Xe,re,B,yt,Lt),ie=oe[0],Y=oe[1];e=ge,t=b,n=ce,r=v,s=L,o=I,i=M,f=B+1,a=H,u=d(J,te),l=ae,c=re,p=ie,h=Y}}else{let ge=m.head;if(ge instanceof pn){let ce=P.head;if(ce instanceof pn){let se=ge,fe=m.tail,J=ce,oe=P.tail,ie=ac(se.children,se.keyed_children,J.children,J.keyed_children,ot(),0,0,0,B,U,U,Gt(re,B,J.key),we,Xe),Y=ie.patch,pe=ie.cache,he=ie.events,ln;Y.changes instanceof w&&Y.children instanceof w&&Y.removed===0?ln=ae:ln=d(Y,ae);let Rn=ln;e=fe,t=b,n=oe,r=v,s=L,o=I,i=M,f=B+1,a=H,u=te,l=Rn,c=re,p=pe,h=he}else{let se=ge,fe=m.tail,J=ce,oe=P.tail,ie=hr(B-I,J),Y=wr(we,Xe,re,B,se,J),pe=Y[0],he=Y[1];e=fe,t=b,n=oe,r=v,s=L,o=I,i=M,f=B+1,a=H,u=d(ie,te),l=ae,c=re,p=pe,h=he}}else if(ge instanceof $n){let ce=P.head;if(ce instanceof $n){let se=ge,fe=ce;if(se.namespace===fe.namespace&&se.tag===fe.tag){let J=m.tail,oe=P.tail,ie=Gt(re,B,fe.key),Y=z2(we,fe.namespace,fe.tag,ie),pe=th(Y,ie,Xe,se.attributes,fe.attributes,U,U),he=pe.added,ln=pe.removed,Rn=pe.events,Br;he instanceof w&&ln instanceof w?Br=U:Br=jt(Qu(he,ln));let fr=Br,ro=ac(se.children,se.keyed_children,fe.children,fe.keyed_children,ot(),0,0,0,B,fr,U,ie,we,Rn),ns=ro.patch,Xi=ro.cache,gf=ro.events,bf;ns.changes instanceof w&&ns.children instanceof w&&ns.removed===0?bf=ae:bf=d(ns,ae);let em=bf;e=J,t=b,n=oe,r=v,s=L,o=I,i=M,f=B+1,a=H,u=te,l=em,c=re,p=Xi,h=gf}else{let J=ge,oe=m.tail,ie=ce,Y=P.tail,pe=hr(B-I,ie),he=wr(we,Xe,re,B,J,ie),ln=he[0],Rn=he[1];e=oe,t=b,n=Y,r=v,s=L,o=I,i=M,f=B+1,a=H,u=d(pe,te),l=ae,c=re,p=ln,h=Rn}}else{let se=ge,fe=m.tail,J=ce,oe=P.tail,ie=hr(B-I,J),Y=wr(we,Xe,re,B,se,J),pe=Y[0],he=Y[1];e=fe,t=b,n=oe,r=v,s=L,o=I,i=M,f=B+1,a=H,u=d(ie,te),l=ae,c=re,p=pe,h=he}}else if(ge instanceof Cn){let ce=P.head;if(ce instanceof Cn){let se=ge,fe=ce;if(se.content===fe.content){let J=m.tail,oe=P.tail;e=J,t=b,n=oe,r=v,s=L,o=I,i=M,f=B+1,a=H,u=te,l=ae,c=re,p=we,h=Xe}else{let J=m.tail,oe=ce,ie=P.tail,Y=Ps(B,0,jt(T1(oe.content)),U);e=J,t=b,n=ie,r=v,s=L,o=I,i=M,f=B+1,a=H,u=te,l=d(Y,ae),c=re,p=we,h=Xe}}else{let se=ge,fe=m.tail,J=ce,oe=P.tail,ie=hr(B-I,J),Y=wr(we,Xe,re,B,se,J),pe=Y[0],he=Y[1];e=fe,t=b,n=oe,r=v,s=L,o=I,i=M,f=B+1,a=H,u=d(ie,te),l=ae,c=re,p=pe,h=he}}else if(ge instanceof dn){let ce=P.head;if(ce instanceof dn){let se=ge,fe=m.tail,J=ce,oe=P.tail,ie=Gt(re,B,J.key),Y=th(!1,ie,Xe,se.attributes,J.attributes,U,U),pe=Y.added,he=Y.removed,ln=Y.events,Rn;pe instanceof w&&he instanceof w?Rn=U:Rn=jt(Qu(pe,he));let Br=Rn,fr;se.inner_html===J.inner_html?fr=Br:fr=d(v1(J.inner_html),Br);let ns=fr,Xi;ns instanceof w?Xi=ae:Xi=d(Ps(B,0,ns,U),ae);let gf=Xi;e=fe,t=b,n=oe,r=v,s=L,o=I,i=M,f=B+1,a=H,u=te,l=gf,c=re,p=we,h=ln}else{let se=ge,fe=m.tail,J=ce,oe=P.tail,ie=hr(B-I,J),Y=wr(we,Xe,re,B,se,J),pe=Y[0],he=Y[1];e=fe,t=b,n=oe,r=v,s=L,o=I,i=M,f=B+1,a=H,u=d(ie,te),l=ae,c=re,p=pe,h=he}}else if(ge instanceof Vt){let ce=P.head;if(ce instanceof Vt){let se=ge,fe=m.tail,J=ce,oe=P.tail,ie=Gt(re,B,J.key),Y=ml(ie),pe=ac(jt(se.child),ot(),jt(J.child),ot(),ot(),0,0,0,B,U,U,Ka(ie),we,W1(Xe,Y,se.mapper)),he=pe.patch,ln=pe.cache,Rn=pe.events,Br=K1(Xe,Y,J.mapper,Rn),fr;he.changes instanceof w&&he.children instanceof w&&he.removed===0?fr=ae:fr=d(he,ae);let ro=fr;e=fe,t=b,n=oe,r=v,s=L,o=I,i=M,f=B+1,a=H,u=te,l=ro,c=re,p=ln,h=Br}else{let se=ge,fe=m.tail,J=ce,oe=P.tail,ie=hr(B-I,J),Y=wr(we,Xe,re,B,se,J),pe=Y[0],he=Y[1];e=fe,t=b,n=oe,r=v,s=L,o=I,i=M,f=B+1,a=H,u=d(ie,te),l=ae,c=re,p=pe,h=he}}else{let ce=P.head;if(ce instanceof bs){let se=ge,fe=m.tail,J=ce,oe=P.tail;if(f1(se.dependencies,J.dependencies)){let Y=G1(we,se.view,J.view);e=fe,t=b,n=oe,r=v,s=L,o=I,i=M,f=B+1,a=H,u=te,l=ae,c=re,p=Y,h=Xe}else{let Y=V1(we,se.view,se.view),pe=J.view(),he=H1(we,J.view,pe);e=d(Y,fe),t=b,n=d(pe,oe),r=v,s=L,o=I,i=M,f=B,a=H,u=te,l=ae,c=re,p=he,h=Xe}}else{let se=ge,fe=m.tail,J=ce,oe=P.tail,ie=hr(B-I,J),Y=wr(we,Xe,re,B,se,J),pe=Y[0],he=Y[1];e=fe,t=b,n=oe,r=v,s=L,o=I,i=M,f=B+1,a=H,u=d(ie,te),l=ae,c=re,p=pe,h=he}}}}}}function hp(e,t,n){let r=q1(e),s=ac(jt(t),ot(),jt(n),ot(),ot(),0,0,0,0,U,U,rp,r,U1(r)),o=s.patch,i=s.cache,f=s.events;return new $p(o,z1(i,f))}var hn=(e,t)=>{if(Array.isArray(e))for(let n=0;n<e.length;n++)t(e[n]);else if(e)for(e;Or(e);e=Or(e))t(el(e))},_p=(e,t)=>Or(e)?Or(t)?at(e,t):e:t;var fc="http://www.w3.org/1999/xhtml";var nh=!!globalThis.HTMLElement?.prototype?.moveBefore;var G2=globalThis.setTimeout,mp=globalThis.clearTimeout,H2=(e,t)=>globalThis.document.createElementNS(e,t),rh=e=>globalThis.document.createTextNode(e),sh=e=>globalThis.document.createComment(e),W2=()=>globalThis.document.createDocumentFragment(),Gr=(e,t,n)=>e.insertBefore(t,n),oh=nh?(e,t,n)=>e.moveBefore(t,n):Gr,ih=(e,t)=>e.removeChild(t),K2=(e,t)=>e.getAttribute(t),lh=(e,t,n)=>e.setAttribute(t,n),J2=(e,t)=>e.removeAttribute(t),Z2=(e,t,n,r)=>e.addEventListener(t,n,r),ah=(e,t,n)=>e.removeEventListener(t,n),X2=(e,t)=>e.innerHTML=t,Y2=(e,t)=>e.data=t,_n=Symbol("lustre"),xp=class{constructor(t,n,r,s){this.kind=t,this.key=s,this.parent=n,this.children=[],this.node=r,this.endNode=null,this.handlers=new Map,this.throttles=new Map,this.debouncers=new Map}get isVirtual(){return this.kind===ks||this.kind===qr}get parentNode(){return this.isVirtual?this.node.parentNode:this.node}};var mn=(e,t,n,r,s)=>{let o=new xp(e,t,n,s);return n[_n]=o,t?.children.splice(r,0,o),o},Q2=e=>{let t="";for(let n=e[_n];n.parent;n=n.parent){let r=n.parent&&n.parent.kind===qr?Wa:Ha;if(n.key)t=`${r}${n.key}${t}`;else{let s=n.parent.children.indexOf(n);t=`${r}${s}${t}`}}return t.slice(1)},uc=class{#e=null;#a;#r;#s=!1;constructor(t,n,r,{debug:s=!1}={}){this.#e=t,this.#a=n,this.#r=r,this.#s=s}mount(t){mn(Ur,null,this.#e,0,null),this.#_(this.#e,null,this.#e[_n],0,t)}push(t,n=null){this.#t=n,this.#i.push({node:this.#e[_n],patch:t}),this.#o()}#t;#i=[];#o(){let t=this.#i;for(;t.length;){let{node:n,patch:r}=t.pop(),{path:s,changes:o,removed:i,children:f}=r;hn(s,u=>{n=n.children[u]});let{children:a}=n;hn(o,u=>this.#n(n,u)),i&&this.#f(n,a.length-i,i),hn(f,u=>{let l=a[u.index|0];this.#i.push({node:l,patch:u})})}}#n(t,n){switch(n.kind){case Hu:this.#R(t,n);break;case Wu:this.#b(t,n);break;case Ku:this.#h(t,n);break;case Ju:this.#c(t,n);break;case Zu:this.#w(t,n);break;case Xu:this.#$(t,n);break;case Yu:this.#p(t,n);break}}#p(t,{children:n,before:r}){let s=W2(),o=this.#l(t,r);this.#g(s,null,t,r|0,n),Gr(t.parentNode,s,o)}#$(t,{index:n,with:r}){this.#f(t,n|0,1);let s=this.#l(t,n);this.#_(t.parentNode,s,t,n|0,r)}#l(t,n){n=n|0;let{children:r}=t,s=r.length;if(n<s)return r[n].node;if(t.endNode)return t.endNode;if(!t.isVirtual)return null;for(;t.isVirtual&&t.children.length;){if(t.endNode)return t.endNode.nextSibling;t=t.children[t.children.length-1]}return t.node.nextSibling}#c(t,{key:n,before:r}){r=r|0;let{children:s,parentNode:o}=t,i=s[r].node,f=s[r];for(let a=r+1;a<s.length;++a){let u=s[a];if(s[a]=f,f=u,u.key===n){s[r]=u;break}}this.#m(o,f,i)}#u(t,n,r){for(let s=0;s<n.length;++s)this.#m(t,n[s],r)}#m(t,n,r){oh(t,n.node,r),n.isVirtual&&this.#u(t,n.children,r),n.endNode&&oh(t,n.endNode,r)}#w(t,{index:n}){this.#f(t,n,1)}#f(t,n,r){let{children:s,parentNode:o}=t,i=s.splice(n,r);for(let f=0;f<i.length;++f){let a=i[f],{node:u,endNode:l,isVirtual:c,children:p}=a;ih(o,u),l&&ih(o,l),this.#d(a),c&&i.push(...p)}}#d(t){let{debouncers:n,children:r}=t;for(let{timeout:s}of n.values())s&&mp(s);n.clear(),hn(r,s=>this.#d(s))}#h({node:t,handlers:n,throttles:r,debouncers:s},{added:o,removed:i}){hn(i,({name:f})=>{n.delete(f)?(ah(t,f,wp),this.#x(r,f,0),this.#x(s,f,0)):(J2(t,f),fh[f]?.removed?.(t,f))}),hn(o,f=>this.#P(t,f))}#R({node:t},{content:n}){Y2(t,n??"")}#b({node:t},{inner_html:n}){X2(t,n??"")}#g(t,n,r,s,o){hn(o,i=>this.#_(t,n,r,s++,i))}#_(t,n,r,s,o){switch(o.kind){case Ur:{let i=this.#k(r,s,o);this.#g(i,null,i[_n],0,o.children),Gr(t,i,n);break}case To:{let i=this.#T(r,s,o);Gr(t,i,n);break}case ks:{let i="lustre:fragment",f=this.#y(i,r,s,o);Gr(t,f,n),this.#g(t,n,f[_n],0,o.children),this.#s&&(f[_n].endNode=sh(` /${i} `),Gr(t,f[_n].endNode,n));break}case Ru:{let i=this.#k(r,s,o);this.#b({node:i},o),Gr(t,i,n);break}case qr:{let i=this.#y("lustre:map",r,s,o);Gr(t,i,n),this.#_(t,n,i[_n],0,o.child);break}case Tu:{let i=this.#t?.get(o.view)??o.view();this.#_(t,n,r,s,i);break}}}#k(t,n,{kind:r,key:s,tag:o,namespace:i,attributes:f}){let a=H2(i||fc,o);return mn(r,t,a,n,s),this.#s&&s&&lh(a,"data-lustre-key",s),hn(f,u=>this.#P(a,u)),a}#T(t,n,{kind:r,key:s,content:o}){let i=rh(o??"");return mn(r,t,i,n,s),i}#y(t,n,r,{kind:s,key:o}){let i=this.#s?sh(ew(t,o)):rh("");return mn(s,n,i,r,o),i}#P(t,n){let{debouncers:r,handlers:s,throttles:o}=t[_n],{kind:i,name:f,value:a,prevent_default:u,debounce:l,throttle:c}=n;switch(i){case wu:{let p=a??"";if(f==="virtual:defaultValue"){t.defaultValue=p;return}else if(f==="virtual:defaultChecked"){t.defaultChecked=!0;return}else if(f==="virtual:defaultSelected"){t.defaultSelected=!0;return}p!==K2(t,f)&&lh(t,f,p),fh[f]?.added?.(t,p);break}case xu:t[f]=a;break;case gu:{s.has(f)&&ah(t,f,wp);let p=u.kind===bu;Z2(t,f,wp,{passive:p}),this.#x(o,f,c),this.#x(r,f,l),s.set(f,h=>this.#v(n,h));break}}}#x(t,n,r){let s=t.get(n);if(r>0)s?s.delay=r:t.set(n,{delay:r});else if(s){let{timeout:o}=s;o&&mp(o),t.delete(n)}}#v(t,n){let{currentTarget:r,type:s}=n,{debouncers:o,throttles:i}=r[_n],f=Q2(r),{prevent_default:a,stop_propagation:u,include:l}=t;a.kind===yu&&n.preventDefault(),u.kind===yu&&n.stopPropagation(),s==="submit"&&(n.detail??={},n.detail.formData=[...new FormData(n.target,n.submitter).entries()]);let c=this.#a(n,f,s,l),p=i.get(s);if(p){let m=Date.now(),b=p.last||0;m>b+p.delay&&(p.last=m,p.lastEvent=n,this.#r(n,c))}let h=o.get(s);h&&(mp(h.timeout),h.timeout=G2(()=>{n!==i.get(s)?.lastEvent&&this.#r(n,c)},h.delay)),!p&&!h&&this.#r(n,c)}},ew=(e,t)=>t?` ${e} key="${ul(t)}" `:` ${e} `,wp=e=>{let{currentTarget:t,type:n}=e;t[_n].handlers.get(n)(e)},ch=e=>({added(t){t[e]=!0},removed(t){t[e]=!1}}),tw=e=>({added(t,n){t[e]=n}}),fh={checked:ch("checked"),selected:ch("selected"),value:tw("value"),autofocus:{added(e){queueMicrotask(()=>{e.focus?.()})}},autoplay:{added(e){try{e.play?.()}catch(t){console.error(t)}}}};function nw(e,t,n){for(;;){let r=e,s=t,o=n;if(r instanceof w)return[s,E(o)];{let i=r.tail,f=r.head[0],a=r.head[1],u=Na(f,a),l;f===""?l=s:l=un(s,f,u);let c=l,p=d(u,o);e=i,t=c,n=p}}}function gp(e){return nw(e,ot(),U)}function bp(e,t,n){let r=gp(n),s=r[0],o=r[1];return vo("","",e,t,o,s,!1,Eo(e,""))}function uh(e,t,n,r){let s=gp(r),o=s[0],i=s[1];return vo("",e,t,n,i,o,!1,Eo(t,e))}function kp(e){let t=gp(e),n=t[0],r=t[1];return vu("",r,n)}function ph(e,t){return bp("div",e,t)}var dh=e=>{let t=mn(Ur,null,e,0,null),{children:n}=yp(t,e,e.firstChild);if(n.length>1){let s=mn(Ur,null,e,0,null);return t.kind=ks,t.node=globalThis.document.createTextNode(""),t.parent=s,s.children.push(t),e.insertBefore(t.node,e.firstChild),kp(So(n))}if(n.length===1)return n[0][1];let r=globalThis.document.createTextNode("");return mn(To,t,r,0,null),e.insertBefore(r,e.firstChild),Zn()},hh=(e,t,n,r)=>{if(n.nodeType===8){let s=n.data.trim();return s.startsWith("lustre:fragment")?aw(e,t,n,r):s.startsWith("lustre:map")?cw(e,t,n,r):s.startsWith("lustre:memo")?fw(e,t,n,r):null}return n.nodeType===1?iw(e,n,r):n.nodeType===3?lw(e,n,r):null},iw=(e,t,n)=>{let r=t.getAttribute("data-lustre-key")??"";r&&t.removeAttribute("data-lustre-key");let s=mn(Ur,e,t,n,r),o=t.localName,i=t.namespaceURI,f=!i||i===fc;f&&pw.includes(o)&&$w(o,t);let a=uw(t),{children:u}=yp(s,t,t.firstChild),l=f?bp(o,a,So(u)):uh(i,o,a,So(u));return xl(r,l,t.nextSibling)},yp=(e,t,n)=>{let r=[];for(;n&&(n.nodeType!==8||n.data.trim()!=="/lustre:fragment");){let s=hh(e,t,n,r.length);s?(r.push([s.key,s.vnode]),n=s.next):n=n.nextSibling}return{children:r,end:n}},lw=(e,t,n)=>(mn(To,e,t,n,null),xl("",ys(t.data),t.nextSibling)),aw=(e,t,n,r)=>{let s=Pp(n.data),o=mn(ks,e,n,r,s),{children:i,end:f}=yp(o,t,n.nextSibling);o.endNode=f;let a=kp(So(i));return xl(s,a,f?.nextSibling)},cw=(e,t,n,r)=>{let s=Pp(n.data),o=mn(qr,e,n,r,s),i=_h(o,t,n,0);if(!i)return null;let f=m1(i.vnode,a=>a);return xl(s,f,i.next)},fw=(e,t,n,r)=>{let s=Pp(n.data),o=_h(e,t,n,r);if(!o)return null;t.removeChild(n);let i=h1(So([_1({})]),()=>o.vnode);return xl(s,i,o.next)},_h=(e,t,n,r)=>{for(;;){if(n=n.nextSibling,!n)return null;let s=hh(e,t,n,r);if(s)return s}},xl=(e,t,n)=>({key:e,vnode:t,next:n}),uw=e=>{let t=[];for(let n=0;n<e.attributes.length;n++){let r=e.attributes[n];r.name!=="xmlns"&&t.push(K(r.localName,r.value))}return So(t)},pw=["input","select","textarea"],$w=(e,t)=>{let n=t.value,r=t.checked;e==="input"&&t.type==="checkbox"&&!r||e==="input"&&t.type==="radio"&&!r||t.type!=="checkbox"&&t.type!=="radio"&&!n||queueMicrotask(()=>{t.value=n,t.checked=r,t.dispatchEvent(new Event("input",{bubbles:!0})),t.dispatchEvent(new Event("change",{bubbles:!0})),globalThis.document.activeElement!==t&&t.dispatchEvent(new Event("blur",{bubbles:!0}))})},Pp=e=>{let t=e.match(/key="([^"]*)"/);return t?dw(t[1]):""},dw=e=>e.replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&amp;/g,"&").replace(/&#39;/g,"'"),So=e=>e.reduceRight((t,n)=>Qi(n,t),U);var Rs=()=>!!globalThis.document;var gl=class{constructor(t,[n,r],s,o,i){this.root=t,this.#e=n,this.#a=s,this.#r=o,this.root.addEventListener("context-request",u=>{if(!(u.context&&u.callback)||!this.#o.has(u.context))return;u.stopImmediatePropagation();let l=this.#o.get(u.context);if(u.subscribe){let c=()=>{l.subscribers=l.subscribers.filter(p=>p!==u.callback)};l.subscribers.push([u.callback,c]),u.callback(l.value,c)}else u.callback(l.value)});let f=(u,l,c)=>Z1(this.#t,l,c,u),a=(u,l)=>{let[c,p]=X1(this.#t,l);if(this.#t=c,rs(p)){let h=tl(p);h.stop_propagation&&u.stopPropagation(),h.prevent_default&&u.preventDefault(),this.dispatch(h.message,!1)}};this.#i=new uc(this.root,f,a,i),this.#s=dh(this.root),this.#t=j1(),this.#f(r),this.#h()}root=null;dispatch(t,n=!1){if(this.#p)this.#$.push(t);else{let[r,s]=this.#r(this.#e,t);this.#e=r,this.#w(n),this.#f(s)}}emit(t,n){(this.root.host??this.root).dispatchEvent(new Tp(t,n))}provide(t,n){if(!this.#o.has(t))this.#o.set(t,{value:n,subscribers:[]});else{let r=this.#o.get(t);if(Xn(r.value,n))return;r.value=n;for(let s=r.subscribers.length-1;s>=0;s--){let[o,i]=r.subscribers[s];if(!o){r.subscribers.splice(s,1);continue}o(n,i)}}}subscribe(t,n){if(!t)return;this.#n.get(t)?.(),(this.root.host??this.root).dispatchEvent(new Rp(t,(s,o)=>{let i=this.#n.get(t);i!==o&&i?.();let f=$r(s,n);this.#n.set(t,o),rs(f)&&this.dispatch(tl(f),!0)},!0))}unsubscribe(t){let n=this.#n.get(t);n&&(n(),this.#n.delete(t))}unsubscribeAll(){for(let[t,n]of this.#n)n?.();this.#n.clear()}#e;#a;#r;#s;#t;#i;#o=new Map;#n=new Map;#p=!1;#$=[];#l=U;#c=U;#u=null;#m={dispatch:t=>this.dispatch(t),emit:(t,n)=>this.emit(t,n),select:()=>{},root:()=>this.root,provide:(t,n)=>this.provide(t,n),subscribe:(t,n)=>this.subscribe(t,n),unsubscribe:t=>this.unsubscribe(t)};#w(t=!1){this.#u||(t?(this.#u="sync",queueMicrotask(()=>this.#h())):this.#u=window.requestAnimationFrame(()=>this.#h()))}#f(t){this.#p=!0;let n=!1;for(;hn(t.synchronous,s=>s(this.#m)),this.#l=_p(this.#l,t.before_paint),this.#c=_p(this.#c,t.after_paint),!!this.#$.length;){let r=this.#$.shift();[this.#e,t]=this.#r(this.#e,r),n=!0}return this.#p=!1,n}#d(t){this.#f(t)&&this.#w(!0)}#h(){this.#u=null;let t=this.#a(this.#e),{patch:n,cache:r}=hp(this.#t,this.#s,t);if(this.#t=r,this.#s=t,this.#i.push(n,fp(r)),ur(this.#l)){let s=mh(this.#l);this.#l=U,queueMicrotask(()=>this.#d(s))}if(ur(this.#c)){let s=mh(this.#c);this.#c=U,window.requestAnimationFrame(()=>this.#d(s))}}};function mh(e){return{synchronous:e,after_paint:U,before_paint:U}}var Rp=class extends Event{constructor(t,n,r){super("context-request",{bubbles:!0,composed:!0}),this.context=t,this.callback=n,this.subscribe=r}},Tp=class extends CustomEvent{isLustreEvent=!0;constructor(t,n){super(t,{detail:n,bubbles:!0,composed:!0})}};var Ep=class{#e;constructor(t,[n,r],s,o){this.#e=new gl(t,[n,r],o,s)}send(t){rc(t)?this.dispatch(t.message,!1):sc(t)?this.emit(t.name,t.data):oc(t)}dispatch(t){this.#e.dispatch(t)}emit(t,n){this.#e.emit(t,n)}},wh=({init:e,update:t,view:n},r,s)=>{if(!Rs())return pt(vp());let o=r instanceof HTMLElement?r:globalThis.document.querySelector(r);return o?st(new Ep(o,e(s),t,n)):pt(xh(r))};var Cp=class extends _{constructor(t){super(),this.selector=t}},xh=e=>new Cp(e);var Sp=class extends _{},gh=new Sp,vp=()=>gh;function bh(e,t,n){return new ic(S,e,t,n,Q1)}function kh(e,t,n){return Bd(!Rs(),new y(gh),()=>wh(e,t,n))}var bl="http://www.w3.org/2000/svg";function Lp(e){return zr(bl,"circle",e,U)}function Ip(e){return zr(bl,"rect",e,U)}function pc(e,t){return zr(bl,"g",e,t)}function yh(e,t){return zr(bl,"title",e,t)}function Mp(e){return zr(bl,"path",e,U)}function Ap(e,t){return Yd(e,ps(t,n=>new yo(!1,!1,n)),U,ku,ku,0,0)}function xr(e){return Ap("click",$s(e))}function Ph(e){return Ap("input",Ca(d("target",d("value",x)),jr,t=>$s(e(t))))}function Bp(e){return Ap("change",Ca(d("target",d("value",x)),jr,t=>$s(e(t))))}var kl=class extends _{constructor(t){super(),this.name=t}};var wn=class extends _{constructor(t){super(),this.message=t}};var $c=class extends _{},Th=new $c;var dc=class extends _{},vh=new dc;var hc=class extends _{},Eh=new hc;var _c=class extends _{},Ch=new _c;var Hr=class extends _{constructor(t,n){super(),this.name=t,this.num_args=n}};var Q=class extends _{constructor(t){super(),this.message=t}};var Op=class extends _{constructor(t){super(),this.expr=t}};var mc=class extends _{constructor(t,n){super(),this.error=t,this.line=n}};function Sh(e,t){return e instanceof mc?e:new mc(e,t)}function Dp(e){return" on line "+xe(e)}function Fp(e){if(e instanceof kl)return"unknown variable: "+e.name;if(e instanceof wn)return"type error: "+e.message;if(e instanceof $c)return"no case pattern matched the value";if(e instanceof dc)return"recursion too deep (missing base case?)";if(e instanceof hc)return"too many steps (drawing too complex, or infinite loop?)";if(e instanceof _c)return"too many paths in the drawing";if(e instanceof Hr){let t=e.name,n=e.num_args;return"no function "+t+" that takes "+xe(n)+" argument(s)"}else{if(e instanceof Q)return"bad drawing: "+e.message;if(e instanceof Op)return"not yet implemented: "+e.expr;{let t=e.error,n=e.line;return Fp(t)+Dp(n)}}}var Lh={},Np=0;function gr(e){if(Np+=Math.max(e,0),Np>25e4)throw Lh}function Ih(e,t,n){Np=0;try{return e()}catch(r){if(r===Lh)return t;if(r instanceof RangeError||r?.name==="InternalError")return n;throw r}}var Mh=1e5;function Ah(e){return Ih(e,new y(Eh),new y(vh))}function Up(){return new Map}function wc(e,t){return e.has(t)?new $(e.get(t)):new y(void 0)}function yl(e,t,n){e.set(t,n)}var Ht=class extends _{constructor(t){super(),this[0]=t}};var ne=class extends _{constructor(t){super(),this[0]=t}};var et=class extends _{constructor(t){super(),this[0]=t}};var Mt=class extends _{constructor(t,n){super(),this.tag=t,this.fields=n}};var xn=class extends _{constructor(t){super(),this[0]=t}};var Ts=class extends _{constructor(t,n){super(),this.bindings=t,this.parent=n}};var xc=class extends _{constructor(t){super(),this.bindings=t}};var Wr=class extends _{constructor(t,n,r){super(),this.name=t,this.num_args=n,this.run=r}};var Lo=class extends _{constructor(t,n,r,s){super(),this.name=t,this.params=n,this.body=r,this.env=s}};var Sn=class extends _{constructor(t){super(),this[0]=t}};var vs=class extends _{constructor(t){super(),this[0]=t}};var Pl=class extends _{constructor(t){super(),this[0]=t}};var Io=class extends _{constructor(t,n){super(),this.elems=t,this.rest=n}};var br=class extends _{constructor(t,n){super(),this.fn_expr=t,this.operands=n}};var Es=class extends _{constructor(t,n){super(),this.params=t,this.body=n}};var Mo=class extends _{constructor(t,n){super(),this.subject=t,this.arms=n}};var Rl=class extends _{constructor(t,n,r){super(),this.name=t,this.value=n,this.body=r}};var Ao=class extends _{constructor(t,n){super(),this.record=t,this.field=n}};var Cs=class extends _{constructor(t,n){super(),this.line=t,this.expr=n}};var Ss=class extends _{constructor(t){super(),this[0]=t}};var Tl=class extends _{constructor(t){super(),this[0]=t}};var gc=class extends _{},Oh=new gc;var Ls=class extends _{constructor(t){super(),this[0]=t}};var vl=class extends _{constructor(t,n){super(),this.elems=t,this.rest=n}};var Bo=qn([["Point",d("x",d("y",x))],["Line",d("start",d("end",x))],["Path",d("shape",d("start",d("end",d("thickness",x))))],["Circle",d("center",d("radius",x))],["Arc",d("center",d("radius",d("from",d("to",x))))],["Polygon",d("points",x)],["Bezier",d("start",d("control1",d("control2",d("end",x))))],["Colored",d("shape",d("color",x))],["Eased",d("shape",d("easing",x))],["Rgb",d("r",d("g",d("b",x)))],["Hsl",d("h",d("s",d("l",x)))],["Linear",x],["EaseIn",x],["EaseOut",x],["EaseInOut",x],["Bounce",x]]);function Dh(e){return e instanceof et?"a list":e instanceof Mt?"a "+e.tag+" record":e instanceof xn?"the function "+e[0].name:dd(e)}function bw(e,t){if(e instanceof Mt){let n=e.tag,r=e.fields,s=go(fs(Bo,n),x),o=fs(ba(s,r),t);return o instanceof $?o:new y(new wn("a "+n+" has no ."+t))}else return new y(new wn("."+t+" expects a record, got "+Dh(e)))}function Bh(e,t){if(e instanceof Ts){let n=e.bindings,r=e.parent;return new Ts(Z0(n,Fr(t)),r)}else return e}function Fh(e,t,n){if(e instanceof w)if(t instanceof g){let r=t[0];return new $(d([r,new et(n)],x))}else return n instanceof w?new $(x):new y(void 0);else{if(n instanceof w)return new y(void 0);{let r=e.head,s=e.tail,o=n.head,i=n.tail,f=jh(r,o),a=Fh(s,t,i);if(f instanceof $&&a instanceof $){let u=f[0],l=a[0];return new $(at(u,l))}else return new y(void 0)}}}function jh(e,t){if(e instanceof Ss)if(t instanceof Ht){let n=e[0],r=t[0];return n===r?new $(x):new y(void 0)}else return new y(void 0);else if(e instanceof Tl)if(t instanceof ne){let n=e[0],r=t[0];return n===r?new $(x):new y(void 0)}else return new y(void 0);else{if(e instanceof gc)return new $(x);if(e instanceof Ls){let n=e[0];return new $(d([n,t],x))}else if(t instanceof et){let n=e.elems,r=e.rest,s=t[0];return Fh(n,r,s)}else return new y(void 0)}}function kw(e,t){for(;;){let n=e,r=t;if(r instanceof w)return new y(void 0);{let s=r.tail,o=r.head[0],i=r.head[1],f=jh(o,n);if(f instanceof $){let a=f[0];return new $([a,i])}else e=n,t=s}}}function yw(e,t,n){return new wn(e+" takes "+xe(t)+" argument(s) but was given "+xe(n))}function Pw(e){if(e instanceof Wr)return e.num_args;{let t=e.params;return ft(t)}}function Rw(e,t){for(;;){let n=e,r=t;if(n instanceof Ts){let s=n.bindings,o=n.parent,i=is(s,r);if(i instanceof $)return i;e=o,t=r}else{let s=n.bindings,o=wc(s,r);return o instanceof $?o:new y(new kl(r))}}}function bc(e,t){if(gr(1),e instanceof xn){let n=e[0],r=Pw(n);if(ft(t)===r)if(n instanceof Wr){let o=n.run;return o(t)}else{let o=n.params,i=n.body,f=n.env;return Yn(i,new Ts(Fr(ba(o,t)),f))}else return new y(yw(n.name,r,ft(t)))}else return new y(new wn("calling a value that is not a function"))}function Tw(e,t,n){let r=Pt(e,s=>Yn(s,n));if(r instanceof $)if(t instanceof g){let s=r[0],o=t[0],i=Yn(o,n);if(i instanceof $){let f=i[0];if(f instanceof et){let a=f[0];return new $(new et(at(s,a)))}else{let a=f;return new y(new wn("`..` expects a list, got "+Dh(a)))}}else return i}else{let s=r[0];return new $(new et(s))}else return r}function Yn(e,t){for(;;){let n=e,r=t;if(gr(1),n instanceof Sn){let s=n[0];return Rw(r,s)}else if(n instanceof vs){let s=n[0];return new $(new Ht(s))}else if(n instanceof Pl){let s=n[0];return new $(new ne(s))}else if(n instanceof Io){let s=n.elems,o=n.rest;return Tw(s,o,r)}else if(n instanceof br){let s=n.fn_expr,o=n.operands,i=Yn(s,r);if(i instanceof $){let f=i[0],a=Pt(o,u=>Yn(u,r));if(a instanceof $){let u=a[0];return bc(f,u)}else return a}else return i}else if(n instanceof Es){let s=n.params,o=n.body;return new $(new xn(new Lo("lambda",s,o,r)))}else if(n instanceof Mo){let s=n.subject,o=n.arms,i=Yn(s,r);if(i instanceof $){let f=i[0],a=kw(f,o);if(a instanceof $){let u=a[0][0];e=a[0][1],t=Bh(r,u)}else return new y(Th)}else return i}else if(n instanceof Rl){let s=n.name,o=n.value,i=n.body,f=Yn(o,r);if(f instanceof $){let a=f[0];e=i,t=Bh(r,d([s,a],x))}else return f}else if(n instanceof Ao){let s=n.record,o=n.field,i=Yn(s,r);if(i instanceof $){let f=i[0];return bw(f,o)}else return i}else{let s=n.line,o=n.expr;return xo(Yn(o,r),i=>Sh(i,s))}}}function Nh(e,t,n){return Ah(()=>{let r=wc(n,e);if(r instanceof $){let s=r[0];if(s instanceof xn){let o=s[0];if(o instanceof Lo){let i=o.params,f=o.body,a=o.env;return ft(i)===ft(t)?Yn(f,new Ts(Fr(ba(i,t)),a)):new y(new Hr(e,ft(t)))}else return new y(new Hr(e,ft(t)))}else return new y(new Hr(e,ft(t)))}else return new y(new Hr(e,ft(t)))})}function kc(e){return Math.sin(e*Math.PI/180)}function yc(e){return Math.cos(e*Math.PI/180)}function q(e,t){return new y(new wn(e+" expects "+t))}function Wt(e,t,n){return[e,new xn(new Wr(e,t,n))]}function vw(){return d(Wt("list.map",2,e=>{if(e instanceof w)return q("list.map","a list and a function");{let t=e.tail;if(t instanceof w)return q("list.map","a list and a function");if(t.tail instanceof w){let n=e.head;if(n instanceof et){let r=t.head,s=n[0];return X(Pt(s,o=>bc(r,d(o,x))),o=>new et(o))}else return q("list.map","a list and a function")}else return q("list.map","a list and a function")}}),d(Wt("list.filter",2,e=>{if(e instanceof w)return q("list.filter","a list and a function");{let t=e.tail;if(t instanceof w)return q("list.filter","a list and a function");if(t.tail instanceof w){let n=e.head;if(n instanceof et){let r=t.head,s=n[0];return X(xa(s,x,(o,i)=>{let f=bc(r,d(i,x));if(f instanceof $){let a=f[0];return a instanceof Ht?a[0]?new $(d(i,o)):new $(o):new y(new wn("list.filter's function must return True or False"))}else return f}),o=>new et(E(o)))}else return q("list.filter","a list and a function")}else return q("list.filter","a list and a function")}}),d(Wt("list.append",2,e=>{if(e instanceof w)return q("list.append","two lists");{let t=e.tail;if(t instanceof w)return q("list.append","two lists");if(t.tail instanceof w){let n=e.head;if(n instanceof et){let r=t.head;if(r instanceof et){let s=n[0],o=r[0];return gr(ft(s)),new $(new et(at(s,o)))}else return q("list.append","two lists")}else return q("list.append","two lists")}else return q("list.append","two lists")}}),d(Wt("list.length",1,e=>{if(e instanceof w)return q("list.length","a list");if(e.tail instanceof w){let t=e.head;if(t instanceof et){let n=t[0],r=ft(n);return gr(r),new $(new ne(r))}else return q("list.length","a list")}else return q("list.length","a list")}),d(Wt("list.flatten",1,e=>{if(e instanceof w)return q("list.flatten","a list of lists");if(e.tail instanceof w){let t=e.head;if(t instanceof et){let n=t[0];return R(Pt(n,r=>{if(r instanceof et){let s=r[0];return new $(s)}else return q("list.flatten","a list")}),r=>{let s=Rt(r,0,(o,i)=>o+ft(i));return gr(ft(r)+s),new $(new et(wo(r)))})}else return q("list.flatten","a list of lists")}else return q("list.flatten","a list of lists")}),x)))))}function Ew(){return $e(Bo,e=>{let t=e[0],n=e[1];return Wt(t,ft(n),r=>new $(new Mt(t,r)))})}function Pc(e,t){return Wt(e,2,n=>{if(n instanceof w)return q(e,"two ints");{let r=n.tail;if(r instanceof w)return q(e,"two ints");if(r.tail instanceof w){let s=n.head;if(s instanceof ne){let o=r.head;if(o instanceof ne){let i=s[0],f=o[0];return new $(new Ht(t(i,f)))}else return q(e,"two ints")}else return q(e,"two ints")}else return q(e,"two ints")}})}function El(e,t){return Wt(e,2,n=>{if(n instanceof w)return q(e,"two ints");{let r=n.tail;if(r instanceof w)return q(e,"two ints");if(r.tail instanceof w){let s=n.head;if(s instanceof ne){let o=r.head;if(o instanceof ne){let i=s[0],f=o[0];return new $(new ne(t(i,f)))}else return q(e,"two ints")}else return q(e,"two ints")}else return q(e,"two ints")}})}function qh(e,t){return Wt(e,2,n=>{if(n instanceof w)return q(e,"two Bools");{let r=n.tail;if(r instanceof w)return q(e,"two Bools");if(r.tail instanceof w){let s=n.head;if(s instanceof Ht){let o=r.head;if(o instanceof Ht){let i=s[0],f=o[0];return new $(new Ht(t(i,f)))}else return q(e,"two Bools")}else return q(e,"two Bools")}else return q(e,"two Bools")}})}function Uh(e,t){for(;;){let n=e,r=t;if(n instanceof w)return r instanceof w?new $(!0):new $(!1);if(r instanceof w)return new $(!1);{let s=n.head,o=n.tail,i=r.head,f=r.tail,a=Gp(s,i);if(a instanceof $&&a[0])e=o,t=f;else return a}}}function Gp(e,t){if(gr(1),e instanceof Ht&&t instanceof Ht){let n=e[0],r=t[0];return new $(n===r)}else if(e instanceof ne&&t instanceof ne){let n=e[0],r=t[0];return new $(n===r)}else if(e instanceof et&&t instanceof et){let n=e[0],r=t[0];return Uh(n,r)}else if(e instanceof Mt&&t instanceof Mt){let n=e.tag,r=e.fields,s=t.tag,o=t.fields;return n===s?Uh(r,o):new $(!1)}else return new $(!1)}function Cw(e){if(e instanceof w)return q("!=","two values");{let t=e.tail;if(t instanceof w)return q("!=","two values");if(t.tail instanceof w){let n=e.head,r=t.head;return X(Gp(n,r),s=>new Ht(!s))}else return q("!=","two values")}}function Sw(e){if(e instanceof w)return q("==","two values");{let t=e.tail;if(t instanceof w)return q("==","two values");if(t.tail instanceof w){let n=e.head,r=t.head;return X(Gp(n,r),s=>new Ht(s))}else return q("==","two values")}}function Lw(e){if(e instanceof w)return q("polar","a Point and two ints");{let t=e.tail;if(t instanceof w)return q("polar","a Point and two ints");{let n=t.tail;if(n instanceof w)return q("polar","a Point and two ints");if(n.tail instanceof w){let r=e.head;if(r instanceof Mt){let s=r.fields;if(s instanceof w)return q("polar","a Point and two ints");{let o=s.tail;if(o instanceof w)return q("polar","a Point and two ints");if(o.tail instanceof w){let i=t.head;if(i instanceof ne){let f=n.head;if(f instanceof ne){let a=s.head;if(a instanceof ne){let u=o.head;if(u instanceof ne&&r.tag==="Point"){let l=i[0],c=f[0],p=a[0],h=u[0],m=l,b=c;return new $(new Mt("Point",d(new ne(p+as(m*yc(b))),d(new ne(h+as(m*kc(b))),x))))}else return q("polar","a Point and two ints")}else return q("polar","a Point and two ints")}else return q("polar","a Point and two ints")}else return q("polar","a Point and two ints")}else return q("polar","a Point and two ints")}}else return q("polar","a Point and two ints")}else return q("polar","a Point and two ints")}}}function Iw(e){if(e instanceof w)return q("abs","one int");if(e.tail instanceof w){let t=e.head;if(t instanceof ne){let n=t[0];return new $(new ne(Q0(n)))}else return q("abs","one int")}else return q("abs","one int")}function Mw(e){if(e instanceof w)return q("random","two ints");{let t=e.tail;if(t instanceof w)return q("random","two ints");if(t.tail instanceof w){let n=e.head;if(n instanceof ne){let r=t.head;if(r instanceof ne){let s=n[0],o=r[0];return o<=s?new $(new ne(s)):new $(new ne(s+Wf(ho()*(o-s))))}else return q("random","two ints")}else return q("random","two ints")}else return q("random","two ints")}}function Aw(){return Fr(d(Wt("random",2,Mw),d(Wt("abs",1,Iw),d(Wt("polar",3,Lw),d(Wt("==",2,Sw),d(Wt("!=",2,Cw),d(qh("&&",(e,t)=>e&&t),d(qh("||",(e,t)=>e||t),d(El("+",(e,t)=>e+t),d(El("-",(e,t)=>e-t),d(El("*",(e,t)=>e*t),d(El("/",(e,t)=>pa(e,t)),d(El("%",(e,t)=>ua(e,t)),d(Pc("<",(e,t)=>e<t),d(Pc(">",(e,t)=>e>t),d(Pc("<=",(e,t)=>e<=t),d(Pc(">=",(e,t)=>e>=t),at(Ew(),vw()))))))))))))))))))}function zh(){let e=Up(),t=(n,r)=>yl(e,n,r);return X0(Aw(),t),e}function Hp(e){try{let t=globalThis.localStorage.getItem(e);return t===null?pt(void 0):st(t)}catch{return pt(void 0)}}function Wp(e,t){try{globalThis.localStorage.setItem(e,t)}catch(n){console.error(`Couldn't save: ${n.message}`)}}function Kp(){let e=window.prompt("Name for the new drawing:");return e===null?"":e}var Vh=qn([["fan",`fn draw(shape_slider: Int) -> List(Path) {
  fan(30, Point(-200, -200))
}

fn fan(n: Int, start: Point) -> List(Path) {
  case n > 0 {
    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]
    False -> []
  }
}
`],["square_spiral",`fn draw(shape_slider: Int) -> List(Path) {
  let turns = 20 + shape_slider / 4
  spiral(Point(0, 0), Point(1, 0), 0, turns)
}

fn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let len = { i / 2 + 1 } * 24
      let q = Point(p.x + d.x * len, p.y + d.y * len)
      [
        Path(Line(p, q), i * 3, i * 3 + 3, 3),
        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)
      ]
    }
  }
}
`],["string_art",`fn draw(shape_slider: Int) -> List(Path) {
  let n = 8 + shape_slider / 10
  list.flatten([
    quadrant(1, 1, n, 0),
    quadrant(-1, 1, n, n + 1),
    quadrant(-1, -1, n, { n + 1 } * 2),
    quadrant(1, -1, n, { n + 1 } * 3),
  ])
}

fn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  strings(0, sx, sy, n, base)
}

fn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {
  case i > n {
    True -> []
    False -> {
      let a = Point(sx * 420 * i / n, 0)
      let b = Point(0, sy * 420 * { n - i } / n)
      let t = { base + i } * 2
      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]
    }
  }
}
`],["tree",`fn draw(shape_slider: Int) -> List(Path) {
  let depth = 4 + shape_slider / 20
  branch(Point(0, 420), Point(0, -220), 0, depth)
}

fn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {
  case level == depth {
    True -> []
    False -> {
      let q = Point(p.x + d.x, p.y + d.y)
      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)
      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)
      [
        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),
        ..list.append(
          branch(q, left, level + 1, depth),
          branch(q, right, level + 1, depth),
        )
      ]
    }
  }
}
`],["rainbow_spiral",`fn draw(shape_slider: Int) -> List(Path) {
  let turns = 24 + shape_slider / 4
  spiral(Point(0, 0), Point(1, 0), 0, turns)
}

fn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let len = { i / 2 + 1 } * 20
      let q = Point(p.x + d.x * len, p.y + d.y * len)
      let line = Colored(Eased(Line(p, q), EaseOut), Hsl(i * 15, 85, 62))
      [Path(line, i * 3, i * 3 + 5, 4), ..spiral(q, Point(0 - d.y, d.x), i + 1, n)]
    }
  }
}
`],["flower",`fn draw(shape_slider: Int) -> List(Path) {
  let n = 6 + shape_slider / 10
  let center = Point(0, 0)
  list.flatten([
    petals(0, n, center),
    [
      Path(Colored(Eased(Circle(center, 330), EaseInOut), Hsl(140, 45, 45)), 0, 20, 3),
      Path(Colored(Eased(Circle(center, 45), Bounce), Rgb(255, 210, 60)), n * 4, n * 4 + 12, 8),
    ],
  ])
}

fn petals(i: Int, n: Int, center: Point) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let angle = i * 360 / n
      let c = polar(center, 165, angle)
      let petal = Arc(c, 165, angle + 90, angle + 270)
      let hue = 300 + i * 60 / n
      [
        Path(Colored(Eased(petal, EaseInOut), Hsl(hue, 80, 68)), i * 4, i * 4 + 10, 4),
        ..petals(i + 1, n, center)
      ]
    }
  }
}
`],["ribbons",`fn draw(shape_slider: Int) -> List(Path) {
  let n = 12 + shape_slider / 5
  ribbons(0, n)
}

fn ribbons(i: Int, n: Int) -> List(Path) {
  case i > n {
    True -> []
    False -> {
      let y = 0 - 400 + 800 * i / n
      let curve =
        Bezier(Point(-460, y), Point(-150, 0 - y), Point(150, y), Point(460, 0 - y))
      let ribbon = Colored(Eased(curve, EaseInOut), Hsl(180 + i * 180 / n, 90, 60))
      [Path(ribbon, i * 2, i * 2 + 16, 3), ..ribbons(i + 1, n)]
    }
  }
}
`],["mandala",`fn draw(shape_slider: Int) -> List(Path) {
  let rings = 3 + shape_slider / 25
  layers(1, rings)
}

fn layers(k: Int, rings: Int) -> List(Path) {
  case k > rings {
    True -> []
    False -> {
      let sides = 2 + k
      let radius = 420 * k / rings
      let spin = k * 20
      let hue = k * 360 / rings
      let t = { k - 1 } * 12
      let corners = vertices(0, sides, radius, spin)
      let outline = Colored(Polygon(corners), Hsl(hue, 85, 60))
      list.flatten([
        [Path(outline, t, t + 12, 3)],
        list.map(corners, fn(p) {
          Path(Colored(Eased(Circle(p, 18 + k * 4), Bounce), Hsl(hue + 40, 90, 72)), t + 8, t + 18, 2)
        }),
        layers(k + 1, rings),
      ])
    }
  }
}

fn vertices(i: Int, sides: Int, radius: Int, spin: Int) -> List(Point) {
  case i == sides {
    True -> []
    False -> [
      polar(Point(0, 0), radius, spin + i * 360 / sides - 90),
      ..vertices(i + 1, sides, radius, spin)
    ]
  }
}
`],["world_flags_a_l",`// World flags, A to L: 101 flags in alphabetical order. draw(n) paints
// the nth one. In the app, pick a country from the list beside the controls
// (or on the world map behind the thank-you button), and the slider then
// scrubs through its flag being painted. Each flag is built from the
// extension's shapes, colors, and easing. Detailed emblems
// (coats of arms, animals, text) are simplified to basic shapes.

fn draw(shape_slider: Int) -> List(Path) {
  case shape_slider {
    0 -> afghanistan()
    1 -> albania()
    2 -> algeria()
    3 -> andorra()
    4 -> angola()
    5 -> antigua_and_barbuda()
    6 -> argentina()
    7 -> armenia()
    8 -> australia()
    9 -> austria()
    10 -> azerbaijan()
    11 -> bahamas()
    12 -> bahrain()
    13 -> bangladesh()
    14 -> barbados()
    15 -> belarus()
    16 -> belgium()
    17 -> belize()
    18 -> benin()
    19 -> bhutan()
    20 -> bolivia()
    21 -> bosnia_and_herzegovina()
    22 -> botswana()
    23 -> brazil()
    24 -> brunei()
    25 -> bulgaria()
    26 -> burkina_faso()
    27 -> burundi()
    28 -> cabo_verde()
    29 -> cambodia()
    30 -> cameroon()
    31 -> canada()
    32 -> central_african_republic()
    33 -> chad()
    34 -> chile()
    35 -> china()
    36 -> colombia()
    37 -> comoros()
    38 -> congo()
    39 -> costa_rica()
    40 -> cote_divoire()
    41 -> croatia()
    42 -> cuba()
    43 -> cyprus()
    44 -> czechia()
    45 -> dr_congo()
    46 -> denmark()
    47 -> djibouti()
    48 -> dominica()
    49 -> dominican_republic()
    50 -> ecuador()
    51 -> egypt()
    52 -> el_salvador()
    53 -> equatorial_guinea()
    54 -> eritrea()
    55 -> estonia()
    56 -> eswatini()
    57 -> ethiopia()
    58 -> fiji()
    59 -> finland()
    60 -> france()
    61 -> gabon()
    62 -> gambia()
    63 -> georgia()
    64 -> germany()
    65 -> ghana()
    66 -> greece()
    67 -> grenada()
    68 -> guatemala()
    69 -> guinea()
    70 -> guinea_bissau()
    71 -> guyana()
    72 -> haiti()
    73 -> honduras()
    74 -> hong_kong()
    75 -> hungary()
    76 -> iceland()
    77 -> india()
    78 -> indonesia()
    79 -> iran()
    80 -> iraq()
    81 -> ireland()
    82 -> israel()
    83 -> italy()
    84 -> jamaica()
    85 -> japan()
    86 -> jordan()
    87 -> kazakhstan()
    88 -> kenya()
    89 -> kiribati()
    90 -> kuwait()
    91 -> kyrgyzstan()
    92 -> laos()
    93 -> latvia()
    94 -> lebanon()
    95 -> lesotho()
    96 -> liberia()
    97 -> libya()
    98 -> liechtenstein()
    99 -> lithuania()
    _ -> luxembourg()
  }
}

fn afghanistan() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    vbands(w, h, [Rgb(0, 0, 0), Rgb(190, 0, 0), Rgb(0, 122, 54)], 0),
    ring(Point(0, 0), 120, 14, Rgb(255, 255, 255), 30),
    bar(Point(-60, 60), Point(60, 60), 12, Rgb(255, 255, 255), 40),
    poly([Point(-40, 40), Point(40, 40), Point(0, -70)], Rgb(255, 255, 255), 45),
  ])
}

fn albania() -> List(Path) {
  let w = 840
  let h = 600
  list.flatten([
    rect(-420, -300, 420, 300, Rgb(228, 30, 32), 0),
    poly([Point(0, -150), Point(60, 0), Point(0, 170), Point(-60, 0)], Rgb(0, 0, 0), 30),
    poly([Point(-30, -60), Point(-240, -190), Point(-170, 50)], Rgb(0, 0, 0), 35),
    poly([Point(30, -60), Point(240, -190), Point(170, 50)], Rgb(0, 0, 0), 35),
    disk(Point(-55, -170), 32, Rgb(0, 0, 0), 40),
    disk(Point(55, -170), 32, Rgb(0, 0, 0), 40),
    poly([Point(-50, 120), Point(-150, 230), Point(50, 170)], Rgb(0, 0, 0), 45),
    poly([Point(50, 120), Point(150, 230), Point(-50, 170)], Rgb(0, 0, 0), 45),
  ])
}

fn algeria() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    vbands(w, h, [Rgb(0, 98, 51), Rgb(255, 255, 255)], 0),
    crescent(Point(-10, 0), 150, Point(30, 0), 120, Rgb(210, 16, 52), 30),
    star(Point(75, 0), 75, 180, Rgb(210, 16, 52), 50),
  ])
}

fn andorra() -> List(Path) {
  let w = 900
  let h = 630
  list.flatten([
    vbands(w, h, [Rgb(16, 6, 159), Rgb(254, 223, 0), Rgb(213, 0, 50)], 0),
    poly([Point(-70, -90), Point(70, -90), Point(70, 40), Point(0, 100), Point(-70, 40)], Rgb(200, 150, 0), 30),
    rect(-55, -75, -5, 0, Rgb(254, 223, 0), 45),
    rect(5, -75, 55, 0, Rgb(213, 0, 50), 45),
  ])
}

fn angola() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(204, 9, 47), Rgb(0, 0, 0)], 0),
    [paint(Arc(Point(0, 0), 120, 150, 420), Rgb(255, 203, 0), 30, 28)],
    bar(Point(-100, 100), Point(110, -70), 22, Rgb(255, 203, 0), 40),
    star(Point(-40, -50), 40, -90, Rgb(255, 203, 0), 50),
  ])
}

fn antigua_and_barbuda() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, 300, Rgb(206, 17, 38), 0),
    poly([Point(-450, -300), Point(450, -300), Point(270, -60), Point(-270, -60)], Rgb(0, 0, 0), 25),
    sun(Point(0, -60), 55, 16, 55, Rgb(252, 209, 22), 40),
    poly([Point(-270, -60), Point(270, -60), Point(180, 60), Point(-180, 60)], Rgb(0, 114, 198), 55),
    poly([Point(-180, 60), Point(180, 60), Point(0, 300)], Rgb(255, 255, 255), 60),
  ])
}

fn argentina() -> List(Path) {
  let w = 880
  let h = 550
  list.flatten([
    hbands(w, h, [Rgb(116, 172, 223), Rgb(255, 255, 255), Rgb(116, 172, 223)], 0),
    sun(Point(0, 0), 38, 32, 40, Rgb(246, 180, 14), 30),
  ])
}

fn armenia() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(217, 0, 18), Rgb(0, 51, 160), Rgb(242, 168, 0)], 0),
  ])
}

fn australia() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    rect(0, -225, 450, 225, Rgb(1, 33, 105), 0),
    rect(-450, 0, 0, 225, Rgb(1, 33, 105), 0),
    union_jack(-450, -225, 0, 0, 0),
    nstar(Point(-225, 112), 60, 28, 7, -90, Rgb(255, 255, 255), 50),
    nstar(Point(225, 180), 32, 15, 7, -90, Rgb(255, 255, 255), 55),
    nstar(Point(110, 30), 32, 15, 7, -90, Rgb(255, 255, 255), 55),
    nstar(Point(225, -150), 32, 15, 7, -90, Rgb(255, 255, 255), 55),
    nstar(Point(345, -10), 32, 15, 7, -90, Rgb(255, 255, 255), 55),
    star(Point(285, 65), 17, -90, Rgb(255, 255, 255), 60),
  ])
}

fn austria() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(200, 16, 46), Rgb(255, 255, 255), Rgb(200, 16, 46)], 0),
  ])
}

fn azerbaijan() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(0, 181, 226), Rgb(239, 51, 64), Rgb(80, 158, 47)], 0),
    crescent(Point(-20, 0), 60, Point(0, 0), 50, Rgb(255, 255, 255), 30),
    nstar(Point(55, 0), 30, 14, 8, -90, Rgb(255, 255, 255), 45),
  ])
}

fn bahamas() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(0, 171, 201), Rgb(255, 199, 44), Rgb(0, 171, 201)], 0),
    poly([Point(-450, -225), Point(-450, 225), Point(-60, 0)], Rgb(0, 0, 0), 30),
  ])
}

fn bahrain() -> List(Path) {
  let w = 900
  let h = 540
  list.flatten([
    rect(-450, -270, 450, 270, Rgb(206, 17, 38), 0),
    rect(-450, -270, -200, 270, Rgb(255, 255, 255), 20),
    poly([Point(-200, -270), Point(-110, -216), Point(-200, -162)], Rgb(255, 255, 255), 30),
    poly([Point(-200, -162), Point(-110, -108), Point(-200, -54)], Rgb(255, 255, 255), 30),
    poly([Point(-200, -54), Point(-110, 0), Point(-200, 54)], Rgb(255, 255, 255), 30),
    poly([Point(-200, 54), Point(-110, 108), Point(-200, 162)], Rgb(255, 255, 255), 30),
    poly([Point(-200, 162), Point(-110, 216), Point(-200, 270)], Rgb(255, 255, 255), 30),
  ])
}

fn bangladesh() -> List(Path) {
  let w = 900
  let h = 540
  list.flatten([
    rect(-450, -270, 450, 270, Rgb(0, 106, 78), 0),
    disk(Point(-45, 0), 180, Rgb(244, 42, 65), 30),
  ])
}

fn barbados() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    vbands(w, h, [Rgb(0, 38, 127), Rgb(255, 199, 38), Rgb(0, 38, 127)], 0),
    rect(-12, -120, 12, 190, Rgb(0, 0, 0), 30),
    rect(-90, 20, 90, 44, Rgb(0, 0, 0), 35),
    rect(-90, -130, -66, 40, Rgb(0, 0, 0), 40),
    rect(66, -130, 90, 40, Rgb(0, 0, 0), 40),
    poly([Point(-102, -125), Point(-54, -125), Point(-78, -180)], Rgb(0, 0, 0), 45),
    poly([Point(54, -125), Point(102, -125), Point(78, -180)], Rgb(0, 0, 0), 45),
    poly([Point(-24, -115), Point(24, -115), Point(0, -185)], Rgb(0, 0, 0), 45),
  ])
}

fn belarus() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    rect(-450, -225, 450, 75, Rgb(200, 49, 62), 0),
    rect(-450, 75, 450, 225, Rgb(0, 153, 40), 0),
    rect(-450, -225, -360, 225, Rgb(255, 255, 255), 20),
    poly([Point(-405, -190), Point(-375, -160), Point(-405, -130), Point(-435, -160)], Rgb(200, 49, 62), 35),
    poly([Point(-405, -115), Point(-375, -85), Point(-405, -55), Point(-435, -85)], Rgb(200, 49, 62), 35),
    poly([Point(-405, -40), Point(-375, -10), Point(-405, 20), Point(-435, -10)], Rgb(200, 49, 62), 35),
    poly([Point(-405, 35), Point(-375, 65), Point(-405, 95), Point(-435, 65)], Rgb(200, 49, 62), 35),
    poly([Point(-405, 110), Point(-375, 140), Point(-405, 170), Point(-435, 140)], Rgb(200, 49, 62), 35),
    poly([Point(-405, 185), Point(-375, 215), Point(-405, 245), Point(-435, 215)], Rgb(200, 49, 62), 35),
  ])
}

fn belgium() -> List(Path) {
  let w = 520
  let h = 600
  list.flatten([
    vbands(w, h, [Rgb(0, 0, 0), Rgb(253, 218, 36), Rgb(239, 51, 64)], 0),
  ])
}

fn belize() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, -240, Rgb(206, 17, 38), 0),
    rect(-450, -240, 450, 240, Rgb(0, 56, 147), 0),
    rect(-450, 240, 450, 300, Rgb(206, 17, 38), 0),
    disk(Point(0, 0), 200, Rgb(255, 255, 255), 30),
    ring(Point(0, 0), 175, 22, Rgb(0, 122, 61), 50),
    poly([Point(-60, -60), Point(60, -60), Point(60, 30), Point(0, 80), Point(-60, 30)], Rgb(0, 122, 61), 55),
  ])
}

fn benin() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, -90, 300, Rgb(0, 135, 81), 0),
    hstripes(-90, -300, 450, 300, [Rgb(252, 209, 22), Rgb(232, 17, 45)], 0),
  ])
}

fn bhutan() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    poly([Point(-450, -300), Point(450, -300), Point(-450, 300)], Rgb(255, 213, 32), 0),
    poly([Point(450, -300), Point(450, 300), Point(-450, 300)], Rgb(255, 78, 18), 0),
    [paint(Bezier(Point(-300, 200), Point(-100, -220), Point(100, 220), Point(300, -200)), Rgb(255, 255, 255), 40, 60)],
    disk(Point(-300, 200), 30, Rgb(255, 255, 255), 50),
    disk(Point(300, -200), 30, Rgb(255, 255, 255), 50),
  ])
}

fn bolivia() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(213, 43, 30), Rgb(249, 228, 0), Rgb(0, 122, 51)], 0),
  ])
}

fn bosnia_and_herzegovina() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    rect(-450, -225, 450, 225, Rgb(0, 35, 149), 0),
    poly([Point(-110, -225), Point(340, -225), Point(340, 225)], Rgb(254, 203, 0), 25),
    star(Point(-170, -205), 28, -90, Rgb(255, 255, 255), 45),
    star(Point(-103, -138), 28, -90, Rgb(255, 255, 255), 45),
    star(Point(-36, -71), 28, -90, Rgb(255, 255, 255), 45),
    star(Point(31, -4), 28, -90, Rgb(255, 255, 255), 45),
    star(Point(98, 63), 28, -90, Rgb(255, 255, 255), 45),
    star(Point(165, 130), 28, -90, Rgb(255, 255, 255), 45),
    star(Point(232, 197), 28, -90, Rgb(255, 255, 255), 45),
  ])
}

fn botswana() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, 300, Rgb(117, 170, 219), 0),
    rect(-450, -75, 450, 75, Rgb(255, 255, 255), 20),
    rect(-450, -50, 450, 50, Rgb(0, 0, 0), 30),
  ])
}

fn brazil() -> List(Path) {
  let w = 900
  let h = 630
  list.flatten([
    rect(-450, -315, 450, 315, Rgb(0, 156, 59), 0),
    poly([Point(-374, 0), Point(0, -239), Point(374, 0), Point(0, 239)], Rgb(255, 223, 0), 20),
    disk(Point(0, 0), 157, Rgb(0, 39, 118), 40),
    [paint(Arc(Point(-60, 330), 350, -107, -54), Rgb(255, 255, 255), 55, 24)],
    star(Point(-60, 60), 9, -90, Rgb(255, 255, 255), 60),
    star(Point(-20, 90), 9, -90, Rgb(255, 255, 255), 60),
    star(Point(30, 70), 9, -90, Rgb(255, 255, 255), 60),
    star(Point(70, 40), 9, -90, Rgb(255, 255, 255), 60),
    star(Point(0, 120), 9, -90, Rgb(255, 255, 255), 60),
    star(Point(-90, 20), 9, -90, Rgb(255, 255, 255), 60),
    star(Point(90, 90), 9, -90, Rgb(255, 255, 255), 60),
  ])
}

fn brunei() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    rect(-450, -225, 450, 225, Rgb(247, 224, 23), 0),
    poly([Point(-450, -225), Point(-290, -225), Point(450, 145), Point(450, 225)], Rgb(255, 255, 255), 20),
    poly([Point(-450, -225), Point(450, 225), Point(290, 225), Point(-450, -145)], Rgb(0, 0, 0), 25),
    crescent(Point(0, 40), 100, Point(0, 5), 95, Rgb(206, 17, 38), 40),
    rect(-6, -130, 6, 60, Rgb(206, 17, 38), 50),
    poly([Point(-60, -100), Point(60, -100), Point(0, -140)], Rgb(206, 17, 38), 55),
  ])
}

fn bulgaria() -> List(Path) {
  let w = 900
  let h = 540
  list.flatten([
    hbands(w, h, [Rgb(255, 255, 255), Rgb(0, 150, 110), Rgb(214, 38, 18)], 0),
  ])
}

fn burkina_faso() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(239, 43, 45), Rgb(0, 158, 73)], 0),
    star(Point(0, 0), 95, -90, Rgb(252, 209, 22), 40),
  ])
}

fn burundi() -> List(Path) {
  let w = 900
  let h = 540
  list.flatten([
    rect(-450, -270, 450, 270, Rgb(206, 17, 38), 0),
    poly([Point(-450, -270), Point(-450, 270), Point(0, 0)], Rgb(30, 181, 58), 10),
    poly([Point(450, -270), Point(450, 270), Point(0, 0)], Rgb(30, 181, 58), 10),
    band(-450, -270, 450, 270, 45, Rgb(255, 255, 255), 20),
    band(-450, 270, 450, -270, 45, Rgb(255, 255, 255), 20),
    disk(Point(0, 0), 150, Rgb(255, 255, 255), 35),
    nstar(Point(0, -55), 38, 22, 6, -90, Rgb(30, 181, 58), 50),
    nstar(Point(-48, 28), 38, 22, 6, -90, Rgb(30, 181, 58), 50),
    nstar(Point(48, 28), 38, 22, 6, -90, Rgb(30, 181, 58), 50),
    nstar(Point(0, -55), 30, 17, 6, -90, Rgb(206, 17, 38), 55),
    nstar(Point(-48, 28), 30, 17, 6, -90, Rgb(206, 17, 38), 55),
    nstar(Point(48, 28), 30, 17, 6, -90, Rgb(206, 17, 38), 55),
  ])
}

fn cabo_verde() -> List(Path) {
  let w = 900
  let h = 540
  list.flatten([
    rect(-450, -270, 450, 270, Rgb(0, 56, 147), 0),
    rect(-450, 0, 450, 45, Rgb(255, 255, 255), 20),
    rect(-450, 45, 450, 90, Rgb(207, 32, 39), 25),
    rect(-450, 90, 450, 135, Rgb(255, 255, 255), 20),
    star(Point(23, 67), 18, -90, Rgb(247, 215, 0), 50),
    star(Point(-3, 146), 18, -90, Rgb(247, 215, 0), 50),
    star(Point(-70, 195), 18, -90, Rgb(247, 215, 0), 50),
    star(Point(-154, 195), 18, -90, Rgb(247, 215, 0), 50),
    star(Point(-221, 146), 18, -90, Rgb(247, 215, 0), 50),
    star(Point(-247, 67), 18, -90, Rgb(247, 215, 0), 50),
    star(Point(-221, -12), 18, -90, Rgb(247, 215, 0), 50),
    star(Point(-154, -61), 18, -90, Rgb(247, 215, 0), 50),
    star(Point(-70, -61), 18, -90, Rgb(247, 215, 0), 50),
    star(Point(-3, -12), 18, -90, Rgb(247, 215, 0), 50),
  ])
}

fn cambodia() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(3, 46, 161), Rgb(224, 0, 37), Rgb(224, 0, 37), Rgb(3, 46, 161)], 0),
    rect(-170, 70, 170, 110, Rgb(255, 255, 255), 30),
    rect(-140, 0, 140, 70, Rgb(255, 255, 255), 35),
    poly([Point(-25, 0), Point(25, 0), Point(0, -140)], Rgb(255, 255, 255), 45),
    poly([Point(-100, 0), Point(-60, 0), Point(-80, -90)], Rgb(255, 255, 255), 45),
    poly([Point(60, 0), Point(100, 0), Point(80, -90)], Rgb(255, 255, 255), 45),
    poly([Point(-150, 0), Point(-120, 0), Point(-135, -55)], Rgb(255, 255, 255), 50),
    poly([Point(120, 0), Point(150, 0), Point(135, -55)], Rgb(255, 255, 255), 50),
  ])
}

fn cameroon() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    vbands(w, h, [Rgb(0, 122, 94), Rgb(206, 17, 38), Rgb(252, 209, 22)], 0),
    star(Point(0, 0), 70, -90, Rgb(252, 209, 22), 40),
  ])
}

fn canada() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    vbands(w, h, [Rgb(216, 6, 33), Rgb(255, 255, 255), Rgb(255, 255, 255), Rgb(216, 6, 33)], 0),
    poly([Point(0, -170), Point(30, -110), Point(60, -120), Point(45, -40), Point(110, -90), Point(100, -60), Point(150, -55), Point(120, -20), Point(130, 0), Point(60, 40), Point(70, 80), Point(10, 70), Point(10, 150), Point(-10, 150), Point(-10, 70), Point(-70, 80), Point(-60, 40), Point(-130, 0), Point(-120, -20), Point(-150, -55), Point(-100, -60), Point(-110, -90), Point(-45, -40), Point(-60, -120), Point(-30, -110)], Rgb(216, 6, 33), 35),
  ])
}

fn central_african_republic() -> List(Path) {
  let w = 900
  let h = 540
  list.flatten([
    hbands(w, h, [Rgb(0, 48, 130), Rgb(255, 255, 255), Rgb(40, 159, 67), Rgb(255, 206, 0)], 0),
    rect(-60, -270, 60, 270, Rgb(210, 16, 52), 25),
    star(Point(-337, -202), 45, -90, Rgb(255, 206, 0), 40),
  ])
}

fn chad() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    vbands(w, h, [Rgb(0, 38, 100), Rgb(254, 203, 0), Rgb(198, 12, 48)], 0),
  ])
}

fn chile() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, 0, 450, 300, Rgb(213, 43, 30), 0),
    rect(-450, -300, -150, 0, Rgb(0, 57, 166), 0),
    rect(-150, -300, 450, 0, Rgb(255, 255, 255), 0),
    star(Point(-300, -150), 75, -90, Rgb(255, 255, 255), 40),
  ])
}

fn china() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, 300, Rgb(238, 28, 37), 0),
    star(Point(-300, -150), 90, -90, Rgb(255, 255, 0), 40),
    star(Point(-150, -240), 30, 149, Rgb(255, 255, 0), 50),
    star(Point(-90, -180), 30, 172, Rgb(255, 255, 0), 52),
    star(Point(-90, -90), 30, -164, Rgb(255, 255, 0), 54),
    star(Point(-150, -30), 30, -141, Rgb(255, 255, 0), 56),
  ])
}

fn colombia() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(252, 209, 22), Rgb(252, 209, 22), Rgb(0, 56, 147), Rgb(206, 17, 38)], 0),
  ])
}

fn comoros() -> List(Path) {
  let w = 900
  let h = 540
  list.flatten([
    hbands(w, h, [Rgb(255, 209, 0), Rgb(255, 255, 255), Rgb(206, 17, 38), Rgb(0, 61, 165)], 0),
    poly([Point(-450, -270), Point(-450, 270), Point(-90, 0)], Rgb(60, 143, 56), 25),
    crescent(Point(-330, 0), 95, Point(-300, 0), 82, Rgb(255, 255, 255), 40),
    star(Point(-300, -75), 13, -90, Rgb(255, 255, 255), 50),
    star(Point(-300, -25), 13, -90, Rgb(255, 255, 255), 50),
    star(Point(-300, 25), 13, -90, Rgb(255, 255, 255), 50),
    star(Point(-300, 75), 13, -90, Rgb(255, 255, 255), 50),
  ])
}

fn congo() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    poly([Point(-450, -300), Point(450, -300), Point(-450, 300)], Rgb(0, 149, 67), 0),
    poly([Point(450, -300), Point(450, 300), Point(-450, 300)], Rgb(220, 36, 31), 0),
    band(-450, 300, 450, -300, 85, Rgb(251, 222, 74), 30),
  ])
}

fn costa_rica() -> List(Path) {
  let w = 900
  let h = 540
  list.flatten([
    hbands(w, h, [Rgb(0, 43, 127), Rgb(255, 255, 255), Rgb(206, 17, 38), Rgb(206, 17, 38), Rgb(255, 255, 255), Rgb(0, 43, 127)], 0),
    disk(Point(-262, 0), 55, Rgb(255, 255, 255), 35),
    ring(Point(-262, 0), 48, 10, Rgb(0, 122, 61), 45),
  ])
}

fn cote_divoire() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    vbands(w, h, [Rgb(247, 127, 0), Rgb(255, 255, 255), Rgb(0, 158, 96)], 0),
  ])
}

fn croatia() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(255, 0, 0), Rgb(255, 255, 255), Rgb(23, 23, 150)], 0),
    poly([Point(-75, 50), Point(75, 50), Point(0, 110)], Rgb(255, 0, 0), 30),
    rect(-75, -100, -45, -70, Rgb(255, 0, 0), 35),
    rect(-75, -70, -45, -40, Rgb(255, 255, 255), 35),
    rect(-75, -40, -45, -10, Rgb(255, 0, 0), 35),
    rect(-75, -10, -45, 20, Rgb(255, 255, 255), 35),
    rect(-75, 20, -45, 50, Rgb(255, 0, 0), 35),
    rect(-45, -100, -15, -70, Rgb(255, 255, 255), 35),
    rect(-45, -70, -15, -40, Rgb(255, 0, 0), 35),
    rect(-45, -40, -15, -10, Rgb(255, 255, 255), 35),
    rect(-45, -10, -15, 20, Rgb(255, 0, 0), 35),
    rect(-45, 20, -15, 50, Rgb(255, 255, 255), 35),
    rect(-15, -100, 15, -70, Rgb(255, 0, 0), 35),
    rect(-15, -70, 15, -40, Rgb(255, 255, 255), 35),
    rect(-15, -40, 15, -10, Rgb(255, 0, 0), 35),
    rect(-15, -10, 15, 20, Rgb(255, 255, 255), 35),
    rect(-15, 20, 15, 50, Rgb(255, 0, 0), 35),
    rect(15, -100, 45, -70, Rgb(255, 255, 255), 35),
    rect(15, -70, 45, -40, Rgb(255, 0, 0), 35),
    rect(15, -40, 45, -10, Rgb(255, 255, 255), 35),
    rect(15, -10, 45, 20, Rgb(255, 0, 0), 35),
    rect(15, 20, 45, 50, Rgb(255, 255, 255), 35),
    rect(45, -100, 75, -70, Rgb(255, 0, 0), 35),
    rect(45, -70, 75, -40, Rgb(255, 255, 255), 35),
    rect(45, -40, 75, -10, Rgb(255, 0, 0), 35),
    rect(45, -10, 75, 20, Rgb(255, 255, 255), 35),
    rect(45, 20, 75, 50, Rgb(255, 0, 0), 35),
    rect(-75, -140, -45, -105, Rgb(23, 23, 150), 45),
    rect(-45, -140, -15, -105, Rgb(0, 160, 230), 45),
    rect(-15, -140, 15, -105, Rgb(23, 23, 150), 45),
    rect(15, -140, 45, -105, Rgb(0, 160, 230), 45),
    rect(45, -140, 75, -105, Rgb(23, 23, 150), 45),
  ])
}

fn cuba() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(0, 42, 143), Rgb(255, 255, 255), Rgb(0, 42, 143), Rgb(255, 255, 255), Rgb(0, 42, 143)], 0),
    poly([Point(-450, -225), Point(-450, 225), Point(-60, 0)], Rgb(203, 21, 21), 25),
    star(Point(-320, 0), 70, -90, Rgb(255, 255, 255), 40),
  ])
}

fn cyprus() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, 300, Rgb(255, 255, 255), 0),
    poly([Point(-200, 40), Point(-140, -20), Point(-40, -40), Point(60, -70), Point(150, -100), Point(230, -150), Point(180, -80), Point(140, -30), Point(60, 40), Point(-60, 70), Point(-160, 90)], Rgb(212, 121, 0), 25),
    [paint(Bezier(Point(-150, 200), Point(-110, 160), Point(-50, 150), Point(-10, 160)), Rgb(76, 137, 52), 40, 12)],
    [paint(Bezier(Point(150, 200), Point(110, 160), Point(50, 150), Point(10, 160)), Rgb(76, 137, 52), 40, 12)],
  ])
}

fn czechia() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(255, 255, 255), Rgb(215, 20, 26)], 0),
    poly([Point(-450, -300), Point(-450, 300), Point(0, 0)], Rgb(17, 69, 126), 25),
  ])
}

fn dr_congo() -> List(Path) {
  let w = 800
  let h = 600
  list.flatten([
    rect(-400, -300, 400, 300, Rgb(0, 127, 255), 0),
    band(-400, 300, 400, -300, 70, Rgb(247, 216, 24), 20),
    band(-400, 300, 400, -300, 50, Rgb(206, 16, 33), 30),
    star(Point(-260, -180), 80, -90, Rgb(247, 216, 24), 40),
  ])
}

fn denmark() -> List(Path) {
  let w = 792
  let h = 600
  list.flatten([
    rect(-396, -300, 396, 300, Rgb(200, 16, 46), 0),
    rect(-139, -300, -53, 300, Rgb(255, 255, 255), 30),
    rect(-396, -43, 396, 43, Rgb(255, 255, 255), 30),
  ])
}

fn djibouti() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(106, 178, 231), Rgb(18, 173, 43)], 0),
    poly([Point(-450, -300), Point(-450, 300), Point(70, 0)], Rgb(255, 255, 255), 25),
    star(Point(-280, 0), 60, -90, Rgb(215, 20, 26), 40),
  ])
}

fn dominica() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    rect(-450, -225, 450, 225, Rgb(0, 99, 65), 0),
    rect(-56, -225, -19, 225, Rgb(252, 209, 22), 20),
    rect(-19, -225, 19, 225, Rgb(0, 0, 0), 20),
    rect(19, -225, 56, 225, Rgb(255, 255, 255), 20),
    rect(-450, -56, 450, -19, Rgb(252, 209, 22), 25),
    rect(-450, -19, 450, 19, Rgb(0, 0, 0), 25),
    rect(-450, 19, 450, 56, Rgb(255, 255, 255), 25),
    disk(Point(0, 0), 112, Rgb(210, 16, 52), 35),
    disk(Point(0, 0), 38, Rgb(120, 40, 120), 50),
    star(Point(0, -85), 13, -90, Rgb(0, 160, 70), 55),
    star(Point(50, -69), 13, -90, Rgb(0, 160, 70), 55),
    star(Point(81, -26), 13, -90, Rgb(0, 160, 70), 55),
    star(Point(81, 26), 13, -90, Rgb(0, 160, 70), 55),
    star(Point(50, 69), 13, -90, Rgb(0, 160, 70), 55),
    star(Point(0, 85), 13, -90, Rgb(0, 160, 70), 55),
    star(Point(-50, 69), 13, -90, Rgb(0, 160, 70), 55),
    star(Point(-81, 26), 13, -90, Rgb(0, 160, 70), 55),
    star(Point(-81, -26), 13, -90, Rgb(0, 160, 70), 55),
    star(Point(-50, -69), 13, -90, Rgb(0, 160, 70), 55),
  ])
}

fn dominican_republic() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, -45, -45, Rgb(0, 45, 98), 0),
    rect(45, -300, 450, -45, Rgb(206, 17, 38), 0),
    rect(-450, 45, -45, 300, Rgb(206, 17, 38), 0),
    rect(45, 45, 450, 300, Rgb(0, 45, 98), 0),
    rect(-450, -45, 450, 45, Rgb(255, 255, 255), 0),
    rect(-45, -300, 45, 300, Rgb(255, 255, 255), 0),
    rect(-30, -35, 0, 0, Rgb(0, 45, 98), 40),
    rect(0, -35, 30, 0, Rgb(206, 17, 38), 40),
    rect(-30, 0, 0, 35, Rgb(206, 17, 38), 40),
    rect(0, 0, 30, 35, Rgb(0, 45, 98), 40),
    ring(Point(0, 0), 55, 8, Rgb(0, 122, 61), 45),
  ])
}

fn ecuador() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(255, 221, 0), Rgb(255, 221, 0), Rgb(3, 78, 162), Rgb(237, 28, 36)], 0),
    disk(Point(0, 0), 70, Rgb(120, 170, 220), 30),
    ring(Point(0, 0), 70, 10, Rgb(255, 221, 0), 40),
    poly([Point(0, -95), Point(-130, -150), Point(-60, -80)], Rgb(0, 0, 0), 45),
    poly([Point(0, -95), Point(130, -150), Point(60, -80)], Rgb(0, 0, 0), 45),
  ])
}

fn egypt() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(206, 17, 38), Rgb(255, 255, 255), Rgb(0, 0, 0)], 0),
    poly([Point(-10, -40), Point(-110, -60), Point(-60, 60)], Rgb(192, 147, 0), 30),
    poly([Point(10, -40), Point(110, -60), Point(60, 60)], Rgb(192, 147, 0), 30),
    poly([Point(-35, -30), Point(35, -30), Point(35, 40), Point(0, 70), Point(-35, 40)], Rgb(192, 147, 0), 40),
    disk(Point(0, -60), 20, Rgb(192, 147, 0), 45),
  ])
}

fn el_salvador() -> List(Path) {
  let w = 900
  let h = 508
  list.flatten([
    hbands(w, h, [Rgb(0, 71, 171), Rgb(255, 255, 255), Rgb(0, 71, 171)], 0),
    ring(Point(0, 0), 62, 8, Rgb(0, 122, 61), 30),
    poly([Point(-40, 30), Point(40, 30), Point(0, -40)], Rgb(240, 190, 0), 40),
  ])
}

fn equatorial_guinea() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(62, 154, 0), Rgb(255, 255, 255), Rgb(227, 32, 23)], 0),
    poly([Point(-450, -300), Point(-450, 300), Point(-250, 0)], Rgb(0, 115, 206), 25),
    poly([Point(-40, -60), Point(40, -60), Point(40, 30), Point(0, 60), Point(-40, 30)], Rgb(190, 190, 190), 35),
    disk(Point(0, -20), 22, Rgb(62, 154, 0), 45),
  ])
}

fn eritrea() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    poly([Point(-450, -225), Point(450, -225), Point(450, 0)], Rgb(18, 173, 43), 0),
    poly([Point(-450, 225), Point(450, 225), Point(450, 0)], Rgb(65, 143, 222), 0),
    poly([Point(-450, -225), Point(450, 0), Point(-450, 225)], Rgb(234, 0, 0), 20),
    ring(Point(-250, 0), 85, 14, Rgb(255, 199, 44), 40),
    bar(Point(-250, -60), Point(-250, 75), 10, Rgb(255, 199, 44), 50),
  ])
}

fn estonia() -> List(Path) {
  let w = 900
  let h = 572
  list.flatten([
    hbands(w, h, [Rgb(0, 114, 206), Rgb(0, 0, 0), Rgb(255, 255, 255)], 0),
  ])
}

fn eswatini() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, 300, Rgb(62, 94, 198), 0),
    rect(-450, -187, 450, 187, Rgb(255, 213, 0), 15),
    rect(-450, -150, 450, 150, Rgb(177, 12, 12), 25),
    bar(Point(-300, -20), Point(300, -20), 8, Rgb(255, 213, 0), 35),
    poly([Point(-200, 0), Point(-100, -70), Point(0, -80), Point(0, 80), Point(-100, 70)], Rgb(255, 255, 255), 40),
    poly([Point(200, 0), Point(100, -70), Point(0, -80), Point(0, 80), Point(100, 70)], Rgb(0, 0, 0), 40),
  ])
}

fn ethiopia() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(7, 137, 48), Rgb(252, 221, 9), Rgb(218, 18, 26)], 0),
    disk(Point(0, 0), 110, Rgb(15, 71, 175), 30),
    pentagram(Point(0, 0), 80, 10, Rgb(252, 221, 9), 50),
  ])
}

fn fiji() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    rect(0, -225, 450, 225, Rgb(104, 191, 229), 0),
    rect(-450, 0, 0, 225, Rgb(104, 191, 229), 0),
    union_jack(-450, -225, 0, 0, 0),
    poly([Point(150, -80), Point(300, -80), Point(300, 70), Point(225, 130), Point(150, 70)], Rgb(255, 255, 255), 45),
    rect(150, -80, 300, -30, Rgb(206, 17, 38), 50),
    rect(215, -30, 235, 110, Rgb(206, 17, 38), 55),
    rect(150, 25, 300, 45, Rgb(206, 17, 38), 55),
  ])
}

fn finland() -> List(Path) {
  let w = 900
  let h = 550
  list.flatten([
    rect(-450, -275, 450, 275, Rgb(255, 255, 255), 0),
    rect(-200, -275, -50, 275, Rgb(0, 47, 108), 30),
    rect(-450, -75, 450, 75, Rgb(0, 47, 108), 30),
  ])
}

fn france() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    vbands(w, h, [Rgb(0, 35, 149), Rgb(255, 255, 255), Rgb(237, 41, 57)], 0),
  ])
}

fn gabon() -> List(Path) {
  let w = 800
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(0, 158, 96), Rgb(252, 209, 22), Rgb(58, 117, 196)], 0),
  ])
}

fn gambia() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, -100, Rgb(206, 17, 38), 0),
    rect(-450, -100, 450, 100, Rgb(255, 255, 255), 0),
    rect(-450, -67, 450, 67, Rgb(12, 28, 140), 20),
    rect(-450, 100, 450, 300, Rgb(58, 119, 40), 0),
  ])
}

fn georgia() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, 300, Rgb(255, 255, 255), 0),
    rect(-50, -300, 50, 300, Rgb(255, 0, 0), 25),
    rect(-450, -50, 450, 50, Rgb(255, 0, 0), 25),
    rect(-235, -195, -215, -105, Rgb(255, 0, 0), 40),
    rect(-270, -160, -180, -140, Rgb(255, 0, 0), 40),
    rect(215, -195, 235, -105, Rgb(255, 0, 0), 40),
    rect(180, -160, 270, -140, Rgb(255, 0, 0), 40),
    rect(-235, 105, -215, 195, Rgb(255, 0, 0), 40),
    rect(-270, 140, -180, 160, Rgb(255, 0, 0), 40),
    rect(215, 105, 235, 195, Rgb(255, 0, 0), 40),
    rect(180, 140, 270, 160, Rgb(255, 0, 0), 40),
  ])
}

fn germany() -> List(Path) {
  let w = 900
  let h = 540
  list.flatten([
    hbands(w, h, [Rgb(0, 0, 0), Rgb(221, 0, 0), Rgb(255, 206, 0)], 0),
  ])
}

fn ghana() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(206, 17, 38), Rgb(252, 209, 22), Rgb(0, 107, 63)], 0),
    star(Point(0, 0), 95, -90, Rgb(0, 0, 0), 40),
  ])
}

fn greece() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(13, 94, 175), Rgb(255, 255, 255), Rgb(13, 94, 175), Rgb(255, 255, 255), Rgb(13, 94, 175), Rgb(255, 255, 255), Rgb(13, 94, 175), Rgb(255, 255, 255), Rgb(13, 94, 175)], 0),
    rect(-450, -300, -117, 33, Rgb(13, 94, 175), 25),
    rect(-317, -300, -250, 33, Rgb(255, 255, 255), 35),
    rect(-450, -167, -117, -100, Rgb(255, 255, 255), 35),
  ])
}

fn grenada() -> List(Path) {
  let w = 900
  let h = 540
  list.flatten([
    rect(-450, -270, 450, 270, Rgb(206, 17, 38), 0),
    poly([Point(-380, -200), Point(380, -200), Point(0, 0)], Rgb(252, 209, 22), 15),
    poly([Point(-380, 200), Point(380, 200), Point(0, 0)], Rgb(252, 209, 22), 15),
    poly([Point(-380, -200), Point(-380, 200), Point(0, 0)], Rgb(0, 122, 94), 20),
    poly([Point(380, -200), Point(380, 200), Point(0, 0)], Rgb(0, 122, 94), 20),
    disk(Point(0, 0), 70, Rgb(206, 17, 38), 40),
    star(Point(0, 0), 50, -90, Rgb(252, 209, 22), 50),
    disk(Point(-270, 0), 25, Rgb(200, 90, 20), 50),
    star(Point(-253, -235), 24, -90, Rgb(252, 209, 22), 55),
    star(Point(-253, 235), 24, -90, Rgb(252, 209, 22), 55),
    star(Point(0, -235), 24, -90, Rgb(252, 209, 22), 55),
    star(Point(0, 235), 24, -90, Rgb(252, 209, 22), 55),
    star(Point(253, -235), 24, -90, Rgb(252, 209, 22), 55),
    star(Point(253, 235), 24, -90, Rgb(252, 209, 22), 55),
  ])
}

fn guatemala() -> List(Path) {
  let w = 880
  let h = 550
  list.flatten([
    vbands(w, h, [Rgb(73, 151, 208), Rgb(255, 255, 255), Rgb(73, 151, 208)], 0),
    ring(Point(0, 0), 80, 14, Rgb(0, 122, 61), 30),
    disk(Point(0, 0), 40, Rgb(240, 230, 180), 40),
    bar(Point(-60, 60), Point(60, -60), 8, Rgb(130, 130, 130), 50),
    bar(Point(-60, -60), Point(60, 60), 8, Rgb(130, 130, 130), 50),
  ])
}

fn guinea() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    vbands(w, h, [Rgb(206, 17, 38), Rgb(252, 209, 22), Rgb(0, 148, 96)], 0),
  ])
}

fn guinea_bissau() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    rect(-450, -225, -150, 225, Rgb(206, 17, 38), 0),
    hstripes(-150, -225, 450, 225, [Rgb(252, 209, 22), Rgb(0, 148, 96)], 0),
    star(Point(-300, 0), 70, -90, Rgb(0, 0, 0), 40),
  ])
}

fn guyana() -> List(Path) {
  let w = 900
  let h = 540
  list.flatten([
    rect(-450, -270, 450, 270, Rgb(0, 158, 73), 0),
    poly([Point(-450, -270), Point(-450, 270), Point(450, 0)], Rgb(255, 255, 255), 15),
    poly([Point(-450, -245), Point(-450, 245), Point(405, 0)], Rgb(252, 209, 22), 25),
    poly([Point(-450, -270), Point(-450, 270), Point(0, 0)], Rgb(0, 0, 0), 35),
    poly([Point(-450, -238), Point(-450, 238), Point(-40, 0)], Rgb(206, 17, 38), 45),
  ])
}

fn haiti() -> List(Path) {
  let w = 900
  let h = 540
  list.flatten([
    hbands(w, h, [Rgb(0, 32, 159), Rgb(210, 16, 52)], 0),
    rect(-110, -80, 110, 80, Rgb(255, 255, 255), 25),
    poly([Point(-90, 70), Point(90, 70), Point(0, 20)], Rgb(0, 122, 61), 40),
    bar(Point(0, 60), Point(0, -50), 10, Rgb(130, 80, 30), 45),
    disk(Point(0, -55), 25, Rgb(0, 122, 61), 50),
  ])
}

fn honduras() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(0, 115, 207), Rgb(255, 255, 255), Rgb(0, 115, 207)], 0),
    star(Point(-100, -40), 26, -90, Rgb(0, 115, 207), 40),
    star(Point(-100, 40), 26, -90, Rgb(0, 115, 207), 40),
    star(Point(0, 0), 26, -90, Rgb(0, 115, 207), 40),
    star(Point(100, -40), 26, -90, Rgb(0, 115, 207), 40),
    star(Point(100, 40), 26, -90, Rgb(0, 115, 207), 40),
  ])
}

fn hong_kong() -> List(Path) {
  let w = 900
  let h = 600
  let c = Point(0, 0)
  list.flatten([
    rect(-450, -300, 450, 300, Rgb(222, 41, 16), 0),
    hk_petal(c, -90),
    hk_petal(c, -18),
    hk_petal(c, 54),
    hk_petal(c, 126),
    hk_petal(c, 198),
  ])
}

// One petal of the bauhinia: a white, slightly twisted petal with a red
// stamen and a red star, pointing at angle a.
fn hk_petal(c: Point, a: Int) -> List(Path) {
  list.flatten([
    poly([c, polar(c, 80, a - 38), polar(c, 150, a - 18), polar(c, 178, a), polar(c, 140, a + 22)], Rgb(255, 255, 255), 25),
    bar(polar(c, 22, a + 4), polar(c, 92, a - 6), 5, Rgb(222, 41, 16), 40),
    star(polar(c, 112, a - 4), 17, a - 4, Rgb(222, 41, 16), 45),
  ])
}

fn hungary() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(206, 41, 57), Rgb(255, 255, 255), Rgb(71, 112, 80)], 0),
  ])
}

fn iceland() -> List(Path) {
  let w = 834
  let h = 600
  list.flatten([
    rect(-417, -300, 417, 300, Rgb(2, 82, 156), 0),
    rect(-183, -300, -50, 300, Rgb(255, 255, 255), 25),
    rect(-417, -67, 417, 67, Rgb(255, 255, 255), 25),
    rect(-150, -300, -83, 300, Rgb(220, 30, 53), 40),
    rect(-417, -33, 417, 33, Rgb(220, 30, 53), 40),
  ])
}

fn india() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(255, 153, 51), Rgb(255, 255, 255), Rgb(19, 136, 8)], 0),
    ring(Point(0, 0), 62, 8, Rgb(0, 0, 128), 35),
    disk(Point(0, 0), 10, Rgb(0, 0, 128), 40),
    bar(Point(0, 0), Point(58, 0), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(56, 15), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(50, 29), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(41, 41), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(29, 50), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(15, 56), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(0, 58), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(-15, 56), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(-29, 50), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(-41, 41), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(-50, 29), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(-56, 15), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(-58, 0), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(-56, -15), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(-50, -29), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(-41, -41), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(-29, -50), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(-15, -56), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(0, -58), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(15, -56), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(29, -50), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(41, -41), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(50, -29), 3, Rgb(0, 0, 128), 45),
    bar(Point(0, 0), Point(56, -15), 3, Rgb(0, 0, 128), 45),
  ])
}

fn indonesia() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(206, 17, 38), Rgb(255, 255, 255)], 0),
  ])
}

fn iran() -> List(Path) {
  let w = 875
  let h = 500
  list.flatten([
    hbands(w, h, [Rgb(35, 159, 64), Rgb(255, 255, 255), Rgb(218, 0, 0)], 0),
    [paint(Arc(Point(0, 0), 62, 100, 250), Rgb(218, 0, 0), 30, 12)],
    [paint(Arc(Point(0, 0), 62, -70, 80), Rgb(218, 0, 0), 30, 12)],
    [paint(Arc(Point(0, 0), 40, 110, 240), Rgb(218, 0, 0), 40, 10)],
    [paint(Arc(Point(0, 0), 40, -60, 70), Rgb(218, 0, 0), 40, 10)],
    bar(Point(0, -70), Point(0, 65), 10, Rgb(218, 0, 0), 50),
  ])
}

fn iraq() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(206, 17, 38), Rgb(255, 255, 255), Rgb(0, 0, 0)], 0),
    bar(Point(-190, 40), Point(190, 40), 12, Rgb(0, 122, 61), 30),
    bar(Point(-170, 40), Point(-170, -40), 12, Rgb(0, 122, 61), 40),
    bar(Point(-110, 40), Point(-110, -40), 12, Rgb(0, 122, 61), 40),
    bar(Point(-50, 40), Point(-50, -40), 12, Rgb(0, 122, 61), 40),
    bar(Point(40, 40), Point(40, -40), 12, Rgb(0, 122, 61), 40),
    bar(Point(100, 40), Point(100, -40), 12, Rgb(0, 122, 61), 40),
    bar(Point(170, 40), Point(170, -40), 12, Rgb(0, 122, 61), 40),
    [paint(Bezier(Point(-140, 40), Point(-140, -10), Point(-80, -10), Point(-80, 40)), Rgb(0, 122, 61), 50, 10)],
    [paint(Bezier(Point(60, 40), Point(60, -20), Point(140, -20), Point(140, 40)), Rgb(0, 122, 61), 50, 10)],
  ])
}

fn ireland() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    vbands(w, h, [Rgb(22, 155, 98), Rgb(255, 255, 255), Rgb(255, 136, 62)], 0),
  ])
}

fn israel() -> List(Path) {
  let w = 824
  let h = 600
  list.flatten([
    rect(-412, -300, 412, 300, Rgb(255, 255, 255), 0),
    rect(-412, -244, 412, -150, Rgb(0, 56, 184), 20),
    rect(-412, 150, 412, 244, Rgb(0, 56, 184), 20),
    [paint(Polygon([Point(0, -110), Point(95, 55), Point(-95, 55)]), Rgb(0, 56, 184), 40, 18)],
    [paint(Polygon([Point(0, 110), Point(-95, -55), Point(95, -55)]), Rgb(0, 56, 184), 46, 18)],
  ])
}

fn italy() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    vbands(w, h, [Rgb(0, 146, 70), Rgb(255, 255, 255), Rgb(206, 43, 55)], 0),
  ])
}

fn jamaica() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    poly([Point(-450, -225), Point(450, -225), Point(0, 0)], Rgb(0, 155, 58), 0),
    poly([Point(-450, 225), Point(450, 225), Point(0, 0)], Rgb(0, 155, 58), 0),
    poly([Point(-450, -225), Point(-450, 225), Point(0, 0)], Rgb(0, 0, 0), 10),
    poly([Point(450, -225), Point(450, 225), Point(0, 0)], Rgb(0, 0, 0), 10),
    band(-450, -225, 450, 225, 50, Rgb(254, 209, 0), 30),
    band(-450, 225, 450, -225, 50, Rgb(254, 209, 0), 30),
  ])
}

fn japan() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, 300, Rgb(255, 255, 255), 0),
    disk(Point(0, 0), 180, Rgb(188, 0, 45), 30),
  ])
}

fn jordan() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(0, 0, 0), Rgb(255, 255, 255), Rgb(0, 122, 61)], 0),
    poly([Point(-450, -225), Point(-450, 225), Point(0, 0)], Rgb(206, 17, 38), 25),
    nstar(Point(-300, 0), 42, 20, 7, -90, Rgb(255, 255, 255), 45),
  ])
}

fn kazakhstan() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    rect(-450, -225, 450, 225, Rgb(0, 175, 202), 0),
    sun(Point(30, -40), 75, 32, 45, Rgb(254, 197, 0), 25),
    [paint(Bezier(Point(-130, 110), Point(-40, 40), Point(100, 40), Point(190, 110)), Rgb(254, 197, 0), 50, 18)],
    rect(-415, -225, -385, 225, Rgb(254, 197, 0), 35),
    poly([Point(-400, -190), Point(-370, -160), Point(-400, -130), Point(-430, -160)], Rgb(254, 197, 0), 45),
    poly([Point(-400, -114), Point(-370, -84), Point(-400, -54), Point(-430, -84)], Rgb(254, 197, 0), 45),
    poly([Point(-400, -38), Point(-370, -8), Point(-400, 22), Point(-430, -8)], Rgb(254, 197, 0), 45),
    poly([Point(-400, 38), Point(-370, 68), Point(-400, 98), Point(-430, 68)], Rgb(254, 197, 0), 45),
    poly([Point(-400, 114), Point(-370, 144), Point(-400, 174), Point(-430, 144)], Rgb(254, 197, 0), 45),
  ])
}

fn kenya() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, -120, Rgb(0, 0, 0), 0),
    rect(-450, -120, 450, -90, Rgb(255, 255, 255), 0),
    rect(-450, -90, 450, 90, Rgb(187, 0, 0), 0),
    rect(-450, 90, 450, 120, Rgb(255, 255, 255), 0),
    rect(-450, 120, 450, 300, Rgb(0, 102, 0), 0),
    bar(Point(-120, 200), Point(120, -200), 10, Rgb(255, 255, 255), 25),
    bar(Point(120, 200), Point(-120, -200), 10, Rgb(255, 255, 255), 25),
    poly([Point(0, -180), Point(75, -95), Point(85, 0), Point(75, 95), Point(0, 180), Point(-75, 95), Point(-85, 0), Point(-75, -95)], Rgb(0, 0, 0), 35),
    poly([Point(0, -170), Point(40, -95), Point(45, 0), Point(40, 95), Point(0, 170), Point(-40, 95), Point(-45, 0), Point(-40, -95)], Rgb(187, 0, 0), 45),
    bar(Point(0, -110), Point(0, 110), 8, Rgb(255, 255, 255), 55),
  ])
}

fn kiribati() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    rect(-450, -225, 450, 0, Rgb(206, 17, 38), 0),
    sun(Point(0, 10), 75, 17, 60, Rgb(252, 209, 22), 20),
    rect(-450, 0, 450, 225, Rgb(0, 50, 150), 30),
    [paint(Bezier(Point(-450, 45), Point(-150, 5), Point(150, 85), Point(450, 45)), Rgb(255, 255, 255), 45, 22)],
    [paint(Bezier(Point(-450, 110), Point(-150, 70), Point(150, 150), Point(450, 110)), Rgb(255, 255, 255), 45, 22)],
    [paint(Bezier(Point(-450, 175), Point(-150, 135), Point(150, 215), Point(450, 175)), Rgb(255, 255, 255), 45, 22)],
    [paint(Bezier(Point(-120, -150), Point(-40, -200), Point(40, -110), Point(140, -170)), Rgb(252, 209, 22), 55, 14)],
  ])
}

fn kuwait() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(0, 122, 61), Rgb(255, 255, 255), Rgb(206, 17, 38)], 0),
    poly([Point(-450, -225), Point(-300, -75), Point(-300, 75), Point(-450, 225)], Rgb(0, 0, 0), 25),
  ])
}

fn kyrgyzstan() -> List(Path) {
  let w = 900
  let h = 540
  list.flatten([
    rect(-450, -270, 450, 270, Rgb(232, 17, 45), 0),
    sun(Point(0, 0), 105, 40, 75, Rgb(255, 239, 0), 25),
    ring(Point(0, 0), 62, 14, Rgb(232, 17, 45), 50),
    bar(Point(-25, -55), Point(-25, 55), 8, Rgb(232, 17, 45), 55),
    bar(Point(0, -55), Point(0, 55), 8, Rgb(232, 17, 45), 55),
    bar(Point(25, -55), Point(25, 55), 8, Rgb(232, 17, 45), 55),
    bar(Point(-55, -20), Point(55, -20), 8, Rgb(232, 17, 45), 55),
    bar(Point(-55, 20), Point(55, 20), 8, Rgb(232, 17, 45), 55),
  ])
}

fn laos() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(206, 17, 38), Rgb(0, 40, 104), Rgb(0, 40, 104), Rgb(206, 17, 38)], 0),
    disk(Point(0, 0), 120, Rgb(255, 255, 255), 30),
  ])
}

fn latvia() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(158, 48, 57), Rgb(158, 48, 57), Rgb(255, 255, 255), Rgb(158, 48, 57), Rgb(158, 48, 57)], 0),
  ])
}

fn lebanon() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(238, 22, 31), Rgb(255, 255, 255), Rgb(255, 255, 255), Rgb(238, 22, 31)], 0),
    rect(-12, 40, 12, 110, Rgb(130, 80, 30), 30),
    poly([Point(-160, 50), Point(160, 50), Point(0, -30)], Rgb(0, 166, 81), 35),
    poly([Point(-125, -10), Point(125, -10), Point(0, -90)], Rgb(0, 166, 81), 40),
    poly([Point(-85, -65), Point(85, -65), Point(0, -150)], Rgb(0, 166, 81), 45),
  ])
}

fn lesotho() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, -120, Rgb(0, 32, 159), 0),
    rect(-450, -120, 450, 120, Rgb(255, 255, 255), 0),
    rect(-450, 120, 450, 300, Rgb(0, 154, 68), 0),
    poly([Point(-80, 70), Point(80, 70), Point(45, 35), Point(10, -50), Point(0, -70), Point(-10, -50), Point(-45, 35)], Rgb(0, 0, 0), 35),
    disk(Point(0, -80), 12, Rgb(0, 0, 0), 50),
  ])
}

fn liberia() -> List(Path) {
  let w = 900
  let h = 474
  list.flatten([
    hbands(w, h, [Rgb(191, 10, 48), Rgb(255, 255, 255), Rgb(191, 10, 48), Rgb(255, 255, 255), Rgb(191, 10, 48), Rgb(255, 255, 255), Rgb(191, 10, 48), Rgb(255, 255, 255), Rgb(191, 10, 48), Rgb(255, 255, 255), Rgb(191, 10, 48)], 0),
    rect(-450, -237, -235, -22, Rgb(0, 32, 104), 25),
    star(Point(-342, -130), 70, -90, Rgb(255, 255, 255), 40),
  ])
}

fn libya() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(231, 0, 19), Rgb(0, 0, 0), Rgb(0, 0, 0), Rgb(35, 158, 70)], 0),
    crescent(Point(-15, 0), 62, Point(8, 0), 52, Rgb(255, 255, 255), 30),
    star(Point(55, 0), 28, 180, Rgb(255, 255, 255), 50),
  ])
}

fn liechtenstein() -> List(Path) {
  let w = 900
  let h = 540
  list.flatten([
    hbands(w, h, [Rgb(0, 43, 127), Rgb(206, 17, 38)], 0),
    rect(-320, -120, -220, -95, Rgb(255, 210, 0), 30),
    poly([Point(-320, -120), Point(-300, -190), Point(-270, -150), Point(-240, -190), Point(-220, -120)], Rgb(255, 210, 0), 40),
    disk(Point(-270, -200), 14, Rgb(255, 210, 0), 50),
  ])
}

fn lithuania() -> List(Path) {
  let w = 900
  let h = 540
  list.flatten([
    hbands(w, h, [Rgb(253, 185, 19), Rgb(0, 106, 68), Rgb(193, 39, 45)], 0),
  ])
}

fn luxembourg() -> List(Path) {
  let w = 900
  let h = 540
  list.flatten([
    hbands(w, h, [Rgb(237, 41, 57), Rgb(255, 255, 255), Rgb(0, 161, 222)], 0),
  ])
}

// \u2500\u2500 Painting helpers \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
// The canvas only strokes lines, so areas are filled with tightly packed
// thick strokes, which also makes every flag look painted in.

fn paint(s: Shape, c: Color, t: Int, w: Int) -> Path {
  Path(Colored(Eased(s, EaseOut), c), t, t + 6, w)
}

fn min(a: Int, b: Int) -> Int {
  case a < b {
    True -> a
    False -> b
  }
}

fn max(a: Int, b: Int) -> Int {
  case a > b {
    True -> a
    False -> b
  }
}

fn sign(a: Int) -> Int {
  case a < 0 {
    True -> -1
    False -> 1
  }
}

// The integer square root, by Newton's method.
fn isqrt(n: Int) -> Int {
  case n <= 0 {
    True -> 0
    False -> newton(n, n)
  }
}

fn newton(n: Int, x: Int) -> Int {
  let y = { x + n / x } / 2
  case y >= x {
    True -> x
    False -> newton(n, y)
  }
}

// A filled rectangle, hatched along its longer side.
fn rect(x0: Int, y0: Int, x1: Int, y1: Int, c: Color, t: Int) -> List(Path) {
  case x1 - x0 >= y1 - y0 {
    True -> hatch(x0, x1, y0, y1, c, t, True)
    False -> hatch(y0, y1, x0, x1, c, t, False)
  }
}

fn hatch(a0: Int, a1: Int, b0: Int, b1: Int, c: Color, t: Int, flat: Bool) -> List(Path) {
  case b1 - b0 <= 8 {
    True -> [stroke(a0, a1, { b0 + b1 } / 2, max(b1 - b0, 1), c, t, flat)]
    False -> hatch_lines(a0, a1, b0 + 4, b1 - 4, c, t, flat, 0)
  }
}

fn hatch_lines(a0: Int, a1: Int, b: Int, last: Int, c: Color, t: Int, flat: Bool, k: Int) -> List(Path) {
  case b >= last {
    True -> [stroke(a0, a1, last, 10, c, t + k / 3, flat)]
    False -> [
      stroke(a0, a1, b, 10, c, t + k / 3, flat),
      ..hatch_lines(a0, a1, b + 6, last, c, t, flat, k + 1)
    ]
  }
}

fn stroke(a0: Int, a1: Int, b: Int, w: Int, c: Color, t: Int, flat: Bool) -> Path {
  let i = min(w / 2, { a1 - a0 } / 2)
  case flat {
    True -> paint(Line(Point(a0 + i, b), Point(a1 - i, b)), c, t, w)
    False -> paint(Line(Point(b, a0 + i), Point(b, a1 - i)), c, t, w)
  }
}

// Equal horizontal or vertical stripes filling a rectangle.
fn hstripes(x0: Int, y0: Int, x1: Int, y1: Int, cs: List(Color), t: Int) -> List(Path) {
  hs(x0, y0, x1, y1 - y0, cs, list.length(cs), 0, t)
}

fn hs(x0: Int, y0: Int, x1: Int, h: Int, cs: List(Color), n: Int, i: Int, t: Int) -> List(Path) {
  case cs {
    [] -> []
    [c, ..rest] ->
      list.append(
        rect(x0, y0 + h * i / n, x1, y0 + h * { i + 1 } / n, c, t),
        hs(x0, y0, x1, h, rest, n, i + 1, t),
      )
  }
}

fn vstripes(x0: Int, y0: Int, x1: Int, y1: Int, cs: List(Color), t: Int) -> List(Path) {
  vs(x0, y0, y1, x1 - x0, cs, list.length(cs), 0, t)
}

fn vs(x0: Int, y0: Int, y1: Int, w: Int, cs: List(Color), n: Int, i: Int, t: Int) -> List(Path) {
  case cs {
    [] -> []
    [c, ..rest] ->
      list.append(
        rect(x0 + w * i / n, y0, x0 + w * { i + 1 } / n, y1, c, t),
        vs(x0, y0, y1, w, rest, n, i + 1, t),
      )
  }
}

// Stripes across a whole w-by-h flag centred on the origin.
fn hbands(w: Int, h: Int, cs: List(Color), t: Int) -> List(Path) {
  hstripes(0 - w / 2, 0 - h / 2, w / 2, h / 2, cs, t)
}

fn vbands(w: Int, h: Int, cs: List(Color), t: Int) -> List(Path) {
  vstripes(0 - w / 2, 0 - h / 2, w / 2, h / 2, cs, t)
}

// A filled polygon that is star-shaped around the average of its corners
// (any convex polygon or star): nested, shrinking copies of its outline.
fn poly(ps: List(Point), c: Color, t: Int) -> List(Path) {
  let n = list.length(ps)
  let cx = sum_x(ps) / n
  let cy = sum_y(ps) / n
  let e = extent(ps, cx, cy, 1)
  shrink(ps, cx, cy, e, e - 4, c, t, 0)
}

fn sum_x(ps: List(Point)) -> Int {
  case ps {
    [] -> 0
    [p, ..rest] -> p.x + sum_x(rest)
  }
}

fn sum_y(ps: List(Point)) -> Int {
  case ps {
    [] -> 0
    [p, ..rest] -> p.y + sum_y(rest)
  }
}

fn extent(ps: List(Point), cx: Int, cy: Int, best: Int) -> Int {
  case ps {
    [] -> best
    [p, ..rest] ->
      extent(rest, cx, cy, max(best, max(abs(p.x - cx), abs(p.y - cy))))
  }
}

fn shrink(ps: List(Point), cx: Int, cy: Int, e: Int, d: Int, c: Color, t: Int, k: Int) -> List(Path) {
  let ring =
    list.map(ps, fn(p) {
      Point(cx + { p.x - cx } * d / e, cy + { p.y - cy } * d / e)
    })
  let here = paint(Polygon(ring), c, t + k / 2, 8)
  case d <= 6 {
    True -> [here]
    False -> [here, ..shrink(ps, cx, cy, e, d - 6, c, t, k + 1)]
  }
}

// A filled disc, painted as concentric circles from the rim inward.
fn disk(c: Point, r: Int, col: Color, t: Int) -> List(Path) {
  case r <= 5 {
    True -> [paint(Circle(c, { r + 1 } / 2), col, t, r + 1)]
    False -> rings(c, r - 4, col, t, 0)
  }
}

fn rings(c: Point, rr: Int, col: Color, t: Int, k: Int) -> List(Path) {
  case rr <= 4 {
    True -> [paint(Circle(c, 2), col, t + k, 8)]
    False -> [paint(Circle(c, rr), col, t + k, 8), ..rings(c, rr - 6, col, t, k + 1)]
  }
}

// An outlined circle.
fn ring(c: Point, r: Int, w: Int, col: Color, t: Int) -> List(Path) {
  [paint(Circle(c, r), col, t, w)]
}

// A single stroke from a to b.
fn bar(a: Point, b: Point, w: Int, col: Color, t: Int) -> List(Path) {
  [paint(Line(a, b), col, t, w)]
}

// Filled stars: star is a five-pointed star whose first point is at angle
// rot (-90 points straight up); nstar has n points and inner radius ri.
fn star(c: Point, r: Int, rot: Int, col: Color, t: Int) -> List(Path) {
  nstar(c, r, r * 382 / 1000, 5, rot, col, t)
}

fn nstar(c: Point, r: Int, ri: Int, n: Int, rot: Int, col: Color, t: Int) -> List(Path) {
  poly(star_points(c, r, ri, n, rot, 0), col, t)
}

fn star_points(c: Point, r: Int, ri: Int, n: Int, rot: Int, i: Int) -> List(Point) {
  case i == 2 * n {
    True -> []
    False -> {
      let rad = case i % 2 == 0 {
        True -> r
        False -> ri
      }
      [polar(c, rad, rot + i * 180 / n), ..star_points(c, r, ri, n, rot, i + 1)]
    }
  }
}

// An outlined five-pointed star (a pentagram).
fn pentagram(c: Point, r: Int, w: Int, col: Color, t: Int) -> List(Path) {
  let p = fn(k) { polar(c, r, k * 72 - 90) }
  [paint(Polygon([p(0), p(2), p(4), p(1), p(3)]), col, t, w)]
}

// A filled crescent: the disc (c, r) minus the disc (ic, ir), painted with
// horizontal strokes so it sits correctly on any background.
fn crescent(c: Point, r: Int, ic: Point, ir: Int, col: Color, t: Int) -> List(Path) {
  lune(c, r, ic, ir, col, t, c.y - r + 3, 0)
}

fn lune(c: Point, r: Int, ic: Point, ir: Int, col: Color, t: Int, y: Int, k: Int) -> List(Path) {
  case y > c.y + r - 3 {
    True -> []
    False -> {
      let half = isqrt(r * r - { y - c.y } * { y - c.y })
      let a = c.x - half
      let b = c.x + half
      let dy = y - ic.y
      let tk = t + k / 3
      let here = case abs(dy) < ir {
        True -> {
          let ih = isqrt(ir * ir - dy * dy)
          list.append(
            span(a, min(b, ic.x - ih), y, col, tk),
            span(max(a, ic.x + ih), b, y, col, tk),
          )
        }
        False -> span(a, b, y, col, tk)
      }
      list.append(here, lune(c, r, ic, ir, col, t, y + 3, k + 1))
    }
  }
}

fn span(a: Int, b: Int, y: Int, col: Color, t: Int) -> List(Path) {
  case b - a < 2 {
    True -> []
    False ->
      case b - a < 6 {
        True -> [paint(Line(Point(a + 1, y), Point(b - 1, y)), col, t, 6)]
        False -> [paint(Line(Point(a + 3, y), Point(b - 3, y)), col, t, 6)]
      }
  }
}

// A diagonal band of half-width hw from corner (ax, ay) to the opposite
// corner (zx, zy) of a rectangle, clipped to that rectangle.
fn band(ax: Int, ay: Int, zx: Int, zy: Int, hw: Int, col: Color, t: Int) -> List(Path) {
  let dx = abs(zx - ax)
  let dy = abs(zy - ay)
  let l = isqrt(dx * dx + dy * dy)
  let d = hw * l / dy
  let e = hw * l / dx
  let sx = sign(zx - ax)
  let sy = sign(zy - ay)
  poly(
    [
      Point(ax + sx * d, ay),
      Point(zx, zy - sy * e),
      Point(zx, zy),
      Point(zx - sx * d, zy),
      Point(ax, ay + sy * e),
      Point(ax, ay),
    ],
    col,
    t,
  )
}

// A sun: a disc with n triangular rays of length len.
fn sun(c: Point, r: Int, n: Int, len: Int, col: Color, t: Int) -> List(Path) {
  list.append(disk(c, r, col, t), rays(c, r, n, len, col, t + 10, 0))
}

fn rays(c: Point, r: Int, n: Int, len: Int, col: Color, t: Int, i: Int) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let a = i * 360 / n
      let half = 150 / n
      list.append(
        poly([polar(c, r - 2, a - half), polar(c, r + len, a), polar(c, r - 2, a + half)], col, t),
        rays(c, r, n, len, col, t, i + 1),
      )
    }
  }
}

// The Union Jack, filling a rectangle.
fn union_jack(x0: Int, y0: Int, x1: Int, y1: Int, t: Int) -> List(Path) {
  let h = y1 - y0
  let cx = { x0 + x1 } / 2
  let cy = { y0 + y1 } / 2
  let white = Rgb(255, 255, 255)
  let red = Rgb(200, 16, 46)
  list.flatten([
    rect(x0, y0, x1, y1, Rgb(1, 33, 105), t),
    band(x0, y0, x1, y1, h / 10, white, t + 15),
    band(x0, y1, x1, y0, h / 10, white, t + 15),
    band(x0, y0, x1, y1, h / 30, red, t + 25),
    band(x0, y1, x1, y0, h / 30, red, t + 25),
    rect(cx - h / 6, y0, cx + h / 6, y1, white, t + 35),
    rect(x0, cy - h / 6, x1, cy + h / 6, white, t + 35),
    rect(cx - h / 10, y0, cx + h / 10, y1, red, t + 40),
    rect(x0, cy - h / 10, x1, cy + h / 10, red, t + 40),
  ])
}
`],["world_flags_m_z",`// World flags, M to Z: 96 flags in alphabetical order. draw(n) paints
// the nth one. In the app, pick a country from the list beside the controls
// (or on the world map behind the thank-you button), and the slider then
// scrubs through its flag being painted. Each flag is built from the
// extension's shapes, colors, and easing. Detailed emblems
// (coats of arms, animals, text) are simplified to basic shapes.

fn draw(shape_slider: Int) -> List(Path) {
  case shape_slider {
    0 -> madagascar()
    1 -> malawi()
    2 -> malaysia()
    3 -> maldives()
    4 -> mali()
    5 -> malta()
    6 -> marshall_islands()
    7 -> mauritania()
    8 -> mauritius()
    9 -> mexico()
    10 -> micronesia()
    11 -> moldova()
    12 -> monaco()
    13 -> mongolia()
    14 -> montenegro()
    15 -> morocco()
    16 -> mozambique()
    17 -> myanmar()
    18 -> namibia()
    19 -> nauru()
    20 -> nepal()
    21 -> netherlands()
    22 -> new_zealand()
    23 -> nicaragua()
    24 -> niger()
    25 -> nigeria()
    26 -> north_korea()
    27 -> north_macedonia()
    28 -> norway()
    29 -> oman()
    30 -> pakistan()
    31 -> palau()
    32 -> palestine()
    33 -> panama()
    34 -> papua_new_guinea()
    35 -> paraguay()
    36 -> peru()
    37 -> philippines()
    38 -> poland()
    39 -> portugal()
    40 -> qatar()
    41 -> romania()
    42 -> russia()
    43 -> rwanda()
    44 -> saint_kitts_and_nevis()
    45 -> saint_lucia()
    46 -> saint_vincent()
    47 -> samoa()
    48 -> san_marino()
    49 -> sao_tome()
    50 -> saudi_arabia()
    51 -> senegal()
    52 -> serbia()
    53 -> seychelles()
    54 -> sierra_leone()
    55 -> singapore()
    56 -> slovakia()
    57 -> slovenia()
    58 -> solomon_islands()
    59 -> somalia()
    60 -> south_africa()
    61 -> south_korea()
    62 -> south_sudan()
    63 -> spain()
    64 -> sri_lanka()
    65 -> sudan()
    66 -> suriname()
    67 -> sweden()
    68 -> switzerland()
    69 -> syria()
    70 -> taiwan()
    71 -> tajikistan()
    72 -> tanzania()
    73 -> thailand()
    74 -> timor_leste()
    75 -> togo()
    76 -> tonga()
    77 -> trinidad_and_tobago()
    78 -> tunisia()
    79 -> turkey()
    80 -> turkmenistan()
    81 -> tuvalu()
    82 -> uganda()
    83 -> ukraine()
    84 -> united_arab_emirates()
    85 -> united_kingdom()
    86 -> united_states()
    87 -> uruguay()
    88 -> uzbekistan()
    89 -> vanuatu()
    90 -> vatican()
    91 -> venezuela()
    92 -> vietnam()
    93 -> yemen()
    94 -> zambia()
    _ -> zimbabwe()
  }
}

fn madagascar() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, -150, 300, Rgb(255, 255, 255), 0),
    hstripes(-150, -300, 450, 300, [Rgb(252, 61, 50), Rgb(0, 126, 58)], 0),
  ])
}

fn malawi() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, -100, Rgb(0, 0, 0), 0),
    sun(Point(0, -100), 65, 31, 60, Rgb(206, 17, 38), 10),
    rect(-450, -100, 450, 100, Rgb(206, 17, 38), 30),
    rect(-450, 100, 450, 300, Rgb(51, 153, 0), 30),
  ])
}

fn malaysia() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(204, 0, 1), Rgb(255, 255, 255), Rgb(204, 0, 1), Rgb(255, 255, 255), Rgb(204, 0, 1), Rgb(255, 255, 255), Rgb(204, 0, 1), Rgb(255, 255, 255), Rgb(204, 0, 1), Rgb(255, 255, 255), Rgb(204, 0, 1), Rgb(255, 255, 255), Rgb(204, 0, 1), Rgb(255, 255, 255)], 0),
    rect(-450, -225, 0, 32, Rgb(1, 0, 102), 25),
    crescent(Point(-300, -96), 85, Point(-268, -96), 72, Rgb(255, 204, 0), 40),
    nstar(Point(-165, -96), 62, 28, 14, -90, Rgb(255, 204, 0), 50),
  ])
}

fn maldives() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, 300, Rgb(210, 16, 52), 0),
    rect(-300, -150, 300, 150, Rgb(0, 126, 58), 25),
    crescent(Point(20, 0), 100, Point(55, 0), 85, Rgb(255, 255, 255), 40),
  ])
}

fn mali() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    vbands(w, h, [Rgb(20, 181, 58), Rgb(252, 209, 22), Rgb(206, 17, 38)], 0),
  ])
}

fn malta() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    vbands(w, h, [Rgb(255, 255, 255), Rgb(207, 20, 43)], 0),
    rect(-385, -275, -355, -165, Rgb(170, 170, 170), 35),
    rect(-425, -235, -315, -205, Rgb(170, 170, 170), 35),
  ])
}

fn marshall_islands() -> List(Path) {
  let w = 900
  let h = 474
  list.flatten([
    rect(-450, -237, 450, 237, Rgb(0, 56, 147), 0),
    poly([Point(-450, 237), Point(450, -237), Point(450, -157)], Rgb(221, 117, 0), 25),
    poly([Point(-450, 237), Point(450, -157), Point(450, -77)], Rgb(255, 255, 255), 30),
    nstar(Point(-280, -120), 90, 32, 24, -90, Rgb(255, 255, 255), 40),
  ])
}

fn mauritania() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, 300, Rgb(0, 98, 51), 0),
    rect(-450, -300, 450, -210, Rgb(210, 16, 52), 20),
    rect(-450, 210, 450, 300, Rgb(210, 16, 52), 20),
    crescent(Point(0, 20), 150, Point(0, -30), 135, Rgb(255, 215, 0), 35),
    star(Point(0, -70), 55, -90, Rgb(255, 215, 0), 50),
  ])
}

fn mauritius() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(234, 40, 57), Rgb(26, 32, 108), Rgb(255, 213, 0), Rgb(0, 165, 81)], 0),
  ])
}

fn mexico() -> List(Path) {
  let w = 875
  let h = 500
  list.flatten([
    vbands(w, h, [Rgb(0, 104, 71), Rgb(255, 255, 255), Rgb(206, 17, 38)], 0),
    [paint(Arc(Point(0, 0), 82, 20, 160), Rgb(0, 104, 71), 30, 12)],
    poly([Point(0, -20), Point(-90, -90), Point(-40, 30)], Rgb(130, 80, 30), 40),
    poly([Point(0, -20), Point(90, -90), Point(40, 30)], Rgb(130, 80, 30), 40),
    disk(Point(0, -10), 32, Rgb(130, 80, 30), 45),
    [paint(Bezier(Point(-60, 50), Point(-20, 20), Point(20, 80), Point(60, 40)), Rgb(0, 140, 70), 55, 8)],
  ])
}

fn micronesia() -> List(Path) {
  let w = 900
  let h = 474
  list.flatten([
    rect(-450, -237, 450, 237, Rgb(117, 178, 221), 0),
    star(Point(0, -120), 45, -90, Rgb(255, 255, 255), 40),
    star(Point(0, 120), 45, -90, Rgb(255, 255, 255), 40),
    star(Point(-120, 0), 45, -90, Rgb(255, 255, 255), 40),
    star(Point(120, 0), 45, -90, Rgb(255, 255, 255), 40),
  ])
}

fn moldova() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    vbands(w, h, [Rgb(0, 70, 174), Rgb(255, 210, 0), Rgb(204, 9, 47)], 0),
    poly([Point(0, -40), Point(-90, -100), Point(-50, 40)], Rgb(170, 110, 50), 30),
    poly([Point(0, -40), Point(90, -100), Point(50, 40)], Rgb(170, 110, 50), 30),
    poly([Point(-35, -30), Point(35, -30), Point(35, 40), Point(0, 70), Point(-35, 40)], Rgb(204, 9, 47), 40),
    rect(-35, 5, 35, 40, Rgb(0, 70, 174), 45),
    disk(Point(0, -75), 18, Rgb(170, 110, 50), 50),
  ])
}

fn monaco() -> List(Path) {
  let w = 750
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(206, 17, 38), Rgb(255, 255, 255)], 0),
  ])
}

fn mongolia() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    vbands(w, h, [Rgb(196, 39, 46), Rgb(1, 94, 183), Rgb(196, 39, 46)], 0),
    poly([Point(-325, -125), Point(-275, -125), Point(-300, -190)], Rgb(249, 207, 2), 30),
    disk(Point(-300, -85), 25, Rgb(249, 207, 2), 35),
    crescent(Point(-300, -40), 30, Point(-300, -55), 30, Rgb(249, 207, 2), 40),
    rect(-340, -5, -260, 10, Rgb(249, 207, 2), 45),
    poly([Point(-340, 20), Point(-260, 20), Point(-300, 45)], Rgb(249, 207, 2), 45),
    disk(Point(-300, 85), 32, Rgb(249, 207, 2), 50),
    rect(-340, 130, -260, 145, Rgb(249, 207, 2), 55),
    rect(-365, -5, -350, 145, Rgb(249, 207, 2), 55),
    rect(-250, -5, -235, 145, Rgb(249, 207, 2), 55),
  ])
}

fn montenegro() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    rect(-450, -225, 450, 225, Rgb(212, 175, 55), 0),
    rect(-420, -195, 420, 195, Rgb(196, 0, 0), 15),
    poly([Point(0, -110), Point(45, 0), Point(0, 120), Point(-45, 0)], Rgb(212, 175, 55), 30),
    poly([Point(-25, -40), Point(-170, -130), Point(-120, 40)], Rgb(212, 175, 55), 35),
    poly([Point(25, -40), Point(170, -130), Point(120, 40)], Rgb(212, 175, 55), 35),
    disk(Point(-40, -125), 22, Rgb(212, 175, 55), 40),
    disk(Point(40, -125), 22, Rgb(212, 175, 55), 40),
    rect(-30, -175, 30, -150, Rgb(212, 175, 55), 45),
  ])
}

fn morocco() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, 300, Rgb(193, 39, 45), 0),
    pentagram(Point(0, 15), 140, 22, Rgb(0, 98, 51), 30),
  ])
}

fn mozambique() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, -110, Rgb(0, 151, 57), 0),
    rect(-450, -110, 450, 110, Rgb(255, 255, 255), 0),
    rect(-450, -90, 450, 90, Rgb(0, 0, 0), 15),
    rect(-450, 110, 450, 300, Rgb(252, 225, 0), 0),
    poly([Point(-450, -300), Point(-450, 300), Point(-90, 0)], Rgb(210, 16, 52), 25),
    star(Point(-330, 0), 75, -90, Rgb(252, 225, 0), 40),
    rect(-370, -10, -290, 30, Rgb(255, 255, 255), 50),
    bar(Point(-380, 50), Point(-290, -50), 8, Rgb(0, 0, 0), 55),
  ])
}

fn myanmar() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(254, 203, 0), Rgb(52, 178, 51), Rgb(234, 40, 57)], 0),
    star(Point(0, 25), 210, -90, Rgb(255, 255, 255), 40),
  ])
}

fn namibia() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    poly([Point(-450, -300), Point(450, -300), Point(-450, 300)], Rgb(0, 53, 128), 0),
    poly([Point(450, -300), Point(450, 300), Point(-450, 300)], Rgb(0, 149, 67), 0),
    band(-450, 300, 450, -300, 90, Rgb(255, 255, 255), 25),
    band(-450, 300, 450, -300, 65, Rgb(211, 17, 69), 30),
    sun(Point(-280, -170), 40, 12, 45, Rgb(255, 206, 0), 40),
  ])
}

fn nauru() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    rect(-450, -225, 450, 225, Rgb(0, 43, 127), 0),
    rect(-450, -12, 450, 12, Rgb(255, 196, 0), 20),
    nstar(Point(-240, 100), 70, 35, 12, -90, Rgb(255, 255, 255), 35),
  ])
}

fn nepal() -> List(Path) {
  let w = 600
  let h = 600
  list.flatten([
    poly([Point(-270, -300), Point(-270, 20), Point(230, 20)], Rgb(0, 56, 147), 0),
    poly([Point(-270, -70), Point(-270, 300), Point(270, 300)], Rgb(0, 56, 147), 0),
    poly([Point(-250, -255), Point(-250, 0), Point(175, 0)], Rgb(220, 20, 60), 20),
    poly([Point(-250, -25), Point(-250, 280), Point(215, 280)], Rgb(220, 20, 60), 20),
    crescent(Point(-145, -95), 55, Point(-145, -125), 55, Rgb(255, 255, 255), 40),
    disk(Point(-145, -80), 22, Rgb(255, 255, 255), 45),
    nstar(Point(-145, 175), 60, 38, 12, -90, Rgb(255, 255, 255), 50),
  ])
}

fn netherlands() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(174, 28, 40), Rgb(255, 255, 255), Rgb(33, 70, 139)], 0),
  ])
}

fn new_zealand() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    rect(0, -225, 450, 225, Rgb(1, 33, 105), 0),
    rect(-450, 0, 0, 225, Rgb(1, 33, 105), 0),
    union_jack(-450, -225, 0, 0, 0),
    star(Point(310, -150), 42, -90, Rgb(255, 255, 255), 50),
    star(Point(310, -150), 34, -90, Rgb(200, 16, 46), 55),
    star(Point(220, -10), 42, -90, Rgb(255, 255, 255), 50),
    star(Point(220, -10), 34, -90, Rgb(200, 16, 46), 55),
    star(Point(380, -40), 38, -90, Rgb(255, 255, 255), 50),
    star(Point(380, -40), 30, -90, Rgb(200, 16, 46), 55),
    star(Point(305, 160), 48, -90, Rgb(255, 255, 255), 50),
    star(Point(305, 160), 40, -90, Rgb(200, 16, 46), 55),
  ])
}

fn nicaragua() -> List(Path) {
  let w = 900
  let h = 540
  list.flatten([
    hbands(w, h, [Rgb(0, 103, 198), Rgb(255, 255, 255), Rgb(0, 103, 198)], 0),
    ring(Point(0, 0), 60, 10, Rgb(200, 160, 0), 30),
    poly([Point(-40, 30), Point(40, 30), Point(0, -40)], Rgb(0, 140, 90), 40),
  ])
}

fn niger() -> List(Path) {
  let w = 700
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(224, 82, 6), Rgb(255, 255, 255), Rgb(13, 176, 43)], 0),
    disk(Point(0, 0), 85, Rgb(224, 82, 6), 30),
  ])
}

fn nigeria() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    vbands(w, h, [Rgb(0, 135, 81), Rgb(255, 255, 255), Rgb(0, 135, 81)], 0),
  ])
}

fn north_korea() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    rect(-450, -225, 450, 225, Rgb(2, 79, 162), 0),
    rect(-450, -150, 450, 150, Rgb(255, 255, 255), 15),
    rect(-450, -137, 450, 137, Rgb(237, 28, 39), 25),
    disk(Point(-150, 0), 100, Rgb(255, 255, 255), 35),
    star(Point(-150, 0), 95, -90, Rgb(237, 28, 39), 50),
  ])
}

fn north_macedonia() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    rect(-450, -225, 450, 225, Rgb(206, 32, 40), 0),
    poly([Point(0, 0), Point(-45, -225), Point(45, -225)], Rgb(248, 228, 18), 20),
    poly([Point(0, 0), Point(-45, 225), Point(45, 225)], Rgb(248, 228, 18), 20),
    poly([Point(0, 0), Point(-450, -45), Point(-450, 45)], Rgb(248, 228, 18), 20),
    poly([Point(0, 0), Point(450, -45), Point(450, 45)], Rgb(248, 228, 18), 20),
    poly([Point(0, 0), Point(-450, -225), Point(-330, -225)], Rgb(248, 228, 18), 25),
    poly([Point(0, 0), Point(450, -225), Point(330, -225)], Rgb(248, 228, 18), 25),
    poly([Point(0, 0), Point(-450, 225), Point(-330, 225)], Rgb(248, 228, 18), 25),
    poly([Point(0, 0), Point(450, 225), Point(330, 225)], Rgb(248, 228, 18), 25),
    disk(Point(0, 0), 80, Rgb(206, 32, 40), 40),
    disk(Point(0, 0), 66, Rgb(248, 228, 18), 45),
  ])
}

fn norway() -> List(Path) {
  let w = 824
  let h = 600
  list.flatten([
    rect(-412, -300, 412, 300, Rgb(186, 12, 47), 0),
    rect(-187, -300, -37, 300, Rgb(255, 255, 255), 25),
    rect(-412, -75, 412, 75, Rgb(255, 255, 255), 25),
    rect(-150, -300, -75, 300, Rgb(0, 32, 91), 40),
    rect(-412, -37, 412, 37, Rgb(0, 32, 91), 40),
  ])
}

fn oman() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(255, 255, 255), Rgb(219, 22, 30), Rgb(0, 128, 0)], 0),
    rect(-450, -225, -300, 225, Rgb(219, 22, 30), 20),
    bar(Point(-420, -200), Point(-330, -110), 8, Rgb(255, 255, 255), 40),
    bar(Point(-330, -200), Point(-420, -110), 8, Rgb(255, 255, 255), 40),
    bar(Point(-375, -205), Point(-375, -110), 10, Rgb(255, 255, 255), 45),
  ])
}

fn pakistan() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, -225, 300, Rgb(255, 255, 255), 0),
    rect(-225, -300, 450, 300, Rgb(1, 65, 28), 0),
    crescent(Point(110, 0), 150, Point(150, -40), 135, Rgb(255, 255, 255), 35),
    star(Point(185, -85), 45, -45, Rgb(255, 255, 255), 50),
  ])
}

fn palau() -> List(Path) {
  let w = 880
  let h = 550
  list.flatten([
    rect(-440, -275, 440, 275, Rgb(0, 153, 255), 0),
    disk(Point(-55, 0), 165, Rgb(255, 222, 0), 30),
  ])
}

fn palestine() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(0, 0, 0), Rgb(255, 255, 255), Rgb(0, 122, 61)], 0),
    poly([Point(-450, -225), Point(-450, 225), Point(-150, 0)], Rgb(206, 17, 38), 25),
  ])
}

fn panama() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 0, 0, Rgb(255, 255, 255), 0),
    rect(0, -300, 450, 0, Rgb(218, 18, 26), 0),
    rect(-450, 0, 0, 300, Rgb(0, 82, 147), 0),
    rect(0, 0, 450, 300, Rgb(255, 255, 255), 0),
    star(Point(-225, -150), 65, -90, Rgb(0, 82, 147), 40),
    star(Point(225, 150), 65, -90, Rgb(218, 18, 26), 40),
  ])
}

fn papua_new_guinea() -> List(Path) {
  let w = 800
  let h = 600
  list.flatten([
    poly([Point(-400, -300), Point(400, -300), Point(400, 300)], Rgb(206, 17, 38), 0),
    poly([Point(-400, -300), Point(400, 300), Point(-400, 300)], Rgb(0, 0, 0), 0),
    [paint(Bezier(Point(40, -170), Point(180, -250), Point(240, -60), Point(320, -150)), Rgb(252, 209, 22), 30, 26)],
    [paint(Bezier(Point(120, -150), Point(160, -40), Point(240, 0), Point(300, 40)), Rgb(252, 209, 22), 40, 10)],
    star(Point(-200, -10), 30, -90, Rgb(255, 255, 255), 45),
    star(Point(-290, 100), 30, -90, Rgb(255, 255, 255), 45),
    star(Point(-120, 110), 30, -90, Rgb(255, 255, 255), 45),
    star(Point(-210, 230), 32, -90, Rgb(255, 255, 255), 45),
    star(Point(-165, 150), 15, -90, Rgb(255, 255, 255), 45),
  ])
}

fn paraguay() -> List(Path) {
  let w = 900
  let h = 495
  list.flatten([
    hbands(w, h, [Rgb(213, 43, 30), Rgb(255, 255, 255), Rgb(0, 56, 168)], 0),
    ring(Point(0, 0), 60, 12, Rgb(0, 140, 70), 30),
    star(Point(0, 0), 28, -90, Rgb(252, 209, 22), 40),
  ])
}

fn peru() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    vbands(w, h, [Rgb(217, 16, 35), Rgb(255, 255, 255), Rgb(217, 16, 35)], 0),
  ])
}

fn philippines() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(0, 56, 168), Rgb(206, 17, 38)], 0),
    poly([Point(-450, -225), Point(-450, 225), Point(-60, 0)], Rgb(255, 255, 255), 20),
    sun(Point(-320, 0), 42, 8, 42, Rgb(252, 209, 22), 35),
    star(Point(-415, -170), 18, -90, Rgb(252, 209, 22), 50),
    star(Point(-415, 170), 18, -90, Rgb(252, 209, 22), 50),
    star(Point(-120, 0), 18, -90, Rgb(252, 209, 22), 50),
  ])
}

fn poland() -> List(Path) {
  let w = 880
  let h = 550
  list.flatten([
    hbands(w, h, [Rgb(255, 255, 255), Rgb(220, 20, 60)], 0),
  ])
}

fn portugal() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, -90, 300, Rgb(0, 102, 0), 0),
    rect(-90, -300, 450, 300, Rgb(255, 0, 0), 0),
    ring(Point(-90, 0), 115, 12, Rgb(255, 230, 0), 30),
    bar(Point(-205, 0), Point(25, 0), 8, Rgb(255, 230, 0), 35),
    bar(Point(-90, -115), Point(-90, 115), 8, Rgb(255, 230, 0), 35),
    poly([Point(-150, -70), Point(-30, -70), Point(-30, 40), Point(-90, 85), Point(-150, 40)], Rgb(255, 0, 0), 40),
    poly([Point(-130, -50), Point(-50, -50), Point(-50, 30), Point(-90, 60), Point(-130, 30)], Rgb(255, 255, 255), 45),
    rect(-99, -34, -81, -16, Rgb(0, 40, 140), 55),
    rect(-99, -4, -81, 14, Rgb(0, 40, 140), 55),
    rect(-99, 26, -81, 44, Rgb(0, 40, 140), 55),
    rect(-124, -4, -106, 14, Rgb(0, 40, 140), 55),
    rect(-74, -4, -56, 14, Rgb(0, 40, 140), 55),
  ])
}

fn qatar() -> List(Path) {
  let w = 900
  let h = 354
  list.flatten([
    rect(-450, -177, 450, 177, Rgb(138, 21, 56), 0),
    rect(-450, -177, -200, 177, Rgb(255, 255, 255), 20),
    poly([Point(-200, -177), Point(-130, -157), Point(-200, -138)], Rgb(255, 255, 255), 30),
    poly([Point(-200, -138), Point(-130, -118), Point(-200, -98)], Rgb(255, 255, 255), 30),
    poly([Point(-200, -98), Point(-130, -79), Point(-200, -59)], Rgb(255, 255, 255), 30),
    poly([Point(-200, -59), Point(-130, -40), Point(-200, -20)], Rgb(255, 255, 255), 30),
    poly([Point(-200, -20), Point(-130, 0), Point(-200, 20)], Rgb(255, 255, 255), 30),
    poly([Point(-200, 20), Point(-130, 39), Point(-200, 59)], Rgb(255, 255, 255), 30),
    poly([Point(-200, 59), Point(-130, 78), Point(-200, 98)], Rgb(255, 255, 255), 30),
    poly([Point(-200, 98), Point(-130, 118), Point(-200, 137)], Rgb(255, 255, 255), 30),
    poly([Point(-200, 137), Point(-130, 157), Point(-200, 177)], Rgb(255, 255, 255), 30),
  ])
}

fn romania() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    vbands(w, h, [Rgb(0, 43, 127), Rgb(252, 209, 22), Rgb(206, 17, 38)], 0),
  ])
}

fn russia() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(255, 255, 255), Rgb(0, 57, 166), Rgb(213, 43, 30)], 0),
  ])
}

fn rwanda() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(0, 161, 222), Rgb(0, 161, 222), Rgb(250, 210, 1), Rgb(32, 96, 61)], 0),
    sun(Point(300, -170), 40, 24, 32, Rgb(250, 210, 1), 30),
  ])
}

fn saint_kitts_and_nevis() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    poly([Point(-450, -300), Point(450, -300), Point(-450, 300)], Rgb(0, 158, 73), 0),
    poly([Point(450, -300), Point(450, 300), Point(-450, 300)], Rgb(206, 17, 38), 0),
    band(-450, 300, 450, -300, 85, Rgb(252, 209, 22), 25),
    band(-450, 300, 450, -300, 60, Rgb(0, 0, 0), 30),
    star(Point(-130, 87), 45, -124, Rgb(255, 255, 255), 45),
    star(Point(130, -87), 45, -124, Rgb(255, 255, 255), 45),
  ])
}

fn saint_lucia() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    rect(-450, -225, 450, 225, Rgb(102, 204, 255), 0),
    poly([Point(-140, 180), Point(140, 180), Point(0, -190)], Rgb(255, 255, 255), 25),
    poly([Point(-110, 180), Point(110, 180), Point(0, -145)], Rgb(0, 0, 0), 35),
    poly([Point(-140, 180), Point(140, 180), Point(0, 0)], Rgb(252, 209, 22), 45),
  ])
}

fn saint_vincent() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    vbands(w, h, [Rgb(0, 114, 198), Rgb(252, 209, 22), Rgb(252, 209, 22), Rgb(0, 158, 96)], 0),
    poly([Point(-75, -110), Point(-35, -50), Point(-75, 10), Point(-115, -50)], Rgb(0, 158, 96), 40),
    poly([Point(75, -110), Point(115, -50), Point(75, 10), Point(35, -50)], Rgb(0, 158, 96), 40),
    poly([Point(0, 10), Point(40, 70), Point(0, 130), Point(-40, 70)], Rgb(0, 158, 96), 40),
  ])
}

fn samoa() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    rect(-450, -225, 450, 225, Rgb(206, 17, 38), 0),
    rect(-450, -225, 0, 0, Rgb(0, 43, 127), 20),
    star(Point(-225, -175), 28, -90, Rgb(255, 255, 255), 40),
    star(Point(-305, -110), 28, -90, Rgb(255, 255, 255), 40),
    star(Point(-150, -125), 28, -90, Rgb(255, 255, 255), 40),
    star(Point(-225, -45), 33, -90, Rgb(255, 255, 255), 40),
    star(Point(-180, -90), 14, -90, Rgb(255, 255, 255), 40),
  ])
}

fn san_marino() -> List(Path) {
  let w = 800
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(255, 255, 255), Rgb(94, 182, 228)], 0),
    [paint(Arc(Point(0, 0), 100, 20, 160), Rgb(0, 140, 70), 30, 12)],
    poly([Point(-60, -80), Point(60, -80), Point(60, 30), Point(0, 80), Point(-60, 30)], Rgb(94, 182, 228), 35),
    rect(-45, -60, -25, 10, Rgb(255, 255, 255), 45),
    rect(-10, -60, 10, 10, Rgb(255, 255, 255), 45),
    rect(25, -60, 45, 10, Rgb(255, 255, 255), 45),
    poly([Point(-49, -60), Point(-21, -60), Point(-35, -85)], Rgb(255, 255, 255), 50),
    poly([Point(-14, -60), Point(14, -60), Point(0, -85)], Rgb(255, 255, 255), 50),
    poly([Point(21, -60), Point(49, -60), Point(35, -85)], Rgb(255, 255, 255), 50),
  ])
}

fn sao_tome() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(18, 173, 43), Rgb(18, 173, 43), Rgb(255, 206, 0), Rgb(255, 206, 0), Rgb(255, 206, 0), Rgb(18, 173, 43), Rgb(18, 173, 43)], 0),
    poly([Point(-450, -225), Point(-450, 225), Point(-200, 0)], Rgb(210, 16, 52), 25),
    star(Point(0, 0), 55, -90, Rgb(0, 0, 0), 40),
    star(Point(200, 0), 55, -90, Rgb(0, 0, 0), 40),
  ])
}

fn saudi_arabia() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, 300, Rgb(0, 108, 53), 0),
    [paint(Bezier(Point(-250, -60), Point(-150, -160), Point(-50, 20), Point(50, -80)), Rgb(255, 255, 255), 30, 14)],
    [paint(Bezier(Point(0, -60), Point(80, -160), Point(160, 20), Point(250, -80)), Rgb(255, 255, 255), 35, 14)],
    bar(Point(-250, 100), Point(230, 100), 14, Rgb(255, 255, 255), 45),
    rect(-270, 80, -250, 120, Rgb(255, 255, 255), 50),
  ])
}

fn senegal() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    vbands(w, h, [Rgb(0, 133, 63), Rgb(253, 239, 66), Rgb(227, 27, 35)], 0),
    star(Point(0, 0), 80, -90, Rgb(0, 133, 63), 40),
  ])
}

fn serbia() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(198, 54, 60), Rgb(12, 64, 118), Rgb(255, 255, 255)], 0),
    poly([Point(-260, -110), Point(-140, -110), Point(-140, 40), Point(-200, 90), Point(-260, 40)], Rgb(198, 54, 60), 30),
    rect(-210, -95, -190, 70, Rgb(255, 255, 255), 40),
    rect(-250, -35, -150, -15, Rgb(255, 255, 255), 40),
    rect(-240, -150, -160, -120, Rgb(212, 175, 55), 45),
  ])
}

fn seychelles() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    poly([Point(-450, 225), Point(-450, -225), Point(-150, -225)], Rgb(0, 63, 135), 0),
    poly([Point(-450, 225), Point(-150, -225), Point(150, -225)], Rgb(252, 216, 86), 10),
    poly([Point(-450, 225), Point(150, -225), Point(450, -225), Point(450, -75)], Rgb(214, 40, 40), 20),
    poly([Point(-450, 225), Point(450, -75), Point(450, 75)], Rgb(255, 255, 255), 30),
    poly([Point(-450, 225), Point(450, 75), Point(450, 225)], Rgb(0, 122, 61), 40),
  ])
}

fn sierra_leone() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(30, 181, 58), Rgb(255, 255, 255), Rgb(0, 114, 198)], 0),
  ])
}

fn singapore() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(238, 36, 57), Rgb(255, 255, 255)], 0),
    crescent(Point(-290, -150), 100, Point(-250, -150), 92, Rgb(255, 255, 255), 30),
    star(Point(-215, -200), 17, -90, Rgb(255, 255, 255), 45),
    star(Point(-167, -165), 17, -90, Rgb(255, 255, 255), 45),
    star(Point(-186, -110), 17, -90, Rgb(255, 255, 255), 45),
    star(Point(-244, -110), 17, -90, Rgb(255, 255, 255), 45),
    star(Point(-263, -165), 17, -90, Rgb(255, 255, 255), 45),
  ])
}

fn slovakia() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(255, 255, 255), Rgb(11, 78, 162), Rgb(238, 28, 37)], 0),
    poly([Point(-330, -180), Point(-70, -180), Point(-70, 40), Point(-200, 180), Point(-330, 40)], Rgb(255, 255, 255), 25),
    poly([Point(-315, -165), Point(-85, -165), Point(-85, 35), Point(-200, 160), Point(-315, 35)], Rgb(238, 28, 37), 30),
    disk(Point(-200, 115), 40, Rgb(11, 78, 162), 40),
    disk(Point(-255, 100), 30, Rgb(11, 78, 162), 40),
    disk(Point(-145, 100), 30, Rgb(11, 78, 162), 40),
    rect(-212, -140, -188, 70, Rgb(255, 255, 255), 50),
    rect(-270, -100, -130, -78, Rgb(255, 255, 255), 50),
    rect(-250, -40, -150, -18, Rgb(255, 255, 255), 50),
  ])
}

fn slovenia() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(255, 255, 255), Rgb(0, 93, 164), Rgb(237, 28, 36)], 0),
    poly([Point(-290, -150), Point(-160, -150), Point(-160, -20), Point(-225, 40), Point(-290, -20)], Rgb(237, 28, 36), 30),
    poly([Point(-280, -140), Point(-170, -140), Point(-170, -25), Point(-225, 28), Point(-280, -25)], Rgb(0, 93, 164), 35),
    poly([Point(-265, -20), Point(-185, -20), Point(-225, -90)], Rgb(255, 255, 255), 45),
    star(Point(-245, -120), 10, -90, Rgb(255, 221, 0), 55),
    star(Point(-205, -120), 10, -90, Rgb(255, 221, 0), 55),
    star(Point(-225, -105), 10, -90, Rgb(255, 221, 0), 55),
  ])
}

fn solomon_islands() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    poly([Point(-450, -225), Point(450, -225), Point(-450, 225)], Rgb(0, 81, 186), 0),
    poly([Point(450, -225), Point(450, 225), Point(-450, 225)], Rgb(33, 94, 33), 0),
    band(-450, 225, 450, -225, 22, Rgb(252, 209, 22), 25),
    star(Point(-380, -175), 25, -90, Rgb(255, 255, 255), 40),
    star(Point(-240, -175), 25, -90, Rgb(255, 255, 255), 40),
    star(Point(-310, -125), 25, -90, Rgb(255, 255, 255), 40),
    star(Point(-380, -70), 25, -90, Rgb(255, 255, 255), 40),
    star(Point(-240, -70), 25, -90, Rgb(255, 255, 255), 40),
  ])
}

fn somalia() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, 300, Rgb(65, 137, 221), 0),
    star(Point(0, 0), 130, -90, Rgb(255, 255, 255), 40),
  ])
}

fn south_africa() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, 0, Rgb(224, 60, 49), 0),
    rect(-450, 0, 450, 300, Rgb(0, 35, 149), 0),
    band(-450, -300, -60, 0, 100, Rgb(255, 255, 255), 20),
    band(-450, 300, -60, 0, 100, Rgb(255, 255, 255), 20),
    rect(-160, -100, 450, 100, Rgb(255, 255, 255), 20),
    band(-450, -300, -60, 0, 60, Rgb(0, 122, 77), 30),
    band(-450, 300, -60, 0, 60, Rgb(0, 122, 77), 30),
    rect(-120, -60, 450, 60, Rgb(0, 122, 77), 30),
    poly([Point(-450, -235), Point(-450, 235), Point(-140, 0)], Rgb(255, 184, 28), 40),
    poly([Point(-450, -190), Point(-450, 190), Point(-200, 0)], Rgb(0, 0, 0), 45),
  ])
}

fn south_korea() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, 300, Rgb(255, 255, 255), 0),
    disk(Point(0, 0), 120, Rgb(205, 46, 58), 20),
    poly([Point(120, 0), Point(116, 31), Point(104, 60), Point(85, 85), Point(60, 104), Point(31, 116), Point(0, 120), Point(-31, 116), Point(-60, 104), Point(-85, 85), Point(-104, 60), Point(-116, 31), Point(-120, 0)], Rgb(0, 71, 160), 30),
    disk(Point(-60, 0), 60, Rgb(205, 46, 58), 40),
    disk(Point(60, 0), 60, Rgb(0, 71, 160), 40),
    bar(Point(-206, -91), Point(-162, -157), 14, Rgb(0, 0, 0), 50),
    bar(Point(-230, -107), Point(-185, -173), 14, Rgb(0, 0, 0), 50),
    bar(Point(-253, -122), Point(-208, -189), 14, Rgb(0, 0, 0), 50),
    bar(Point(162, -157), Point(206, -91), 14, Rgb(0, 0, 0), 50),
    bar(Point(185, -173), Point(230, -107), 14, Rgb(0, 0, 0), 50),
    bar(Point(208, -189), Point(253, -122), 14, Rgb(0, 0, 0), 50),
    bar(Point(206, 91), Point(162, 157), 14, Rgb(0, 0, 0), 50),
    bar(Point(230, 107), Point(185, 173), 14, Rgb(0, 0, 0), 50),
    bar(Point(253, 122), Point(208, 189), 14, Rgb(0, 0, 0), 50),
    bar(Point(-162, 157), Point(-206, 91), 14, Rgb(0, 0, 0), 50),
    bar(Point(-185, 173), Point(-230, 107), 14, Rgb(0, 0, 0), 50),
    bar(Point(-208, 189), Point(-253, 122), 14, Rgb(0, 0, 0), 50),
  ])
}

fn south_sudan() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    rect(-450, -225, 450, -85, Rgb(0, 0, 0), 0),
    rect(-450, -85, 450, 85, Rgb(255, 255, 255), 0),
    rect(-450, -65, 450, 65, Rgb(218, 18, 26), 15),
    rect(-450, 85, 450, 225, Rgb(7, 137, 56), 0),
    poly([Point(-450, -225), Point(-450, 225), Point(-60, 0)], Rgb(15, 71, 175), 25),
    star(Point(-320, 0), 60, -90, Rgb(252, 221, 9), 40),
  ])
}

fn spain() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(170, 21, 27), Rgb(241, 191, 0), Rgb(241, 191, 0), Rgb(170, 21, 27)], 0),
    rect(-300, -80, -275, 90, Rgb(170, 170, 170), 30),
    rect(-125, -80, -100, 90, Rgb(170, 170, 170), 30),
    poly([Point(-260, -70), Point(-140, -70), Point(-140, 40), Point(-200, 85), Point(-260, 40)], Rgb(170, 21, 27), 35),
    rect(-200, -70, -140, -10, Rgb(241, 191, 0), 45),
    rect(-240, -120, -160, -85, Rgb(200, 150, 0), 50),
  ])
}

fn sri_lanka() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    rect(-450, -225, 450, 225, Rgb(255, 190, 41), 0),
    rect(-420, -195, -330, 195, Rgb(0, 83, 78), 15),
    rect(-330, -195, -240, 195, Rgb(235, 116, 0), 15),
    rect(-210, -195, 420, 195, Rgb(141, 21, 59), 20),
    poly([Point(30, -100), Point(170, -60), Point(190, 90), Point(20, 100), Point(-10, 0)], Rgb(255, 190, 41), 35),
    bar(Point(160, -140), Point(220, 20), 10, Rgb(255, 190, 41), 45),
    disk(Point(-175, -160), 18, Rgb(255, 190, 41), 50),
    disk(Point(385, -160), 18, Rgb(255, 190, 41), 50),
    disk(Point(-175, 160), 18, Rgb(255, 190, 41), 50),
    disk(Point(385, 160), 18, Rgb(255, 190, 41), 50),
  ])
}

fn sudan() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(210, 16, 52), Rgb(255, 255, 255), Rgb(0, 0, 0)], 0),
    poly([Point(-450, -225), Point(-450, 225), Point(-150, 0)], Rgb(0, 114, 41), 25),
  ])
}

fn suriname() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, -180, Rgb(55, 126, 63), 0),
    rect(-450, -180, 450, 180, Rgb(255, 255, 255), 0),
    rect(-450, -120, 450, 120, Rgb(180, 10, 56), 15),
    rect(-450, 180, 450, 300, Rgb(55, 126, 63), 0),
    star(Point(0, 0), 90, -90, Rgb(236, 200, 32), 40),
  ])
}

fn sweden() -> List(Path) {
  let w = 880
  let h = 550
  list.flatten([
    rect(-440, -275, 440, 275, Rgb(0, 106, 167), 0),
    rect(-165, -275, -55, 275, Rgb(254, 204, 2), 25),
    rect(-440, -55, 440, 55, Rgb(254, 204, 2), 25),
  ])
}

fn switzerland() -> List(Path) {
  let w = 600
  let h = 600
  list.flatten([
    rect(-300, -300, 300, 300, Rgb(218, 41, 28), 0),
    rect(-60, -190, 60, 190, Rgb(255, 255, 255), 30),
    rect(-190, -60, 190, 60, Rgb(255, 255, 255), 30),
  ])
}

fn syria() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(0, 122, 61), Rgb(255, 255, 255), Rgb(0, 0, 0)], 0),
    star(Point(-180, 0), 50, -90, Rgb(206, 17, 38), 40),
    star(Point(0, 0), 50, -90, Rgb(206, 17, 38), 40),
    star(Point(180, 0), 50, -90, Rgb(206, 17, 38), 40),
  ])
}

fn taiwan() -> List(Path) {
  let w = 900
  let h = 600
  let c = Point(-225, -150)
  list.flatten([
    rect(-450, -300, 450, 300, Rgb(254, 0, 0), 0),
    rect(-450, -300, 0, 0, Rgb(0, 0, 149), 15),
    sun(c, 64, 12, 50, Rgb(255, 255, 255), 30),
    disk(c, 64, Rgb(0, 0, 149), 50),
    disk(c, 55, Rgb(255, 255, 255), 55),
  ])
}

fn tajikistan() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(204, 0, 0), Rgb(204, 0, 0), Rgb(255, 255, 255), Rgb(255, 255, 255), Rgb(255, 255, 255), Rgb(0, 102, 0), Rgb(0, 102, 0)], 0),
    rect(-50, 10, 50, 25, Rgb(248, 196, 0), 30),
    poly([Point(-50, 10), Point(-30, -30), Point(0, -10), Point(30, -30), Point(50, 10)], Rgb(248, 196, 0), 35),
    star(Point(-106, 12), 13, -90, Rgb(248, 196, 0), 45),
    star(Point(-84, -31), 13, -90, Rgb(248, 196, 0), 45),
    star(Point(-46, -60), 13, -90, Rgb(248, 196, 0), 45),
    star(Point(0, -70), 13, -90, Rgb(248, 196, 0), 45),
    star(Point(46, -60), 13, -90, Rgb(248, 196, 0), 45),
    star(Point(84, -31), 13, -90, Rgb(248, 196, 0), 45),
    star(Point(106, 12), 13, -90, Rgb(248, 196, 0), 45),
  ])
}

fn tanzania() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    poly([Point(-450, -300), Point(450, -300), Point(-450, 300)], Rgb(30, 181, 58), 0),
    poly([Point(450, -300), Point(450, 300), Point(-450, 300)], Rgb(0, 163, 221), 0),
    band(-450, 300, 450, -300, 95, Rgb(252, 209, 22), 25),
    band(-450, 300, 450, -300, 70, Rgb(0, 0, 0), 30),
  ])
}

fn thailand() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(165, 25, 49), Rgb(255, 255, 255), Rgb(45, 42, 74), Rgb(45, 42, 74), Rgb(255, 255, 255), Rgb(165, 25, 49)], 0),
  ])
}

fn timor_leste() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    rect(-450, -225, 450, 225, Rgb(220, 36, 31), 0),
    poly([Point(-450, -225), Point(-450, 225), Point(0, 0)], Rgb(255, 199, 44), 20),
    poly([Point(-450, -225), Point(-450, 225), Point(-150, 0)], Rgb(0, 0, 0), 30),
    star(Point(-350, 0), 50, -60, Rgb(255, 255, 255), 45),
  ])
}

fn togo() -> List(Path) {
  let w = 900
  let h = 556
  list.flatten([
    hbands(w, h, [Rgb(0, 106, 78), Rgb(255, 206, 0), Rgb(0, 106, 78), Rgb(255, 206, 0), Rgb(0, 106, 78)], 0),
    rect(-450, -278, -117, 56, Rgb(210, 16, 52), 25),
    star(Point(-284, -111), 90, -90, Rgb(255, 255, 255), 40),
  ])
}

fn tonga() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    rect(-450, -225, 450, 225, Rgb(193, 0, 0), 0),
    rect(-450, -225, -90, 0, Rgb(255, 255, 255), 20),
    rect(-295, -195, -245, -30, Rgb(193, 0, 0), 35),
    rect(-350, -137, -190, -87, Rgb(193, 0, 0), 35),
  ])
}

fn trinidad_and_tobago() -> List(Path) {
  let w = 900
  let h = 540
  list.flatten([
    rect(-450, -270, 450, 270, Rgb(206, 17, 38), 0),
    band(-450, -270, 450, 270, 85, Rgb(255, 255, 255), 20),
    band(-450, -270, 450, 270, 60, Rgb(0, 0, 0), 30),
  ])
}

fn tunisia() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, 300, Rgb(231, 0, 19), 0),
    disk(Point(0, 0), 150, Rgb(255, 255, 255), 25),
    crescent(Point(-10, 0), 112, Point(18, 0), 90, Rgb(231, 0, 19), 40),
    star(Point(35, 0), 70, 180, Rgb(231, 0, 19), 50),
  ])
}

fn turkey() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, 300, Rgb(227, 10, 23), 0),
    crescent(Point(-150, 0), 150, Point(-112, 0), 120, Rgb(255, 255, 255), 35),
    star(Point(42, 0), 75, 180, Rgb(255, 255, 255), 50),
  ])
}

fn turkmenistan() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, 300, Rgb(0, 153, 51), 0),
    rect(-370, -300, -250, 300, Rgb(155, 28, 40), 20),
    poly([Point(-310, -285), Point(-265, -240), Point(-310, -195), Point(-355, -240)], Rgb(240, 200, 120), 35),
    poly([Point(-310, -165), Point(-265, -120), Point(-310, -75), Point(-355, -120)], Rgb(240, 200, 120), 35),
    poly([Point(-310, -45), Point(-265, 0), Point(-310, 45), Point(-355, 0)], Rgb(240, 200, 120), 35),
    poly([Point(-310, 75), Point(-265, 120), Point(-310, 165), Point(-355, 120)], Rgb(240, 200, 120), 35),
    poly([Point(-310, 195), Point(-265, 240), Point(-310, 285), Point(-355, 240)], Rgb(240, 200, 120), 35),
    crescent(Point(-130, -160), 70, Point(-105, -170), 62, Rgb(255, 255, 255), 40),
    star(Point(-60, -235), 14, -90, Rgb(255, 255, 255), 55),
    star(Point(-25, -225), 14, -90, Rgb(255, 255, 255), 55),
    star(Point(-45, -185), 14, -90, Rgb(255, 255, 255), 55),
    star(Point(-10, -180), 14, -90, Rgb(255, 255, 255), 55),
    star(Point(-30, -140), 14, -90, Rgb(255, 255, 255), 55),
  ])
}

fn tuvalu() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    rect(0, -225, 450, 225, Rgb(0, 153, 204), 0),
    rect(-450, 0, 0, 225, Rgb(0, 153, 204), 0),
    union_jack(-450, -225, 0, 0, 0),
    star(Point(180, -160), 22, -90, Rgb(255, 206, 0), 50),
    star(Point(300, -120), 22, -90, Rgb(255, 206, 0), 50),
    star(Point(390, -170), 22, -90, Rgb(255, 206, 0), 50),
    star(Point(260, -30), 22, -90, Rgb(255, 206, 0), 50),
    star(Point(380, -40), 22, -90, Rgb(255, 206, 0), 50),
    star(Point(170, 60), 22, -90, Rgb(255, 206, 0), 50),
    star(Point(300, 90), 22, -90, Rgb(255, 206, 0), 50),
    star(Point(400, 160), 22, -90, Rgb(255, 206, 0), 50),
    star(Point(230, 180), 22, -90, Rgb(255, 206, 0), 50),
  ])
}

fn uganda() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(0, 0, 0), Rgb(252, 220, 4), Rgb(217, 0, 0), Rgb(0, 0, 0), Rgb(252, 220, 4), Rgb(217, 0, 0)], 0),
    disk(Point(0, 0), 110, Rgb(255, 255, 255), 30),
    disk(Point(0, 10), 40, Rgb(130, 130, 130), 45),
    disk(Point(0, -50), 16, Rgb(217, 0, 0), 50),
    bar(Point(-10, 50), Point(-20, 95), 6, Rgb(0, 0, 0), 55),
    bar(Point(10, 50), Point(20, 95), 6, Rgb(0, 0, 0), 55),
  ])
}

fn ukraine() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(0, 87, 183), Rgb(255, 215, 0)], 0),
  ])
}

fn united_arab_emirates() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(0, 115, 47), Rgb(255, 255, 255), Rgb(0, 0, 0)], 0),
    rect(-450, -225, -225, 225, Rgb(255, 0, 0), 20),
  ])
}

fn united_kingdom() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    union_jack(-450, -225, 450, 225, 0),
  ])
}

fn united_states() -> List(Path) {
  let w = 900
  let h = 474
  list.flatten([
    hbands(w, h, [Rgb(178, 34, 52), Rgb(255, 255, 255), Rgb(178, 34, 52), Rgb(255, 255, 255), Rgb(178, 34, 52), Rgb(255, 255, 255), Rgb(178, 34, 52), Rgb(255, 255, 255), Rgb(178, 34, 52), Rgb(255, 255, 255), Rgb(178, 34, 52), Rgb(255, 255, 255), Rgb(178, 34, 52)], 0),
    rect(-450, -237, -90, 18, Rgb(60, 59, 110), 25),
    star(Point(-420, -212), 10, -90, Rgb(255, 255, 255), 40),
    star(Point(-360, -212), 10, -90, Rgb(255, 255, 255), 40),
    star(Point(-300, -212), 10, -90, Rgb(255, 255, 255), 40),
    star(Point(-240, -212), 10, -90, Rgb(255, 255, 255), 40),
    star(Point(-180, -212), 10, -90, Rgb(255, 255, 255), 40),
    star(Point(-120, -212), 10, -90, Rgb(255, 255, 255), 40),
    star(Point(-390, -186), 10, -90, Rgb(255, 255, 255), 41),
    star(Point(-330, -186), 10, -90, Rgb(255, 255, 255), 41),
    star(Point(-270, -186), 10, -90, Rgb(255, 255, 255), 41),
    star(Point(-210, -186), 10, -90, Rgb(255, 255, 255), 41),
    star(Point(-150, -186), 10, -90, Rgb(255, 255, 255), 41),
    star(Point(-420, -160), 10, -90, Rgb(255, 255, 255), 42),
    star(Point(-360, -160), 10, -90, Rgb(255, 255, 255), 42),
    star(Point(-300, -160), 10, -90, Rgb(255, 255, 255), 42),
    star(Point(-240, -160), 10, -90, Rgb(255, 255, 255), 42),
    star(Point(-180, -160), 10, -90, Rgb(255, 255, 255), 42),
    star(Point(-120, -160), 10, -90, Rgb(255, 255, 255), 42),
    star(Point(-390, -135), 10, -90, Rgb(255, 255, 255), 43),
    star(Point(-330, -135), 10, -90, Rgb(255, 255, 255), 43),
    star(Point(-270, -135), 10, -90, Rgb(255, 255, 255), 43),
    star(Point(-210, -135), 10, -90, Rgb(255, 255, 255), 43),
    star(Point(-150, -135), 10, -90, Rgb(255, 255, 255), 43),
    star(Point(-420, -110), 10, -90, Rgb(255, 255, 255), 44),
    star(Point(-360, -110), 10, -90, Rgb(255, 255, 255), 44),
    star(Point(-300, -110), 10, -90, Rgb(255, 255, 255), 44),
    star(Point(-240, -110), 10, -90, Rgb(255, 255, 255), 44),
    star(Point(-180, -110), 10, -90, Rgb(255, 255, 255), 44),
    star(Point(-120, -110), 10, -90, Rgb(255, 255, 255), 44),
    star(Point(-390, -84), 10, -90, Rgb(255, 255, 255), 45),
    star(Point(-330, -84), 10, -90, Rgb(255, 255, 255), 45),
    star(Point(-270, -84), 10, -90, Rgb(255, 255, 255), 45),
    star(Point(-210, -84), 10, -90, Rgb(255, 255, 255), 45),
    star(Point(-150, -84), 10, -90, Rgb(255, 255, 255), 45),
    star(Point(-420, -58), 10, -90, Rgb(255, 255, 255), 46),
    star(Point(-360, -58), 10, -90, Rgb(255, 255, 255), 46),
    star(Point(-300, -58), 10, -90, Rgb(255, 255, 255), 46),
    star(Point(-240, -58), 10, -90, Rgb(255, 255, 255), 46),
    star(Point(-180, -58), 10, -90, Rgb(255, 255, 255), 46),
    star(Point(-120, -58), 10, -90, Rgb(255, 255, 255), 46),
    star(Point(-390, -33), 10, -90, Rgb(255, 255, 255), 47),
    star(Point(-330, -33), 10, -90, Rgb(255, 255, 255), 47),
    star(Point(-270, -33), 10, -90, Rgb(255, 255, 255), 47),
    star(Point(-210, -33), 10, -90, Rgb(255, 255, 255), 47),
    star(Point(-150, -33), 10, -90, Rgb(255, 255, 255), 47),
    star(Point(-420, -8), 10, -90, Rgb(255, 255, 255), 48),
    star(Point(-360, -8), 10, -90, Rgb(255, 255, 255), 48),
    star(Point(-300, -8), 10, -90, Rgb(255, 255, 255), 48),
    star(Point(-240, -8), 10, -90, Rgb(255, 255, 255), 48),
    star(Point(-180, -8), 10, -90, Rgb(255, 255, 255), 48),
    star(Point(-120, -8), 10, -90, Rgb(255, 255, 255), 48),
  ])
}

fn uruguay() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(255, 255, 255), Rgb(0, 56, 168), Rgb(255, 255, 255), Rgb(0, 56, 168), Rgb(255, 255, 255), Rgb(0, 56, 168), Rgb(255, 255, 255), Rgb(0, 56, 168), Rgb(255, 255, 255)], 0),
    rect(-450, -300, -117, 33, Rgb(255, 255, 255), 20),
    sun(Point(-283, -133), 55, 16, 45, Rgb(252, 209, 22), 35),
  ])
}

fn uzbekistan() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(0, 153, 181), Rgb(255, 255, 255), Rgb(30, 181, 58)], 0),
    rect(-450, -80, 450, -70, Rgb(206, 17, 38), 20),
    rect(-450, 70, 450, 80, Rgb(206, 17, 38), 20),
    crescent(Point(-340, -150), 52, Point(-318, -150), 46, Rgb(255, 255, 255), 30),
    star(Point(-170, -195), 10, -90, Rgb(255, 255, 255), 45),
    star(Point(-130, -195), 10, -90, Rgb(255, 255, 255), 45),
    star(Point(-90, -195), 10, -90, Rgb(255, 255, 255), 45),
    star(Point(-210, -150), 10, -90, Rgb(255, 255, 255), 45),
    star(Point(-170, -150), 10, -90, Rgb(255, 255, 255), 45),
    star(Point(-130, -150), 10, -90, Rgb(255, 255, 255), 45),
    star(Point(-90, -150), 10, -90, Rgb(255, 255, 255), 45),
    star(Point(-250, -105), 10, -90, Rgb(255, 255, 255), 45),
    star(Point(-210, -105), 10, -90, Rgb(255, 255, 255), 45),
    star(Point(-170, -105), 10, -90, Rgb(255, 255, 255), 45),
    star(Point(-130, -105), 10, -90, Rgb(255, 255, 255), 45),
    star(Point(-90, -105), 10, -90, Rgb(255, 255, 255), 45),
  ])
}

fn vanuatu() -> List(Path) {
  let w = 900
  let h = 540
  list.flatten([
    rect(-450, -270, 450, 0, Rgb(210, 16, 52), 0),
    rect(-450, 0, 450, 270, Rgb(0, 154, 68), 0),
    band(-450, -270, -100, 0, 60, Rgb(0, 0, 0), 20),
    band(-450, 270, -100, 0, 60, Rgb(0, 0, 0), 20),
    rect(-170, -60, 450, 60, Rgb(0, 0, 0), 20),
    band(-450, -270, -100, 0, 35, Rgb(253, 206, 18), 30),
    band(-450, 270, -100, 0, 35, Rgb(253, 206, 18), 30),
    rect(-130, -35, 450, 35, Rgb(253, 206, 18), 30),
    poly([Point(-450, -210), Point(-450, 210), Point(-170, 0)], Rgb(0, 0, 0), 40),
    [paint(Arc(Point(-350, 0), 50, 40, 320), Rgb(253, 206, 18), 50, 14)],
    bar(Point(-370, 30), Point(-330, -30), 8, Rgb(253, 206, 18), 55),
  ])
}

fn vatican() -> List(Path) {
  let w = 600
  let h = 600
  list.flatten([
    vbands(w, h, [Rgb(255, 224, 0), Rgb(255, 255, 255)], 0),
    bar(Point(60, -130), Point(240, 130), 18, Rgb(212, 175, 55), 30),
    bar(Point(240, -130), Point(60, 130), 18, Rgb(170, 170, 170), 35),
    poly([Point(120, -150), Point(180, -150), Point(165, -230), Point(150, -245), Point(135, -230)], Rgb(212, 175, 55), 45),
  ])
}

fn venezuela() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(255, 204, 0), Rgb(0, 36, 125), Rgb(207, 20, 43)], 0),
    star(Point(-141, 49), 18, -90, Rgb(255, 255, 255), 40),
    star(Point(-115, 4), 18, -90, Rgb(255, 255, 255), 40),
    star(Point(-75, -30), 18, -90, Rgb(255, 255, 255), 40),
    star(Point(-26, -48), 18, -90, Rgb(255, 255, 255), 40),
    star(Point(26, -48), 18, -90, Rgb(255, 255, 255), 40),
    star(Point(75, -30), 18, -90, Rgb(255, 255, 255), 40),
    star(Point(115, 4), 18, -90, Rgb(255, 255, 255), 40),
    star(Point(141, 49), 18, -90, Rgb(255, 255, 255), 40),
  ])
}

fn vietnam() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, 300, Rgb(218, 37, 29), 0),
    star(Point(0, 15), 180, -90, Rgb(255, 255, 0), 40),
  ])
}

fn yemen() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    hbands(w, h, [Rgb(206, 17, 38), Rgb(255, 255, 255), Rgb(0, 0, 0)], 0),
  ])
}

fn zambia() -> List(Path) {
  let w = 900
  let h = 600
  list.flatten([
    rect(-450, -300, 450, 300, Rgb(25, 138, 0), 0),
    rect(300, -100, 350, 300, Rgb(222, 32, 16), 25),
    rect(350, -100, 400, 300, Rgb(0, 0, 0), 25),
    rect(400, -100, 450, 300, Rgb(239, 125, 0), 25),
    [paint(Bezier(Point(305, -170), Point(335, -235), Point(415, -235), Point(445, -170)), Rgb(239, 125, 0), 40, 14)],
    disk(Point(375, -170), 16, Rgb(239, 125, 0), 45),
  ])
}

fn zimbabwe() -> List(Path) {
  let w = 900
  let h = 450
  list.flatten([
    hbands(w, h, [Rgb(49, 148, 53), Rgb(255, 210, 0), Rgb(210, 16, 52), Rgb(0, 0, 0), Rgb(210, 16, 52), Rgb(255, 210, 0), Rgb(49, 148, 53)], 0),
    poly([Point(-450, -225), Point(-450, 225), Point(-60, 0)], Rgb(0, 0, 0), 20),
    poly([Point(-450, -205), Point(-450, 205), Point(-95, 0)], Rgb(255, 255, 255), 30),
    star(Point(-330, 0), 55, -90, Rgb(210, 16, 52), 40),
    poly([Point(-345, -20), Point(-310, -30), Point(-300, 10), Point(-330, 25)], Rgb(255, 210, 0), 55),
  ])
}

// \u2500\u2500 Painting helpers \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
// The canvas only strokes lines, so areas are filled with tightly packed
// thick strokes, which also makes every flag look painted in.

fn paint(s: Shape, c: Color, t: Int, w: Int) -> Path {
  Path(Colored(Eased(s, EaseOut), c), t, t + 6, w)
}

fn min(a: Int, b: Int) -> Int {
  case a < b {
    True -> a
    False -> b
  }
}

fn max(a: Int, b: Int) -> Int {
  case a > b {
    True -> a
    False -> b
  }
}

fn sign(a: Int) -> Int {
  case a < 0 {
    True -> -1
    False -> 1
  }
}

// The integer square root, by Newton's method.
fn isqrt(n: Int) -> Int {
  case n <= 0 {
    True -> 0
    False -> newton(n, n)
  }
}

fn newton(n: Int, x: Int) -> Int {
  let y = { x + n / x } / 2
  case y >= x {
    True -> x
    False -> newton(n, y)
  }
}

// A filled rectangle, hatched along its longer side.
fn rect(x0: Int, y0: Int, x1: Int, y1: Int, c: Color, t: Int) -> List(Path) {
  case x1 - x0 >= y1 - y0 {
    True -> hatch(x0, x1, y0, y1, c, t, True)
    False -> hatch(y0, y1, x0, x1, c, t, False)
  }
}

fn hatch(a0: Int, a1: Int, b0: Int, b1: Int, c: Color, t: Int, flat: Bool) -> List(Path) {
  case b1 - b0 <= 8 {
    True -> [stroke(a0, a1, { b0 + b1 } / 2, max(b1 - b0, 1), c, t, flat)]
    False -> hatch_lines(a0, a1, b0 + 4, b1 - 4, c, t, flat, 0)
  }
}

fn hatch_lines(a0: Int, a1: Int, b: Int, last: Int, c: Color, t: Int, flat: Bool, k: Int) -> List(Path) {
  case b >= last {
    True -> [stroke(a0, a1, last, 10, c, t + k / 3, flat)]
    False -> [
      stroke(a0, a1, b, 10, c, t + k / 3, flat),
      ..hatch_lines(a0, a1, b + 6, last, c, t, flat, k + 1)
    ]
  }
}

fn stroke(a0: Int, a1: Int, b: Int, w: Int, c: Color, t: Int, flat: Bool) -> Path {
  let i = min(w / 2, { a1 - a0 } / 2)
  case flat {
    True -> paint(Line(Point(a0 + i, b), Point(a1 - i, b)), c, t, w)
    False -> paint(Line(Point(b, a0 + i), Point(b, a1 - i)), c, t, w)
  }
}

// Equal horizontal or vertical stripes filling a rectangle.
fn hstripes(x0: Int, y0: Int, x1: Int, y1: Int, cs: List(Color), t: Int) -> List(Path) {
  hs(x0, y0, x1, y1 - y0, cs, list.length(cs), 0, t)
}

fn hs(x0: Int, y0: Int, x1: Int, h: Int, cs: List(Color), n: Int, i: Int, t: Int) -> List(Path) {
  case cs {
    [] -> []
    [c, ..rest] ->
      list.append(
        rect(x0, y0 + h * i / n, x1, y0 + h * { i + 1 } / n, c, t),
        hs(x0, y0, x1, h, rest, n, i + 1, t),
      )
  }
}

fn vstripes(x0: Int, y0: Int, x1: Int, y1: Int, cs: List(Color), t: Int) -> List(Path) {
  vs(x0, y0, y1, x1 - x0, cs, list.length(cs), 0, t)
}

fn vs(x0: Int, y0: Int, y1: Int, w: Int, cs: List(Color), n: Int, i: Int, t: Int) -> List(Path) {
  case cs {
    [] -> []
    [c, ..rest] ->
      list.append(
        rect(x0 + w * i / n, y0, x0 + w * { i + 1 } / n, y1, c, t),
        vs(x0, y0, y1, w, rest, n, i + 1, t),
      )
  }
}

// Stripes across a whole w-by-h flag centred on the origin.
fn hbands(w: Int, h: Int, cs: List(Color), t: Int) -> List(Path) {
  hstripes(0 - w / 2, 0 - h / 2, w / 2, h / 2, cs, t)
}

fn vbands(w: Int, h: Int, cs: List(Color), t: Int) -> List(Path) {
  vstripes(0 - w / 2, 0 - h / 2, w / 2, h / 2, cs, t)
}

// A filled polygon that is star-shaped around the average of its corners
// (any convex polygon or star): nested, shrinking copies of its outline.
fn poly(ps: List(Point), c: Color, t: Int) -> List(Path) {
  let n = list.length(ps)
  let cx = sum_x(ps) / n
  let cy = sum_y(ps) / n
  let e = extent(ps, cx, cy, 1)
  shrink(ps, cx, cy, e, e - 4, c, t, 0)
}

fn sum_x(ps: List(Point)) -> Int {
  case ps {
    [] -> 0
    [p, ..rest] -> p.x + sum_x(rest)
  }
}

fn sum_y(ps: List(Point)) -> Int {
  case ps {
    [] -> 0
    [p, ..rest] -> p.y + sum_y(rest)
  }
}

fn extent(ps: List(Point), cx: Int, cy: Int, best: Int) -> Int {
  case ps {
    [] -> best
    [p, ..rest] ->
      extent(rest, cx, cy, max(best, max(abs(p.x - cx), abs(p.y - cy))))
  }
}

fn shrink(ps: List(Point), cx: Int, cy: Int, e: Int, d: Int, c: Color, t: Int, k: Int) -> List(Path) {
  let ring =
    list.map(ps, fn(p) {
      Point(cx + { p.x - cx } * d / e, cy + { p.y - cy } * d / e)
    })
  let here = paint(Polygon(ring), c, t + k / 2, 8)
  case d <= 6 {
    True -> [here]
    False -> [here, ..shrink(ps, cx, cy, e, d - 6, c, t, k + 1)]
  }
}

// A filled disc, painted as concentric circles from the rim inward.
fn disk(c: Point, r: Int, col: Color, t: Int) -> List(Path) {
  case r <= 5 {
    True -> [paint(Circle(c, { r + 1 } / 2), col, t, r + 1)]
    False -> rings(c, r - 4, col, t, 0)
  }
}

fn rings(c: Point, rr: Int, col: Color, t: Int, k: Int) -> List(Path) {
  case rr <= 4 {
    True -> [paint(Circle(c, 2), col, t + k, 8)]
    False -> [paint(Circle(c, rr), col, t + k, 8), ..rings(c, rr - 6, col, t, k + 1)]
  }
}

// An outlined circle.
fn ring(c: Point, r: Int, w: Int, col: Color, t: Int) -> List(Path) {
  [paint(Circle(c, r), col, t, w)]
}

// A single stroke from a to b.
fn bar(a: Point, b: Point, w: Int, col: Color, t: Int) -> List(Path) {
  [paint(Line(a, b), col, t, w)]
}

// Filled stars: star is a five-pointed star whose first point is at angle
// rot (-90 points straight up); nstar has n points and inner radius ri.
fn star(c: Point, r: Int, rot: Int, col: Color, t: Int) -> List(Path) {
  nstar(c, r, r * 382 / 1000, 5, rot, col, t)
}

fn nstar(c: Point, r: Int, ri: Int, n: Int, rot: Int, col: Color, t: Int) -> List(Path) {
  poly(star_points(c, r, ri, n, rot, 0), col, t)
}

fn star_points(c: Point, r: Int, ri: Int, n: Int, rot: Int, i: Int) -> List(Point) {
  case i == 2 * n {
    True -> []
    False -> {
      let rad = case i % 2 == 0 {
        True -> r
        False -> ri
      }
      [polar(c, rad, rot + i * 180 / n), ..star_points(c, r, ri, n, rot, i + 1)]
    }
  }
}

// An outlined five-pointed star (a pentagram).
fn pentagram(c: Point, r: Int, w: Int, col: Color, t: Int) -> List(Path) {
  let p = fn(k) { polar(c, r, k * 72 - 90) }
  [paint(Polygon([p(0), p(2), p(4), p(1), p(3)]), col, t, w)]
}

// A filled crescent: the disc (c, r) minus the disc (ic, ir), painted with
// horizontal strokes so it sits correctly on any background.
fn crescent(c: Point, r: Int, ic: Point, ir: Int, col: Color, t: Int) -> List(Path) {
  lune(c, r, ic, ir, col, t, c.y - r + 3, 0)
}

fn lune(c: Point, r: Int, ic: Point, ir: Int, col: Color, t: Int, y: Int, k: Int) -> List(Path) {
  case y > c.y + r - 3 {
    True -> []
    False -> {
      let half = isqrt(r * r - { y - c.y } * { y - c.y })
      let a = c.x - half
      let b = c.x + half
      let dy = y - ic.y
      let tk = t + k / 3
      let here = case abs(dy) < ir {
        True -> {
          let ih = isqrt(ir * ir - dy * dy)
          list.append(
            span(a, min(b, ic.x - ih), y, col, tk),
            span(max(a, ic.x + ih), b, y, col, tk),
          )
        }
        False -> span(a, b, y, col, tk)
      }
      list.append(here, lune(c, r, ic, ir, col, t, y + 3, k + 1))
    }
  }
}

fn span(a: Int, b: Int, y: Int, col: Color, t: Int) -> List(Path) {
  case b - a < 2 {
    True -> []
    False ->
      case b - a < 6 {
        True -> [paint(Line(Point(a + 1, y), Point(b - 1, y)), col, t, 6)]
        False -> [paint(Line(Point(a + 3, y), Point(b - 3, y)), col, t, 6)]
      }
  }
}

// A diagonal band of half-width hw from corner (ax, ay) to the opposite
// corner (zx, zy) of a rectangle, clipped to that rectangle.
fn band(ax: Int, ay: Int, zx: Int, zy: Int, hw: Int, col: Color, t: Int) -> List(Path) {
  let dx = abs(zx - ax)
  let dy = abs(zy - ay)
  let l = isqrt(dx * dx + dy * dy)
  let d = hw * l / dy
  let e = hw * l / dx
  let sx = sign(zx - ax)
  let sy = sign(zy - ay)
  poly(
    [
      Point(ax + sx * d, ay),
      Point(zx, zy - sy * e),
      Point(zx, zy),
      Point(zx - sx * d, zy),
      Point(ax, ay + sy * e),
      Point(ax, ay),
    ],
    col,
    t,
  )
}

// A sun: a disc with n triangular rays of length len.
fn sun(c: Point, r: Int, n: Int, len: Int, col: Color, t: Int) -> List(Path) {
  list.append(disk(c, r, col, t), rays(c, r, n, len, col, t + 10, 0))
}

fn rays(c: Point, r: Int, n: Int, len: Int, col: Color, t: Int, i: Int) -> List(Path) {
  case i == n {
    True -> []
    False -> {
      let a = i * 360 / n
      let half = 150 / n
      list.append(
        poly([polar(c, r - 2, a - half), polar(c, r + len, a), polar(c, r - 2, a + half)], col, t),
        rays(c, r, n, len, col, t, i + 1),
      )
    }
  }
}

// The Union Jack, filling a rectangle.
fn union_jack(x0: Int, y0: Int, x1: Int, y1: Int, t: Int) -> List(Path) {
  let h = y1 - y0
  let cx = { x0 + x1 } / 2
  let cy = { y0 + y1 } / 2
  let white = Rgb(255, 255, 255)
  let red = Rgb(200, 16, 46)
  list.flatten([
    rect(x0, y0, x1, y1, Rgb(1, 33, 105), t),
    band(x0, y0, x1, y1, h / 10, white, t + 15),
    band(x0, y1, x1, y0, h / 10, white, t + 15),
    band(x0, y0, x1, y1, h / 30, red, t + 25),
    band(x0, y1, x1, y0, h / 30, red, t + 25),
    rect(cx - h / 6, y0, cx + h / 6, y1, white, t + 35),
    rect(x0, cy - h / 6, x1, cy + h / 6, white, t + 35),
    rect(cx - h / 10, y0, cx + h / 10, y1, red, t + 40),
    rect(x0, cy - h / 10, x1, cy + h / 10, red, t + 40),
  ])
}
`],["spotify_code",`// Spotify Code for "Home" by Phillip Phillips
// (spotify:track:1EAgPzRbK9YmdOESSMUm6P). Point the Spotify app's camera
// search at the canvas to open the song.
//
// A Spotify Code is the Spotify logo and 23 rounded bars, each one of eight
// heights. These levels are this song's, read from Spotify's official code,
// and the layout follows it exactly at 2.25 times its size.

fn draw(shape_slider: Int) -> List(Path) {
  let green = Rgb(30, 215, 96)
  let ink = Rgb(0, 0, 0)
  list.flatten([
    card(-112, green),
    disk(Point(-338, 0), 64, ink, 20),
    [
      slot(Point(-372, 21), Point(-362, 18), Point(-351, 18), Point(-340, 19), 8, 30),
      slot(Point(-340, 19), Point(-329, 21), Point(-319, 24), Point(-310, 29), 8, 32),
      slot(Point(-375, 1), Point(-362, -2), Point(-350, -2), Point(-337, 0), 10, 34),
      slot(Point(-337, 0), Point(-325, 1), Point(-313, 5), Point(-302, 11), 10, 36),
      slot(Point(-377, -21), Point(-363, -24), Point(-349, -24), Point(-334, -22), 13, 38),
      slot(Point(-334, -22), Point(-320, -20), Point(-306, -16), Point(-293, -9), 13, 40),
    ],
    bars([0, 2, 1, 1, 1, 2, 7, 0, 7, 2, 3, 7, 0, 1, 5, 3, 3, 7, 1, 2, 4, 6, 0], 0, ink),
  ])
}

// The card: Spotify's 400 by 100 code at 2.25 times its size, painted with
// overlapping horizontal strokes.
fn card(y: Int, c: Color) -> List(Path) {
  case y > 112 {
    True -> []
    False -> [
      Path(Colored(Eased(Line(Point(-445, y), Point(445, y)), EaseOut), c), { y + 112 } / 12, { y + 112 } / 12 + 6, 10),
      ..card(y + 6, c)
    ]
  }
}

// A filled disc: concentric circles from the rim inward.
fn disk(c: Point, r: Int, col: Color, t: Int) -> List(Path) {
  case r <= 4 {
    True -> [Path(Colored(Circle(c, 2), col), t, t + 4, 10)]
    False -> [Path(Colored(Circle(c, r), col), t, t + 4, 10), ..disk(c, r - 6, col, t + 1)]
  }
}

// One of the three curved slots in the logo, cut back out in the card's green.
fn slot(a: Point, b: Point, c: Point, d: Point, w: Int, t: Int) -> Path {
  Path(Colored(Eased(Bezier(a, b, c, d), EaseInOut), Rgb(30, 215, 96)), t, t + 4, w)
}

// The bars, left to right: bar i is centred at x = -217.45 + 27.95 i, is 15
// units wide, and is (11 + 7 * level) * 2.25 units tall. Each rises from its
// bottom and bounces into place.
fn bars(levels: List(Int), i: Int, ink: Color) -> List(Path) {
  case levels {
    [] -> []
    [level, ..rest] -> {
      let x = { 0 - 217451 + 27950 * i } / 1000
      let half = { { 11 + 7 * level } * 1125 - 7500 } / 1000
      let t = 48 + i * 2
      [
        Path(Colored(Eased(Line(Point(x, half), Point(x, 0 - half)), Bounce), ink), t, t + 10, 15),
        ..bars(rest, i + 1, ink)
      ]
    }
  }
}
`]]);var Kr=class extends _{constructor(t,n){super(),this.name=t,this.source=n}};var Do=class extends _{constructor(t,n){super(),this.drawings=t,this.active=n}};var Hh="animator-library";function Wh(e){return"animator-drawing:"+e}function Oo(){return $e(Vh,e=>new Kr(e[0],e[1]))}function Gh(e,t){for(;;){let n=e,r=t;if(n instanceof w)e=Oo(),t=r;else{let s=n.head;return ga(n,i=>i.name===r)?new Do(n,r):new Do(n,s.name)}}}function Dw(e){return e==="world_flags_a_l"?zt(Oo(),t=>t.name===e):e==="world_flags_m_z"?zt(Oo(),t=>t.name===e):e==="spotify_code"?zt(Oo(),t=>t.name===e):new y(void 0)}function Fw(){return cl("names",Ea(jr),e=>cl("active",jr,t=>$s([e,t])))}function Kh(){let e=R(Hp(Hh),t=>{let n=qd(t,Fw());return Id(n,void 0)});if(e instanceof $){let t=e[0][0],n=e[0][1],r,o=Hn(t,c=>c!==""),i=id(o);r=$e(i,c=>{let p=Dw(c);return p instanceof $?p[0]:new Kr(c,(()=>{let h=Hp(Wh(c));return go(h,"")})())});let f=r,a,u=Oo();return a=Hn(u,c=>!cs(t,c.name)),Gh(at(f,a),n)}else return Gh(Oo(),"")}function Jh(e){let t=Ia(d(["names",Ma(e.drawings,n=>_s(n.name))],d(["active",_s(e.active)],x)));return Wp(Hh,Ud(t)),ll(e.drawings,n=>Wp(Wh(n.name),n.source))}var Is=class extends _{constructor(t,n){super(),this.x=t,this.y=n}};var Fo=class extends _{constructor(t,n){super(),this.start=t,this.end=n}};var jo=class extends _{constructor(t,n){super(),this.center=t,this.radius=n}};var No=class extends _{constructor(t,n,r,s){super(),this.center=t,this.radius=n,this.from=r,this.to=s}};var qo=class extends _{constructor(t){super(),this.points=t}};var kr=class extends _{constructor(t,n,r,s){super(),this.start=t,this.control1=n,this.control2=r,this.end=s}};var Ms=class extends _{constructor(t,n){super(),this.shape=t,this.color=n}};var Uo=class extends _{constructor(t,n){super(),this.shape=t,this.easing=n}};var zo=class extends _{constructor(t,n,r){super(),this.r=t,this.g=n,this.b=r}};var Rc=class extends _{constructor(t,n,r){super(),this.h=t,this.s=n,this.l=r}};var Cl=class extends _{},vc=new Cl;var Sl=class extends _{},Zh=new Sl;var Ll=class extends _{},Xh=new Ll;var Il=class extends _{},Yh=new Il;var Jp=class extends _{},Qh=new Jp;var Tc=class extends _{constructor(t,n,r,s){super(),this.shape=t,this.start=n,this.end=r,this.thickness=s}};function Nw(e){let t;if(e instanceof Mt&&e.fields instanceof w){let r=e.tag;t=new $(r)}else if(e instanceof xn){let r=e[0];if(r instanceof Wr&&r.num_args===0){let s=r.name;t=new $(s)}else t=new y(void 0)}else t=new y(void 0);let n=t;if(n instanceof $){let r=n[0];return r==="Linear"?new $(vc):r==="EaseIn"?new $(Zh):r==="EaseOut"?new $(Xh):r==="EaseInOut"?new $(Yh):r==="Bounce"?new $(Qh):new y(new Q("expected an easing: Linear, EaseIn, EaseOut, EaseInOut, or Bounce"))}else return new y(new Q("expected an easing: Linear, EaseIn, EaseOut, EaseInOut, or Bounce"))}function qw(e){if(e instanceof Mt){let t=e.fields;if(t instanceof w)return new y(new Q("expected a color: Rgb(r, g, b) or Hsl(h, s, l)"));{let n=t.tail;if(n instanceof w)return new y(new Q("expected a color: Rgb(r, g, b) or Hsl(h, s, l)"));{let r=n.tail;if(r instanceof w)return new y(new Q("expected a color: Rgb(r, g, b) or Hsl(h, s, l)"));if(r.tail instanceof w){let s=t.head;if(s instanceof ne){let o=n.head;if(o instanceof ne){let i=r.head;if(i instanceof ne){let f=e.tag;if(f==="Rgb"){let a=s[0],u=o[0],l=i[0];return new $(new zo(a,u,l))}else if(f==="Hsl"){let a=s[0],u=o[0],l=i[0];return new $(new Rc(a,u,l))}else return new y(new Q("expected a color: Rgb(r, g, b) or Hsl(h, s, l)"))}else return new y(new Q("expected a color: Rgb(r, g, b) or Hsl(h, s, l)"))}else return new y(new Q("expected a color: Rgb(r, g, b) or Hsl(h, s, l)"))}else return new y(new Q("expected a color: Rgb(r, g, b) or Hsl(h, s, l)"))}else return new y(new Q("expected a color: Rgb(r, g, b) or Hsl(h, s, l)"))}}}else return new y(new Q("expected a color: Rgb(r, g, b) or Hsl(h, s, l)"))}function ut(e){if(e instanceof Mt){let t=e.fields;if(t instanceof w)return new y(new Q("expected a Point"));{let n=t.tail;if(n instanceof w)return new y(new Q("expected a Point"));if(n.tail instanceof w){let r=t.head;if(r instanceof ne){let s=n.head;if(s instanceof ne&&e.tag==="Point"){let o=r[0],i=s[0];return new $(new Is(o,i))}else return new y(new Q("expected a Point"))}else return new y(new Q("expected a Point"))}else return new y(new Q("expected a Point"))}}else return new y(new Q("expected a Point"))}function Zp(e){if(e instanceof Mt){let t=e.fields;if(t instanceof w){let n=e.tag;return new y(new Q("a Path's shape must be a recognized shape (a malformed "+n+"?)"))}else{let n=t.tail;if(n instanceof w){let r=t.head;if(r instanceof et){let s=e.tag;if(s==="Polygon"){let o=r[0];return R(Pt(o,ut),i=>new $(new qo(i)))}else{let o=s;return new y(new Q("a Path's shape must be a recognized shape (a malformed "+o+"?)"))}}else{let s=e.tag;return new y(new Q("a Path's shape must be a recognized shape (a malformed "+s+"?)"))}}else{let r=n.tail;if(r instanceof w){let s=e.tag;if(s==="Line"){let o=t.head,i=n.head;return R(ut(o),f=>R(ut(i),a=>new $(new Fo(f,a))))}else if(s==="Circle"){let o=n.head;if(o instanceof ne){let i=t.head,f=o[0];return R(ut(i),a=>new $(new jo(a,f)))}else{let i=s;return new y(new Q("a Path's shape must be a recognized shape (a malformed "+i+"?)"))}}else if(s==="Colored"){let o=t.head,i=n.head;return R(Zp(o),f=>R(qw(i),a=>new $(new Ms(f,a))))}else if(s==="Eased"){let o=t.head,i=n.head;return R(Zp(o),f=>R(Nw(i),a=>new $(new Uo(f,a))))}else{let o=s;return new y(new Q("a Path's shape must be a recognized shape (a malformed "+o+"?)"))}}else{let s=r.tail;if(s instanceof w){let o=e.tag;return new y(new Q("a Path's shape must be a recognized shape (a malformed "+o+"?)"))}else if(s.tail instanceof w){let o=n.head;if(o instanceof ne){let i=r.head;if(i instanceof ne){let f=s.head;if(f instanceof ne){let a=e.tag;if(a==="Arc"){let u=t.head,l=o[0],c=i[0],p=f[0];return R(ut(u),h=>new $(new No(h,l,c,p)))}else if(a==="Bezier"){let u=t.head,l=o,c=i,p=f;return R(ut(u),h=>R(ut(l),m=>R(ut(c),b=>R(ut(p),P=>new $(new kr(h,m,b,P))))))}else{let u=a;return new y(new Q("a Path's shape must be a recognized shape (a malformed "+u+"?)"))}}else{let a=e.tag;if(a==="Bezier"){let u=t.head,l=o,c=i,p=f;return R(ut(u),h=>R(ut(l),m=>R(ut(c),b=>R(ut(p),P=>new $(new kr(h,m,b,P))))))}else{let u=a;return new y(new Q("a Path's shape must be a recognized shape (a malformed "+u+"?)"))}}}else{let f=e.tag;if(f==="Bezier"){let a=t.head,u=o,l=i,c=s.head;return R(ut(a),p=>R(ut(u),h=>R(ut(l),m=>R(ut(c),b=>new $(new kr(p,h,m,b))))))}else{let a=f;return new y(new Q("a Path's shape must be a recognized shape (a malformed "+a+"?)"))}}}else{let i=e.tag;if(i==="Bezier"){let f=t.head,a=o,u=r.head,l=s.head;return R(ut(f),c=>R(ut(a),p=>R(ut(u),h=>R(ut(l),m=>new $(new kr(c,p,h,m))))))}else{let f=i;return new y(new Q("a Path's shape must be a recognized shape (a malformed "+f+"?)"))}}}else{let o=e.tag;return new y(new Q("a Path's shape must be a recognized shape (a malformed "+o+"?)"))}}}}}else return new y(new Q("a Path's shape must be a recognized shape"))}function Uw(e){if(e instanceof Mt){let t=e.fields;if(t instanceof w)return new y(new Q("some element is not a well-formed path"));{let n=t.tail;if(n instanceof w)return new y(new Q("some element is not a well-formed path"));{let r=n.tail;if(r instanceof w)return new y(new Q("some element is not a well-formed path"));{let s=r.tail;if(s instanceof w)return new y(new Q("some element is not a well-formed path"));if(s.tail instanceof w){let o=n.head;if(o instanceof ne){let i=r.head;if(i instanceof ne){let f=s.head;if(f instanceof ne&&e.tag==="Path"){let a=t.head,u=o[0],l=i[0],c=f[0];return R(Zp(a),p=>new $(new Tc(p,u,l,c)))}else return new y(new Q("some element is not a well-formed path"))}else return new y(new Q("some element is not a well-formed path"))}else return new y(new Q("some element is not a well-formed path"))}else return new y(new Q("some element is not a well-formed path"))}}}}else return new y(new Q("some element is not a well-formed path"))}function e5(e,t){let n=Nh("draw",d(new ne(e),x),t);if(n instanceof $){let r=n[0];if(r instanceof et){let s=r[0];return ft(s)>Mh?new y(Ch):Pt(s,Uw)}else return new y(new Q("return value of draw is not a list"))}else return n}var yr=null,Xp=null,Ec=null,Yp=null;function Vw(e){let t=new Set(["fn","case","let","const","import","use","type","pub","as","if","todo","panic","assert"]);return e.define({token(n){if(n.eatSpace())return null;if(n.match(/^\/\/.*/))return"comment";if(n.match(/^"(?:[^"\\]|\\.)*"?/))return"string";if(n.match(/^[0-9]+\.[0-9]+/)||n.match(/^[0-9]+/))return"number";if(n.match(/^(True|False|Nil|Ok|Error)\b/))return"atom";let r=n.match(/^[A-Za-z_][A-Za-z0-9_]*/);return r?t.has(r[0])?"keyword":/^[A-Z]/.test(r[0])?"typeName":"variableName":n.match(/^(\+\.|-\.|\*\.|\/\.|<=\.|>=\.|<\.|>\.|==|!=|->|<-|\|>|=)/)?"operator":(n.next(),null)},languageData:{commentTokens:{line:"//"}}})}function Gw(){if(Ec)return Ec;let e="6";return Ec=Promise.all([import(`https://esm.sh/@codemirror/view@${e}`),import(`https://esm.sh/@codemirror/state@${e}`),import(`https://esm.sh/@codemirror/commands@${e}`),import(`https://esm.sh/@codemirror/language@${e}`),import(`https://esm.sh/@codemirror/autocomplete@${e}`),import("https://esm.sh/@lezer/highlight@1")]).then(([t,n,r,s,o,i])=>{let{tags:f}=i,a=t.EditorView.theme({"&":{color:"#d4c5a0",backgroundColor:"#0d0d1a",height:"100%"},".cm-content":{fontFamily:"monospace",fontSize:"13px",padding:"16px 0"},".cm-gutters":{backgroundColor:"#0d0d1a",color:"#3a3a5e",border:"none"},".cm-activeLine":{backgroundColor:"#16162c"},".cm-activeLineGutter":{backgroundColor:"#16162c"},"&.cm-focused .cm-matchingBracket":{backgroundColor:"#2a4a3a",color:"#fff"},".cm-scroller":{overflow:"auto"},"&.cm-focused":{outline:"1px solid #6a6aaa"}},{dark:!0}),u=s.HighlightStyle.define([{tag:f.keyword,color:"#c792ea"},{tag:f.comment,color:"#6a7a6a",fontStyle:"italic"},{tag:f.string,color:"#c3e88d"},{tag:f.number,color:"#f78c6c"},{tag:[f.atom,f.bool],color:"#82aaff"},{tag:f.typeName,color:"#ffcb6b"},{tag:f.variableName,color:"#d4c5a0"},{tag:f.operator,color:"#89ddff"}]),l=Vw(s.StreamLanguage);function c(p,h,m){let b=t.EditorView.updateListener.of(v=>{v.docChanged&&m(v.state.doc.toString())}),P=n.EditorState.create({doc:h,extensions:[t.lineNumbers(),t.highlightActiveLine(),t.highlightActiveLineGutter(),r.history(),t.drawSelection(),s.indentOnInput(),s.indentUnit.of("  "),s.bracketMatching(),o.closeBrackets(),s.syntaxHighlighting(u),l,t.keymap.of([...o.closeBracketsKeymap,...r.defaultKeymap,...r.historyKeymap,r.indentWithTab]),a,t.EditorView.lineWrapping,b]});return new t.EditorView({state:P,parent:p})}return{create:c}}),Ec}function Hw(e,t){return new Promise(n=>{let r=0,s=()=>{let o=document.getElementById(e);if(o)return n(o);if(r++>=t)return n(null);requestAnimationFrame(s)};s()})}function Ww(){if(!yr||yr.dom.isConnected)return;let e=document.getElementById("code-editor");e&&(e.replaceChildren(yr.dom),yr.requestMeasure(),document.activeElement===document.body&&yr.focus())}function t5(e,t){yr&&(yr.destroy(),yr=null),Xp=t,Yp||(Yp=new MutationObserver(Ww),Yp.observe(document.body,{childList:!0,subtree:!0})),Hw("code-editor",120).then(n=>{n&&Gw().then(r=>{let s=document.getElementById("code-editor");s&&(s.innerHTML="",yr=r.create(s,e,o=>{Xp&&Xp(o)}))}).catch(r=>console.error("CodeMirror failed to load:",r))})}var Yt=class extends _{constructor(t,n){super(),this.signature=t,this.description=n}};function n5(e,t){return Xt(n=>t5(e,r=>n(t(r))))}function Kw(){return d(new Yt("list.map(list, fn(a) -> b) -> List(b)","each element through `fn`"),d(new Yt("list.filter(list, fn(a) -> Bool) -> List(a)","only the elements `fn` says True to"),d(new Yt("list.append(list, list) -> List(a)","one list after the other"),d(new Yt("list.length(list) -> Int","the number of elements"),d(new Yt("list.flatten(List(List(a))) -> List(a)","the inner lists, end to end"),x)))))}function Qp(e,t){return it(d(z("reference-group"),x),d(it(d(z("reference-group-title"),x),d(rt(e),x)),d(it(d(z("reference-rows"),x),$e(t,n=>it(d(z("reference-row"),x),d(g1(d(z("reference-sig"),x),d(rt(n.signature),x)),d(dr(d(z("reference-desc"),x),d(rt(n.description),x)),x))))),x)))}function Jw(){return d(new Yt("random(min: Int, max: Int) -> Int","a random int in [min, max)"),d(new Yt("abs(n: Int) -> Int","the absolute value of `n`"),d(new Yt("Point(x: Int, y: Int)","a point on the canvas: (0, 0) is the center, x and y run from -500 to 500, and y grows downward"),d(new Yt("Line(start: Point, end: Point)","a straight-line shape"),d(new Yt("Path(shape, start: Int, end: Int, thickness: Int)","draws a shape between times `start` and `end`, in 1/10 s (end <= start draws it instantly)"),x)))))}function Zw(){return d(new Yt("shape_slider: Int","the shape slider value, in [0, 100]"),x)}function Xw(){return P1(d(z("reference"),x),d(R1(d(z("reference-summary"),x),d(rt("Built-ins"),x)),d(it(d(z("reference-body"),x),d(Qp("Inputs",Zw()),d(Qp("Functions",Jw()),d(Qp("Lists",Kw()),x)))),x)))}function r5(e){return it(d(z("code-panel"),x),d(it(d(z("code-header"),x),d(dr(d(z("code-title"),x),d(rt("draw code"),x)),d(Vr(d(z("icon-btn"),d(K("title","Hide code"),d(xr(e),x))),d(rt("\u27E8"),x)),x))),d(it(d(z("code-editor-wrap"),x),d(Au("","div",d(Ba("code-editor"),d(z("code-editor"),x)),""),x)),d(Xw(),x))))}function s5(e){let t="",n=e;for(;n.tail;)t!==""&&(t+="|"),t+=Qw(n.head),n=n.tail;return new RegExp(t)}function Cc(e,t){let n=t.match(e);if(!n)return[t,""];let r=n.index;return[t.slice(0,r),t.slice(r)]}function Qw(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function o5(e){let n=Hn(e,r=>r!=="");return s5(n)}function gt(e,t,n){return e.slice(t,t+n)}function i5(e){return e.slice(1)}function Ml(e){return e.length}var D=class extends _{constructor(t){super(),this[0]=t}};var Z=class extends _{constructor(t){super(),this[0]=t}};var lt=class extends _{constructor(t){super(),this[0]=t}};var de=class extends _{constructor(t){super(),this[0]=t}};var Ct=class extends _{constructor(t){super(),this[0]=t}};var gn=class extends _{constructor(t){super(),this[0]=t}};var Al=class extends _{constructor(t){super(),this[0]=t}};var Bl=class extends _{constructor(t){super(),this[0]=t}};var Ol=class extends _{constructor(t){super(),this[0]=t}};var bt=class extends _{},be=new bt;var Jr=class extends _{},ke=new Jr;var Sc=class extends _{},ye=new Sc;var Qn=class extends _{},Pe=new Qn;var As=class extends _{},Re=new As;var Lc=class extends _{},Te=new Lc;var Ic=class extends _{},ve=new Ic;var er=class extends _{},Ee=new er;var Mc=class extends _{},Ce=new Mc;var Qt=class extends _{},Se=new Qt;var Vo=class extends _{},Le=new Vo;var Ac=class extends _{},Ie=new Ac;var Go=class extends _{},Me=new Go;var Bs=class extends _{},Ae=new Bs;var Bc=class extends _{},Be=new Bc;var Ho=class extends _{},Oe=new Ho;var tr=class extends _{},De=new tr;var Wo=class extends _{},Fe=new Wo;var Oc=class extends _{},je=new Oc;var nr=class extends _{},Ne=new nr;var Pr=class extends _{},qe=new Pr;var Os=class extends _{},Ue=new Os;var tt=class extends _{},jl=new tt;var V=class extends _{},kt=new V;var en=class extends _{},Nl=new en;var dt=class extends _{},Nc=new dt;var Ln=class extends _{},l5=new Ln;var ht=class extends _{},nn=new ht;var Ko=class extends _{},a5=new Ko;var bn=class extends _{},e$=new bn;var Jo=class extends _{},c5=new Jo;var Ds=class extends _{},f5=new Ds;var Zo=class extends _{},u5=new Zo;var Xo=class extends _{},p5=new Xo;var Yo=class extends _{},$5=new Yo;var Qo=class extends _{},d5=new Qo;var ei=class extends _{},h5=new ei;var ti=class extends _{},_5=new ti;var ni=class extends _{},m5=new ni;var ri=class extends _{},w5=new ri;var si=class extends _{},x5=new si;var oi=class extends _{},g5=new oi;var ii=class extends _{},b5=new ii;var li=class extends _{},k5=new li;var ai=class extends _{},y5=new ai;var In=class extends _{},P5=new In;var Fs=class extends _{},R5=new Fs;var tn=class extends _{},T5=new tn;var N=class extends _{},wi=new N;var Mn=class extends _{},v5=new Mn;var rr=class extends _{},E5=new rr;var ci=class extends _{},ql=new ci;var fi=class extends _{},C5=new fi;var ui=class extends _{},S5=new ui;var Dc=class extends _{},qc=new Dc;var pi=class extends _{},L5=new pi;var $i=class extends _{},I5=new $i;var An=class extends _{},M5=new An;var Fc=class extends _{},Rr=new Fc;var di=class extends _{},A5=new di;var sr=class extends _{},rn=new sr;var _t=class extends _{},t$=new _t;var hi=class extends _{},Uc=new hi;var _i=class extends _{},Ul=new _i;var mi=class extends _{},B5=new mi;var Dl=class extends _{constructor(t){super(),this[0]=t}};var Fl=class extends _{constructor(t){super(),this[0]=t}};var jc=class extends _{constructor(t){super(),this[0]=t}};function zl(e){return e instanceof D||e instanceof Z?e[0]:e instanceof lt?"_"+e[0]:e instanceof de||e instanceof Ct?e[0]:e instanceof gn?'"'+e[0]+'"':e instanceof Al?"///"+e[0]:e instanceof Bl?"//"+e[0]:e instanceof Ol?"////"+e[0]:e instanceof bt?"as":e instanceof Jr?"assert":e instanceof Sc?"auto":e instanceof Qn?"case":e instanceof As?"const":e instanceof Lc?"delegate":e instanceof Ic?"derive":e instanceof er?"echo":e instanceof Mc?"else":e instanceof Qt?"fn":e instanceof Vo?"if":e instanceof Ac?"implement":e instanceof Go?"import":e instanceof Bs?"let":e instanceof Bc?"macro":e instanceof Ho?"opaque":e instanceof tr?"panic":e instanceof Wo?"pub":e instanceof Oc?"test":e instanceof nr?"todo":e instanceof Pr?"type":e instanceof Os?"use":e instanceof tt?"(":e instanceof V?")":e instanceof en?"{":e instanceof dt?"}":e instanceof Ln?"[":e instanceof ht?"]":e instanceof Ko?"+":e instanceof bn?"-":e instanceof Jo?"*":e instanceof Ds?"/":e instanceof Zo?"<":e instanceof Xo?">":e instanceof Yo?"<=":e instanceof Qo?">=":e instanceof ei?"%":e instanceof ti?"+.":e instanceof ni?"-.":e instanceof ri?"*.":e instanceof si?"/.":e instanceof oi?"<.":e instanceof ii?">.":e instanceof li?"<=.":e instanceof ai?">=.":e instanceof In?"<>":e instanceof Fs?"@":e instanceof tn?":":e instanceof N?",":e instanceof Mn?"#":e instanceof rr?"!":e instanceof ci?"=":e instanceof fi?"==":e instanceof ui?"!=":e instanceof Dc?"|":e instanceof pi?"||":e instanceof $i?"&&":e instanceof An?"<<":e instanceof Fc?">>":e instanceof di?"|>":e instanceof sr?".":e instanceof _t?"..":e instanceof hi?"<-":e instanceof _i?"->":e instanceof mi?"":e instanceof Dl?e[0]:e instanceof Fl?'"'+e[0]:e[0]}var F=class extends _{constructor(t,n,r,s,o,i,f){super(),this.original_source=t,this.source=n,this.byte_offset=r,this.preserve_whitespace=s,this.preserve_comments=o,this.mode=i,this.newlines=f}},Vc=class extends _{},xi=new Vc,Gc=class extends _{},Tr=new Gc,Hc=class extends _{},or=new Hc,Wc=class extends _{},He=new Wc,s$=class extends _{},ir=new s$,O=class extends _{constructor(t){super(),this.byte_offset=t}};var Kc=class extends _{},tx=new Kc,Jc=class extends _{},nx=new Jc,o$=class extends _{},rx=new o$,js=class extends _{},mt=new js,Ns=class extends _{},sx=new Ns,i$=class extends _{},D5=new i$;function N5(e){return new F(e,e,0,!0,!0,xi,o5(d(`\r
`,d(`
`,x))))}function q5(e){return new F(e.original_source,e.source,e.byte_offset,!1,e.preserve_comments,e.mode,e.newlines)}function U5(e){return new F(e.original_source,e.source,e.byte_offset,e.preserve_whitespace,!1,e.mode,e.newlines)}function z5(e){let t=e[0],n=e[1];return[t,new g(n)]}function k(e,t,n){return new F(e.original_source,t,e.byte_offset+n,e.preserve_whitespace,e.preserve_comments,e.mode,e.newlines)}function V5(e,t,n,r){return[k(t,n,r),e]}function G(e,t,n,r){let s=[t,new O(e.byte_offset)],o=V5(s,e,n,r);return z5(o)}function We(e,t,n){for(;;){let r=e,s=t,o=n,i=r.source,f=i.charCodeAt(0);if(f===97){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===98){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===99){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===100){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===101){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===102){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===103){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===104){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===105){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===106){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===107){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===108){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===109){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===110){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===111){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===112){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===113){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===114){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===115){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===116){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===117){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===118){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===119){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===120){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===121){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===122){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===65){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===66){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===67){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===68){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===69){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===70){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===71){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===72){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===73){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===74){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===75){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===76){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===77){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===78){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===79){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===80){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===81){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===82){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===83){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===84){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===85){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===86){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===87){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===88){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===89){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===90){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===48){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===49){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===50){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===51){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===52){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===53){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===54){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===55){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===56){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===57){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else{let a=gt(r.original_source,s,o);return[r,a]}}}function ze(e,t,n){for(;;){let r=e,s=t,o=n,i=r.source,f=i.charCodeAt(0);if(f===97){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===98){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===99){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===100){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===101){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===102){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===103){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===104){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===105){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===106){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===107){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===108){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===109){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===110){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===111){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===112){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===113){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===114){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===115){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===116){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===117){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===118){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===119){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===120){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===121){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===122){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===48){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===49){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===50){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===51){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===52){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===53){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===54){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===55){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===56){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===57){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===95){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else{let a=gt(r.original_source,s,o);return[r,a]}}}function ox(e,t,n){for(;;){let r=e,s=t,o=n,i=r.source,f=i.charCodeAt(0);if(f===34){let a=i.slice(1),u=gt(r.original_source,s+1,o),l=[new gn(u),new O(s)],c=V5(l,r,a,1);return z5(c)}else if(f===92){let a=i.slice(1),u=Ra(a);if(u instanceof $){let l=u[0][0],c=u[0][1],p=1+Ml(l);e=k(r,c,p),t=s,n=o+p}else e=k(r,a,1),t=s,n=o+1}else if(i===""){let a=gt(r.original_source,s+1,o);return[r,new g([new Fl(a),new O(s)])]}else e=k(r,i5(r.source),1),t=s,n=o+1}}function wt(e,t,n,r){for(;;){let s=e,o=t,i=n,f=r,a=s.source,u=a.charCodeAt(0);if(u===95){let l=a.slice(1);e=k(s,l,1),t=o,n=i,r=f+1}else if(u===48){let l=a.slice(1);e=k(s,l,1),t=o,n=i,r=f+1}else if(u===49){let l=a.slice(1);e=k(s,l,1),t=o,n=i,r=f+1}else if(u===50){let l=a.slice(1);e=k(s,l,1),t=o,n=i,r=f+1}else if(u===51){let l=a.slice(1);e=k(s,l,1),t=o,n=i,r=f+1}else if(u===52){let l=a.slice(1);e=k(s,l,1),t=o,n=i,r=f+1}else if(u===53){let l=a.slice(1);e=k(s,l,1),t=o,n=i,r=f+1}else if(u===54){let l=a.slice(1);e=k(s,l,1),t=o,n=i,r=f+1}else if(u===55){let l=a.slice(1);e=k(s,l,1),t=o,n=i,r=f+1}else if(u===56){let l=a.slice(1);e=k(s,l,1),t=o,n=i,r=f+1}else if(u===57){let l=a.slice(1);e=k(s,l,1),t=o,n=i,r=f+1}else if(u===46)if(o instanceof js){let l=a.slice(1);e=k(s,l,1),t=sx,n=i,r=f+1}else if(o instanceof Ns){let l=new F(s.original_source,s.source,s.byte_offset,s.preserve_whitespace,s.preserve_comments,Tr,s.newlines),c=gt(l.original_source,i,f);return[l,new g([new Ct(c),new O(i)])]}else{let l=new F(s.original_source,s.source,s.byte_offset,s.preserve_whitespace,s.preserve_comments,Tr,s.newlines),c=gt(l.original_source,i,f);return[l,new g([new Ct(c),new O(i)])]}else if(a.startsWith("e-"))if(o instanceof js){let l=new F(s.original_source,s.source,s.byte_offset,s.preserve_whitespace,s.preserve_comments,Tr,s.newlines),c=gt(l.original_source,i,f);return[l,new g([new de(c),new O(i)])]}else if(o instanceof Ns){let l=a.slice(2);e=k(s,l,2),t=D5,n=i,r=f+2}else{let l=new F(s.original_source,s.source,s.byte_offset,s.preserve_whitespace,s.preserve_comments,Tr,s.newlines),c=gt(l.original_source,i,f);return[l,new g([new Ct(c),new O(i)])]}else if(u===101)if(o instanceof js){let l=new F(s.original_source,s.source,s.byte_offset,s.preserve_whitespace,s.preserve_comments,Tr,s.newlines),c=gt(l.original_source,i,f);return[l,new g([new de(c),new O(i)])]}else if(o instanceof Ns){let l=a.slice(1);e=k(s,l,1),t=D5,n=i,r=f+1}else{let l=new F(s.original_source,s.source,s.byte_offset,s.preserve_whitespace,s.preserve_comments,Tr,s.newlines),c=gt(l.original_source,i,f);return[l,new g([new Ct(c),new O(i)])]}else if(o instanceof js){let l=new F(s.original_source,s.source,s.byte_offset,s.preserve_whitespace,s.preserve_comments,Tr,s.newlines),c=gt(l.original_source,i,f);return[l,new g([new de(c),new O(i)])]}else if(o instanceof Ns){let l=new F(s.original_source,s.source,s.byte_offset,s.preserve_whitespace,s.preserve_comments,Tr,s.newlines),c=gt(l.original_source,i,f);return[l,new g([new Ct(c),new O(i)])]}else{let l=new F(s.original_source,s.source,s.byte_offset,s.preserve_whitespace,s.preserve_comments,Tr,s.newlines),c=gt(l.original_source,i,f);return[l,new g([new Ct(c),new O(i)])]}}}function ix(e,t,n){for(;;){let r=e,s=t,o=n,i=r.source,f=i.charCodeAt(0);if(f===95){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===48){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===49){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===50){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===51){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===52){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===53){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===54){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===55){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===56){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===57){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===97){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===65){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===98){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===66){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===99){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===67){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===100){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===68){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===101){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===69){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===102){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===70){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else{let a=gt(r.original_source,s,o);return[r,new g([new de(a),new O(s)])]}}}function lx(e,t,n){for(;;){let r=e,s=t,o=n,i=r.source,f=i.charCodeAt(0);if(f===95){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===48){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===49){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===50){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===51){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===52){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===53){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===54){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===55){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else{let a=gt(r.original_source,s,o);return[r,new g([new de(a),new O(s)])]}}}function ax(e,t,n){for(;;){let r=e,s=t,o=n,i=r.source,f=i.charCodeAt(0);if(f===95){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===48){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===49){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else{let a=gt(r.original_source,s,o);return[r,new g([new de(a),new O(s)])]}}}function n$(e,t,n){let r=Cc(e.newlines,e.source),s=r[0],o=r[1],i=Ml(s),f=k(e,o,i),a;t instanceof Kc?a=new Bl(s):t instanceof Jc?a=new Al(s):a=new Ol(s);let u=a;return[f,new g([u,new O(n)])]}function r$(e){let t=Cc(e.newlines,e.source),n=t[0],r=t[1],s=Ml(n);return[k(e,r,s),S]}function zc(e,t,n){for(;;){let r=e,s=t,o=n,i=r.source,f=i.charCodeAt(0);if(f===32){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===9){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===10){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===13){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(r.preserve_whitespace){let u=gt(r.original_source,s,o);return[r,new g([new Dl(u),new O(s)])]}else return[r,S]}}function lr(e,t,n){for(;;){let r=e,s=t,o=n,i=r.source,f=i.charCodeAt(0);if(f===48){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===49){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===50){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===51){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===52){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===53){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===54){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===55){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===56){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else if(f===57){let a=i.slice(1);e=k(r,a,1),t=s,n=o+1}else{let a=gt(r.original_source,s,o);return[r,a]}}}function F5(e){let t=e.source;if(t.charCodeAt(0)===45){let n=t.slice(1),r=G(e,e$,n,1),s=r[0],o=r[1];return new $([new F(s.original_source,s.source,s.byte_offset,s.preserve_whitespace,s.preserve_comments,xi,s.newlines),o])}else return new y(void 0)}function j5(e){let t=e.source;if(t.startsWith("..")){let n=t.slice(2);return new $(G(e,t$,n,2))}else if(t.charCodeAt(0)===46){let n=t.slice(1),r=n.charCodeAt(0);if(r===48){let s=G(e,rn,n,1),o=s[0],i=s[1];return new $([new F(o.original_source,o.source,o.byte_offset,o.preserve_whitespace,o.preserve_comments,ir,o.newlines),i])}else if(r===49){let s=G(e,rn,n,1),o=s[0],i=s[1];return new $([new F(o.original_source,o.source,o.byte_offset,o.preserve_whitespace,o.preserve_comments,ir,o.newlines),i])}else if(r===50){let s=G(e,rn,n,1),o=s[0],i=s[1];return new $([new F(o.original_source,o.source,o.byte_offset,o.preserve_whitespace,o.preserve_comments,ir,o.newlines),i])}else if(r===51){let s=G(e,rn,n,1),o=s[0],i=s[1];return new $([new F(o.original_source,o.source,o.byte_offset,o.preserve_whitespace,o.preserve_comments,ir,o.newlines),i])}else if(r===52){let s=G(e,rn,n,1),o=s[0],i=s[1];return new $([new F(o.original_source,o.source,o.byte_offset,o.preserve_whitespace,o.preserve_comments,ir,o.newlines),i])}else if(r===53){let s=G(e,rn,n,1),o=s[0],i=s[1];return new $([new F(o.original_source,o.source,o.byte_offset,o.preserve_whitespace,o.preserve_comments,ir,o.newlines),i])}else if(r===54){let s=G(e,rn,n,1),o=s[0],i=s[1];return new $([new F(o.original_source,o.source,o.byte_offset,o.preserve_whitespace,o.preserve_comments,ir,o.newlines),i])}else if(r===55){let s=G(e,rn,n,1),o=s[0],i=s[1];return new $([new F(o.original_source,o.source,o.byte_offset,o.preserve_whitespace,o.preserve_comments,ir,o.newlines),i])}else if(r===56){let s=G(e,rn,n,1),o=s[0],i=s[1];return new $([new F(o.original_source,o.source,o.byte_offset,o.preserve_whitespace,o.preserve_comments,ir,o.newlines),i])}else if(r===57){let s=G(e,rn,n,1),o=s[0],i=s[1];return new $([new F(o.original_source,o.source,o.byte_offset,o.preserve_whitespace,o.preserve_comments,ir,o.newlines),i])}else return new $(G(e,rn,n,1))}else return new y(void 0)}function cx(e){let t=e.mode;if(t instanceof Vc){let n=e.source,r=n.charCodeAt(0);if(r===32){let s=n.slice(1),o=k(e,s,1);return zc(o,e.byte_offset,1)}else if(r===10){let s=n.slice(1),o=k(e,s,1);return zc(o,e.byte_offset,1)}else if(r===13){let s=n.slice(1),o=k(e,s,1);return zc(o,e.byte_offset,1)}else if(r===9){let s=n.slice(1),o=k(e,s,1);return zc(o,e.byte_offset,1)}else if(n.startsWith("////")){let s=n.slice(4);if(e.preserve_comments){let i=k(e,s,4);return n$(i,rx,e.byte_offset)}else return r$(e)}else if(n.startsWith("///")){let s=n.slice(3);if(e.preserve_comments){let i=k(e,s,3);return n$(i,nx,e.byte_offset)}else return r$(e)}else if(n.startsWith("//")){let s=n.slice(2);if(e.preserve_comments){let i=k(e,s,2);return n$(i,tx,e.byte_offset)}else return r$(e)}else if(r===40){let s=n.slice(1);return G(e,jl,s,1)}else if(r===41){let s=n.slice(1);return G(e,kt,s,1)}else if(r===123){let s=n.slice(1);return G(e,Nl,s,1)}else if(r===125){let s=n.slice(1);return G(e,Nc,s,1)}else if(r===91){let s=n.slice(1);return G(e,l5,s,1)}else if(r===93){let s=n.slice(1);return G(e,nn,s,1)}else if(r===64){let s=n.slice(1);return G(e,R5,s,1)}else if(r===58){let s=n.slice(1);return G(e,T5,s,1)}else if(r===44){let s=n.slice(1);return G(e,wi,s,1)}else if(n.startsWith("..")){let s=n.slice(2);return G(e,t$,s,2)}else if(r===46){let s=n.slice(1);return G(e,rn,s,1)}else if(r===35){let s=n.slice(1);return G(e,v5,s,1)}else if(n.startsWith("!=")){let s=n.slice(2);return G(e,S5,s,2)}else if(r===33){let s=n.slice(1);return G(e,E5,s,1)}else if(n.startsWith("==")){let s=n.slice(2);return G(e,C5,s,2)}else if(r===61){let s=n.slice(1);return G(e,ql,s,1)}else if(n.startsWith("|>")){let s=n.slice(2);return G(e,A5,s,2)}else if(n.startsWith("||")){let s=n.slice(2);return G(e,L5,s,2)}else if(r===124){let s=n.slice(1);return G(e,qc,s,1)}else if(n.startsWith("&&")){let s=n.slice(2);return G(e,I5,s,2)}else if(n.startsWith("<<")){let s=n.slice(2);return G(e,M5,s,2)}else if(n.startsWith(">>")){let s=n.slice(2);return G(e,Rr,s,2)}else if(n.startsWith("<-")){let s=n.slice(2);return G(e,Uc,s,2)}else if(n.startsWith("->")){let s=n.slice(2);return G(e,Ul,s,2)}else if(n.startsWith("<>")){let s=n.slice(2);return G(e,P5,s,2)}else if(n.startsWith("+.")){let s=n.slice(2);return G(e,_5,s,2)}else if(n.startsWith("-.")){let s=n.slice(2);return G(e,m5,s,2)}else if(n.startsWith("*.")){let s=n.slice(2);return G(e,w5,s,2)}else if(n.startsWith("/.")){let s=n.slice(2);return G(e,x5,s,2)}else if(n.startsWith("<=.")){let s=n.slice(3);return G(e,k5,s,3)}else if(n.startsWith("<.")){let s=n.slice(2);return G(e,g5,s,2)}else if(n.startsWith(">=.")){let s=n.slice(3);return G(e,y5,s,3)}else if(n.startsWith(">.")){let s=n.slice(2);return G(e,b5,s,2)}else if(n.startsWith("0b")){let s=n.slice(2),o=k(e,s,2);return ax(o,e.byte_offset,2)}else if(n.startsWith("0o")){let s=n.slice(2),o=k(e,s,2);return lx(o,e.byte_offset,2)}else if(n.startsWith("0x")){let s=n.slice(2),o=k(e,s,2);return ix(o,e.byte_offset,2)}else if(r===48){let s=n.slice(1),o=k(e,s,1);return wt(o,mt,e.byte_offset,1)}else if(r===49){let s=n.slice(1),o=k(e,s,1);return wt(o,mt,e.byte_offset,1)}else if(r===50){let s=n.slice(1),o=k(e,s,1);return wt(o,mt,e.byte_offset,1)}else if(r===51){let s=n.slice(1),o=k(e,s,1);return wt(o,mt,e.byte_offset,1)}else if(r===52){let s=n.slice(1),o=k(e,s,1);return wt(o,mt,e.byte_offset,1)}else if(r===53){let s=n.slice(1),o=k(e,s,1);return wt(o,mt,e.byte_offset,1)}else if(r===54){let s=n.slice(1),o=k(e,s,1);return wt(o,mt,e.byte_offset,1)}else if(r===55){let s=n.slice(1),o=k(e,s,1);return wt(o,mt,e.byte_offset,1)}else if(r===56){let s=n.slice(1),o=k(e,s,1);return wt(o,mt,e.byte_offset,1)}else if(r===57){let s=n.slice(1),o=k(e,s,1);return wt(o,mt,e.byte_offset,1)}else if(n.startsWith("-0")){let s=n.slice(2),o=k(e,s,2);return wt(o,mt,e.byte_offset,2)}else if(n.startsWith("-1")){let s=n.slice(2),o=k(e,s,2);return wt(o,mt,e.byte_offset,2)}else if(n.startsWith("-2")){let s=n.slice(2),o=k(e,s,2);return wt(o,mt,e.byte_offset,2)}else if(n.startsWith("-3")){let s=n.slice(2),o=k(e,s,2);return wt(o,mt,e.byte_offset,2)}else if(n.startsWith("-4")){let s=n.slice(2),o=k(e,s,2);return wt(o,mt,e.byte_offset,2)}else if(n.startsWith("-5")){let s=n.slice(2),o=k(e,s,2);return wt(o,mt,e.byte_offset,2)}else if(n.startsWith("-6")){let s=n.slice(2),o=k(e,s,2);return wt(o,mt,e.byte_offset,2)}else if(n.startsWith("-7")){let s=n.slice(2),o=k(e,s,2);return wt(o,mt,e.byte_offset,2)}else if(n.startsWith("-8")){let s=n.slice(2),o=k(e,s,2);return wt(o,mt,e.byte_offset,2)}else if(n.startsWith("-9")){let s=n.slice(2),o=k(e,s,2);return wt(o,mt,e.byte_offset,2)}else if(r===43){let s=n.slice(1);return G(e,a5,s,1)}else if(r===45){let s=n.slice(1);return G(e,e$,s,1)}else if(r===42){let s=n.slice(1);return G(e,c5,s,1)}else if(r===47){let s=n.slice(1);return G(e,f5,s,1)}else if(n.startsWith("<=")){let s=n.slice(2);return G(e,$5,s,2)}else if(r===60){let s=n.slice(1);return G(e,u5,s,1)}else if(n.startsWith(">=")){let s=n.slice(2);return G(e,d5,s,2)}else if(r===62){let s=n.slice(1);return G(e,p5,s,1)}else if(r===37){let s=n.slice(1);return G(e,h5,s,1)}else if(r===34){let s=n.slice(1),o=k(e,s,1);return ox(o,e.byte_offset,0)}else if(r===95){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o+1,0);let a=i,u=a[0],l=a[1];return[u,new g([new lt(l),new O(o)])]}else if(r===97){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===98){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===99){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===100){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===101){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===102){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===103){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===104){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===105){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===106){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===107){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===108){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===109){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===110){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===111){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===112){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===113){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===114){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===115){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===116){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===117){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===118){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===119){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===120){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===121){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===122){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=ze(f,o,1);let a=i,u=a[0],l=a[1],c;l==="as"?c=be:l==="assert"?c=ke:l==="auto"?c=ye:l==="case"?c=Pe:l==="const"?c=Re:l==="delegate"?c=Te:l==="derive"?c=ve:l==="echo"?c=Ee:l==="else"?c=Ce:l==="fn"?c=Se:l==="if"?c=Le:l==="implement"?c=Ie:l==="import"?c=Me:l==="let"?c=Ae:l==="macro"?c=Be:l==="opaque"?c=Oe:l==="panic"?c=De:l==="pub"?c=Fe:l==="test"?c=je:l==="todo"?c=Ne:l==="type"?c=qe:l==="use"?c=Ue:c=new D(l);let p=c;return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,He,u.newlines),new g([p,new O(o)])]}else if(r===65){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===66){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===67){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===68){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===69){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===70){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===71){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===72){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===73){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===74){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===75){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===76){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===77){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===78){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===79){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===80){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===81){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===82){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===83){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===84){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===85){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===86){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===87){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===88){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===89){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else if(r===90){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=We(f,o,1);let a=i,u=a[0],l=a[1];return[u,new g([new Z(l),new O(o)])]}else{let s=Ra(e.source);if(s instanceof $){let o=s[0][0],i=s[0][1];return G(e,new jc(o),i,Ml(o))}else return[e,new g([B5,new O(e.byte_offset)])]}}else if(t instanceof Gc){let n=F5(e);return n instanceof $?n[0]:[new F(e.original_source,e.source,e.byte_offset,e.preserve_whitespace,e.preserve_comments,xi,e.newlines),S]}else if(t instanceof Hc){let n=j5(e);return n instanceof $?n[0]:[new F(e.original_source,e.source,e.byte_offset,e.preserve_whitespace,e.preserve_comments,xi,e.newlines),S]}else if(t instanceof Wc){let n=j5(e);if(n instanceof $)return n[0];{let r=F5(e);return r instanceof $?r[0]:[new F(e.original_source,e.source,e.byte_offset,e.preserve_whitespace,e.preserve_comments,xi,e.newlines),S]}}else{let n=e.source,r=n.charCodeAt(0);if(r===48){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=lr(f,o,1);let a=i,u=a[0],l=a[1];return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,or,u.newlines),new g([new de(l),new O(o)])]}else if(r===49){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=lr(f,o,1);let a=i,u=a[0],l=a[1];return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,or,u.newlines),new g([new de(l),new O(o)])]}else if(r===50){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=lr(f,o,1);let a=i,u=a[0],l=a[1];return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,or,u.newlines),new g([new de(l),new O(o)])]}else if(r===51){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=lr(f,o,1);let a=i,u=a[0],l=a[1];return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,or,u.newlines),new g([new de(l),new O(o)])]}else if(r===52){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=lr(f,o,1);let a=i,u=a[0],l=a[1];return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,or,u.newlines),new g([new de(l),new O(o)])]}else if(r===53){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=lr(f,o,1);let a=i,u=a[0],l=a[1];return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,or,u.newlines),new g([new de(l),new O(o)])]}else if(r===54){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=lr(f,o,1);let a=i,u=a[0],l=a[1];return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,or,u.newlines),new g([new de(l),new O(o)])]}else if(r===55){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=lr(f,o,1);let a=i,u=a[0],l=a[1];return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,or,u.newlines),new g([new de(l),new O(o)])]}else if(r===56){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=lr(f,o,1);let a=i,u=a[0],l=a[1];return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,or,u.newlines),new g([new de(l),new O(o)])]}else if(r===57){let s=n.slice(1),o=e.byte_offset,i,f=k(e,s,1);i=lr(f,o,1);let a=i,u=a[0],l=a[1];return[new F(u.original_source,u.source,u.byte_offset,u.preserve_whitespace,u.preserve_comments,or,u.newlines),new g([new de(l),new O(o)])]}else return[new F(e.original_source,e.source,e.byte_offset,e.preserve_whitespace,e.preserve_comments,xi,e.newlines),S]}}function fx(e,t){for(;;){let n=e,r=t,s=cx(n),o=s[1];if(o instanceof g){if(o[0][0]instanceof mi)return r;{let i=s[0],f=o[0];e=i,t=d(f,r)}}else e=s[0],t=r}}function G5(e){let t=fx(e,x);return E(t)}var Vl="src/glance.gleam",Zs=class extends _{constructor(t,n){super(),this.attributes=t,this.definition=n}};var Wl=class extends _{constructor(t,n){super(),this.name=t,this.arguments=n}};var Yr=class extends _{constructor(t,n,r,s,o){super(),this.imports=t,this.custom_types=n,this.type_aliases=r,this.constants=s,this.functions=o}};var P$=class extends _{constructor(t,n,r,s,o,i){super(),this.location=t,this.name=n,this.publicity=r,this.parameters=s,this.return=o,this.body=i}};var C=class extends _{constructor(t,n){super(),this.start=t,this.end=n}};var Xs=class extends _{constructor(t,n,r){super(),this.location=t,this.patterns=n,this.function=r}};var Ti=class extends _{constructor(t,n,r,s,o){super(),this.location=t,this.kind=n,this.pattern=r,this.annotation=s,this.value=o}};var Ws=class extends _{constructor(t,n,r){super(),this.location=t,this.expression=n,this.message=r}};var Ks=class extends _{constructor(t){super(),this[0]=t}};var vi=class extends _{},H5=new vi;var Yc=class extends _{constructor(t){super(),this.message=t}};var R$=class extends _{constructor(t,n){super(),this.pattern=t,this.annotation=n}};var Jl=class extends _{constructor(t,n){super(),this.location=t,this.value=n}};var T$=class extends _{constructor(t,n){super(),this.location=t,this.value=n}};var sn=class extends _{constructor(t,n){super(),this.location=t,this.value=n}};var Ys=class extends _{constructor(t,n){super(),this.location=t,this.name=n}};var Ir=class extends _{constructor(t,n){super(),this.location=t,this.name=n}};var v$=class extends _{constructor(t,n){super(),this.location=t,this.elements=n}};var Zl=class extends _{constructor(t,n,r){super(),this.location=t,this.elements=n,this.tail=r}};var E$=class extends _{constructor(t,n,r){super(),this.location=t,this.pattern=n,this.name=r}};var Dn=class extends _{constructor(t,n,r,s){super(),this.location=t,this.prefix=n,this.prefix_name=r,this.rest_name=s}};var C$=class extends _{constructor(t,n){super(),this.location=t,this.segments=n}};var Js=class extends _{constructor(t,n,r,s,o){super(),this.location=t,this.module=n,this.constructor$=r,this.arguments=s,this.with_spread=o}};var vr=class extends _{constructor(t,n){super(),this.location=t,this.value=n}};var Er=class extends _{constructor(t,n){super(),this.location=t,this.value=n}};var qs=class extends _{constructor(t,n){super(),this.location=t,this.value=n}};var vt=class extends _{constructor(t,n){super(),this.location=t,this.name=n}};var Us=class extends _{constructor(t,n){super(),this.location=t,this.value=n}};var zs=class extends _{constructor(t,n){super(),this.location=t,this.value=n}};var Cr=class extends _{constructor(t,n){super(),this.location=t,this.statements=n}};var Vs=class extends _{constructor(t,n){super(),this.location=t,this.message=n}};var Gs=class extends _{constructor(t,n){super(),this.location=t,this.message=n}};var yi=class extends _{constructor(t,n){super(),this.location=t,this.elements=n}};var Sr=class extends _{constructor(t,n,r){super(),this.location=t,this.elements=n,this.rest=r}};var Xl=class extends _{constructor(t,n,r,s){super(),this.location=t,this.arguments=n,this.return_annotation=r,this.body=s}};var Qc=class extends _{constructor(t,n,r,s,o){super(),this.location=t,this.module=n,this.constructor$=r,this.record=s,this.fields=o}};var Ei=class extends _{constructor(t,n,r){super(),this.location=t,this.container=n,this.label=r}};var _e=class extends _{constructor(t,n,r){super(),this.location=t,this.function=n,this.arguments=r}};var S$=class extends _{constructor(t,n,r){super(),this.location=t,this.tuple=n,this.index=r}};var yn=class extends _{constructor(t,n,r,s,o){super(),this.location=t,this.label=n,this.function=r,this.arguments_before=s,this.arguments_after=o}};var Hs=class extends _{constructor(t,n){super(),this.location=t,this.segments=n}};var Yl=class extends _{constructor(t,n,r){super(),this.location=t,this.subjects=n,this.clauses=r}};var Ci=class extends _{constructor(t,n,r,s){super(),this.location=t,this.name=n,this.left=r,this.right=s}};var St=class extends _{constructor(t,n,r){super(),this.location=t,this.expression=n,this.message=r}};var L$=class extends _{constructor(t,n,r){super(),this.patterns=t,this.guard=n,this.body=r}};var I$=class extends _{},gi=new I$;var M$=class extends _{},l$=new M$;var A$=class extends _{},a$=new A$;var B$=class extends _{},bi=new B$;var O$=class extends _{},c$=new O$;var D$=class extends _{},f$=new D$;var F$=class extends _{},u$=new F$;var j$=class extends _{},p$=new j$;var N$=class extends _{},$$=new N$;var q$=class extends _{},d$=new q$;var U$=class extends _{},h$=new U$;var z$=class extends _{},_$=new z$;var V$=class extends _{},m$=new V$;var G$=class extends _{},w$=new G$;var H$=class extends _{},x$=new H$;var W$=class extends _{constructor(t){super(),this[0]=t}};var K$=class extends _{constructor(t){super(),this[0]=t}};var J$=class extends _{constructor(t){super(),this[0]=t}};var Si=class extends _{},px=new Si;var Li=class extends _{},$x=new Li;var Ii=class extends _{},dx=new Ii;var Mi=class extends _{},hx=new Mi;var Ai=class extends _{},_x=new Ai;var Bi=class extends _{},mx=new Bi;var ef=class extends _{},wx=new ef;var tf=class extends _{},xx=new tf;var Oi=class extends _{},gx=new Oi;var Di=class extends _{},bx=new Di;var nf=class extends _{},kx=new nf;var rf=class extends _{},yx=new rf;var Qs=class extends _{},Px=new Qs;var Fi=class extends _{},Rx=new Fi;var sf=class extends _{},Tx=new sf;var ji=class extends _{},vx=new ji;var of=class extends _{},Ex=new of;var Ni=class extends _{},Cx=new Ni;var lf=class extends _{},Sx=new lf;var qi=class extends _{},Lx=new qi;var af=class extends _{},Ix=new af;var Ui=class extends _{},Mx=new Ui;var Z$=class extends _{},Ax=new Z$;var X$=class extends _{constructor(t,n){super(),this.name=t,this.type_=n}};var Y$=class extends _{constructor(t,n,r){super(),this.label=t,this.name=n,this.type_=r}};var Ot=class extends _{constructor(t){super(),this[0]=t}};var Pn=class extends _{constructor(t){super(),this[0]=t}};var Q$=class extends _{constructor(t,n,r,s,o){super(),this.location=t,this.module=n,this.alias=r,this.unqualified_types=s,this.unqualified_values=o}};var e0=class extends _{constructor(t,n,r,s,o){super(),this.location=t,this.name=n,this.publicity=r,this.annotation=s,this.value=o}};var Ke=class extends _{constructor(t,n){super(),this.name=t,this.alias=n}};var t0=class extends _{},Zc=new t0;var n0=class extends _{},g$=new n0;var r0=class extends _{constructor(t,n,r,s,o){super(),this.location=t,this.name=n,this.publicity=r,this.parameters=s,this.aliased=o}};var Qr=class extends _{constructor(t,n,r,s,o,i){super(),this.location=t,this.name=n,this.publicity=r,this.opaque_=s,this.parameters=o,this.variants=i}};var s0=class extends _{constructor(t,n,r){super(),this.name=t,this.fields=n,this.attributes=r}};var Pi=class extends _{constructor(t,n){super(),this.label=t,this.item=n}};var o0=class extends _{constructor(t,n){super(),this.item=t,this.label=n}};var Kl=class extends _{constructor(t){super(),this.item=t}};var eo=class extends _{constructor(t,n,r){super(),this.label=t,this.label_location=n,this.item=r}};var to=class extends _{constructor(t,n){super(),this.label=t,this.location=n}};var Xr=class extends _{constructor(t){super(),this.item=t}};var i0=class extends _{constructor(t,n,r,s){super(),this.location=t,this.name=n,this.module=r,this.parameters=s}};var l0=class extends _{constructor(t,n){super(),this.location=t,this.elements=n}};var a0=class extends _{constructor(t,n,r){super(),this.location=t,this.parameters=n,this.return=r}};var Ri=class extends _{constructor(t,n){super(),this.location=t,this.name=n}};var cf=class extends _{constructor(t,n){super(),this.location=t,this.name=n}};var Ql=class extends _{},W=new Ql;var A=class extends _{constructor(t,n){super(),this.token=t,this.position=n}};var Tt=class extends _{constructor(t,n,r,s){super(),this.types=t,this.values=n,this.end=r,this.remaining_tokens=s}},Bt=class extends _{constructor(t,n,r,s){super(),this.fields=t,this.spread=n,this.end=r,this.remaining_tokens=s}},Zr=class extends _{},kn=new Zr,c0=class extends _{},Bx=new c0,Ve=class extends _{constructor(t,n,r,s){super(),this.values=t,this.spread=n,this.remaining_tokens=r,this.end=s}};function W5(e){return e instanceof Si?2:e instanceof Li?1:e instanceof Ii||e instanceof Mi?3:e instanceof Ai||e instanceof Bi||e instanceof ef||e instanceof tf||e instanceof Oi||e instanceof Di||e instanceof nf||e instanceof rf?4:e instanceof Qs?6:e instanceof Fi||e instanceof sf||e instanceof ji||e instanceof of?7:e instanceof Ni||e instanceof lf||e instanceof qi||e instanceof af||e instanceof Ui?8:5}function Ze(e){if(e instanceof w)return new y(W);{let t=e.head[0],n=e.head[1];return new y(new A(t,n))}}function xt(e,t,n){if(t instanceof w)return new y(W);{let r=t.head[0];if($t(r,e)){let s=t.tail,o=t.head[1];return n(o,s)}else{let s=t.head[0],o=t.head[1];return new y(new A(s,o))}}}function Kt(e,t,n,r){if(r instanceof w)return R(e(r),s=>{let o=s[0],i=s[1],f=d(o,n);if(i instanceof w)return new y(W);{let a=i.head[0];if(a instanceof ht){let u=i.tail,l=i.head[1].byte_offset;return new $(new Ve(E(f),S,u,l+1))}else if(a instanceof N){let u=i.tail;if(u instanceof w)return Kt(e,t,f,u);{let l=u.head[0];if(l instanceof ht){let c=u.tail,p=u.head[1].byte_offset;return new $(new Ve(E(f),S,c,p+1))}else if(l instanceof _t){let c=u.tail;if(c instanceof w)return R(e(c),h=>{let m=h[0],b=h[1];return xt(nn,b,(P,v)=>{let L=P.byte_offset;return new $(new Ve(E(f),new g(m),v,L+1))})});if(c.head[0]instanceof ht){let p=u.head[1].byte_offset,h=c.head,m=c.tail,b=c.head[1].byte_offset;if(t instanceof g){let P=t[0],v=P(new C(p,p+1)),L=new Ve(E(f),new g(v),m,b+1);return new $(L)}else return Ze(d(h,m))}else return R(e(c),h=>{let m=h[0],b=h[1];return xt(nn,b,(P,v)=>{let L=P.byte_offset;return new $(new Ve(E(f),new g(m),v,L+1))})})}else return Kt(e,t,f,u)}}else{let u=a,l=i.head[1];return new y(new A(u,l))}}});{let s=r.head[0];if(s instanceof ht){let o=r.tail,i=r.head[1].byte_offset;return new $(new Ve(E(n),S,o,i+1))}else if(s instanceof N){let o=r.tail;if(o instanceof w)return R(e(r),i=>{let f=i[0],a=i[1],u=d(f,n);if(a instanceof w)return new y(W);{let l=a.head[0];if(l instanceof ht){let c=a.tail,p=a.head[1].byte_offset;return new $(new Ve(E(u),S,c,p+1))}else if(l instanceof N){let c=a.tail;if(c instanceof w)return Kt(e,t,u,c);{let p=c.head[0];if(p instanceof ht){let h=c.tail,m=c.head[1].byte_offset;return new $(new Ve(E(u),S,h,m+1))}else if(p instanceof _t){let h=c.tail;if(h instanceof w)return R(e(h),b=>{let P=b[0],v=b[1];return xt(nn,v,(L,I)=>{let M=L.byte_offset;return new $(new Ve(E(u),new g(P),I,M+1))})});if(h.head[0]instanceof ht){let m=c.head[1].byte_offset,b=h.head,P=h.tail,v=h.head[1].byte_offset;if(t instanceof g){let L=t[0],I=L(new C(m,m+1)),M=new Ve(E(u),new g(I),P,v+1);return new $(M)}else return Ze(d(b,P))}else return R(e(h),b=>{let P=b[0],v=b[1];return xt(nn,v,(L,I)=>{let M=L.byte_offset;return new $(new Ve(E(u),new g(P),I,M+1))})})}else return Kt(e,t,u,c)}}else{let c=l,p=a.head[1];return new y(new A(c,p))}}});if(o.head[0]instanceof ht&&!(n instanceof w)){let i=o.tail,f=o.head[1].byte_offset;return new $(new Ve(E(n),S,i,f+1))}else return R(e(r),i=>{let f=i[0],a=i[1],u=d(f,n);if(a instanceof w)return new y(W);{let l=a.head[0];if(l instanceof ht){let c=a.tail,p=a.head[1].byte_offset;return new $(new Ve(E(u),S,c,p+1))}else if(l instanceof N){let c=a.tail;if(c instanceof w)return Kt(e,t,u,c);{let p=c.head[0];if(p instanceof ht){let h=c.tail,m=c.head[1].byte_offset;return new $(new Ve(E(u),S,h,m+1))}else if(p instanceof _t){let h=c.tail;if(h instanceof w)return R(e(h),b=>{let P=b[0],v=b[1];return xt(nn,v,(L,I)=>{let M=L.byte_offset;return new $(new Ve(E(u),new g(P),I,M+1))})});if(h.head[0]instanceof ht){let m=c.head[1].byte_offset,b=h.head,P=h.tail,v=h.head[1].byte_offset;if(t instanceof g){let L=t[0],I=L(new C(m,m+1)),M=new Ve(E(u),new g(I),P,v+1);return new $(M)}else return Ze(d(b,P))}else return R(e(h),b=>{let P=b[0],v=b[1];return xt(nn,v,(L,I)=>{let M=L.byte_offset;return new $(new Ve(E(u),new g(P),I,M+1))})})}else return Kt(e,t,u,c)}}else{let c=l,p=a.head[1];return new y(new A(c,p))}}})}else if(s instanceof _t){let o=r.tail;if(o instanceof w)return R(e(o),f=>{let a=f[0],u=f[1];return xt(nn,u,(l,c)=>{let p=l.byte_offset;return new $(new Ve(E(n),new g(a),c,p+1))})});if(o.head[0]instanceof ht){let i=r.head[1].byte_offset,f=o.head,a=o.tail,u=o.head[1].byte_offset;if(t instanceof g){let l=t[0],c=l(new C(i,i+1)),p=new Ve(E(n),new g(c),a,u+1);return new $(p)}else return Ze(d(f,a))}else return R(e(o),f=>{let a=f[0],u=f[1];return xt(nn,u,(l,c)=>{let p=l.byte_offset;return new $(new Ve(E(n),new g(a),c,p+1))})})}else return R(e(r),o=>{let i=o[0],f=o[1],a=d(i,n);if(f instanceof w)return new y(W);{let u=f.head[0];if(u instanceof ht){let l=f.tail,c=f.head[1].byte_offset;return new $(new Ve(E(a),S,l,c+1))}else if(u instanceof N){let l=f.tail;if(l instanceof w)return Kt(e,t,a,l);{let c=l.head[0];if(c instanceof ht){let p=l.tail,h=l.head[1].byte_offset;return new $(new Ve(E(a),S,p,h+1))}else if(c instanceof _t){let p=l.tail;if(p instanceof w)return R(e(p),m=>{let b=m[0],P=m[1];return xt(nn,P,(v,L)=>{let I=v.byte_offset;return new $(new Ve(E(a),new g(b),L,I+1))})});if(p.head[0]instanceof ht){let h=l.head[1].byte_offset,m=p.head,b=p.tail,P=p.head[1].byte_offset;if(t instanceof g){let v=t[0],L=v(new C(h,h+1)),I=new Ve(E(a),new g(L),b,P+1);return new $(I)}else return Ze(d(m,b))}else return R(e(p),m=>{let b=m[0],P=m[1];return xt(nn,P,(v,L)=>{let I=v.byte_offset;return new $(new Ve(E(a),new g(b),L,I+1))})})}else return Kt(e,t,a,l)}}else{let l=u,c=f.head[1];return new y(new A(l,c))}}})}}function Ox(e,t,n){return new Yr(e.imports,e.custom_types,e.type_aliases,e.constants,d(new Zs(E(t),n),e.functions))}function K5(e,t,n){for(;;){let r=e,s=t,o=n;if(r instanceof g)if(s instanceof w){let i=r[0];return[S,d(i,x),o]}else{if(o instanceof w)throw Un("panic",Vl,"glance",1185,"handle_operator","parser bug, expression not full reduced",{});{let i=o.tail;if(i instanceof w)throw Un("panic",Vl,"glance",1185,"handle_operator","parser bug, expression not full reduced",{});{let f=r[0],a=s.head,u=s.tail,l=o.head,c=i.head,p=i.tail;if(W5(a)>=W5(f)){let m=new C(c.location.start,l.location.end),b=new Ci(m,a,c,l),P=d(b,p);e=new g(f),t=u,n=P}else return[S,d(f,d(a,u)),o]}}}else if(s instanceof w){if(o instanceof w)return[S,s,o];if(o.tail instanceof w){let i=o.head;return[new g(i),s,o]}else throw Un("panic",Vl,"glance",1185,"handle_operator","parser bug, expression not full reduced",{})}else{if(o instanceof w)throw Un("panic",Vl,"glance",1185,"handle_operator","parser bug, expression not full reduced",{});{let i=o.tail;if(i instanceof w)throw Un("panic",Vl,"glance",1185,"handle_operator","parser bug, expression not full reduced",{});{let f=s.head,a=s.tail,u=o.head,l=i.head,c=i.tail,p=d(new Ci(new C(l.location.start,u.location.end),f,l,u),c);e=S,t=a,n=p}}}}}function Dx(e){return e instanceof Ko?new $(Rx):e instanceof bn?new $(vx):e instanceof Jo?new $(Cx):e instanceof Ds?new $(Lx):e instanceof Zo?new $(_x):e instanceof Xo?new $(bx):e instanceof Yo?new $(mx):e instanceof Qo?new $(gx):e instanceof ei?new $(Mx):e instanceof ti?new $(Tx):e instanceof ni?new $(Ex):e instanceof ri?new $(Sx):e instanceof si?new $(Ix):e instanceof oi?new $(wx):e instanceof ii?new $(yx):e instanceof li?new $(xx):e instanceof ai?new $(kx):e instanceof In?new $(Ax):e instanceof fi?new $(dx):e instanceof ui?new $(hx):e instanceof pi?new $($x):e instanceof $i?new $(px):e instanceof di?new $(Px):new y(void 0)}function Fx(e){if(e instanceof w)return new y(void 0);{let t=e.tail,n=e.head[0];return X(Dx(n),r=>[r,t])}}function me(e,t){if(e instanceof w)return R(t(e),n=>{let r=n[0],s=n[1];return new $([new Xr(r),s])});{let n=e.tail;if(n instanceof w)return R(t(e),r=>{let s=r[0],o=r[1];return new $([new Xr(s),o])});{let r=e.head[0];if(r instanceof D&&n.head[0]instanceof tn){let s=e.head[1],o=n.tail,i=n.head[1],f=r[0];if(o instanceof w)return R(t(o),a=>{let u=a[0],l=a[1];return new $([new eo(f,new C(s.byte_offset,i.byte_offset+1),u),l])});{let a=o.head[0];return a instanceof V?new $([new to(f,new C(s.byte_offset,i.byte_offset+1)),o]):a instanceof N?new $([new to(f,new C(s.byte_offset,i.byte_offset+1)),o]):R(t(o),u=>{let l=u[0],c=u[1];return new $([new eo(f,new C(s.byte_offset,i.byte_offset+1),l),c])})}}else return R(t(e),s=>{let o=s[0],i=s[1];return new $([new Xr(o),i])})}}}function ee(e,t){return e+an(t)}function le(e,t){return new C(e,e+an(t))}function ct(e,t,n,r){if(t instanceof w)return new y(W);{let s=t.head[0];if($t(s,r)){let o=t.tail,i=t.head[1].byte_offset;return new $([E(e),ee(i,zl(s)),o])}else return R(n(t),o=>{let i=o[0],f=o[1];if(f instanceof w)return new y(W);{let a=f.head[0];if(a instanceof N){let u=f.tail;return ct(d(i,e),u,n,r)}else{let u=a;if($t(u,r)){let l=f.tail,c=f.head[1].byte_offset,p=ee(c,zl(u));return new $([E(d(i,e)),p,l])}else{let l=a,c=f.head[1];return new y(new A(l,c))}}}})}}function r_(e,t,n){return R((()=>{if(n instanceof w)return new y(W);{let r=n.head[0];if(r instanceof D){let s=n.tail;if(s instanceof w){let o=r[0];if(o==="bytes"){let i=s;return new $([gi,i])}else if(o==="binary"){let i=s;return new $([gi,i])}else if(o==="int"){let i=s;return new $([l$,i])}else if(o==="float"){let i=s;return new $([a$,i])}else if(o==="bits"){let i=s;return new $([bi,i])}else if(o==="bit_string"){let i=s;return new $([bi,i])}else if(o==="utf8"){let i=s;return new $([c$,i])}else if(o==="utf16"){let i=s;return new $([f$,i])}else if(o==="utf32"){let i=s;return new $([u$,i])}else if(o==="utf8_codepoint"){let i=s;return new $([p$,i])}else if(o==="utf16_codepoint"){let i=s;return new $([$$,i])}else if(o==="utf32_codepoint"){let i=s;return new $([d$,i])}else if(o==="signed"){let i=s;return new $([h$,i])}else if(o==="unsigned"){let i=s;return new $([_$,i])}else if(o==="big"){let i=s;return new $([m$,i])}else if(o==="little"){let i=s;return new $([w$,i])}else if(o==="native"){let i=s;return new $([x$,i])}else{let i=r,f=n.head[1];return new y(new A(i,f))}}else if(s.head[0]instanceof tt){let o=r[0];if(o==="size"){let i=s.tail;return R(e(i),f=>{let a=f[0],u=f[1];return xt(kt,u,(l,c)=>new $([new W$(a),c]))})}else if(o==="unit"){let i=s.tail;if(i instanceof w){let f=r,a=n.head[1];return new y(new A(f,a))}else{let f=i.tail;if(f instanceof w){let a=r,u=n.head[1];return new y(new A(a,u))}else{let a=i.head[0];if(a instanceof de&&f.head[0]instanceof V){let u=n.head[1],l=f.tail,c=a[0],p=vn(c);if(p instanceof $){let h=p[0];return new $([new J$(h),l])}else return new y(new A(new de(c),u))}else{let u=r,l=n.head[1];return new y(new A(u,l))}}}}else if(o==="bytes"){let i=s;return new $([gi,i])}else if(o==="binary"){let i=s;return new $([gi,i])}else if(o==="int"){let i=s;return new $([l$,i])}else if(o==="float"){let i=s;return new $([a$,i])}else if(o==="bits"){let i=s;return new $([bi,i])}else if(o==="bit_string"){let i=s;return new $([bi,i])}else if(o==="utf8"){let i=s;return new $([c$,i])}else if(o==="utf16"){let i=s;return new $([f$,i])}else if(o==="utf32"){let i=s;return new $([u$,i])}else if(o==="utf8_codepoint"){let i=s;return new $([p$,i])}else if(o==="utf16_codepoint"){let i=s;return new $([$$,i])}else if(o==="utf32_codepoint"){let i=s;return new $([d$,i])}else if(o==="signed"){let i=s;return new $([h$,i])}else if(o==="unsigned"){let i=s;return new $([_$,i])}else if(o==="big"){let i=s;return new $([m$,i])}else if(o==="little"){let i=s;return new $([w$,i])}else if(o==="native"){let i=s;return new $([x$,i])}else{let i=r,f=n.head[1];return new y(new A(i,f))}}else{let o=r[0];if(o==="bytes"){let i=s;return new $([gi,i])}else if(o==="binary"){let i=s;return new $([gi,i])}else if(o==="int"){let i=s;return new $([l$,i])}else if(o==="float"){let i=s;return new $([a$,i])}else if(o==="bits"){let i=s;return new $([bi,i])}else if(o==="bit_string"){let i=s;return new $([bi,i])}else if(o==="utf8"){let i=s;return new $([c$,i])}else if(o==="utf16"){let i=s;return new $([f$,i])}else if(o==="utf32"){let i=s;return new $([u$,i])}else if(o==="utf8_codepoint"){let i=s;return new $([p$,i])}else if(o==="utf16_codepoint"){let i=s;return new $([$$,i])}else if(o==="utf32_codepoint"){let i=s;return new $([d$,i])}else if(o==="signed"){let i=s;return new $([h$,i])}else if(o==="unsigned"){let i=s;return new $([_$,i])}else if(o==="big"){let i=s;return new $([m$,i])}else if(o==="little"){let i=s;return new $([w$,i])}else if(o==="native"){let i=s;return new $([x$,i])}else{let i=r,f=n.head[1];return new y(new A(i,f))}}}else if(r instanceof de){let s=n.tail,o=n.head[1],i=r[0],f=vn(i);if(f instanceof $){let a=f[0];return new $([new K$(a),s])}else return new y(new A(new de(i),o))}else{let s=r,o=n.head[1];return new y(new A(s,o))}}})(),r=>{let s=r[0],o=r[1],i=d(s,t);if(o instanceof w)return new $([E(i),o]);if(o.head[0]instanceof bn){let f=o.tail;return r_(e,i,f)}else return new $([E(i),o])})}function jx(e,t){if(t instanceof w)return new $([x,t]);if(t.head[0]instanceof tn){let n=t.tail;return r_(e,x,n)}else return new $([x,t])}function ki(e,t){return R(e(t),n=>{let r=n[0],s=n[1],o=jx(e,s);return R(o,i=>{let f=i[0],a=i[1];return new $([[r,f],a])})})}function ea(e,t,n,r){return R(n(t),s=>{let o=s[0],i=s[1],f=d(o,e);if(i instanceof w)return new $([E(f),i]);{let a=i.head[0];if($t(a,r)){let u=i.tail;return ea(f,u,n,r)}else return new $([E(f),i])}})}function At(e,t){if(t instanceof w)return R(me(t,Fn),r=>{let s=r[0],o=r[1],i=d(s,e);if(o instanceof w)return new y(W);{let f=o.head[0];if(f instanceof V){let a=o.tail,u=o.head[1].byte_offset;return new $(new Bt(i,!1,u+1,a))}else if(f instanceof N){let a=o.tail;if(a instanceof w)return At(i,a);{let u=a.tail;if(u instanceof w)return At(i,a);if(a.head[0]instanceof _t&&u.head[0]instanceof V){let l=u.tail,c=u.head[1].byte_offset;return new $(new Bt(i,!0,c+1,l))}else return At(i,a)}}else{let a=f,u=o.head[1];return new y(new A(a,u))}}});{let n=t.head[0];if(n instanceof V){let r=t.tail,s=t.head[1].byte_offset;return new $(new Bt(e,!1,s+1,r))}else if(n instanceof _t){let r=t.tail;if(r instanceof w)return R(me(t,Fn),o=>{let i=o[0],f=o[1],a=d(i,e);if(f instanceof w)return new y(W);{let u=f.head[0];if(u instanceof V){let l=f.tail,c=f.head[1].byte_offset;return new $(new Bt(a,!1,c+1,l))}else if(u instanceof N){let l=f.tail;if(l instanceof w)return At(a,l);{let c=l.tail;if(c instanceof w)return At(a,l);if(l.head[0]instanceof _t&&c.head[0]instanceof V){let p=c.tail,h=c.head[1].byte_offset;return new $(new Bt(a,!0,h+1,p))}else return At(a,l)}}else{let l=u,c=f.head[1];return new y(new A(l,c))}}});{let s=r.tail;if(s instanceof w)if(r.head[0]instanceof V){let o=s,i=r.head[1].byte_offset;return new $(new Bt(e,!0,i+1,o))}else return R(me(t,Fn),i=>{let f=i[0],a=i[1],u=d(f,e);if(a instanceof w)return new y(W);{let l=a.head[0];if(l instanceof V){let c=a.tail,p=a.head[1].byte_offset;return new $(new Bt(u,!1,p+1,c))}else if(l instanceof N){let c=a.tail;if(c instanceof w)return At(u,c);{let p=c.tail;if(p instanceof w)return At(u,c);if(c.head[0]instanceof _t&&p.head[0]instanceof V){let h=p.tail,m=p.head[1].byte_offset;return new $(new Bt(u,!0,m+1,h))}else return At(u,c)}}else{let c=l,p=a.head[1];return new y(new A(c,p))}}});else{let o=r.head[0];if(o instanceof V){let i=s,f=r.head[1].byte_offset;return new $(new Bt(e,!0,f+1,i))}else if(o instanceof N&&s.head[0]instanceof V){let i=s.tail,f=s.head[1].byte_offset;return new $(new Bt(e,!0,f+1,i))}else return R(me(t,Fn),f=>{let a=f[0],u=f[1],l=d(a,e);if(u instanceof w)return new y(W);{let c=u.head[0];if(c instanceof V){let p=u.tail,h=u.head[1].byte_offset;return new $(new Bt(l,!1,h+1,p))}else if(c instanceof N){let p=u.tail;if(p instanceof w)return At(l,p);{let h=p.tail;if(h instanceof w)return At(l,p);if(p.head[0]instanceof _t&&h.head[0]instanceof V){let m=h.tail,b=h.head[1].byte_offset;return new $(new Bt(l,!0,b+1,m))}else return At(l,p)}}else{let p=c,h=u.head[1];return new y(new A(p,h))}}})}}}else return R(me(t,Fn),s=>{let o=s[0],i=s[1],f=d(o,e);if(i instanceof w)return new y(W);{let a=i.head[0];if(a instanceof V){let u=i.tail,l=i.head[1].byte_offset;return new $(new Bt(f,!1,l+1,u))}else if(a instanceof N){let u=i.tail;if(u instanceof w)return At(f,u);{let l=u.tail;if(l instanceof w)return At(f,u);if(u.head[0]instanceof _t&&l.head[0]instanceof V){let c=l.tail,p=l.head[1].byte_offset;return new $(new Bt(f,!0,p+1,c))}else return At(f,u)}}else{let u=a,l=i.head[1];return new y(new A(u,l))}}})}}function J5(e,t,n,r,s){if(n instanceof w){let o=new C(r,ee(s,t)),i=new Js(o,e,t,x,!1);return new $([i,n])}else if(n.head[0]instanceof tt){let o=n.tail,i=At(x,o);return R(i,f=>{let a=f.fields,u=f.spread,l=f.end,c=f.remaining_tokens,p=E(a),h=new Js(new C(r,l),e,t,p,u);return new $([h,c])})}else{let o=new C(r,ee(s,t)),i=new Js(o,e,t,x,!1);return new $([i,n])}}function Fn(e){return R((()=>{if(e instanceof w)return new y(W);{let t=e.head[0];if(t instanceof D){let n=e.tail;if(n instanceof w){let r=n,s=e.head[1].byte_offset,o=t[0];return new $([new Ir(le(s,o),o),r])}else{let r=n.tail;if(r instanceof w){let s=n,o=e.head[1].byte_offset,i=t[0];return new $([new Ir(le(o,i),i),s])}else if(n.head[0]instanceof sr){let s=r.head[0];if(s instanceof Z){let o=e.head[1].byte_offset,i=t[0],f=r.tail,a=r.head[1].byte_offset,u=s[0];return J5(new g(i),u,f,o,a)}else{let o=n,i=e.head[1].byte_offset,f=t[0];return new $([new Ir(le(i,f),f),o])}}else{let s=n,o=e.head[1].byte_offset,i=t[0];return new $([new Ir(le(o,i),i),s])}}}else if(t instanceof Z){let n=e.tail,r=e.head[1].byte_offset,s=t[0];return J5(S,s,n,r,r)}else if(t instanceof lt){let n=e.tail,r=e.head[1].byte_offset,s=t[0];return new $([new Ys(new C(r,ee(r,s)+1),s),n])}else if(t instanceof de){let n=e.tail,r=e.head[1].byte_offset,s=t[0];return new $([new Jl(le(r,s),s),n])}else if(t instanceof Ct){let n=e.tail,r=e.head[1].byte_offset,s=t[0];return new $([new T$(le(r,s),s),n])}else if(t instanceof gn){let n=e.tail;if(n instanceof w){let r=n,s=e.head[1].byte_offset,o=t[0];return new $([new sn(new C(s,ee(s,o)+2),o),r])}else{let r=n.tail;if(r instanceof w){let s=n,o=e.head[1].byte_offset,i=t[0];return new $([new sn(new C(o,ee(o,i)+2),i),s])}else{let s=r.tail;if(s instanceof w)if(n.head[0]instanceof In){let o=r.head[0];if(o instanceof D){let i=e.head[1].byte_offset,f=t[0],a=s,u=r.head[1].byte_offset,l=o[0],c=new C(i,ee(u,l)),p=new Dn(c,f,S,new Ot(l));return new $([p,a])}else if(o instanceof lt){let i=e.head[1].byte_offset,f=t[0],a=s,u=r.head[1].byte_offset,l=o[0],c=new C(i,ee(u,l)+1),p=new Dn(c,f,S,new Pn(l));return new $([p,a])}else{let i=n,f=e.head[1].byte_offset,a=t[0];return new $([new sn(new C(f,ee(f,a)+2),a),i])}}else{let o=n,i=e.head[1].byte_offset,f=t[0];return new $([new sn(new C(i,ee(i,f)+2),f),o])}else{let o=s.tail;if(o instanceof w)if(n.head[0]instanceof In){let i=r.head[0];if(i instanceof D){let f=e.head[1].byte_offset,a=t[0],u=s,l=r.head[1].byte_offset,c=i[0],p=new C(f,ee(l,c)),h=new Dn(p,a,S,new Ot(c));return new $([h,u])}else if(i instanceof lt){let f=e.head[1].byte_offset,a=t[0],u=s,l=r.head[1].byte_offset,c=i[0],p=new C(f,ee(l,c)+1),h=new Dn(p,a,S,new Pn(c));return new $([h,u])}else{let f=n,a=e.head[1].byte_offset,u=t[0];return new $([new sn(new C(a,ee(a,u)+2),u),f])}}else{let i=n,f=e.head[1].byte_offset,a=t[0];return new $([new sn(new C(f,ee(f,a)+2),a),i])}else{let i=n.head[0];if(i instanceof bt){let f=r.head[0];if(f instanceof D&&s.head[0]instanceof In){let a=o.head[0];if(a instanceof D){let u=e.head[1].byte_offset,l=t[0],c=o.tail,p=o.head[1].byte_offset,h=f[0],m=a[0],b=new C(u,ee(p,m)),P=new Dn(b,l,new g(new Ot(h)),new Ot(m));return new $([P,c])}else if(a instanceof lt){let u=e.head[1].byte_offset,l=t[0],c=o.tail,p=o.head[1].byte_offset,h=f[0],m=a[0],b=new C(u,ee(p,m)+1),P=new Dn(b,l,new g(new Ot(h)),new Pn(m));return new $([P,c])}else{let u=n,l=e.head[1].byte_offset,c=t[0];return new $([new sn(new C(l,ee(l,c)+2),c),u])}}else if(f instanceof lt&&s.head[0]instanceof In){let a=o.head[0];if(a instanceof D){let u=e.head[1].byte_offset,l=t[0],c=o.tail,p=o.head[1].byte_offset,h=f[0],m=a[0],b=new C(u,ee(p,m)),P=new Dn(b,l,new g(new Pn(h)),new Ot(m));return new $([P,c])}else{let u=n,l=e.head[1].byte_offset,c=t[0];return new $([new sn(new C(l,ee(l,c)+2),c),u])}}else{let a=n,u=e.head[1].byte_offset,l=t[0];return new $([new sn(new C(u,ee(u,l)+2),l),a])}}else if(i instanceof In){let f=r.head[0];if(f instanceof D){let a=e.head[1].byte_offset,u=t[0],l=s,c=r.head[1].byte_offset,p=f[0],h=new C(a,ee(c,p)),m=new Dn(h,u,S,new Ot(p));return new $([m,l])}else if(f instanceof lt){let a=e.head[1].byte_offset,u=t[0],l=s,c=r.head[1].byte_offset,p=f[0],h=new C(a,ee(c,p)+1),m=new Dn(h,u,S,new Pn(p));return new $([m,l])}else{let a=n,u=e.head[1].byte_offset,l=t[0];return new $([new sn(new C(u,ee(u,l)+2),l),a])}}else{let f=n,a=e.head[1].byte_offset,u=t[0];return new $([new sn(new C(a,ee(a,u)+2),u),f])}}}}}}else if(t instanceof Ln){let n=e.tail,r=e.head[1].byte_offset,s=Kt(Fn,new g(o=>new Ys(o,"")),x,n);return X(s,o=>{let i=o.values,f=o.spread,a=o.remaining_tokens,u=o.end;return[new Zl(new C(r,u),i,f),a]})}else if(t instanceof Mn){let n=e.tail;if(n instanceof w){let r=t,s=e.head[1];return new y(new A(r,s))}else if(n.head[0]instanceof tt){let r=e.head[1].byte_offset,s=n.tail,o=ct(x,s,Fn,kt);return R(o,i=>{let f=i[0],a=i[1],u=i[2];return new $([new v$(new C(r,a),f),u])})}else{let r=t,s=e.head[1];return new y(new A(r,s))}}else if(t instanceof An){let n=e.tail,r=e.head[1].byte_offset,o=ct(x,n,i=>ki(Fn,i),Rr);return R(o,i=>{let f=i[0],a=i[1],u=i[2];return new $([new C$(new C(r,a),f),u])})}else{let n=t,r=e.head[1];return new y(new A(n,r))}}})(),t=>{let n=t[0],r=t[1];if(r instanceof w)return new $([n,r]);{let s=r.tail;if(s instanceof w)return new $([n,r]);if(r.head[0]instanceof bt){let o=s.head[0];if(o instanceof D){let i=s.tail,f=s.head[1].byte_offset,a=o[0],u=new C(n.location.start,ee(f,a)),l=new E$(u,n,a);return new $([l,i])}else return new $([n,r])}else return new $([n,r])}})}function b$(e,t,n,r,s){return R((()=>{if(n instanceof w){let o=s+an(e);return new $([x,o,n])}else if(n.head[0]instanceof tt){let o=n.tail;return ct(x,o,jn,kt)}else{let o=s+an(e);return new $([x,o,n])}})(),o=>{let i=o[0],f=o[1],a=o[2],u=new i0(new C(r,f),e,t,i);return new $([u,a])})}function Nx(e,t){let n=ct(x,t,jn,kt);return R(n,r=>{let s=r[0],o=r[1],i=r[2],f=new C(e,o);return new $([new l0(f,s),i])})}function qx(e,t){let n=ct(x,t,jn,kt);return R(n,r=>{let s=r[0],o=r[2];return xt(Ul,o,(i,f)=>R(jn(f),a=>{let u=a[0],l=a[1],c=new C(e,u.location.end);return new $([new a0(c,s,u),l])}))})}function jn(e){if(e instanceof w)return new y(W);{let t=e.tail;if(t instanceof w){let n=e.head[0];if(n instanceof D){let r=t,s=e.head[1].byte_offset,o=n[0],i=new Ri(le(s,o),o);return new $([i,r])}else if(n instanceof Z){let r=t,s=e.head[1].byte_offset,o=n[0];return b$(o,S,r,s,s)}else if(n instanceof lt){let r=t,s=e.head[1].byte_offset,o=n[0],i=new cf(new C(s,ee(s,o)+1),o);return new $([i,r])}else{let r=n,s=e.head[1];return new y(new A(r,s))}}else{let n=e.head[0];if(n instanceof D){let r=t.tail;if(r instanceof w){let s=t,o=e.head[1].byte_offset,i=n[0],f=new Ri(le(o,i),i);return new $([f,s])}else if(t.head[0]instanceof sr){let s=r.head[0];if(s instanceof Z){let o=e.head[1].byte_offset,i=n[0],f=r.tail,a=r.head[1].byte_offset,u=s[0];return b$(u,new g(i),f,o,a)}else{let o=t,i=e.head[1].byte_offset,f=n[0],a=new Ri(le(i,f),f);return new $([a,o])}}else{let s=t,o=e.head[1].byte_offset,i=n[0],f=new Ri(le(o,i),i);return new $([f,s])}}else if(n instanceof Z){let r=t,s=e.head[1].byte_offset,o=n[0];return b$(o,S,r,s,s)}else if(n instanceof lt){let r=t,s=e.head[1].byte_offset,o=n[0],i=new cf(new C(s,ee(s,o)+1),o);return new $([i,r])}else if(n instanceof Qt&&t.head[0]instanceof tt){let r=e.head[1].byte_offset,s=t.tail;return qx(r,s)}else if(n instanceof Mn&&t.head[0]instanceof tt){let r=e.head[1].byte_offset,s=t.tail;return Nx(r,s)}else{let r=n,s=e.head[1];return new y(new A(r,s))}}}}function s_(e,t){if(t instanceof w)return new $([S,e,t]);if(t.head[0]instanceof _i){let n=t.tail;return R(jn(n),r=>{let s=r[0],o=r[1];return new $([new g(s),s.location.end,o])})}else return new $([S,e,t])}function ta(e){if(e instanceof w)return new $([S,e]);if(e.head[0]instanceof tn){let t=e.tail;return X(jn(t),n=>{let r=n[0],s=n[1];return[new g(r),s]})}else return new $([S,e])}function Ux(e){return R((()=>{if(e instanceof w)return new y(W);{let t=e.head[0];if(t instanceof D){let n=e.tail,r=t[0];return new $([new Ot(r),n])}else if(t instanceof lt){let n=e.tail,r=t[0];return new $([new Pn(r),n])}else{let n=t,r=e.head[1];return new y(new A(n,r))}}})(),t=>{let n=t[0],r=t[1];return R(ta(r),s=>{let o=s[0],i=s[1];return new $([new X$(n,o),i])})})}function Z5(e){return R(Fn(e),t=>{let n=t[0],r=t[1];return R(ta(r),s=>{let o=s[0],i=s[1];return new $([new R$(n,o),i])})})}function Bn(e,t,n,r,s){if(s instanceof w)return new y(W);if(s.head[0]instanceof V){let o=s.tail,i=s.head[1].byte_offset,f=new C(t.location.start,i+1),a=new yn(f,e,t,n,E(r));return ue(a,o)}else return R(me(s,j),o=>{let i=o[0],f=o[1],a=d(i,r);if(f instanceof w)return new y(W);{let u=f.head[0];if(u instanceof V){let l=f.tail,c=f.head[1].byte_offset,p=new C(t.location.start,c+1),h=new yn(p,e,t,n,E(a));return ue(h,l)}else if(u instanceof N){let l=f.tail;return Bn(e,t,n,a,l)}else{let l=u,c=f.head[1];return new y(new A(l,c))}}})}function Je(e,t,n){if(n instanceof w)return new y(W);{let r=n.head[0];if(r instanceof D){let s=n.tail;if(s instanceof w)return R(me(n,j),o=>{let i=o[0],f=o[1],a=d(i,e);if(f instanceof w)return new y(W);{let u=f.head[0];if(u instanceof V){let l=f.tail,c=f.head[1].byte_offset,p=new C(t.location.start,c+1),h=new _e(p,t,E(a));return ue(h,l)}else if(u instanceof N){let l=f.tail;return Je(a,t,l)}else{let l=u,c=f.head[1];return new y(new A(l,c))}}});{let o=s.tail;if(o instanceof w)return R(me(n,j),i=>{let f=i[0],a=i[1],u=d(f,e);if(a instanceof w)return new y(W);{let l=a.head[0];if(l instanceof V){let c=a.tail,p=a.head[1].byte_offset,h=new C(t.location.start,p+1),m=new _e(h,t,E(u));return ue(m,c)}else if(l instanceof N){let c=a.tail;return Je(u,t,c)}else{let c=l,p=a.head[1];return new y(new A(c,p))}}});{let i=o.tail;if(i instanceof w)if(s.head[0]instanceof tn){let f=o.head[0];if(f instanceof lt&&f[0]===""){let a=r[0],u=i;return Bn(new g(a),t,E(e),x,u)}else return R(me(n,j),a=>{let u=a[0],l=a[1],c=d(u,e);if(l instanceof w)return new y(W);{let p=l.head[0];if(p instanceof V){let h=l.tail,m=l.head[1].byte_offset,b=new C(t.location.start,m+1),P=new _e(b,t,E(c));return ue(P,h)}else if(p instanceof N){let h=l.tail;return Je(c,t,h)}else{let h=p,m=l.head[1];return new y(new A(h,m))}}})}else return R(me(n,j),f=>{let a=f[0],u=f[1],l=d(a,e);if(u instanceof w)return new y(W);{let c=u.head[0];if(c instanceof V){let p=u.tail,h=u.head[1].byte_offset,m=new C(t.location.start,h+1),b=new _e(m,t,E(l));return ue(b,p)}else if(c instanceof N){let p=u.tail;return Je(l,t,p)}else{let p=c,h=u.head[1];return new y(new A(p,h))}}});else{let f=i.tail;if(f instanceof w)if(s.head[0]instanceof tn){let a=o.head[0];if(a instanceof lt){let u=i.head[0];if(u instanceof V)if(a[0]===""){let l=r[0],c=f,p=i.head[1].byte_offset,h=new C(t.location.start,p+1),m=new yn(h,new g(l),t,E(e),x);return ue(m,c)}else return R(me(n,j),l=>{let c=l[0],p=l[1],h=d(c,e);if(p instanceof w)return new y(W);{let m=p.head[0];if(m instanceof V){let b=p.tail,P=p.head[1].byte_offset,v=new C(t.location.start,P+1),L=new _e(v,t,E(h));return ue(L,b)}else if(m instanceof N){let b=p.tail;return Je(h,t,b)}else{let b=m,P=p.head[1];return new y(new A(b,P))}}});else if(u instanceof N)if(a[0]===""){let l=r[0],c=f;return Bn(new g(l),t,E(e),x,c)}else return R(me(n,j),l=>{let c=l[0],p=l[1],h=d(c,e);if(p instanceof w)return new y(W);{let m=p.head[0];if(m instanceof V){let b=p.tail,P=p.head[1].byte_offset,v=new C(t.location.start,P+1),L=new _e(v,t,E(h));return ue(L,b)}else if(m instanceof N){let b=p.tail;return Je(h,t,b)}else{let b=m,P=p.head[1];return new y(new A(b,P))}}});else if(a[0]===""){let l=r[0],c=i;return Bn(new g(l),t,E(e),x,c)}else return R(me(n,j),l=>{let c=l[0],p=l[1],h=d(c,e);if(p instanceof w)return new y(W);{let m=p.head[0];if(m instanceof V){let b=p.tail,P=p.head[1].byte_offset,v=new C(t.location.start,P+1),L=new _e(v,t,E(h));return ue(L,b)}else if(m instanceof N){let b=p.tail;return Je(h,t,b)}else{let b=m,P=p.head[1];return new y(new A(b,P))}}})}else return R(me(n,j),u=>{let l=u[0],c=u[1],p=d(l,e);if(c instanceof w)return new y(W);{let h=c.head[0];if(h instanceof V){let m=c.tail,b=c.head[1].byte_offset,P=new C(t.location.start,b+1),v=new _e(P,t,E(p));return ue(v,m)}else if(h instanceof N){let m=c.tail;return Je(p,t,m)}else{let m=h,b=c.head[1];return new y(new A(m,b))}}})}else return R(me(n,j),a=>{let u=a[0],l=a[1],c=d(u,e);if(l instanceof w)return new y(W);{let p=l.head[0];if(p instanceof V){let h=l.tail,m=l.head[1].byte_offset,b=new C(t.location.start,m+1),P=new _e(b,t,E(c));return ue(P,h)}else if(p instanceof N){let h=l.tail;return Je(c,t,h)}else{let h=p,m=l.head[1];return new y(new A(h,m))}}});else if(s.head[0]instanceof tn){let a=o.head[0];if(a instanceof lt){let u=i.head[0];if(u instanceof V)if(a[0]===""){let l=r[0],c=f,p=i.head[1].byte_offset,h=new C(t.location.start,p+1),m=new yn(h,new g(l),t,E(e),x);return ue(m,c)}else return R(me(n,j),l=>{let c=l[0],p=l[1],h=d(c,e);if(p instanceof w)return new y(W);{let m=p.head[0];if(m instanceof V){let b=p.tail,P=p.head[1].byte_offset,v=new C(t.location.start,P+1),L=new _e(v,t,E(h));return ue(L,b)}else if(m instanceof N){let b=p.tail;return Je(h,t,b)}else{let b=m,P=p.head[1];return new y(new A(b,P))}}});else if(u instanceof N)if(f.head[0]instanceof V)if(a[0]===""){let l=r[0],c=f.tail,p=f.head[1].byte_offset,h=new C(t.location.start,p+1),m=new yn(h,new g(l),t,E(e),x);return ue(m,c)}else return R(me(n,j),l=>{let c=l[0],p=l[1],h=d(c,e);if(p instanceof w)return new y(W);{let m=p.head[0];if(m instanceof V){let b=p.tail,P=p.head[1].byte_offset,v=new C(t.location.start,P+1),L=new _e(v,t,E(h));return ue(L,b)}else if(m instanceof N){let b=p.tail;return Je(h,t,b)}else{let b=m,P=p.head[1];return new y(new A(b,P))}}});else if(a[0]===""){let l=r[0],c=f;return Bn(new g(l),t,E(e),x,c)}else return R(me(n,j),l=>{let c=l[0],p=l[1],h=d(c,e);if(p instanceof w)return new y(W);{let m=p.head[0];if(m instanceof V){let b=p.tail,P=p.head[1].byte_offset,v=new C(t.location.start,P+1),L=new _e(v,t,E(h));return ue(L,b)}else if(m instanceof N){let b=p.tail;return Je(h,t,b)}else{let b=m,P=p.head[1];return new y(new A(b,P))}}});else if(a[0]===""){let l=r[0],c=i;return Bn(new g(l),t,E(e),x,c)}else return R(me(n,j),l=>{let c=l[0],p=l[1],h=d(c,e);if(p instanceof w)return new y(W);{let m=p.head[0];if(m instanceof V){let b=p.tail,P=p.head[1].byte_offset,v=new C(t.location.start,P+1),L=new _e(v,t,E(h));return ue(L,b)}else if(m instanceof N){let b=p.tail;return Je(h,t,b)}else{let b=m,P=p.head[1];return new y(new A(b,P))}}})}else return R(me(n,j),u=>{let l=u[0],c=u[1],p=d(l,e);if(c instanceof w)return new y(W);{let h=c.head[0];if(h instanceof V){let m=c.tail,b=c.head[1].byte_offset,P=new C(t.location.start,b+1),v=new _e(P,t,E(p));return ue(v,m)}else if(h instanceof N){let m=c.tail;return Je(p,t,m)}else{let m=h,b=c.head[1];return new y(new A(m,b))}}})}else return R(me(n,j),a=>{let u=a[0],l=a[1],c=d(u,e);if(l instanceof w)return new y(W);{let p=l.head[0];if(p instanceof V){let h=l.tail,m=l.head[1].byte_offset,b=new C(t.location.start,m+1),P=new _e(b,t,E(c));return ue(P,h)}else if(p instanceof N){let h=l.tail;return Je(c,t,h)}else{let h=p,m=l.head[1];return new y(new A(h,m))}}})}}}}else if(r instanceof lt){let s=n.tail;if(s instanceof w)if(r[0]===""){let o=s;return Bn(S,t,E(e),x,o)}else return R(me(n,j),o=>{let i=o[0],f=o[1],a=d(i,e);if(f instanceof w)return new y(W);{let u=f.head[0];if(u instanceof V){let l=f.tail,c=f.head[1].byte_offset,p=new C(t.location.start,c+1),h=new _e(p,t,E(a));return ue(h,l)}else if(u instanceof N){let l=f.tail;return Je(a,t,l)}else{let l=u,c=f.head[1];return new y(new A(l,c))}}});else{let o=s.tail;if(o instanceof w){let i=s.head[0];if(i instanceof V)if(r[0]===""){let f=o,a=s.head[1].byte_offset,u=new C(t.location.start,a+1),l=new yn(u,S,t,E(e),x);return ue(l,f)}else return R(me(n,j),f=>{let a=f[0],u=f[1],l=d(a,e);if(u instanceof w)return new y(W);{let c=u.head[0];if(c instanceof V){let p=u.tail,h=u.head[1].byte_offset,m=new C(t.location.start,h+1),b=new _e(m,t,E(l));return ue(b,p)}else if(c instanceof N){let p=u.tail;return Je(l,t,p)}else{let p=c,h=u.head[1];return new y(new A(p,h))}}});else if(i instanceof N)if(r[0]===""){let f=o;return Bn(S,t,E(e),x,f)}else return R(me(n,j),f=>{let a=f[0],u=f[1],l=d(a,e);if(u instanceof w)return new y(W);{let c=u.head[0];if(c instanceof V){let p=u.tail,h=u.head[1].byte_offset,m=new C(t.location.start,h+1),b=new _e(m,t,E(l));return ue(b,p)}else if(c instanceof N){let p=u.tail;return Je(l,t,p)}else{let p=c,h=u.head[1];return new y(new A(p,h))}}});else if(r[0]===""){let f=s;return Bn(S,t,E(e),x,f)}else return R(me(n,j),f=>{let a=f[0],u=f[1],l=d(a,e);if(u instanceof w)return new y(W);{let c=u.head[0];if(c instanceof V){let p=u.tail,h=u.head[1].byte_offset,m=new C(t.location.start,h+1),b=new _e(m,t,E(l));return ue(b,p)}else if(c instanceof N){let p=u.tail;return Je(l,t,p)}else{let p=c,h=u.head[1];return new y(new A(p,h))}}})}else{let i=s.head[0];if(i instanceof V)if(r[0]===""){let f=o,a=s.head[1].byte_offset,u=new C(t.location.start,a+1),l=new yn(u,S,t,E(e),x);return ue(l,f)}else return R(me(n,j),f=>{let a=f[0],u=f[1],l=d(a,e);if(u instanceof w)return new y(W);{let c=u.head[0];if(c instanceof V){let p=u.tail,h=u.head[1].byte_offset,m=new C(t.location.start,h+1),b=new _e(m,t,E(l));return ue(b,p)}else if(c instanceof N){let p=u.tail;return Je(l,t,p)}else{let p=c,h=u.head[1];return new y(new A(p,h))}}});else if(i instanceof N)if(o.head[0]instanceof V)if(r[0]===""){let f=o.tail,a=o.head[1].byte_offset,u=new C(t.location.start,a+1),l=new yn(u,S,t,E(e),x);return ue(l,f)}else return R(me(n,j),f=>{let a=f[0],u=f[1],l=d(a,e);if(u instanceof w)return new y(W);{let c=u.head[0];if(c instanceof V){let p=u.tail,h=u.head[1].byte_offset,m=new C(t.location.start,h+1),b=new _e(m,t,E(l));return ue(b,p)}else if(c instanceof N){let p=u.tail;return Je(l,t,p)}else{let p=c,h=u.head[1];return new y(new A(p,h))}}});else if(r[0]===""){let f=o;return Bn(S,t,E(e),x,f)}else return R(me(n,j),f=>{let a=f[0],u=f[1],l=d(a,e);if(u instanceof w)return new y(W);{let c=u.head[0];if(c instanceof V){let p=u.tail,h=u.head[1].byte_offset,m=new C(t.location.start,h+1),b=new _e(m,t,E(l));return ue(b,p)}else if(c instanceof N){let p=u.tail;return Je(l,t,p)}else{let p=c,h=u.head[1];return new y(new A(p,h))}}});else if(r[0]===""){let f=s;return Bn(S,t,E(e),x,f)}else return R(me(n,j),f=>{let a=f[0],u=f[1],l=d(a,e);if(u instanceof w)return new y(W);{let c=u.head[0];if(c instanceof V){let p=u.tail,h=u.head[1].byte_offset,m=new C(t.location.start,h+1),b=new _e(m,t,E(l));return ue(b,p)}else if(c instanceof N){let p=u.tail;return Je(l,t,p)}else{let p=c,h=u.head[1];return new y(new A(p,h))}}})}}}else if(r instanceof V){let s=n.tail,o=n.head[1].byte_offset,i=new C(t.location.start,o+1),f=new _e(i,t,E(e));return ue(f,s)}else return R(me(n,j),s=>{let o=s[0],i=s[1],f=d(o,e);if(i instanceof w)return new y(W);{let a=i.head[0];if(a instanceof V){let u=i.tail,l=i.head[1].byte_offset,c=new C(t.location.start,l+1),p=new _e(c,t,E(f));return ue(p,u)}else if(a instanceof N){let u=i.tail;return Je(f,t,u)}else{let u=a,l=i.head[1];return new y(new A(u,l))}}})}}function ue(e,t){for(;;){let n=e,r=t;if(r instanceof w)return new $([n,r]);{let s=r.tail;if(s instanceof w)return r.head[0]instanceof tt?Je(x,n,s):new $([n,r]);{let o=r.head[0];if(o instanceof tt)return Je(x,n,s);if(o instanceof sr){let i=s.head[0];if(i instanceof D){let f=s.tail,a=s.head[1].byte_offset,u=i[0],l=new C(n.location.start,ee(a,u));e=new Ei(l,n,u),t=f}else if(i instanceof Z){let f=s.tail,a=s.head[1].byte_offset,u=i[0],l=new C(n.location.start,ee(a,u));e=new Ei(l,n,u),t=f}else if(i instanceof de){let f=s.tail,a=i,u=s.head[1],l=i[0],c=vn(l);if(c instanceof $){let p=c[0],h=ee(u.byte_offset,l),m=new C(n.location.start,h);e=new S$(m,n,p),t=f}else return new y(new A(a,u))}else return new $([n,r])}else return new $([n,r])}}}}function ar(e,t,n,r){if(e instanceof w){let s=le(n,r),o=t(s,S);return new $([new g(o),e])}else if(e.head[0]instanceof bt){let s=e.tail;return R(j(s),o=>{let i=o[0],f=o[1],a=new C(n,i.location.end),u=t(a,new g(i));return new $([new g(u),f])})}else{let s=le(n,r),o=t(s,S);return new $([new g(o),e])}}function zx(e){if(e instanceof w)return new $([S,e]);if(e.head[0]instanceof Vo){let t=e.tail;return R(j(t),n=>{let r=n[0],s=n[1];return new $([new g(r),s])})}else return new $([S,e])}function Vx(e){let n=ea(x,e,r=>ea(x,r,Fn,wi),qc);return R(n,r=>{let s=r[0],o=r[1];return R(zx(o),i=>{let f=i[0],a=i[1];return xt(Ul,a,(u,l)=>X(j(l),c=>{let p=c[0],h=c[1];return[new L$(s,f,p),h]}))})})}function f0(e,t){return R(Vx(t),n=>{let r=n[0],s=n[1],o=d(r,e);if(s instanceof w)return f0(o,s);if(s.head[0]instanceof dt){let i=s.tail,f=s.head[1].byte_offset;return new $([E(o),i,f+1])}else return f0(o,s)})}function o_(e,t){return R(j(t),n=>{let r=n[0],s=n[1],o=d(r,e);if(s instanceof w)return new $([E(o),s]);if(s.head[0]instanceof N){let i=s.tail;return o_(o,i)}else return new $([E(o),s])})}function Gl(e,t){return R(o_(x,e),n=>{let r=n[0],s=n[1];return xt(Nl,s,(o,i)=>R(f0(x,i),f=>{let a=f[0],u=f[1],l=f[2];return new $([new g(new Yl(new C(t,l),r,a)),u])}))})}function Hl(e,t){return xt(jl,e,(n,r)=>{let s=ct(x,r,Ux,kt);return R(s,o=>{let i=o[0],f=o[2];return R(s_(0,f),a=>{let u=a[0],l=a[2];return xt(Nl,l,(c,p)=>R(Lr(x,p),h=>{let m=h[0],b=h[1],P=h[2];return new $([new g(new Xl(new C(t,b),i,u,m)),P])}))})})})}function Gx(e){if(e instanceof w)return new y(W);{let t=e.tail;if(t instanceof w){let n=e.head[0],r=e.head[1];return new y(new A(n,r))}else{let n=e.head[0];if(n instanceof D&&t.head[0]instanceof tn){let r=t.tail,s=n[0];if(r instanceof w)return R(j(r),o=>{let i=o[0],f=o[1];return new $([new Pi(s,new g(i)),f])});{let o=r.head[0];return o instanceof V?new $([new Pi(s,S),r]):o instanceof N?new $([new Pi(s,S),r]):R(j(r),i=>{let f=i[0],a=i[1];return new $([new Pi(s,new g(f)),a])})}}else{let r=n,s=e.head[1];return new y(new A(r,s))}}}}function Xc(e,t,n,r){return R(j(n),s=>{let o=s[0],i=s[1];if(i instanceof w)return new $([S,i]);{let f=i.head[0];if(f instanceof V){let a=i.tail,u=i.head[1].byte_offset,l=new C(r,u+1),c=new Qc(l,e,t,o,x);return new $([new g(c),a])}else if(f instanceof N){let a=i.tail,u=ct(x,a,Gx,kt);return R(u,l=>{let c=l[0],p=l[1],h=l[2],m=new C(r,p),b=new Qc(m,e,t,o,c);return new $([new g(b),h])})}else return new $([S,i])}})}function On(e,t){return R((()=>{if(e instanceof w)return new $([S,e]);{let n=e.tail;if(n instanceof w){let r=e.head[0];if(r instanceof D){let s=n,o=e.head[1].byte_offset,i=r[0],f=le(o,i);return new $([new g(new vt(f,i)),s])}else if(r instanceof Z){let s=n,o=e.head[1].byte_offset,i=r[0];return new $([new g(new vt(le(o,i),i)),s])}else if(r instanceof de){let s=n,o=e.head[1].byte_offset,i=r[0],f=le(o,i);return new $([new g(new vr(f,i)),s])}else if(r instanceof Ct){let s=n,o=e.head[1].byte_offset,i=r[0],f=le(o,i);return new $([new g(new Er(f,i)),s])}else if(r instanceof gn){let s=n,o=e.head[1].byte_offset,i=r[0],f=new C(o,ee(o,i)+2);return new $([new g(new qs(f,i)),s])}else if(r instanceof Qn){let s=n,o=e.head[1].byte_offset;return Gl(s,o)}else if(r instanceof er){let s=n,o=e.head[1].byte_offset,i;if(t instanceof Zr)i=X(j(s),a=>{let u=a[0],l=a[1];return[new C(o,u.location.end),new g(u),l]});else{let a=le(o,"echo");i=new $([a,S,s])}return R(i,a=>{let u=a[0],l=a[1],c=a[2];if(c instanceof w)return new $([new g(new St(u,l,S)),c]);if(c.head[0]instanceof bt){let p=c.tail;return X(j(p),h=>{let m=h[0],b=h[1],P=new C(u.start,m.location.end);return[new g(new St(P,l,new g(m))),b]})}else return new $([new g(new St(u,l,S)),c])})}else if(r instanceof Qt){let s=n,o=e.head[1].byte_offset;return Hl(s,o)}else if(r instanceof tr){let s=n,o=e.head[1].byte_offset;return ar(s,(i,f)=>new Vs(i,f),o,"panic")}else if(r instanceof nr){let s=n,o=e.head[1].byte_offset;return ar(s,(i,f)=>new Gs(i,f),o,"todo")}else if(r instanceof en){let s=n,o=e.head[1].byte_offset;return X(Lr(x,s),i=>{let f=i[0],a=i[1],u=i[2];return[new g(new Cr(new C(o,a),f)),u]})}else if(r instanceof Ln){let s=n,o=e.head[1].byte_offset,i=Kt(j,S,x,s);return X(i,f=>{let a=f.values,u=f.spread,l=f.remaining_tokens,c=f.end;return[new g(new Sr(new C(o,c),a,u)),l]})}else if(r instanceof bn){let s=n,o=e.head[1].byte_offset,i=On(s,kn);return R(i,f=>{let a=f[0],u=f[1];if(a instanceof g){let l=a[0],c=new C(o,l.location.end);return new $([new g(new Us(c,l)),u])}else return Ze(u)})}else if(r instanceof rr){let s=n,o=e.head[1].byte_offset,i=On(s,kn);return R(i,f=>{let a=f[0],u=f[1];if(a instanceof g){let l=a[0],c=new C(o,l.location.end);return new $([new g(new zs(c,l)),u])}else return Ze(u)})}else if(r instanceof An){let s=n,o=e.head[1].byte_offset,f=ct(x,s,a=>ki(j,a),Rr);return X(f,a=>{let u=a[0],l=a[1],c=a[2];return[new g(new Hs(new C(o,l),u)),c]})}else return new $([S,e])}else{let r=n.tail;if(r instanceof w){let s=e.head[0];if(s instanceof D){let o=n,i=e.head[1].byte_offset,f=s[0],a=le(i,f);return new $([new g(new vt(a,f)),o])}else if(s instanceof Z){let o=n,i=e.head[1].byte_offset,f=s[0];return new $([new g(new vt(le(i,f),f)),o])}else if(s instanceof de){let o=n,i=e.head[1].byte_offset,f=s[0],a=le(i,f);return new $([new g(new vr(a,f)),o])}else if(s instanceof Ct){let o=n,i=e.head[1].byte_offset,f=s[0],a=le(i,f);return new $([new g(new Er(a,f)),o])}else if(s instanceof gn){let o=n,i=e.head[1].byte_offset,f=s[0],a=new C(i,ee(i,f)+2);return new $([new g(new qs(a,f)),o])}else if(s instanceof Qn){let o=n,i=e.head[1].byte_offset;return Gl(o,i)}else if(s instanceof er){let o=n,i=e.head[1].byte_offset,f;if(t instanceof Zr)f=X(j(o),u=>{let l=u[0],c=u[1];return[new C(i,l.location.end),new g(l),c]});else{let u=le(i,"echo");f=new $([u,S,o])}return R(f,u=>{let l=u[0],c=u[1],p=u[2];if(p instanceof w)return new $([new g(new St(l,c,S)),p]);if(p.head[0]instanceof bt){let h=p.tail;return X(j(h),m=>{let b=m[0],P=m[1],v=new C(l.start,b.location.end);return[new g(new St(v,c,new g(b))),P]})}else return new $([new g(new St(l,c,S)),p])})}else if(s instanceof Qt){let o=n,i=e.head[1].byte_offset;return Hl(o,i)}else if(s instanceof tr){let o=n,i=e.head[1].byte_offset;return ar(o,(f,a)=>new Vs(f,a),i,"panic")}else if(s instanceof nr){let o=n,i=e.head[1].byte_offset;return ar(o,(f,a)=>new Gs(f,a),i,"todo")}else if(s instanceof en){let o=n,i=e.head[1].byte_offset;return X(Lr(x,o),f=>{let a=f[0],u=f[1],l=f[2];return[new g(new Cr(new C(i,u),a)),l]})}else if(s instanceof Ln){let o=n,i=e.head[1].byte_offset,f=Kt(j,S,x,o);return X(f,a=>{let u=a.values,l=a.spread,c=a.remaining_tokens,p=a.end;return[new g(new Sr(new C(i,p),u,l)),c]})}else if(s instanceof bn){let o=n,i=e.head[1].byte_offset,f=On(o,kn);return R(f,a=>{let u=a[0],l=a[1];if(u instanceof g){let c=u[0],p=new C(i,c.location.end);return new $([new g(new Us(p,c)),l])}else return Ze(l)})}else if(s instanceof Mn&&n.head[0]instanceof tt){let o=e.head[1].byte_offset,f=ct(x,r,j,kt);return X(f,a=>{let u=a[0],l=a[1],c=a[2];return[new g(new yi(new C(o,l),u)),c]})}else if(s instanceof rr){let o=n,i=e.head[1].byte_offset,f=On(o,kn);return R(f,a=>{let u=a[0],l=a[1];if(u instanceof g){let c=u[0],p=new C(i,c.location.end);return new $([new g(new zs(p,c)),l])}else return Ze(l)})}else if(s instanceof An){let o=n,i=e.head[1].byte_offset,a=ct(x,o,u=>ki(j,u),Rr);return X(a,u=>{let l=u[0],c=u[1],p=u[2];return[new g(new Hs(new C(i,c),l)),p]})}else return new $([S,e])}else{let s=r.tail;if(s instanceof w){let o=e.head[0];if(o instanceof D){let i=n,f=e.head[1].byte_offset,a=o[0],u=le(f,a);return new $([new g(new vt(u,a)),i])}else if(o instanceof Z)if(n.head[0]instanceof tt&&r.head[0]instanceof _t){let i=e.head[1].byte_offset,f=s,a=o[0];return Xc(S,a,f,i)}else{let i=n,f=e.head[1].byte_offset,a=o[0];return new $([new g(new vt(le(f,a),a)),i])}else if(o instanceof de){let i=n,f=e.head[1].byte_offset,a=o[0],u=le(f,a);return new $([new g(new vr(u,a)),i])}else if(o instanceof Ct){let i=n,f=e.head[1].byte_offset,a=o[0],u=le(f,a);return new $([new g(new Er(u,a)),i])}else if(o instanceof gn){let i=n,f=e.head[1].byte_offset,a=o[0],u=new C(f,ee(f,a)+2);return new $([new g(new qs(u,a)),i])}else if(o instanceof Qn){let i=n,f=e.head[1].byte_offset;return Gl(i,f)}else if(o instanceof er){let i=n,f=e.head[1].byte_offset,a;if(t instanceof Zr)a=X(j(i),l=>{let c=l[0],p=l[1];return[new C(f,c.location.end),new g(c),p]});else{let l=le(f,"echo");a=new $([l,S,i])}return R(a,l=>{let c=l[0],p=l[1],h=l[2];if(h instanceof w)return new $([new g(new St(c,p,S)),h]);if(h.head[0]instanceof bt){let m=h.tail;return X(j(m),b=>{let P=b[0],v=b[1],L=new C(c.start,P.location.end);return[new g(new St(L,p,new g(P))),v]})}else return new $([new g(new St(c,p,S)),h])})}else if(o instanceof Qt){let i=n,f=e.head[1].byte_offset;return Hl(i,f)}else if(o instanceof tr){let i=n,f=e.head[1].byte_offset;return ar(i,(a,u)=>new Vs(a,u),f,"panic")}else if(o instanceof nr){let i=n,f=e.head[1].byte_offset;return ar(i,(a,u)=>new Gs(a,u),f,"todo")}else if(o instanceof en){let i=n,f=e.head[1].byte_offset;return X(Lr(x,i),a=>{let u=a[0],l=a[1],c=a[2];return[new g(new Cr(new C(f,l),u)),c]})}else if(o instanceof Ln){let i=n,f=e.head[1].byte_offset,a=Kt(j,S,x,i);return X(a,u=>{let l=u.values,c=u.spread,p=u.remaining_tokens,h=u.end;return[new g(new Sr(new C(f,h),l,c)),p]})}else if(o instanceof bn){let i=n,f=e.head[1].byte_offset,a=On(i,kn);return R(a,u=>{let l=u[0],c=u[1];if(l instanceof g){let p=l[0],h=new C(f,p.location.end);return new $([new g(new Us(h,p)),c])}else return Ze(c)})}else if(o instanceof Mn&&n.head[0]instanceof tt){let i=e.head[1].byte_offset,a=ct(x,r,j,kt);return X(a,u=>{let l=u[0],c=u[1],p=u[2];return[new g(new yi(new C(i,c),l)),p]})}else if(o instanceof rr){let i=n,f=e.head[1].byte_offset,a=On(i,kn);return R(a,u=>{let l=u[0],c=u[1];if(l instanceof g){let p=l[0],h=new C(f,p.location.end);return new $([new g(new zs(h,p)),c])}else return Ze(c)})}else if(o instanceof An){let i=n,f=e.head[1].byte_offset,u=ct(x,i,l=>ki(j,l),Rr);return X(u,l=>{let c=l[0],p=l[1],h=l[2];return[new g(new Hs(new C(f,p),c)),h]})}else return new $([S,e])}else{let o=s.tail;if(o instanceof w){let i=e.head[0];if(i instanceof D){let f=n,a=e.head[1].byte_offset,u=i[0],l=le(a,u);return new $([new g(new vt(l,u)),f])}else if(i instanceof Z)if(n.head[0]instanceof tt&&r.head[0]instanceof _t){let f=e.head[1].byte_offset,a=s,u=i[0];return Xc(S,u,a,f)}else{let f=n,a=e.head[1].byte_offset,u=i[0];return new $([new g(new vt(le(a,u),u)),f])}else if(i instanceof de){let f=n,a=e.head[1].byte_offset,u=i[0],l=le(a,u);return new $([new g(new vr(l,u)),f])}else if(i instanceof Ct){let f=n,a=e.head[1].byte_offset,u=i[0],l=le(a,u);return new $([new g(new Er(l,u)),f])}else if(i instanceof gn){let f=n,a=e.head[1].byte_offset,u=i[0],l=new C(a,ee(a,u)+2);return new $([new g(new qs(l,u)),f])}else if(i instanceof Qn){let f=n,a=e.head[1].byte_offset;return Gl(f,a)}else if(i instanceof er){let f=n,a=e.head[1].byte_offset,u;if(t instanceof Zr)u=X(j(f),c=>{let p=c[0],h=c[1];return[new C(a,p.location.end),new g(p),h]});else{let c=le(a,"echo");u=new $([c,S,f])}return R(u,c=>{let p=c[0],h=c[1],m=c[2];if(m instanceof w)return new $([new g(new St(p,h,S)),m]);if(m.head[0]instanceof bt){let b=m.tail;return X(j(b),P=>{let v=P[0],L=P[1],I=new C(p.start,v.location.end);return[new g(new St(I,h,new g(v))),L]})}else return new $([new g(new St(p,h,S)),m])})}else if(i instanceof Qt){let f=n,a=e.head[1].byte_offset;return Hl(f,a)}else if(i instanceof tr){let f=n,a=e.head[1].byte_offset;return ar(f,(u,l)=>new Vs(u,l),a,"panic")}else if(i instanceof nr){let f=n,a=e.head[1].byte_offset;return ar(f,(u,l)=>new Gs(u,l),a,"todo")}else if(i instanceof en){let f=n,a=e.head[1].byte_offset;return X(Lr(x,f),u=>{let l=u[0],c=u[1],p=u[2];return[new g(new Cr(new C(a,c),l)),p]})}else if(i instanceof Ln){let f=n,a=e.head[1].byte_offset,u=Kt(j,S,x,f);return X(u,l=>{let c=l.values,p=l.spread,h=l.remaining_tokens,m=l.end;return[new g(new Sr(new C(a,m),c,p)),h]})}else if(i instanceof bn){let f=n,a=e.head[1].byte_offset,u=On(f,kn);return R(u,l=>{let c=l[0],p=l[1];if(c instanceof g){let h=c[0],m=new C(a,h.location.end);return new $([new g(new Us(m,h)),p])}else return Ze(p)})}else if(i instanceof Mn&&n.head[0]instanceof tt){let f=e.head[1].byte_offset,u=ct(x,r,j,kt);return X(u,l=>{let c=l[0],p=l[1],h=l[2];return[new g(new yi(new C(f,p),c)),h]})}else if(i instanceof rr){let f=n,a=e.head[1].byte_offset,u=On(f,kn);return R(u,l=>{let c=l[0],p=l[1];if(c instanceof g){let h=c[0],m=new C(a,h.location.end);return new $([new g(new zs(m,h)),p])}else return Ze(p)})}else if(i instanceof An){let f=n,a=e.head[1].byte_offset,l=ct(x,f,c=>ki(j,c),Rr);return X(l,c=>{let p=c[0],h=c[1],m=c[2];return[new g(new Hs(new C(a,h),p)),m]})}else return new $([S,e])}else{let i=e.head[0];if(i instanceof D)if(n.head[0]instanceof sr){let f=r.head[0];if(f instanceof Z&&s.head[0]instanceof tt&&o.head[0]instanceof _t){let a=e.head[1].byte_offset,u=o.tail,l=i[0],c=f[0];return Xc(new g(l),c,u,a)}else{let a=n,u=e.head[1].byte_offset,l=i[0],c=le(u,l);return new $([new g(new vt(c,l)),a])}}else{let f=n,a=e.head[1].byte_offset,u=i[0],l=le(a,u);return new $([new g(new vt(l,u)),f])}else if(i instanceof Z)if(n.head[0]instanceof tt&&r.head[0]instanceof _t){let f=e.head[1].byte_offset,a=s,u=i[0];return Xc(S,u,a,f)}else{let f=n,a=e.head[1].byte_offset,u=i[0];return new $([new g(new vt(le(a,u),u)),f])}else if(i instanceof de){let f=n,a=e.head[1].byte_offset,u=i[0],l=le(a,u);return new $([new g(new vr(l,u)),f])}else if(i instanceof Ct){let f=n,a=e.head[1].byte_offset,u=i[0],l=le(a,u);return new $([new g(new Er(l,u)),f])}else if(i instanceof gn){let f=n,a=e.head[1].byte_offset,u=i[0],l=new C(a,ee(a,u)+2);return new $([new g(new qs(l,u)),f])}else if(i instanceof Qn){let f=n,a=e.head[1].byte_offset;return Gl(f,a)}else if(i instanceof er){let f=n,a=e.head[1].byte_offset,u;if(t instanceof Zr)u=X(j(f),c=>{let p=c[0],h=c[1];return[new C(a,p.location.end),new g(p),h]});else{let c=le(a,"echo");u=new $([c,S,f])}return R(u,c=>{let p=c[0],h=c[1],m=c[2];if(m instanceof w)return new $([new g(new St(p,h,S)),m]);if(m.head[0]instanceof bt){let b=m.tail;return X(j(b),P=>{let v=P[0],L=P[1],I=new C(p.start,v.location.end);return[new g(new St(I,h,new g(v))),L]})}else return new $([new g(new St(p,h,S)),m])})}else if(i instanceof Qt){let f=n,a=e.head[1].byte_offset;return Hl(f,a)}else if(i instanceof tr){let f=n,a=e.head[1].byte_offset;return ar(f,(u,l)=>new Vs(u,l),a,"panic")}else if(i instanceof nr){let f=n,a=e.head[1].byte_offset;return ar(f,(u,l)=>new Gs(u,l),a,"todo")}else if(i instanceof en){let f=n,a=e.head[1].byte_offset;return X(Lr(x,f),u=>{let l=u[0],c=u[1],p=u[2];return[new g(new Cr(new C(a,c),l)),p]})}else if(i instanceof Ln){let f=n,a=e.head[1].byte_offset,u=Kt(j,S,x,f);return X(u,l=>{let c=l.values,p=l.spread,h=l.remaining_tokens,m=l.end;return[new g(new Sr(new C(a,m),c,p)),h]})}else if(i instanceof bn){let f=n,a=e.head[1].byte_offset,u=On(f,kn);return R(u,l=>{let c=l[0],p=l[1];if(c instanceof g){let h=c[0],m=new C(a,h.location.end);return new $([new g(new Us(m,h)),p])}else return Ze(p)})}else if(i instanceof Mn&&n.head[0]instanceof tt){let f=e.head[1].byte_offset,u=ct(x,r,j,kt);return X(u,l=>{let c=l[0],p=l[1],h=l[2];return[new g(new yi(new C(f,p),c)),h]})}else if(i instanceof rr){let f=n,a=e.head[1].byte_offset,u=On(f,kn);return R(u,l=>{let c=l[0],p=l[1];if(c instanceof g){let h=c[0],m=new C(a,h.location.end);return new $([new g(new zs(m,h)),p])}else return Ze(p)})}else if(i instanceof An){let f=n,a=e.head[1].byte_offset,l=ct(x,f,c=>ki(j,c),Rr);return X(l,c=>{let p=c[0],h=c[1],m=c[2];return[new g(new Hs(new C(a,h),p)),m]})}else return new $([S,e])}}}}}})(),n=>{let r=n[0],s=n[1];if(r instanceof g){let o=r[0],i=ue(o,s);if(i instanceof $){let f=i[0][0],a=i[0][1];return new $([new g(f),a])}else return i}else return new $([S,s])})}function i_(e,t,n,r){return R(On(e,r),s=>{let o=s[0],i=s[1];if(o instanceof g){let f=o[0],a=d(f,n),u=Fx(i);if(u instanceof $){let l=u[0][0],c=u[0][1],p=K5(new g(l),t,a),h=p[0];if(h instanceof g){let m=h[0];return new $([m,c])}else{let m=p[1],b=p[2];return i_(c,m,b,l instanceof Qs?Bx:kn)}}else{let l=K5(S,t,a)[0];if(l instanceof g){let c=l[0];return new $([c,i])}else return Ze(i)}}else return Ze(i)})}function j(e){return i_(e,x,x,kn)}function X5(e,t){return R(j(e),n=>{let r=n[0],s=n[1];if(s instanceof w){let o=new Ws(new C(t,r.location.end),r,S);return new $([o,s])}else if(s.head[0]instanceof bt){let o=s.tail,i=j(o);if(i instanceof $){let f=i[0][0],a=i[0][1],u=new Ws(new C(t,f.location.end),r,new g(f));return new $([u,a])}else return i}else{let o=new Ws(new C(t,r.location.end),r,S);return new $([o,s])}})}function Y5(e,t){return R(e instanceof w?ea(x,e,Z5,wi):e.head[0]instanceof hi?new $([x,e]):ea(x,e,Z5,wi),n=>{let r=n[0],s=n[1];return xt(Uc,s,(o,i)=>R(j(i),f=>{let a=f[0],u=f[1];return new $([new Xs(new C(t,a.location.end),r,a),u])}))})}function k$(e,t,n){return R(Fn(t),r=>{let s=r[0],o=r[1];return R(ta(o),i=>{let f=i[0],a=i[1];return xt(ql,a,(u,l)=>R(j(l),c=>{let p=c[0],h=c[1];return R((()=>{if(e instanceof vi)return new $([e,h,p.location.end]);if(h instanceof w)return new $([e,h,p.location.end]);if(e.message instanceof Jt&&h.head[0]instanceof bt){let m=h.tail;return X(j(m),b=>{let P=b[0],v=b[1];return[new Yc(new g(P)),v,P.location.end]})}else return new $([e,h,p.location.end])})(),m=>{let b=m[0],P=m[1],v=m[2],L=new Ti(new C(n,v),b,s,f,p);return new $([L,P])})}))})})}function Q5(e){if(e instanceof w)return R(j(e),n=>{let r=n[0],s=n[1];return new $([new Ks(r),s])});{let t=e.tail;if(t instanceof w){let n=e.head[0];if(n instanceof Jr){let r=t,s=e.head[1].byte_offset;return X5(r,s)}else if(n instanceof Bs){let r=t,s=e.head[1].byte_offset;return k$(H5,r,s)}else if(n instanceof Os){let r=t,s=e.head[1].byte_offset;return Y5(r,s)}else return R(j(e),s=>{let o=s[0],i=s[1];return new $([new Ks(o),i])})}else{let n=e.head[0];if(n instanceof Jr){let r=t,s=e.head[1].byte_offset;return X5(r,s)}else if(n instanceof Bs)if(t.head[0]instanceof Jr){let r=e.head[1].byte_offset,s=t.tail;return k$(new Yc(S),s,r)}else{let r=t,s=e.head[1].byte_offset;return k$(H5,r,s)}else if(n instanceof Os){let r=t,s=e.head[1].byte_offset;return Y5(r,s)}else return R(j(e),s=>{let o=s[0],i=s[1];return new $([new Ks(o),i])})}}}function Lr(e,t){if(t instanceof w)return R(Q5(t),n=>{let r=n[0],s=n[1];return Lr(d(r,e),s)});if(t.head[0]instanceof dt){let n=t.tail,r=t.head[1].byte_offset;return new $([E(e),r+1,n])}else return R(Q5(t),n=>{let r=n[0],s=n[1];return Lr(d(r,e),s)})}function Hx(e){return R((()=>{if(e instanceof w)return new y(W);{let t=e.tail;if(t instanceof w){let n=e.head[0];if(n instanceof D){let r=t,s=n[0];return new $([S,new Ot(s),r])}else if(n instanceof lt){let r=t,s=n[0];return new $([S,new Pn(s),r])}else{let r=n,s=e.head[1];return new y(new A(r,s))}}else{let n=e.head[0];if(n instanceof D){let r=t.head[0];if(r instanceof D){let s=t.tail,o=n[0],i=r[0];return new $([new g(o),new Ot(i),s])}else if(r instanceof lt){let s=t.tail,o=n[0],i=r[0];return new $([new g(o),new Pn(i),s])}else{let s=t,o=n[0];return new $([S,new Ot(o),s])}}else if(n instanceof lt){let r=t,s=n[0];return new $([S,new Pn(s),r])}else{let r=n,s=e.head[1];return new y(new A(r,s))}}}})(),t=>{let n=t[0],r=t[1],s=t[2];return R(ta(s),o=>{let i=o[0],f=o[1];return new $([new Y$(n,r,i),f])})})}function e_(e,t,n,r,s,o){return xt(jl,o,(i,f)=>{let a=ct(x,f,Hx,kt);return R(a,u=>{let l=u[0],c=u[1],p=u[2],h=s_(c,p);return R(h,m=>{let b=m[0],P=m[1],v=m[2];return R((()=>{if(v instanceof w)return new $([x,P,v]);if(v.head[0]instanceof en){let L=v.tail;return Lr(x,L)}else return new $([x,P,v])})(),L=>{let I=L[0],M=L[1],B=L[2],H=new C(s,M),te=new P$(H,r,n,l,b,I),ae=Ox(e,t,te);return new $([ae,B])})})})})}function Wx(e,t,n){return new Yr(e.imports,e.custom_types,e.type_aliases,d(new Zs(E(t),n),e.constants),e.functions)}function Kx(e,t){if(e instanceof w)return new y(W);{let n=e.head[0];if(n instanceof D){let r=e.tail,s=n[0];return t(s,r)}else{let r=n,s=e.head[1];return new y(new A(r,s))}}}function t_(e,t,n,r,s){return Kx(r,(o,i)=>R(ta(i),f=>{let a=f[0],u=f[1];return xt(ql,u,(l,c)=>R(j(c),p=>{let h=p[0],m=p[1],b=new e0(new C(s,h.location.end),o,n,a,h),P=Wx(e,t,b);return new $([P,m])}))}))}function u0(e,t,n){let r=new Qr(n.location,n.name,n.publicity,n.opaque_,n.parameters,E(n.variants));return new Yr(e.imports,d(new Zs(E(t),r),e.custom_types),e.type_aliases,e.constants,e.functions)}function Jx(e,t){return new Qr(e.location,e.name,e.publicity,e.opaque_,e.parameters,d(t,e.variants))}function n_(e){if(e instanceof w)return R(jn(e),n=>{let r=n[0],s=n[1];return new $([new Kl(r),s])});{let t=e.tail;if(t instanceof w)return R(jn(e),r=>{let s=r[0],o=r[1];return new $([new Kl(s),o])});{let n=e.head[0];if(n instanceof D&&t.head[0]instanceof tn){let r=t.tail,s=n[0];return R(jn(r),o=>{let i=o[0],f=o[1];return new $([new o0(i,s),f])})}else return R(jn(e),s=>{let o=s[0],i=s[1];return new $([new Kl(o),i])})}}}function l_(e,t){if(e instanceof w)return new y(W);{let n=e.head[0];if(n instanceof Z){let r=e.tail,s=e.head[1].byte_offset,o=n[0];return t(o,s,r)}else{let r=n,s=e.head[1];return new y(new A(r,s))}}}function a_(e){return R((()=>{if(e instanceof w)return new y(W);{let t=e.head[0];if(t instanceof D){let n=e.tail,r=t[0];return new $([r,n])}else{let n=t,r=e.head[1];return new y(new A(n,r))}}})(),t=>{let n=t[0],r=t[1];if(r instanceof w)return new $([new Wl(n,x),r]);if(r.head[0]instanceof tt){let s=r.tail,o=ct(x,s,j,kt);return R(o,i=>{let f=i[0],a=i[2];return new $([new Wl(n,f),a])})}else return new $([new Wl(n,x),r])})}function Zx(e,t){for(;;){let n=e,r=t;if(r instanceof w)return new $([E(n),r]);if(r.head[0]instanceof Fs){let s=r.tail,o=a_(s);if(o instanceof $){let i=o[0][0],f=o[0][1];e=d(i,n),t=f}else return o}else return new $([E(n),r])}}function Xx(e,t,n,r){for(;;){let s=e,o=t,i=n,f=r;if(i instanceof w)return new y(W);{let a=i.head[0];if($t(a,s)){let u=i.tail,l=i.head[1].byte_offset;return new $([o,ee(l,zl(a)),u])}else{let u=f(o,i);if(u instanceof $){let l=u[0][0],c=u[0][1];e=s,t=l,n=c,r=f}else return u}}}}function Yx(e,t){return Xx(Nc,e,t,(n,r)=>R(Zx(x,r),s=>{let o=s[0],i=s[1];return l_(i,(f,a,u)=>R((()=>{if(u instanceof w)return new $([x,0,u]);{let l=u.tail;if(l instanceof w)return u.head[0]instanceof tt?ct(x,l,n_,kt):new $([x,0,u]);if(u.head[0]instanceof tt)if(l.head[0]instanceof V){let c=l.tail,p=l.head[1].byte_offset;return new $([x,p,c])}else return ct(x,l,n_,kt);else return new $([x,0,u])}})(),l=>{let c=l[0],p=l[2],h=Jx(n,new s0(f,c,o));return new $([h,p])}))}))}function Qx(e,t,n,r,s,o,i,f){let a=new Qr(new C(0,0),n,s,o,r,x);return R(Yx(a,i),u=>{let l=u[0],c=u[1],p=u[2],h=new Qr(new C(f,c),l.name,l.publicity,l.opaque_,l.parameters,l.variants),m=u0(e,t,h);return new $([m,p])})}function eg(e,t,n){return new Yr(e.imports,e.custom_types,d(new Zs(E(t),n),e.type_aliases),e.constants,e.functions)}function tg(e,t,n,r,s,o,i){return R(jn(i),f=>{let a=f[0],u=f[1],l=new C(o,a.location.end),c=new r0(l,n,s,r,a),p=eg(e,t,c);return new $([p,u])})}function ng(e){if(e instanceof w)return new y(W);{let t=e.head[0];if(t instanceof D){let n=e.tail,r=t[0];return new $([r,n])}else{let n=t,r=e.head[1];return new y(new A(n,r))}}}function y$(e,t,n,r,s,o){return l_(s,(i,f,a)=>R((()=>{if(a instanceof w)return new $([x,ee(f,i),a]);if(a.head[0]instanceof tt){let u=a.tail;return ct(x,u,ng,kt)}else return new $([x,ee(f,i),a])})(),u=>{let l=u[0],c=u[1],p=u[2];if(p instanceof w){let h=new C(o,c),m=new Qr(h,i,n,r,l,x),b=u0(e,t,m);return new $([b,p])}else{let h=p.head[0];if(h instanceof en){let m=p.tail;return Qx(e,t,i,l,n,r,m,o)}else if(h instanceof ci){let m=p.tail;return tg(e,t,i,l,n,o,m)}else{let m=new C(o,c),b=new Qr(m,i,n,r,l,x),P=u0(e,t,b);return new $([P,p])}}}))}function rg(e,t){if(e instanceof w)return[S,t,e];{let n=e.tail;if(n instanceof w)return[S,t,e];if(e.head[0]instanceof bt){let r=n.head[0];if(r instanceof D){let s=n.tail,o=n.head[1].byte_offset,i=r[0];return[new g(new Ot(i)),ee(o,i),s]}else if(r instanceof lt){let s=n.tail,o=n.head[1].byte_offset,i=r[0];return[new g(new Pn(i)),ee(o,i)+1,s]}else return[S,t,e]}else return[S,t,e]}}function sg(e,t,n){for(;;){let r=e,s=t,o=n;if(o instanceof w)return new y(W);{let i=o.head[0];if(i instanceof D){let f=o.tail;if(f instanceof w){let a=i,u=o.head[1];return new y(new A(a,u))}else{let a=f.tail;if(a instanceof w){let u=f.head[0];if(u instanceof dt){let l=i[0],c=a,p=f.head[1].byte_offset,h=new Ke(l,S);return new $(new Tt(E(r),E(d(h,s)),p+1,c))}else if(u instanceof N){let l=i[0],c=a,p=new Ke(l,S);e=r,t=d(p,s),n=c}else{let l=i,c=o.head[1];return new y(new A(l,c))}}else{let u=a.tail;if(u instanceof w){let l=f.head[0];if(l instanceof dt){let c=i[0],p=a,h=f.head[1].byte_offset,m=new Ke(c,S);return new $(new Tt(E(r),E(d(m,s)),h+1,p))}else if(l instanceof N){let c=i[0],p=a,h=new Ke(c,S);e=r,t=d(h,s),n=p}else{let c=i,p=o.head[1];return new y(new A(c,p))}}else{let l=f.head[0];if(l instanceof bt){let c=a.head[0];if(c instanceof D){let p=u.head[0];if(p instanceof dt){let h=i[0],m=u.tail,b=c[0],P=u.head[1].byte_offset,v=new Ke(h,new g(b));return new $(new Tt(E(r),E(d(v,s)),P+1,m))}else if(p instanceof N){let h=i[0],m=u.tail,b=c[0],P=new Ke(h,new g(b));e=r,t=d(P,s),n=m}else{let h=i,m=o.head[1];return new y(new A(h,m))}}else{let p=i,h=o.head[1];return new y(new A(p,h))}}else if(l instanceof dt){let c=i[0],p=a,h=f.head[1].byte_offset,m=new Ke(c,S);return new $(new Tt(E(r),E(d(m,s)),h+1,p))}else if(l instanceof N){let c=i[0],p=a,h=new Ke(c,S);e=r,t=d(h,s),n=p}else{let c=i,p=o.head[1];return new y(new A(c,p))}}}}}else if(i instanceof Z){let f=o.tail;if(f instanceof w){let a=i,u=o.head[1];return new y(new A(a,u))}else{let a=f.tail;if(a instanceof w){let u=f.head[0];if(u instanceof dt){let l=i[0],c=a,p=f.head[1].byte_offset,h=new Ke(l,S);return new $(new Tt(E(r),E(d(h,s)),p+1,c))}else if(u instanceof N){let l=i[0],c=a,p=new Ke(l,S);e=r,t=d(p,s),n=c}else{let l=i,c=o.head[1];return new y(new A(l,c))}}else{let u=a.tail;if(u instanceof w){let l=f.head[0];if(l instanceof dt){let c=i[0],p=a,h=f.head[1].byte_offset,m=new Ke(c,S);return new $(new Tt(E(r),E(d(m,s)),h+1,p))}else if(l instanceof N){let c=i[0],p=a,h=new Ke(c,S);e=r,t=d(h,s),n=p}else{let c=i,p=o.head[1];return new y(new A(c,p))}}else{let l=f.head[0];if(l instanceof bt){let c=a.head[0];if(c instanceof Z){let p=u.head[0];if(p instanceof dt){let h=i[0],m=u.tail,b=c[0],P=u.head[1].byte_offset,v=new Ke(h,new g(b));return new $(new Tt(E(r),E(d(v,s)),P+1,m))}else if(p instanceof N){let h=i[0],m=u.tail,b=c[0],P=new Ke(h,new g(b));e=r,t=d(P,s),n=m}else{let h=i,m=o.head[1];return new y(new A(h,m))}}else{let p=i,h=o.head[1];return new y(new A(p,h))}}else if(l instanceof dt){let c=i[0],p=a,h=f.head[1].byte_offset,m=new Ke(c,S);return new $(new Tt(E(r),E(d(m,s)),h+1,p))}else if(l instanceof N){let c=i[0],p=a,h=new Ke(c,S);e=r,t=d(h,s),n=p}else{let c=i,p=o.head[1];return new y(new A(c,p))}}}}}else if(i instanceof Pr){let f=o.tail;if(f instanceof w){let a=i,u=o.head[1];return new y(new A(a,u))}else{let a=f.tail;if(a instanceof w){let u=i,l=o.head[1];return new y(new A(u,l))}else{let u=a.tail;if(u instanceof w){let l=f.head[0];if(l instanceof Z){let c=a.head[0];if(c instanceof dt){let p=u,h=l[0],m=a.head[1].byte_offset,b=new Ke(h,S);return new $(new Tt(E(d(b,r)),E(s),m+1,p))}else if(c instanceof N){let p=u,h=l[0],m=new Ke(h,S);e=d(m,r),t=s,n=p}else{let p=i,h=o.head[1];return new y(new A(p,h))}}else{let c=i,p=o.head[1];return new y(new A(c,p))}}else{let l=u.tail;if(l instanceof w){let c=f.head[0];if(c instanceof Z){let p=a.head[0];if(p instanceof dt){let h=u,m=c[0],b=a.head[1].byte_offset,P=new Ke(m,S);return new $(new Tt(E(d(P,r)),E(s),b+1,h))}else if(p instanceof N){let h=u,m=c[0],b=new Ke(m,S);e=d(b,r),t=s,n=h}else{let h=i,m=o.head[1];return new y(new A(h,m))}}else{let p=i,h=o.head[1];return new y(new A(p,h))}}else{let c=f.head[0];if(c instanceof Z){let p=a.head[0];if(p instanceof bt){let h=u.head[0];if(h instanceof Z){let m=l.head[0];if(m instanceof dt){let b=l.tail,P=c[0],v=h[0],L=l.head[1].byte_offset,I=new Ke(P,new g(v));return new $(new Tt(E(d(I,r)),E(s),L+1,b))}else if(m instanceof N){let b=l.tail,P=c[0],v=h[0],L=new Ke(P,new g(v));e=d(L,r),t=s,n=b}else{let b=i,P=o.head[1];return new y(new A(b,P))}}else{let m=i,b=o.head[1];return new y(new A(m,b))}}else if(p instanceof dt){let h=u,m=c[0],b=a.head[1].byte_offset,P=new Ke(m,S);return new $(new Tt(E(d(P,r)),E(s),b+1,h))}else if(p instanceof N){let h=u,m=c[0],b=new Ke(m,S);e=d(b,r),t=s,n=h}else{let h=i,m=o.head[1];return new y(new A(h,m))}}else{let p=i,h=o.head[1];return new y(new A(p,h))}}}}}}else if(i instanceof dt){let f=o.tail,a=o.head[1].byte_offset;return new $(new Tt(E(r),E(s),a+1,f))}else{let f=i,a=o.head[1];return new y(new A(f,a))}}}}function og(e,t){if(e instanceof w)return new $(new Tt(x,x,t,e));{let n=e.tail;if(n instanceof w)return new $(new Tt(x,x,t,e));if(e.head[0]instanceof sr&&n.head[0]instanceof en){let r=n.tail;return sg(x,x,r)}else return new $(new Tt(x,x,t,e))}}function ig(e,t,n){for(;;){let r=e,s=t,o=n;if(o instanceof w)return r===""?new y(W):new $([r,s,o]);{let i=o.tail;if(i instanceof w){let f=o.head[0];if(f instanceof D&&r===""){let a=i,u=o.head[1].byte_offset,l=f[0],c=u+an(l);e=l,t=c,n=a}else if(r===""){let a=f,u=o.head[1];return new y(new A(a,u))}else return new $([r,s,o])}else{let f=o.head[0];if(f instanceof D&&r===""){let a=i,u=f[0],c=o.head[1].byte_offset+an(u);e=u,t=c,n=a}else if(f instanceof Ds){let a=i.head[0];if(a instanceof D&&r!==""){let u=i.tail,l=i.head[1].byte_offset,c=a[0],p=l+an(c);e=r+"/"+c,t=p,n=u}else if(r===""){let u=f,l=o.head[1];return new y(new A(u,l))}else return new $([r,s,o])}else if(r===""){let a=f,u=o.head[1];return new y(new A(a,u))}else return new $([r,s,o])}}}}function lg(e,t,n,r){return R(ig("",0,n),s=>{let o=s[0],i=s[1],f=s[2];return R(og(f,i),a=>{let u=a.types,l=a.values,c=a.end,p=a.remaining_tokens,h=rg(p,c),m=h[0],b=h[1],P=h[2],v=new C(r,b),L=new Q$(v,o,m,u,l),I=new Zs(E(t),L),M=new Yr(d(I,e.imports),e.custom_types,e.type_aliases,e.constants,e.functions);return new $([M,P])})})}function cr(e,t,n){if(n instanceof w)return new $(e);{let r=n.head[0];if(r instanceof As){let s=n.tail,o=n.head[1].byte_offset,i=t_(e,t,g$,s,o);return R(i,f=>{let a=f[0],u=f[1];return cr(a,x,u)})}else if(r instanceof Qt){let s=n.tail;if(s instanceof w)return Ze(n);{let o=s.head[0];if(o instanceof D){let i=n.head[1],f=s.tail,a=o[0],u=i.byte_offset,l=e_(e,t,g$,a,u,f);return R(l,c=>{let p=c[0],h=c[1];return cr(p,x,h)})}else return Ze(n)}}else if(r instanceof Go){let s=n.tail,o=n.head[1].byte_offset,i=lg(e,t,s,o);return R(i,f=>{let a=f[0],u=f[1];return cr(a,x,u)})}else if(r instanceof Wo){let s=n.tail;if(s instanceof w)return Ze(n);{let o=s.head[0];if(o instanceof As){let i=n.head[1].byte_offset,f=s.tail,a=t_(e,t,Zc,f,i);return R(a,u=>{let l=u[0],c=u[1];return cr(l,x,c)})}else if(o instanceof Qt){let i=s.tail;if(i instanceof w)return Ze(n);{let f=i.head[0];if(f instanceof D){let a=n.head[1],u=i.tail,l=f[0],c=a.byte_offset,p=e_(e,t,Zc,l,c,u);return R(p,h=>{let m=h[0],b=h[1];return cr(m,x,b)})}else return Ze(n)}}else if(o instanceof Ho){let i=s.tail;if(i instanceof w)return Ze(n);if(i.head[0]instanceof Pr){let f=n.head[1].byte_offset,a=i.tail,u=y$(e,t,Zc,!0,a,f);return R(u,l=>{let c=l[0],p=l[1];return cr(c,x,p)})}else return Ze(n)}else if(o instanceof Pr){let i=n.head[1].byte_offset,f=s.tail,a=y$(e,t,Zc,!1,f,i);return R(a,u=>{let l=u[0],c=u[1];return cr(l,x,c)})}else return Ze(n)}}else if(r instanceof Pr){let s=n.tail,o=n.head[1].byte_offset,i=y$(e,t,g$,!1,s,o);return R(i,f=>{let a=f[0],u=f[1];return cr(a,x,u)})}else if(r instanceof Fs){let s=n.tail;return R(a_(s),o=>{let i=o[0],f=o[1];return cr(e,d(i,t),f)})}else return Ze(n)}}function c_(e){let t=N5(e),n=U5(t),r=q5(n),s=G5(r);return(o=>cr(new Yr(x,x,x,x,x),x,o))(s)}var f_="left#",u_="capture#";function Ge(e,t,n){return new y(e+Dp(n(t)))}function zi(e,t,n){for(;;){let r=e,s=t,o=n,i=Hn(r,f=>!al(f[0],"_"));if(i instanceof w)return new $(void 0);{let f=i.tail,a=i.head[0],u=fs(f,a);if(u instanceof $){let l=u[0];return Ge(s+a,l,o)}else e=f,t=s,n=o}}}function p_(e){return e instanceof Xs||e instanceof Ti||e instanceof Ws?e.location:e[0].location}function cg(e){return ga(Bo,t=>cs(t[1],e))}function d_(e){if(e instanceof Ls){let t=e[0];return d(t,x)}else if(e instanceof vl){let t=e.elems,n=e.rest;return at(od(t,d_),(()=>{if(n instanceof g){let r=n[0];return d(r,x)}else return x})())}else return x}function ff(e,t){return $e(e,n=>[n,t])}function p0(e,t,n){if(e instanceof Ys){let r=e.name;return new $("_"+r)}else if(e instanceof Ir){let r=e.name;return new $(r)}else return Ge("Unsupported pattern in "+t,e.location,n)}function h_(e,t){if(e instanceof Jl){let n=e.location,r=e.value,s=vn(r);if(s instanceof $){let o=s[0];return new $(new Tl(o))}else return Ge("Invalid integer literal: "+r,n,t)}else{if(e instanceof Ys)return new $(Oh);if(e instanceof Ir){let n=e.name;return new $(new Ls(n))}else if(e instanceof Zl){let n=e.elements,r=e.tail;return R(Pt(n,s=>h_(s,t)),s=>R((()=>{if(r instanceof g){let o=r[0];return X(p0(o,"list pattern",t),i=>new g(i))}else return new $(S)})(),o=>new $(new vl(s,o))))}else if(e instanceof Js&&e.module instanceof Jt&&e.arguments instanceof w&&!e.with_spread){let n=e.constructor$;return n==="True"?new $(new Ss(!0)):n==="False"?new $(new Ss(!1)):Ge("Pattern type not supported",e.location,t)}else return Ge("Pattern type not supported",e.location,t)}}function fg(e){return e instanceof Ii?new g("=="):e instanceof Mi?new g("!="):e instanceof Ai?new g("<"):e instanceof Bi?new g("<="):e instanceof Oi?new g(">="):e instanceof Di?new g(">"):e instanceof Fi?new g("+"):e instanceof ji?new g("-"):e instanceof Ni?new g("*"):e instanceof qi?new g("/"):e instanceof Ui?new g("%"):S}function __(e){return e instanceof Ot?e[0]:"_"+e[0]}function ug(e,t){if(e instanceof eo){let n=e.label,r=e.label_location,s=e.item;return new $([n,r,s])}else if(e instanceof to){let n=e.label,r=e.location;return new $([n,r,new vt(r,n)])}else{let n=e.item;return Ge("An unlabelled argument cannot follow a labelled one",n.location,t)}}function pg(e,t,n,r){let s;if(e instanceof vt){let i=e.name;s=fs(Bo,i)}else s=new y(void 0);let o=s;if(o instanceof $){let i=o[0],f=ld(n,l=>l instanceof Xr),a=f[0],u=f[1];return R(Pt(u,l=>ug(l,r)),l=>R(zi($e(l,c=>[c[0],c[1]]),"Duplicate label: ",r),c=>{let p=sd(i,t+ft(a));return R(ad(l,h=>cs(p,h[0])?new $(void 0):Ge("Unexpected label: "+h[0],h[1],r)),h=>{let m=Of(p,b=>{let P=zt(l,v=>v[0]===b);return X(P,v=>new Xr(v[2]))});return new $(at(a,m))})}))}else return new $(n)}function $g(e,t,n){return R(Pt(e,r=>Dt(r,n)),r=>{if(t instanceof g){let s=t[0];return R(Dt(s,n),o=>new $(new Io(r,new g(o))))}else return new $(new Io(r,S))})}function dg(e,t){return Pt(e,n=>{let r=n.patterns,s=n.guard;if(r instanceof w)return Ge("Multi-pattern clauses are not supported",n.body.location,t);if(s instanceof g){let o=r.head;if(o instanceof w)return Ge("Multi-pattern clauses are not supported",n.body.location,t);if(r.tail instanceof w&&o.tail instanceof w){let i=s[0];return Ge("Guards are not supported",i.location,t)}else return Ge("Multi-pattern clauses are not supported",n.body.location,t)}else{let o=r.head;if(o instanceof w)return Ge("Multi-pattern clauses are not supported",n.body.location,t);if(r.tail instanceof w&&o.tail instanceof w){let i=o.head;return R(h_(i,t),f=>R(zi(ff(d_(f),i.location),"Duplicate variable name in pattern: ",t),a=>R(Dt(n.body,t),u=>new $([f,new Cs(t(n.body.location),u)]))))}else return Ge("Multi-pattern clauses are not supported",n.body.location,t)}})}function hg(e,t,n,r,s){let o=fg(e);if(o instanceof g){let i=o[0];return R(Dt(t,s),f=>R(Dt(n,s),a=>new $(new br(new Sn(i),d(f,d(a,x))))))}else return Ge("Unsupported operator",r,s)}function $_(e,t,n,r,s){return R(Dt(n,s),o=>R(Dt(r,s),i=>{let f=new br(new Sn(e),d(new Sn(f_),d(i,x)));return new $(new Mo(o,d([new Ss(t),new vs(t)],d([new Ls(f_),f],x))))}))}function $0(e,t){return Pt(e,n=>{if(n instanceof eo){let r=n.label_location;return Ge("Labelled arguments are only supported in a call to a record constructor",r,t)}else if(n instanceof to){let r=n.location;return Ge("Labelled arguments are only supported in a call to a record constructor",r,t)}else{let r=n.item;return Dt(r,t)}})}function _g(e,t,n,r){return R(Dt(e,r),s=>R($0(t,r),o=>R($0(n,r),i=>{let f=wo(d(o,d(d(new Sn(u_),x),d(i,x))));return new $(new Es(d(u_,x),new br(s,f)))})))}function Dt(e,t){if(e instanceof vr){let n=e.location,r=e.value,s=vn(r);if(s instanceof $){let o=s[0];return new $(new Pl(o))}else return Ge("Invalid integer literal: "+r,n,t)}else if(e instanceof Er){let n=e.location;return Ge("Only whole numbers are allowed (this language has no decimals)",n,t)}else if(e instanceof vt){let n=e.name;if(n==="True")return new $(new vs(!0));if(n==="False")return new $(new vs(!1));{let r=n;return new $(new Sn(r))}}else if(e instanceof Cr){let n=e.location,r=e.statements;return h0(r,n,t)}else if(e instanceof Sr){let n=e.elements,r=e.rest;return $g(n,r,t)}else if(e instanceof Xl){let n=e.location,r=e.arguments,s=e.body,o=$e(r,i=>__(i.name));return R(zi(ff(o,n),"Duplicate parameter name: ",t),i=>R(h0(s,n,t),f=>new $(new Es(o,f))))}else if(e instanceof Ei){let n=e.container;if(n instanceof vt&&n.name==="list"){let r=e.label;return cg(r)?new $(new Ao(new Sn("list"),r)):new $(new Sn("list."+r))}else{let r=n,s=e.label;return R(Dt(r,t),o=>new $(new Ao(o,s)))}}else{if(e instanceof _e)return d0(e,x,x,t);if(e instanceof yn){let n=e.function,r=e.arguments_before,s=e.arguments_after;return _g(n,r,s,t)}else if(e instanceof Yl){let n=e.subjects;if(n instanceof w){let r=e.location;return Ge("Multi-subject case is not supported",r,t)}else if(n.tail instanceof w){let r=e.clauses,s=n.head;return R(Dt(s,t),o=>R(dg(r,t),i=>new $(new Mo(o,i))))}else{let r=e.location;return Ge("Multi-subject case is not supported",r,t)}}else if(e instanceof Ci){let n=e.name;if(n instanceof Si){let r=e.left,s=e.right;return $_("&&",!1,r,s,t)}else if(n instanceof Li){let r=e.left,s=e.right;return $_("||",!0,r,s,t)}else if(n instanceof Qs){let r=e.left,s=e.right;return R(Dt(r,t),o=>d0(s,d(o,x),x,t))}else{let r=e.location,s=n,o=e.left,i=e.right;return hg(s,o,i,r,t)}}else return Ge("Expression type not supported",e.location,t)}}function d0(e,t,n,r){if(e instanceof _e){let s=e.function,o=e.arguments;return R(Dt(s,r),i=>R(pg(s,ft(t),o,r),f=>R($0(f,r),a=>new $(new br(i,wo(d(t,d(a,d(n,x)))))))))}else return R(Dt(e,r),s=>new $(new br(s,at(t,n))))}function h0(e,t,n){let r=E(e);if(r instanceof w)return Ge("Empty block",t,n);{let s=r.head,o=r.tail;return R((()=>{if(s instanceof Xs){let i=s.location;return Ge("A use binding must be followed by more of the block",i,n)}else if(s instanceof Ks){let i=s[0];return X(Dt(i,n),f=>new Cs(n(i.location),f))}else return Ge("A block must end with an expression",p_(s),n)})(),i=>xa(o,i,(f,a)=>{if(a instanceof Xs){let u=a.location,l=a.patterns,c=a.function;return R(Pt(l,p=>p0(p.pattern,"use binding",n)),p=>R(zi(ff(p,u),"Duplicate parameter name: ",n),h=>{let m=new Es(p,f);return R(d0(c,x,d(m,x),n),b=>new $(new Cs(n(u),b)))}))}else if(a instanceof Ti&&a.kind instanceof vi){let u=a.location,l=a.pattern,c=a.value;return R(p0(l,"let binding",n),p=>R(Dt(c,n),h=>new $(new Rl(p,new Cs(n(u),h),f))))}else return Ge("Only let, use, and expressions are allowed in a block",p_(a),n)}))}}function mg(e,t,n){let r=e.definition,s=$e(r.parameters,o=>__(o.name));return R(zi(ff(s,r.location),"Duplicate parameter name: ",n),o=>R(h0(r.body,r.location,n),i=>new $([r.name,new xn(new Lo(r.name,s,i,new xc(t)))])))}function wg(e){let n=Rt(Pa(e,`
`),[x,0],(r,s)=>{let o=r[0],i=r[1];return[d(i,o),i+an(s)+1]})[0];return r=>nd(n,s=>s<=r.start)}function m_(e,t){let n=wg(e),r=c_(e);if(r instanceof $){let s=r[0],o=ka(s.functions,(i,f)=>ed(i.definition.location.start,f.definition.location.start));return R(Pt(o,i=>mg(i,t,n)),i=>R(zi($e(o,f=>[f.definition.name,f.definition.location]),"Duplicate function name: ",n),f=>(ll(i,a=>yl(t,a[0],a[1])),new $(t))))}else{let s=r[0];if(s instanceof Ql){let o=an(Ta(e));return Ge("Unexpected end of input",new C(o,o),n)}else{let o=s.position;return Ge("Syntax error",new C(o.byte_offset,o.byte_offset),n)}}}var Nn=null,on=null,Mr=null,y_=1,Ar=0,_0=0,w_=!1,x_=0,gg=10,bg=600;function w0(e){let t=[];for(let n of e){let r=[];for(let s of n.points)r.push(s.x,s.y);t.push({pts:new Float64Array(r),thickness:n.thickness,color:n.color,start:n.start,end:n.end,ease:k_[n.easing]||k_.linear})}Mr={paths:t,endClock:kg(t)},w_||(w_=!0,_0=performance.now(),requestAnimationFrame(P_))}function kg(e){let t=1/0;for(let n of e){let r=Math.max(n.start,n.end);t=t===1/0?r:Math.max(t,r)}return t}function x0(e){Mr&&Number.isFinite(Mr.endClock)&&(Ar=R_(e,0,1)*Mr.endClock)}var m0=null,g_=-1,b_=0;function g0(e){m0=e}function yg(e){if(!m0||!Number.isFinite(Mr.endClock)||Mr.endClock<=0)return;let t=Math.round(Ar/Mr.endClock*100);t!==g_&&(e-b_<80&&t!==0&&t!==100||(g_=t,b_=e,m0(t)))}function Vi(e){y_=e}function uf(){Ar=0}function P_(e){let t=Math.min((e-_0)/1e3,.1);_0=e,Ar+=t*y_*gg,Ar=R_(Ar,0,Mr.endClock),yg(e),Tg(),requestAnimationFrame(P_)}function Pg(){let e=window.devicePixelRatio||1,t=Math.round(Nn.clientWidth*e),n=Math.round(Nn.clientHeight*e);t>0&&n>0&&(Nn.width!==t||Nn.height!==n)&&(Nn.width=t,Nn.height=n)}function Rg(){let e=document.getElementById("animation-canvas");return e?(e!==Nn&&(Nn=e,on=Nn.getContext("2d")),!0):(x_+=1,x_===bg&&console.error('The page has no <canvas id="animation-canvas"> element to draw on.'),!1)}function Tg(){if(!Rg())return;Pg();let e=Nn.width,t=Nn.height;on.setTransform(1,0,0,1,0,0),on.clearRect(0,0,e,t),on.setTransform(e/1e3,0,0,t/1e3,e/2,t/2),on.lineCap="round",on.lineJoin="round";for(let n of Mr.paths){let r=vg(n);Ar>=n.start&&Eg(n,r)}}function vg(e){let t=e.end-e.start;if(t<=0)return Ar>=e.start?1:0;let n=(Ar-e.start)/t;return e.ease(n<0?0:n>1?1:n)}var k_={linear:e=>e,ease_in:e=>e*e*e,ease_out:e=>1-(1-e)**3,ease_in_out:e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,bounce:e=>e<1/2.75?7.5625*e*e:e<2/2.75?7.5625*(e-=1.5/2.75)*e+.75:e<2.5/2.75?7.5625*(e-=2.25/2.75)*e+.9375:7.5625*(e-=2.625/2.75)*e+.984375};function R_(e,t,n){return e<t?t:e>n?n:e}function Eg(e,t){let n=e.pts,r=n.length/2;if(r<2)return;let s=r-1,o=t*s,i=Math.min(s,Math.floor(o));on.beginPath(),on.moveTo(n[0],n[1]);for(let a=1;a<=i;a++)on.lineTo(n[2*a],n[2*a+1]);let f=o-i;if(i<s&&f>0){let a=n[2*i],u=n[2*i+1],l=n[2*i+2],c=n[2*i+3];on.lineTo(a+(l-a)*f,u+(c-u)*f)}on.lineWidth=e.thickness,on.strokeStyle=e.color,on.stroke()}var b0=class extends _{constructor(t,n,r,s,o,i){super(),this.points=t,this.thickness=n,this.color=r,this.start=s,this.end=o,this.easing=i}};var Gi=class extends _{constructor(t){super(),this[0]=t}},k0=class extends _{},T_=new k0,v_=64;function Cg(e){return e instanceof Cl?"linear":e instanceof Sl?"ease_in":e instanceof Ll?"ease_out":e instanceof Il?"ease_in_out":"bounce"}function na(e,t){return xe($o(e,0,t))}function Sg(e){if(e instanceof zo){let t=e.r,n=e.g,r=e.b;return"rgb("+na(t,255)+", "+na(n,255)+", "+na(r,255)+")"}else{let t=e.h,n=e.s,r=e.l,s=(t%360+360)%360;return"hsl("+xe(s)+", "+na(n,100)+"%, "+na(r,100)+"%)"}}function Lg(e,t){for(;;){let n=e,r=t;if(n<0)return r;e=n-1,t=d(n,r)}}function S_(e){return Lg(e,x)}function E_(e,t,n,r){let s=r-n,o=Kf(s)/360*t*6.3,i=$o(as(o/6),8,240);return $e(S_(i),f=>{let a=n+io(s*f,i);return new Is(e.x+t*yc(a),e.y+t*kc(a))})}function Ig(e){for(;;){let t=e;if(t instanceof Fo){let n=t.start,r=t.end;return d(n,d(r,x))}else if(t instanceof jo){let n=t.center,r=t.radius;return E_(n,r,-90,270)}else if(t instanceof No){let n=t.center,r=t.radius,s=t.from,o=t.to,i;return Kf(o-s)>360?o>s?i=s+360:i=s-360:i=o,E_(n,r,s,i)}else if(t instanceof qo){let n=t.points;if(n instanceof w)return x;{let r=n,s=n.head;return at(r,d(s,x))}}else if(t instanceof kr){let n=t.start,r=t.control1,s=t.control2,o=t.end;return $e(S_(v_),i=>{let f=io(i,v_),a=1-f,u=a*a*a,l=3*a*a*f,c=3*a*f*f,p=f*f*f;return new Is(u*n.x+l*r.x+c*s.x+p*o.x,u*n.y+l*r.y+c*s.y+p*o.y)})}else t instanceof Ms,e=t.shape}}function C_(e,t){return e instanceof Gi?e:new Gi(t)}function Mg(e,t,n){for(;;){let r=e,s=t,o=n;if(r instanceof Ms){let i=r.shape,f=r.color;e=i,t=C_(s,f),n=o}else if(r instanceof Uo){let i=r.shape,f=r.easing;e=i,t=s,n=C_(o,f)}else return[Ig(r),s,o]}}function L_(e,t){let n=Mg(e.shape,T_,T_),r=n[0],s=n[1],o=n[2];return new b0(r,e.thickness,(()=>{if(s instanceof Gi){let i=s[0];return Sg(i)}else return t})(),e.start,e.end,Cg(o instanceof Gi?o[0]:vc))}var I_=!1,Bg="0 0 28px 8px rgba(255, 215, 106, 0.55)",y0="0 0 0 0 rgba(255, 215, 106, 0)";function M_(){if(I_||(I_=!0,window.matchMedia?.("(prefers-reduced-motion: reduce)").matches))return;let e=()=>{let n=document.querySelector(".flag-side");return n?(Og(n),!0):!1};if(e())return;let t=new MutationObserver(()=>{e()&&t.disconnect()});t.observe(document.body,{childList:!0,subtree:!0}),setTimeout(()=>t.disconnect(),3e3)}function Og(e){let t=e.getBoundingClientRect(),n=window.innerWidth/2-(t.left+t.width/2),r=window.innerHeight/2-(t.top+t.height/2),s=`translate(${n}px, ${r}px) scale(1.5)`,o={backgroundColor:"#12122a",borderRadius:"10px",boxShadow:y0};e.style.position="relative",e.style.zIndex="20";let i=e.animate([{...o,transform:s.replace("scale(1.5)","scale(1.3)"),opacity:0,offset:0},{...o,transform:s,opacity:1,offset:.2},{...o,transform:s,opacity:1,offset:.6},{...o,transform:"none",opacity:1,offset:1}],{duration:3200,easing:"cubic-bezier(0.45, 0, 0.2, 1)"}),f=document.createElement("div");f.style.cssText="position:fixed;inset:0;z-index:19;pointer-events:none;background:rgba(5,5,15,0.82);opacity:0",document.body.appendChild(f),f.animate([{opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.6},{opacity:0}],{duration:3200,easing:"ease-in-out"}).finished.finally(()=>f.remove()),i.finished.then(()=>{e.animate([{boxShadow:y0,textShadow:"none",backgroundColor:"#12122a",borderRadius:"10px"},{boxShadow:Bg,textShadow:"0 0 12px rgba(255, 215, 106, 0.8)",backgroundColor:"#1c1c3a",borderRadius:"10px"},{boxShadow:y0,textShadow:"none",backgroundColor:"#12122a",borderRadius:"10px"}],{duration:900,iterations:3,easing:"ease-in-out"}).finished.then(()=>{e.style.position="",e.style.zIndex=""})}).catch(()=>{})}var Dg="https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json",pf=1e3/360,B_=84,Fg="010",jg=7,Ng=[{id:"798",lon:179.2,lat:-8.5}],P0=null;function O_(e){P0??=fetch(Dg).then(t=>{if(!t.ok)throw new Error(`world map: status ${t.status}`);return t.json()}).then(qg).catch(t=>(console.error(t),P0=null,[])),P0.then(t=>e(qn(t)))}function qg(e){let t=Ug(e),n=[];for(let r of e.objects.countries.geometries){if(r.id===Fg)continue;let s=r.type==="Polygon"?[r.arcs]:r.type==="MultiPolygon"?r.arcs:[],o="",i=[1/0,1/0,-1/0,-1/0],f=null,a=null;for(let l of s)for(let c of l){let p=Vg(zg(c,t));if(a??=p[0],p.length<3)continue;o+="M"+p.map(([m,b])=>`${m.toFixed(1)},${b.toFixed(1)}`).join("L")+"Z";let h=Gg(p);i=[Math.min(i[0],h[0]),Math.min(i[1],h[1]),Math.max(i[2],h[2]),Math.max(i[3],h[3])],(!f||A_(h)>A_(f))&&(f=h)}if(!o){a&&r.id&&n.push([r.id,"",a[0],a[1],!0]);continue}let u=Math.max(i[2]-i[0],i[3]-i[1])<jg;n.push([r.id??"",o,(f[0]+f[2])/2,(f[1]+f[3])/2,u])}for(let r of Ng)n.push([r.id,"",(r.lon+180)*pf,(B_-r.lat)*pf,!0]);return n}function Ug(e){let[t,n]=e.transform.scale,[r,s]=e.transform.translate;return e.arcs.map(o=>{let i=0,f=0;return o.map(([a,u])=>(i+=a,f+=u,[i*t+r,f*n+s]))})}function zg(e,t){let n=[];for(let r of e){let s=r>=0?t[r]:t[~r].slice().reverse();n.push(...n.length?s.slice(1):s)}return n}function Vg(e){let t=!1;for(let r=1;r<e.length;r++)Math.abs(e[r][0]-e[r-1][0])>180&&(t=!0);let n=[];for(let[r,s]of e){let i=[((t&&r<0?r+360:r)+180)*pf,(B_-s)*pf],f=n[n.length-1];(!f||Math.abs(i[0]-f[0])+Math.abs(i[1]-f[1])>.5)&&n.push(i)}return n}function Gg(e){let t=[1/0,1/0,-1/0,-1/0];for(let[n,r]of e)t=[Math.min(t[0],n),Math.min(t[1],r),Math.max(t[2],n),Math.max(t[3],r)];return t}function A_(e){return(e[2]-e[0])*(e[3]-e[1])}var T=class extends _{constructor(t,n,r,s){super(),this.name=t,this.iso=n,this.drawing=r,this.index=s}};var R0=class extends _{constructor(t,n,r,s,o,i){super(),this.iso=t,this.path=n,this.cx=r,this.cy=s,this.small=o,this.name=i}};var Hg=d("world_flags_a_l",d("world_flags_m_z",x)),T0="spotify_code",$f=qn([new T("Afghanistan","004","world_flags_a_l",0),new T("Albania","008","world_flags_a_l",1),new T("Algeria","012","world_flags_a_l",2),new T("Andorra","020","world_flags_a_l",3),new T("Angola","024","world_flags_a_l",4),new T("Antigua and Barbuda","028","world_flags_a_l",5),new T("Argentina","032","world_flags_a_l",6),new T("Armenia","051","world_flags_a_l",7),new T("Australia","036","world_flags_a_l",8),new T("Austria","040","world_flags_a_l",9),new T("Azerbaijan","031","world_flags_a_l",10),new T("Bahamas","044","world_flags_a_l",11),new T("Bahrain","048","world_flags_a_l",12),new T("Bangladesh","050","world_flags_a_l",13),new T("Barbados","052","world_flags_a_l",14),new T("Belarus","112","world_flags_a_l",15),new T("Belgium","056","world_flags_a_l",16),new T("Belize","084","world_flags_a_l",17),new T("Benin","204","world_flags_a_l",18),new T("Bhutan","064","world_flags_a_l",19),new T("Bolivia","068","world_flags_a_l",20),new T("Bosnia and Herzegovina","070","world_flags_a_l",21),new T("Botswana","072","world_flags_a_l",22),new T("Brazil","076","world_flags_a_l",23),new T("Brunei","096","world_flags_a_l",24),new T("Bulgaria","100","world_flags_a_l",25),new T("Burkina Faso","854","world_flags_a_l",26),new T("Burundi","108","world_flags_a_l",27),new T("Cabo Verde","132","world_flags_a_l",28),new T("Cambodia","116","world_flags_a_l",29),new T("Cameroon","120","world_flags_a_l",30),new T("Canada","124","world_flags_a_l",31),new T("Central African Republic","140","world_flags_a_l",32),new T("Chad","148","world_flags_a_l",33),new T("Chile","152","world_flags_a_l",34),new T("China","156","world_flags_a_l",35),new T("Colombia","170","world_flags_a_l",36),new T("Comoros","174","world_flags_a_l",37),new T("Republic of the Congo","178","world_flags_a_l",38),new T("Costa Rica","188","world_flags_a_l",39),new T("C\xF4te d'Ivoire","384","world_flags_a_l",40),new T("Croatia","191","world_flags_a_l",41),new T("Cuba","192","world_flags_a_l",42),new T("Cyprus","196","world_flags_a_l",43),new T("Czechia","203","world_flags_a_l",44),new T("DR Congo","180","world_flags_a_l",45),new T("Denmark","208","world_flags_a_l",46),new T("Djibouti","262","world_flags_a_l",47),new T("Dominica","212","world_flags_a_l",48),new T("Dominican Republic","214","world_flags_a_l",49),new T("Ecuador","218","world_flags_a_l",50),new T("Egypt","818","world_flags_a_l",51),new T("El Salvador","222","world_flags_a_l",52),new T("Equatorial Guinea","226","world_flags_a_l",53),new T("Eritrea","232","world_flags_a_l",54),new T("Estonia","233","world_flags_a_l",55),new T("Eswatini","748","world_flags_a_l",56),new T("Ethiopia","231","world_flags_a_l",57),new T("Fiji","242","world_flags_a_l",58),new T("Finland","246","world_flags_a_l",59),new T("France","250","world_flags_a_l",60),new T("Gabon","266","world_flags_a_l",61),new T("Gambia","270","world_flags_a_l",62),new T("Georgia","268","world_flags_a_l",63),new T("Germany","276","world_flags_a_l",64),new T("Ghana","288","world_flags_a_l",65),new T("Greece","300","world_flags_a_l",66),new T("Grenada","308","world_flags_a_l",67),new T("Guatemala","320","world_flags_a_l",68),new T("Guinea","324","world_flags_a_l",69),new T("Guinea-Bissau","624","world_flags_a_l",70),new T("Guyana","328","world_flags_a_l",71),new T("Haiti","332","world_flags_a_l",72),new T("Honduras","340","world_flags_a_l",73),new T("Hong Kong","344","world_flags_a_l",74),new T("Hungary","348","world_flags_a_l",75),new T("Iceland","352","world_flags_a_l",76),new T("India","356","world_flags_a_l",77),new T("Indonesia","360","world_flags_a_l",78),new T("Iran","364","world_flags_a_l",79),new T("Iraq","368","world_flags_a_l",80),new T("Ireland","372","world_flags_a_l",81),new T("Israel","376","world_flags_a_l",82),new T("Italy","380","world_flags_a_l",83),new T("Jamaica","388","world_flags_a_l",84),new T("Japan","392","world_flags_a_l",85),new T("Jordan","400","world_flags_a_l",86),new T("Kazakhstan","398","world_flags_a_l",87),new T("Kenya","404","world_flags_a_l",88),new T("Kiribati","296","world_flags_a_l",89),new T("Kuwait","414","world_flags_a_l",90),new T("Kyrgyzstan","417","world_flags_a_l",91),new T("Laos","418","world_flags_a_l",92),new T("Latvia","428","world_flags_a_l",93),new T("Lebanon","422","world_flags_a_l",94),new T("Lesotho","426","world_flags_a_l",95),new T("Liberia","430","world_flags_a_l",96),new T("Libya","434","world_flags_a_l",97),new T("Liechtenstein","438","world_flags_a_l",98),new T("Lithuania","440","world_flags_a_l",99),new T("Luxembourg","442","world_flags_a_l",100),new T("Madagascar","450","world_flags_m_z",0),new T("Malawi","454","world_flags_m_z",1),new T("Malaysia","458","world_flags_m_z",2),new T("Maldives","462","world_flags_m_z",3),new T("Mali","466","world_flags_m_z",4),new T("Malta","470","world_flags_m_z",5),new T("Marshall Islands","584","world_flags_m_z",6),new T("Mauritania","478","world_flags_m_z",7),new T("Mauritius","480","world_flags_m_z",8),new T("Mexico","484","world_flags_m_z",9),new T("Micronesia","583","world_flags_m_z",10),new T("Moldova","498","world_flags_m_z",11),new T("Monaco","492","world_flags_m_z",12),new T("Mongolia","496","world_flags_m_z",13),new T("Montenegro","499","world_flags_m_z",14),new T("Morocco","504","world_flags_m_z",15),new T("Mozambique","508","world_flags_m_z",16),new T("Myanmar","104","world_flags_m_z",17),new T("Namibia","516","world_flags_m_z",18),new T("Nauru","520","world_flags_m_z",19),new T("Nepal","524","world_flags_m_z",20),new T("Netherlands","528","world_flags_m_z",21),new T("New Zealand","554","world_flags_m_z",22),new T("Nicaragua","558","world_flags_m_z",23),new T("Niger","562","world_flags_m_z",24),new T("Nigeria","566","world_flags_m_z",25),new T("North Korea","408","world_flags_m_z",26),new T("North Macedonia","807","world_flags_m_z",27),new T("Norway","578","world_flags_m_z",28),new T("Oman","512","world_flags_m_z",29),new T("Pakistan","586","world_flags_m_z",30),new T("Palau","585","world_flags_m_z",31),new T("Palestine","275","world_flags_m_z",32),new T("Panama","591","world_flags_m_z",33),new T("Papua New Guinea","598","world_flags_m_z",34),new T("Paraguay","600","world_flags_m_z",35),new T("Peru","604","world_flags_m_z",36),new T("Philippines","608","world_flags_m_z",37),new T("Poland","616","world_flags_m_z",38),new T("Portugal","620","world_flags_m_z",39),new T("Qatar","634","world_flags_m_z",40),new T("Romania","642","world_flags_m_z",41),new T("Russia","643","world_flags_m_z",42),new T("Rwanda","646","world_flags_m_z",43),new T("Saint Kitts and Nevis","659","world_flags_m_z",44),new T("Saint Lucia","662","world_flags_m_z",45),new T("Saint Vincent and the Grenadines","670","world_flags_m_z",46),new T("Samoa","882","world_flags_m_z",47),new T("San Marino","674","world_flags_m_z",48),new T("S\xE3o Tom\xE9 and Pr\xEDncipe","678","world_flags_m_z",49),new T("Saudi Arabia","682","world_flags_m_z",50),new T("Senegal","686","world_flags_m_z",51),new T("Serbia","688","world_flags_m_z",52),new T("Seychelles","690","world_flags_m_z",53),new T("Sierra Leone","694","world_flags_m_z",54),new T("Singapore","702","world_flags_m_z",55),new T("Slovakia","703","world_flags_m_z",56),new T("Slovenia","705","world_flags_m_z",57),new T("Solomon Islands","090","world_flags_m_z",58),new T("Somalia","706","world_flags_m_z",59),new T("South Africa","710","world_flags_m_z",60),new T("South Korea","410","world_flags_m_z",61),new T("South Sudan","728","world_flags_m_z",62),new T("Spain","724","world_flags_m_z",63),new T("Sri Lanka","144","world_flags_m_z",64),new T("Sudan","729","world_flags_m_z",65),new T("Suriname","740","world_flags_m_z",66),new T("Sweden","752","world_flags_m_z",67),new T("Switzerland","756","world_flags_m_z",68),new T("Syria","760","world_flags_m_z",69),new T("Taiwan","158","world_flags_m_z",70),new T("Tajikistan","762","world_flags_m_z",71),new T("Tanzania","834","world_flags_m_z",72),new T("Thailand","764","world_flags_m_z",73),new T("Timor-Leste","626","world_flags_m_z",74),new T("Togo","768","world_flags_m_z",75),new T("Tonga","776","world_flags_m_z",76),new T("Trinidad and Tobago","780","world_flags_m_z",77),new T("Tunisia","788","world_flags_m_z",78),new T("T\xFCrkiye","792","world_flags_m_z",79),new T("Turkmenistan","795","world_flags_m_z",80),new T("Tuvalu","798","world_flags_m_z",81),new T("Uganda","800","world_flags_m_z",82),new T("Ukraine","804","world_flags_m_z",83),new T("United Arab Emirates","784","world_flags_m_z",84),new T("United Kingdom","826","world_flags_m_z",85),new T("United States","840","world_flags_m_z",86),new T("Uruguay","858","world_flags_m_z",87),new T("Uzbekistan","860","world_flags_m_z",88),new T("Vanuatu","548","world_flags_m_z",89),new T("Vatican City","336","world_flags_m_z",90),new T("Venezuela","862","world_flags_m_z",91),new T("Vietnam","704","world_flags_m_z",92),new T("Yemen","887","world_flags_m_z",93),new T("Zambia","894","world_flags_m_z",94),new T("Zimbabwe","716","world_flags_m_z",95)]),v0="Home \xB7 Phillip Phillips",D_="https://open.spotify.com/track/1EAgPzRbK9YmdOESSMUm6P",F_=qn([0,2,1,1,1,2,7,0,7,2,3,7,0,1,5,3,3,7,1,2,4,6,0]);function es(e){return cs(Hg,e)}function df(e){return e===T0||es(e)}function E0(e,t){let n=Hn($f,s=>s.drawing===e),r=zt(n,s=>s.index===t);return r instanceof $?r:cd(n)}function hf(e){return zt($f,t=>t.iso===e)}function j_(e){return O_(t=>e($e(t,n=>{let r=n[0],s=n[1],o=n[2],i=n[3],f=n[4],a,u=hf(r);u instanceof $?a=u[0].name:a="";let l=a;return new R0(r,s,o,i,f,l)})))}var Kg="src/app.gleam",nt=class extends _{constructor(t,n,r,s,o,i,f,a,u,l,c,p,h,m){super(),this.drawings=t,this.active=n,this.source=r,this.code_open=s,this.paths=o,this.error=i,this.shape_slider=f,this.speed=a,this.paused=u,this.world_map=l,this.thanks_open=c,this.country=p,this.progress=h,this.picks=m}},E6=(e,t,n,r,s,o,i,f,a,u,l,c,p,h)=>new nt(e,t,n,r,s,o,i,f,a,u,l,c,p,h),C6=e=>e instanceof nt,S6=e=>e.drawings,L6=e=>e.drawings,I6=e=>e.active,M6=e=>e.active,A6=e=>e.source,B6=e=>e.source,O6=e=>e.code_open,D6=e=>e.code_open,F6=e=>e.paths,j6=e=>e.paths,N6=e=>e.error,q6=e=>e.error,U6=e=>e.shape_slider,z6=e=>e.shape_slider,V6=e=>e.speed,G6=e=>e.speed,H6=e=>e.paused,W6=e=>e.paused,K6=e=>e.world_map,J6=e=>e.world_map,Z6=e=>e.thanks_open,X6=e=>e.thanks_open,Y6=e=>e.country,Q6=e=>e.country,e8=e=>e.progress,t8=e=>e.progress,n8=e=>e.picks,r8=e=>e.picks,Hi=class extends _{constructor(t){super(),this[0]=t}},s8=e=>new Hi(e),o8=e=>e instanceof Hi,i8=e=>e[0],Wi=class extends _{constructor(t){super(),this[0]=t}},l8=e=>new Wi(e),a8=e=>e instanceof Wi,c8=e=>e[0],Ki=class extends _{constructor(t){super(),this[0]=t}},f8=e=>new Ki(e),u8=e=>e instanceof Ki,p8=e=>e[0],no=class extends _{constructor(t){super(),this[0]=t}},$8=e=>new no(e),d8=e=>e instanceof no,h8=e=>e[0],Ji=class extends _{constructor(t){super(),this[0]=t}},_8=e=>new Ji(e),m8=e=>e instanceof Ji,w8=e=>e[0],ra=class extends _{},N_=new ra,x8=()=>N_,g8=e=>e instanceof ra,sa=class extends _{},q_=new sa,b8=()=>q_,k8=e=>e instanceof sa,oa=class extends _{},L0=new oa,y8=()=>L0,P8=e=>e instanceof oa,Zi=class extends _{constructor(t){super(),this[0]=t}},R8=e=>new Zi(e),T8=e=>e instanceof Zi,v8=e=>e[0],ts=class extends _{constructor(t){super(),this[0]=t}},E8=e=>new ts(e),C8=e=>e instanceof ts,S8=e=>e[0],ia=class extends _{},I0=new ia,L8=()=>I0,I8=e=>e instanceof ia,la=class extends _{constructor(t){super(),this[0]=t}},M8=e=>new la(e),A8=e=>e instanceof la,B8=e=>e[0],Jg="#e8d8b0",U_="792",Zg=50,z_=3,V_=-3,mf=100,wf=0,Xg=`fn draw(shape_slider: Int) -> List(Path) {
  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]
}
`,Yg="",O8="https://thespiritpilot.github.io/animator/",D8=!1,F8="https://drive.google.com/file/d/1RquqwPnEGMiNjcyCetLQLWMaXL6oTzAh/view?usp=share_link",j8=!1;function G_(e){let t=e.thanks_open&&df(e.active),n=e.world_map;return t&&n instanceof Jt?Xt(r=>j_(s=>r(new Zi(s)))):It()}function H_(e){return!e.paused&&e.speed>0}function W_(e,t){return Xt(n=>{let s=$e(e,o=>L_(o,Jg));if(w0(s),t)return uf()})}function xf(e){let t=hf(e.country);return t instanceof $?t[0].drawing===e.active?t:E0(e.active,0):E0(e.active,0)}function K_(e){let t=es(e.active),n=xf(e);return t&&n instanceof $?n[0].index:e.shape_slider}function J_(e,t){let n=m_(t,zh());if(n instanceof $){let r=n[0],s=e5(e,r);return xo(s,Fp)}else return n}function Z_(e,t){let n=new nt(e.drawings,t.name,t.source,e.code_open,e.paths,e.error,e.shape_slider,e.speed,e.paused,e.world_map,e.thanks_open&&df(t.name),e.country,e.progress,e.picks),r,s=es(t.name),o=xf(n);if(s&&o instanceof $){let h=o[0];r=new nt(n.drawings,n.active,n.source,n.code_open,n.paths,n.error,n.shape_slider,n.speed,n.paused,n.world_map,n.thanks_open,h.iso,0,n.picks)}else r=n;let i=r,f,a=J_(K_(i),t.source);if(a instanceof $)f=[a[0],S];else{let h=a[0];f=[x,new g(h)]}let u=f,l=u[0],c=u[1],p=new nt(i.drawings,i.active,i.source,i.code_open,l,c,i.shape_slider,i.speed,i.paused,i.world_map,i.thanks_open,i.country,i.progress,i.picks);return[p,xs(d(n5(t.source,h=>new Hi(h)),d(W_(l,H_(p)),d(G_(p),x))))]}function Qg(e){let t=Kh(),n,r=zt(t.drawings,u=>u.name===t.active);n=go(r,new Kr(t.active,""));let s=n,o=new nt(t.drawings,"","",!0,x,S,Zg,1,!1,S,!1,U_,0,0),i=Z_(o,s),f=i[0],a=i[1];return[f,xs(d(a,d(Xt(u=>g0(l=>u(new la(l)))),x)))]}function eb(e){let t=Gf(e);if(t instanceof $)return t;{let n=vn(e);return X(n,Ye)}}function C0(e,t){let n=J_(K_(e),e.source);if(n instanceof $){let r=n[0],s=!$t(r,e.paths),o=W_(r,t&&s&&H_(e));return[new nt(e.drawings,e.active,e.source,e.code_open,r,S,e.shape_slider,e.speed,e.paused,e.world_map,e.thanks_open,e.country,e.progress,e.picks),o]}else{let r=n[0];return[new nt(e.drawings,e.active,e.source,e.code_open,e.paths,new g(r),e.shape_slider,e.speed,e.paused,e.world_map,e.thanks_open,e.country,e.progress,e.picks),It()]}}function X_(e){let t=new Do(e.drawings,e.active);return Xt(n=>Jh(t))}function _f(e,t){let n=Z_(e,t),r=n[0],s=n[1];return[r,xs(d(s,d(X_(r),x)))]}function Y_(e,t){if(t instanceof Hi){let n=t[0],r=$e(e.drawings,f=>f.name===e.active?new Kr(f.name,n):f),s=C0(new nt(r,e.active,n,e.code_open,e.paths,e.error,e.shape_slider,e.speed,e.paused,e.world_map,e.thanks_open,e.country,e.progress,e.picks),!0),o=s[0],i=s[1];return[o,xs(d(i,d(X_(o),x)))]}else if(t instanceof Wi){if(t[0]==="")return[e,Xt(r=>r(new Ki(Kp())))];{let r=t[0],s=zt(e.drawings,o=>o.name===r);if(s instanceof $){let o=s[0];return _f(e,o)}else return[e,It()]}}else if(t instanceof Ki){let n=t[0],r=$d(n);if(r==="")return[e,It()];{let s=r,o=zt(e.drawings,i=>i.name===s);if(o instanceof $){let i=o[0];return _f(e,i)}else{let i=new Kr(s,Xg);return _f(new nt(at(e.drawings,d(i,x)),e.active,e.source,e.code_open,e.paths,e.error,e.shape_slider,e.speed,e.paused,e.world_map,e.thanks_open,e.country,e.progress,e.picks),i)}}}else if(t instanceof no){let n=t[0],r=vn(n),s=es(e.active);if(r instanceof $)if(s){let o=r[0],i=$o(o,wf,mf);return[new nt(e.drawings,e.active,e.source,e.code_open,e.paths,e.error,e.shape_slider,e.speed,!0,e.world_map,e.thanks_open,e.country,i,e.picks),Xt(f=>(Vi(0),x0(i/100)))]}else{let o=r[0],i=$o(o,wf,mf);return C0(new nt(e.drawings,e.active,e.source,e.code_open,e.paths,e.error,i,e.speed,e.paused,e.world_map,e.thanks_open,e.country,e.progress,e.picks),!1)}else return[e,It()]}else if(t instanceof Ji){let n=t[0],r=eb(n);if(r instanceof $){let s=r[0],o=Ld(s,V_,z_);return[new nt(e.drawings,e.active,e.source,e.code_open,e.paths,e.error,e.shape_slider,o,!1,e.world_map,e.thanks_open,e.country,e.progress,e.picks),Xt(i=>Vi(o))]}else return[e,It()]}else if(t instanceof ra){let n=!e.paused,r;n?r=0:r=e.speed;let s=r;return[new nt(e.drawings,e.active,e.source,e.code_open,e.paths,e.error,e.shape_slider,e.speed,n,e.world_map,e.thanks_open,e.country,e.progress,e.picks),Xt(o=>Vi(s))]}else if(t instanceof sa){let n;e.speed>0?n=e.speed:n=1;let s=n;return[new nt(e.drawings,e.active,e.source,e.code_open,e.paths,e.error,e.shape_slider,s,!1,e.world_map,e.thanks_open,e.country,e.progress,e.picks),Xt(o=>(uf(),Vi(s)))]}else{if(t instanceof oa)return[new nt(e.drawings,e.active,e.source,!e.code_open,e.paths,e.error,e.shape_slider,e.speed,e.paused,e.world_map,e.thanks_open,e.country,e.progress,e.picks),It()];if(t instanceof Zi){let n=t[0];return[new nt(e.drawings,e.active,e.source,e.code_open,e.paths,e.error,e.shape_slider,e.speed,e.paused,new g(n),e.thanks_open,e.country,e.progress,e.picks),It()]}else if(t instanceof ts){let n=t[0],r=hf(n);if(r instanceof $){let s=r[0],o=new nt(e.drawings,e.active,e.source,e.code_open,e.paths,e.error,e.shape_slider,e.speed,e.paused,e.world_map,e.thanks_open,e.country,e.progress,e.picks+1);if(s.drawing===o.active)return C0(new nt(o.drawings,o.active,o.source,o.code_open,o.paths,o.error,o.shape_slider,o.speed,o.paused,o.world_map,o.thanks_open,n,0,o.picks),!0);{let f=zt(o.drawings,a=>a.name===s.drawing);if(f instanceof $){let a=f[0];return _f(new nt(o.drawings,o.active,o.source,o.code_open,o.paths,o.error,o.shape_slider,o.speed,o.paused,o.world_map,o.thanks_open,n,0,o.picks),a)}else return[o,It()]}}else return[e,It()]}else if(t instanceof ia){if(e.thanks_open)return[new nt(e.drawings,e.active,e.source,e.code_open,e.paths,e.error,e.shape_slider,e.speed,e.paused,e.world_map,!1,e.country,e.progress,e.picks),It()];{let r=Y_(new nt(e.drawings,e.active,e.source,e.code_open,e.paths,e.error,e.shape_slider,e.speed,e.paused,e.world_map,!0,e.country,e.progress,e.picks),new ts(U_)),s=r[0],o=r[1];return[s,xs(d(o,d(G_(s),d(Xt(i=>M_()),x))))]}}else{let n=t[0];return es(e.active)&&!e.paused?[new nt(e.drawings,e.active,e.source,e.code_open,e.paths,e.error,e.shape_slider,e.speed,e.paused,e.world_map,e.thanks_open,e.country,n,e.picks),It()]:[e,It()]}}}function tb(e){return e.paused?"paused":Zt(e.speed)+"\xD7"}function S0(e,t,n,r,s,o,i,f){return y1(d(z("slider"),x),d(dr(d(z("slider-label"),x),d(rt(e),x)),d(k1(d(a1("range"),d(i1(n),d(o1(r),d(l1(s),d(Nr(o),d(K("data-test-id",t),d(Ph(f),x)))))))),d(dr(d(z("slider-value"),x),d(rt(i),x)),x))))}function M0(e){let t=xf(e);return t instanceof $?t[0].iso:""}function Q_(e){return Du(d(z("country-select"),d(K("title","Find your country"),d(Nr(e),d(Bp(t=>new ts(t)),x)))),d(_l(d(Nr(""),d(Oa(e===""),d(s1(!0),x))),"find your country\u2026"),$e($f,t=>_l(d(Nr(t.iso),d(Oa(t.iso===e),x)),t.name))))}function nb(e){let t=$e(e.drawings,n=>_l(d(Nr(n.name),d(Oa(n.name===e.active),x)),n.name));return Du(d(z("drawing-select"),d(K("title","Drawing"),d(K("data-test-id","drawing-select"),d(Nr(e.active),d(Bp(n=>new Wi(n)),x))))),at(t,d(_l(d(Nr(Yg),x),"New drawing\u2026"),x)))}function rb(e){let t;e.paused?t=["\u25B6","Play"]:t=["\u23F8","Pause"];let r=t,s=r[0],o=r[1];return it(d(z("controls"),x),d(nb(e),d(it(d(z("playback"),x),d(Vr(d(z("icon-btn"),d(K("title",o),d(K("data-test-id","pause-button"),d(xr(N_),x)))),d(rt(s),x)),d(Vr(d(z("icon-btn"),d(K("title","Restart"),d(K("data-test-id","restart-button"),d(xr(q_),x)))),d(rt("\u27F2"),x)),x))),d(es(e.active)?it(d(z("flag-controls"),x),d(e.thanks_open?Zn():Q_(M0(e)),d(S0("progress","shape-slider",xe(wf),xe(mf),"1",xe(e.progress),xe(e.progress)+"%",f=>new no(f)),x))):S0("shape","shape-slider",xe(wf),xe(mf),"1",xe(e.shape_slider),xe(e.shape_slider),f=>new no(f)),d(S0("speed","speed-slider",Zt(V_),Zt(z_),"0.25",Zt(e.speed),tb(e),i=>new Ji(i)),x)))))}function sb(e,t){let n,r=e.name,s=e.iso===t;r===""?n="region":s?n="region has-flag selected":n="region has-flag";let o=n,i,f=e.path;f===""?i=Zn():i=Mp(d(K("d",f),x));let a=i,u;e.small&&e.name!==""?u=Lp(d(z("region-dot"),d(K("cx",Zt(e.cx)),d(K("cy",Zt(e.cy)),d(K("r","4"),x))))):u=Zn();let c=u,p;e.name===""?p=x:p=d(xr(new ts(e.iso)),x);let m=p;return pc(d(z(o),m),d(yh(x,d(rt(e.name),x)),d(a,d(c,x))))}function ob(e,t){if(e instanceof g){let n=e[0];if(n instanceof w)return it(d(z("map-note"),x),d(rt("The world map couldn't load, but every country is in the list."),x));{let r=n;return Ou(d(z("world-map"),d(K("viewBox","0 0 1000 394"),d(K("preserveAspectRatio","xMidYMid meet"),x))),$e(r,s=>sb(s,t)))}}else return it(d(z("map-note"),x),d(rt("Loading the world map\u2026"),x))}function ib(e){if(e.thanks_open&&df(e.active)){let n=xf(e),r=M0(e);return it(d(z("flag-panel"),x),d(it(d(z("flag-side"),x),d(it(d(z("flag-head"),x),d(dr(d(z("flag-title"),x),d(rt("thank you"),x)),d(Vr(d(z("icon-btn"),d(K("title","Close"),d(xr(I0),x))),d(rt("\xD7"),x)),x))),d(Bu(d(z("flag-quote"),x),d(rt("As an international student, I often felt lonely."),x)),d(Bu(d(z("flag-quote"),x),d(rt("This is for everyone who made Berkeley feel like home."),x)),d(it(d(z("flag-now"),x),d(dr(d(z("flag-now-label"),x),d(rt("now showing"),x)),d(dr(d(z("flag-now-name"),x),d(rt(e.active===T0?v0:n instanceof $?n[0].name:""),x)),x))),d(Q_(r),x)))))),d(ob(e.world_map,r),x)))}else return Zn()}function lb(){let e=rd(F_,(n,r)=>{let s=11+7*n;return Ip(d(K("x",Zt(100+12.4223*r)),d(K("y",Zt(50-s/2)),d(K("width","6.71"),d(K("height",xe(s)),d(K("rx","3.355"),d(t1("animation-delay",xe(350+45*r)+"ms"),x)))))))}),t=(n,r)=>Mp(d(z("song-code-slot"),d(K("d",n),d(K("stroke-width",r),x))));return x1(d(z("song-code"),d(n1(D_),d(r1("_blank"),d(K("rel","noopener"),d(K("title","Scan with Spotify, or click to open: "+v0),x))))),d(Ou(d(K("viewBox","0 0 400 100"),x),d(Ip(d(z("song-code-card"),d(K("width","400"),d(K("height","100"),d(K("rx","8"),x))))),d(pc(d(z("song-code-ink"),x),d(Lp(d(K("cx","50"),d(K("cy","50"),d(K("r","30"),x)))),e)),d(pc(d(K("transform","translate(20 20)"),x),d(t("M14.6 39.19C19.25 38.07 24.04 37.83 28.82 38.51C33.6 39.18 38.14 40.72 42.3 43.09","3.6"),d(t("M13.51 30.46C18.93 29.27 24.49 29.06 30.04 29.84C35.58 30.61 40.87 32.35 45.75 34.99","4.6"),d(t("M12.29 20.65C18.58 19.38 25 19.19 31.41 20.08C37.8 20.98 43.93 22.94 49.63 25.9","5.7"),x)))),x)))),x))}function ab(e){return es(e.active)?ph(d(z("song-code-wrap"),x),d([M0(e)+"/"+xe(e.picks),lb()],x)):Zn()}function cb(e){if(e instanceof g){let t=e[0];return w1(d(z("error"),d(K("role","alert"),x)),d(rt(t),x))}else return Zn()}function fb(e){return e.code_open?Zn():Vr(d(z("icon-btn reveal-code"),d(K("title","Show code"),d(xr(L0),x))),d(rt("\u27E9"),x))}function ub(e){return it(d(z("canvas-area"),x),d(fb(e),d(b1(d(Ba("animation-canvas"),d(z("canvas"),x))),d(cb(e.error),d(ab(e),d(Vr(d(z(e.thanks_open?"thanks-btn open":"thanks-btn"),d(K("title","A note from the author"),d(xr(I0),x))),d(rt("thank you \u2665"),x)),x))))))}function pb(e){let t;return e.code_open?t="app":t="app code-hidden",it(d(z(t),x),d(it(d(z("code-col"),x),d(r5(L0),x)),d(it(d(z("anim-col"),x),d(ub(e),d(ib(e),d(rb(e),x)))),x)))}function N8(){let e=bh(Qg,Y_,pb),t=kh(e,"#app",void 0);if(!(t instanceof $))throw Un("let_assert",Kg,"app",943,"main","Pattern match failed, no pattern matched the value.",{value:t,start:31994,end:32043,pattern_start:32005,pattern_end:32010})}export{Zi as MapLoaded,nt as Model,E6 as Model$Model,L6 as Model$Model$0,M6 as Model$Model$1,X6 as Model$Model$10,Q6 as Model$Model$11,t8 as Model$Model$12,r8 as Model$Model$13,B6 as Model$Model$2,D6 as Model$Model$3,j6 as Model$Model$4,q6 as Model$Model$5,z6 as Model$Model$6,G6 as Model$Model$7,W6 as Model$Model$8,J6 as Model$Model$9,I6 as Model$Model$active,O6 as Model$Model$code_open,Y6 as Model$Model$country,S6 as Model$Model$drawings,N6 as Model$Model$error,F6 as Model$Model$paths,H6 as Model$Model$paused,n8 as Model$Model$picks,e8 as Model$Model$progress,U6 as Model$Model$shape_slider,A6 as Model$Model$source,V6 as Model$Model$speed,Z6 as Model$Model$thanks_open,K6 as Model$Model$world_map,C6 as Model$isModel,R8 as Msg$MapLoaded,v8 as Msg$MapLoaded$0,f8 as Msg$NameNewDrawing,p8 as Msg$NameNewDrawing$0,E8 as Msg$PickCountry,S8 as Msg$PickCountry$0,M8 as Msg$Progress,B8 as Msg$Progress$0,b8 as Msg$Restart,q_ as Msg$Restart$const,l8 as Msg$SelectDrawing,c8 as Msg$SelectDrawing$0,s8 as Msg$SetCode,i8 as Msg$SetCode$0,$8 as Msg$SetShape,h8 as Msg$SetShape$0,_8 as Msg$SetSpeed,w8 as Msg$SetSpeed$0,y8 as Msg$ToggleCode,L0 as Msg$ToggleCode$const,x8 as Msg$TogglePause,N_ as Msg$TogglePause$const,L8 as Msg$ToggleThanks,I0 as Msg$ToggleThanks$const,T8 as Msg$isMapLoaded,u8 as Msg$isNameNewDrawing,C8 as Msg$isPickCountry,A8 as Msg$isProgress,k8 as Msg$isRestart,a8 as Msg$isSelectDrawing,o8 as Msg$isSetCode,d8 as Msg$isSetShape,m8 as Msg$isSetSpeed,P8 as Msg$isToggleCode,g8 as Msg$isTogglePause,I8 as Msg$isToggleThanks,Ki as NameNewDrawing,ts as PickCountry,la as Progress,sa as Restart,Wi as SelectDrawing,Hi as SetCode,no as SetShape,Ji as SetSpeed,oa as ToggleCode,ra as TogglePause,ia as ToggleThanks,D8 as include_app_in_gallery,j8 as include_video_in_gallery,Qg as init,N8 as main,O8 as public_url,Y_ as update,F8 as video_url,pb as view};
