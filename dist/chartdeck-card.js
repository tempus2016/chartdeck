/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e=globalThis,t=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,o=Symbol(),r=new WeakMap;let n=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==o)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const o=this.t;if(t&&void 0===e){const t=void 0!==o&&1===o.length;t&&(e=r.get(o)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&r.set(o,e))}return e}toString(){return this.cssText}};const a=(e,...t)=>{const r=1===e.length?e[0]:t.reduce((t,o,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+e[r+1],e[0]);return new n(r,e,o)},i=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const o of e.cssRules)t+=o.cssText;return(e=>new n("string"==typeof e?e:e+"",void 0,o))(t)})(e):e,{is:s,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:u,getPrototypeOf:h}=Object,p=globalThis,m=p.trustedTypes,f=m?m.emptyScript:"",g=p.reactiveElementPolyfillSupport,y=(e,t)=>e,v={toAttribute(e,t){switch(t){case Boolean:e=e?f:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let o=e;switch(t){case Boolean:o=null!==e;break;case Number:o=null===e?null:Number(e);break;case Object:case Array:try{o=JSON.parse(e)}catch(e){o=null}}return o}},_=(e,t)=>!s(e,t),b={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:_};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),p.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=b){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const o=Symbol(),r=this.getPropertyDescriptor(e,o,t);void 0!==r&&l(this.prototype,e,r)}}static getPropertyDescriptor(e,t,o){const{get:r,set:n}=c(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){const a=r?.call(this);n?.call(this,t),this.requestUpdate(e,a,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??b}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const e=h(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const e=this.properties,t=[...d(e),...u(e)];for(const o of t)this.createProperty(o,e[o])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,o]of t)this.elementProperties.set(e,o)}this._$Eh=new Map;for(const[t,o]of this.elementProperties){const e=this._$Eu(t,o);void 0!==e&&this._$Eh.set(e,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const o=new Set(e.flat(1/0).reverse());for(const e of o)t.unshift(i(e))}else void 0!==e&&t.push(i(e));return t}static _$Eu(e,t){const o=t.attribute;return!1===o?void 0:"string"==typeof o?o:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const o of t.keys())this.hasOwnProperty(o)&&(e.set(o,this[o]),delete this[o]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const o=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((o,r)=>{if(t)o.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const t of r){const r=document.createElement("style"),n=e.litNonce;void 0!==n&&r.setAttribute("nonce",n),r.textContent=t.cssText,o.appendChild(r)}})(o,this.constructor.elementStyles),o}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,o){this._$AK(e,o)}_$ET(e,t){const o=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,o);if(void 0!==r&&!0===o.reflect){const n=(void 0!==o.converter?.toAttribute?o.converter:v).toAttribute(t,o.type);this._$Em=e,null==n?this.removeAttribute(r):this.setAttribute(r,n),this._$Em=null}}_$AK(e,t){const o=this.constructor,r=o._$Eh.get(e);if(void 0!==r&&this._$Em!==r){const e=o.getPropertyOptions(r),n="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:v;this._$Em=r;const a=n.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,o,r=!1,n){if(void 0!==e){const a=this.constructor;if(!1===r&&(n=this[e]),o??=a.getPropertyOptions(e),!((o.hasChanged??_)(n,t)||o.useDefault&&o.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,o))))return;this.C(e,t,o)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:o,reflect:r,wrapped:n},a){o&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==n||void 0!==a)||(this._$AL.has(e)||(this.hasUpdated||o||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,o]of e){const{wrapped:e}=o,r=this[t];!0!==e||this._$AL.has(t)||void 0===r||this.C(t,void 0,o,r)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[y("elementProperties")]=new Map,x[y("finalized")]=new Map,g?.({ReactiveElement:x}),(p.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const w=globalThis,$=e=>e,k=w.trustedTypes,M=k?k.createPolicy("lit-html",{createHTML:e=>e}):void 0,z="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,S="?"+E,A=`<${S}>`,j=document,C=()=>j.createComment(""),N=e=>null===e||"object"!=typeof e&&"function"!=typeof e,L=Array.isArray,F="[ \t\n\f\r]",T=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,O=/-->/g,P=/>/g,D=RegExp(`>|${F}(?:([^\\s"'>=/]+)(${F}*=${F}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),U=/'/g,I=/"/g,H=/^(?:script|style|textarea|title)$/i,W=e=>(t,...o)=>({_$litType$:e,strings:t,values:o}),R=W(1),q=W(2),B=Symbol.for("lit-noChange"),Z=Symbol.for("lit-nothing"),V=new WeakMap,G=j.createTreeWalker(j,129);function Y(e,t){if(!L(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==M?M.createHTML(t):t}class X{constructor({strings:e,_$litType$:t},o){let r;this.parts=[];let n=0,a=0;const i=e.length-1,s=this.parts,[l,c]=((e,t)=>{const o=e.length-1,r=[];let n,a=2===t?"<svg>":3===t?"<math>":"",i=T;for(let s=0;s<o;s++){const t=e[s];let o,l,c=-1,d=0;for(;d<t.length&&(i.lastIndex=d,l=i.exec(t),null!==l);)d=i.lastIndex,i===T?"!--"===l[1]?i=O:void 0!==l[1]?i=P:void 0!==l[2]?(H.test(l[2])&&(n=RegExp("</"+l[2],"g")),i=D):void 0!==l[3]&&(i=D):i===D?">"===l[0]?(i=n??T,c=-1):void 0===l[1]?c=-2:(c=i.lastIndex-l[2].length,o=l[1],i=void 0===l[3]?D:'"'===l[3]?I:U):i===I||i===U?i=D:i===O||i===P?i=T:(i=D,n=void 0);const u=i===D&&e[s+1].startsWith("/>")?" ":"";a+=i===T?t+A:c>=0?(r.push(o),t.slice(0,c)+z+t.slice(c)+E+u):t+E+(-2===c?s:u)}return[Y(e,a+(e[o]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),r]})(e,t);if(this.el=X.createElement(l,o),G.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(r=G.nextNode())&&s.length<i;){if(1===r.nodeType){if(r.hasAttributes())for(const e of r.getAttributeNames())if(e.endsWith(z)){const t=c[a++],o=r.getAttribute(e).split(E),i=/([.?@])?(.*)/.exec(t);s.push({type:1,index:n,name:i[2],strings:o,ctor:"."===i[1]?te:"?"===i[1]?oe:"@"===i[1]?re:ee}),r.removeAttribute(e)}else e.startsWith(E)&&(s.push({type:6,index:n}),r.removeAttribute(e));if(H.test(r.tagName)){const e=r.textContent.split(E),t=e.length-1;if(t>0){r.textContent=k?k.emptyScript:"";for(let o=0;o<t;o++)r.append(e[o],C()),G.nextNode(),s.push({type:2,index:++n});r.append(e[t],C())}}}else if(8===r.nodeType)if(r.data===S)s.push({type:2,index:n});else{let e=-1;for(;-1!==(e=r.data.indexOf(E,e+1));)s.push({type:7,index:n}),e+=E.length-1}n++}}static createElement(e,t){const o=j.createElement("template");return o.innerHTML=e,o}}function K(e,t,o=e,r){if(t===B)return t;let n=void 0!==r?o._$Co?.[r]:o._$Cl;const a=N(t)?void 0:t._$litDirective$;return n?.constructor!==a&&(n?._$AO?.(!1),void 0===a?n=void 0:(n=new a(e),n._$AT(e,o,r)),void 0!==r?(o._$Co??=[])[r]=n:o._$Cl=n),void 0!==n&&(t=K(e,n._$AS(e,t.values),n,r)),t}let J=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:o}=this._$AD,r=(e?.creationScope??j).importNode(t,!0);G.currentNode=r;let n=G.nextNode(),a=0,i=0,s=o[0];for(;void 0!==s;){if(a===s.index){let t;2===s.type?t=new Q(n,n.nextSibling,this,e):1===s.type?t=new s.ctor(n,s.name,s.strings,this,e):6===s.type&&(t=new ne(n,this,e)),this._$AV.push(t),s=o[++i]}a!==s?.index&&(n=G.nextNode(),a++)}return G.currentNode=j,r}p(e){let t=0;for(const o of this._$AV)void 0!==o&&(void 0!==o.strings?(o._$AI(e,o,t),t+=o.strings.length-2):o._$AI(e[t])),t++}};class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,o,r){this.type=2,this._$AH=Z,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=o,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=K(this,e,t),N(e)?e===Z||null==e||""===e?(this._$AH!==Z&&this._$AR(),this._$AH=Z):e!==this._$AH&&e!==B&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>L(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==Z&&N(this._$AH)?this._$AA.nextSibling.data=e:this.T(j.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:o}=e,r="number"==typeof o?this._$AC(e):(void 0===o.el&&(o.el=X.createElement(Y(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===r)this._$AH.p(t);else{const e=new J(r,this),o=e.u(this.options);e.p(t),this.T(o),this._$AH=e}}_$AC(e){let t=V.get(e.strings);return void 0===t&&V.set(e.strings,t=new X(e)),t}k(e){L(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let o,r=0;for(const n of e)r===t.length?t.push(o=new Q(this.O(C()),this.O(C()),this,this.options)):o=t[r],o._$AI(n),r++;r<t.length&&(this._$AR(o&&o._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=$(e).nextSibling;$(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}let ee=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,o,r,n){this.type=1,this._$AH=Z,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=n,o.length>2||""!==o[0]||""!==o[1]?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=Z}_$AI(e,t=this,o,r){const n=this.strings;let a=!1;if(void 0===n)e=K(this,e,t,0),a=!N(e)||e!==this._$AH&&e!==B,a&&(this._$AH=e);else{const r=e;let i,s;for(e=n[0],i=0;i<n.length-1;i++)s=K(this,r[o+i],t,i),s===B&&(s=this._$AH[i]),a||=!N(s)||s!==this._$AH[i],s===Z?e=Z:e!==Z&&(e+=(s??"")+n[i+1]),this._$AH[i]=s}a&&!r&&this.j(e)}j(e){e===Z?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}};class te extends ee{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===Z?void 0:e}}class oe extends ee{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==Z)}}class re extends ee{constructor(e,t,o,r,n){super(e,t,o,r,n),this.type=5}_$AI(e,t=this){if((e=K(this,e,t,0)??Z)===B)return;const o=this._$AH,r=e===Z&&o!==Z||e.capture!==o.capture||e.once!==o.once||e.passive!==o.passive,n=e!==Z&&(o===Z||r);r&&this.element.removeEventListener(this.name,this,o),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class ne{constructor(e,t,o){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(e){K(this,e)}}const ae={I:Q},ie=w.litHtmlPolyfillSupport;ie?.(X,Q),(w.litHtmlVersions??=[]).push("3.3.3");const se=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let le=class extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,o)=>{const r=o?.renderBefore??t;let n=r._$litPart$;if(void 0===n){const e=o?.renderBefore??null;r._$litPart$=n=new Q(t.insertBefore(C(),e),e,void 0,o??{})}return n._$AI(e),n})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return B}};le._$litElement$=!0,le.finalized=!0,se.litElementHydrateSupport?.({LitElement:le});const ce=se.litElementPolyfillSupport;ce?.({LitElement:le}),(se.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const de=1,ue=2,he=3,pe=4,me=e=>(...t)=>({_$litDirective$:e,values:t});let fe=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,o){this._$Ct=e,this._$AM=t,this._$Ci=o}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:ge}=ae,ye=e=>e,ve=()=>document.createComment(""),_e=(e,t,o)=>{const r=e._$AA.parentNode,n=void 0===t?e._$AB:t._$AA;if(void 0===o){const t=r.insertBefore(ve(),n),a=r.insertBefore(ve(),n);o=new ge(t,a,e,e.options)}else{const t=o._$AB.nextSibling,a=o._$AM,i=a!==e;if(i){let t;o._$AQ?.(e),o._$AM=e,void 0!==o._$AP&&(t=e._$AU)!==a._$AU&&o._$AP(t)}if(t!==n||i){let e=o._$AA;for(;e!==t;){const t=ye(e).nextSibling;ye(r).insertBefore(e,n),e=t}}}return o},be=(e,t,o=e)=>(e._$AI(t,o),e),xe={},we=(e,t=xe)=>e._$AH=t,$e=e=>{e._$AR(),e._$AA.remove()},ke=(e,t,o)=>{const r=new Map;for(let n=t;n<=o;n++)r.set(e[n],n);return r},Me=me(class extends fe{constructor(e){if(super(e),e.type!==ue)throw Error("repeat() can only be used in text expressions")}dt(e,t,o){let r;void 0===o?o=t:void 0!==t&&(r=t);const n=[],a=[];let i=0;for(const s of e)n[i]=r?r(s,i):i,a[i]=o(s,i),i++;return{values:a,keys:n}}render(e,t,o){return this.dt(e,t,o).values}update(e,[t,o,r]){const n=(e=>e._$AH)(e),{values:a,keys:i}=this.dt(t,o,r);if(!Array.isArray(n))return this.ut=i,a;const s=this.ut??=[],l=[];let c,d,u=0,h=n.length-1,p=0,m=a.length-1;for(;u<=h&&p<=m;)if(null===n[u])u++;else if(null===n[h])h--;else if(s[u]===i[p])l[p]=be(n[u],a[p]),u++,p++;else if(s[h]===i[m])l[m]=be(n[h],a[m]),h--,m--;else if(s[u]===i[m])l[m]=be(n[u],a[m]),_e(e,l[m+1],n[u]),u++,m--;else if(s[h]===i[p])l[p]=be(n[h],a[p]),_e(e,n[u],n[h]),h--,p++;else if(void 0===c&&(c=ke(i,p,m),d=ke(s,u,h)),c.has(s[u]))if(c.has(s[h])){const t=d.get(i[p]),o=void 0!==t?n[t]:null;if(null===o){const t=_e(e,n[u]);be(t,a[p]),l[p]=t}else l[p]=be(o,a[p]),_e(e,n[u],o),n[t]=null;p++}else $e(n[h]),h--;else $e(n[u]),u++;for(;p<=m;){const t=_e(e,l[m+1]);be(t,a[p]),l[p++]=t}for(;u<=h;){const e=n[u++];null!==e&&$e(e)}return this.ut=i,we(e,l),B}}),ze=e=>!!e&&"none"!==e.action;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Ee(e){return ze(e.tap_action)||ze(e.hold_action)||ze(e.double_tap_action)}function Se(e,t){let o,r,n=0,a=0,i=!1,s=!1;const l=o=>{const r=t(),n="tap"===o?r.tap_action:"hold"===o?r.hold_action:r.double_tap_action;ze(n)&&e.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,detail:{config:r,action:o}}))},c=()=>{void 0!==o&&clearTimeout(o),o=void 0},d=e=>{const r=e;r.button>0||(i=!0,s=!1,n=r.clientX,a=r.clientY,c(),ze(t().hold_action)&&(o=setTimeout(()=>{o=void 0,s=!0,l("hold")},500)))},u=e=>{if(!i)return;const t=e;Math.hypot(t.clientX-n,t.clientY-a)>10&&(c(),i=!1)},h=()=>{c(),i=!1},p=()=>{const e=i;c(),i=!1,e&&!s?ze(t().double_tap_action)?void 0!==r?(clearTimeout(r),r=void 0,l("double_tap")):r=setTimeout(()=>{r=void 0,l("tap")},250):l("tap"):s=!1},m=e=>{const t=e;t.repeat||"Enter"!==t.key&&" "!==t.key||(" "===t.key&&t.preventDefault(),l("tap"))},f=e=>{ze(t().hold_action)&&e.preventDefault()};return e.addEventListener("pointerdown",d),e.addEventListener("pointermove",u),e.addEventListener("pointerup",p),e.addEventListener("pointercancel",h),e.addEventListener("pointerleave",h),e.addEventListener("keydown",m),e.addEventListener("contextmenu",f),()=>{c(),void 0!==r&&clearTimeout(r),r=void 0,e.removeEventListener("pointerdown",d),e.removeEventListener("pointermove",u),e.removeEventListener("pointerup",p),e.removeEventListener("pointercancel",h),e.removeEventListener("pointerleave",h),e.removeEventListener("keydown",m),e.removeEventListener("contextmenu",f)}}const Ae={primary:{variable:"--primary-color",fallback:"#2f6fe4"},green:{variable:"--success-color",fallback:"#1fae7a"},amber:{variable:"--warning-color",fallback:"#f59e0b"},red:{variable:"--error-color",fallback:"#ef3b5a"},blue:{variable:"--info-color",fallback:"#2f6fe4"},purple:{variable:"--purple-color",fallback:"#8b6cff"},grey:{variable:"--grey-color",fallback:"#8e919a"}},je=Ae.grey.fallback;function Ce(e){return"string"==typeof e&&e.length<=200&&/^[\w#(),.%\s/+-]*$/.test(e)&&!/url\s*\(/i.test(e)}function Ne(e,t=!1,o=0){if(!(o>12||null===e||"object"!=typeof e))for(const[r,n]of Object.entries(e)){const e=t||/colou?r/i.test(r);if("string"==typeof n){if(e&&!Ce(n))throw new Error(`"${r}" must be a plain colour`)}else Ne(n,e,o+1)}}function Le(e){if(Object.prototype.hasOwnProperty.call(Ae,e)){const{variable:t,fallback:o}=Ae[e];return`var(${t}, ${o})`}return Ce(e)?e:je}function Fe(e){const t=Le(e);return{start:t,end:`color-mix(in srgb, ${t} 80%, #fff)`}}const Te=new Set(["amber"]);function Oe(e){if(Object.prototype.hasOwnProperty.call(Ae,e))return Te.has(e)?"dark":"light";const t=function(e){const t=e.trim().toLowerCase(),o=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(t);if(o){const e=o[1].length<=4?[...o[1]].map(e=>e+e).join(""):o[1],[t,r,n]=[0,2,4].map(t=>parseInt(e.slice(t,t+2),16));return[t,r,n,8===e.length?parseInt(e.slice(6,8),16)/255:1]}const r=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*(?:[,/]\s*([\d.]+)(%?)\s*)?\)$/.exec(t);if(r){const[e,t,o]=[r[1],r[2],r[3]].map(e=>Math.min(255,Number(e))),n=void 0===r[4]?1:Number(r[4])/(r[5]?100:1);return[e,t,o,Math.min(1,n)]}}(e);return t?t[3]<.5?"theme":function([e,t,o]){const r=e=>{const t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4};return.2126*r(e)+.7152*r(t)+.0722*r(o)}([t[0],t[1],t[2]])>.4?"dark":"light":"light"}function Pe(e,t){let o=t[0];for(const r of t){if(!(r.from<=e))break;o=r}return o}function De(e,t,o){const r=o?` ${o}`:"",n=[];return e.forEach((o,a)=>{const i=e[a+1],s=Le(o.color);o.label?n.push({color:s,text:o.label}):Number.isFinite(o.from)?i?n.push({color:s,text:`${t(o.from)}–${t(i.from)}${r}`}):n.push({color:s,text:`${t(o.from)}${r}+`}):i&&n.push({color:s,text:`< ${t(i.from)}${r}`})}),n}const Ue={battery:[{from:0,color:"red",label:"Low"},{from:20,color:"amber"},{from:50,color:"green"}],usage:[{from:0,color:"green"},{from:60,color:"amber"},{from:85,color:"red",label:"High"}],temperature:[{from:-50,color:"blue",label:"Cold"},{from:16,color:"green"},{from:24,color:"amber"},{from:28,color:"red",label:"Hot"}],none:void 0};var Ie={entity_not_found:"Entity not found",unavailable:"Unavailable",no_entities:"Add an entity in the editor to get started.",no_matches:"No entities match right now.",none_available:"None of these entities are available.",editor_section_entities:"Entities",editor_section_style:"Style",editor_section_chart:"Chart",editor_group_bars:"Bars",editor_group_gauges:"Gauges",editor_group_history:"History charts",editor_group_totals:"Parts of a total",editor_group_compare:"Comparisons",editor_group_distribution:"Distributions",editor_style_search:"Search styles",editor_style_no_match:"No styles match “{query}”",editor_suggested_for:"Suggested for {name}",editor_suggest_unit:"Matches {unit} readings",editor_suggest_history:"Draws its history",editor_all_styles:"All styles",editor_period_last:"Show the last",editor_period_unit:"Unit",editor_period_unit_hour:"Hours",editor_period_unit_day:"Days",editor_period_unit_week:"Weeks",editor_period_unit_month:"Months",editor_source:"Readings from",editor_source_history:"History (every change)",editor_source_statistics:"Long-term statistics",editor_derivative_transform:"Transform",editor_derivative_transform_none:"None (readings as they are)",editor_derivative_transform_derivative:"Rate of change",editor_rolling_transform_rolling:"Rolling window",editor_rolling_window:"Window",editor_rolling_stat:"Show",editor_rolling_stat_mean:"Mean",editor_rolling_stat_median:"Median",editor_rolling_stat_min:"Lowest",editor_rolling_stat_max:"Highest",editor_rolling_raw:"Keep the readings faint behind it",editor_derivative_unit_time:"Rate per",editor_derivative_unit_time_s:"Second",editor_derivative_unit_time_min:"Minute",editor_derivative_unit_time_h:"Hour",editor_derivative_unit_time_d:"Day",editor_derivative_smoothing:"Smooth over readings",editor_derivative_smoothing_time:"Smooth over time",editor_formula_heading:"Calculate from other entities",editor_formula:"Formula",editor_formula_var:"Entity for {name}",editor_source_current:"Current values",editor_source_energy:"Energy dashboard",editor_energy_flows:"Energy flows",editor_energy_split:"Export and battery charging below the axis",editor_curve:"Line shape",editor_curve_smooth:"Smooth",editor_curve_straight:"Straight",editor_curve_step:"Steps",editor_color_by:"Colour",editor_color_by_series:"One colour per entity",editor_color_by_bands:"By colour band",editor_labels:"Show values on the points",editor_series_color:"Line colour",editor_dash:"Dashed",editor_section_limits:"Limits",editor_section_colours:"Colours",editor_section_display:"Display",editor_section_actions:"Actions",editor_title:"Title",editor_style_bar:"Bar",editor_style_thin:"Thin",editor_style_segmented:"Segmented",editor_style_tank:"Tank",editor_style_battery:"Battery grid",battery_aria:"Battery levels: {levels}",editor_style_ring:"Ring",editor_style_needle:"Needle",editor_style_arc:"Arc",editor_gauge_help:"Angles are in degrees, clockwise from the top: -90 is the left, 90 the right. Leave them empty for the style's usual shape.",editor_start_angle:"Start angle",editor_end_angle:"End angle",editor_center:"In the middle",editor_center_mode_value:"The value",editor_center_mode_band:"The colour band's label",editor_center_mode_name:"The name",editor_center_mode_text:"My own text",editor_center_mode_none:"Nothing",editor_center_text:"Text",editor_tick_labels:"Numbers on the scale",editor_ghost:"Recent range behind the gauge",editor_ghost_off:"Off",editor_ghost_24h:"Last 24 hours",editor_ghost_7d:"Last 7 days",ghost_title_24h:"Last 24 hours: {min} to {max}, mean {mean}",ghost_title_7d:"Last 7 days: {min} to {max}, mean {mean}",editor_show_name:"Show name",editor_show_value:"Show value",editor_show_icon:"Show icon",editor_show_target:"Show target",editor_show_legend:"Show legend",editor_columns:"Columns",editor_sort:"Sort",editor_sort_none:"As listed",editor_sort_ascending:"Lowest first",editor_sort_descending:"Highest first",editor_decimals:"Decimals",editor_unit:"Unit",editor_animate:"Animate",editor_hide_unavailable:"Hide unavailable entities",editor_export:"Export menu",editor_limit:"Show at most",editor_include_heading:"Also show every entity that matches",editor_include_help:"New devices appear without editing the card. Pick several of one kind to match any of them; different kinds must all match.",editor_exclude_heading:"Leave out",editor_exclude_help:"Matched entities are left out if they match any of these.",editor_rules_add:"Add a matching rule",editor_rules_add_help:"New devices appear without editing the card.",editor_exclude_add:"Leave some out",editor_rule_device_class:"Device class",editor_rule_area:"Areas",editor_rule_floor:"Floors",editor_rule_label:"Labels",editor_rule_domain:"Domains",editor_rule_entity:"Entities",editor_tap_action:"Tap action",editor_hold_action:"Hold action",editor_double_tap_action:"Double tap action",editor_badge_entity:"Entity",editor_badge_style:"Look",editor_badge_style_value:"Value with icon",editor_badge_style_sparkline:"Sparkline",editor_badge_style_ring:"Ring",editor_badge_style_thin:"Thin bar",editor_badge_attribute:"Attribute (instead of the state)",editor_badge_name:"Name",editor_badge_hours:"Hours of history",editor_badge_show_name:"Show name",editor_badge_show_icon:"Show icon",editor_badge_icon:"Icon",editor_badge_min:"Minimum",editor_badge_max:"Maximum",editor_badge_unit:"Unit",editor_badge_decimals:"Decimals",editor_badge_color:"Colour without bands",editor_badge_bands:"Colour bands",editor_badge_bands_help:"The badge takes the colour of the band its value is in, as on the card.",editor_badge_actions:"Actions",editor_badge_tap_action:"Tap action",editor_badge_hold_action:"Hold action",editor_badge_double_tap_action:"Double tap action",feature_aria:"{name}, last {hours} h: {value}",editor_feature_entity:"Entity",editor_feature_entity_helper:"Empty: the tile's entity.",editor_feature_style_column:"Columns",editor_feature_style_bar:"Bar",editor_feature_fill:"Fill below the line",editor_feature_bands_help:"The chart takes the colour of the band its value is in. Without bands it takes the tile's colour.",editor_attribute:"Attribute (instead of the state)",editor_state_map:"States as numbers",editor_state_map_help:'Draw words like "heating" or "idle" as numbers, so they can be charted. The card still shows the word.',editor_state_map_state:"State",editor_state_map_number:"Number",editor_state_map_add:"Add state",editor_state_map_remove:"Remove state",editor_name:"Name",editor_icon:"Icon",editor_min:"Minimum",editor_max:"Maximum",editor_target:"Target",editor_none:"None",editor_card_setting:"card setting",editor_limit_default:"Default ({value})",editor_limit_number:"Number",editor_limit_entity:"Entity",editor_preset:"Preset",editor_preset_battery:"Battery (low is bad)",editor_preset_usage:"Usage (high is bad)",editor_preset_temperature:"Temperature",editor_preset_none:"None",editor_preset_custom:"Custom",editor_band_from:"From",editor_band_from_entity:"Start from an entity",editor_band_from_number:"Start from a number",editor_band_from_entity_label:"Starts at this entity",editor_band_color:"Colour",editor_band_custom_color:"CSS colour",editor_band_label:"Label",editor_band_icon:"Icon",editor_color_icon:"Colour icons to match their band",editor_color_primary:"Primary",editor_color_green:"Green",editor_color_amber:"Amber",editor_color_red:"Red",editor_color_blue:"Blue",editor_color_purple:"Purple",editor_color_grey:"Grey",editor_color_custom:"Custom…",editor_add_band:"Add band",editor_remove_band:"Remove band",editor_add_entity:"Add entity",editor_move_up:"Move up",editor_move_down:"Move down",editor_remove_entity:"Remove entity",editor_show_options:"Show options",editor_hide_options:"Hide options",editor_not_found:"{entity} (not found)",editor_severity:"Colours",annotation_at:"{label} at {time}",chart_calendar_all_day:"All day",chart_calendar_event:"Event",chart_calendar_more:"+{count} more",editor_orientation:"Direction",editor_orientation_horizontal:"Across",editor_orientation_vertical:"Upright",editor_value_axis:"Value labels",editor_value_grid:"Lines at each value label",editor_value_min:"Lowest value shown",editor_value_max:"Highest value shown",dist_median:"Median",dist_middle:"Middle half",dist_range:"Lowest – highest",dist_count:"Readings",editor_drill_down:"Tap a group to show what makes it up",drill_into:"{label}. Show what makes it up",drill_back:"Back to {name}",drill_top:"All",extremes_high:"High",extremes_low:"Low",extremes_average:"Avg",editor_extremes_max:"Mark the highest reading",editor_extremes_min:"Mark the lowest reading",editor_extremes_average:"Average",editor_extremes_average_none:"Don't show",editor_extremes_average_line:"Line across the chart",editor_extremes_average_figure:"Figure only",editor_extremes:"Mark highest, lowest and average",anomaly_title:"{name}: {value}, {sigma} from normal",anomaly_beyond_high:"over {limit}",anomaly_beyond_low:"under {limit}",editor_anomalies:"Mark readings far from normal",editor_anomalies_window:"Window",editor_anomalies_sigma:"How far out to mark, in standard deviations",editor_anomalies_color:"Marker colour",editor_anomalies_band:"Shade the normal band",normal_range_key:"Usual range",normal_range_percentiles:"{low}–{high} percentile",normal_range_days:"days back: {n}",normal_range_weekdays:"same weekday, weeks back: {n}",normal_range_above:"{name}: {value}, above the usual {low}–{high}",normal_range_below:"{name}: {value}, below the usual {low}–{high}",editor_normal_range:"Shade the usual range for the time of day",editor_normal_range_days:"Compare with",editor_normal_range_days_every_day:"Every day",editor_normal_range_days_same_weekday:"The same weekday",editor_normal_range_weeks:"Weeks back",editor_normal_range_low:"Low percentile",editor_normal_range_high:"High percentile",editor_normal_range_median:"Draw the median",editor_normal_range_marks:"Mark readings outside the range",editor_normal_range_color:"Marker colour",period_previous:"Previous period",period_next:"Next period",period_return:"Back to {label}",period_today:"Today",period_yesterday:"Yesterday",period_this_week:"This week",period_last_week:"Last week",period_this_month:"This month",period_last_month:"Last month",period_this_year:"This year",period_last_year:"Last year",period_last_hour:"Last hour",period_last_hours:"Last {n} hours",period_last_day:"Last day",period_last_days:"Last {n} days",period_last_week_rolling:"Last 7 days",period_last_weeks:"Last {n} weeks",period_last_month_rolling:"Last month",period_last_months:"Last {n} months",editor_color_by_shades:"Shades of one colour",editor_shade_color:"Shade colour",editor_show_percent:"Show each share as a percentage",editor_center_total:"Total",editor_center_average:"Average",editor_center_none:"Nothing",parts_total:"Total",parts_average:"Average",parts_aria:"{style} of {names}",editor_style_scatter:"Scatter",editor_style_bubble:"Bubble",editor_against:"Along the bottom",editor_against_entity:"The first entity",editor_against_time:"Time",editor_dot_size:"Dot size (px)",editor_jitter:"Jitter (px)",editor_min_size:"Smallest bubble (px)",editor_max_size:"Largest bubble (px)",editor_dot_color:"Dot colour",editor_xy_x_axis:"Labels along the bottom",scatter_needs_two:"Add a second entity. The first goes along the bottom, the others up the side.",bubble_needs_three:"Add three entities: one along the bottom, one up the side, and one for the size of each bubble.",scatter_role_x:"Across",bubble_role_size:"Size",chart_total:"Total",editor_x_min:"Lowest value across",editor_x_max:"Highest value across",editor_scatter_fit:"Fit line",editor_scatter_fit_none:"None",editor_scatter_fit_linear:"Straight line (least squares)",editor_scatter_now_point:"Ring where they are now",scatter_fit_slope:"{value} per {unit}",scatter_fit_slope_plain:"Slope {value}",scatter_fit_r2:"R² {value}",scatter_now:"Now",zoom_reset:"Reset zoom",zoom_window:"Shown: {from} to {to}",zoom_window_label:"Part of the chart shown",editor_zoom:"Zoom and pan",editor_overview:"Overview strip below the chart",editor_annotations:"Annotations",editor_annotation_type:"Kind",editor_annotation_type_line:"Line at a value",editor_annotation_type_band:"Shaded band of values",editor_annotation_type_time:"Marks at set times",editor_annotation_type_state:"Marks when an entity changes",editor_annotation_type_point:"Label on a reading",editor_annotation_type_calendar:"Events from a calendar",editor_annotation_add_line:"Line",editor_annotation_add_band:"Band",editor_annotation_add_time:"Times",editor_annotation_add_state:"State changes",editor_annotation_add_point:"Point label",editor_annotation_add_calendar:"Calendar events",editor_annotation_add:"Add an annotation:",editor_annotation_value:"Value",editor_annotation_from:"From",editor_annotation_to:"To",editor_annotation_times:"Times",editor_annotation_entity:"Entity",editor_annotation_series:"Series (blank for the first)",editor_annotation_state:"State (blank for every change)",editor_annotation_shade:"Shade while in this state",editor_annotation_at:"Reading",editor_annotation_at_max:"Highest",editor_annotation_at_min:"Lowest",editor_annotation_at_last:"Latest",editor_annotation_at_first:"First",editor_annotation_label:"Label",editor_annotation_color:"Colour",editor_annotation_dash:"Dashed",editor_annotation_history:"Follow the entity's history (stepped)",editor_annotation_zone:"Shade",editor_annotation_zone_none:"Nothing",editor_annotation_zone_above:"Above the line",editor_annotation_zone_below:"Below the line",editor_annotation_severity:"Shade colours by the line's value (optional bands)",editor_annotation_remove:"Remove annotation",editor_annotation_calendar:"Calendar",editor_annotation_calendar_match:"Only events containing (blank for all)",editor_annotation_calendar_shade:"Shade each event's length",editor_zones:"Shade the severity bands behind the chart",editor_period_calendar:"Period",editor_period_calendar_rolling:"The last…",editor_period_calendar_day:"Today",editor_period_calendar_week:"This week",editor_period_calendar_month:"This month",editor_period_calendar_year:"This year",editor_period_offset:"Periods back (0 is the current one)",editor_period_until:"Draw up to",editor_period_until_now:"Now",editor_period_until_end:"The end of the period",editor_period_navigate:"Show previous and next buttons",editor_group_by:"Group readings by",editor_group_by_none:"Don't group",editor_group_by_hour:"Hour",editor_group_by_day:"Day",editor_group_by_week:"Week",editor_group_by_month:"Month",editor_aggregate:"Combine with",compare_series:"{name}, {offset}",compare_hours_earlier:"{n} h earlier",compare_days_earlier:"{n} days earlier",compare_weeks_earlier:"{n} weeks earlier",compare_months_earlier:"{n} months earlier",compare_years_earlier:"{n} years earlier",editor_compare:"Compare with earlier spans (drawn faintly behind)",editor_compare_style:"Colour of the earlier spans",editor_compare_style_grey:"Grey",editor_compare_style_series:"Faded series colour",editor_aggregate_mean:"Average",editor_aggregate_sum:"Sum",editor_aggregate_min:"Lowest",editor_aggregate_max:"Highest",editor_aggregate_first:"First",editor_aggregate_last:"Last",editor_aggregate_change:"Change (meters that count up)",editor_cumulative_transform:"Transform",editor_cumulative_transform_none:"None (readings as they are)",editor_cumulative_transform_cumulative:"Running total",editor_cumulative_reset:"Running total starts again",editor_cumulative_reset_none:"Never (from the left edge)",editor_cumulative_reset_day:"Every day",editor_cumulative_reset_week:"Every week",editor_cumulative_reset_month:"Every month",editor_cumulative_reset_billing:"Every month on a billing day",editor_cumulative_billing_day:"Billing day of the month (1–28)",editor_x_axis:"Time labels",editor_y_axis:"Value labels",editor_axis_labels:"Axis labels",editor_axis_labels_outside:"Beside the chart",editor_axis_labels_inside:"Over the chart",editor_grid_horizontal:"Lines across",editor_grid_vertical:"Lines down",editor_y_min:"Lowest value shown",editor_y_max:"Highest value shown",editor_y_scale:"Value scale",editor_y_scale_linear:"Even steps",editor_y_scale_log:"Logarithmic (powers of ten)",editor_tooltip:"Show values on hover or touch",editor_keyboard_nav:"Read values with the keyboard",editor_keyboard_nav_helper:"The chart is one Tab stop: arrow keys move between readings and series, Enter opens the series, Esc stops.",editor_point_action:"Tapping a point",editor_point_action_none:"Does nothing",editor_point_action_history:"Opens History there",editor_point_action_window:"History window",editor_point_action_window_helper:"Like 30min, 2h or 1d, centred on the point. A grouped point opens its whole group.",history_open:"Open in History",editor_line_width:"Line width (px)",editor_dots:"Dot at each reading",editor_on_top:"Draw above the other lines",editor_when_entity:"Entity",editor_when_state:"is in state",editor_when_above:"is above",editor_when_below:"is below",editor_when_card_entity:"Entity",editor_when_card_state:"is in state",editor_when_card_above:"is above",editor_when_card_below:"is below",editor_when_ghost:"Faint line of the hidden readings",editor_when_strip:"Strip showing when it held",when_strip_label:"Shown while {condition}",editor_now_marker:"Now line",editor_now_marker_off:"Off",editor_now_marker_line:"Line only",editor_now_marker_time:"Line and the time",editor_now_marker_countdown:"Line and a countdown to the next set time",now_marker_countdown:"{label} in {duration}",now_marker_next:"Next in {duration}",editor_compact:"Compact",editor_header:"Names and values",editor_header_above:"Above the chart",editor_header_over:"Over the chart",editor_header_hidden:"Hidden",editor_legend_toggle:"Tap a name to hide or show it",editor_table_toggle:"Chart | Table switch",editor_table_toggle_helper:"Adds a switch to show the readings as a table. The choice is remembered in this browser.",editor_table_change:"Table: change from average",editor_labels_show:"Which readings",editor_labels_show_all:"All (as many as fit)",editor_labels_show_last:"The latest",editor_labels_show_minmax:"Highest and lowest",editor_labels_show_ends:"First and latest",editor_labels_position:"Label position",editor_labels_position_auto:"Above peaks, below dips",editor_labels_position_above:"Above",editor_labels_position_below:"Below",editor_labels_position_center:"On the point",editor_labels_overlap:"Let labels overlap",editor_sync:"Sync group",editor_multiples:"A small chart for each entity",editor_multiples_scale:"Value scale",editor_multiples_scale_auto:"The same when the units match",editor_multiples_scale_shared:"The same for every chart",editor_multiples_scale_independent:"Each chart its own",editor_multiples_columns:"Columns (empty fits the card)",forecast_label:"Forecast",forecast_series:"{name} forecast",editor_forecast_title:"Forecast",editor_forecast_entity:"Forecast entity",editor_forecast_attribute:"Attribute",editor_forecast_value_key:"Value key",editor_forecast_time_key:"Time key",editor_forecast_type:"Weather forecast",editor_forecast_type_hourly:"Hourly",editor_forecast_type_daily:"Daily",editor_forecast_type_twice_daily:"Twice daily",editor_forecast_multiply:"Multiply values by",editor_forecast_hours:"Show forecasts this far ahead",editor_set_point:"Show the set point",editor_shading:"Shade while heating or cooling",editor_shade_fan:"Shade while only the fan runs",editor_current_color:"Temperature colour",editor_set_point_color:"Set point colour",editor_heating_color:"Heating colour",editor_cooling_color:"Cooling colour",editor_days:"Days (more than 1 shows the average day)",editor_day_clock_center_total:"Time on",editor_day_clock_center_now:"The time now",editor_day_clock_center_none:"Nothing",editor_bucket:"One bar for every",editor_bucket_15:"15 minutes",editor_bucket_30:"30 minutes",editor_bucket_60:"Hour",editor_aggregate_auto:"Automatic (change for meters, else average)",editor_ring_color:"Colour",editor_active:"Counts as on",editor_entity_options_none:"Add an entity above first.",editor_hierarchy_group_by:"Group by",editor_group_by_floor:"Floor",editor_group_by_area:"Area",editor_group_by_device:"Device",editor_group_by_label:"Label",editor_entity_groups:"Own group",editor_bar_labels:"Text on the bars",editor_bar_labels_state:"State",editor_bar_labels_duration:"How long",editor_bar_labels_both:"State and how long",editor_bar_labels_none:"None",editor_timeline_legend:"Legend of states",editor_timeline_legend_above:"Above the chart",editor_timeline_legend_hidden:"Hidden",editor_state_colors:"State colours",editor_state_colors_help:"A palette name (amber, green, blue, red, purple, grey, primary) or any CSS colour.",editor_state_colors_state:"State",editor_state_colors_color:"Colour",editor_state_colors_add:"Add a state colour",editor_state_colors_remove:"Remove",editor_timeline_group:"Group (rows with the same group share a heading)",editor_points_per_hour:"Points per hour (0 draws every reading)",editor_graph:"Graph",editor_graph_line:"Line",editor_graph_bar:"Bars",editor_graph_none:"None (value only)",editor_fill:"Fill under the line",editor_fill_solid:"Solid",editor_fill_fade:"Fade",editor_fill_none:"None",editor_points:"Dots on the line",editor_points_hover:"On hover",editor_points_always:"Always",editor_points_never:"Never",editor_trend_labels:"Highest and lowest labels",editor_labels_hover:"On hover",editor_labels_always:"Always",editor_labels_never:"Never",editor_height:"Graph height (per 500 px of width)",editor_bar_spacing:"Space between bars (px)",editor_color_transition:"Band colours",editor_color_transition_smooth:"Blend",editor_color_transition_hard:"Change at each band",editor_extrema:"Show lowest and highest",editor_average:"Show average",editor_trend_legend:"Legend (two or more entities)",editor_trend_y_min:"Lowest value",editor_trend_y_max:"Highest value",editor_min_range:"Smallest range shown",editor_y_min_secondary:"Right axis lowest",editor_y_max_secondary:"Right axis highest",editor_min_range_secondary:"Right axis smallest range",editor_value_factor:"Scale by 10 to the power of",editor_align_header:"Name and icon",editor_align_header_default:"Spread out",editor_align_header_left:"Left",editor_align_header_right:"Right",editor_align_header_center:"Centre",editor_align_icon:"Icon",editor_align_icon_right:"Right of the name",editor_align_icon_left:"Left of the name",editor_align_icon_state:"Beside the value",editor_align_state:"Value",editor_align_state_left:"Left",editor_align_state_right:"Right",editor_align_state_center:"Centre",editor_font_size:"Value size (%)",editor_font_size_header:"Name size (px)",editor_color_name:"Colour the name",editor_color_value:"Colour the value",editor_trend_color_icon:"Colour the icon",editor_trend_group:"No background (inside another card)",editor_icon_image:"Image instead of the icon (URL)",editor_trend_tooltip:"Show the value under the pointer",editor_y_axis_side:"Axis",editor_y_axis_side_primary:"Left",editor_y_axis_side_secondary:"Right (its own scale)",editor_entity_aggregate:"Combine with",editor_fixed_value:"Draw the current value as a flat line",editor_show_state:"Show its value beside the main one",editor_show_indicator:"Colour dot by the value",editor_show_graph:"On the graph",editor_show_line:"Line",editor_show_fill:"Fill",editor_show_points:"Dots",editor_show_legend_entity:"In the legend",editor_show_legend_state:"Value in the legend",editor_sectors:"Directions",editor_sectors_4:"4 (N, E, S, W)",editor_sectors_8:"8 (N, NE, E…)",editor_sectors_16:"16 (N, NNE, NE…)",editor_calm:"Calm below",editor_wind_roles:"The first entity is the wind direction, in degrees or compass points such as SW. The second is the wind speed: without one, the petals only show how often the wind came from each way.",editor_wind_now:"Direction: {direction}. Speed: {speed}.",editor_wind_none:"none",editor_wind_statistics:"Long-term statistics give each hour's average direction. That is only right across north when the sensor records direction as an angle (state class measurement_angle); otherwise an hour swinging between NNW and NNE averages to south. History is exact.",editor_style_area:"Area",editor_stack:"Stack",editor_stack_none:"Don't stack",editor_stack_normal:"On top of each other",editor_stack_percent:"To 100 %",editor_negative_color:"Colour below zero",editor_style_beeswarm:"Beeswarm",editor_place_by:"Place each dot by",editor_place_by_value:"Its value",editor_place_by_time_of_day:"The time of day it happened",editor_size_by_value:"Bigger dots for bigger values",swarm_readings:"{n} readings",swarm_events:"{n} times on",swarm_shown:"Dots shown",swarm_none:"No readings",swarm_no_change:"No change: {value}",swarm_held:"Held all period",swarm_earliest_latest:"Earliest – latest",swarm_lowest_highest:"Lowest – highest",editor_style_strip_plot:"Strip plot",strip_median_value:"Median {value}",strip_mean_value:"Average {value}",strip_mean:"Average",editor_strip_marker:"Line across each row at",editor_strip_marker_median:"The median",editor_strip_marker_mean:"The average",editor_strip_marker_none:"No line",editor_strip_jitter:"Spread across the row",editor_fill_color:"Colour",editor_style_box:"Box plot",box_aria:"Box plot of {names}",box_highest:"Highest",box_upper_quartile:"Upper quartile",box_median:"Median",box_lower_quartile:"Lower quartile",box_lowest:"Lowest",box_mean:"Average",box_count:"Readings",box_outliers:"Outliers",editor_whiskers:"Whiskers reach",editor_whiskers_tukey:"1.5 × box height (outliers as dots)",editor_whiskers_range:"The lowest and highest",editor_readings:"Show each reading as a dot",editor_box_color:"Box colour",editor_style_bullet:"Bullet",editor_ranges:"Ranges behind the bar",editor_ranges_shades:"Shades of grey",editor_ranges_colours:"Colour band colours",compare_target:"target {target}",chart_aria:"{style} chart of {names}",keyboard_nav_label:"{chart}. Arrow keys read the values, Enter opens the series, Esc stops.",keyboard_nav_point:"{name}, {time}: {value}",summary_rose:"Rose from {from} to {to} over {span}.",summary_fell:"Fell from {from} to {to} over {span}.",summary_level:"Ended about where it started, at {value}, over {span}.",summary_peak:"Peak {value} at {time}.",summary_low:"Low {value} at {time}.",summary_now_rising:"Now rising.",summary_now_falling:"Now falling.",summary_now_steady:"Now steady.",summary_series:"{name}: {text}",editor_summary_text:"Summary for screen readers",editor_summary_text_helper:"Empty or auto writes one from the readings; off leaves it out; anything else is read out as written.",editor_summary_show:"Show the summary under the chart",editor_style_candlestick:"Candlestick",editor_candle_by:"One candle per",editor_under_aggregate:"Entities underneath: combine readings with",editor_up_color:"Colour when it rose",editor_down_color:"Colour when it fell",editor_underneath:"Draw the other entities underneath as",editor_underneath_columns:"Columns",editor_underneath_line:"A line",candle_open:"Open",candle_high:"High",candle_low:"Low",candle_close:"Close",candle_week_of:"Week of {date}",editor_style_climate:"Climate",climate_set_point:"Set point",climate_range:"{low} – {high}",climate_not_thermostat:"{name} is not a thermostat. Pick a climate entity.",climate_action_heating:"Heating",climate_action_preheating:"Preheating",climate_action_cooling:"Cooling",climate_action_defrosting:"Defrosting",climate_action_drying:"Drying",climate_action_fan:"Fan",climate_action_idle:"Idle",climate_action_off:"Off",editor_style_column:"Column",editor_group_by_auto:"Automatic",editor_range:"Lowest to highest in each column",editor_rounded:"Rounded ends",editor_column_labels:"Show values on the columns",editor_error_bars:"Error bars (spread in each column)",editor_error_bars_none:"None",editor_error_bars_std:"Mean ± one standard deviation",editor_error_bars_min_max:"The lowest and highest",editor_error_bars_ci95:"95 % confidence interval of the mean",error_bars_tooltip:"{value} ({low} – {high})",editor_column_color:"Colour",editor_style_combined:"Combined",editor_series_type:"Draw as",editor_series_type_line:"Line",editor_series_type_column:"Columns",editor_series_type_area:"Area",editor_series_axis:"Value axis",editor_series_axis_auto:"Automatic (by unit)",editor_series_axis_left:"Left",editor_series_axis_right:"Right",editor_series_aggregate:"Combine with",editor_series_aggregate_auto:"As the card",editor_series_aggregate_mean:"Average",editor_series_aggregate_sum:"Sum",editor_series_aggregate_min:"Lowest",editor_series_aggregate_max:"Highest",editor_series_aggregate_first:"First",editor_series_aggregate_last:"Last",editor_series_aggregate_change:"Change (meters that count up)",editor_style_day_clock:"24-hour clock",day_clock_times_one:"once",day_clock_times:"{n} times",day_clock_a_day:"{text} a day",day_clock_busiest:"{total} · busiest {time}",day_clock_peak:"peak {value} at {time}",day_clock_state:"{name} {state}",day_clock_per_day:"{label} per day",day_clock_no_data:"Nothing recorded",day_clock_now:"Now",day_clock_on:"on",day_clock_average:"Average day · last {n} days",day_clock_on_days:"on {on} of {of} days",day_clock_so_far:"{duration} so far",day_clock_range:"{from} – {to}",day_clock_average_value:"{value} on average",editor_style_cycle_plot:"Cycle plot",cycle_note_week:"Average of each hour over {n} weeks",cycle_note_hour:"Each hour, day by day, over {n} weeks",cycle_note_month:"Each day of the month, month by month, over {n} weeks",cycle_mean_legend:"Panel average",cycle_panel_average:"{name} average",editor_cycle_plot_cycle:"One panel per",editor_cycle_plot_cycle_day_of_week:"Day of the week (its hours)",editor_cycle_plot_cycle_hour_of_day:"Hour of the day (day by day)",editor_cycle_plot_cycle_day_of_month:"Day of the month (month by month)",editor_cycle_plot_weeks:"Weeks",editor_style_duration_curve:"Duration curve",editor_duration_markers:"Values to mark (e.g. 2, 5)",editor_duration_skip_zero:"Leave out time at zero",duration_marker:"Above {value} for {share} of the time",duration_tooltip:"At or above this for {share} of the time",editor_style_dumbbell:"Dumbbell",editor_ends:"Compare",editor_ends_range:"Lowest and highest in the period",editor_ends_then:"Start of the period and now",editor_ends_target:"Target and now",editor_show_now:"Mark the current value",dumbbell_low:"Low",dumbbell_high:"High",dumbbell_now:"Now",dumbbell_target:"Target",dumbbell_ago_hour_one:"An hour ago",dumbbell_ago_hour:"{n} hours ago",dumbbell_ago_day_one:"A day ago",dumbbell_ago_day:"{n} days ago",dumbbell_ago_week_one:"A week ago",dumbbell_ago_week:"{n} weeks ago",dumbbell_ago_month_one:"A month ago",dumbbell_ago_month:"{n} months ago",dumbbell_no_value:"No value",editor_style_funnel:"Funnel",editor_funnel_shape:"Shape",editor_funnel_shape_funnel:"Funnel (first stage at the top)",editor_funnel_shape_pyramid:"Pyramid (first stage at the bottom)",editor_funnel_percent_of:"Percentages",editor_funnel_percent_of_first:"Share of the first stage",editor_funnel_percent_of_previous:"Share of the stage before",editor_funnel_percent_of_none:"Don't show",editor_funnel_color_by:"Colour",editor_funnel_color_by_series:"One colour per entity",editor_funnel_color_by_bands:"By colour band",funnel_aria:"{style} of {names}",editor_style_grouped_bars:"Grouped bars",editor_mode:"Bars",editor_mode_grouped:"Side by side",editor_mode_stacked:"Stacked",editor_mode_percent:"Stacked to 100 %",editor_bars_color_by:"Colour",editor_bars_color_by_series:"One colour per series",editor_bars_color_by_bands:"By colour band",editor_bar_group:"Row",editor_bar_series:"Series",editor_bar_color:"Bar colour",grouped_bars_aria:"Bar chart of {names}",editor_style_heatmap:"Heatmap",heatmap_aria:"Heatmap of {name}",heatmap_hours:"Days averaged",heatmap_empty:"No readings",editor_grid:"Layout",editor_grid_hours:"Hour by weekday",editor_grid_calendar:"Calendar (a day per cell)",editor_color_by_scale:"Smooth scale",editor_cell_shape:"Cells",editor_cell_shape_square:"Square",editor_cell_shape_rounded:"Rounded",editor_cell_shape_hexagon:"Hexagon",editor_color_min:"Lowest colour at",editor_color_max:"Highest colour at",editor_legend:"Legend",editor_style_spiral:"Spiral",spiral_aria:"Spiral of {name}, {n} turns",spiral_turn_day_note:"{n} days, one turn a day",spiral_turn_week_note:"{n} weeks, one turn a week",spiral_inner_oldest:"Oldest in the middle, newest outside",editor_spiral_turn:"One turn per",editor_spiral_turn_day:"Day",editor_spiral_turn_week:"Week",editor_spiral_turns:"Turns",editor_spiral_ring_width:"Ring width",editor_style_histogram:"Histogram",editor_count:"Count",editor_count_time:"Time spent in each range",editor_count_readings:"Readings in each range",editor_show_as:"Show as",editor_show_as_percent:"Share of the whole (%)",editor_show_as_total:"Hours or readings",editor_bins:"Number of bins (empty: automatic)",editor_bin_width:"Bin width (wins over the number)",editor_bars:"Two or more entities",editor_bars_side:"Bars side by side",editor_bars_overlap:"Bars over each other",editor_hist_x_axis:"Value labels along the bottom",histogram_readings:"{n} readings",histogram_reading:"1 reading",editor_style_line:"Line",chart_loading:"Loading history…",chart_error:"Couldn't load history: {error}",energy_loading:"Loading the Energy dashboard settings…",energy_error:"Couldn't read the Energy dashboard settings: {error}",energy_none:"The Energy dashboard has none of these flows set up yet.",energy_flow_grid_import:"Grid import",energy_flow_grid_export:"Grid export",energy_flow_solar:"Solar",energy_flow_battery_out:"Battery out",energy_flow_battery_in:"Battery in",energy_flow_gas:"Gas",energy_flow_water:"Water",energy_flow_devices:"Devices",energy_node_home:"Home",energy_node_untracked:"Untracked use",energy_node_home_use:"Used at home",chart_no_data:"No readings in this period.",legend_toggle_hint:"Tap to hide or show. Hold to show only this one.",legend_toggle_all_hidden:"Every series is hidden. Tap a name to show it again.",table_toggle_group:"Show as",table_toggle_chart:"Chart",table_toggle_table:"Table",table_time:"Time",table_hour:"Hour",table_day:"Day",table_week:"Week",table_month:"Month",table_vs_average:"vs avg",table_vs_average_of:"{name}, change from its average",table_so_far:"so far",table_caption_latest:"{period}, latest {shown} of {total} rows",export_menu:"Export",export_png:"Save as PNG",export_png_hint:"picture, 2×",export_svg:"Save as SVG",export_svg_hint:"vector",export_csv:"Copy CSV",export_csv_hint:"plotted values",export_yaml:"Copy YAML",export_yaml_hint:"this card's config",export_copied:"Copied",export_saved:"Saved",export_saved_file:"Saved as a file: the clipboard isn't available here",export_failed:"Couldn't export from this browser",chart_log_nothing:"Nothing above zero to draw on a log scale.",editor_style_lollipop:"Lollipop",editor_style_pictograph:"Pictograph",editor_unit_icon:"Icon (each entity can have its own)",editor_per_icon:"Each icon stands for (empty: automatic)",editor_group_size:"Icons per group (0: no groups)",editor_partial:"Part-fill an icon for fractions",editor_style_pie:"Pie / donut",editor_shape:"Shape",editor_shape_donut:"Donut",editor_shape_pie:"Pie",editor_center_label:"Line under the total",editor_gap:"Space between slices",editor_gradient:"Gradient fills",editor_style_polar_area:"Polar area",editor_polar_scale:"Scale",editor_polar_scale_shared:"One scale for all, from 0 to the largest value",editor_polar_scale_limits:"Each slice from its entity's minimum to maximum",editor_polar_color_by:"Colour",editor_polar_color_by_series:"One colour per entity",editor_polar_color_by_shades:"Shades of one colour, darker for more",editor_polar_color_by_bands:"By colour band",editor_polar_color:"Colour for shades",polar_area_aria:"Polar area chart of {names}",editor_style_radar:"Radar",editor_radar_scale:"Scale",editor_radar_scale_limits:"Each axis from its entity's minimum to maximum",editor_radar_scale_shared:"One scale for all, from 0 to the largest value",editor_radar_fill:"Fill the shapes",editor_radar_axis:"Axis name",radar_aria:"Radar chart of {names}",radar_other:"Other",editor_style_range_area:"Range area",editor_mean:"Draw the average as a line",editor_range_color:"Colour",editor_style_rings:"Rings",editor_rings_start_angle:"Start angle (0 is the top)",editor_rounded_ends:"Rounded ends",editor_style_sankey:"Sankey (flow)",editor_link_color:"Colour flows by",editor_link_color_auto:"Where they come from, or where they go after a middle node",editor_link_color_source:"Where they come from",editor_link_color_target:"Where they go",editor_from:"Flows from",editor_to:"Flows to",editor_flow_color:"Flow colour",sankey_aria:"Flow chart: {flows}",sankey_flow:"{from} to {to} {value}",sankey_no_flows:'Give each entity a "Flows from" and a "Flows to" in its options.',sankey_nothing:"Nothing is flowing right now.",energy_nothing_flowed:"Nothing flowed in this period.",editor_style_chord:"Chord (flows round a circle)",editor_chord_pad:"Gap between nodes",editor_chord_ribbon_opacity:"Ribbon opacity",chord_aria:"Chord diagram: {flows}",editor_style_slope:"Slope",editor_measure:"Compare",editor_measure_value:"The reading then and now",editor_measure_change:"How much it rose in each period (meters)",editor_color_by_direction:"Up or down",editor_color_by_group:"By group",editor_increase:"A rise is",editor_increase_bad:"Bad (red)",editor_increase_good:"Good (green)",editor_group:"Group",slope_now:"Now",slope_ago:"{n} {unit} ago",slope_ago_one:"A {unit} ago",slope_previous:"Previous {n} {unit}",slope_previous_one:"Previous {unit}",slope_last:"Last {n} {unit}",slope_last_one:"Last {unit}",slope_unit_hour:"hour",slope_unit_hour_other:"hours",slope_unit_day:"day",slope_unit_day_other:"days",slope_unit_week:"week",slope_unit_week_other:"weeks",slope_unit_month:"month",slope_unit_month_other:"months",slope_entity_aria:"{name}, {from} to {to}",slope_no_reading:"no reading",editor_style_sparkline:"Sparklines",editor_spark:"Sparkline",editor_spark_line:"Line",editor_spark_area:"Area",editor_spark_column:"Columns",editor_spark_bar:"Bar under the name and value",editor_spark_color:"Colour",spark_aria:"Trend of {name}",editor_style_streamgraph:"Streamgraph",editor_baseline:"Shape",editor_baseline_wiggle:"Streamgraph (flowing)",editor_baseline_centre:"Centred",editor_baseline_share:"Share of the total (100 %)",editor_baseline_zero:"Stacked from zero",editor_stream_order:"Order",editor_stream_order_inside_out:"Biggest in the middle",editor_stream_order_listed:"As listed, first at the bottom",editor_stream_labels:"Names on the streams",editor_stream_curve:"Edges",stream_total:"Total",editor_style_sunburst:"Sunburst",editor_style_icicle:"Icicle",editor_sunburst_shape:"Shape",editor_sunburst_shape_full:"Full circle",editor_sunburst_shape_half:"Half circle",editor_hierarchy_color_by:"Colour",editor_hierarchy_color_by_group:"One colour per group",editor_hierarchy_color_by_bands:"By colour band",hierarchy_total:"Total",hierarchy_other:"Other",hierarchy_empty:"Nothing to show: no entity has a value above zero.",hierarchy_no_reading:"No reading:",sunburst_aria:"Sunburst of {names}",icicle_aria:"Icicle chart of {names}",editor_style_timeline:"State timeline",timeline_no_states:"No states recorded in this period.",timeline_for:"for {duration}",timeline_now:"Now",timeline_measurement:"Readings, not states: a line chart suits this one",editor_style_state_duration:"Time in each state",editor_state_duration_states:"States to show, bottom first (empty: every state)",editor_style_treemap:"Treemap",editor_treemap_color_by:"Colour",editor_treemap_color_by_group:"One colour per group",editor_treemap_color_by_bands:"By colour band",treemap_aria:"Treemap of {names}",treemap_total:"{value} in all",treemap_empty:"Nothing to show: no entity has a value above zero.",treemap_no_reading:"No reading:",treemap_other:"Other",editor_style_marimekko:"Marimekko",editor_marimekko_segment_labels:"Text on each part",editor_marimekko_segment_labels_percent:"Share of its column",editor_marimekko_segment_labels_value:"Value",editor_marimekko_segment_labels_both:"Share and value",editor_marimekko_segment_labels_none:"None",editor_marimekko_group:"Column (group)",editor_marimekko_category:"Category",editor_marimekko_color:"Category colour",marimekko_aria:"Marimekko chart, columns: {columns}",editor_style_trend:"Trend",trend_min:"Low",trend_avg:"Average",trend_max:"High",editor_style_violin:"Violin",editor_shape_violin:"Violin",editor_shape_raincloud:"Raincloud (half violin, box and readings)",editor_box:"Box with the median and middle half",editor_bandwidth:"Smoothing (in the entity’s unit, empty for automatic)",editor_split_by:"One shape per",editor_split_by_none:"Entity",editor_split_by_day:"Entity and day",editor_split_by_week:"Entity and week",editor_split_by_month:"Entity and month",violin_median:"median {value}",violin_none:"No readings",violin_raincloud:"Raincloud",editor_style_waffle:"Waffle",editor_waffles:"Waffles",editor_waffles_one:"One, split between the entities",editor_waffles_each:"One per entity, side by side",editor_headline:"Show the first share in large type",editor_style_waterfall:"Waterfall",editor_steps:"Each step is",editor_steps_change:"How much it changed in the period",editor_steps_current:"Its current value",editor_start_from_first:"Start from the first entity's reading at the start of the period",editor_total:"Show the total at the end",editor_waterfall_invert:"Counts down (a rise in these is a drop in the total)",waterfall_start:"Start",waterfall_end:"End",waterfall_total:"Total",waterfall_no_readings:"No readings",waterfall_aria:"Waterfall chart: {bars}",editor_style_wind_rose:"Wind rose",wind_prevailing:"Prevailing",wind_mean_speed:"Mean speed",wind_strongest:"Strongest",wind_calm:"Calm",wind_speed:"Speed",wind_speed_unit:"Speed ({unit})",wind_share:"Of the time",wind_aria:"Wind rose, prevailing {direction} {share}",wind_aria_calm:"Wind rose, prevailing {direction} {share}, calm {calm}",wind_aria_still:"Wind rose, calm {calm}",editor_style_purpose_bar:"Batteries, levels, anything from 0 to 100",editor_style_purpose_thin:"Storage and long lists, in little space",editor_style_purpose_segmented:"Signal strength and fill levels, in steps",editor_style_purpose_tank:"Tanks, bins and water butts, filling from the bottom",editor_style_purpose_battery:"Every battery in the house, emptiest first",editor_style_purpose_ring:"CPU, memory and disk, as a dial",editor_style_purpose_needle:"Power and speed, with a pointer",editor_style_purpose_arc:"Temperature, humidity and CO₂, as an open dial",editor_style_purpose_line:"How a sensor changed over hours, days or months",editor_style_purpose_area:"Solar and power use, with import and export either side of zero",editor_style_purpose_column:"Energy per day, rain per hour",editor_style_purpose_combined:"Columns, lines and areas on one time axis, with a second axis",editor_style_purpose_pie:"How a total splits into parts, such as where today's energy came from",editor_style_purpose_rings:"Several batteries or goals in one dial",editor_style_purpose_pictograph:"Counting: chores done, glasses of water, people at home",editor_style_purpose_waffle:"One share out of 100, or a split of one total",editor_style_purpose_histogram:"How long a room spent in each temperature range",editor_style_purpose_scatter:"One sensor against another, such as heating against outside temperature",editor_style_purpose_bubble:"Two sensors against each other, sized by a third",editor_style_purpose_heatmap:"Power by hour and weekday, or a year of days as a calendar",editor_style_purpose_spiral:"A daily or weekly routine, one turn per day or week",editor_style_purpose_box:"How readings spread, per entity or per day, week or month",editor_style_purpose_funnel:"Solar produced, then used in the house, then exported",editor_style_purpose_radar:"Comparing the profiles of several values",editor_style_purpose_polar_area:"Values as slices of different lengths round a circle",editor_style_purpose_treemap:"Power use by floor and room, as boxes sized by share",editor_style_purpose_marimekko:"A total split two ways, such as energy by room and by use",editor_style_purpose_sunburst:"A hierarchy as rings, tap to go in",editor_style_purpose_icicle:"A hierarchy as stacked bars, tap to go in",editor_style_purpose_grouped_bars:"Several values side by side, stacked, or as 100 %",editor_style_purpose_bullet:"A value against its target",editor_style_purpose_lollipop:"Many values with little ink",editor_style_purpose_waterfall:"How a total is built up or worn down, step by step",editor_style_purpose_slope:"Each entity then and now",editor_style_purpose_dumbbell:"Each entity's lowest and highest",editor_style_purpose_range_area:"Each period's lowest to highest, shaded",editor_style_purpose_sparkline:"A tiny trend beside each entity's name and value",editor_style_purpose_streamgraph:"How several entities share a total over time",editor_style_purpose_candlestick:"Open, high, low and close per period",editor_style_purpose_violin:"How readings are spread, as a smooth shape",editor_style_purpose_beeswarm:"Every reading as a dot, spread out so none overlap",editor_style_purpose_strip_plot:"Every reading as a dot, with a line at the middle value",editor_style_purpose_sankey:"How power flows between sources and loads",editor_style_purpose_chord:"Flows both ways between a few places, round a circle",editor_style_purpose_timeline:"When each entity was on, off, home or heating",editor_style_purpose_state_duration:"How many hours a day each entity spent heating, on or away",editor_style_purpose_climate:"A thermostat's temperature against its set point",editor_style_purpose_wind_rose:"Where the wind comes from, and how hard",editor_style_purpose_day_clock:"When each entity was on, round the clock",editor_style_purpose_cycle_plot:"The average day for each weekday, side by side",editor_style_purpose_duration_curve:"How long a sensor spent above each value, such as solar output",editor_style_purpose_trend:"A compact tile: the value over its recent history",editor_chart_group_data:"Time span and readings",editor_chart_group_look:"Look",editor_chart_group_axes:"Axes and gridlines",editor_chart_group_extras:"Markers and extras",editor_chart_group_layout:"Layout and sharing",editor_notice_group_by:"Grouping by {by} was turned off: {style} can't group that way.",editor_notice_sorted:"Sorted emptiest first. Change it with Sort under Display.",editor_summary_no_entities:"No entities yet",editor_summary_entity_one:"1 entity",editor_summary_entities:"{count} entities",editor_summary_matching:"plus matches",editor_summary_limits:"{min} to {max}",editor_summary_target:"target {target}",editor_summary_no_bands:"No bands",editor_summary_band_one:"1 band",editor_summary_bands:"{count} bands",editor_summary_from_class:"from device class",editor_class_hint_temperature:"Picked for temperature sensors. Set a number or an entity to change them.",editor_class_hint_battery:"Picked for battery sensors. Set a number or an entity to change them.",editor_warn_min_max:"The minimum ({min}) isn't below the maximum ({max}), so nothing can fill. Lower the minimum or raise the maximum.",editor_warn_not_number:"{entity} reads \"{state}\", which isn't a number, so this style can't draw it. Map its states to numbers under its options, read one of its attributes, or pick a sensor that reports a number.",editor_warn_band_same_start:"Two bands start at {from}, so only one of them shows. Give each band its own start.",editor_row_action:"{action}: {entity}",editor_when_heading:"Only show this series while…",editor_when_card_heading:"Only show the series while…",editor_when_card_help:"Pick an entity, then the state it must be in or the range it must be inside. A series can have its own, under its options in Entities.",editor_when_state_helper:"Several states: put commas between them.",editor_when_card_state_helper:"Several states: put commas between them.",editor_anomalies_window_helper:"Like 30min, 2h or 1d. Empty: a twelfth of the span.",editor_normal_range_helper:"From the entity's hourly statistics over the last weeks (its history if it has none). For spans up to two weeks.",editor_rolling_window_helper:"Like 30min, 2h or 1d: each point covers that long before it.",editor_zoom_helper:"Pinch, Ctrl + scroll, or drag.",editor_sync_helper:"Charts with the same name share the pointer and step through periods together.",editor_forecast_entity_helper:"Its forecast is drawn dashed after now.",editor_forecast_attribute_helper:'Empty: the weather forecast, or an attribute called "forecast".',editor_forecast_value_key_helper:"Empty: worked out from the forecast.",editor_forecast_time_key_helper:"Empty: worked out from the forecast.",editor_forecast_type_helper:"Empty: hourly.",editor_forecast_multiply_helper:"Empty: 1.",editor_trend_y_min_helper:"Put ~ before the number to let readings go past it.",editor_trend_y_max_helper:"Put ~ before the number to let readings go past it.",editor_y_min_secondary_helper:"Put ~ before the number to let readings go past it.",editor_y_max_secondary_helper:"Put ~ before the number to let readings go past it.",editor_entity_groups_helper:'Wins over "Group by". Write "Ground floor / Kitchen" for two levels.',editor_active_helper:"Empty: on, open, heating, home and the like.",editor_annotation_times_helper:"07:00 for every day, or 2026-10-28 07:00. Put commas between them.",editor_annotation_value_helper:"A number or an entity.",editor_annotation_from_helper:"A number or an entity. Blank: the bottom.",editor_annotation_to_helper:"A number or an entity. Blank: the top.",editor_annotation_calendar_helper:"Timed events get a line at their start, all-day events a shaded span. Each mark shows the event's title unless you set a label.",editor_annotation_calendar_match_helper:"Words to look for in the event's title, in any case. Put commas between them.",editor_derivative_smoothing_time_helper:"Like 15min. Used instead of a number of readings.",editor_formula_helper:"Like a - b or power * price, then pick the entity each name reads. Uses + - * / ^, brackets, min, max, abs and round.",editor_calm_helper:"Blank: 0.5 m/s, or the same in km/h, mph or knots.",editor_radar_axis_helper:"Entities with the same axis name line up across groups.",editor_energy_flows_helper:"None ticked: grid, solar and battery.",editor_shade_color_helper:"A palette name or any CSS colour.",goal_pace_over:"On pace for {value} · {percent} over",goal_pace_under:"On pace for {value} · {percent} under",goal_pace_on:"On pace for {value} · on target",goal_ended_over:"Ended at {value} · {percent} over",goal_ended_under:"Ended at {value} · {percent} under",goal_ended_on:"Ended at {value} · on target",goal_target:"Target {value}",editor_goal:"Goal",editor_goal_on:"Pace against a goal",editor_goal_on_helper:"Draws the first entity's running total over the period, with the ideal pace and where it will end.",editor_goal_target:"Target",editor_goal_target_entity:"Target entity",editor_goal_target_entity_helper:"Its state is the target, used instead of the number.",editor_goal_period:"Period",editor_goal_period_day:"Day",editor_goal_period_week:"Week",editor_goal_period_month:"Month",editor_goal_period_year:"Year",editor_goal_direction:"Good when",editor_goal_direction_below:"Staying under the target",editor_goal_direction_above:"Reaching the target",editor_goal_project:"Projection",editor_goal_project_linear:"Pace since the start",editor_goal_project_recent:"Recent pace",cost_no_price:"Set a price or a tariff to show the cost",cost_band_standard:"Standard",editor_cost:"Cost",editor_cost_on:"Show the cost",editor_cost_on_helper:"Draws what the energy cost instead of how much was used.",editor_cost_price_entity:"Price entity",editor_cost_price_entity_helper:"Each reading is priced at what this entity said at the time.",editor_cost_price:"Price per unit",editor_cost_price_helper:"Per kWh for energy. Used outside the tariff periods.",editor_cost_currency:"Currency",editor_cost_currency_helper:"A code like GBP or EUR. Blank: Home Assistant's currency.",editor_cost_split:"Stack each column by tariff band",editor_cost_tariff:"Tariff periods",editor_cost_period_from:"From",editor_cost_period_to:"To",editor_cost_period_price:"Price",editor_cost_period_name:"Name",editor_cost_period_color:"Colour",editor_cost_period_remove:"Remove period",editor_cost_period_add:"Add a tariff period",editor_cost_entity_on:"Count its cost",editor_cost_entity_price:"Its own price entity",section_empty:"No sensors with numbers in {area} yet.",section_no_area:"Choose an area for this Chartdeck section.",editor_section_area:"Area",editor_style_diverging_bars:"Diverging bars",editor_style_purpose_diverging_bars:"How far each entity is above or below a set point",editor_diverging_mode:"Layout",editor_diverging_mode_diverging:"Above and below a centre",editor_diverging_mode_pyramid:"Two sides (pyramid)",editor_diverging_sort_by:"Order",editor_diverging_sort_by_none:"As listed",editor_diverging_sort_by_value:"Highest first",editor_diverging_sort_by_difference:"Furthest from the centre first",editor_diverging_labels:"Labels",editor_diverging_labels_difference:"Difference from the centre",editor_diverging_labels_value:"The value",editor_diverging_labels_none:"Nothing",editor_diverging_color_by:"Colour",editor_diverging_color_by_direction:"Above or below",editor_diverging_color_by_band:"By colour band",editor_diverging_above_color:"Colour above",editor_diverging_below_color:"Colour below",editor_diverging_above_color_helper:"A colour name (red, primary…) or any CSS colour. Red when empty.",editor_diverging_below_color_helper:"A colour name (blue, primary…) or any CSS colour. The theme's primary colour when empty.",editor_diverging_center:"Centre",editor_diverging_center_name:"Name under the centre line",editor_diverging_center_name_helper:"Empty: the centre entity's name, or nothing for a number.",editor_diverging_pyramid_sort_by:"Order",editor_diverging_pyramid_sort_by_none:"As listed",editor_diverging_pyramid_sort_by_value:"Largest row first",editor_diverging_pyramid_labels:"Labels",editor_diverging_pyramid_labels_value:"Value at the end of each side",editor_diverging_pyramid_labels_none:"Nothing",editor_diverging_pyramid_color_by:"Colour",editor_diverging_pyramid_color_by_direction:"By series or side",editor_diverging_pyramid_color_by_band:"By colour band",editor_diverging_group:"Row",editor_diverging_side:"Side",editor_diverging_side_alternate:"Alternate",editor_diverging_side_left:"Left",editor_diverging_side_right:"Right",editor_diverging_series:"Series",editor_diverging_color:"Bar colour",diverging_no_center:"{name} has no reading, so there is no centre to compare with.",diverging_row_aria:"{name}, {value}, {difference} from {center}"};const He="en",We={[He]:Ie},Re={ar:()=>import("./chartdeck-card.ar-DPVcl5cY.js"),bn:()=>import("./chartdeck-card.bn-i7GC5EN8.js"),de:()=>import("./chartdeck-card.de-DBbO7BDc.js"),es:()=>import("./chartdeck-card.es-CXtIFXnV.js"),fr:()=>import("./chartdeck-card.fr-B_LkWjX2.js"),hi:()=>import("./chartdeck-card.hi-BhN-fJnr.js"),id:()=>import("./chartdeck-card.id-C5ayhssN.js"),it:()=>import("./chartdeck-card.it-BAdPo9zE.js"),ja:()=>import("./chartdeck-card.ja-CNq961Jl.js"),ko:()=>import("./chartdeck-card.ko-2so9wNqZ.js"),nl:()=>import("./chartdeck-card.nl-B0ORuU2v.js"),pl:()=>import("./chartdeck-card.pl-BwoNd8gB.js"),pt:()=>import("./chartdeck-card.pt-Canw2UmI.js"),ru:()=>import("./chartdeck-card.ru-sZnahZsS.js"),tr:()=>import("./chartdeck-card.tr-C1ksLDTS.js"),ur:()=>import("./chartdeck-card.ur-CqMAf7-q.js"),vi:()=>import("./chartdeck-card.vi-aaVyQVL_.js"),"zh-Hans":()=>import("./chartdeck-card.zh-Hans-DM21vc7N.js"),"zh-Hant":()=>import("./chartdeck-card.zh-Hant-CTT_pOe4.js")},qe=new Map,Be="chartdeck-language-loaded";function Ze(e){const t=[e];return e.includes("-")&&t.push(e.split("-")[0]),t}function Ve(e){const t=Ze(e).find(e=>void 0!==Re[e]);if(!t||We[t])return Promise.resolve();let o=qe.get(t);return o||(o=Re[t]().then(e=>{return o=t,r=e.default,We[o]=r,void("undefined"!=typeof window&&window.dispatchEvent(new Event(Be)));var o,r}).catch(()=>{qe.delete(t)}),qe.set(t,o)),o}function Ge(e){const t=function(e){return e?.locale?.language??e?.language??He}(e),o=Ze(t).find(e=>void 0!==We[e]);return o||(Ve(t),He)}function Ye(e,t,o){const r=We[Ge(e)][t]??We[He][t]??t;return o?r.replace(/\{(\w+)\}/g,(e,t)=>t in o?String(o[t]):e):r}Object.keys(Re);{const e=function(){if("undefined"!=typeof document){const e=document.querySelector("home-assistant")?.hass,t=e?.locale?.language??e?.language;if(t)return t}try{const e=JSON.parse(globalThis.localStorage?.getItem("selectedLanguage")??"null");if("string"==typeof e&&e)return e}catch{}}();e&&Ve(e)}const Xe=["label","area","floor","device_class","domain","entity"];function Ke(e,t){if(null==e)return;if("object"!=typeof e||Array.isArray(e))throw new Error(`"${t}" must list what to match, such as "area" or "device_class"`);const o="include"===t?Xe.filter(e=>"entity"!==e):Xe,r={};for(const[n,a]of Object.entries(e)){if(!o.includes(n))throw new Error(`"${t}" can't match on "${n}". Use: ${o.join(", ")}`);const e=(Array.isArray(a)?a:[a]).filter(e=>null!=e&&""!==e);if(e.some(e=>"string"!=typeof e))throw new Error(`"${t}.${n}" must be text or a list of text`);e.length&&(r[n]=e)}return Object.keys(r).length?r:void 0}function Je(e){const t=e.state;return"unavailable"===t||"unknown"===t||""!==t.trim()&&Number.isFinite(Number(t))}function Qe(e,t){const o=e.entity_id,r=t.entities?.[o],n=r?.device_id?t.devices?.[r.device_id]:void 0,a=r?.area_id??n?.area_id??void 0,i=e.attributes?.device_class;return{label:[...r?.labels??[],...n?.labels??[]],area:a,floor:a?t.areas?.[a]?.floor_id??void 0:void 0,device_class:"string"==typeof i?i:void 0,domain:o.slice(0,o.indexOf(".")),entity:o}}function et(e,t,o){const r=e[t],n=o[t];return Array.isArray(n)?n.some(e=>r.includes(e)):void 0!==n&&r.includes(n)}function tt(e,t){return Object.keys(e).every(o=>et(e,o,t))}function ot(e,t){return!!e&&Object.keys(e).some(o=>et(e,o,t))}const rt=new WeakMap;function nt(e,t,o){const r=rt.get(e);if(r&&r.exclude===t&&r.states===o.states&&r.entities===o.entities&&r.devices===o.devices&&r.areas===o.areas)return r.ids;const n=[];for(const i of Object.values(o.states)){if(!Je(i)||o.entities?.[i.entity_id]?.hidden)continue;const r=Qe(i,o);if(!tt(e,r)||ot(t,r))continue;const a=i.attributes?.friendly_name;n.push({id:i.entity_id,name:"string"==typeof a&&a?a:i.entity_id})}n.sort((e,t)=>e.name.localeCompare(t.name)||(e.id<t.id?-1:1));const a=n.map(e=>e.id);return rt.set(e,{exclude:t,states:o.states,entities:o.entities,devices:o.devices,areas:o.areas,ids:a}),a}const at={min:{max:1/0},max:{max:1/0},abs:{max:1},round:{max:2}},it=/^[A-Za-z_][A-Za-z0-9_]*$/,st=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),lt=e=>st(at,e);function ct(e){if("string"!=typeof e||""===e.trim())throw new Error('Formula: write one, like "a - b"');if(e.length>500)throw new Error("Formula: keep it under 500 characters");const t=function(e){const t=[];let o=0;for(;o<e.length;){const r=e[o];if(/\s/.test(r)){o++;continue}const n=/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/.exec(e.slice(o));if(n){t.push({t:"num",v:Number(n[0])}),o+=n[0].length;continue}const a=/^[A-Za-z_][A-Za-z0-9_]*/.exec(e.slice(o));if(a){t.push({t:"id",v:a[0]}),o+=a[0].length;continue}const i={"×":"*","÷":"/","−":"-"}[r]??r;if(!"+-*/^(),".includes(i))throw new Error(`Formula: "${r}" is not allowed (use numbers, names, + - * / ^, brackets, min, max, abs, round)`);t.push({t:"sym",v:i}),o++}return t}(e);let o=0;const r=()=>t[o],n=e=>"sym"===r()?.t&&r().v===e,a=e=>{if(!n(e))throw new Error(`Formula: expected "${e}"${r()?` before "${String(r().v)}"`:" at the end"}`);o++};function i(){let e=s();for(;n("+")||n("-");){e={k:"op",op:t[o++].v,a:e,b:s()}}return e}function s(){let e=l();for(;n("*")||n("/");){e={k:"op",op:t[o++].v,a:e,b:l()}}return e}function l(){return n("-")?(o++,{k:"neg",a:l()}):n("+")?(o++,l()):function(){const e=function(){const e=r();if(!e)throw new Error("Formula: it ends too soon");if("num"===e.t)return o++,{k:"num",v:e.v};if("id"===e.t){if(o++,n("(")){const t=lt(e.v)?at[e.v]:void 0;if(!t)throw new Error(`Formula: "${e.v}" is not a function (use min, max, abs or round)`);o++;const r=[];if(!n(")"))for(r.push(i());n(",");)o++,r.push(i());if(a(")"),r.length<1||r.length>t.max){const o=1===t.max?"1 value":t.max===1/0?"1 or more values":`1 or ${t.max} values`;throw new Error(`Formula: ${e.v}() takes ${o}`)}return{k:"call",fn:e.v,args:r}}if(lt(e.v))throw new Error(`Formula: "${e.v}" is a function; write ${e.v}(…)`);return{k:"var",name:e.v}}if("("===e.v){o++;const e=i();return a(")"),e}throw new Error(`Formula: "${e.v}" is out of place`)}();if(n("^"))return o++,{k:"op",op:"^",a:e,b:l()};return e}()}const c=i();if(o<t.length)throw new Error(`Formula: "${String(t[o].v)}" is out of place`);return c}function dt(e){const t=[],o=e=>{"var"===e.k?t.includes(e.name)||t.push(e.name):"neg"===e.k?o(e.a):"op"===e.k?(o(e.a),o(e.b)):"call"===e.k&&e.args.forEach(o)};return o(e),t}function ut(e,t){const o=e=>{switch(e.k){case"num":return e.v;case"var":{const o=st(t,e.name)?t[e.name]:void 0;return"number"==typeof o?o:NaN}case"neg":return-o(e.a);case"op":{const t=o(e.a),r=o(e.b);return"+"===e.op?t+r:"-"===e.op?t-r:"*"===e.op?t*r:"/"===e.op?0===r?NaN:t/r:t**r}case"call":{const t=e.args.map(o);if("min"===e.fn)return Math.min(...t);if("max"===e.fn)return Math.max(...t);if("abs"===e.fn)return Math.abs(t[0]);const r=10**(t.length>1?Math.round(t[1]):0);return Math.round(t[0]*r)/r}}},r=o(e);return Number.isFinite(r)?r:null}const ht=new Map;function pt(e){if(void 0===e.formula||null===e.formula||""===e.formula)return;if("string"!=typeof e.formula)throw new Error('"formula" must be text, like "a - b"');const t=function(e){let t=ht.get(e);return t||(t=ct(e),ht.size>200&&ht.clear(),ht.set(e,t)),t}(e.formula),o=e.vars??{};if("object"!=typeof o||null===o||Array.isArray(o))throw new Error('"vars" must map each name in the formula to an entity, like a: sensor.indoor');const r={};for(const[i,s]of Object.entries(o)){if(!it.test(i)||lt(i)||"__proto__"===i)throw new Error(`"vars": "${i}" can't be a variable name`);if(null!=s&&""!==s){if("string"!=typeof s)throw new Error(`"vars": "${i}" must be an entity id`);r[i]=s}}if(Object.keys(r).length>10)throw new Error('"vars": at most 10 variables');const n=dt(t),a=n.find(e=>!st(r,e));if(a)throw new Error(`Formula uses "${a}": add it to "vars" with the entity it reads`);return{text:e.formula,expr:t,vars:Object.fromEntries(n.map(e=>[e,r[e]]))}}function mt(e){try{return pt(e)}catch{return}}function ft(e){return[...new Set(Object.values(e.vars))]}function gt(e,t){const o=Object.keys(t),r=[...new Set(o.flatMap(e=>t[e].map(e=>e.t)))].sort((e,t)=>e-t),n=Object.fromEntries(o.map(e=>[e,-1])),a=[];for(const i of r){for(const e of o){const o=t[e];for(;n[e]+1<o.length&&o[n[e]+1].t<=i;)n[e]++}if(o.some(e=>n[e]<0))continue;const r={};let s=!0;for(const e of o){const o=t[e][n[e]];r[e]=o.v,o.carried||(s=!1)}const l=ut(e,r),c=a[a.length-1];null===l&&c&&null===c.v||a.push(s?{t:i,v:l,carried:!0}:{t:i,v:l})}return a}function yt(e){const t=mt(e);return t?{formula:t.text,vars:t.vars}:{}}const vt=e=>(Math.abs(e)<.005?0:e).toFixed(2);function _t(e,t,o,r){const n=r*Math.PI/180;return[e+o*Math.sin(n),t-o*Math.cos(n)]}function bt(e,t,o,r,n){const a=String(Number(o.toFixed(2))),i=n-r,[s,l]=_t(e,t,o,r);if(i>=359.99){const[n,i]=_t(e,t,o,r+180);return`M${vt(s)} ${vt(l)} A${a} ${a} 0 1 1 ${vt(n)} ${vt(i)} A${a} ${a} 0 1 1 ${vt(s)} ${vt(l)}`}const[c,d]=_t(e,t,o,n),u=i>180?1:0;return`M${vt(s)} ${vt(l)} A${a} ${a} 0 ${u} 1 ${vt(c)} ${vt(d)}`}const xt=["value","band","name","text","none"],wt=["off","24h","7d"],$t={ring:[-180,180],arc:[-135,135],needle:[-90,90]};function kt(e,t){if(null==e||""===e)return;const o="string"==typeof e&&""!==e.trim()?Number(e):e;if("number"!=typeof o||!Number.isFinite(o)||o<-360||o>360)throw new Error(`"${t}" must be a number of degrees from -360 to 360`);return o}function Mt(e,t){return[t?.startAngle??e[0],t?.endAngle??e[1]]}function zt(e){return void 0!==e?.startAngle||void 0!==e?.endAngle}function Et([e,t],o){return e+(t-e)*o}function St(...e){return{x0:Math.min(...e.map(e=>e.x0)),y0:Math.min(...e.map(e=>e.y0)),x1:Math.max(...e.map(e=>e.x1)),y1:Math.max(...e.map(e=>e.y1))}}function At(e,t,o,r,n,a){const i=[r,n];for(let h=Math.ceil(r/90);90*h<=n;h++)i.push(90*h);const s=i.map(r=>_t(e,t,o,r)),l=Math.min(...s.map(e=>e[0])),c=Math.min(...s.map(e=>e[1])),d=Math.max(...s.map(e=>e[0])),u=Math.max(...s.map(e=>e[1]));return{x0:l-a,y0:c-a,x1:d+a,y1:u+a}}function jt(e,t=5){if(!Number.isFinite(e)||e<=0)return 1;const o=e/t,r=10**Math.floor(Math.log10(o)),n=o/r;return(n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10)*r}function Ct(e,t){const o=e=>{const t=String(Number(e.toPrecision(12)));return t.includes("e")?0:t.split(".")[1]?.length??0};return Math.min(3,Math.max(o(t),o(e)))}function Nt(e){const t=e*Math.PI/180,o=Math.sin(t),r=Math.cos(t);return{anchor:o>.3?"start":o<-.3?"end":"middle",dy:r>.3?0:r<-.3?.75:.35}}function Lt(e,t){switch(t?.center??"value"){case"band":return e.band.label?{kind:"text",text:e.band.label,band:!0}:{kind:"value"};case"name":return{kind:"text",text:e.name,band:!1};case"text":return t.centerText?{kind:"text",text:t.centerText,band:!1}:{kind:"none"};case"none":return{kind:"none"};default:return{kind:"value"}}}function Ft(e,t){if(!t||"string"!=typeof e)return;if(Object.prototype.hasOwnProperty.call(t,e))return t[e];const o=e.trim().toLowerCase();for(const[r,n]of Object.entries(t))if(r.trim().toLowerCase()===o)return n}function Tt(e){return e?{stateMap:e}:{}}const Ot=["bar","thin","segmented","tank","battery","ring","needle","arc","line","column","area","combined","pie","rings","pictograph","waffle","histogram","scatter","bubble","heatmap","spiral","box","funnel","radar","polar_area","treemap","marimekko","sunburst","icicle","grouped_bars","bullet","lollipop","waterfall","slope","dumbbell","range_area","sparkline","streamgraph","candlestick","violin","beeswarm","strip_plot","sankey","chord","timeline","state_duration","climate","wind_rose","day_clock","cycle_plot","trend","duration_curve","diverging_bars"],Pt=[{from:-1/0,color:"primary"}],Dt=["none","ascending","descending"];function Ut(e){if("number"==typeof e)return Number.isFinite(e)?e:void 0;if("string"==typeof e&&""!==e.trim()){const t=Number(e);return Number.isFinite(t)?t:void 0}}function It(e,t){if(null==e||""===e)return;const o=Ut(e);if(void 0!==o)return o;if("string"==typeof e)return e;throw new Error(`"${t}" must be a number or an entity id`)}function Ht(e,t,o,r=1/0){if(null==e||""===e)return;const n=Ut(e);if(void 0===n||!Number.isInteger(n)||n<o||n>r){throw new Error(`"${t}" must be a whole number ${r===1/0?`of at least ${o}`:`from ${o} to ${r}`}`)}return n}function Wt(e){if(null==e)return;if(!Array.isArray(e))throw new Error('"severity" must be a list of bands');if(0===e.length)return;const t=e.map((e,t)=>{let o;try{o=It(e?.from,"from")}catch{o=void 0}if(void 0===o)throw new Error(`Severity band ${t+1}: "from" must be a number or an entity id`);if("string"!=typeof e.color||!e.color)throw new Error(`Severity band ${t+1}: "color" is required`);return{...e,from:o}});return t.every(e=>"number"==typeof e.from)?t.sort((e,t)=>e.from-t.from):t}function Rt(e,t,o){if(null==e)return{action:t};if("object"!=typeof e||"string"!=typeof e.action)throw new Error(`"${o}" must have an "action"`);return e}function qt(e,t){return void 0!==e?e:t}function Bt(e,t,o){let r,n="string"==typeof e?{entity:e}:e;try{r=n&&"object"==typeof n?pt(n):void 0}catch(m){throw new Error(`Entity ${o+1}: ${m.message}`)}if(r&&n&&("string"!=typeof n.entity||!n.entity)){const e=ft(r)[0];e&&(n={name:r.text,...n,entity:e})}if(!n||"object"!=typeof n||"string"!=typeof n.entity||!n.entity)throw new Error(`Entity ${o+1} needs an "entity" id`);if(void 0!==n.attribute&&null!==n.attribute&&"string"!=typeof n.attribute)throw new Error(`Entity ${o+1}: "attribute" must be an attribute name`);const a=function(e,t){if(null==e)return;if("object"!=typeof e||Array.isArray(e))throw new Error(`Entity ${t+1}: "state_map" must list states and their numbers, such as "heating: 100"`);const o={};for(const[r,n]of Object.entries(e)){if(""===r.trim()||null==n||""===n)continue;const e="number"==typeof n?n:"string"==typeof n?Number(n):NaN;if(!Number.isFinite(e))throw new Error(`Entity ${t+1}: "state_map" needs a number for "${r}"`);o[r]=e}return Object.keys(o).length?o:void 0}(n.state_map,o),i=qt(It(n.min,"min"),It(t.min,"min"))??0,s=qt(It(n.max,"max"),It(t.max,"max"))??100;if("number"==typeof i&&"number"==typeof s&&i>=s)throw new Error(`"max" (${s}) must be greater than "min" (${i})`);const l={...n,entity:n.entity,min:i,max:s,severity:Wt(n.severity)??Wt(t.severity)??Pt,tap_action:Rt(qt(n.tap_action,t.tap_action),"more-info","tap_action"),hold_action:Rt(qt(n.hold_action,t.hold_action),"none","hold_action"),double_tap_action:Rt(qt(n.double_tap_action,t.double_tap_action),"none","double_tap_action")},c=qt(n.name,t.name),d=qt(n.icon,t.icon),u=qt(n.unit,t.unit),h=qt(It(n.target,"target"),It(t.target,"target")),p=qt(Ht(n.decimals,"decimals",0,20),Ht(t.decimals,"decimals",0,20));return void 0!==c&&(l.name=c),void 0!==d&&(l.icon=d),void 0!==u&&(l.unit=u),void 0!==h&&(l.target=h),void 0!==p&&(l.decimals=p),n.attribute||delete l.attribute,a?l.state_map=a:delete l.state_map,$t[t.style??"bar"]&&(l.gauge=function(e,t=e.style??"bar"){const o=kt(e.start_angle,"start_angle"),r=kt(e.end_angle,"end_angle"),n=$t[t];if(n&&(void 0!==o||void 0!==r)){const[e,t]=[o??n[0],r??n[1]];if(!(t>e))throw new Error(`"end_angle" (${t}) must be greater than "start_angle" (${e})`);if(t-e>360)throw new Error('"end_angle" can be at most 360 degrees after "start_angle"')}const a=e.center??"value";if(!xt.includes(a))throw new Error(`"center" must be one of: ${xt.join(", ")}`);if(void 0!==e.center_text&&null!==e.center_text&&"string"!=typeof e.center_text)throw new Error('"center_text" must be text');if(void 0!==e.tick_labels&&"boolean"!=typeof e.tick_labels)throw new Error('"tick_labels" must be true or false');if(void 0!==e.ghost&&null!==e.ghost&&!wt.includes(e.ghost))throw new Error(`"ghost" must be one of: ${wt.join(", ")}`);const i={center:a,centerText:e.center_text??"",tickLabels:!0===e.tick_labels};return void 0!==o&&(i.startAngle=o),void 0!==r&&(i.endAngle=r),e.ghost&&"off"!==e.ghost&&(i.ghost=e.ghost),i}(t)),l}function Zt(e){if(!e||"object"!=typeof e)throw new Error("Invalid configuration");Ne(e);const t=e.style??"bar";if(!Ot.includes(t))throw new Error(`Unknown style "${String(t)}". Use one of: ${Ot.join(", ")}`);const o=e.sort??"none";if(!Dt.includes(o))throw new Error(`Unknown sort "${String(o)}". Use one of: ${Dt.join(", ")}`);if(void 0!==e.entities&&!Array.isArray(e.entities))throw new Error('"entities" must be a list');const r=(e.entities??[]).map((t,o)=>Bt(t,e,o)),n={name:!0,value:!0,icon:!0,target:!0,legend:!1,...e.show},a=Ht(e.columns,"columns",1),i=Ht(e.limit,"limit",1),s=Ke(e.include,"include"),l=Ke(e.exclude,"exclude");s&&Bt("sensor.chartdeck_check",e,0);const c={style:t,entities:r,hideUnavailable:!0===e.hide_unavailable,cardOptions:e,show:n,sort:o,animate:!1!==e.animate,colorIcon:!0===e.color_icon,legendBands:Wt(e.severity)??Pt};return void 0!==e.title&&(c.title=e.title),void 0!==a&&(c.columns=a),void 0!==i&&(c.limit=i),s&&(c.include=s),l&&(c.exclude=l),c}function Vt(e){const t=e?.locale?.language??"en";switch(e?.locale?.number_format){case"system":return{locale:void 0,grouping:!0};case"comma_decimal":return{locale:"en-US",grouping:!0};case"decimal_comma":return{locale:"de",grouping:!0};case"space_comma":return{locale:"fr",grouping:!0};case"none":return{locale:"en-US",grouping:!1};default:return{locale:t,grouping:!0}}}function Gt(e,t,o){const{locale:r,grouping:n}=Vt(o),a=new Intl.NumberFormat(r,{minimumFractionDigits:t,maximumFractionDigits:t,useGrouping:n});let i=a.format(0===e?0:e);return 0===Number(e.toFixed(t))&&(i=a.format(0)),i}const Yt=new Map;function Xt(e,t){const o=e.toUpperCase(),{locale:r}=Vt(t);let n;try{n=new Intl.NumberFormat(r,{style:"currency",currency:o})}catch{n=new Intl.NumberFormat("en",{style:"currency",currency:o})}const a=n.formatToParts(1),i=a.findIndex(e=>"integer"===e.type);let s=-1;a.forEach((e,t)=>{"integer"!==e.type&&"decimal"!==e.type&&"fraction"!==e.type&&"group"!==e.type||(s=t)});const l=e=>e.map(e=>e.value).join(""),c=`${o}⁠`;return Yt.set(c,{prefix:l(a.slice(0,i)),suffix:l(a.slice(s+1))}),{unit:c,decimals:n.resolvedOptions().maximumFractionDigits??2}}function Kt(e,t){const o=Yt.get(t);if(o){const t=/^[-\u2212]/.test(e)?e[0]:"";return`${t}${o.prefix}${t?e.slice(1):e}${o.suffix}`}return t?`${e} ${t}`:e}const Jt=["grid_import","grid_export","solar","battery_out","battery_in","gas","water","devices"],Qt=["grid_import","grid_export","solar","battery_out","battery_in"],eo=["line","column","area"],to=["pie","sankey"],oo=[...eo,...to],ro=["column","area"],no=["grid_export","battery_in"],ao=["grid_import","grid_export","solar","battery_out","battery_in","devices"],io=ao;const so=e=>e.config,lo={grid_import:"var(--energy-grid-consumption-color, #488fc2)",grid_export:"var(--energy-grid-return-color, #8353d1)",solar:"var(--energy-solar-color, #ff9800)",battery_out:"var(--energy-battery-out-color, #4db6ac)",battery_in:"var(--energy-battery-in-color, #f06292)",gas:"var(--energy-gas-color, #8e021b)",water:"var(--energy-water-color, #00bcd4)",devices:""};function co(e){return function(e){if("energy"!==e.source){for(const t of["energy_flows","energy_split"])if(void 0!==e[t])throw new Error(`"${t}" needs "source: energy"`);return}const t=e.style??"bar";if(!oo.includes(t))throw new Error(`"source: energy" works with these styles: ${oo.join(", ")}`);if(void 0!==e.energy_split&&"boolean"!=typeof e.energy_split)throw new Error('"energy_split" must be true or false');const o=e.energy_flows;if(void 0!==o){if(!Array.isArray(o)||o.some(e=>!Jt.includes(e)))throw new Error(`"energy_flows" must be a list of: ${Jt.join(", ")}`);if("sankey"===t&&o.some(e=>!io.includes(e)))throw new Error(`"energy_flows" on a Sankey must be a list of: ${io.join(", ")}`)}}(e),"energy"===e.source?{...e,source:"statistics"}:e}function uo(e,t){const o={grid_import:[],grid_export:[],solar:[],battery_out:[],battery_in:[],gas:[],water:[],devices:[]},r=(e,t,r,n)=>{if("string"!=typeof t||""===t)return;const a="string"==typeof n?.entity_energy_price&&""!==n.entity_energy_price?n.entity_energy_price:"number"==typeof n?.number_energy_price&&Number.isFinite(n.number_energy_price)?n.number_energy_price:void 0;o[e].push({id:t,flow:e,...r?{name:r}:{},...void 0!==a?{price:a}:{}})};for(const a of e.energy_sources??[])switch(a.type){case"grid":for(const e of a.flow_from??[])r("grid_import",e.stat_energy_from,void 0,e);for(const e of a.flow_to??[])r("grid_export",e.stat_energy_to,void 0,e);r("grid_import",a.stat_energy_from,void 0,a),r("grid_export",a.stat_energy_to);break;case"solar":r("solar",a.stat_energy_from);break;case"battery":r("battery_out",a.stat_energy_from),r("battery_in",a.stat_energy_to);break;case"gas":r("gas",a.stat_energy_from,void 0,a);break;case"water":r("water",a.stat_energy_from,void 0,a)}for(const a of e.device_consumption??[])r("devices",a.stat_consumption,a.name);const n=new Set;return t.flatMap(e=>o[e]).filter(e=>!n.has(e.id)&&(n.add(e.id),!0))}const ho={action:"none"};function po(e,t,o={},r=!1){const n=new Map;for(const a of e)n.set(a.flow,(n.get(a.flow)??0)+1);return e.map(e=>{const a=t?.states[e.id],i=o[e.id],s=e.name??a?.attributes?.friendly_name??(i?.name||void 0),l=Ye(t,`energy_flow_${e.flow}`),c="devices"===e.flow||(n.get(e.flow)??0)>1?s??l:l,d={entity:e.id,name:c,energy_flow:e.flow};if(lo[e.flow]&&(d.color=lo[e.flow]),!a){d.statistic=!0;const t=i?.unit||(ao.includes(e.flow)?"kWh":void 0);t&&(d.unit=t),d.tap_action=ho,d.hold_action=ho,d.double_tap_action=ho}return r&&no.includes(e.flow)&&(d.energy_below=!0),void 0!==e.price&&(d.energy_price=e.price),d})}function mo(e,t,o,r={}){const n=e.style,a=e.energy_flows??function(e){return"pie"===e?["grid_import","solar","battery_out"]:"sankey"===e?[...Qt,"devices"]:Qt}(n),i=ro.includes(n)&&!1!==e.energy_split,s=[...po(uo(t,a),o,r,i),...e.entities??[]],l={...e,entities:s,source:"statistics"};return to.includes(n)||(l.group_by=e.group_by??("column"===n?void 0:"hour"),l.aggregate=void 0===e.aggregate||"auto"===e.aggregate?"change":e.aggregate,void 0===l.group_by&&delete l.group_by),l}function fo(e){return e.map(e=>{const t={...e,v:null===e.v?null:-e.v};return void 0!==e.min&&(t.max=null===e.min?null:-e.min),void 0!==e.max&&(t.min=null===e.max?null:-e.max),t})}function go(e,t){return so(e).energy_below?-t:t}function yo(e){return e.some(e=>void 0!==so(e).energy_flow)}function vo(e){return!0===so(e).statistic}function _o(e,t,o,r){if(!so(e).energy_flow)return;if("change"!==o?.aggregate&&"sum"!==o?.aggregate)return vo(e)?"":void 0;const n=bo(t);return null===n?"":Kt(Gt(go(e,n),e.decimals,r),e.unit)}function bo(e){let t=null;for(const o of e)null!==o.v&&(t=(t??0)+o.v);return t}const xo=new WeakMap,wo=new WeakMap;function $o(e,t,o=Date.now()){const r=e.callWS;if(!r)return{status:"error",error:"no connection"};const n=xo.get(r),a=wo.get(r)??new Set;wo.set(r,a);const i=n&&("ready"===n.status&&o-n.at>18e5||"error"===n.status&&o-n.at>6e4);if(!n||i){a.add(t);const e=r({type:"energy/get_prefs"}).then(async e=>{const t=e??{},o=await async function(e,t){const o=uo(t,Jt).map(e=>e.id);if(!o.length)return{};try{const t=await e({type:"recorder/get_statistics_metadata",statistic_ids:o}),r={};for(const e of Array.isArray(t)?t:[])e?.statistic_id&&(r[e.statistic_id]={name:e.name,unit:e.statistics_unit_of_measurement});return r}catch{return{}}}(r,t);xo.set(r,{status:"ready",prefs:t,meta:o,at:Date.now()})}).catch(e=>{const t=e?.message??String(e);xo.set(r,{status:"error",error:t,at:Date.now()})}).then(()=>{const e=[...a];a.clear();for(const t of e)t()});return"ready"===n?.status?(xo.set(r,{...n,at:o}),{status:"ready",prefs:n.prefs,meta:n.meta}):(xo.set(r,{status:"loading",promise:e}),{status:"loading"})}return"loading"===n.status?(a.add(t),{status:"loading"}):"ready"===n.status?{status:"ready",prefs:n.prefs,meta:n.meta}:{status:"error",error:n.error}}const ko=new Set(["serif","sans-serif","monospace","cursive","fantasy","system-ui","ui-serif","ui-sans-serif","ui-monospace","ui-rounded","math","emoji","fangsong"]);function Mo(e){const t=[];for(const o of e.matchAll(/\s*(?:"([^"]*)"|'([^']*)'|([^,]+))\s*(?:,|$)/g)){const e=(o[1]??o[2]??o[3]??"").trim();e&&t.push(e)}return t}function zo(e){const t=Mo(e);if(t.some(e=>ko.has(e.toLowerCase())))return e;const o=function(e){const t=Mo(e),o=t.find(e=>ko.has(e.toLowerCase()));if(o)return o.toLowerCase();const r=t.join(" ").toLowerCase();return/mono|code|courier|consol/.test(r)?"monospace":/serif|times|georgia|garamond|slab/.test(r)&&!/sans/.test(r)?"serif":"sans-serif"}(e);return t.length?`${e}, ${o}`:o}const Eo=(e,t,o,r)=>[e.replace(/^["']|["']$/g,"").toLowerCase(),{normal:"400",bold:"700"}[t||"normal"]??t,o||"normal",(r||"U+0-10FFFF").toUpperCase().replace(/\s+/g,"")].join("|");function So(e){const t=/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s]*))\s*\)(?:\s*format\(\s*["']?([^"')]*)["']?\s*\))?/.exec(e),o=t&&(t[1]??t[2]??t[3]);return o?{url:o,format:t[4]||void 0}:void 0}function Ao(e){try{return e.cssRules}catch{return}}function jo(e,t,o,r,n){const a=new Set(Mo(e).filter(e=>!ko.has(e.toLowerCase())).map(e=>e.toLowerCase())),i=new Set;for(const c of t){const e=c.family.replace(/^["']|["']$/g,"").toLowerCase();"loaded"===c.status&&a.has(e)&&i.add(Eo(c.family,c.weight,c.style,c.unicodeRange))}if(!i.size)return[];const s=[],l=new Set;for(const{rule:c,base:d}of function(e,t){const o=[],r=(e,t,n)=>{if(e&&!(n>4))for(const a of Array.from(e))a.styleSheet?r(Ao(a.styleSheet),a.styleSheet.href??t,n+1):a.cssRules?r(a.cssRules,t,n+1):a.style&&a.cssText?.trimStart().toLowerCase().startsWith("@font-face")&&o.push({rule:a,base:t})};for(const n of Array.from(e))r(Ao(n),n.href??t,0);return o}(o,n)){const e=c.style,t=e.getPropertyValue("font-family").trim().replace(/^["']|["']$/g,""),o=e.getPropertyValue("font-weight").trim(),n=e.getPropertyValue("font-style").trim(),a=e.getPropertyValue("unicode-range").trim(),u=Eo(t,o,n,a);if(!i.has(u)||l.has(u))continue;const h=So(e.getPropertyValue("src"));if(!h)continue;let p;try{p=new URL(h.url,d)}catch{continue}"data:"!==p.protocol&&p.origin!==r||(l.add(u),s.push({family:t,weight:o||"normal",style:n||"normal",unicodeRange:a,url:p.href,format:h.format}))}return s}const Co={woff2:"font/woff2",woff:"font/woff",truetype:"font/ttf",ttf:"font/ttf",opentype:"font/otf",otf:"font/otf"};async function No(e,t){let o=e.url;if(!o.startsWith("data:")){const r=await fetch(e.url,{credentials:"same-origin"});if(!r.ok)return"";const n=new Uint8Array(await r.arrayBuffer());if(n.length>t.left)return"";t.left-=n.length;const a=/\.(\w+)(?:[?#]|$)/.exec(new URL(e.url).pathname)?.[1]?.toLowerCase()??"";o=`data:${Co[e.format?.toLowerCase()??""]??Co[a]??"font/woff2"};base64,${function(e){let t="";for(let o=0;o<e.length;o+=32768)t+=String.fromCharCode(...e.subarray(o,o+32768));return btoa(t)}(n)}`}const r=e.format?` format("${e.format}")`:"",n=e.unicodeRange?`;unicode-range:${e.unicodeRange}`:"";return`@font-face{font-family:"${e.family.replace(/["<>&]/g,"")}";font-weight:${e.weight};font-style:${e.style}${n};src:url("${o}")${r}}`}const Lo=new WeakMap;function Fo(e){Lo.delete(e)}function To(e){const t=String(e),o="string"==typeof e&&/^[=+\-@\t\r\n]/.test(t)?`'${t}`:t;return/[",\r\n]/.test(o)?`"${o.replace(/"/g,'""')}"`:o}function Oo(e,t,o=Date.now()){const r=[["timestamp","entity","value","unit"]];if(e)for(const n of e)for(const e of n.points){if(null===e.v||e.carried)continue;const t=n.entity.config?go({config:n.entity.config},e.v):e.v;r.push([new Date(e.t).toISOString(),n.entity.entityId,t,n.entity.unit])}else{const e=new Date(o).toISOString();for(const o of t)null!==o.value&&r.push([e,o.entityId,o.value,o.unit])}return function(e){return e.map(e=>e.map(To).join(",")).join("\r\n")+"\r\n"}(r)}const Po=/^[A-Za-z_][A-Za-z0-9_.\-/ ]*$/,Do=/^(true|false|yes|no|on|off|null|~|y|n)$/i;function Uo(e){if(null==e)return"null";if("number"==typeof e)return Number.isFinite(e)?String(e):"null";if("boolean"==typeof e)return String(e);const t=String(e);return""===t||!Po.test(t)||Do.test(t)||t.endsWith(" ")?JSON.stringify(t):t}function Io(e){return!Po.test(e)||Do.test(e)||e.includes(" ")?JSON.stringify(e):e}const Ho=e=>"object"==typeof e&&null!==e&&!Array.isArray(e);function Wo(e,t=""){if(Array.isArray(e))return 0===e.length?`${t}[]\n`:e.map(e=>{if(Ho(e)&&Object.keys(e).length>0){const o=Wo(e,`${t}  `);return`${t}- ${o.slice(t.length+2)}`}return Array.isArray(e)&&e.length>0?`${t}-\n${Wo(e,`${t}  `)}`:`${t}- ${Ho(e)?"{}":Array.isArray(e)?"[]":Uo(e)}\n`}).join("");if(Ho(e)){const o=Object.entries(e).filter(([,e])=>void 0!==e);return 0===o.length?`${t}{}\n`:o.map(([e,o])=>{if(Ho(o)&&Object.keys(o).length>0||Array.isArray(o)&&o.length>0)return`${t}${Io(e)}:\n${Wo(o,`${t}  `)}`;const r=Ho(o)?"{}":Array.isArray(o)?"[]":Uo(o);return`${t}${Io(e)}: ${r}\n`}).join("")}return`${t}${Uo(e)}\n`}function Ro(e,t,o=Date.now()){return`${(e??"").normalize("NFKD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60)||"chartdeck"}-${new Date(o).toISOString().slice(0,10)}.${t}`}const qo=["fill","fill-opacity","stroke","stroke-width","stroke-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stop-color","stop-opacity","opacity","visibility","display","transform","transform-origin","transform-box","vector-effect","font-family","font-size","font-weight","text-anchor","dominant-baseline"],Bo=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Zo=e=>Math.round(100*e)/100;function Vo(e){if(!e||"transparent"===e)return!1;const t=/^rgba?\(([^)]*)\)$/.exec(e.trim())?.[1].split(/[\s,/]+/).filter(Boolean);return!t||t.length<4||parseFloat(t[3])>0}function Go(e,t){const o=e.getBoundingClientRect(),r=t.title?44:0,n=Math.max(1,Math.ceil(o.width)),a=Math.max(1,Math.ceil(o.height+r)),i=[`<rect width="${n}" height="${a}" rx="12" fill="${Bo(t.background)}"/>`];if(t.title){const o=zo(getComputedStyle(e).fontFamily||"Roboto, Noto");i.push(`<text x="16" y="30" font-family="${Bo(o)}" font-size="20" fill="${Bo(t.color)}">${Bo(t.title)}</text>`)}const s=e=>({x:e.left-o.left,y:e.top-o.top+r,w:e.width,h:e.height}),l=e=>{if(t.skip?.(e))return;const o=getComputedStyle(e);if("none"===o.display||"hidden"===o.visibility||0===Number(o.opacity))return;const r=s(e.getBoundingClientRect());if(e instanceof SVGSVGElement)return void(r.w>0&&r.h>0&&i.push(function(e,t,o,r,n){const a=e.cloneNode(!0),i=[e,...e.querySelectorAll("*")],s=[a,...a.querySelectorAll("*")];return i.forEach((e,t)=>{const o=getComputedStyle(e),r=qo.map(e=>[e,o.getPropertyValue(e)]).filter(([,e])=>""!==e),n=s[t];n.removeAttribute("class"),r.length&&n.setAttribute("style",r.map(([e,t])=>`${e}:${t}`).join(";"))}),a.setAttribute("x",String(Zo(t))),a.setAttribute("y",String(Zo(o))),a.setAttribute("width",String(Zo(r))),a.setAttribute("height",String(Zo(n))),a.removeAttribute("role"),(new XMLSerializer).serializeToString(a)}(e,r.x,r.y,r.w,r.h)));const n=Number(o.opacity),a=n<1?` opacity="${n}"`:"";if(r.w>0&&r.h>0&&Vo(o.backgroundColor)){const e=Math.min(parseFloat(o.borderTopLeftRadius)||0,r.w/2,r.h/2);i.push(`<rect x="${Zo(r.x)}" y="${Zo(r.y)}" width="${Zo(r.w)}" height="${Zo(r.h)}" rx="${Zo(e)}" fill="${Bo(o.backgroundColor)}"${a}/>`)}const c=[["Top",r.x,r.y,r.x+r.w,r.y],["Bottom",r.x,r.y+r.h,r.x+r.w,r.y+r.h],["Left",r.x,r.y,r.x,r.y+r.h],["Right",r.x+r.w,r.y,r.x+r.w,r.y+r.h]];for(const[t,s,l,d,u]of c){const e=parseFloat(o.getPropertyValue(`border-${t.toLowerCase()}-width`))||0,r=o.getPropertyValue(`border-${t.toLowerCase()}-style`),n=o.getPropertyValue(`border-${t.toLowerCase()}-color`);if(e>0&&"none"!==r&&"hidden"!==r&&Vo(n)){const t="dashed"===r?` stroke-dasharray="${3*e} ${2*e}"`:"dotted"===r?` stroke-dasharray="${e} ${e}"`:"";i.push(`<line x1="${Zo(s)}" y1="${Zo(l)}" x2="${Zo(d)}" y2="${Zo(u)}" stroke="${Bo(n)}" stroke-width="${e}"${t}${a}/>`)}}for(const t of function(e){return[...e.childNodes].filter(e=>3===e.nodeType&&""!==(e.textContent??"").trim())}(e)){const r=document.createRange();r.selectNodeContents(t);const n=s("function"==typeof r.getBoundingClientRect?r.getBoundingClientRect():e.getBoundingClientRect()),l=parseFloat(o.fontSize)||14,c=o.textDecorationLine&&"none"!==o.textDecorationLine?` text-decoration="${Bo(o.textDecorationLine)}"`:"";i.push(`<text x="${Zo(n.x)}" y="${Zo(n.y+(n.h+.7*l)/2)}" font-family="${Bo(zo(o.fontFamily))}" font-size="${l}" font-weight="${Bo(o.fontWeight)}" fill="${Bo(o.color)}"${c}${a}>${Bo((t.textContent??"").replace(/\s+/g," ").trim())}</text>`)}for(const t of e.children)l(t)};for(const c of e.children)l(c);return{svg:`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${a}" viewBox="0 0 ${n} ${a}">${i.join("")}</svg>`,width:n,height:a}}function Yo(e,t){if("undefined"==typeof URL||"function"!=typeof URL.createObjectURL||"undefined"==typeof document)return!1;try{const o=URL.createObjectURL(e),r=document.createElement("a");return r.href=o,r.download=t,r.rel="noopener",r.style.display="none",document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(o),1e3),!0}catch{return!1}}const Xo=["png","svg","csv","yaml"],Ko=new WeakMap;function Jo(e){let t=Ko.get(e);return t||(t={open:!1},Ko.set(e,t)),t}function Qo(e,t){const o=Jo(e.host);o.open!==t&&(o.open=t,o.outside&&(window.removeEventListener("pointerdown",o.outside,!0),o.outside=void 0),t&&(o.outside=t=>{t.composedPath().some(e=>e instanceof Element&&e.classList.contains("export"))||Qo(e,!1)},window.addEventListener("pointerdown",o.outside,!0)),e.requestUpdate())}function er(e,t,o){const r=Jo(e.host);r.status=Ye(e.hass,t,o),void 0!==r.statusTimer&&clearTimeout(r.statusTimer),r.statusTimer=setTimeout(()=>{r.status=void 0,r.statusTimer=void 0,e.requestUpdate()},2500),e.requestUpdate()}async function tr(e,t,o,r){return await async function(e){try{const t=globalThis.navigator?.clipboard;return!(!t||"function"!=typeof t.writeText||(await t.writeText(e),0))}catch{return!1}}(t)?er(e,"export_copied"):Yo(new Blob([t],{type:o}),Ro(e.raw.title,r))?er(e,"export_saved_file"):void er(e,"export_failed")}async function or(e,t){try{if("csv"===t)return await tr(e,Oo(Lo.get(e.host),e.items),"text/csv","csv");if("yaml"===t)return await tr(e,Wo(e.raw),"text/yaml","yaml");const o=e.content();if(!o)return er(e,"export_failed");const r=function(e){const t=getComputedStyle(e),o=e.shadowRoot?.querySelector("ha-card"),r=o?getComputedStyle(o).backgroundColor:"";return{background:Vo(r)?r:t.getPropertyValue("--card-background-color").trim()||t.getPropertyValue("--ha-card-background").trim()||"#ffffff",color:t.color||t.getPropertyValue("--primary-text-color").trim()||"#212121"}}(e.host),n=Go(o,{title:e.raw.title,...r,skip:e=>e.classList.contains("export")}),a=await async function(e,t,o=document){try{const r=o.fonts;if(!r||"function"!=typeof fetch||"function"!=typeof btoa)return e;const n=o.location?.origin??"",a=jo(t,r,o.styleSheets,n,o.baseURI);if(!a.length)return e;const i={left:2e6},s=(await Promise.all(a.map(e=>No(e,i).catch(()=>"")))).filter(Boolean);if(!s.length)return e;const l=e.indexOf(">")+1;return`${e.slice(0,l)}<defs><style>${s.join("")}</style></defs>${e.slice(l)}`}catch{return e}}(n.svg,getComputedStyle(o).fontFamily);if("svg"===t){return er(e,Yo(new Blob([a],{type:"image/svg+xml"}),Ro(e.raw.title,"svg"))?"export_saved":"export_failed")}const i=await async function(e,t,o,r=2){if("undefined"==typeof Image||"undefined"==typeof document)return null;const n=document.createElement("canvas");n.width=Math.round(t*r),n.height=Math.round(o*r);let a=null;try{a=n.getContext("2d")}catch{a=null}if(!a||"function"!=typeof n.toBlob)return null;const i=new Image;return i.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`,await("function"==typeof i.decode?i.decode():new Promise((e,t)=>{i.onload=()=>e(),i.onerror=()=>t(new Error("image"))})),a.scale(r,r),a.drawImage(i,0,0,t,o),new Promise(e=>{try{n.toBlob(t=>e(t),"image/png")}catch{e(null)}})}(a,n.width,n.height,2);er(e,null!==i&&Yo(i,Ro(e.raw.title,"png"))?"export_saved":"export_failed")}catch{er(e,"export_failed")}}function rr(e){if(!0!==e.raw.export)return Z;const t=Jo(e.host),o=t=>Ye(e.hass,t);return R`<div class="export ${e.raw.title?"titled":"inline"}" @keydown=${o=>{if("Escape"===o.key&&t.open)return o.stopPropagation(),Qo(e,!1),void e.host.shadowRoot?.querySelector(".export-button")?.focus();if(!t.open||"ArrowDown"!==o.key&&"ArrowUp"!==o.key)return;o.preventDefault();const r=[...e.host.shadowRoot?.querySelectorAll(".export-item")??[]],n=r.indexOf(e.host.shadowRoot?.activeElement),a="ArrowDown"===o.key?(n+1)%r.length:(n-1+r.length)%r.length;r[a]?.focus()}}>
    ${t.status?R`<span class="export-status" role="status">${t.status}</span>`:Z}
    <button
      class="export-button"
      type="button"
      aria-label=${o("export_menu")}
      aria-haspopup="menu"
      aria-expanded=${t.open?"true":"false"}
      @click=${o=>{o.stopPropagation(),Qo(e,!t.open)}}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${"M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z"}></path></svg>
    </button>
    ${t.open?R`<div class="export-menu" role="menu" aria-label=${o("export_menu")}>
            ${Xo.map(t=>R`<button
                  class="export-item"
                  type="button"
                  role="menuitem"
                  data-action=${t}
                  @click=${(t=>o=>{o.stopPropagation(),Qo(e,!1),or(e,t)})(t)}
                >
                  <span>${o(`export_${t}`)}</span><span class="export-hint">${o(`export_${t}_hint`)}</span>
                </button>`)}
          </div>`:Z}
  </div>`}const nr=a`
  ha-card:has(> .export) {
    position: relative;
  }
  .export {
    z-index: 5;
    display: flex;
    align-items: center;
    gap: 4px;
  }
  /* Titled: in the title row's right-hand end, clear of the chart. */
  .export.titled {
    position: absolute;
    top: 12px;
    right: 8px;
  }
  /* Untitled: a short row of its own, right-aligned; the chart starts just under it. */
  .export.inline {
    position: relative;
    justify-content: flex-end;
    padding: 4px 4px 0;
  }
  .export.inline + .content,
  .export.inline + .content:has(> .chart > .frame.compact) {
    padding-top: 0;
  }
  ha-card:has(.frame.compact) > .export.inline {
    padding: 2px 2px 0;
  }
  ha-card:has(.frame.compact) > .export .export-button {
    width: 28px;
    height: 28px;
  }
  .export-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    padding: 0;
    border: none;
    border-radius: 50%;
    color: var(--secondary-text-color);
    background: color-mix(in srgb, var(--card-background-color, #fff) 70%, transparent);
    cursor: pointer;
  }
  .export-button svg {
    width: 20px;
    height: 20px;
    fill: currentColor;
  }
  .export-button:hover,
  .export-button[aria-expanded='true'] {
    background: color-mix(in srgb, var(--primary-text-color) 10%, var(--card-background-color, #fff));
  }
  .export-button:focus-visible,
  .export-item:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 1px;
  }
  .export-menu {
    position: absolute;
    top: calc(100% + 4px);
    right: 0;
    min-width: 200px;
    max-width: calc(100vw - 32px);
    padding: 4px;
    border-radius: 8px;
    background: var(--card-background-color, #fff);
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
    display: flex;
    flex-direction: column;
  }
  .export-item {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    padding: 8px 10px;
    border: none;
    border-radius: 4px;
    font: inherit;
    font-size: 0.875em;
    text-align: start;
    color: var(--primary-text-color);
    background: none;
    cursor: pointer;
    white-space: nowrap;
  }
  .export-item:hover {
    background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
  }
  .export-hint {
    font-size: 0.85em;
    color: var(--secondary-text-color);
  }
  .export-status {
    font-size: 0.75em;
    padding: 2px 8px;
    border-radius: 10px;
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--primary-text-color) 10%, var(--card-background-color, #fff));
    white-space: nowrap;
  }
`,ar=e=>e.map(e=>({...e})),ir=e=>Math.round(9*e/5+32);function sr(e,t,o){if(!e||!t?.length)return;let r;for(const n of t){const t="string"==typeof n?{entity:n}:n;if(!t?.entity||t.attribute||t.formula)return;const a=e.states[t.entity]?.attributes,i=a?.device_class;if("string"!=typeof i)return;const s=a?.unit_of_measurement,l=t.unit??o??("string"==typeof s?s:void 0);if(r&&(r.deviceClass!==i||r.unit!==l))return;r={deviceClass:i,unit:l}}return r?function(e,t){if("temperature"===e){const o=Ue.temperature;if("°C"===t)return{deviceClass:e,min:10,max:30,severity:ar(o)};if("°F"===t){const t=o.map(e=>({...e,from:ir(e.from)}));return{deviceClass:e,min:ir(10),max:ir(30),severity:t}}return}if("battery"===e&&"%"===t)return{deviceClass:e,min:0,max:100,severity:ar(Ue.battery)}}(r.deviceClass,r.unit):void 0}const lr=e=>null==e||""===e;function cr(e,t){if(!function(e){return lr(e.min)&&lr(e.max)&&void 0===e.severity}(e))return e;const o=sr(t,e.entities,e.unit);return o?{...e,min:o.min,max:o.max,severity:o.severity}:e}const dr=36e5,ur=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],hr=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],pr=new Map;function mr(e){let t=pr.get(e);return t||(t=new Intl.DateTimeFormat("en-US",{timeZone:e,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",weekday:"short"}),pr.set(e,t)),t}function fr(e,t){const o={};for(const r of mr(t).formatToParts(new Date(e)))o[r.type]=r.value;return{year:Number(o.year),month:Number(o.month),day:Number(o.day),hour:Number(o.hour)%24,minute:Number(o.minute),second:Number(o.second),weekday:ur.indexOf(o.weekday)+1}}function gr(e,t){const o=fr(e,t);return Date.UTC(o.year,o.month-1,o.day,o.hour,o.minute,o.second)-1e3*Math.floor(e/1e3)}function yr(e,t,o,r=1,n=0,a=0,i=0){const s=Date.UTC(t,o-1,r,n,a,i),l=new Date(s),c=gr(s-864e5,e),d=gr(s+864e5,e),u=[s-c,s-d].filter(t=>{const o=fr(t,e);return o.year===l.getUTCFullYear()&&o.month===l.getUTCMonth()+1&&o.day===l.getUTCDate()&&o.hour===l.getUTCHours()&&o.minute===l.getUTCMinutes()&&o.second===l.getUTCSeconds()});return u.length?Math.min(...u):function(e,t,o,r){for(;t-e>1e3;){const n=1e3*Math.floor((e+t)/2e3);gr(n,r)===o?e=n:t=n}return t}(s-d,s-c,c,e)}function vr(e,t,o){const r=new Date(Date.UTC(e,t-1,o));return{year:r.getUTCFullYear(),month:r.getUTCMonth()+1,day:r.getUTCDate()}}function _r(e,t,o){const r=fr(t,o.timeZone);switch(e){case"hour":return t-t%1e3-1e3*(60*r.minute+r.second);case"day":return yr(o.timeZone,r.year,r.month,r.day);case"week":{const e=(r.weekday-o.firstDay+7)%7,t=vr(r.year,r.month,r.day-e);return yr(o.timeZone,t.year,t.month,t.day)}case"month":return yr(o.timeZone,r.year,r.month,1);case"year":return yr(o.timeZone,r.year,1,1)}}function br(e,t,o,r){if("hour"===e)return t+o*dr;const n=fr(t,r.timeZone);let{year:a,month:i,day:s}=n;if("day"===e)({year:a,month:i,day:s}=vr(a,i,s+o));else if("week"===e)({year:a,month:i,day:s}=vr(a,i,s+7*o));else{const t=vr(a,i+("year"===e?12*o:o),1),r=vr(t.year,t.month+1,0).day;({year:a,month:i}=t),s=Math.min(s,r)}return yr(r.timeZone,a,i,s,n.hour,n.minute,n.second)}function xr(e,t,o,r,n=1e4){const a=[_r(e,t,r)];let i=1;for(;a[a.length-1]<o&&a.length<=n;){const t="hour"===e?a[0]+i*dr:br(e,a[0],i,r);a.push(t>a[a.length-1]?t:a[a.length-1]+dr),i++}return 1===a.length&&a.push(br(e,a[0],1,r)),a}function wr(e){try{const t=new Intl.Locale(e),o=t.getWeekInfo?.().firstDay??t.weekInfo?.firstDay;return"number"==typeof o&&o>=1&&o<=7?o:1}catch{return 1}}function $r(e){const t=e?.locale,o=e?.config?.time_zone,r="server"===t?.time_zone&&function(e){if("string"!=typeof e||""===e)return!1;try{return mr(e),!0}catch{return!1}}(o)?o:(new Intl.DateTimeFormat).resolvedOptions().timeZone||"UTC",n=hr.indexOf(String(t?.first_weekday??"language"))+1;return{timeZone:r,firstDay:n>0?n:wr(t?.language??e?.language??"en")}}const kr=["hour","day","week","month"],Mr=["day","week","month","year"],zr=["now","end"],Er={last:24,unit:"hour",offset:0,navigate:!1,until:"now"},Sr={hour:36e5,day:864e5,week:6048e5},Ar={hour:1/24,day:1,week:7,month:31};function jr(e,t,o){const r="string"==typeof e&&""!==e.trim()?Number(e):e;if("number"!=typeof r||!Number.isInteger(r)||r<t)throw new Error(o);return r}function Cr(e,t,o){if(!t.includes(e))throw new Error(`"${o}" must be one of: ${t.join(", ")}`);return e}function Nr(e){if(null==e)return Er;if("object"!=typeof e||Array.isArray(e))throw new Error('"period" must have "last" and "unit"');const t=e,o={last:jr(t.last??Er.last,1,'"period.last" must be a whole number of 1 or more'),unit:Cr(t.unit??Er.unit,kr,"period.unit"),offset:jr(t.offset??0,0,'"period.offset" must be a whole number of 0 or more'),navigate:void 0!==t.navigate&&!0===t.navigate,until:Cr(t.until??"now",zr,"period.until")};if(o.last*Ar[o.unit]>3660)throw new Error('"period" must be 10 years or less');if(o.offset>1e4)throw new Error('"period.offset" must be 10000 or less');if(void 0!==t.navigate&&"boolean"!=typeof t.navigate)throw new Error('"period.navigate" must be true or false');return void 0!==t.calendar&&(o.calendar=Cr(t.calendar,Mr,"period.calendar")),o}function Lr(e,t,o){if("month"===e.unit){if(o)return{start:br("month",t,-e.last,o),end:t};const r=new Date(t);return r.setMonth(r.getMonth()-e.last),{start:r.getTime(),end:t}}return{start:t-e.last*Sr[e.unit],end:t}}function Fr(e,t,o,r=0){const n=Math.max(0,e.offset+r);if(e.calendar){const r=e.calendar,a=br(r,_r(r,t,o),-n,o),i=br(r,a,1,o);return{start:a,end:0===n&&"now"===e.until?t:i,live:0===n,back:n}}if("month"===e.unit){return{...Lr(e,0===n?t:br("month",t,-n*e.last,o),o),live:0===n,back:n}}const a=e.last*Sr[e.unit];return{start:t-(n+1)*a,end:t-n*a,live:0===n,back:n}}const Tr=new WeakMap;function Or(e,t){const o=Tr.get(e);return o&&o.key===JSON.stringify(t)?o.steps:0}function Pr(e,t,o){Tr.set(e,{key:JSON.stringify(t),steps:Math.max(-t.offset,o)})}const Dr=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],Ur=new Map(Dr.map((e,t)=>[e,22.5*t])),Ir=[[/north/g,"n"],[/south/g,"s"],[/east/g,"e"],[/west/g,"w"]];function Hr(e){const t=(e%360+360)%360;return 360===t?0:t}function Wr(e){if("number"==typeof e)return Number.isFinite(e)?Hr(e):null;if("string"!=typeof e)return null;const t=e.trim().toLowerCase();if(""===t)return null;const o=Number(t.replace(/\s*°$/,""));if(Number.isFinite(o))return Hr(o);let r=t.replace(/[\s_-]+/g,"");for(const[n,a]of Ir)r=r.replace(n,a);return Ur.get(r.toUpperCase())??null}function Rr(e){if("number"==typeof e)return Number.isFinite(e)?e:null;if("on"===e)return 1;if("off"===e)return 0;if("string"!=typeof e||""===e.trim())return null;const t=Number(e);return Number.isFinite(t)?t:null}function qr(e){const t=e.bearing?Wr:Rr,o=e.stateMap;return o?e=>Ft(e,o)??t(e):t}function Br(e){return"string"==typeof e?e:"number"==typeof e||"boolean"==typeof e?String(e):void 0}function Zr(e,t,o=!1,r=Rr){return o?{t:e,v:null,s:Br(t)}:{t:e,v:r(t)}}function Vr(e,t,o=!1,r=Rr){const n=[];for(const a of e??[]){const e=a.lu??a.lc;if(void 0===e)continue;const i=t?a.a?.[t]:a.s;n.push(Zr(Math.round(1e3*e),i,o,r))}return n}const Gr=e=>"number"==typeof e&&Number.isFinite(e)?e:null;function Yr(e,t){return(e??[]).map(e=>{const o="number"==typeof e.start?e.start:Date.parse(e.start);let r;return r="change"===t?Gr(e.change):"state"===t?Gr(e.state)??Gr(e.mean):"min"===t||"max"===t?Gr(e[t])??Gr(e.mean)??Gr(e.state):Gr(e.mean)??Gr(e.state),{t:o,v:r,min:e.min??null,max:e.max??null}})}function Xr(e){const t=(e.end-e.start)/864e5;return t<=2?"5minute":t<=35?"hour":t<=400?"day":"month"}function Kr(e){return{period:Xr(e),types:["mean","min","max","state"],value:"mean"}}function Jr(e,t,o){return on(t,t=>async function(e,t,o){const r=new Map;if(!e.callWS||0===t.length)return r;const n={type:"history/history_during_period",start_time:new Date(o.start).toISOString(),end_time:new Date(o.end).toISOString(),significant_changes_only:!1},a=[...new Set(t.filter(e=>!e.attribute).map(e=>e.entity))],i=[...new Set(t.filter(e=>e.attribute).map(e=>e.entity))],s=[];a.length&&s.push(e.callWS({...n,entity_ids:a,minimal_response:!0,no_attributes:!0}).then(e=>{for(const o of t.filter(e=>!e.attribute))r.set(rn(o),Vr(e?.[o.entity],void 0,o.text,qr(o)))}));i.length&&s.push(e.callWS({...n,entity_ids:i,no_attributes:!1}).then(e=>{for(const o of t.filter(e=>e.attribute))r.set(rn(o),Vr(e?.[o.entity],o.attribute,o.text,qr(o)))}));return await Promise.all(s),r}(e,t,o))}function Qr(e,t,o,r=Kr(o)){return on(t,t=>async function(e,t,o,r){const n=new Map;if(!e.callWS||0===t.length)return n;const a=[...new Set(t.map(e=>e.entity))],i=await e.callWS({type:"recorder/statistics_during_period",start_time:new Date(o.start).toISOString(),end_time:new Date(o.end).toISOString(),statistic_ids:a,period:r.period,types:r.types});for(const s of t)n.set(rn(s),Yr(i?.[s.entity],s.statistic??r.value));return n}(e,t,o,r))}function en(e,t){const o={};for(const[r,n]of Object.entries(e.vars))o[r]=Rr(t.states[n]?.state);return ut(e.expr,o)}function tn(e){return e.formula&&!e.text?mt(e):void 0}async function on(e,t){const o=e.map(e=>[e,tn(e)]);if(o.every(([,e])=>!e))return t(e);const r=[],n=new Set,a=e=>{n.has(rn(e))||(n.add(rn(e)),r.push(e))};for(const[l,c]of o)if(c)for(const e of Object.values(c.vars))a({entity:e});else a(l);const i=await t(r),s=new Map(i);for(const[l,c]of o){if(!c)continue;const e=Object.fromEntries(Object.entries(c.vars).map(([e,t])=>[e,i.get(t)??[]]));s.set(rn(l),gt(c.expr,e))}return s}function rn(e){const t=tn(e);if(t)return`=${t.text}|${JSON.stringify(t.vars)}`;let o=e.attribute?`${e.entity}|${e.attribute}`:e.entity;var r;return e.stateMap&&!e.text&&(o=`${o}|map:${r=e.stateMap,JSON.stringify(Object.entries(r).sort(([e],[t])=>e<t?-1:e>t?1:0))}`),e.text?`${o}|text`:e.statistic?`${o}|stat:${e.statistic}`:e.bearing?`${o}#bearing`:o}function nn(e){let t=1/0;for(const o of e)if(o<t)t=o;else if(o!=o)return NaN;return t}function an(e){let t=-1/0;for(const o of e)if(o>t)t=o;else if(o!=o)return NaN;return t}const sn=["hour","day","week","month"],ln=["mean","sum","min","max","first","last","change"];function cn(e){if(void 0!==e.aggregate&&!ln.includes(e.aggregate))throw new Error(`"aggregate" must be one of: ${ln.join(", ")}`);if(void 0!==e.group_by){if(!sn.includes(e.group_by))throw new Error(`"group_by" must be one of: ${sn.join(", ")}`);return{unit:e.group_by,aggregate:e.aggregate??"mean"}}}function dn(e){let t=null;return e.map(e=>{if(null===e.v)return null;if(null===t)return t=e.v,0;if(e.v>=t){const o=e.v-t;return t=e.v,o}return t-e.v>.1*Math.abs(t)?(t=e.v,Math.max(0,e.v)):0})}function un(e,t,o,r,n=!1){const a="change"===o?dn(e):[],i=[];let s=0;for(let l=0;l+1<t.length;l++){const c=t[l],d=t[l+1],u=Math.min(d,r);for(;s<e.length&&e[s].t<c;)s++;const h={t:c,end:d,v:null};if(i.push(h),u<=c)continue;const p=[],m=e[s-1];let f=s;const g=f<e.length&&e[f].t<u?e[f].t:u;for(m&&g>c&&p.push({v:m.v,dt:g-c,reading:!1,carried:!0,up:0});f<e.length&&e[f].t<u;f++){const t=f+1<e.length&&e[f+1].t<u?e[f+1].t:u,o=e[f];p.push({v:o.v,dt:t-o.t,reading:!0,carried:!0===o.carried,up:a[f]??null})}const y=p.filter(e=>null!==e.v);if(0===y.length)continue;const v=y.map(e=>e.v);switch(n&&(h.min=nn(v),h.max=an(v)),o){case"mean":{const e=y.reduce((e,t)=>e+t.dt,0);h.v=e>0?y.reduce((e,t)=>e+t.v*t.dt,0)/e:v.reduce((e,t)=>e+t,0)/v.length;break}case"min":h.v=nn(v);break;case"max":h.v=an(v);break;case"first":h.v=v[0];break;case"last":h.v=v[v.length-1];break;case"sum":{const e=y.filter(e=>e.reading&&!e.carried);h.v=e.length?e.reduce((e,t)=>e+t.v,0):null;break}case"change":h.v=y.reduce((e,t)=>e+(t.reading&&!t.carried?t.up??0:0),0)}}return i}function hn(e,t,o,r=1/0,n=!1){const a=[];let i=0;for(let s=0;s+1<t.length;s++){const l=t[s],c=t[s+1];for(;i<e.length&&e[i].t<l;)i++;let d=i;const u=[],h=[],p=[];for(;d<e.length&&e[d].t<c;d++){const t=e[d];null===t.v||t.carried||(u.push(t.v),h.push(t.min??t.v),p.push(t.max??t.v))}let m=null;if(u.length&&l<r)if("mean"===o)m=u.reduce((e,t)=>e+t,0)/u.length;else if("sum"===o||"change"===o)m=u.reduce((e,t)=>e+t,0);else if("min"===o)m=nn(u);else if("max"===o)m=an(u);else if("last"===o)m=u[u.length-1];else{const t=e.slice(0,i).reverse().find(e=>null!==e.v),o=e.slice(i,d).find(e=>e.carried&&null!==e.v);m=(t??o)?.v??u[0]}const f={t:l,end:c,v:m};n&&null!==m&&(f.min=nn(h),f.max=an(p)),a.push(f)}return a}const pn={"5minute":3e5,hour:36e5,day:9e7,week:6912e5,month:27648e5},mn={mean:{types:["mean"],value:"mean"},min:{types:["min"],value:"min"},max:{types:["max"],value:"max"},first:{types:["state","mean"],value:"state"},last:{types:["state","mean"],value:"state"},sum:{types:["change"],value:"change"},change:{types:["change"],value:"change"}};function fn(e,t,o,r=!1){const n=t.timeZone===o&&("week"!==e.unit||1===t.firstDay),a="hour"!==e.unit&&n?e.unit:"hour",{types:i,value:s}=mn[e.aggregate];return{period:a,types:r?[...new Set([...i,"min","max"])]:i,value:s}}const gn={"5minute":3e5,hour:36e5,day:864e5,week:864e5,month:864e5};class yn{constructor(e){this.onChange=e,this.shape="",this.loadedFrom=1/0,this.loadedTo=-1/0,this.status="loading",this.data=new Map,this.seen=new Map,this.generation=0,this.stale=!1}get(e,t,o,r,n={}){const a=n.live??!0,i="statistics"===r?n.statistics??Kr(o):void 0,s=`${r}|${t.map(rn).join(",")}|${i?JSON.stringify(i):""}`,l=void 0!==this.pausedAt&&Date.now()-this.pausedAt>wn,c=void 0!==this.pausedAt&&"statistics"===r&&a;this.pausedAt=void 0;const d=Math.max(6e4,(o.end-o.start)/100),u=o.start<this.loadedFrom||(a?this.loadedTo!==1/0:o.end>this.loadedTo+d);if(s!==this.shape||u||l&&a||c||this.stale){const n=s===this.shape&&!u&&"statistics"===r&&"ready"===this.status;this.shape=s,this.stale=!1,this.load(e,t,o,a,i,n)}"ready"===this.status&&"history"===r&&this.loadedTo===1/0&&this.appendLive(e,t);const h=new Map;for(const[p,m]of this.data)a&&this.loadedTo===1/0&&"ready"===this.status&&xn(m,o.start)&&(this.loadedFrom=Math.max(this.loadedFrom,o.start)),h.set(p,_n(m,o));return{status:this.status,data:h,error:this.error}}pause(){clearTimeout(this.timer),this.timer=void 0,this.pausedAt=Date.now()}dispose(){clearTimeout(this.timer),this.timer=void 0,this.shape="",this.stale=!1,this.loadedFrom=1/0,this.loadedTo=-1/0,this.generation++}load(e,t,o,r,n,a=!1){const i=++this.generation;a||(this.status="loading"),this.loadedFrom=o.start,this.loadedTo=r?1/0:o.end,clearTimeout(this.timer);(n?Qr(e,t,o,n):Jr(e,t,o)).then(o=>{if(i===this.generation){this.data=o,this.status="ready",this.error=void 0,this.seen.clear();for(const o of t)this.seen.set(rn(o),vn(e,o));n&&r&&this.refreshLater(n),this.onChange()}},e=>{i===this.generation&&(a?n&&r&&this.refreshLater(n):(this.status="error",this.error=e instanceof Error?e.message:String(e?.message??e),this.onChange()))})}refreshLater(e){this.timer=setTimeout(()=>{this.stale=!0,this.onChange()},gn[e.period])}appendLive(e,t){for(const o of t){const t=rn(o),r=vn(e,o),n=this.seen.get(t);if(r.some(e=>!e)||n&&r.every((e,t)=>e===n[t]))continue;this.seen.set(t,r);const a=an(r.map(e=>Date.parse(e.last_updated??e.last_changed??"")||Date.now())),i=this.data.get(t)??[],s=i[i.length-1];if(s&&a<=s.t)continue;const l=tn(o),c=r[0];i.push(l?{t:a,v:en(l,e)}:Zr(a,o.attribute?c.attributes?.[o.attribute]:c.state,o.text,qr(o))),this.data.set(t,i)}}}function vn(e,t){const o=[...new Set(Object.values(tn(t)?.vars??{}))];return o.length?o.map(t=>e.states[t]):[e.states[t.entity]]}function _n(e,t){let o=0;for(;o<e.length&&e[o].t<t.start;)o++;const r=e.slice(o).filter(e=>e.t<=t.end),n=e[o-1];return n?[{...n,t:t.start,carried:!0},...r]:r}const bn=500;function xn(e,t){let o=0;for(;o<e.length&&e[o].t<t;)o++;return!(o-1<bn)&&(e.splice(0,o-1),!0)}const wn=6e4,$n=new WeakMap;function kn(e,t){let o=$n.get(e);return o||(o=new yn(t),$n.set(e,o)),o}function Mn(e){$n.get(e)?.pause()}const zn=["cumulative","derivative","rolling"],En=["none","day","week","month","billing"],Sn=["line","column","area","combined","range_area","sparkline","trend","streamgraph","histogram","violin","beeswarm","heatmap","slope","dumbbell","waterfall","scatter","bubble","box","candlestick","day_clock","spiral","strip_plot","cycle_plot","duration_curve"];const An={W:1,kW:1e3,MW:1e6},jn={Wh:1,kWh:1e3,MWh:1e6};function Cn(e,t,o,r){let n=null;for(let s=t.length-1;s>=0&&null===n;s--)n=t[s].v;if(null===n)return{...e,unit:o};const a=Gt(n,e.decimals,r),i=Kt(a,o);return{...e,unit:o,value:n,valueText:a,display:i,label:`${e.name}, ${i}`}}function Nn(e,t,o,r,n,a){const i=e.config;if("cumulative"!==i.transform||0===t.length)return{entity:e,points:t};const s=i.transform_reset??"none",l="number"==typeof i.transform_reset_day?i.transform_reset_day:1,c=t.map(e=>e.carried?{t:e.t,v:e.v,carried:!0}:{t:e.t,v:e.v}),d=function(e,t,o,r,n=1){if("none"===e||o<=t)return[];const a="billing"===e?xr("month",t,o,r).map(e=>n>1?br("day",e,n-1,r):e):xr(e,t,o,r);return a.filter(e=>e>t&&e<=o)}(s,c[0].t,r,n,l),u=function(e){if(e.formula)return"meter"===e.formula?"total":void 0;if(e.config.attribute)return;const t=e.stateObj?.attributes?.state_class;return"total_increasing"===t?"increasing":"total"===t?"total":void 0}(e);if(u){const t=function(e,t,o){const r="increasing"===o?dn(e):function(e){let t=null;return e.map(e=>{if(null===e.v)return null;const o=null===t?0:e.v-t;return t=e.v,o})}(e),n=[];let a=0,i=0;return e.forEach((o,s)=>{for(;i<t.length&&t[i]<=o.t;)n.push({t:t[i],v:a},{t:t[i],v:0}),a=0,i++;const l=!0===o.carried&&s>0&&null===e[s-1].v&&null!==r[s]?0:r[s];null!==l?(a+=l,n.push({t:o.t,v:a})):n.push({t:o.t,v:null})}),n}(c,d,u);return{entity:Cn(e,t,e.unit,a),points:t}}const h=e.stateObj?.attributes?.unit_of_measurement,{unit:p,factor:m}=(f=e.unit,g="string"==typeof h?h:void 0,void 0!==An[f]?{unit:`${f}h`,factor:1}:void 0!==jn[f]&&void 0!==g&&void 0!==An[g]?{unit:f,factor:An[g]/jn[f]}:{unit:f?`${f}·h`:"",factor:1});var f,g;let y=function(e,t,o){const r=[];let n=0,a=0,i=null,s=e[0]?.t??o;const l=e=>{null!==i&&e>s&&(n+=i*(e-s)/36e5),s=Math.max(s,e)},c=e=>{for(;a<t.length&&t[a]<=e;)l(t[a]),r.push({t:t[a],v:null===i?null:n},{t:t[a],v:null===i?null:0}),n=0,a++;l(e)};for(const u of e)c(u.t),i=u.v,r.push({t:u.t,v:null===u.v?null:n});const d=e[e.length-1];return d&&o>d.t&&(c(o),null!==i&&r.push({t:o,v:n})),r}(c,d,Math.max(r,o.start));return 1!==m&&(y=y.map(e=>null===e.v?e:{t:e.t,v:e.v*m})),{entity:Cn(e,y,p,a),points:y}}const Ln=e=>1===e.path.length&&"transform"===e.path[0],Fn=new WeakMap,Tn={schema:[],fields:[]};const On=["line","column","area"],Pn=36e5,Dn=1440,Un=/^\s*(\d{1,2}):(\d{2})(?::(\d{2}))?\s*$/,In=e=>"string"==typeof e&&/^[a-z_]+\.[a-z0-9_]+$/.test(e.trim()),Hn=e=>"object"==typeof e&&null!==e&&!Array.isArray(e);function Wn(e){if("string"!=typeof e)return;const t=Un.exec(e);if(!t)return;const o=Number(t[1]),r=Number(t[2]);return o>24||r>59||24===o&&r>0?void 0:60*o+r}function Rn(e,t){if(void 0===e||"boolean"==typeof e)return;if(!Hn(e))throw new Error(`"${t}" must be true, false or a list of options`);const{price:o,tariff:r,currency:n,split:a}=e;if(!(void 0===o||In(o)||"number"==typeof o&&Number.isFinite(o)))throw new Error(`"${t}.price" must be a number or an entity id`);if(void 0!==n&&("string"!=typeof n||!/^[A-Za-z]{3}$/.test(n)))throw new Error(`"${t}.currency" must be a three-letter currency code, like GBP or EUR`);if(void 0!==a&&"boolean"!=typeof a)throw new Error(`"${t}.split" must be true or false`);if(void 0!==r){if(!Array.isArray(r))throw new Error(`"${t}.tariff" must be a list of periods`);r.forEach((e,o)=>{const r=`${t}.tariff[${o}]`;if(!Hn(e))throw new Error(`"${r}" must have "from", "to" and "price"`);const n=Wn(e.from),a=Wn(e.to);if(void 0===n)throw new Error(`"${r}.from" must be a time, like 00:30`);if(void 0===a)throw new Error(`"${r}.to" must be a time, like 05:30`);if(n%Dn===a%Dn)throw new Error(`"${r}" must end at another time than it starts`);if("number"!=typeof e.price||!Number.isFinite(e.price))throw new Error(`"${r}.price" must be a number`);for(const t of["name","color"])if(void 0!==e[t]&&"string"!=typeof e[t])throw new Error(`"${r}.${t}" must be text`)})}}function qn(e,t){const o=e.cost,r=t.cost;if(!1===o)return;if(void 0===o&&(void 0===r||!1===r))return;const n={...Hn(r)?r:{},...Hn(o)?o:{}},a=e.energy_price;return void 0===n.price&&void 0===n.tariff&&void 0!==a&&(n.price=a),n}function Bn(e){return!!On.includes(String(e.style??"bar"))&&(void 0!==e.cost&&!1!==e.cost||(e.entities??[]).some(e=>Hn(e)&&void 0!==e.cost&&!1!==e.cost))}function Zn(e,t=[]){const o=new Set,r=e=>{Hn(e)&&In(e.price)&&o.add(e.price.trim())};r(e.cost);for(const n of e.entities??[])Hn(n)&&r(n.cost);for(const n of t){const t=qn(n,e);t&&In(t.price)&&o.add(t.price.trim())}return[...o]}function Vn(e){const t=[{price:e.price}],o=new Map,r=(e.tariff??[]).map(e=>{const r=e.name?`n:${e.name}`:`p:${e.price}`;let n=o.get(r);return void 0===n&&(n=t.length,o.set(r,n),t.push({name:e.name,price:e.price,color:e.color})),n});return{bands:t,bandOf:r}}function Gn(e,t){for(let o=0;o<t.length;o++){const{from:r,to:n}=t[o];if(r<n?e>=r&&e<n:e>=r||e<n)return o}return-1}const Yn={W:.001,kW:1,MW:1e3},Xn={Wh:.001,kWh:1,MWh:1e3};function Kn(e){const t=e.unit,o=e.config.attribute?void 0:e.stateObj?.attributes?.state_class;return void 0!==Yn[t]&&"total_increasing"!==o&&"total"!==o?{how:"power",factor:Yn[t]}:{how:"total"===o?"total":"increasing",factor:Xn[t]??1}}const Jn=new Set(["p","pence","penny","gbx","c","ct","cent","cents","¢","öre","øre","ore","rappen","rp"]),Qn={wh:1e3,kwh:1,mwh:.001};function ea(e,t){if(!e.length||e[0].t>t)return-1;let o=0,r=e.length-1;for(;o<r;){const n=o+r+1>>1;e[n].t<=t?o=n:r=n-1}return o}function ta(e,t){for(let o=t;o>=0;o--)if(null!==e[o].v)return e[o].v;return null}function oa(e,t,o,r,n){const a=Xt(o,r),i=n??a.decimals;if(null===t)return{...e,unit:a.unit,decimals:i,value:null,valueText:"",display:"",label:e.name};const s=Gt(t,i,r),l=Kt(s,a.unit);return{...e,unit:a.unit,decimals:i,value:t,valueText:s,display:l,label:`${e.name}, ${l}`}}const ra={1:["primary"],2:["green","red"],3:["green","amber","red"],4:["green","#84cc16","amber","red"]},na=["green","#14b8a6","#84cc16","amber","#f97316","red"];function aa(e,t,o){return e.name?e.name:"number"==typeof e.price?function(e,t,o){const{unit:r}=Xt(t,o);return Kt(Gt(e,Math.min(4,Math.max(2,(String(e).split(".")[1]??"").length)),o),r)}(e.price,t,o):Ye(o,"cost_band_standard")}const ia=new WeakMap;function sa(e,t,o,r,n=1){const{bandOf:a}=Vn(e),i=In(e.price)?(o?.points.get(e.price.trim())??[]).map(e=>null===e.v||1===n?e:{...e,v:e.v*n}):"number"==typeof e.price?e.price:void 0;return function(e,t,o,r,n){const a=Array.isArray(t)?t.filter(e=>null!==e.v):[],i=e=>{if("number"==typeof t)return t;if(!a.length)return null;let o=0,r=a.length-1;if(e<a[0].t)return a[0].v;for(;o<r;){const t=o+r+1>>1;a[t].t<=e?o=t:r=t-1}return a[o].v},s=o.map(e=>({from:Wn(e.from),to:Wn(e.to),price:e.price})).filter(e=>void 0!==e.from&&void 0!==e.to).map(e=>({...e,to:e.to%Dn})),l=new Set([e.start]);for(const d of a)d.t>e.start&&d.t<e.end&&l.add(d.t);if(s.length){let t=0;for(let o=_r("day",e.start,n);o<e.end&&t<3660;o=br("day",o,1,n),t++){const t=fr(o,n.timeZone);for(const o of s)for(const r of[o.from,o.to]){const o=yr(n.timeZone,t.year,t.month,t.day,Math.floor(r/60),r%60);o>e.start&&o<e.end&&l.add(o)}}}const c=[];for(const d of[...l].sort((e,t)=>e-t)){let e;if(s.length){const t=fr(d,n.timeZone),o=Gn(60*t.hour+t.minute,s);e=o>=0?{t:d,v:s[o].price,band:r[o]??0}:{t:d,v:i(d),band:0}}else e={t:d,v:i(d),band:0};const t=c[c.length-1];t&&t.v===e.v&&t.band===e.band||c.push(e)}return c}(t,i,e.tariff??[],a,r)}function la(e,t,o,r){const n=function(e,t){if(e.currency)return e.currency.toUpperCase();const o=t?.config?.currency;if("string"==typeof o&&/^[A-Za-z]{3}$/.test(o))return o.toUpperCase();const r=In(e.price)?t?.states[e.price.trim()]?.attributes?.unit_of_measurement:void 0,n="string"==typeof r?/^([A-Za-z]{3})\s*\//.exec(r)?.[1]:void 0;return n?n.toUpperCase():"EUR"}(o,r.hass),a="number"==typeof e.config.decimals?e.config.decimals:void 0;if(!function(e){return void 0!==e.price||(e.tariff??[]).length>0}(o))return{entity:oa(e,null,n,r.hass,a),points:t.map(e=>({t:e.t,v:null})),noPrice:!0};const i=sa(o,r.load,r.prices,r.zone,function(e){if("string"!=typeof e||!e.includes("/"))return 1;const[t,o]=e.split("/").map(e=>e.trim());return("GBp"===t||Jn.has(t.toLowerCase())?.01:1)*(Qn[o.toLowerCase()]??1)}(function(e,t){return In(e.price)?t?.states[e.price.trim()]?.attributes?.unit_of_measurement:void 0}(o,r.hass))),s=Kn(e),l=e=>{const o=(t,o)=>function(e,t,o,r){if(!e.length)return null;const n=e=>void 0===r||e.band===r?e.v:null===e.v?null:0;let a=0,i=e.length-1;for(;a<i;){const o=a+i+1>>1;e[o].t<=t?a=o:i=o-1}if(o<=t)return n(e[a]);let s=0,l=0;for(let c=a;c<e.length;c++){const r=Math.max(t,c===a?t:e[c].t);if(r>=o)break;const i=Math.min(o,c+1<e.length?e[c+1].t:o),d=n(e[c]);null!==d&&i>r&&(s+=d*(i-r),l+=i-r)}return l>0?s/l:null}(i,t,o,e);if(r.bounds&&"statistics"===r.source)return r.groupRows(function(e,t,o,r=Pn,n=!1){const a=n?r/Pn:1;return e.map(e=>{if(null===e.v)return{...e};const n=o(e.t,e.t+r);return{...e,v:null===n?null:e.v*t*a*n}})}(t,s.factor,o,Pn,"power"===s.how),r.bounds,r.until);const n=function(e,t,o,r=[],n=-1/0){const a=[];let i=0;if("power"!==t.how){const r="increasing"===t.how?dn(e):(()=>{let t=null;return e.map(e=>{if(null===e.v)return null;const o=null===t?0:e.v-t;return t=e.v,o})})();let n;return e.forEach((e,s)=>{const l=r[s];if(null!==l){if(0!==l){const r=o(n??e.t,e.t);null!==r&&(i+=l*t.factor*r)}n=e.t,a.push({t:e.t,v:i})}else a.push({t:e.t,v:null})}),a}let s=null,l=e[0]?.t??n,c=0;const d=e=>{if(null!==s&&e>l){const r=o(l,e);null!==r&&(i+=s*t.factor*(e-l)*r/Pn)}l=Math.max(l,e)},u=e=>{for(;c<r.length&&r[c]<e;)r[c]>l&&(d(r[c]),a.push({t:r[c],v:null===s?null:i})),c++;d(e)};for(const p of e)u(p.t),s=p.v,a.push({t:p.t,v:null===p.v?null:i});const h=e[e.length-1];return h&&n>h.t&&(u(n),null!==s&&a.push({t:n,v:i})),a}(t,s,o,r.bounds??[],r.until);if(r.bounds)return function(e,t,o){const r=[];for(let n=0;n+1<t.length;n++){const a=t[n],i=t[n+1],s=Math.min(i,o),l={t:a,end:i,v:null};if(r.push(l),s<=a)continue;const c=ea(e,s);if(c<0)continue;const d=ea(e,a);let u=!1;for(let t=c;t>d&&!u;t--)null!==e[t].v&&(u=!0);if(!u&&(d<0||null===e[d].v))continue;const h=ta(e,c);null!==h&&(l.v=h-(d<0?0:ta(e,d)??0))}return r}(n,r.bounds,r.until);const a=n[n.length-1];return"history"===r.source&&a&&null!==a.v&&a.t<r.until&&n.push({t:r.until,v:a.v}),n};let c=l(),d=null;if(r.bounds){for(const e of c)null!==e.v&&(d=(d??0)+e.v);r.cumulative&&(c=function(e){let t=0;return e.map(e=>null===e.v?{...e}:(t+=e.v,{...e,v:t}))}(c))}else for(let h=c.length-1;h>=0&&null===d;h--)d=c[h].v;const u={entity:oa(e,d,n,r.hass,a),points:c};if(o.split&&r.bounds&&!r.cumulative&&(o.tariff??[]).length){const{bands:e}=Vn(o),t=function(e,t){const o=(e,o)=>0===o?t??("number"==typeof e.price?e.price:0):e.price,r=e.map((e,t)=>({i:t,p:o(e,t)})).sort((e,t)=>e.p-t.p),n=ra[e.length]??na,a=[];return r.forEach(({i:t},o)=>{const r=n.length===e.length?o:Math.round(o*(n.length-1)/Math.max(1,e.length-1));a[t]=e[t].color??n[r]}),a}(e,"number"==typeof o.price?o.price:void 0),a=e.map((e,o)=>({name:aa(e,n,r.hass),color:t[o],points:l(o)}));u.parts=a.filter((e,t)=>t>0||e.points.some(e=>null!==e.v&&0!==e.v))}return u}const ca=["cumulative","derivative","rolling"],da=["s","min","h","d"],ua={s:1e3,min:6e4,h:36e5,d:864e5},ha=["line","column","area","combined","range_area","sparkline","trend","streamgraph","histogram","violin","beeswarm","heatmap","slope","dumbbell","waterfall","scatter","bubble","box","candlestick","day_clock","spiral","strip_plot","cycle_plot","duration_curve"],pa=/^\s*(\d+(?:\.\d+)?)\s*(s|min|h|d)\s*$/;function ma(e){if("string"!=typeof e)return;const t=pa.exec(e);if(!t)return;const o=Number(t[1])*ua[t[2]];return o>0&&o<=6048e5?o:void 0}function fa(e,t,o){const r=t-o;for(;e.length>1&&e[0].b<=r;)e.shift();let n=0,a=0;for(const i of e){const e=i.b-Math.max(i.a,r);e<=0||(n+=i.r*e,a+=e)}return a>0?n/a:e[e.length-1].r}const ga={"Wh/h":"W","kWh/h":"kW","MWh/h":"MW"};function ya(e,t){const o=`${e}/${t}`;return ga[o]??o}function va(e,t,o,r){let n=null;for(let s=t.length-1;s>=0&&null===n;s--)n=t[s].v;if(null===n)return{...e,unit:o};const a=Gt(n,e.decimals,r),i=Kt(a,o);return{...e,unit:o,value:n,valueText:a,display:i,label:`${e.name}, ${i}`}}function _a(e,t,o,r=Date.now()){const n=e.config;if("derivative"!==n.transform)return{entity:e,points:t};const a=n.transform_unit_time??"h",i=!e.formula&&!e.config.attribute&&"total_increasing"===e.stateObj?.attributes?.state_class,s="number"==typeof n.transform_smoothing?n.transform_smoothing:1;let l=function(e,t,o=!1,r=1,n=0){const a=[];let i,s=[],l=[];for(const c of e){if(null===c.v){a.length&&null!==a[a.length-1].v&&a.push({t:c.t,v:null}),i=void 0,s=[],l=[];continue}if(void 0===i||i.carried||c.t<=i.t){i=c;continue}if(o&&c.v<i.v){i=c;continue}const e=(c.v-i.v)*t/(c.t-i.t);n>0?(l.push({a:i.t,b:c.t,r:e}),a.push({t:c.t,v:fa(l,c.t,n)})):(s.push(e),s.length>r&&s.shift(),a.push({t:c.t,v:s.reduce((e,t)=>e+t,0)/s.length})),i=c}return a}(t,ua[a],i,s,ma(n.transform_smoothing_time)??0);const c=l.every(e=>null===e.v)?function(e){const t=e.filter(e=>null!==e.v);if(t.length&&!t.some(e=>e.v!==t[0].v))return t[0].t}(t):void 0;return void 0!==c&&c<r&&(l=[{t:c,v:0},{t:r,v:0}]),{entity:va(e,l,ya(e.unit,a),o),points:l}}const ba=e=>1===e.path.length&&"transform"===e.path[0],xa=new WeakMap,wa={schema:[],fields:[]};const $a=["mean","median","min","max"];function ka(e){const t=e;return"rolling"===t.transform?ma(t.transform_window):void 0}function Ma(e){const t=Math.max(1,Math.ceil(e.length/401)),o=1===t?[...e]:e.filter((e,o)=>o%t===0);o.sort((e,t)=>e.v-t.v);const r=o.reduce((e,t)=>e+t.d,0);if(r<=0)return o[o.length>>1].v;let n=0;for(const a of o)if(n+=a.d,n>=r/2)return a.v;return o[o.length-1].v}function za(e,t,o){let r=null;for(let i=t.length-1;i>=0&&null===r;i--)r=t[i].v;if(null===r)return e;const n=Gt(r,e.decimals,o),a=Kt(n,e.unit);return{...e,value:r,valueText:n,display:a,label:`${e.name}, ${a}`}}function Ea(e,t,o,r,n=Date.now()){const a=ka(e.config);if(void 0===a)return{entity:e,points:t};const i=_n(function(e,t,o="mean",r=1/0,n=[]){const a=[];for(let d=0;d<e.length;d++){const t=e[d];if(t.t>r)break;const o=d+1<e.length?Math.min(e[d+1].t,r):r;a.length&&a[a.length-1].a===t.t&&a.pop(),a.push({a:t.t,b:Math.max(t.t,o),v:t.v})}if(!a.length)return[];const i=new Set;for(const d of a)i.add(d.a),d.a+t<a[a.length-1].b&&i.add(d.a+t);Number.isFinite(r)&&i.add(a[a.length-1].b);for(const d of n)d>a[0].a&&d<a[a.length-1].b&&i.add(d);const s=[];let l=0,c=0;for(const d of[...i].sort((e,t)=>e-t)){const e=d-t;for(;l<a.length&&a[l].b<=e&&a[l].b<d;)l++;for(;c<a.length&&a[c].a<=d;)c++;const r=[];for(let t=l;t<c;t++){const o=a[t];null!==o.v&&r.push({v:o.v,d:Math.max(0,Math.min(o.b,d)-Math.max(o.a,e))})}let n=null;if(r.length)if("min"===o)n=nn(r.map(e=>e.v));else if("max"===o)n=an(r.map(e=>e.v));else if("median"===o)n=Ma(r);else{const e=r.reduce((e,t)=>e+t.d,0);n=e>0?r.reduce((e,t)=>e+t.v*t.d,0)/e:r[r.length-1].v}const i=s[s.length-1];(null!==n||i&&null!==i.v)&&s.push({t:d,v:n})}return"mean"===o?s:function(e,t){const o=[];for(let r=0;r<e.length;r++){const n=e[r],a=e[r-1],i=e[r+1];if(a&&i&&n.v===a.v){if(i.v!==n.v){let a=r;for(;a>0&&e[a-1].v===n.v;)a--;n.t-e[a].t>=t/4&&o.push(n)}}else o.push(n)}return o}(s,t)}(t,a,e.config.transform_stat??"mean",Math.min(n,o.end),[o.start]),o);return{entity:za(e,i,r),points:i}}const Sa=e=>1===e.path.length&&"transform"===e.path[0],Aa=new WeakMap;const ja=e=>"string"==typeof e&&/^[a-z_]+\.[a-z0-9_]+$/.test(e.trim());function Ca(e,t){if(void 0===e)return;if("object"!=typeof e||null===e||Array.isArray(e))throw new Error(`"${t("")}" must have an "entity"`);const o=e;if(void 0!==o.entity&&!ja(o.entity))throw new Error(`"${t("entity")}" must be an entity id`);if((Array.isArray(o.state)?o.state:void 0===o.state?[]:[o.state]).some(e=>"string"!=typeof e&&"number"!=typeof e))throw new Error(`"${t("state")}" must be a state or a list of states`);for(const r of["above","below"])if(void 0!==o[r]&&("number"!=typeof o[r]||!Number.isFinite(o[r])))throw new Error(`"${t(r)}" must be a number`)}function Na(e){Ca(e.when,e=>"when"+(e?`.${e}`:"")),(e.entities??[]).forEach((e,t)=>{"object"==typeof e&&null!==e&&Ca(e.when,e=>`entities[${t}].when${e?`.${e}`:""}`)});for(const t of["when_ghost","when_strip"])if(void 0!==e[t]&&"boolean"!=typeof e[t])throw new Error(`"${t}" must be true or false`)}function La(e){if(!e||"object"!=typeof e||!ja(e.entity))return;const t=(Array.isArray(e.state)?e.state:"string"==typeof e.state?e.state.split(","):[e.state]).filter(e=>null!=e).map(e=>String(e).trim()).filter(Boolean),o={entity:e.entity.trim()};return t.length&&(o.state=t),"number"==typeof e.above&&(o.above=e.above),"number"==typeof e.below&&(o.below=e.below),o.state||void 0!==o.above||void 0!==o.below?o:void 0}function Fa(e,t){return La(e.when)??La(t?.when)}const Ta=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function Oa(e,t){if(void 0===t)return!1;if(e.state&&!e.state.includes(t.trim()))return!1;if(void 0!==e.above||void 0!==e.below){const o=Rr(t);if(null===o)return!1;if(void 0!==e.above&&!(o>e.above))return!1;if(void 0!==e.below&&!(o<e.below))return!1}return!0}function Pa(e,t){const o=[];for(const r of t){const t=Oa(e,r.s);0!==o.length&&o[o.length-1].ok===t||o.push({t:r.t,ok:t})}return o}const Da=e=>void 0!==e&&(null!==e.v||void 0!==e.s);const Ua=new WeakMap;function Ia(e,t,o,r,n,a,i){const s=[...new Set(o.map(e=>Fa(e,i)?.entity).filter(e=>!!e))];if(0===s.length)return;let l=Ua.get(e);l||(l=new yn(a),Ua.set(e,l));const c=s.map(e=>({entity:e,text:!0})),d=l.get(t,c,r,"history",{live:n}),u=new Map;return c.forEach(e=>u.set(e.entity,d.data.get(rn(e))??[])),{pending:"loading"===d.status,states:u,...i?{card:i}:{}}}function Ha(e,t,o){return Ia(e.host,e.hass,e.items.map(e=>e.config),t,o,e.requestUpdate,e.raw)}function Wa(e,t){return t?.pending&&"ready"===e?"loading":e}function Ra(e,t,o){const r=Fa(e,o?.card);return r&&o?function(e,t){const o=[];let r,n=!1,a=0;const i=({t:e,ok:t})=>{t!==n&&(n=t,n?Da(r)&&o.push({...r,t:e,carried:!0}):Da(o[o.length-1])&&(Da(r)&&e>o[o.length-1].t&&o.push({...r,t:e,carried:!0}),o.push({t:e,v:null})))};for(const s of e){for(;a<t.length&&t[a].t<=s.t;)i(t[a++]);n?o.push(s):Da(o[o.length-1])&&o.push({t:s.t,v:null}),r=s}for(;a<t.length;)i(t[a++]);return o}(t,Pa(r,o.states.get(r.entity)??[])):t}const qa=e=>!0===e.when_ghost;const Ba={energy:{Wh:[1,0],kWh:[1e3,0],MWh:[1e6,0],GWh:[1e9,0]},power:{W:[1,0],kW:[1e3,0],MW:[1e6,0]},temperature:{"°C":[1,0],"°F":[5/9,-160/9],K:[1,-273.15]},speed:{"m/s":[1,0],"km/h":[1/3.6,0],mph:[.44704,0],kn:[1852/3600,0],"ft/s":[.3048,0]},pressure:{Pa:[1,0],hPa:[100,0],mbar:[100,0],kPa:[1e3,0],bar:[1e5,0],inHg:[3386.389,0],mmHg:[133.322387415,0],psi:[6894.757293168,0]},length:{mm:[1,0],cm:[10,0],m:[1e3,0],in:[25.4,0],ft:[304.8,0]}},Za=new Map;for(const[IC,HC]of Object.entries(Ba))for(const e of Object.keys(HC))Za.set(e,IC);function Va(e,t){if(void 0===e||void 0===t||e===t)return;const o=Za.get(e);if(!o||Za.get(t)!==o)return;const[r,n]=Ba[o][e],[a,i]=Ba[o][t];return{from:e,to:t,slope:r/a,apply:e=>(e*r+n-i)/a}}function Ga(e,t){if(!t)return e;const o=e=>"number"==typeof e?t.apply(e):e;return e.map(e=>{const r={...e,v:null===e.v?null:t.apply(e.v)};return void 0!==e.min&&(r.min=o(e.min)),void 0!==e.max&&(r.max=o(e.max)),r})}const Ya=[{name:"legend_toggle",selector:{boolean:{}}}];function Xa(e){const t=e.config.attribute;return t?`${e.entityId}|${t}`:e.entityId}function Ka(e){const t=JSON.stringify(e)??"";let o=2166136261;for(let r=0;r<t.length;r++)o^=t.charCodeAt(r),o=Math.imul(o,16777619);return(o>>>0).toString(36)}const Ja=new WeakMap;function Qa(){try{return globalThis.localStorage??void 0}catch{return}}function ei(e){try{const t=JSON.parse(Qa()?.getItem(e)??"[]");return new Set(Array.isArray(t)?t.filter(e=>"string"==typeof e):[])}catch{return new Set}}function ti(e){const t="chartdeck-legend-"+Ka(e.raw);let o=Ja.get(e.host);return o&&o.storageKey===t||(o={storageKey:t,hidden:ei(t),held:!1},Ja.set(e.host,o)),o}function oi(e,t,o=()=>!1){if(!function(e){const{raw:t}=e;return!0===t.legend_toggle&&"hidden"!==t.header&&!0!==t.multiples&&(e.config.show.name||e.config.show.value)}(t))return e;const r=function(e){return ti(e).hidden}(t),n=new Set(e.series.filter(o).map(e=>e.index));return{...e,legend:{all:e.series,locked:n},series:e.series.filter(e=>n.has(e.index)||!r.has(Xa(e.entity)))}}function ri(e,t){const o=ti(e);o.hidden=t,function(e){try{const t=Qa();if(!t)return;0===e.hidden.size?t.removeItem(e.storageKey):t.setItem(e.storageKey,JSON.stringify([...e.hidden]))}catch{}}(o),e.requestUpdate()}function ni(e,t,o){const{show:r}=t.config,n=ti(t),a=e.all.filter(t=>!e.locked.has(t.index)).map(e=>Xa(e.entity)),i=()=>{void 0!==n.timer&&clearTimeout(n.timer),n.timer=void 0},s=e=>ri(t,function(e,t,o){const r=t.filter(e=>e!==o),n=!e.has(o)&&r.every(t=>e.has(t));return n?new Set:new Set(r)}(ti(t).hidden,a,e)),l=Ye(t.hass,"legend_toggle_hint");return R`<div class="series-header legend-toggles">
    ${e.all.map(a=>{const c=_o(a.entity,a.points,o,t.hass)??a.entity.display,d=R`<span class="swatch" style="background:${a.color}"></span>
        ${r.name?R`<span class="series-name">${a.entity.name}</span>`:Z}
        ${r.value&&c?R`<span class="series-value">${c}</span>`:Z}`;if(e.locked.has(a.index))return R`<div class="entity series-item" data-index=${a.index} tabindex="0" aria-label=${a.entity.label}>
          ${d}
        </div>`;const u=Xa(a.entity),h=n.hidden.has(u);return R`<button
        class="series-item series-toggle ${h?"off":""}"
        type="button"
        data-series=${a.index}
        aria-pressed=${h?"false":"true"}
        aria-label=${a.entity.label}
        title=${l}
        @pointerdown=${e=>{e.button>0||(i(),n.held=!1,n.timer=setTimeout(()=>{n.timer=void 0,n.held=!0,s(u)},500))}}
        @pointerleave=${i}
        @pointercancel=${i}
        @contextmenu=${e=>e.preventDefault()}
        @click=${e=>{e.stopPropagation(),i(),n.held?n.held=!1:e.shiftKey?s(u):ri(t,function(e,t){const o=new Set(e);return o.has(t)?o.delete(t):o.add(t),o}(ti(t).hidden,u))}}
      >
        ${d}
      </button>`})}
  </div>`}const ai=a`
  .series-toggle {
    font: inherit;
    color: inherit;
    background: none;
    border: none;
    padding: 2px 6px;
    margin: -2px -6px;
    border-radius: 12px;
    text-align: start;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    user-select: none;
    -webkit-user-select: none;
  }
  .series-toggle:hover {
    background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
  }
  .series-toggle.off .swatch {
    opacity: 0.35;
  }
  .series-toggle.off .series-name,
  .series-toggle.off .series-value {
    opacity: 0.6;
    text-decoration: line-through;
  }
`,ii=["smooth","straight","step"],si=e=>(Math.round(100*e)/100).toString();function li(e){return e.map(([e,t],o)=>`${o?"L":"M"}${si(e)},${si(t)}`).join("")}function ci(e,t){return 0===e.length?"":1===e.length?`M${si(e[0][0])},${si(e[0][1])}h0`:"smooth"===t?function(e){const t=e.length;if(t<3)return li(e);const o=[],r=[];for(let i=0;i<t-1;i++)o.push(e[i+1][0]-e[i][0]),r.push(0===o[i]?0:(e[i+1][1]-e[i][1])/o[i]);const n=[r[0]];for(let i=1;i<t-1;i++)n.push(r[i-1]*r[i]<=0?0:(r[i-1]+r[i])/2);n.push(r[t-2]);for(let i=0;i<t-1;i++){if(0===r[i]){n[i]=0,n[i+1]=0;continue}const e=n[i]/r[i],t=n[i+1]/r[i],o=e*e+t*t;if(o>9){const a=3/Math.sqrt(o);n[i]=a*e*r[i],n[i+1]=a*t*r[i]}}let a=`M${si(e[0][0])},${si(e[0][1])}`;for(let i=0;i<t-1;i++){const t=o[i]/3;a+=`C${si(e[i][0]+t)},${si(e[i][1]+n[i]*t)},${si(e[i+1][0]-t)},${si(e[i+1][1]-n[i+1]*t)},${si(e[i+1][0])},${si(e[i+1][1])}`}return a}(e):"step"===t?function(e){let t=`M${si(e[0][0])},${si(e[0][1])}`;for(let o=1;o<e.length;o++)t+=`H${si(e[o][0])}V${si(e[o][1])}`;return t}(e):li(e)}function di(e){const t=[];let o=[];for(const r of e)null===r.v?(o.length&&t.push(o),o=[]):o.push(r);return o.length&&t.push(o),t}const ui=1e3,hi=200,pi=["primary","amber","green","purple","red","#14b8a6","#ec4899","grey"],mi=["history","statistics"];function fi(e){if(Nr(e.period),cn(e),function(e){for(const t of e.entities??[]){if("object"!=typeof t||null===t)continue;const e=t;if(void 0!==e.transform&&!zn.includes(e.transform))throw new Error(`"transform" must be one of: ${zn.join(", ")}`);if(void 0!==e.transform_reset&&!En.includes(e.transform_reset))throw new Error(`"transform_reset" must be one of: ${En.join(", ")}`);const o=e.transform_reset_day;if(void 0!==o&&("number"!=typeof o||!Number.isInteger(o)||o<1||o>28))throw new Error('"transform_reset_day" must be a whole number from 1 to 28')}}(e),function(e){for(const t of e.entities??[]){if("object"!=typeof t||null===t)continue;const e=t;if(void 0!==e.transform&&!ca.includes(e.transform))throw new Error(`"transform" must be one of: ${ca.join(", ")}`);if(void 0!==e.transform_unit_time&&!da.includes(e.transform_unit_time))throw new Error(`"transform_unit_time" must be one of: ${da.join(", ")}`);const o=e.transform_smoothing;if(void 0!==o&&("number"!=typeof o||!Number.isInteger(o)||o<1||o>100))throw new Error('"transform_smoothing" must be a whole number from 1 to 100');const r=e.transform_smoothing_time;if(void 0!==r&&""!==r&&void 0===ma(r))throw new Error('"transform_smoothing_time" must be a time up to 7 days, like 90s, 15min, 1h or 1d')}}(e),function(e){for(const t of e.entities??[]){if("object"!=typeof t||null===t)continue;const e=t,o=e.transform_window;if(void 0!==o&&""!==o&&void 0===ma(o))throw new Error('"transform_window" must be a time up to 7 days, like 30min, 2h or 1d');if("rolling"===e.transform&&(void 0===o||""===o))throw new Error('"transform: rolling" needs a "transform_window", like 2h');if(void 0!==e.transform_stat&&!$a.includes(e.transform_stat))throw new Error(`"transform_stat" must be one of: ${$a.join(", ")}`);if(void 0!==e.transform_raw&&"boolean"!=typeof e.transform_raw)throw new Error('"transform_raw" must be true or false')}}(e),Na(e),function(e){const t=void 0!==e.cost||(e.entities??[]).some(e=>Hn(e)&&void 0!==e.cost);if(!t)return;const o=String(e.style??"bar");if(!On.includes(o))throw new Error(`"cost" works with these styles: ${On.join(", ")}`);Rn(e.cost,"cost"),(e.entities??[]).forEach((t,o)=>{if(Hn(t)&&(Rn(t.cost,`entities[${o}].cost`),qn(t,e)&&void 0!==t.transform))throw new Error(`"entities[${o}]" can't have both "cost" and "transform"`)})}(e),void 0!==e.source&&!mi.includes(e.source))throw new Error(`"source" must be one of: ${mi.join(", ")}`);const t=[e.curve,...(e.entities??[]).map(e=>"object"==typeof e?e.curve:void 0)];for(const o of t)if(void 0!==o&&!ii.includes(o))throw new Error(`"curve" must be one of: ${ii.join(", ")}`)}function gi(e,t,o,r,n,a,i=o){return({entity:e,points:t}=Nn(e,t,o,r,n,a)),({entity:e,points:t}=_a(e,t,a,r)),({entity:e,points:t}=Ea(e,t,i,a,r)),{entity:e,points:t}}function yi(e,t=Date.now(),o={}){const r=Nr(e.raw.period),n=e.raw.source??"history",a=$r(e.hass),i=Fr(r,t,a,r.navigate?Or(e.host,r):0),s=cn(e.raw),l={start:s?_r(s.unit,i.start,a):i.start,end:i.end},c=Bn(e.raw)?e.items.map(t=>qn(t.config,e.raw)):[],d=c.some(e=>void 0!==e),u=t=>!o.text&&void 0!==s&&"statistics"===n&&void 0!==c[t]&&"power"===Kn(e.items[t]).how,h=e.items.map((e,t)=>({entity:e.entityId,attribute:e.config.attribute,...Tt(e.config.state_map),...o.text?{text:!0}:yt(e.config),...u(t)?{statistic:"mean"}:{}})),p=kn(e.host,e.requestUpdate);let m=s&&"statistics"===n?fn(s,a,e.hass.config?.time_zone,!0===o.range):void 0;if(m&&(o.hourly||d)&&(m={...m,period:"hour"}),m&&d){const e=h.some(e=>"mean"===e.statistic)?["change","mean"]:["change"];m={...m,types:[...new Set([...m.types,...e])],value:"change"}}const f=m?{start:l.start-pn[m.period],end:l.end}:l,g=o.text?0:(y=e.items.map(e=>e.config),Math.max(0,...y.map(e=>ka(e)??0)));var y;const v=g?{start:f.start-g,end:f.end}:f,_=p.get(e.hass,h,v,n,{live:i.live,statistics:m}),b=Ia(e.host,e.hass,e.items.map(e=>e.config),v,i.live,e.requestUpdate,e.raw),x=d?function(e,t,o,r,n,a){const i=new Map;if(!o.length)return{pending:!1,points:i};let s=ia.get(e);s||(s=new yn(a),ia.set(e,s));const l=o.map(e=>({entity:e})),c=s.get(t,l,r,"history",{live:n});return l.forEach(e=>i.set(e.entity,c.data.get(rn(e))??[])),{pending:"loading"===c.status,points:i}}(e.host,e.hass,Zn(e.raw,e.items.map(e=>e.config)),v,i.live,e.requestUpdate):void 0,w=s?xr(s.unit,l.start,l.end,a):[],$=e.raw.curve??"smooth",k=Math.min(l.end,t),M=(e,t)=>{const r=t[t.length-1];return s?"statistics"===n?hn(t,w,s.aggregate,k,!0===o.range):un(t,w,o.aggregate?.(e)??s.aggregate,k,!0===o.range):"history"===n&&r&&null!==r.v&&r.t<k?[...t,{t:k,v:r.v}]:t},z=(t,r)=>{if(o.text)return{entity:t,points:r};return gi(t,g&&void 0===ka(t.config)?_n(r,f):r,l,k,a,e.hass,f)};let E=!1;const S=e.items.map((t,r)=>{const i=t.config,l=Ga(_.data.get(rn(h[r]))??[],t.conversion),d=Ra(t.config,l,b),u=c[r],p=t.config.energy_below?fo:e=>e;if(u&&!o.text){const o=la(t,g?_n(d,f):d,u,{load:f,until:k,zone:a,source:n,bounds:s?w:void 0,prices:x,hass:e.hass,cumulative:"column"!==e.config.style,groupRows:(e,t,o)=>hn(e,t,"change",o)});return o.noPrice&&(E=!0),{index:r,entity:o.entity,points:p(o.points),color:Le(i.color??pi[r%pi.length]),curve:i.curve??$,dash:!0===i.dash,readings:d,...o.parts?{costParts:o.parts.map(e=>({...e,points:p(e.points)}))}:{}}}const{entity:m,points:y}=z(t,d),v={index:r,entity:m,points:p(M(m,y)),color:Le(i.color??pi[r%pi.length]),curve:i.curve??$,dash:!0===i.dash,readings:y};var S;return o.ghost&&b&&Fa(t.config,e.raw)?v.hidden=p(M(m,z(t,l).points)):o.raw&&(void 0!==ka(S=t.config)&&!0===S.transform_raw)&&(v.hidden=p(M(m,_n(d,f)))),v}),A=oi({status:x?.pending&&"ready"===_.status?"loading":Wa(_.status,b),error:_.error,range:l,period:r,source:n,series:S,live:i.live,back:i.back,zone:a,group:s,...b?{conditions:b}:{},...E?{noPrice:E}:{}},e);return function(e,t){Lo.set(e,t)}(e.host,A.series),A}const vi=(e,t,o)=>1===e?t:o;function _i(e,t,o,r,n){const a=(e,t)=>Ye(n,e,t);if(e.calendar&&o<2)return a({day:["period_today","period_yesterday"],week:["period_this_week","period_last_week"],month:["period_this_month","period_last_month"],year:["period_this_year","period_last_year"]}[e.calendar][o]);if(!e.calendar&&0===o){const t=e.last;return a({hour:vi(t,"period_last_hour","period_last_hours"),day:vi(t,"period_last_day","period_last_days"),week:vi(t,"period_last_week_rolling","period_last_weeks"),month:vi(t,"period_last_month_rolling","period_last_months")}[e.unit],{n:t})}const i={timeZone:r.timeZone},s=fr(t.start,r.timeZone).year===fr(Date.now(),r.timeZone).year;let l;"year"===e.calendar?i.year="numeric":"month"===e.calendar?Object.assign(i,{month:"long",year:"numeric"}):(Object.assign(i,{day:"numeric",month:"short"}),s||(i.year="numeric"),"day"===e.calendar&&(i.weekday="short"),e.calendar||"hour"!==e.unit&&"day"!==e.unit||Object.assign(i,{hour:"numeric",minute:"2-digit"}));try{l=new Intl.DateTimeFormat(n?.locale?.language??n?.language??"en",i)}catch{l=new Intl.DateTimeFormat("en",i)}const c=e.calendar?t.end-1:t.end;return"day"===e.calendar||"month"===e.calendar||"year"===e.calendar?l.format(t.start):l.formatRange(t.start,c)}function bi(e,t,o=Date.now()){const{period:r}=e;if(!r.navigate)return Z;const n=Or(t.host,r),a=e=>o=>{o.stopPropagation(),Pr(t.host,r,e),t.requestUpdate()},i=_i(r,e.range,e.back,e.zone,t.hass);let s="";if(0!==n){const n=Fr(r,o,e.zone);s=_i(r,n,n.back,e.zone,t.hass)}const l=e=>R`<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${e}></path></svg>`;return R`<div class="period-nav">
    <button class="period-step period-prev" aria-label=${Ye(t.hass,"period_previous")} @click=${a(n+1)}>
      ${l("M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z")}
    </button>
    <span class="period-label" aria-live="polite">${i}</span>
    <button
      class="period-step period-next"
      aria-label=${Ye(t.hass,"period_next")}
      ?disabled=${0===e.back}
      @click=${a(n-1)}
    >
      ${l("M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z")}
    </button>
    ${0!==n?R`<button
            class="period-return"
            aria-label=${Ye(t.hass,"period_return",{label:s})}
            @click=${a(0)}
          >
            ${s}
          </button>`:Z}
  </div>`}const xi=a`
  .period-nav {
    display: flex;
    align-items: center;
    gap: 4px;
    padding-bottom: 4px;
    min-width: 0;
  }
  .period-label {
    font-weight: 500;
    font-size: 0.875em;
    padding: 0 4px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    min-width: 0;
  }
  .period-nav button {
    font: inherit;
    color: var(--primary-text-color);
    background: none;
    border: none;
    border-radius: 16px;
    cursor: pointer;
    flex: none;
  }
  .period-step {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    padding: 0;
  }
  .period-step svg {
    width: 20px;
    height: 20px;
    fill: currentColor;
  }
  .period-step:disabled {
    opacity: 0.35;
    cursor: default;
  }
  .period-nav button:not(:disabled):hover {
    background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
  }
  .period-nav button:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 1px;
  }
  .period-nav .period-return {
    margin-left: auto;
    padding: 4px 12px;
    font-size: 0.8125em;
    color: var(--primary-color);
    border: 1px solid color-mix(in srgb, var(--primary-color) 40%, transparent);
    white-space: nowrap;
  }
`;function wi(e){Mn(e),function(e){Ua.get(e)?.pause()}(e),function(e){ia.get(e)?.pause()}(e)}function $i(e,t){const{show:o}=t.config;return o.name||o.value?e.legend?ni(e.legend,t,e.group):R`<div class="series-header">
    ${e.series.map(r=>{const n=_o(r.entity,r.points,e.group,t.hass)??r.entity.display,a=n?`${r.entity.name}, ${n}`:r.entity.name,i=Ee(r.entity.config);return R`<div
        class="entity series-item ${i?"":"inert"}"
        data-index=${r.index}
        tabindex=${i?"0":Z}
        aria-label=${a}
      >
        <span class="swatch" style="background:${r.color}"></span>
        ${o.name?R`<span class="series-name">${r.entity.name}</span>`:Z}
        ${o.value&&n?R`<span class="series-value">${n}</span>`:Z}
      </div>`})}
  </div>`:Z}function ki(e,t){return"loading"===e.status?R`<div class="chart-message">${Ye(t.hass,"chart_loading")}</div>`:"error"===e.status?R`<div class="chart-message error">
      ${Ye(t.hass,"chart_error",{error:e.error??""})}
    </div>`:e.legend&&0===e.series.length?function(e){return R`<div class="chart-message">${Ye(e.hass,"legend_toggle_all_hidden")}</div>`}(t):e.noPrice&&e.series.every(e=>e.points.every(e=>null===e.v))?R`<div class="chart-message">${Ye(t.hass,"cost_no_price")}</div>`:e.series.every(e=>e.points.every(e=>null===e.v))?R`<div class="chart-message">${Ye(t.hass,"chart_no_data")}</div>`:void 0}function Mi(e,t,o=Z,r=Z,n,a=!1){return R`<svg
    class="plot"
    viewBox="0 0 ${ui} ${hi}"
    preserveAspectRatio="none"
    role=${a?Z:"img"}
    aria-label=${a?Z:t}
    aria-describedby=${a?Z:n??Z}
    aria-hidden=${a?"true":Z}
  >
    <defs>
      <clipPath id="cd-draw-in">
        <rect class="draw-in" x="0" y="-2" width=${ui} height=${204}></rect>
      </clipPath>
      ${o}
    </defs>
    ${r}
    <g clip-path="url(#cd-draw-in)">${e}</g>
  </svg>`}const zi=a`
  ${xi}
  ${ai}
  .series-header {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 16px;
    padding: 4px 0 8px;
  }
  .series-item {
    display: flex;
    align-items: baseline;
    gap: 6px;
    min-width: 0;
    cursor: pointer;
    border-radius: 4px;
  }
  .series-item.inert {
    cursor: default;
  }
  .series-item:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }
  .swatch {
    flex: none;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    align-self: center;
  }
  .series-name {
    color: var(--secondary-text-color);
    font-size: 0.875em;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .series-value {
    font-weight: 500;
    white-space: nowrap;
  }
  .plot-wrap {
    position: relative;
    height: 180px;
  }
  .plot {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .plot path,
  .plot line {
    vector-effect: non-scaling-stroke;
  }
  .draw-in {
    transform-origin: 0 0;
    transform: scaleX(0);
    transition: transform var(--cd-duration) var(--cd-easing);
  }
  :host([ready]) .draw-in {
    transform: scaleX(1);
  }
  .chart-message {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 180px;
    color: var(--secondary-text-color);
    font-size: 0.875em;
    text-align: center;
  }
  .chart-message.error {
    color: var(--error-color, #db4437);
  }
  .point-labels {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .point-label {
    position: absolute;
    transform: translate(-50%, calc(-100% - 6px));
    font-size: 10px;
    line-height: 1;
    padding: 2px 3px;
    border-radius: 3px;
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--card-background-color, #fff) 80%, transparent);
    white-space: nowrap;
  }
`,Ei=["grid_import","solar","battery_out"];function Si(e,t,o){const r=null!==t,n=r?Gt(t,e.decimals,o):"",a=r?Kt(n,e.unit):"";return{...e,available:r,value:t,valueText:n,display:a,label:a?`${e.name}, ${a}`:e.name}}function Ai(e,t,o=Date.now()){const r=Fr(Nr(e.period),o,$r(t));return r.end-r.start>27648e5?"day":"hour"}function ji(e,t=Date.now()){const o={...e.raw,source:"statistics",group_by:Ai(e.raw,e.hass,t),aggregate:"change"},r=yi({...e,raw:o},t);if(Fo(e.host),"loading"===r.status)return{message:Ye(e.hass,"chart_loading")};if("error"===r.status)return{message:Ye(e.hass,"chart_error",{error:r.error??""}),error:!0};let n=r.series.map(t=>Si(t.entity,bo(t.points),e.hass));const a=e.config.sort;if("none"!==a){const e="ascending"===a?1:-1;n=[...n].sort((t,o)=>t.available!==o.available?t.available?-1:1:((t.value??0)-(o.value??0))*e)}return"sankey"===e.config.style&&(n=function(e,t){const o=Ye(t,"energy_node_home");let r=0,n=0,a=!1;const i=e.map(e=>{const i=e.config.energy_flow;if(!i)return e;const s=e.value??0,l=Ye(t,`energy_flow_${i}`);let c;return Ei.includes(i)?(r+=s,c={from:l,to:o}):(n+=s,"devices"===i&&(a=!0),c={from:o,to:no.includes(i)?l:e.name}),{...e,config:{...e.config,...c}}}),s=r-n,l=i.find(e=>e.config.energy_flow);if(!(l&&s>.001*r))return i;const c=Ye(t,a?"energy_node_untracked":"energy_node_home_use"),d={action:"none"},u={...l.config,entity:"",name:c,from:o,to:c,color:"grey",statistic:!0,energy_flow:void 0,tap_action:d,hold_action:d,double_tap_action:d};return[...i,{...Si({...l,name:c},s,t),entityId:"",stateObj:void 0,config:u}]}(n,e.hass)),{items:n}}
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ci=me(class extends fe{constructor(e){if(super(e),e.type!==he&&e.type!==de&&e.type!==pe)throw Error("The `live` directive is not allowed on child or event bindings");if(!(e=>void 0===e.strings)(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===B||t===Z)return t;const o=e.element,r=e.name;if(e.type===he){if(t===o[r])return B}else if(e.type===pe){if(!!t===o.hasAttribute(r))return B}else if(e.type===de&&o.getAttribute(r)===t+"")return B;return we(e),t}});function Ni(e){return null==e||""===e}function Li(e){return"object"==typeof e&&null!==e&&!Array.isArray(e)}function Fi(e,t,o){const[r,...n]=t,a=function(e,t){return Array.isArray(e)?[...e]:Li(e)?{...e}:"number"==typeof t?[]:{}}(e,r),i=a,s=n.length?Fi(i[r],n,o):o,l=n.length>0&&Li(s)&&0===Object.keys(s).length;return Ni(s)?Array.isArray(a)&&"number"==typeof r?a.splice(r,1):delete i[r]:l&&Li(a)?delete i[r]:i[r]=s,a}function Ti(e,t,o){return 0===t.length||Ni(o)&&void 0===function(e,t){let o=e;for(const r of t){if("object"!=typeof o||null===o)return;o=o[r]}return o}(e,t)?e:Fi(e,t,o)}function Oi(e){return"string"==typeof e?e:e.entity??Object.values(e.vars??{}).find(e=>"string"==typeof e&&e)??""}function Pi(e,t,o,r){if("entity"===o&&(Ni(r)||"string"!=typeof r))return e;const n=[...e.entities??[]],a=n[t];if(void 0===a)return e;const i="string"==typeof a?{entity:a}:{...a};Ni(r)?delete i[o]:i[o]=r;const s=Object.keys(i);return n[t]=1===s.length&&"entity"===s[0]&&"string"==typeof i.entity?i.entity:i,{...e,entities:n}}const Di=2.5,Ui=.5,Ii=12;function Hi(e,t){const o=e;return{width:o.line_width??t.line_width??Di,dots:o.dots??!0===t.dots,onTop:!0===o.on_top}}function Wi(e,t){return[...e.filter(e=>!t(e)),...e.filter(t)]}function Ri(e){return e.map(([e,t])=>`M${Math.round(100*e)/100},${Math.round(100*t)/100}h0`).join("")}function qi(e){return Math.round(10*(e+3.5))/10}function Bi(e,t){if(void 0!==e&&("number"!=typeof e||!Number.isFinite(e)||e<Ui||e>Ii))throw new Error(`${t} must be a number from 0.5 to 12`)}function Zi(e,t){if(void 0!==e&&"boolean"!=typeof e)throw new Error(`${t} must be true or false`)}function Vi(e){Bi(e.line_width,'"line_width"'),Zi(e.dots,'"dots"');for(const t of e.entities??[])"object"==typeof t&&(Bi(t.line_width,`"line_width" of ${t.entity}`),Zi(t.dots,`"dots" of ${t.entity}`),Zi(t.on_top,`"on_top" of ${t.entity}`))}const Gi=[{name:"title",path:["title"]}],Yi=[{name:"show_name",path:["show","name"],default:!0},{name:"show_value",path:["show","value"],default:!0},{name:"show_icon",path:["show","icon"],default:!0},{name:"show_target",path:["show","target"],default:!0},{name:"show_legend",path:["show","legend"],default:!1},{name:"animate",path:["animate"],default:!0},{name:"hide_unavailable",path:["hide_unavailable"],default:!1}],Xi=[{name:"color_icon",path:["color_icon"],default:!1}],Ki=[{name:"columns",path:["columns"]},{name:"sort",path:["sort"],default:"none"},{name:"limit",path:["limit"]},{name:"decimals",path:["decimals"]},{name:"unit",path:["unit"]}],Ji=[{name:"tap_action",path:["tap_action"],default:{action:"more-info"}},{name:"hold_action",path:["hold_action"],default:{action:"none"}},{name:"double_tap_action",path:["double_tap_action"],default:{action:"none"}}],Qi=[{name:"start_angle",path:["start_angle"]},{name:"end_angle",path:["end_angle"]},{name:"center",path:["center"],default:"value"},{name:"center_text",path:["center_text"]},{name:"tick_labels",path:["tick_labels"],default:!1},{name:"ghost",path:["ghost"],default:"off"}],es=new Map;const ts=[{name:"name",path:["name"]},{name:"unit",path:["unit"]},{name:"decimals",path:["decimals"]}],os=[{name:"attribute",path:["attribute"]}],rs=[{name:"series_color",path:["color"]},{name:"curve",path:["curve"]},{name:"line_width",path:["line_width"]},{name:"dash",path:["dash"],default:!1},{name:"on_top",path:["on_top"],default:!1}],ns={number:{min:Ui,max:Ii,step:.5,mode:"box",unit_of_measurement:"px"}},as=new Map;function is(e){let t=as.get(e);return t||(t=[...rs,{name:"dots",path:["dots"],default:e}],as.set(e,t)),t}const ss=Ji.map(({name:e,path:t})=>({name:e,path:t})),ls=[{name:"title",selector:{text:{}}}],cs=Ji.map(({name:e})=>({name:e,selector:{ui_action:{}}})),ds=[{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"unit",selector:{text:{}}},{name:"decimals",selector:{number:{min:0,max:20,mode:"box"}}}]}],us=new Map;let hs;function ps(e){const t=Ge(e);if(hs?.language!==t){const o=t=>Ye(e,t);hs={language:t,schema:[{type:"grid",name:"",schema:[{name:"series_color",selector:{text:{}}},{name:"curve",selector:{select:{mode:"dropdown",options:["smooth","straight","step"].map(e=>({value:e,label:o(`editor_curve_${e}`)}))}}}]},{type:"grid",name:"",schema:[{name:"line_width",selector:ns},{name:"dash",selector:{boolean:{}}},{name:"dots",selector:{boolean:{}}},{name:"on_top",selector:{boolean:{}}}]}]}}return hs.schema}const ms=new Map;function fs(e){const t=function(e){const t=void 0===e?void 0:Za.get(e);return t?[e,...Object.keys(Ba[t]).filter(t=>t!==e)]:[]}(e);if(0===t.length)return ds;const o=t[0];let r=ms.get(o);if(!r){const e=ds[0];r=[{...e,schema:e.schema.map(e=>"unit"===e.name?{name:"unit",selector:{select:{mode:"dropdown",custom_value:!0,options:t}}}:e)}],ms.set(o,r)}return r}function gs(e){return[{type:"grid",name:"",schema:[{name:"columns",selector:{number:{min:1,max:6,mode:"box"}}},{name:"sort",selector:{select:{mode:"dropdown",options:["none","ascending","descending"].map(t=>({value:t,label:Ye(e,`editor_sort_${t}`)}))}}},{name:"limit",selector:{number:{min:1,mode:"box"}}},{name:"decimals",selector:{number:{min:0,max:20,mode:"box"}}},{name:"unit",selector:{text:{}}}]}]}const ys={include:["device_class","area","floor","label","domain"],exclude:["entity","device_class","area","floor","label","domain"]};function vs(e,t){const o=e=>({select:{multiple:!0,custom_value:!0,mode:"dropdown",options:e}});switch(e){case"device_class":return o(t.deviceClasses);case"domain":return o(t.domains);case"entity":return{entity:{multiple:!0}};default:return{[e]:{multiple:!0}}}}const _s=new Map;function bs(e,t){const o=function(e){const t=new Set,o=new Set;for(const r of Object.values(e?.states??{})){const e=r.attributes?.device_class;"string"==typeof e&&e&&t.add(e),o.add(r.entity_id.slice(0,r.entity_id.indexOf(".")))}return{deviceClasses:[...t].sort(),domains:[...o].sort()}}(t),r=`${o.deviceClasses.join()}|${o.domains.join()}`,n=_s.get(e);if(n?.key===r)return n.schema;const a=ys[e].map(t=>({name:`${e}_${t}`,selector:vs(t,o)}));return _s.set(e,{key:r,schema:a}),a}let xs;function ws(e,t){let o=e;for(const r of t){if("object"!=typeof o||null===o)return;o=o[r]}return o}function $s(e,t){if(e===t)return!0;if("object"!=typeof e||"object"!=typeof t||null===e||null===t)return!1;if(Array.isArray(e)!==Array.isArray(t))return!1;const o=Object.keys(e),r=Object.keys(t);return o.length===r.length&&o.every(o=>$s(e[o],t[o]))}function ks(e,t){const o={};for(const r of t){const t=ws(e,r.path)??r.default;void 0!==t&&(o[r.name]=t)}return o}function Ms(e,t,o){const r=ks(e,t);let n=e;for(const a of t){const e=o[a.name];$s(r[a.name],e)||(n=Ti(n,a.path,void 0!==a.default&&$s(e,a.default)?void 0:e))}return n}const zs="var(--divider-color, rgba(127, 127, 127, 0.3))",Es="var(--primary-color, #03a9f4)",Ss="var(--secondary-text-color, #727272)";function As(e,t,o,r){const n=(r-90)*Math.PI/180;return[(e+o*Math.cos(n)).toFixed(2),(t+o*Math.sin(n)).toFixed(2)]}function js(e,t,o,r){return As(e,t,o,r).join(" ")}function Cs(e,t,o,r,n){const a=n-r>180?1:0;return`M ${js(e,t,o,r)} A ${o} ${o} 0 ${a} 1 ${js(e,t,o,n)}`}function Ns(e){return R`<svg class="thumbnail" viewBox="0 0 64 40" width="64" height="40" aria-hidden="true">
    ${function(e){switch(e){case"bar":return q`
        <rect x="6" y="9" width="52" height="9" rx="3" fill=${zs} />
        <rect x="6" y="9" width="36" height="9" rx="3" fill=${Es} />
        <rect x="6" y="23" width="52" height="9" rx="3" fill=${zs} />
        <rect x="6" y="23" width="22" height="9" rx="3" fill=${Es} />`;case"thin":return q`
        <rect x="6" y="8" width="24" height="3" rx="1.5" fill=${Ss} opacity="0.6" />
        <rect x="6" y="14" width="52" height="3" rx="1.5" fill=${zs} />
        <rect x="6" y="14" width="38" height="3" rx="1.5" fill=${Es} />
        <rect x="6" y="23" width="18" height="3" rx="1.5" fill=${Ss} opacity="0.6" />
        <rect x="6" y="29" width="52" height="3" rx="1.5" fill=${zs} />
        <rect x="6" y="29" width="20" height="3" rx="1.5" fill=${Es} />`;case"segmented":return q`${[0,1].map(e=>Array.from({length:8},(t,o)=>q`<rect x=${6+6.75*o} y=${0===e?9:23} width="5" height="9" rx="1.5"
            fill=${o<(0===e?6:3)?Es:zs} />`))}`;case"tank":return q`${[14,36].map((e,t)=>q`
          <rect x=${e} y="5" width="14" height="30" rx="4" fill=${zs} />
          <rect x=${e} y=${0===t?13:23} width="14" height=${0===t?22:12} rx="4" fill=${Es} />`)}`;case"ring":return q`
        <circle cx="32" cy="20" r="14" fill="none" stroke=${zs} stroke-width="5" />
        <path d=${Cs(32,20,14,0,250)} fill="none" stroke=${Es} stroke-width="5" stroke-linecap="round" />`;case"arc":return q`
        <path d=${Cs(32,21,14,-135,135)} fill="none" stroke=${zs} stroke-width="5" stroke-linecap="round" />
        <path d=${Cs(32,21,14,-135,40)} fill="none" stroke=${Es} stroke-width="5" stroke-linecap="round" />`;case"needle":{const[e,t]=As(32,32,18,25);return q`
        <path d=${Cs(32,32,22,-90,90)} fill="none" stroke=${zs} stroke-width="5" />
        <path d=${Cs(32,32,22,-90,25)} fill="none" stroke=${Es} stroke-width="5" />
        <line x1="32" y1="32" x2=${e} y2=${t} stroke=${Ss} stroke-width="2.5" stroke-linecap="round" />
        <circle cx="32" cy="32" r="3" fill=${Ss} />`}default:return q``}}(e)}
  </svg>`}const Ls=["line","area","column","combined","range_area","sparkline","streamgraph","beeswarm","violin","histogram","heatmap","dumbbell","slope","trend","waterfall","timeline","state_duration","box","candlestick","day_clock","wind_rose","spiral","strip_plot","cycle_plot","duration_curve"],Fs=["line","area"],Ts={number:{mode:"box",step:"any"}},Os={schema:[{name:"when_entity",selector:{entity:{}}},{type:"grid",name:"",schema:[{name:"when_state",selector:{text:{}}},{name:"when_above",selector:Ts},{name:"when_below",selector:Ts}]}],fields:[{name:"when_entity",path:["when","entity"]},{name:"when_state",path:["when","state"]},{name:"when_above",path:["when","above"]},{name:"when_below",path:["when","below"]}]},Ps=[{name:"when_card_entity",path:["when","entity"]},{name:"when_card_state",path:["when","state"]},{name:"when_card_above",path:["when","above"]},{name:"when_card_below",path:["when","below"]}],Ds=[{name:"when_card_entity",selector:{entity:{}}},{type:"grid",name:"",schema:[{name:"when_card_state",selector:{text:{}}},{name:"when_card_above",selector:Ts},{name:"when_card_below",selector:Ts}]}],Us={schema:Ds,fields:Ps},Is={schema:[...Ds,{type:"grid",name:"",schema:[{name:"when_ghost",selector:{boolean:{}}},{name:"when_strip",selector:{boolean:{}}}]}],fields:[...Ps,{name:"when_ghost",path:["when_ghost"],default:!1},{name:"when_strip",path:["when_strip"],default:!1}]};function Hs(e){let t=1/0,o=-1/0;for(const r of e)for(const e of r)for(const r of[e.v,e.min,e.max])"number"==typeof r&&(r<t&&(t=r),r>o&&(o=r));return t===1/0?void 0:[t,o]}function Ws([e,t],o=.08){if(e===t)return[e-1,t+1];const r=(t-e)*o;return[e-r,t+r]}function Rs(e,t){const[o,r]=e,[n,a]=t,i=r===o?0:(a-n)/(r-o);return e=>n+(e-o)*i}const qs=["linear","log"],Bs=["outside","inside"],Zs=!0,Vs=!0,Gs="outside",Ys=!0,Xs=!1,Ks="linear",Js=e=>"number"==typeof e&&Number.isFinite(e);function Qs(e){const t=e;for(const o of["x_axis","y_axis"])if(void 0!==t[o]&&"boolean"!=typeof t[o])throw new Error(`"${o}" must be true or false`);if(void 0!==t.axis_labels&&!Bs.includes(t.axis_labels))throw new Error(`"axis_labels" must be one of: ${Bs.join(", ")}`);if(void 0!==t.gridlines){const e=t.gridlines;if("object"!=typeof e||null===e||Array.isArray(e))throw new Error('"gridlines" must have "horizontal" and "vertical" (true or false)');for(const t of["horizontal","vertical"])if(void 0!==e[t]&&"boolean"!=typeof e[t])throw new Error(`"gridlines.${t}" must be true or false`)}for(const o of["y_min","y_max"])if(void 0!==t[o]&&!Js(t[o]))throw new Error(`"${o}" must be a number`);if(Js(t.y_min)&&Js(t.y_max)&&t.y_min>=t.y_max)throw new Error('"y_min" must be below "y_max"');if(void 0!==t.y_scale&&!qs.includes(t.y_scale))throw new Error(`"y_scale" must be one of: ${qs.join(", ")}`);if("log"===t.y_scale)for(const o of["y_min","y_max"])if(Js(t[o])&&t[o]<=0)throw new Error(`"${o}" must be above 0 on a log scale`)}function el(e){const t=e,o=t.gridlines??{};return{x:t.x_axis??Zs,y:t.y_axis??Vs,labels:t.axis_labels??Gs,horizontal:o.horizontal??Ys,vertical:o.vertical??Xs,min:Js(t.y_min)?t.y_min:void 0,max:Js(t.y_max)?t.y_max:void 0,scale:t.y_scale??Ks}}function tl(e,t){if(!(e>0&&Number.isFinite(e)))return 1;const o=e/Math.max(1,t),r=10**Math.floor(Math.log10(o));for(const n of[1,2,5])if(n*r>=o*(1-1e-9))return n*r;return 10*r}function ol(e){return Math.max(0,-Math.floor(Math.log10(e)+1e-9))}const rl=e=>Number(e.toPrecision(12)),nl=1e300;function al(e,t,o){const r=e=>Math.max(-nl,Math.min(nl,e)),[n,a]=e??[0,1];let[i,s]=Ws([r(n),r(a)]);void 0!==t.min&&(i=r(t.min)),void 0!==t.max&&(s=r(t.max)),s<=i&&(void 0!==t.min?s=i+Math.max(1,.1*Math.abs(i)):i=s-Math.max(1,.1*Math.abs(s)));const l=tl(s-i,o);if(!(Math.max(Math.abs(i),Math.abs(s))/l<1e12))return{domain:[i,s],ticks:[i,s],decimals:0};void 0===t.min&&(i=rl(Math.floor(i/l+1e-9)*l)),void 0===t.max&&(s=rl(Math.ceil(s/l-1e-9)*l));const c=[],d=Math.ceil(i/l-1e-9);for(let u=0;u<=1e3&&(d+u)*l<=s+1e-9*l;u++)c.push(rl((d+u)*l));return{domain:[i,s],ticks:c,decimals:ol(l)}}const il=6e4,sl=36e5,ll=864e5,cl=[...[1,5,10,15,30].map(e=>({unit:"minute",n:e,ms:e*il})),...[1,2,3,6,12].map(e=>({unit:"hour",n:e,ms:e*sl})),...[1,2,7].map(e=>({unit:"day",n:e,ms:e*ll})),...[1,2,3,6].map(e=>({unit:"month",n:e,ms:30.44*e*ll})),...[1,2,5,10,20,50,100].map(e=>({unit:"year",n:e,ms:365.25*e*ll}))];const dl=e=>-new Date(e).getTimezoneOffset()*il;function ul(e){if(!e)return dl;let t;try{t=new Intl.DateTimeFormat("en-US",{timeZone:e,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"})}catch{return dl}return e=>{const o={};for(const r of t.formatToParts(e))o[r.type]=Number(r.value);return Date.UTC(o.year,o.month-1,o.day,o.hour%24,o.minute,o.second)-1e3*Math.floor(e/1e3)}}function hl(e,t){return e-t(e-t(e))}function pl(e,t,o,r){const n=[],a=e.end+t(e.end);for(let i=o,s=0;i<=a&&s<1e3;i=r(i),s++){const o=hl(i,t);o>=e.start&&o<=e.end&&o!==n[n.length-1]&&n.push(o)}return n}function ml(e,t,o=dl){const{unit:r,n:n}=function(e,t){return cl.find(o=>e/o.ms<=Math.max(1,t))??cl[cl.length-1]}(e.end-e.start,t),a=e.start+o(e.start);if("minute"===r||"hour"===r||"day"===r&&7!==n){const t=n*("minute"===r?il:"hour"===r?sl:ll);return{unit:r,ticks:pl(e,o,Math.ceil(a/t)*t,e=>e+t)}}if("day"===r){const t=Math.ceil(a/ll);return{unit:r,ticks:pl(e,o,(t+((4-t)%7+7)%7)*ll,e=>e+7*ll)}}const i=new Date(a);if("month"===r){let t=i.getUTCFullYear(),s=i.getUTCMonth();Date.UTC(t,s)<a&&(s+=1),s=Math.ceil(s/n)*n,t+=Math.floor(s/12),s%=12;const l=e=>{const t=new Date(e);return Date.UTC(t.getUTCFullYear(),t.getUTCMonth()+n)};return{unit:r,ticks:pl(e,o,Date.UTC(t,s),l)}}let s=i.getUTCFullYear();return Date.UTC(s,0)<a&&(s+=1),s=Math.ceil(s/n)*n,{unit:r,ticks:pl(e,o,Date.UTC(s,0),e=>Date.UTC(new Date(e).getUTCFullYear()+n,0))}}function fl(e){return"server"===e?.locale?.time_zone?e.config?.time_zone:void 0}function gl(e){const t=e?.locale?.time_format;return"12"===t||"24"!==t&&void 0}const yl=new Map;function vl(e,t,o){const r=`${e}|${t}|${JSON.stringify(o)}`;let n=yl.get(r);if(!n){try{n=new Intl.DateTimeFormat(e,{...o,timeZone:t})}catch{n=new Intl.DateTimeFormat(void 0,o)}yl.set(r,n)}return n}function _l(e,t,o=!1){return vl(t?.locale?.language??"en",fl(t),{hour:"numeric",minute:"2-digit",...o?{second:"2-digit"}:{},hour12:gl(t)}).format(e)}function bl(e,t){return vl(t?.locale?.language??"en",fl(t),{weekday:"short",day:"numeric",month:"short",hour:"numeric",minute:"2-digit",hour12:gl(t)}).format(e)}function xl(e,t,o,r,n){const a=r?.locale?.language??"en",i=fl(r),s=e+(n??ul(i))(e),l=new Date(s),c=s%ll===0;switch(t){case"minute":case"hour":return c?vl(a,i,{weekday:"short"}).format(e):_l(e,r);case"day":return o<=7*ll?vl(a,i,{weekday:"short"}).format(e):vl(a,i,{day:"numeric",month:"short"}).format(e);case"month":return vl(a,i,0===l.getUTCMonth()?{month:"short",year:"numeric"}:{month:"short"}).format(e);default:return vl(a,i,{year:"numeric"}).format(e)}}const wl=["none","normal","percent"];function $l(e){const t=e.stack;if(void 0!==t&&!wl.includes(t))throw new Error(`"stack" must be one of: ${wl.join(", ")}`)}function kl(e,t){let o=0,r=e.length;for(;o<r;){const n=o+r>>1;e[n].t<=t?o=n+1:r=n}return 0===o?null:e[o-1].v}function Ml(e,t){const o=e[0]?.length??0,r=e.map(()=>[]);for(let n=0;n<o;n++){let o=1;if("percent"===t){const t=e.reduce((e,t)=>e+Math.abs(t[n]??0),0);o=t>0?100/t:0}let a=0,i=0;e.forEach((e,t)=>{const s=e[n];if(null==s)return void r[t].push(null);const l=s*o;l>=0?(r[t].push([a,a+l]),a+=l):(r[t].push([i,i+l]),i+=l)})}return r}function zl(e){const t=e[0]?.length??0,o=[];for(let r=0;r<t;r++){let t=null;for(const o of e)null!==o[r]&&void 0!==o[r]&&(t=(t??0)+o[r]);o.push(t)}return o}function El(e){let t=0,o=0;for(const r of e)for(const e of r)e&&(t=Math.min(t,e[0],e[1]),o=Math.max(o,e[0],e[1]));return[t,o]}const Sl=new Set(["unavailable","unknown"]);function Al(e){return void 0===e||""===e||Sl.has(e)}function jl(e,t){const o=[];for(let r=0;r<e.length;r++){const n=e[r];if(n.t>=t)break;const a=Math.min(t,r+1<e.length?e[r+1].t:t);if(a<=n.t)continue;const i=o[o.length-1];i&&i.state===n.s&&i.end===n.t?i.end=a:o.push({start:n.t,end:a,state:n.s})}return o}const Cl={on:"amber",open:"amber",opening:"amber",closing:"amber",home:"green",playing:"green",charging:"green",auto:"green",heat_cool:"green",heat:"#ff8100",heating:"#ff8100",preheating:"#ff8100",cool:"#2b9af9",cooling:"#2b9af9",dry:"#efbd07",drying:"#efbd07",fan_only:"#14b8a6",fan:"#14b8a6",paused:"purple",buffering:"purple",detected:"red",problem:"red",triggered:"red",unlocked:"red",jammed:"red",locked:"green",armed_home:"green",armed_away:"green",armed_night:"green",armed_vacation:"green",armed_custom_bypass:"green",arming:"amber",pending:"amber",cleaning:"primary",returning:"purple"},Nl=new Set(["off","closed","not_home","away","idle","standby","docked","clear","disarmed","none","false"]),Ll=["primary","purple","#14b8a6","#ec4899","amber","green","blue","red"];function Fl(e,t,o){const r=o&&Object.prototype.hasOwnProperty.call(o,e)?o[e]:void 0,n="string"==typeof r?r:void 0;if(n)return{color:Le(n),quiet:!1,text:Oe(n)};const a=Nl.has(e)&&!Object.prototype.hasOwnProperty.call(Cl,e),i=Object.prototype.hasOwnProperty.call(Cl,e)?Cl[e]:a?"grey":Ll[function(e){let t=0;for(let o=0;o<e.length;o++)t=31*t+e.charCodeAt(o)>>>0;return t}(e)%Ll.length],s=Le(i);return{color:/^[a-z0-9_]+$/.test(e)&&/^[a-z0-9_]+$/.test(t)?`var(--state-${t}-${e}-color, ${s})`:s,quiet:a,text:a?"theme":Oe(i)}}function Tl(e){const t=Math.max(0,Math.round(e/1e3));if(t<60)return`${t} s`;const o=Math.round(t/60);if(o<60)return`${o} min`;const r=Math.floor(o/60);if(r<24){const e=o-60*r;return e?`${r} h ${String(e).padStart(2,"0")}`:`${r} h`}const n=Math.floor(r/24),a=r-24*n;return a?`${n} d ${a} h`:`${n} d`}function Ol(e){const t=new Set;for(const o of e)if(!Al(o.state)){if(!Number.isFinite(Number(o.state))||""===o.state.trim())return!1;t.add(o.state)}return t.size>8}function Pl(e,t,o){const r=t-e;return o<=0||Math.abs(r)<.1*o?"steady":r>0?"rising":"falling"}const Dl=[{name:"summary_text",path:["summary"]},{name:"summary_show",path:["show_summary"],default:!1}];function Ul(e){if(void 0!==e.summary&&"string"!=typeof e.summary)throw new Error('"summary" must be auto, off, or your own text');if(void 0!==e.show_summary&&"boolean"!=typeof e.show_summary)throw new Error('"show_summary" must be true or false')}function Il(e,t,o,r){const n=e=>Kt(Gt(go(t.entity,e),t.entity.decimals,r),t.entity.unit),a=o.range.end-o.range.start,i=o.when??(e=>a<=864e5?_l(e,r):bl(e,r)),s=(e,t)=>Ye(r,e,t),l=(c=a)>0&&c<=1728e5&&c%36e5==0?c/36e5+" h":Tl(c);var c;const d=[];"steady"===e.overall?d.push(s("summary_level",{value:n(e.last),span:l})):d.push(s("rising"===e.overall?"summary_rose":"summary_fell",{from:n(e.first),to:n(e.last),span:l}));const u=Math.max(e.first,e.last),h=Math.min(e.first,e.last);return e.max>u&&n(e.max)!==n(u)&&d.push(s("summary_peak",{value:n(e.max),time:i(e.maxAt)})),e.min<h&&n(e.min)!==n(h)&&d.push(s("summary_low",{value:n(e.min),time:i(e.minAt)})),o.live&&d.push(s(`summary_now_${e.recent}`,{})),d.join(" ")}function Hl(e,t,o,r){const n="string"==typeof e.summary?e.summary.trim():"";if("off"===n)return;if(""!==n&&"auto"!==n)return n;const a=t.flatMap(e=>{const n=function(e){const t=e.filter(e=>null!==e.v&&Number.isFinite(e.v));if(0===t.length)return;let o=t[0],r=t[0];for(const l of t)l.v<o.v&&(o=l),l.v>r.v&&(r=l);const n=t[0],a=t[t.length-1],i=r.v-o.v,s=kl(t,a.t-.1*(a.t-n.t))??n.v;return{first:n.v,last:a.v,min:o.v,minAt:o.t,max:r.v,maxAt:r.t,overall:Pl(n.v,a.v,i),recent:Pl(s,a.v,i)}}(e.points);if(!n)return[];const a=Il(n,e,o,r);return[t.length>1?Ye(r,"summary_series",{name:e.entity.name,text:a}):a]});return a.length?a.join(" "):void 0}const Wl="cd-summary";function Rl(e,t,o){const r=Hl(e.raw,t,o,e.hass);return r?{text:r,show:!0===e.raw.show_summary}:void 0}const ql=a`
  .chart-summary {
    margin: 8px 0 0;
    font-size: 0.875em;
    line-height: 1.4;
    color: var(--secondary-text-color);
  }
  .frame.compact .chart-summary {
    margin-top: 4px;
    font-size: 0.8em;
  }
  .chart-summary.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
    border: 0;
  }
`;function Bl(e,t){const o=Ye(e,`${t}_helper`);return o&&o!==`${t}_helper`?o:void 0}const Zl="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z",Vl="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z",Gl=e=>"object"==typeof e&&null!==e&&!Array.isArray(e);function Yl(e){if(void 0!==e.cost&&!1!==e.cost)return Gl(e.cost)?e.cost:{}}function Xl(e){const t=Yl(e);if(!t)return{cost_on:!1};const o={cost_on:!0,cost_split:!0===t.split};return"string"==typeof t.price&&(o.cost_price_entity=t.price),"number"==typeof t.price&&(o.cost_price=t.price),t.currency&&(o.cost_currency=t.currency),o}function Kl(e){const t="string"==typeof e?e.trim():"",o=/^(\d{1,2}):(\d{2})(?::00)?$/.exec(t);return o?`${o[1].padStart(2,"0")}:${o[2]}`:t}function Jl(e,t){const o={...Yl(e)??{}};return t.length?o.tariff=t:delete o.tariff,{...e,cost:o}}const Ql=new Map;const ec=new Map;function tc(e,t=!1){const o=t=>Ye(e.hass,t),r=Yl(e.config),n=Array.isArray(r?.tariff)?r.tariff:[],a=function(e,t,o,r){const n=`${Ge(e)}|${t}|${o}|${r}`,a=Ql.get(n);if(a)return a;const i=[{name:"cost_on",selector:{boolean:{}}},...t?[{name:"cost_price_entity",selector:{entity:{domain:["sensor","input_number","number"]}}},{type:"grid",name:"",schema:[{name:"cost_price",selector:{number:{mode:"box",step:"any"}}},{name:"cost_currency",selector:{text:{}}}]},...o&&r?[{name:"cost_split",selector:{boolean:{}}}]:[]]:[]];return Ql.set(n,i),i}(e.hass,void 0!==r,t,n.length>0),i=(t,o)=>{const r=[...n];o?r[t]=o:r.splice(t,1),e.commit(Jl(e.config,r))};return R`<style>
      .cost-title {
        font-weight: 500;
        margin: 16px 0 4px;
      }
      .cost-period {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        gap: 4px;
        align-items: start;
        padding: 8px 0;
        border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      }
      .cost-add {
        margin-top: 8px;
        padding: 4px 10px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
        border-radius: 8px;
        background: none;
        color: var(--primary-color);
        font: inherit;
        cursor: pointer;
      }
      .cost-add:focus-visible {
        outline: 2px solid var(--primary-color, #03a9f4);
        outline-offset: 2px;
      }
    </style>
    <div class="cost" data-section="cost">
      <div class="cost-title">${o("editor_cost")}</div>
      <ha-form
        data-section="cost-options"
        .hass=${e.hass}
        .data=${Xl(e.config)}
        .schema=${a}
        .computeLabel=${e=>o(`editor_${e.name}`)}
        .computeHelper=${t=>Bl(e.hass,`editor_${t.name}`)}
        @value-changed=${t=>{t.stopPropagation(),e.commit(function(e,t){const o={...e};if(!0!==t.cost_on)return delete o.cost,o;const r=Xl(e),n={...Yl(e)??{}},a="string"==typeof t.cost_price_entity?t.cost_price_entity.trim():"",i="number"==typeof t.cost_price&&Number.isFinite(t.cost_price)?t.cost_price:void 0;let s=n.price;a!==(r.cost_price_entity??"")?s=a||i:i!==r.cost_price&&(s=i??(a||void 0)),void 0===s||""===s?delete n.price:n.price=s;const l="string"==typeof t.cost_currency?t.cost_currency.trim().toUpperCase():"";return l?n.currency=l:delete n.currency,!0===t.cost_split?n.split=!0:delete n.split,o.cost=n,o}(e.config,t.detail?.value??{}))}}
      ></ha-form>
      ${r?R`<div class="cost-title">${o("editor_cost_tariff")}</div>
              ${n.map((t,r)=>R`<div class="cost-period" data-index=${r}>
                    <ha-form
                      data-section="cost-period"
                      .hass=${e.hass}
                      .data=${{...t}}
                      .schema=${function(e){const t=Ge(e);let o=ec.get(t);return o||(o=[{type:"grid",name:"",schema:[{name:"from",selector:{time:{}}},{name:"to",selector:{time:{}}}]},{type:"grid",name:"",schema:[{name:"price",selector:{number:{mode:"box",step:"any"}}},{name:"name",selector:{text:{}}},{name:"color",selector:{text:{}}}]}],ec.set(t,o)),o}(e.hass)}
                      .computeLabel=${e=>o(`editor_cost_period_${e.name}`)}
                      @value-changed=${e=>{e.stopPropagation(),i(r,function(e,t){const o={from:void 0===e.from?t.from:Kl(e.from),to:void 0===e.to?t.to:Kl(e.to),price:"number"==typeof e.price&&Number.isFinite(e.price)?e.price:t.price};for(const r of["name","color"]){const t="string"==typeof e[r]?e[r].trim():"";t&&(o[r]=t)}return o}(e.detail?.value??{},t))}}
                    ></ha-form>
                    <ha-icon-button
                      class="remove"
                      .path=${Zl}
                      .label=${o("editor_cost_period_remove")}
                      @click=${()=>i(r)}
                    ></ha-icon-button>
                  </div>`)}
              <button
                type="button"
                class="cost-add"
                @click=${()=>e.commit(Jl(e.config,[...n,{from:"00:00",to:"07:00",price:0}]))}
              >
                + ${o("editor_cost_period_add")}
              </button>`:Z}
    </div>`}const oc=new WeakMap,rc={schema:[],fields:[]};function nc(e,t,o,r){if(!On.includes(e)||!function(e){return void 0!==e.cost&&!1!==e.cost||(e.entities??[]).some(e=>Gl(e)&&void 0!==e.cost&&!1!==e.cost)}(o))return r;const n=r??rc,a=void 0!==o.cost&&!1!==o.cost,i=`${Ge(t)}|${a}`;let s=oc.get(n.schema);s||(s=new WeakMap,oc.set(n.schema,s));let l=s.get(n.fields);l||(l=new Map,s.set(n.fields,l));const c=l.get(i);if(c)return c;const d={schema:[...n.schema,{type:"grid",name:"",schema:[{name:"cost_entity_on",selector:{boolean:{}}},{name:"cost_entity_price",selector:{entity:{domain:["sensor","input_number","number"]}}}]}],fields:[...n.fields,{name:"cost_entity_on",path:["cost"],default:a},{name:"cost_entity_price",path:["cost","price"]}]};return l.set(i,d),d}function ac(e,t){if(e.length<=t)return e;const o=[];let r=[];for(const a of e)null===a.v?(r.length&&o.push(r),o.push([a]),r=[]):r.push(a);r.length&&o.push(r);const n=e.length;return o.flatMap(e=>null===e[0].v?e:function(e,t){if(e.length<=t||t<3)return e;const o=[e[0]],r=(e.length-2)/(t-2);let n=0;for(let a=0;a<t-2;a++){const t=Math.floor(a*r)+1,i=Math.min(Math.floor((a+1)*r)+1,e.length-1),s=i,l=Math.min(Math.floor((a+2)*r)+1,e.length);let c=0,d=0;const u=Math.max(1,l-s);for(let o=s;o<l;o++)c+=e[o].t,d+=e[o].v;c/=u,d/=u;let h=t,p=-1;const m=e[n];for(let o=t;o<i;o++){const t=Math.abs((m.t-c)*(e[o].v-m.v)-(m.t-e[o].t)*(d-m.v));t>p&&(p=t,h=o)}o.push(e[h]),n=h}return o.push(e[e.length-1]),o}(e,Math.max(3,Math.round(e.length/n*t))))}const ic=[[1,2,3,4,5,6,7,8,9],[1,2,5],[1]],sc=[2,3,5,10,20,50,100],lc=e=>Number(e.toPrecision(12)),cc=e=>lc(10**e),dc=e=>Math.floor(Math.log10(e)+1e-9);function uc(e){return e.map(e=>{const t=e=>"number"==typeof e&&e<=0;return t(e.v)||t(e.min)||t(e.max)?{...e,v:t(e.v)?null:e.v,...void 0!==e.min?{min:t(e.min)?null:e.min}:{},...void 0!==e.max?{max:t(e.max)?null:e.max}:{}}:e})}function hc(e,t,o,r=1){const n=[];for(let a=dc(e);a<=dc(t)+r;a+=r)for(const r of o){const o=lc(r*10**a);o>=e*(1-1e-9)&&o<=t*(1+1e-9)&&n.push(o)}return n}function pc(e,t,o){const r=dc(e),n=hc(cc(r-2),cc(r+2),t),a=o?n.filter(t=>t<=e*(1+1e-9)):n.filter(t=>t>=e*(1-1e-9));return o?a[a.length-1]:a[0]}function mc(e,t){const o=Math.log10(e[0]),r=Math.log10(e[1]),[n,a]=t,i=r===o?0:(a-n)/(r-o);return e=>e>0?n+(Math.log10(e)-o)*i:NaN}const fc=new WeakMap;function gc(e){let t=fc.get(e.host);if(!t){const o={width:e.host.clientWidth||400};t=o,fc.set(e.host,o),"undefined"!=typeof ResizeObserver&&(o.observer=new ResizeObserver(t=>{const r=Math.round(t[t.length-1].contentRect.width);Math.round(r/70)!==Math.round(o.width/70)&&(o.width=r,e.requestUpdate())}),o.observer.observe(e.host))}return t.width}function yc(e){fc.get(e)?.observer?.disconnect(),fc.delete(e)}function vc(e){const t=el(e.raw);return Math.max(0,gc(e)-32-(t.y&&"outside"===t.labels?40:0))}function _c(e,t,o,r,n=4){const a=el(e.raw),i="log"===a.scale&&"line"===e.raw.style,s=i?function(e,t,o){let[r,n]=e??[1,100];void 0!==t.min&&t.min>0&&(r=t.min),void 0!==t.max&&t.max>0&&(n=t.max),n>0||(n=r>0?10*r:100),r>0||(r=n/1e3);const a=void 0!==t.min&&t.min===r,i=void 0!==t.max&&t.max===n;n<=r&&(a?n=10*r:i?r=n/10:(r/=Math.sqrt(10),n*=Math.sqrt(10)));const s=Math.max(2,o+1),l=[...ic.map(e=>({mantissas:e,every:1})),...sc.map(e=>({mantissas:[1],every:e}))];let c=l[l.length-1],d=[r,n],u=[];for(const f of l){const e=a?r:pc(r,f.mantissas,!0),t=i?n:pc(n,f.mantissas,!1),o=hc(e,t,f.mantissas,f.every);if(c=f,d=[e,t],u=o,o.length<=s)break}const h=c.every>1?[1]:ic[0],p=9===c.mantissas.length?[]:hc(d[0],d[1],h).filter(e=>!u.includes(e)).slice(0,200),m=u.map(e=>Math.max(0,-dc(e)));return{domain:d,ticks:u,decimals:Math.max(0,...m),minor:p,tickDecimals:m}}(o,a,n):al(o,a,n),l=Math.max(2,Math.min(8,Math.floor((r??vc(e))/70))),{unit:c,ticks:d}=ml(t,l,ul(fl(e.hass)));return{options:a,value:s,times:d,unit:c,range:t,scales:{x:Rs([t.start,t.end],[0,ui]),y:(i?mc:Rs)(s.domain,[hi,0]),domain:s.domain}}}function bc(e){const{options:t,scales:o}=e;return q`<g class="grid">
    ${t.horizontal?(e.value.minor??[]).map(e=>q`<line class="minor" x1="0" x2=${ui} y1=${o.y(e)} y2=${o.y(e)}></line>`):Z}
    ${t.horizontal?e.value.ticks.map(e=>q`<line x1="0" x2=${ui} y1=${o.y(e)} y2=${o.y(e)}></line>`):Z}
    ${t.vertical?e.times.map(e=>q`<line x1=${o.x(e)} x2=${o.x(e)} y1="0" y2=${hi}></line>`):Z}
  </g>`}const xc=e=>Math.round(1e4*e)/100+"%";function wc(e,t,o){const r=e.ticks[t];return e.tickDecimals?function(e,t,o){if(Math.abs(e)<1e4)return Gt(e,t,o);const r=o?.locale?.language??o?.language??"en";try{return new Intl.NumberFormat(r,{notation:"compact",maximumFractionDigits:1}).format(e)}catch{return new Intl.NumberFormat("en",{notation:"compact",maximumFractionDigits:1}).format(e)}}(r,e.tickDecimals[t],o.hass):Gt(r,e.decimals,o.hass)}function $c({axes:e,ctx:t,content:o,label:r,defs:n=Z,overlay:a=Z,hover:i,right:s,xLabel:l,yLabel:c,gestures:d,classes:u="",below:h=Z,wrapClasses:p="",wrapStyle:m="",tap:f,summary:g,keys:y}){const{options:v}=e,_="outside"===v.labels,b=v.y&&e.value.ticks.length>0,x=v.x&&e.times.length>0,w=b?function(e,t,o){const{scales:r,value:n}=e;return n.ticks.map((e,a)=>{const i=r.y(e)/hi;return R`<span class="axis-label ${i<.08?"top":i>.92?"bottom":""}" style="top:${xc(i)}"
      >${o?o(e):wc(n,a,t)}</span
    >`})}(e,t,c):[],$=b?R`<div class="y-axis">${w}</div>`:Z,k=x?R`<div class="x-axis">${function(e,t,o){const{scales:r,range:n}=e,a=ul(fl(t.hass));return e.times.map(i=>{const s=r.x(i)/ui;return R`<span class="axis-label ${s<.05?"start":s>.95?"end":""}" style="left:${xc(s)}"
      >${o?o(i):e.label?e.label(i):xl(i,e.unit,n.end-n.start,t.hass,a)}</span
    >`})}(e,t,l)}</div>`:Z,M=b?R`<span class="axis-sizer" aria-hidden="true"
        >${e.value.ticks.map((o,r)=>c?c(o):wc(e.value,r,t)).reduce((e,t)=>t.length>e.length?t:e,"")}</span
      >`:Z,z=s&&v.y&&s.value.ticks.length>0?s:void 0,E=z?R`<span class="axis-sizer" aria-hidden="true"
        >${z.value.ticks.map(e=>Gt(e,z.value.decimals,t.hass)).reduce((e,t)=>t.length>e.length?t:e,"")}</span
      >`:Z,S=z?R`<div class="y-axis right">${_?E:Z}${function(e,t){return e.value.ticks.map(o=>{const r=e.y(o)/hi;return R`<span class="axis-label ${r<.08?"top":r>.92?"bottom":""}" style="top:${xc(r)}"
      >${Gt(o,e.value.decimals,t.hass)}</span
    >`})}(z,t)}</div>`:Z,A=d?.down??i?.move,j=f?e=>{f.down(e),A?.(e)}:A,C=`plot-wrap axes-${v.labels} ${b?"has-y":""} ${x?"has-x":""} ${z?"has-right":""} ${h===Z?"":"has-overview"} ${p}`;return R`<div class=${C} style=${m}>
      ${_&&b?R`<div class="y-axis">${M}${w}</div>`:Z}
      <div
        class="plot-area ${i?"hoverable":""} ${f?"opens-history":""} ${u}"
        tabindex=${y?"0":Z}
        role=${y?"group":Z}
        aria-label=${y?y.label:Z}
        aria-describedby=${y&&g?Wl:Z}
        @keydown=${y?.keydown}
        @blur=${y?.blur}
        @pointerdown=${j}
        @pointermove=${d?.move??i?.move}
        @pointerup=${d?.up}
        @pointerleave=${d?.leave??i?.leave}
        @pointercancel=${d?.cancel??i?.leave}
        @wheel=${d?.wheel}
        @dblclick=${d?.dblclick}
        @click=${f?.click}
      >
        ${y?Mi(o,r,n,bc(e),void 0,!0):Mi(o,r,n,bc(e),g?Wl:void 0)}
        ${_?Z:R`${$}${S}${k}`} ${a}
      </div>
      ${_?R`${S}${k}`:Z} ${h}
    </div>
    ${function(e){return e?R`<p id=${Wl} class="chart-summary ${e.show?"":"sr-only"}">${e.text}</p>`:Z}(g)}`}const kc=a`
  ${ql}
  .plot-wrap {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr) auto;
  }
  .plot-area {
    position: relative;
    grid-column: 2;
    grid-row: 1;
    min-height: 0;
  }
  .plot .grid line {
    stroke: var(--divider-color, rgba(127, 127, 127, 0.25));
    stroke-width: 1;
  }
  .plot .grid line.minor {
    opacity: 0.45;
  }
  .axis-label {
    position: absolute;
    font-size: 11px;
    line-height: 1;
    color: var(--secondary-text-color);
    white-space: nowrap;
    pointer-events: none;
    font-variant-numeric: tabular-nums;
  }
  /* Room for half of the top value label, which is centred on the plot's top edge. */
  .plot-wrap.axes-outside.has-y {
    padding-top: 6px;
    box-sizing: border-box;
  }
  .axes-outside .y-axis {
    position: relative;
    grid-column: 1;
    grid-row: 1;
    padding-right: 6px;
  }
  .axes-outside .y-axis .axis-label {
    right: 6px;
    transform: translateY(-50%);
  }
  .axis-sizer {
    display: block;
    height: 0;
    overflow: hidden;
    visibility: hidden;
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .axes-outside .x-axis {
    position: relative;
    grid-column: 2;
    grid-row: 2;
    height: 18px;
  }
  .axes-outside .x-axis .axis-label {
    top: 5px;
  }
  .x-axis .axis-label {
    transform: translateX(-50%);
  }
  .x-axis .axis-label.start {
    transform: none;
  }
  .x-axis .axis-label.end {
    transform: translateX(-100%);
  }
  .plot-wrap.has-right {
    grid-template-columns: auto minmax(0, 1fr) auto;
  }
  .axes-outside .y-axis.right {
    grid-column: 3;
    padding-right: 0;
    padding-left: 6px;
  }
  .axes-outside .y-axis.right .axis-label {
    right: auto;
    left: 6px;
  }
  .axes-inside .y-axis.right .axis-label {
    left: auto;
    right: 2px;
  }
  .axes-inside .y-axis,
  .axes-inside .x-axis {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .axes-inside .y-axis .axis-label {
    left: 2px;
    transform: translateY(calc(-100% - 2px));
    font-size: 10px;
  }
  /* Over the plot, the bottom value label would collide with the first time label. */
  .axes-inside.has-x .y-axis .axis-label.bottom {
    visibility: hidden;
  }
  .axes-inside .y-axis .axis-label.top {
    transform: translateY(3px);
  }
  .axes-inside .x-axis .axis-label {
    bottom: 3px;
    font-size: 10px;
  }
  .axes-inside .axis-label {
    padding: 0 2px;
    border-radius: 2px;
    background: color-mix(in srgb, var(--card-background-color, #fff) 70%, transparent);
  }
`,Mc=["above","over","hidden"];function zc(e){if(void 0!==e.compact&&"boolean"!=typeof e.compact)throw new Error('"compact" must be true or false');if(void 0!==e.header&&!Mc.includes(e.header))throw new Error(`"header" must be one of: ${Mc.join(", ")}`);!function(e){if(void 0!==e.legend_toggle&&"boolean"!=typeof e.legend_toggle)throw new Error('"legend_toggle" must be true or false')}(e)}function Ec(e){return{compact:!0===e.compact,header:e.header??"above"}}function Sc(e,t,o){return R`<div class="frame ${e.compact?"compact":""}">
    ${"above"===e.header?t:Z}${o}
  </div>`}function Ac(e){return e===Z?Z:R`<div class="header-over" @pointerdown=${e=>e.stopPropagation()}>${e}</div>`}const jc=a`
  .header-over {
    position: absolute;
    top: 2px;
    left: 4px;
    max-width: calc(100% - 8px);
    z-index: 2;
    padding: 0 6px;
    border-radius: 6px;
    background: color-mix(in srgb, var(--card-background-color, #fff) 75%, transparent);
  }
  /* While reading values, the tooltip takes the top corner: step the header out of its way. */
  .header-over {
    transition: opacity 0.15s ease;
  }
  .header-over:has(~ .hover-layer) {
    opacity: 0;
  }
  /* Labels over the plot: the top value label would sit under the header. */
  .plot-area:has(> .header-over) > .y-axis .axis-label.top {
    visibility: hidden;
  }
  .header-over .series-header {
    padding: 2px 0;
  }
  .header-over .series-value {
    font-size: 1.25em;
  }
  /* Compact: less padding round the card, a tighter header and a shorter plot. */
  .content:has(> .chart > .frame.compact) {
    padding: 4px 10px;
  }
  .frame.compact .series-header {
    gap: 2px 10px;
    padding: 0 0 2px;
    font-size: 0.9em;
  }
  .frame.compact .header-over .series-header {
    padding: 0;
  }
  .frame.compact .plot-wrap,
  .frame.compact .chart-message {
    height: 110px;
  }
  .frame.compact .axis-label {
    font-size: 10px;
  }
  .frame.compact .axes-outside .x-axis {
    height: 14px;
  }
  .frame.compact .axes-outside .x-axis .axis-label {
    top: 3px;
  }
`,Cc=["auto","none","hour","day","week","month"],Nc=["auto","mean","sum","min","max","first","last","change"],Lc={last:7,unit:"day"},Fc={hour:1/24,day:1,week:7,month:30};function Tc(e){if(e.calendar)return{day:"hour",week:"day",month:"day",year:"month"}[e.calendar];const t=e.last*Fc[e.unit];return t<=2?"hour":t<=62?"day":t<=190?"week":"month"}function Oc(e){if(e.formula)return"meter"===e.formula;if(e.config.attribute)return!1;if("derivative"===e.config.transform)return!1;const t=e.stateObj?.attributes?.state_class;return"total_increasing"===t||"total"===t}function Pc(e,t){const o={...e,period:e.period??{...Lc}};return"none"===e.group_by?delete o.group_by:void 0!==e.group_by&&"auto"!==e.group_by||(o.group_by=Tc(Nr(o.period))),void 0!==e.aggregate&&"auto"!==e.aggregate||(o.aggregate=!0!==e.range&&t.length>0&&t.every(Oc)?"change":"mean"),o}function Dc(e,t){let o=[...new Set(e.flatMap(e=>e.map(e=>e.t)))].sort((e,t)=>e-t);if(o.length>2e3){const e=Math.ceil(o.length/2e3);o=o.filter((t,o)=>o%e===0)}const r=e.map(e=>new Map(e.map(e=>[e.t,e]))),n=new Map;for(const i of e)for(const e of i)void 0!==e.end&&n.set(e.t,e.end);const a={times:[],ends:[],values:e.map(()=>[]),lows:e.map(()=>[]),highs:e.map(()=>[])};return o.forEach((i,s)=>{const l=Math.min(n.get(i)??o[s+1]??t,t);l>i&&(a.times.push(i),a.ends.push(l),e.forEach((e,t)=>{const o=r[t].get(i);a.values[t].push(o?o.v:kl(e,i)),a.lows[t].push(o?.min??null),a.highs[t].push(o?.max??null)}))}),a}function Uc(e,t,o,r){const n=t-e,a=.8*n/r,i=r>1?.12*a:0;return[e+.2*n/2+o*a+i/2,a-i]}function Ic(e,t=!0){let o=t?0:1/0,r=t?0:-1/0;for(const n of e)null!==n&&Number.isFinite(n)&&(o=Math.min(o,n),r=Math.max(r,n));return o===1/0?void 0:[o,r]}function Hc(e,t){return Math.max(1,Math.ceil(e/Math.max(1,t)))}const Wc=["sum","change"],Rc=[{name:"table_toggle",path:["table_toggle"],default:!1},{name:"table_change",path:["table_change"],default:!0}];function qc(e){return[{name:"table_toggle",selector:{boolean:{}}},...!0===e?.table_toggle?[{name:"table_change",selector:{boolean:{}}}]:[]]}const Bc=e=>!0===e?.table_toggle?"table":"";function Zc(e){for(const t of["table_toggle","table_change"])if(void 0!==e[t]&&"boolean"!=typeof e[t])throw new Error(`"${t}" must be true or false`)}const Vc=new WeakMap;function Gc(){try{return globalThis.localStorage??void 0}catch{return}}function Yc(e){try{return"table"===Gc()?.getItem(e)?"table":"chart"}catch{return"chart"}}function Xc(e){const t="chartdeck-table-"+Ka(e.raw);let o=Vc.get(e.host);return o&&o.storageKey===t||(o={storageKey:t,mode:Yc(t)},Vc.set(e.host,o)),o}function Kc(e,t){const o=Xc(e);o.mode!==t&&(o.mode=t,function(e){try{const t=Gc();if(!t)return;"chart"===e.mode?t.removeItem(e.storageKey):t.setItem(e.storageKey,e.mode)}catch{}}(o),e.requestUpdate())}function Jc(e,t){const o=t=>Ye(e.hass,t),r=(r,n)=>R`<button
      type="button"
      class="table-switch-option ${t===r?"on":""}"
      aria-pressed=${t===r?"true":"false"}
      @click=${t=>{t.stopPropagation(),Kc(e,r)}}
    >
      ${o(n)}
    </button>`;return R`<div
    class="table-switch"
    role="group"
    aria-label=${o("table_toggle_group")}
    @pointerdown=${e=>e.stopPropagation()}
  >
    ${r("chart","table_toggle_chart")}${r("table","table_toggle_table")}
  </div>`}function Qc(e,t,o){if(!0!==e.raw.table_toggle)return{layout:t,header:o,table:!1};const r=function(e){return!0===e.raw.table_toggle?Xc(e).mode:"chart"}(e),n="table"===r,a="hidden"===t.header,i=a||n&&"over"===t.header?"above":t.header;return{layout:{...t,header:i},header:R`<div class="table-head">
      <div class="table-head-main">${a?Z:o}</div>
      ${Jc(e,r)}
    </div>`,table:n}}const ed={hour:"table_hour",day:"table_day",week:"table_week",month:"table_month"};function td(e,t,o={}){const{hass:r}=e,n=o.now??Date.now(),a=t.group,i=t.series,s=Dc(i.map(e=>e.points),a?1/0:t.range.end),l=i.map((e,t)=>s.values[t].map(t=>null===t?null:go(e.entity,t))),c=!1!==e.raw.table_change,d=new Set;a&&Wc.includes(a.aggregate)&&s.ends.forEach((e,t)=>{e>n&&d.add(t)});const u=a?void 0:s.times.map((e,t)=>s.ends[t]-e),h=l.map(e=>function(e,t,o=new Set){let r=0,n=0;return e.forEach((e,a)=>{if(null===e||!Number.isFinite(e)||o.has(a))return;const i=t?t[a]:1;i>0&&(r+=e*i,n+=i)}),n>0?r/n:null}(e,u,d)),p=function(e,t=250){return Math.max(0,e-t)}(s.times.length),m=_i(t.period,t.range,t.back,t.zone,r),f=p>0?Ye(r,"table_caption_latest",{period:m,shown:s.times.length-p,total:s.times.length}):m,g=(e,t)=>Ye(r,e,t),y=(e,t)=>{const o=i[e],n=l[e][t],a=null===n?"—":Gt(n,o.entity.decimals,r);if(!c)return R`<td class="n">${a}</td>`;let s="—";if(d.has(t))s=g("table_so_far");else{const t=function(e,t){return null===e||null===t||0===t?null:(e-t)/Math.abs(t)*100}(n,h[e]);null!==t&&(s=function(e,t){const o=Math.round(e);return Kt(`${o>0?"+":o<0?"−":""}${Gt(Math.abs(o),0,t)}`,"%")}(t,r))}return R`<td class="n">${a}</td>
      <td class="n change">${s}</td>`},v=s.times.map((e,t)=>t).slice(p);return R`<div class="data-table-wrap" tabindex="0" role="region" aria-label=${f}>
    <table class="data-table">
      <caption>
        ${f}
      </caption>
      <thead>
        <tr>
          <th scope="col">${g(a?ed[a.unit]:"table_time")}</th>
          ${i.map(e=>R`<th scope="col" class="n">
                  <span class="table-series"
                    ><span class="swatch" style="background:${e.color}"></span>${e.entity.name}</span
                  >${e.entity.unit?R` <span class="table-unit">${e.entity.unit}</span>`:Z}
                </th>
                ${c?R`<th
                        scope="col"
                        class="n change"
                        aria-label=${g("table_vs_average_of",{name:e.entity.name})}
                        title=${g("table_vs_average_of",{name:e.entity.name})}
                      >
                        ${g("table_vs_average")}
                      </th>`:Z}`)}
        </tr>
      </thead>
      <tbody>
        ${v.map(e=>R`<tr>
              <th scope="row">${(e=>a&&o.heading?o.heading(s.times[e],s.ends[e],a.unit,r):bl(s.times[e],r))(e)}</th>
              ${i.map((t,o)=>y(o,e))}
            </tr>`)}
      </tbody>
    </table>
  </div>`}const od=a`
  .table-head {
    display: flex;
    align-items: flex-start;
    gap: 8px;
  }
  .table-head-main {
    flex: 1;
    min-width: 0;
  }
  .table-switch {
    flex: none;
    display: inline-flex;
    margin-bottom: 4px;
    padding: 2px;
    border-radius: 14px;
    background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
  }
  .table-switch-option {
    font: inherit;
    font-size: 0.75em;
    line-height: 1;
    color: var(--secondary-text-color);
    background: none;
    border: none;
    border-radius: 12px;
    padding: 5px 10px;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
  }
  .table-switch-option.on {
    color: var(--primary-text-color);
    background: var(--card-background-color, #fff);
    box-shadow: 0 1px 2px color-mix(in srgb, #000 20%, transparent);
    font-weight: 500;
  }
  .table-switch-option:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 1px;
  }
  .header-over .table-switch {
    margin: 2px 0;
  }
  .data-table-wrap {
    height: 180px;
    overflow: auto;
    border-radius: 4px;
  }
  .frame.compact .data-table-wrap {
    height: 110px;
  }
  .data-table-wrap:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 1px;
  }
  .data-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.8125em;
    font-variant-numeric: tabular-nums;
  }
  .data-table caption {
    caption-side: top;
    text-align: start;
    padding: 0 6px 4px;
    font-size: 0.875em;
    color: var(--secondary-text-color);
  }
  .data-table th,
  .data-table td {
    padding: 4px 6px;
    text-align: start;
    white-space: nowrap;
    border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
  }
  .data-table thead th {
    position: sticky;
    top: 0;
    z-index: 1;
    background: var(--ha-card-background, var(--card-background-color, #fff));
    color: var(--secondary-text-color);
    font-weight: 500;
    font-size: 0.9em;
  }
  /* On a narrow card a long time wraps, and stays in view while the values scroll sideways. */
  .data-table tbody th {
    font-weight: normal;
    color: var(--primary-text-color);
    white-space: normal;
    min-width: 9em;
  }
  .data-table tbody th,
  .data-table thead th:first-child {
    position: sticky;
    inset-inline-start: 0;
    background: var(--ha-card-background, var(--card-background-color, #fff));
  }
  .data-table tbody th {
    z-index: 1;
  }
  .data-table thead th:first-child {
    z-index: 2;
  }
  .data-table .n {
    text-align: end;
  }
  .data-table td.change {
    color: var(--secondary-text-color);
  }
  .table-series {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .table-series .swatch {
    width: 8px;
    height: 8px;
  }
  .table-unit {
    font-weight: normal;
    opacity: 0.8;
  }
`;function rd(e,t){const o=e*t;return o+190<=t?"right":o>=190?"left":e>.5?"pin-left":"pin-right"}const nd=3e3;function ad(e,t){if(0===e.length)return-1;let o=0,r=e.length-1;for(;o<r;){const n=o+r>>1;e[n].t<t?o=n+1:r=n}return o>0&&t-e[o-1].t<=e[o].t-t?o-1:o}function id(e,t){let o;for(const r of e){const e=ad(r,t);if(e<0)continue;const n=r[e].t;(void 0===o||Math.abs(n-t)<Math.abs(o-t))&&(o=n)}return o}const sd=new WeakMap;function ld(e){let t=sd.get(e);return t||(t={},sd.set(e,t)),t}function cd(e){return sd.get(e)?.t}function dd(e,t){const o=ld(e.host);void 0!==o.timer&&clearTimeout(o.timer),o.timer=void 0,o.t!==t&&(o.t=t,e.requestUpdate())}function ud(e){const t=sd.get(e);void 0!==t?.timer&&clearTimeout(t.timer),sd.delete(e)}function hd(e){return!1!==e.tooltip}function pd(e){const t=e.tooltip;if(void 0!==t&&"boolean"!=typeof t)throw new Error('"tooltip" must be true or false')}function md(e,t,o){const r=ld(e.host),n=t=>{t!==r.t&&(r.t=t,e.requestUpdate())},a=()=>{void 0!==r.timer&&clearTimeout(r.timer),r.timer=void 0};return{move(e){a();const r=e.currentTarget.getBoundingClientRect(),i=r.width>0?Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)):0;n(id(o,t.start+i*(t.end-t.start)))},leave(e){a(),"touch"===e.pointerType||"pen"===e.pointerType?r.timer=setTimeout(()=>{r.timer=void 0,n(void 0)},nd):n(void 0)}}}const fd=e=>Math.round(1e4*e)/100+"%";function gd(e){const t=new Set(e.map(e=>e.entity.unit));return 1===t.size?[...t][0]:""}function yd(e,t,o,r){return R`<div class="tooltip-row tooltip-total">
    <span class="swatch"></span>
    <span class="tooltip-name">${Ye(e.hass,"chart_total")}</span>
    <span class="tooltip-value">${null===t?"—":Kt(Gt(t,r,e.hass),o)}</span>
  </div>`}function vd(e,t,o,r,n,a={}){if(void 0===r)return Z;const i=o.x(r)/ui;if(!(i>=0&&i<=1))return Z;const s=rd(i,n),l=t.map(e=>{const t=ad(e.points,r);return{s:e,p:t<0?void 0:e.points[t]}});return R`<div class="hover-layer" aria-hidden="true">
    <div class="crosshair" style="left:${fd(i)}"></div>
    ${l.map(({s:e,p:t})=>{if(!t||null===t.v)return Z;const r=a.dotY?a.dotY(e,t):o.y(t.v);if(null===r)return Z;const n=r/hi;return n>=0&&n<=1?R`<span
        class="hover-dot"
        style="left:${fd(o.x(t.t)/ui)};top:${fd(n)};background:${e.color}"
      ></span>`:Z})}
    <div class="tooltip ${s}" style=${s.startsWith("pin")?"":`left:${fd(i)}`}>
      <div class="tooltip-time">${a.heading?a.heading(r):bl(r,e.hass)}</div>
      ${l.map(({s:t,p:o})=>R`<div class="tooltip-row">
            <span class="swatch" style="background:${t.color}"></span>
            <span class="tooltip-name">${t.entity.name}</span>
            <span class="tooltip-value">${a.text?a.text(t,o):function(e,t,o){return e&&null!==e.v?Kt(Gt(go(t.entity,e.v),t.entity.decimals,o.hass),t.entity.unit):"—"}(o,t,e)}</span>
          </div>`)}
      ${a.footer?a.footer(l):Z} ${a.after??Z}
    </div>
  </div>`}const _d=a`
  .plot-area.hoverable {
    /* A finger dragging sideways scrubs the chart; up and down still scrolls the page. */
    touch-action: pan-y;
    cursor: crosshair;
  }
  .hover-layer {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 1;
  }
  .crosshair {
    position: absolute;
    top: 0;
    bottom: 0;
    border-left: 1px solid var(--secondary-text-color);
    opacity: 0.6;
  }
  .hover-dot {
    position: absolute;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    border: 2px solid var(--card-background-color, #fff);
    transform: translate(-50%, -50%);
  }
  .tooltip {
    position: absolute;
    top: 0;
    min-width: 0;
    max-width: 220px;
    padding: 6px 8px;
    border-radius: 8px;
    font-size: 12px;
    line-height: 1.4;
    color: var(--primary-text-color);
    background: var(--card-background-color, #fff);
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  }
  .tooltip.right {
    transform: translateX(10px);
  }
  .tooltip.left {
    transform: translateX(calc(-100% - 10px));
  }
  .tooltip.pin-left {
    left: 0;
  }
  .tooltip.pin-right {
    right: 0;
  }
  .tooltip-time {
    color: var(--secondary-text-color);
    margin-bottom: 2px;
    white-space: nowrap;
  }
  .tooltip-row {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .tooltip-row .swatch {
    width: 8px;
    height: 8px;
  }
  .tooltip-name {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--secondary-text-color);
  }
  .tooltip-value {
    font-weight: 500;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
  .tooltip-total {
    margin-top: 2px;
    padding-top: 2px;
    border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
  }
  .tooltip-total .swatch {
    background: none;
  }
`,bd=[{name:"keyboard_nav",path:["keyboard_nav"],default:!0}],xd=[{name:"keyboard_nav",selector:{boolean:{}}}];function wd(e){if(void 0!==e.keyboard_nav&&"boolean"!=typeof e.keyboard_nav)throw new Error('"keyboard_nav" must be true or false')}function $d(e){return e.filter(e=>null!==e.v)}function kd(e,t){const o=$d(e),r=ad(o,t);return r<0?void 0:o[r]}function Md(e,t,o){const r=e.filter(e=>e.points.some(e=>null!==e.v));if(0===r.length)return;let n=t?r.findIndex(e=>e.index===t.series):-1;if(n<0||!t){const e=$d(r[0].points),t="first"===o?e[0]:e[e.length-1];return{series:r[0].index,t:t.t}}if("up"===o||"down"===o){n=Math.min(r.length-1,Math.max(0,n+("down"===o?1:-1)));const e=kd(r[n].points,t.t);return{series:r[n].index,t:e.t}}const a=$d(r[n].points);if("first"===o)return{series:r[n].index,t:a[0].t};if("last"===o)return{series:r[n].index,t:a[a.length-1].t};const i=ad(a,t.t),s="back"===o||"on"===o?(l=a.length,Math.max(1,Math.round(l/10))):1;var l;const c=Math.min(a.length-1,Math.max(0,i+("next"===o||"on"===o?s:-s)));return{series:r[n].index,t:a[c].t}}const zd=new WeakMap;function Ed(e){zd.delete(e)}const Sd=e=>Math.round(1e4*e)/100+"%";function Ad(e,t,o,r){const n=r.text?r.text(t,o):null===o.v?"—":Kt(Gt(go(t.entity,o.v),t.entity.decimals,e.hass),t.entity.unit);return Ye(e.hass,"keyboard_nav_point",{name:t.entity.name,time:r.heading?r.heading(o.t):bl(o.t,e.hass),value:n})}function jd(e,t,o,r,n,a={}){if(!1===e.raw.keyboard_nav)return{layer:Z};const i=e.host,s=o.x(r.end)>=o.x(r.start)?1:-1,l=zd.get(i),c=l&&cd(i)===l.t?t.find(e=>e.index===l.series):void 0,d=c?kd(c.points,l.t):void 0;let u=Z;if(c&&d&&null!==d.v){const e=a.position?a.position(c,d):[o.x(d.t),a.dotY?a.dotY(c,d):o.y(d.v)],[t,r]=e??[NaN,NaN];null!==t&&null!==r&&t>=0&&t<=ui&&r>=0&&r<=hi&&(u=R`<span
        class="key-point"
        style="left:${Sd(t/ui)};top:${Sd(r/hi)};background:${c.color}"
      ></span>`)}return{keys:{label:Ye(e.hass,"keyboard_nav_label",{chart:n}),keydown:o=>{if(o.target!==o.currentTarget||o.altKey||o.ctrlKey||o.metaKey)return;const n=zd.get(i);if("Escape"===o.key){if(!n)return;return o.preventDefault(),o.stopPropagation(),zd.delete(i),void(cd(i)===n.t?dd(e,void 0):e.requestUpdate())}if("Enter"===o.key){const e=n&&t.find(e=>e.index===n.series);if(!e||e.entity.config.statistic)return;return o.preventDefault(),void i.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:e.entity.entityId}}))}const a=function(e,t=1){switch(e){case"ArrowRight":return 1===t?"next":"prev";case"ArrowLeft":return 1===t?"prev":"next";case"ArrowUp":return"up";case"ArrowDown":return"down";case"PageUp":return"back";case"PageDown":return"on";case"Home":return"first";case"End":return"last";default:return}}(o.key,s);if(!a)return;o.preventDefault();const l=cd(i),c=n&&void 0!==l?{...n,t:l}:n,d=t.map(e=>({index:e.index,points:e.points.filter(e=>e.t>=r.start&&e.t<=r.end)})),u=Md(d,c,a);u&&(zd.set(i,u),cd(i)===u.t?e.requestUpdate():dd(e,u.t))},blur:()=>{const t=zd.get(i);t&&(zd.delete(i),cd(i)===t.t?dd(e,void 0):e.requestUpdate())}},layer:R`${u}
      <span class="key-live" role="status" aria-live="polite">${c&&d?Ad(e,c,d,a):""}</span>`}}const Cd=a`
  .plot-area[tabindex]:focus {
    outline: none;
  }
  .plot-area[tabindex]:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
    border-radius: 2px;
  }
  .key-point {
    position: absolute;
    z-index: 2;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
    box-shadow:
      0 0 0 2px var(--card-background-color, #fff),
      0 0 0 4px var(--primary-color);
  }
  .key-live {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
`;function Nd(e,t){const o=e.filter(e=>e.hidden&&e.hidden.length>0).map(e=>{const o=di(ac(e.hidden,500)).map(o=>ci(o.map(e=>[t.x(e.t),t.y(e.v)]),e.curve)).join("");return q`<path class="ghost" data-series=${e.index} d=${o} fill="none"></path>`});return o.length?q`<g class="ghosts" aria-hidden="true">${o}</g>`:Z}function Ld(e,t){const o=t.states[e.entity],r=String(o?.attributes?.friendly_name??e.entity),n=e=>Gt(e,(e=>Math.min(3,(String(e).split(".")[1]??"").length))(e),t),a=[];if(e.state){const n=[e.state].flat().map(e=>o?t.formatEntityState?.({...o,state:e},e)??e:e);a.push(`${r}: ${n.join(" / ")}`)}return void 0!==e.above&&void 0!==e.below?a.push(`${n(e.above)} < ${r} < ${n(e.below)}`):void 0!==e.above?a.push(`${r} > ${n(e.above)}`):void 0!==e.below&&a.push(`${r} < ${n(e.below)}`),a.join(", ")}function Fd(e,t,o,r,n=Z,a=Date.now()){const i={below:n,wrapClasses:"",wrapStyle:""};if(!0!==e.raw.when_strip||!t.conditions)return i;const s=[];for(const d of t.series){const t=Fa(d.entity.config,e.raw);t&&!s.some(e=>Ta(e.c,t))&&s.push({c:t,color:d.color})}if(0===s.length)return i;const l=s.map(({c:n,color:i})=>{const s=function(e,t,o){const r=[],n=Math.min(t.end,o);return e.forEach((o,a)=>{if(!o.ok)return;const i=Math.max(t.start,o.t),s=Math.min(n,a+1<e.length?e[a+1].t:n);s>i&&r.push([i,s])}),r}(Pa(n,t.conditions.states.get(n.entity)??[]),o,a),l=Ld(n,e.hass),c=s.map(([e,t])=>{const o=r.x(e);return q`<rect x=${o} y="0" width=${Math.max(0,r.x(t)-o)} height="1" fill=${i}></rect>`});return R`<div
      class="cond-row"
      role="img"
      aria-label=${Ye(e.hass,"when_strip_label",{condition:l})}
    >
      <svg viewBox="0 0 ${ui} 1" preserveAspectRatio="none" aria-hidden="true">${c}</svg>
      <span class="cond-label" aria-hidden="true">${l}</span>
    </div>`}),c=6+12*s.length+3*(s.length-1);return{below:R`<div class="cond-below">
      <div class="cond-strip">${l}</div>
      ${n}
    </div>`,wrapClasses:"has-strip "+(n===Z?"":"strip-overview"),wrapStyle:`--cd-strip:${c}px`}}const Td=a`
  .plot .ghost {
    stroke: var(--secondary-text-color, #727272);
    stroke-width: 1px;
    stroke-opacity: 0.45;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .plot-wrap.has-strip {
    grid-template-rows: minmax(0, 1fr) auto auto;
  }
  /* The strip adds its own height, so the plot keeps its size. */
  .frame .plot-wrap.has-strip.has-overview {
    height: calc(180px + var(--cd-strip));
  }
  .frame.compact .plot-wrap.has-strip.has-overview {
    height: calc(110px + var(--cd-strip));
  }
  .frame .plot-wrap.has-strip.strip-overview.has-overview {
    height: calc(220px + var(--cd-strip));
  }
  .frame.compact .plot-wrap.has-strip.strip-overview.has-overview {
    height: calc(140px + var(--cd-strip));
  }
  .cond-below {
    grid-column: 2;
    grid-row: 3;
    min-width: 0;
  }
  .cond-strip {
    display: flex;
    flex-direction: column;
    gap: 3px;
    margin-top: 6px;
  }
  .cond-row {
    position: relative;
    height: 12px;
    border-radius: 3px;
    overflow: hidden;
    background: color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
  }
  .cond-row svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
  .cond-row rect {
    opacity: 0.5;
  }
  .cond-label {
    position: absolute;
    left: 4px;
    top: 0;
    max-width: calc(100% - 8px);
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 9px;
    line-height: 12px;
    color: var(--primary-text-color, #212121);
    white-space: nowrap;
    pointer-events: none;
    text-shadow:
      0 0 2px var(--card-background-color, #fff),
      0 0 2px var(--card-background-color, #fff);
  }
`,Od=["none","history"],Pd={s:1e3,min:6e4,h:36e5,d:864e5},Dd=/^\s*(\d+(?:\.\d+)?)\s*(s|min|h|d)\s*$/;function Ud(e){if("string"!=typeof e)return;const t=Dd.exec(e);if(!t)return;const o=Number(t[1])*Pd[t[2]];return o>0&&o<=26784e5?o:void 0}function Id(e){const t=e.point_action;if(void 0===t)return;if("object"!=typeof t||null===t||Array.isArray(t))throw new Error('"point_action" must be an object like { action: history, window: 2h }');const{action:o,window:r}=t;if(void 0!==o&&!Od.includes(o))throw new Error(`"point_action.action" must be one of: ${Od.join(", ")}`);if(void 0!==r&&void 0===Ud(r))throw new Error('"point_action.window" must be a duration like 30min, 2h or 1d (at most 31d)')}function Hd(e){const t=e.point_action;if("history"===t?.action)return Ud(t.window??"2h")??Ud("2h")}function Wd(e,t,o,r){if(void 0!==o?.end&&o.end>o.t)return{start:o.t,end:Math.min(o.end,r)};let n=e-t/2,a=e+t/2;return a>r&&(n-=a-r,a=r),{start:n,end:a}}function Rd(e,t){const o=e=>encodeURIComponent(new Date(e).toISOString());return`/history?entity_id=${e.map(encodeURIComponent).join(",")}&start_date=${o(t.start)}&end_date=${o(t.end)}`}function qd(e,t,o,r=Date.now(),n){const a=function(e){const t=e.map(e=>e.entity.entityId).filter(e=>/^[a-z0-9_]+\.[a-z0-9_]+$/i.test(e));return[...new Set(t)]}(e);if(0===a.length)return;const i=n?.(t);if(i)return Rd(a,Wd(i.start,o,{t:i.start,end:i.end},r));let s;for(const l of e){const e=ad(l.points,t);if(e>=0&&l.points[e].t===t){s=l.points[e];break}}return Rd(a,Wd(t,o,s,r))}function Bd(e,t){e.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,detail:{config:{tap_action:{action:"navigate",navigation_path:t}},action:"tap"}}))}function Zd(e,t,o,r){const n=Hd(e.raw);if(void 0===n||void 0===o)return Z;const a=qd(t,o,n,Date.now(),r);return a?R`<a
    class="tooltip-history"
    href=${a}
    @pointerdown=${e=>e.stopPropagation()}
    @click=${t=>{t.preventDefault(),t.stopPropagation(),Bd(e.host,a)}}
    >${Ye(e.hass,"history_open")}</a
  >`:Z}const Vd=new WeakMap;function Gd(e,t,o,r=!1,n){const a=Hd(e.raw);if(void 0===a)return;const i=hd(e.raw);return{down(t){const o=Vd.get(e.host);void 0!==o?.timer&&clearTimeout(o.timer),Vd.set(e.host,{x:t.clientX,y:t.clientY,type:t.pointerType||"mouse"})},click(s){const l=Vd.get(e.host);if(!l)return;if(s.target?.closest?.('.entity, a, button, [role="button"], .header-over'))return;if(Math.hypot(s.clientX-l.x,s.clientY-l.y)>6)return;if("mouse"!==l.type&&i)return;const c=s.currentTarget.getBoundingClientRect(),d=c.width>0?Math.min(1,Math.max(0,(s.clientX-c.left)/c.width)):0,u=id(o.map(e=>e.points),t.start+d*(t.end-t.start));if(void 0===u)return;const h=qd(o,u,a,Date.now(),n);if(!h)return;const p=s.currentTarget;r?s.detail>1||(l.timer=setTimeout(()=>{l.timer=void 0,Bd(p,h)},250)):Bd(p,h)}}}const Yd=a`
  .tooltip-history {
    display: block;
    margin-top: 4px;
    padding-top: 4px;
    border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
    color: var(--primary-color);
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
    pointer-events: auto;
    cursor: pointer;
  }
  .tooltip-history:hover,
  .tooltip-history:focus-visible {
    text-decoration: underline;
  }
  .plot-area.opens-history,
  .plot-area.hoverable.opens-history {
    cursor: pointer;
  }
`,Xd=["all","last","minmax","ends"],Kd=["auto","above","below","center"];function Jd(e){const t=e;if(!0===t.labels)return{show:t.labels_show??"all",position:t.labels_position??"auto",hideOverlap:!0!==t.labels_overlap}}function Qd(e,t){const o=e.map((e,t)=>null===e.v?-1:t).filter(e=>e>=0);if(0===o.length)return[];const r=o[o.length-1],n=o[0];let a=n,i=n;for(const l of o)e[l].v>e[a].v&&(a=l),e[l].v<e[i].v&&(i=l);const s="last"===t?[r]:"ends"===t?[r,n]:"minmax"===t?[a,i]:[r,a,i,...o];return[...new Set(s)]}function eu(e,t){const o=e[t].v,r=[e[t-1]?.v??null,e[t+1]?.v??null].filter(e=>null!==e);if(0===r.length)return"above";const n=r.reduce((e,t)=>e+t,0)/r.length;return o<n?"below":"above"}function tu(e,t){const o=e.x-e.width/2,r="above"===t?e.y-6-14:"below"===t?e.y+6:e.y-7;return[o,r,o+e.width,r+14]}const ou=(e,t)=>e[0]<t[2]&&t[0]<e[2]&&e[1]<t[3]&&t[1]<e[3];function ru(e){return Math.ceil(6*e.length)+6}const nu=e=>Math.round(1e4*e)/100+"%";function au(e,t,o,r){const n=[],a=[];for(const c of e){const e=o.skip?c.points.map(e=>o.skip(e)?{...e,v:null}:e):c.points;!t.hideOverlap&&"all"===t.show&&e.filter(e=>null!==e.v).length>40||Qd(e,t.show).forEach((i,s)=>{const l=e[i],[d,u]=o.at(l);if(!(d>=0&&d<=1&&u>=0&&u<=1))return;const h=Gt(l.v,c.decimals,r),p="auto"===t.position?eu(e,i):t.position,m="above"===p?"below":"above",f={x:d*o.width,y:u*o.height,width:ru(h),sides:"center"===p?["center"]:[p,m],text:h,color:c.color,fx:d,fy:u};(s<3&&"all"===t.show?n:"all"===t.show?a:n).push(f)})}const i=[...n,...a].slice(0,600),s=function(e,t,o){const r=[];return e.map(e=>{for(const n of e.sides){const a="auto"===n?"above":n,i=tu(e,a);if(!o)return{side:a,box:i};if(!(i[1]<-2||i[3]>t+2||r.some(e=>ou(e,i))))return r.push(i),{side:a,box:i}}})}(i,o.height,t.hideOverlap),l=i.map((e,t)=>({b:e,p:s[t]})).filter(e=>void 0!==e.p);return 0===l.length?Z:(l.sort((e,t)=>e.b.fx-t.b.fx),R`<div class="point-labels">
    ${l.map(({b:e,p:t})=>R`<span
          class="point-label ${t.side} ${function(e,t,o){return e-t/2<0?"start":e+t/2>o?"end":""}(e.fx*o.width,e.width,o.width)}"
          style="left:${nu(e.fx)};top:${nu(e.fy)};--cd-label:${e.color}"
          >${e.text}</span
        >`)}
  </div>`)}const iu=a`
  .point-labels {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .point-label {
    position: absolute;
    transform: translate(-50%, calc(-100% - 6px));
    font-size: 10px;
    line-height: 1;
    padding: 2px 3px;
    border-radius: 3px;
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--card-background-color, #fff) 80%, transparent);
    box-shadow: inset 0 -1.5px 0 color-mix(in srgb, var(--cd-label, transparent) 70%, transparent);
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
  .point-label.below {
    transform: translate(-50%, 6px);
  }
  .point-label.center {
    transform: translate(-50%, -50%);
  }
  .point-label.start {
    --cd-label-x: -4px;
  }
  .point-label.end {
    --cd-label-x: calc(-100% + 4px);
  }
  .point-label.start,
  .point-label.end {
    transform: translate(var(--cd-label-x), calc(-100% - 6px));
  }
  .point-label.start.below,
  .point-label.end.below {
    transform: translate(var(--cd-label-x), 6px);
  }
  .point-label.start.center,
  .point-label.end.center {
    transform: translate(var(--cd-label-x), -50%);
  }
`,su=["none","line","figure"],lu=!1,cu=!1,du="none";function uu(e){const t=e.extremes??{};return{min:t.min??lu,max:t.max??cu,average:t.average??du}}function hu(e){return e.min||e.max||"none"!==e.average}const pu=18,mu=e=>Math.ceil(6.2*e.length)+12,fu=(e,t)=>e.l<t.r&&t.l<e.r&&e.t<t.b&&t.t<e.b;function gu(e,t,o,r){const n=mu(e.text),a=e.x*o,i=e.y*r,s="start"===t.align?0:"end"===t.align?o-n:a-n/2,l=8+20*t.tier,c="above"===t.side?i-l-pu:i+l;return{l:s,r:s+n,t:c,b:c+pu}}function yu(e,t,o,r=[]){const n=e.filter(e=>e.dot).map(e=>({l:e.x*t-6,r:e.x*t+6,t:e.y*o-6,b:e.y*o+6})),a=[...r,...n];return e.map(e=>{const r=mu(e.text),n=e.x*t,i=n-r/2<0?"start":n+r/2>t?"end":"center",s=(r,n=0)=>gu(e,{side:r,align:i,tier:n},t,o),l=e=>e.t>=0&&e.b<=o,c="above"===e.prefer?"below":"above",d=[{side:e.prefer,tier:0},{side:c,tier:0},{side:e.prefer,tier:1},{side:c,tier:1}],u=d.find(e=>(e=>l(e)&&!a.some(t=>fu(t,e)))(s(e.side,e.tier)))??d.find(e=>0===e.tier&&l(s(e.side)))??d[0];a.push(s(u.side,u.tier));const h=u.side,p=u.tier;return{side:h,align:i,tier:p}})}function vu(e,t,o,r){if("day"===r?.unit||"week"===r?.unit||"month"===r?.unit){const t="month"===r.unit?{month:"short",year:"numeric"}:{weekday:"short",day:"numeric",month:"short"};try{return new Intl.DateTimeFormat(o?.locale?.language??"en",{...t,timeZone:fl(o)}).format(e)}catch{return new Intl.DateTimeFormat("en",t).format(e)}}return t.end-t.start>864e5?bl(e,o):_l(e,o)}const _u=e=>Math.round(1e4*e)/100+"%";function bu(e){const{ctx:t,scales:o,width:r,height:n}=e,a=uu(t.raw);if(!hu(a))return{lines:Z,overlay:Z};const i=e.series.filter(e=>!1!==e.entity.config.extremes).map(t=>{const{min:o,max:r}=function(e){let t,o;for(const r of e)null===r.v||r.carried||((!t||r.v<t.v)&&(t=r),(!o||r.v>o.v)&&(o=r));return{min:t,max:o}}(t.points),n="none"===a.average?void 0:function(e,t,o=1/0){const r=e.filter(e=>null!==e.v&&!(e.carried&&!t));if(0!==r.length){if(t){let t=0,r=0;for(let n=0;n<e.length;n++){const a=e[n];if(null===a.v)continue;const i=n+1<e.length?e[n+1].t:a.t,s=Math.max(0,Math.min(i,o)-a.t);t+=a.v*s,r+=s}if(r>0)return t/r}return r.reduce((e,t)=>e+t.v,0)/r.length}}(t.points,e.timeWeighted,e.until);return{s:t,min:a.min?o:void 0,max:a.max?r:void 0,average:n}}),s=(e,o)=>Kt(Gt(e,o.entity.decimals,t.hass),o.entity.unit),l=e=>Ye(t.hass,e),c=e=>e>=0&&e<=1,d=[];for(const f of i){for(const r of["max","min"]){const n=f[r];if(!n)continue;const a=o.y(n.v)/hi;if(!c(a))continue;const i=l("max"===r?"extremes_high":"extremes_low");d.push({s:f.s,kind:r,spec:{x:o.x(n.t)/ui,y:a,text:`${i} ${s(n.v,f.s)} · ${vu(n.t,e.range,t.hass,e.group)}`,prefer:"max"===r?"above":"below",dot:!0}})}if("line"===a.average&&void 0!==f.average){const e=o.y(f.average)/hi;c(e)&&d.push({s:f.s,kind:"average",spec:{x:1,y:e,text:`${l("extremes_average")} ${s(f.average,f.s)}`,prefer:"above"}})}}const u=yu(d.map(e=>e.spec),r,n,e.obstacles),h="line"===a.average?q`<g class="average-lines">${i.map(e=>{if(void 0===e.average)return Z;const t=o.y(e.average);return q`<line class="average-line" x1="0" x2=${ui} y1=${t} y2=${t} stroke=${e.s.color}></line>`})}</g>`:Z,p="figure"===a.average&&i.some(e=>void 0!==e.average)?R`<div class="extreme-figures">
          ${i.map(t=>void 0===t.average?Z:R`<div class="extreme-figure">
                  ${e.series.length>1?R`<span class="swatch" style="background:${t.s.color}"></span>`:Z}
                  <span>${l("extremes_average")} ${s(t.average,t.s)}</span>
                </div>`)}
        </div>`:Z,m=R`<div class="extremes-layer">
    ${d.map((e,t)=>{const{side:o,align:r,tier:n}=u[t],{x:a,y:i,text:s}=e.spec,l="start"===r?"left:0":"end"===r?"right:0":`left:${_u(a)}`;return R`<span
        class="extreme-label ${e.kind} ${o} ${r} ${n?"far":""}"
        style="${l};top:${_u(i)};--series:${e.s.color}"
        >${s}</span
      >`})}
    ${d.map(e=>e.spec.dot?R`<span
            class="extreme-dot ${e.kind}"
            style="left:${_u(e.spec.x)};top:${_u(e.spec.y)};border-color:${e.s.color}"
          ></span>`:Z)}
    ${p}
  </div>`;return{lines:h,overlay:m}}const xu=a`
  .plot .average-line {
    stroke-width: 1.5;
    stroke-dasharray: 6 5;
    opacity: 0.75;
  }
  .extremes-layer {
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0;
    transition: opacity var(--cd-duration) var(--cd-easing);
  }
  :host([ready]) .extremes-layer {
    opacity: 1;
  }
  .extreme-dot {
    position: absolute;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    border: 2.5px solid;
    background: var(--card-background-color, #fff);
    transform: translate(-50%, -50%);
  }
  .extreme-label {
    position: absolute;
    height: ${pu}px;
    box-sizing: border-box;
    padding: 0 6px;
    border-radius: 9px;
    font-size: 11px;
    line-height: ${pu}px;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--series) 16%, var(--card-background-color, #fff));
  }
  .extreme-label.above {
    --dy: calc(-100% - ${8}px);
  }
  .extreme-label.below {
    --dy: ${8}px;
  }
  .extreme-label.above.far {
    --dy: calc(-200% - ${10}px);
  }
  .extreme-label.below.far {
    --dy: calc(100% + ${10}px);
  }
  .extreme-label {
    transform: translateY(var(--dy));
  }
  .extreme-label.center {
    transform: translate(-50%, var(--dy));
  }
  .extreme-label.average {
    color: var(--secondary-text-color);
    background: color-mix(in srgb, var(--card-background-color, #fff) 80%, transparent);
  }
  .extreme-figures {
    position: absolute;
    top: 2px;
    right: 4px;
    padding: 2px 6px;
    border-radius: 6px;
    font-size: 12px;
    color: var(--secondary-text-color);
    background: color-mix(in srgb, var(--card-background-color, #fff) 75%, transparent);
    font-variant-numeric: tabular-nums;
  }
  .extreme-figure {
    display: flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
  }
  .extreme-figure .swatch {
    width: 8px;
    height: 8px;
  }
`,wu=[{name:"extremes_max",path:["extremes","max"],default:cu},{name:"extremes_min",path:["extremes","min"],default:lu},{name:"extremes_average",path:["extremes","average"],default:du}];const $u={name:"extremes",path:["extremes"],default:!0},ku=new Map;function Mu(e,t){const o=Ge(t);let r=ku.get(o);return r&&r[0]===e[0]||(r=[...e,{name:"extremes",selector:{boolean:{}}}],ku.set(o,r)),r}const zu=new WeakMap;function Eu(e){let t=zu.get(e);return t||(t=[...e,$u],zu.set(e,t)),t}const Su=["hourly","daily","twice_daily"],Au=["datetime","period_start","start","starts_at","startsAt","time","from","date"],ju=["value","pv_estimate","watts","price","total","temperature","native_temperature"],Cu=e=>"string"==typeof e&&/^[a-z_]+\.[a-z0-9_]+$/.test(e.trim()),Nu=e=>void 0===e||"string"==typeof e;function Lu(e){const t=e.forecast;if("object"==typeof t&&null!==t&&Cu(t.entity))return{...t,entity:t.entity.trim()}}function Fu(e){const t=new Set;for(const o of e.entities??[]){if("object"!=typeof o)continue;const e=Lu(o);e&&t.add(e.entity)}return[...t]}function Tu(e){if("number"==typeof e)return e<1e11?1e3*e:e;if("string"==typeof e){const t=e.trim();return/^\d+(\.\d+)?$/.test(t)?Tu(Number(t)):Date.parse(t)}return e instanceof Date?e.getTime():NaN}const Ou=(e,t)=>t.find(t=>void 0!==e[t]);function Pu(e,t,o,r=1){const n=[],a=(e,t)=>{if(!Number.isFinite(e))return;const o=Rr(t);n.push({t:e,v:null===o?null:o*r})};if(Array.isArray(e)){for(const i of e)if(Array.isArray(i))a(Tu(i[0]),i[1]);else if("object"==typeof i&&null!==i){const e=i,r=o??Ou(e,Au),n=t??Ou(e,ju);if(void 0===r)continue;a(Tu(e[r]),void 0===n?void 0:e[n])}}else if("object"==typeof e&&null!==e)for(const[i,s]of Object.entries(e))a(Tu(i),s);return n.sort((e,t)=>e.t-t.t),n.filter((e,t)=>t+1>=n.length||n[t+1].t!==e.t)}function Du(e,t,o){const r=[],n=function(e,t){for(let o=1;o<e.length;o++){const r=e[o-1],n=e[o];if(!(n.t<t))return r.t>t||null===r.v||null===n.v?null:n.t===r.t?n.v:r.v+(n.v-r.v)*(t-r.t)/(n.t-r.t)}return null}(e,t);null!==n&&r.push({t:t,v:n});for(const a of e)if(!(a.t<t||a.t===t&&null!==n)&&(r.push(a),a.t>=o))break;return r}const Uu=new WeakMap;function Iu(e,t){const o=Uu.get(e);if(o)for(const[r,n]of o)t.has(r)||(n.closed=!0,n.unsubscribe?.then(e=>e?.()),o.delete(r))}function Hu(e,t){const o=e.hass.states[t.entity];if(t.attribute)return o?.attributes?.[t.attribute];if(t.entity.startsWith("weather.")){const r=o?.attributes?.forecast;return Array.isArray(r)?r:function(e,t,o,r,n){let a=Uu.get(e);a||(a=new Map,Uu.set(e,a));const i=`${o}|${r}`;let s=a.get(i);if(!s){const e=t.connection,l={closed:!1};s=l,a.set(i,l);const c=e?.subscribeMessage?.(e=>{l.closed||(l.items=Array.isArray(e?.forecast)?e.forecast:[],n())},{type:"weather/subscribe_forecast",entity_id:o,forecast_type:r});l.unsubscribe=c?.then(e=>e,()=>{})}return s.items}(e.host,e.hass,t.entity,t.type??"hourly",e.requestUpdate)}return o?.attributes?.forecast}function Wu(e,t,o=Date.now()){const r=new Set,n=[];for(const c of t.series){const t=Lu(c.entity.config);if(!t)continue;!t.attribute&&t.entity.startsWith("weather.")&&r.add(`${t.entity}|${t.type??"hourly"}`);const o=t.value_key??(t.entity.startsWith("weather.")?"temperature":void 0),a=Ga(Pu(Hu(e,t),o,t.time_key,t.multiply??1),c.entity.conversion);a.length>0&&n.push({s:c,points:a})}if(Iu(e.host,r),0===n.length)return{frame:t,series:[]};const a=Math.max(...n.map(e=>e.points[e.points.length-1].t)),i=function(e,t,o,r,n){return!t||void 0===r||e.end<o-1e3||e.end>o+1e3?e.end:Math.max(e.end,Math.min(r,o+n))}(t.range,t.live,o,a,function(e){const t=e.forecast_hours;return 36e5*("number"==typeof t&&t>0?t:24)}(e.raw)),s=i===t.range.end?t.range:{...t.range,end:i},l=n.map(({s:e,points:t})=>({...e,points:Du(t,o,s.end),dash:!0})).filter(e=>e.points.some(e=>null!==e.v));return{frame:s===t.range?t:{...t,range:s},series:l}}function Ru(e,t){return 0===e.length?Z:q`<g class="forecasts">${e.map(e=>{const o=di(ac(e.points,500)).map(o=>ci(o.map(e=>[t.x(e.t),t.y(e.v)]),e.curve)).join("");return q`<path class="forecast-line" data-series=${e.index} d=${o} fill="none" stroke=${e.color}></path>`})}</g>`}function qu(e,t,o){return t.map(t=>({...t,entity:{...t.entity,name:Ye(e.hass,"forecast_series",{name:t.entity.name})},points:t.points[0]&&t.points[0].t>o?[{t:o,v:null},...t.points]:t.points}))}function Bu(e,t,o){const r=Math.min(...t.map(e=>e.points[0]?.t??1/0));if(!Number.isFinite(r))return Z;const n=o.x(r)/ui;return n>=0&&n<.97?R`<span class="forecast-label ${n>.8?"end":""}" style="left:${(e=>Math.round(1e4*e)/100+"%")(n)}"
    >${Ye(e.hass,"forecast_label")}</span
  >`:Z}const Zu=a`
  .plot .forecast-line {
    stroke-width: 2;
    stroke-dasharray: 6 5;
    stroke-linecap: round;
    stroke-linejoin: round;
    opacity: 0.85;
  }
  .forecast-label {
    position: absolute;
    top: 0;
    transform: translateX(4px);
    font-size: 10px;
    line-height: 1.2;
    padding: 1px 4px;
    border-radius: 3px;
    pointer-events: none;
    white-space: nowrap;
    color: var(--secondary-text-color);
    background: color-mix(in srgb, var(--card-background-color, #fff) 82%, transparent);
    border-left: 1px dashed var(--secondary-text-color);
  }
  .forecast-label.end {
    transform: translateX(calc(-100% - 4px));
    border-left: none;
    border-right: 1px dashed var(--secondary-text-color);
  }
`,Vu=[{name:"forecast_entity",path:["forecast","entity"]},{name:"forecast_attribute",path:["forecast","attribute"]},{name:"forecast_value_key",path:["forecast","value_key"]},{name:"forecast_time_key",path:["forecast","time_key"]},{name:"forecast_type",path:["forecast","type"]},{name:"forecast_multiply",path:["forecast","multiply"]}],Gu=[{name:"forecast_hours",path:["forecast_hours"],default:24}],Yu=[{name:"forecast_hours",selector:{number:{min:1,max:336,mode:"box",unit_of_measurement:"h"}}}],Xu=e=>e&&Fu(e).length>0?"forecast":"";function Ku(e){return Xu(e)?Yu:[]}const Ju=new Map,Qu=new WeakMap;const eh=1/12,th={s:1e3,min:6e4,h:36e5,d:864e5,w:6048e5},oh=/^(\d+(?:\.\d+)?)\s*(s|min|h|d|w)$/;function rh(e){if("number"==typeof e)return Number.isFinite(e)&&e>0?6e4*e:void 0;if("string"!=typeof e)return;const t=oh.exec(e.trim());if(!t)return;const o=Number(t[1])*th[t[2]];return o>0?o:void 0}const nh=1.4826;function ah(e){const t=e.length>>1;return e.length%2?e[t]:(e[t-1]+e[t])/2}function ih(e,t){const o=e.map(()=>null),r=[],n=[];e.forEach((e,t)=>{null===e.v||e.carried||(r.push(t),n.push(e))});const a=function(e){if(e.length<3)return 0;const t=e.slice(1).map((t,o)=>t.v-e[o].v);t.sort((e,t)=>e-t);const o=ah(t),r=t.map(e=>Math.abs(e-o)).sort((e,t)=>e-t);return nh*ah(r)/Math.SQRT2}(n),i=t/2;let s=0,l=0;return n.forEach((e,t)=>{for(;l<n.length&&n[l].t<=e.t+i;)l++;for(;n[s].t<e.t-i;)s++;const c=l-s-1;if(c<5||t-s<2||l-1-t<2)return;const d=Math.max(1,Math.ceil(c/401)),u=[];for(let o=s;o<l;o+=d)o!==t&&u.push(n[o].v);u.sort((e,t)=>e-t);const h=ah(u),p=u.map(e=>Math.abs(e-h)).sort((e,t)=>e-t),m=nh*ah(p)||p.reduce((e,t)=>e+t,0)/p.length*1.2533,f=Math.max(m,a),g=e.v-h,y=f<1e-9*Math.max(1,Math.abs(h)),v=y?Math.abs(g)<1e-9*Math.max(1,Math.abs(h))?0:Math.sign(g)*(1/0):g/f;o[r[t]]={t:e.t,v:e.v,mid:h,sd:y?0:f,z:v}}),o}function sh(e,t){return e.filter(e=>null!==e&&Math.abs(e.z)>t).sort((e,t)=>Math.abs(t.z)-Math.abs(e.z))}function lh(e,t){const o=e<0?"−":"+";if(Math.abs(e)>10){return Ye(t,e<0?"anomaly_beyond_low":"anomaly_beyond_high",{limit:`${o}${Gt(10,0,t)}σ`})}return`${o}${Gt(Math.abs(e),1,t)}σ`}function ch(e,t,o,r){const n=e=>Math.round(10*e)/10;let a="",i=[];const s=()=>{if(i.length>=2){const e=i.map((e,a)=>`${a?"L":"M"}${n(o(e.t))},${n(r(e.mid+t*e.sd))}`).join(""),s=[...i].reverse().map(e=>`L${n(o(e.t))},${n(r(e.mid-t*e.sd))}`).join("");a+=`${e}${s}Z`}i=[]};for(const l of e)null===l?s():i.push(l);return s(),a}function dh(e,t){if(e.length<=t)return e;const o=Math.ceil(e.length/t);return e.filter((t,r)=>r%o===0||r===e.length-1)}const uh=e=>Math.round(1e4*e)/100+"%";function hh(e){const{ctx:t,scales:o}=e,r=function(e){const t=e;if(!0===t.anomalies)return{window:rh(t.anomalies_window),sigma:t.anomalies_sigma??3,color:t.anomalies_color??"red",band:!1!==t.anomalies_band}}(t.raw);if(!r)return{behind:Z,overlay:Z};const n=r.window??Math.max(6e4,(e.range.end-e.range.start)*eh),a=Le(r.color),i=[],s=[];for(const h of e.series){const e=ih(h.points,n);if(r.band){const t=ch(dh(e,600),r.sigma,o.x,o.y);t&&i.push(q`<path class="anomaly-band" d=${t} fill=${h.color}></path>`)}for(const t of sh(e,r.sigma).slice(0,200)){const e=o.x(t.t)/ui,r=o.y(t.v)/hi;e>=0&&e<=1&&r>=0&&r<=1&&s.push({s:h,a:t,x:e,y:r})}}if(0===i.length&&0===s.length)return{behind:Z,overlay:Z};s.sort((e,t)=>Math.abs(t.a.z)-Math.abs(e.a.z));const l=s.map(e=>lh(e.a.z,t.hass)),c=function(e,t,o,r,n=[],a=3){const i=e.map((e,t)=>t).sort((t,o)=>Math.abs(e[o].z)-Math.abs(e[t].z)),s=e.map(e=>({l:e.x*o-6,r:e.x*o+6,t:e.y*r-6,b:e.y*r+6})),l=[],c=[...n],d=[];for(const u of i){if(d.length>=a)break;const n=e[u],i=l.some(t=>Math.abs((e[t].x-n.x)*o)<48&&Math.abs((e[t].y-n.y)*r)<54);if(i)continue;l.push(u);const h={x:n.x,y:n.y,text:t[u],prefer:n.z>0?"above":"below",dot:!0},p=s.filter((e,t)=>t!==u),[m]=yu([h],o,r,[...c,...p]),f=gu(h,m,o,r);!(f.t>=0&&f.b<=r&&f.l>=0&&f.r<=o)||c.some(e=>fu(e,f))||p.some(e=>fu(e,f))||(c.push(f),d.push({index:u,spec:h,placed:m}))}return d}(s.map(e=>({x:e.x,y:e.y,z:e.a.z})),l,e.width,e.height,e.obstacles),d=e=>Ye(t.hass,"anomaly_title",{name:e.s.entity.name,value:Kt(Gt(e.a.v,e.s.entity.decimals,t.hass),e.s.entity.unit),sigma:lh(e.a.z,t.hass)}),u=0===s.length?Z:R`<div class="anomaly-layer" style="--cd-anomaly:${a}">
          ${c.map(({index:e,placed:t})=>{const o=s[e],{side:r,align:n,tier:a}=t,i="start"===n?"left:0":"end"===n?"right:0":`left:${uh(o.x)}`;return R`<span
              class="anomaly-label ${r} ${n} ${a?"far":""}"
              style="${i};top:${uh(o.y)}"
              >${l[e]}</span
            >`})}
          ${s.map(e=>R`<span
                class="anomaly-dot"
                style="left:${uh(e.x)};top:${uh(e.y)}"
                role="img"
                aria-label=${d(e)}
                title=${d(e)}
              ></span>`)}
        </div>`;return{behind:i.length?q`<g class="anomaly-bands">${i}</g>`:Z,overlay:u}}const ph=a`
  .plot .anomaly-band {
    opacity: 0.13;
    stroke: none;
  }
  .anomaly-layer {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .anomaly-dot {
    position: absolute;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--cd-anomaly);
    border: 1.5px solid var(--card-background-color, #fff);
    transform: translate(-50%, -50%);
  }
  .anomaly-label {
    position: absolute;
    height: ${pu}px;
    line-height: ${pu}px;
    padding: 0 5px;
    box-sizing: border-box;
    border-radius: 9px;
    font-size: 11px;
    font-weight: 500;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
    color: color-mix(in srgb, var(--cd-anomaly) 70%, var(--primary-text-color));
    background: color-mix(in srgb, var(--card-background-color, #fff) 85%, transparent);
    transform: translateY(var(--dy));
  }
  .anomaly-label.above {
    --dy: calc(-100% - 8px);
  }
  .anomaly-label.below {
    --dy: 8px;
  }
  .anomaly-label.above.far {
    --dy: calc(-200% - 10px);
  }
  .anomaly-label.below.far {
    --dy: calc(100% + 10px);
  }
  .anomaly-label.center {
    transform: translate(-50%, var(--dy));
  }
`,mh=[{name:"anomalies",path:["anomalies"],default:!1},{name:"anomalies_window",path:["anomalies_window"],default:"auto"},{name:"anomalies_sigma",path:["anomalies_sigma"],default:3},{name:"anomalies_color",path:["anomalies_color"],default:"red"},{name:"anomalies_band",path:["anomalies_band"],default:!0}],fh=e=>!0===e?.anomalies?"anomalies":"";function gh(e){return[{name:"anomalies",selector:{boolean:{}}},...fh(e)?[{type:"grid",name:"",schema:[{name:"anomalies_window",selector:{text:{}}},{name:"anomalies_sigma",selector:{number:{min:.5,max:6,step:.1,mode:"box"}}},{name:"anomalies_color",selector:{text:{}}},{name:"anomalies_band",selector:{boolean:{}}}]}]:[]]}const yh=["grey","series"],vh=["1d","7d","28d","1y"],_h={h:"hour",d:"day",w:"week",mo:"month",y:"year"},bh=/^(\d+)\s*(h|d|w|mo|y)$/;function xh(e){if("string"!=typeof e)return;const t=e.trim(),o=bh.exec(t);return!o||Number(o[1])<=0?void 0:{text:t,n:Number(o[1]),unit:_h[o[2]]}}function wh(e){const t=e.compare;return void 0===t?[]:Array.isArray(t)?t:[t]}function $h(e,t,o){return br(t.unit,e,-t.n,o)}function kh(e,t){const{n:o,unit:r}=e;return"day"===r&&1===o?Ye(t,"period_yesterday"):"day"===r&&7===o||"week"===r&&1===o?Ye(t,"period_last_week"):"month"===r&&1===o?Ye(t,"period_last_month"):"year"===r&&1===o||"month"===r&&12===o?Ye(t,"period_last_year"):Ye(t,`compare_${r}s_earlier`,{n:o})}const Mh=new WeakMap;const zh=36e5,Eh=864e5;function Sh(e,t){if("hour"===e.unit)return t=>t+e.n*zh;let o=1/0,r=-1/0,n=null;return a=>{if(a<o||a>=r){o=_r("day",a,t),r=br("day",o,1,t);const i=br(e.unit,o,e.n,t),s=br("day",i,1,t);n=r-o===Eh&&s-i===Eh?i-o:null}return null===n?(o=>br(e.unit,o,e.n,t)+(o%1e3+1e3)%1e3)(a):a+n}}function Ah(e,t,o){const r=Sh(t,o),n=[];let a=-1/0;for(const i of e){const e=r(i.t);e<=a||(a=e,n.push({...i,t:e,...void 0!==i.end?{end:Math.max(e,r(i.end))}:{}}))}return n}function jh(e,t,o=Date.now()){const r=function(e){const t=new Set;return wh(e).map(xh).filter(e=>void 0!==e&&!t.has(`${e.n}${e.unit}`)&&!!t.add(`${e.n}${e.unit}`))}(e.raw);if(0===r.length)return[];const n=e.raw.compare_style??"grey",a=e.items.map(e=>({entity:e.entityId,attribute:e.config.attribute,...yt(e.config),...Tt(e.config.state_map)})),{group:i,zone:s,source:l}=t,c=[];return r.forEach((r,d)=>{const u=$h(t.range.start,r,s),h=$h(t.range.end,r,s),p=Math.min(h,o);if(u>=o)return;const m=i&&"statistics"===l?fn(i,s,e.hass.config?.time_zone):void 0,f=m?{start:u-pn[m.period],end:h}:{start:u,end:h},g=function(e,t){let o=Mh.get(e.host);o||(o=new Map,Mh.set(e.host,o));let r=o.get(t);return r||(r=new yn(e.requestUpdate),o.set(t,r)),r}(e,r.text).get(e.hass,a,f,l,{live:!1,statistics:m});if("ready"!==g.status)return;const y=i?xr(i.unit,u,h,s):[];t.series.forEach(o=>{const m=e.items[o.index];let f=Ga(g.data.get(rn(a[o.index]))??[],m.conversion);f=gi(m,f,{start:u,end:h},p,s,e.hass).points;const v=f[f.length-1];if(i?f="statistics"===l?hn(f,y,i.aggregate,p):un(f,y,i.aggregate,p):"history"===l&&v&&null!==v.v&&v.t<p&&(f=[...f,{t:p,v:v.v}]),!f.some(e=>null!==e.v))return;const _=kh(r,e.hass);c.push({...o,points:Ah(f,r,s),color:"grey"===n?"var(--secondary-text-color)":o.color,entity:{...o.entity,name:t.series.length>1?Ye(e.hass,"compare_series",{name:o.entity.name,offset:_}):_},dash:d>0,ghost:d,offset:r})})}),c}const Ch=["","6 4","1.5 3.5","8 3 1.5 3"];function Nh(e,t){return 0===e.length?Z:q`<g class="compare-ghosts">${e.map(e=>{const o=di(ac(e.points,500)).map(o=>ci(o.map(e=>[t.x(e.t),t.y(e.v)]),e.curve)).join("");return q`<path
      class="ghost-line"
      data-series=${e.index}
      data-offset=${e.offset.text}
      d=${o}
      fill="none"
      stroke=${e.color}
      stroke-dasharray=${Ch[e.ghost%Ch.length]||Z}
    ></path>`})}</g>`}const Lh=a`
  .plot .ghost-line {
    stroke-width: 1.5;
    stroke-linecap: round;
    stroke-linejoin: round;
    opacity: 0.55;
  }
  .compare-key {
    display: flex;
    flex-wrap: wrap;
    gap: 2px 12px;
    padding: 0 0 6px;
    font-size: 0.75em;
    color: var(--secondary-text-color);
  }
  .compare-item {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
  }
  .compare-item svg {
    width: 18px;
    height: 6px;
    overflow: visible;
  }
  .compare-item line {
    stroke-width: 1.5;
    stroke-linecap: round;
    opacity: 0.8;
  }
`,Fh=e=>e&&wh(e).length>0?"compare":"";function Th(e,t){const o=t=>kh(xh(t),e);return[{name:"compare",selector:{select:{multiple:!0,custom_value:!0,mode:"dropdown",options:vh.map(e=>({value:e,label:o(e)}))}}},...Fh(t)?[{name:"compare_style",selector:{select:{mode:"dropdown",options:yh.map(t=>({value:t,label:Ye(e,`editor_compare_style_${t}`)}))}}}]:[]]}const Oh=["every_day","same_weekday"],Ph="amber",Dh=36e5,Uh=e=>"number"==typeof e&&Number.isFinite(e)&&e>=0&&e<=100;function Ih(e){const t=e;if(!0===t.normal_range)return{weeks:t.normal_range_weeks??4,days:t.normal_range_days??"every_day",low:t.normal_range_low??10,high:t.normal_range_high??90,median:!1!==t.normal_range_median,marks:!1!==t.normal_range_marks,color:t.normal_range_color??Ph}}function Hh(e,t){if(0===e.length)return NaN;const o=Math.min(100,Math.max(0,t))/100*(e.length-1),r=Math.floor(o),n=Math.ceil(o);return e[r]+(e[n]-e[r])*(o-r)}function Wh(e,t){let o=null;for(const r of e)if(null!==r){if(r.t===t)return{lo:r.lo,hi:r.hi};if(r.t>t){if(!o)return t>=r.t-18e5?{lo:r.lo,hi:r.hi}:void 0;const e=(t-o.t)/(r.t-o.t);return{lo:o.lo+(r.lo-o.lo)*e,hi:o.hi+(r.hi-o.hi)*e}}o=r}else o=null;return o&&t<=o.t+18e5?{lo:o.lo,hi:o.hi}:void 0}function Rh(e,t){const o=[];let r;const n=()=>{r&&o.push({t:r.t,v:r.v,lo:r.lo,hi:r.hi,side:r.side}),r=void 0};for(const a of e){if(null===a.v||a.carried){null===a.v&&n();continue}const e=Wh(t,a.t);if(!e){n();continue}const o=a.v>e.hi?"above":a.v<e.lo?"below":void 0;if(!o){n();continue}r&&r.side!==o&&n();const i="above"===o?a.v-e.hi:e.lo-a.v;(!r||i>r.by)&&(r={t:a.t,v:a.v,lo:e.lo,hi:e.hi,side:o,by:i})}return n(),o}const qh=new WeakMap;const Bh={period:"hour",types:["mean","state"],value:"mean"};function Zh(e,t,o=Date.now()){const r=Ih(e.raw);if(!r)return[];const{range:n,zone:a}=t;if(n.end-n.start>12096e5)return[];if(t.group&&"hour"!==t.group.unit)return[];const i=t.series.filter(t=>{const o=e.items[t.index];return o&&!o.config.transform});if(0===i.length)return[];const s=function(e,t){const o=[];if("same_weekday"===e)for(let r=1;r<=t;r++)o.push(7*r);else for(let r=1;r<=7*t;r++)o.push(r);return o}(r.days,r.weeks),l=function(e,t,o){const r=Math.max(...t),n=Math.min(...t);return{start:br("day",e.start,-r,o),end:br("day",e.end,-n,o)}}(n,s,a),c={start:l.start,end:Math.min(l.end,o)};if(c.end<=c.start)return[];const d=function(e){let t=qh.get(e.host);return t||(t={statistics:new yn(e.requestUpdate),history:new yn(e.requestUpdate),bands:new Map},qh.set(e.host,t)),t}(e),u=i.map(t=>({entity:e.items[t.index].entityId,attribute:e.items[t.index].config.attribute})),h=u.filter(e=>!e.attribute),p=h.length?d.statistics.get(e.hass,h,c,"statistics",{live:!1,statistics:Bh}):void 0;if(p&&"loading"===p.status)return[];const m=u.filter(e=>e.attribute||!p?.data.get(rn(e))?.some(e=>null!==e.v)),f=m.length?d.history.get(e.hass,m,c,"history",{live:!1}):void 0,g=[];return i.forEach((t,o)=>{const i=u[o],l=m.includes(i);if(l&&"ready"!==f?.status)return;const h=(l?f.data:p.data).get(rn(i))??[];if(0===h.length)return;const y=h[h.length-1],v=[rn(i),l?"h":"s",h.length,h[0].t,y.t,y.v,Math.floor(n.start/Dh),Math.floor(n.end/Dh),s.length,r.low,r.high,a.timeZone].join("|");let _=d.bands.get(v);if(!_){const o=Ga(h,e.items[t.index].conversion),i=l?function(e,t){const o=new Map;for(let n=0;n<e.length;n++){const r=e[n];if(null===r.v)continue;const a=Math.min(n+1<e.length?e[n+1].t:t,t);let i=r.t;for(;i<a;){const e=Math.floor(i/Dh)*Dh,t=Math.min(a,e+Dh),n=o.get(e)??{sum:0,ms:0};n.sum+=r.v*(t-i),n.ms+=t-i,o.set(e,n),i=t}}const r=new Map;for(const[n,{sum:a,ms:i}]of o)i>0&&r.set(n,a/i);return r}(o,c.end):function(e){const t=new Map;for(const o of e)null!==o.v&&Number.isFinite(o.v)&&t.set(Math.floor(o.t/Dh)*Dh,o.v);return t}(o);_=function(e,t,o,r,n,a){const i=xr("hour",e.start,e.end,r,360).slice(0,-1),s=Math.min(3,o.length),l=new Map;return i.map(e=>{const i=_r("day",e,r);let c=l.get(i);c||(c=o.map(e=>br("day",i,-e,r)),l.set(i,c));const d=[];for(const o of c){const r=t.get(Math.floor((o+(e-i))/Dh)*Dh);void 0!==r&&d.push(r)}return d.length<s||0===d.length?null:(d.sort((e,t)=>e-t),{t:e+18e5,lo:Hh(d,n),mid:Hh(d,50),hi:Hh(d,a)})})}(n,i,s,a,r.low,r.high),d.bands.size>16&&d.bands.clear(),d.bands.set(v,_)}_.some(e=>null!==e)&&g.push({s:t,slots:_})}),g}const Vh=e=>Math.round(1e4*e)/100+"%";function Gh(e,t){const o=[],r=e.findIndex(e=>null!==e);return e.forEach((n,a)=>{if(!n)return void o.push(null);const i=e=>({t:e,v:n.mid,mid:(n.lo+n.hi)/2,sd:(n.hi-n.lo)/2,z:0});a===r&&n.t>t.start&&o.push(i(Math.max(t.start,n.t-18e5))),o.push(i(n.t)),a===e.length-1&&n.t<t.end&&o.push(i(Math.min(t.end,n.t+18e5)))}),o}function Yh(e,t){const o=Ih(e.raw);if(!o||0===t.length)return Z;const r=function(e,t){const o="same_weekday"===e.days?Ye(t,"normal_range_weekdays",{n:e.weeks}):Ye(t,"normal_range_days",{n:7*e.weeks});return`${Ye(t,"normal_range_percentiles",{low:e.low,high:e.high})} · ${o}`}(o,e.hass),n=1===t.length?t[0].s.color:"var(--secondary-text-color)";return R`<div class="normal-range-key" title=${r}>
    <span class="normal-range-swatch" style="--cd-normal:${n}"></span>
    <span>${Ye(e.hass,"normal_range_key")}</span>
    <span class="normal-range-detail">${r}</span>
  </div>`}const Xh=a`
  .plot .normal-band {
    opacity: 0.14;
    stroke: none;
  }
  .plot .normal-median {
    stroke-width: 1;
    stroke-dasharray: 2 3;
    opacity: 0.55;
  }
  .normal-range-key {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 2px 6px;
    padding: 0 0 6px;
    font-size: 0.75em;
    color: var(--secondary-text-color);
  }
  .normal-range-swatch {
    width: 14px;
    height: 8px;
    border-radius: 2px;
    background: color-mix(in srgb, var(--cd-normal) 30%, transparent);
    border-top: 1px dashed var(--cd-normal);
  }
  .normal-range-detail {
    opacity: 0.8;
  }
  .normal-range-dot {
    width: 8px;
    height: 8px;
  }
`,Kh=[{name:"normal_range",path:["normal_range"],default:!1},{name:"normal_range_days",path:["normal_range_days"],default:"every_day"},{name:"normal_range_weeks",path:["normal_range_weeks"],default:4},{name:"normal_range_low",path:["normal_range_low"],default:10},{name:"normal_range_high",path:["normal_range_high"],default:90},{name:"normal_range_median",path:["normal_range_median"],default:!0},{name:"normal_range_marks",path:["normal_range_marks"],default:!0},{name:"normal_range_color",path:["normal_range_color"],default:Ph}],Jh=e=>!0===e?.normal_range?"normal":"";function Qh(e,t){const o={number:{min:0,max:100,step:1,mode:"box"}};return[{name:"normal_range",selector:{boolean:{}}},...Jh(t)?[{type:"grid",name:"",schema:[{name:"normal_range_days",selector:{select:{mode:"dropdown",options:Oh.map(t=>({value:t,label:Ye(e,`editor_normal_range_days_${t}`)}))}}},{name:"normal_range_weeks",selector:{number:{min:1,max:12,step:1,mode:"box"}}},{name:"normal_range_low",selector:o},{name:"normal_range_high",selector:o},{name:"normal_range_median",selector:{boolean:{}}},{name:"normal_range_marks",selector:{boolean:{}}},{name:"normal_range_color",selector:{text:{}}}]}]:[]]}const ep=["auto","shared","independent"];function tp(e,t,o,r,n){const a=Math.max(0,gc(e)-32),i=function(e,t,o){const r=e=>Math.max(1,Math.floor((t+12)/(e+12))),n=void 0===o?r(150):Math.min(o,r(110));return Math.max(1,Math.min(e,n))}(t.series.length,a,o.columns),s=function(e,t){return Math.max(0,(e-12*(t-1))/t)}(a,i),l=new Set(t.series.map(e=>e.entity.unit).filter(e=>""!==e)),c="shared"===o.scale||"auto"===o.scale&&l.size<=1,d=e=>e.hidden?[e.points,e.hidden]:[e.points],u=c?Hs(t.series.flatMap(d)):void 0,{show:h}=e.config;return R`<div class="multiples" style=${`grid-template-columns:repeat(${i}, minmax(0, 1fr))`}>
    ${t.series.map(o=>{const a=_c(e,t.range,u??Hs(d(o)),s,2),i=h.name||h.value?R`<div class="entity panel-title" data-index=${o.index} tabindex="0" aria-label=${o.entity.label}>
              <span class="swatch" style="background:${o.color}"></span>
              ${h.name?R`<span class="series-name">${o.entity.name}</span>`:Z}
              ${h.value?R`<span class="series-value">${function(e,t,o){if(void 0===t)return e.entity.display;const r=ad(e.points,t),n=r<0?void 0:e.points[r];return n&&null!==n.v?Kt(Gt(n.v,e.entity.decimals,o.hass),e.entity.unit):"—"}(o,r,e)}</span>`:Z}
            </div>`:Z,l=o.points.some(e=>null!==e.v)?n(o,a,s):R`<div class="chart-message">${Ye(e.hass,"chart_no_data")}</div>`;return R`<div class="panel">${i}${l}</div>`})}
  </div>`}const op=a`
  .multiples {
    display: grid;
    gap: 8px ${12}px;
  }
  .panel {
    min-width: 0;
  }
  .panel-title {
    display: flex;
    align-items: baseline;
    gap: 6px;
    min-width: 0;
    padding-bottom: 2px;
    cursor: pointer;
    border-radius: 4px;
  }
  .panel-title:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }
  .panel-title .series-name {
    flex: 0 1 auto;
  }
  .panel-title .series-value {
    margin-left: auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 0.9375em;
    font-variant-numeric: tabular-nums;
  }
  .multiples .plot-wrap,
  .multiples .chart-message {
    height: 100px;
  }
  .frame.compact .multiples .plot-wrap,
  .frame.compact .multiples .chart-message {
    height: 70px;
  }
  .multiples .chart-message {
    font-size: 0.8125em;
  }
  .frame.compact .multiples {
    gap: 4px 10px;
  }
  /* The guide shows on every small chart; the box only on the one being pointed at. */
  .panel:not(:hover) .tooltip {
    display: none;
  }
`,rp=864e5,np=/^(\d{4})-(\d{2})-(\d{2})$/;function ap(e,t){const o="string"==typeof e?e:e?.dateTime??e?.date;if("string"!=typeof o)return;const r=np.exec(o.trim());if(r)return{t:yr(t.timeZone,+r[1],+r[2],+r[3]),allDay:!0};const n=Date.parse(o);return Number.isFinite(n)?{t:n,allDay:!1}:void 0}function ip(e){return e.allDay||e.end-e.start>=rp}const sp=new WeakMap;function lp(e,t,o,r,n,a=Date.now()){if(0===t.length)return new Map;const i=[...new Set(t)].sort().join(",");let s=sp.get(e.host);if((!s||s.shape!==i||o.start<s.from||o.end>s.to||r&&"loading"!==s.status&&a-s.loaded>6e5)&&e.hass.callApi){const t=(s?.generation??0)+1,l=s&&s.shape===i?s.data:new Map,c={shape:i,from:o.start,to:r?o.end+36e5:o.end,loaded:a,status:"loading",data:l,generation:t};s=c,sp.set(e.host,c);const d=e.hass,u=i.split(",");Promise.all(u.map(e=>d.callApi("GET",function(e,t,o){const r=e=>encodeURIComponent(new Date(e).toISOString());return`calendars/${e}?start=${r(t)}&end=${r(o)}`}(e,c.from,c.to)).then(e=>function(e,t){if(!Array.isArray(e))return[];const o=[];for(const r of e){if("object"!=typeof r||null===r)continue;const e=ap(r.start,t);if(!e)continue;const n=ap(r.end,t);o.push({start:e.t,end:n&&n.t>=e.t?n.t:e.t,summary:"string"==typeof r.summary?r.summary.trim():"",allDay:e.allDay,..."string"==typeof r.location&&r.location.trim()?{location:r.location.trim()}:{}})}return o.sort((e,t)=>e.start-t.start).slice(0,500)}(e,n),()=>{}))).then(o=>{if(sp.get(e.host)!==c||c.generation!==t)return;const r=new Map;u.forEach((e,t)=>{const n=o[t];r.set(e,n??l.get(e)??[])}),c.data=r,c.status=o.every(e=>void 0===e)?"error":"ready",e.requestUpdate()})}return s?.data??new Map}function cp(e,t){if(0===t.length)return Z;const o=t.slice(0,3),r=t.length-o.length;return R`<div class="tooltip-events">
    ${o.map(({event:t,color:o})=>R`<div class="tooltip-row tooltip-event">
          <span class="swatch event-swatch" style="background:${o}"></span>
          <span class="tooltip-name">${t.summary||Ye(e,"chart_calendar_event")}</span>
          <span class="tooltip-value">${function(e,t){return e.allDay&&e.end-e.start<=9e7?Ye(t,"chart_calendar_all_day"):e.end<=e.start?_l(e.start,t):ip(e)?`${bl(e.start,t)} – ${bl(e.end,t)}`:`${_l(e.start,t)} – ${_l(e.end,t)}`}(t,e)}</span>
        </div>`)}
    ${r>0?R`<div class="tooltip-row tooltip-event-more">
            ${Ye(e,"chart_calendar_more",{count:String(r)})}
          </div>`:Z}
  </div>`}function dp(e,t,o){return!Number.isFinite(e)||!Number.isFinite(t)||!Number.isFinite(o)||o<=t?0:Math.min(1,Math.max(0,(e-t)/(o-t)))}function up(e,t,o){if(!Number.isFinite(e)||!Number.isFinite(t)||!Number.isFinite(o)||o<=t)return[0,0];const r=dp(e,t,o);if(t<0&&o>0){const e=dp(0,t,o);return r<e?[r,e]:[e,r]}return[0,r]}const hp=new Set;function pp(e){return(e.available?e.band.icon:void 0)??e.config.icon??(e.stateObj||vo(e)?void 0:"mdi:help-circle-outline")}function mp(e){return null==e||""===e}function fp(e){if(void 0===e||""===e.trim())return null;const t=Number(e);return Number.isFinite(t)?t:null}function gp(e,t,o,r){const n=e.attribute;return n&&"string"==typeof o&&""!==o.trim()?r.formatEntityAttributeValue?.(t,n)??o:r.formatEntityState?.(t)??Ye(r,"unavailable")}function yp(e,t,o="limit",r){if(mp(e))return null;if("number"==typeof e)return Number.isFinite(e)?e:null;const n=String(e),a=fp(t.states[n]?.state),i=t.states[n]?.attributes?.unit_of_measurement,s=null===a?void 0:Va("string"==typeof i?i:void 0,r),l=s&&null!==a?s.apply(a):a;if(null===l&&!hp.has(n)){hp.add(n);const e="limit"===o?"using the default":"leaving that colour band out";console.warn(`Chartdeck: ${o} entity "${n}" is missing or not numeric; ${e}.`)}return l}function vp(e,t,o){if(e.every(e=>"number"==typeof e.from))return e;const r=[];for(const n of e){const e=t?yp(n.from,t,"band start",o):null;null!==e&&r.push({...n,from:e})}return r.length?r.sort((e,t)=>e.from-t.from):Pt}function _p(e,t){const o=ft(e);return o.length>0&&o.every(e=>["total_increasing","total"].includes(String(t.states[e]?.attributes?.state_class)))?"meter":"measurement"}function bp(e,t){const o=e.entity,r=t.states[o],n=e.name??r?.attributes?.friendly_name??o,a=mt(e);let i=e.attribute?"":String(r?.attributes?.unit_of_measurement??"");a&&(i=function(e,t){const o=new Set(ft(e).map(e=>{const o=t.states[e]?.attributes?.unit_of_measurement;return"string"==typeof o?o:""}));return 1===o.size?[...o][0]:""}(a,t));const s=e.unit??i,l=void 0===e.unit?void 0:Va(i||void 0,e.unit),c=a?void 0:function(e,t){if(t)return e.attribute?t.attributes?.[e.attribute]:t.state}(e,r),d=a?void 0:Ft(c,e.state_map),u=a?en(a,t):d??function(e){return"number"==typeof e?Number.isFinite(e)?e:null:"string"==typeof e?fp(e):null}(c),h=l&&null!==u?l.apply(u):u,p=null!==h;let m;m=mp(e.decimals)?a&&!i?2:e.attribute&&!a?p?function(e){const t=String(e),o=t.indexOf(".");return-1===o||/e/i.test(t)?0:Math.min(2,t.length-o-1)}(c):0:l&&"number"==typeof t.entities?.[o]?.display_precision?function(e,t){return Math.min(6,Math.max(0,e+Math.round(-Math.log10(t))))}(t.entities[o].display_precision,l.slope):function(e,t,o){const r=e?.entities?.[t]?.display_precision;return"number"==typeof r?r:"%"===o?0:1}(t,o,s):e.decimals;const f=yp(e.min,t,"limit",s)??0,g=yp(e.max,t,"limit",s)??100,y=yp(e.target,t,"limit",s),v=vp(e.severity,t,s);let _,b="";return void 0!==d&&r?b=_=gp(e,r,c,t):p?(b=Gt(h,m,t),_=Kt(b,s)):_=a&&r?Ye(t,"unavailable"):r?gp(e,r,c,t):vo({config:e})?"":Ye(t,"entity_not_found"),{entityId:o,config:e,stateObj:r,available:p,value:h,min:f,max:g,target:y,name:n,unit:s,...l?{conversion:l}:{},decimals:m,position:p?dp(h,f,g):0,span:p?up(h,f,g):[0,0],targetPosition:null===y?null:dp(y,f,g),band:Pe(p?h:-1/0,v),bands:v,valueText:b,display:_,label:_?`${n}, ${_}`:n,...a?{formula:_p(a,t)}:{}}}function xp(e,t){if(!e.include)return[];const o=new Set(e.entities.map(e=>e.entity));return nt(e.include,e.exclude,t).filter(e=>!o.has(e))}function wp(e,t){const o=xp(e,t).map((t,o)=>Bt(t,e.cardOptions,o)),r=[...e.entities,...o].map(e=>bp(e,t));return e.hideUnavailable?r.filter(e=>e.available||vo(e)):r}function $p(e){const t=new Set;for(const o of e.entities){t.add(o.entity);const e=mt(o);if(e)for(const o of ft(e))t.add(o);for(const r of[o.min,o.max,o.target,...o.severity.map(e=>e.from)])"string"==typeof r&&""!==r&&t.add(r)}for(const o of e.legendBands)"string"==typeof o.from&&t.add(o.from);for(const o of function(e,t){const o=new Set;for(const n of e){const e="object"==typeof n&&null!==n?Fa(n):void 0;e&&o.add(e.entity)}const r=La(t?.when);return r&&o.add(r.entity),[...o]}(e.entities,e.cardOptions))t.add(o);return t}const kp=["above","below"],Mp=e=>"string"==typeof e&&/^[a-z_]+\.[a-z0-9_]+$/.test(e.trim());function zp(e,t,o){if(!Array.isArray(e.severity)||0===e.severity.length)return;const r=e.severity.map(e=>({...e,from:"string"==typeof e.from&&Number.isFinite(Number(e.from))?Number(e.from):e.from})),n=vp(r,t,o).filter(e=>Number.isFinite(e.from));return n.length?[...n].sort((e,t)=>e.from-t.from):void 0}function Ep(e){return"line"===e.type&&!0===e.history&&Mp(e.value)?e.value.trim():void 0}const Sp=new WeakMap;function Ap(e,t,o=Date.now()){const r=function(e){const t=Array.isArray(e.annotations)?e.annotations:[];return[...new Set(t.map(Ep).filter(e=>void 0!==e))]}(e.raw),n=new Map;if(0===r.length)return n;const a=function(e){let t=Sp.get(e.host);return t||(t={statistics:new yn(e.requestUpdate),history:new yn(e.requestUpdate)},Sp.set(e.host,t)),t}(e),i=Math.min(t.range.end,o),s=t.series[0]?.entity.unit||void 0,l=(t,o)=>{const r=e.hass.states[t]?.attributes?.unit_of_measurement,a=Ga(o,Va("string"==typeof r?r:void 0,s));a.some(e=>null!==e.v)&&n.set(t,function(e,t){const o=e[e.length-1];return o&&null!==o.v&&o.t<t?[...e,{t:t,v:o.v}]:e}(a,i))};let c=r;const d=function(e,t){const{range:o,group:r,source:n,zone:a}=e;if("statistics"!==n&&o.end-o.start<=6048e5)return;return{period:r&&"statistics"===n?fn(r,a,t).period:Xr(o),types:["mean","state"],value:"mean"}}(t,e.hass.config?.time_zone);if(d){const o={start:t.range.start-pn[d.period],end:t.range.end},i=a.statistics.get(e.hass,r.map(e=>({entity:e})),o,"statistics",{live:t.live,statistics:d});if("loading"===i.status)return n;if("ready"===i.status){for(const e of r)l(e,_n(i.data.get(e)??[],t.range));c=r.filter(e=>!n.has(e))}}if(0===c.length)return n;const u=a.history.get(e.hass,c.map(e=>({entity:e})),t.range,"history",{live:t.live});if("ready"===u.status)for(const h of c)l(h,u.data.get(h)??[]);return n}function jp(e,t){const o=[];for(const r of e.values())for(const e of r)null!==e.v&&e.t>=t.start&&e.t<=t.end&&o.push(e.v);return o}function Cp(e,t,o,r,n,a){const i=function(e){const t=[];let o=[];for(const r of e)if(null===r.v){const e=o[o.length-1];e&&r.t>e.t&&o.push({t:r.t,v:e.v}),o.length&&t.push(o),o=[]}else o.push(r);return o.length&&t.push(o),t}(e);if(0===i.length)return;const s=i.map(e=>ci(e.map(e=>[t.x(e.t),t.y(e.v)]),"step")).join(""),l=q`<path
    class="threshold stepped ${r?"dashed":""}"
    d=${s}
    fill="none"
    stroke=${o}
  ></path>`,c="above"===n?0:hi,d=a?e=>Le(Pe(e,a).color):()=>o,u=n?i.flatMap(e=>function(e,t,o,r){const n=e=>Math.round(100*e)/100,a=[];for(let i=0;i+1<e.length;i++){const s=e[i].v,l=n(t.x(e[i].t)),c=n(t.x(e[i+1].t));if(!(c>l))continue;const d=n(t.y(s)),u=r(s),h=`M${l},${d}H${c}V${o}H${l}Z`,p=a[a.length-1];p&&p.color===u?p.d+=h:a.push({color:u,d:h})}return a}(e,t,c,d)):[],h=new Map;for(const g of u)h.set(g.color,(h.get(g.color)??"")+g.d);const p=n?q`<g class="threshold-zone ${n} ${a?"banded":""}">${[...h].map(([e,t])=>q`<path d=${t} fill=${e}></path>`)}</g>`:void 0,m=i[i.length-1],f=m[m.length-1];return{line:l,zone:p,top:t.y(f.v)/hi}}const Np=["line","band","time","state","point","calendar"],Lp=["max","min","last","first"],Fp={line:"red",band:"green",time:"grey",state:"amber",point:"primary",calendar:"purple"},Tp=e=>"number"==typeof e&&Number.isFinite(e),Op=e=>"string"==typeof e&&/^[a-z_]+\.[a-z0-9_]+$/.test(e.trim());function Pp(e,t){if(!(void 0===e||Tp(e)||Op(e)||"string"==typeof e&&""!==e.trim()&&Number.isFinite(Number(e))))throw new Error(`"${t}" must be a number or an entity id`)}const Dp=/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/,Up=/^(\d{4})-(\d{2})-(\d{2})[T ](\d{1,2}):(\d{2})(?::(\d{2}))?$/;function Ip(e){return(Array.isArray(e)?e:"string"==typeof e?e.split(","):[]).map(e=>String(e).trim()).filter(e=>""!==e)}function Hp(e){const t=e.annotations;if(void 0!==e.zones&&"boolean"!=typeof e.zones)throw new Error('"zones" must be true or false');if(void 0!==t){if(!Array.isArray(t))throw new Error('"annotations" must be a list');t.forEach((e,t)=>{const o=e=>`annotations[${t}].${e}`;if("object"!=typeof e||null===e||Array.isArray(e))throw new Error(`"annotations[${t}]" must have a "type"`);const r=e;if(!Np.includes(r.type))throw new Error(`"${o("type")}" must be one of: ${Np.join(", ")}`);for(const n of["label","color","state","match"])if(void 0!==r[n]&&"string"!=typeof r[n])throw new Error(`"${o(n)}" must be text`);for(const n of["dash","shade"])if(void 0!==r[n]&&"boolean"!=typeof r[n])throw new Error(`"${o(n)}" must be true or false`);if(Pp(r.value,o("value")),Pp(r.from,o("from")),Pp(r.to,o("to")),void 0!==r.entity&&!Op(r.entity))throw new Error(`"${o("entity")}" must be an entity id`);if("line"===r.type&&void 0===r.value)throw new Error(`"${o("value")}" is needed for a line`);if("band"===r.type&&void 0===r.from&&void 0===r.to)throw new Error(`"${o("from")}" or "${o("to")}" is needed for a band`);if("time"===r.type){if(void 0!==r.times&&"string"!=typeof r.times&&!Array.isArray(r.times))throw new Error(`"${o("times")}" must be a time or a list of times`);const e=Ip(r.times).find(e=>!function(e){const t=e.trim(),o=Dp.exec(t);return o?Number(o[1])<24&&Number(o[2])<60:Up.test(t)||/\d{4}-\d{2}-\d{2}T.+(Z|[+-]\d{2}:?\d{2})$/.test(t)&&Number.isFinite(Date.parse(t))}(e));if(void 0!==e)throw new Error(`"${o("times")}" has "${e}": use 07:00 or 2026-10-28 07:00`)}if("state"===r.type&&void 0===r.entity)throw new Error(`"${o("entity")}" is needed for a state mark`);if("calendar"===r.type&&("string"!=typeof r.entity||!r.entity.trim().startsWith("calendar.")))throw new Error(`"${o("entity")}" must be a calendar entity (calendar.…)`);if(function(e,t){if(void 0!==e.history&&"boolean"!=typeof e.history)throw new Error(`"${t("history")}" must be true or false`);if(void 0!==e.zone&&!kp.includes(e.zone))throw new Error(`"${t("zone")}" must be one of: ${kp.join(", ")}`);if((!0===e.history||void 0!==e.zone)&&"line"!==e.type)throw new Error(`"${t("history")}" and "${t("zone")}" are for a line`);if(void 0!==e.severity){if("line"!==e.type)throw new Error(`"${t("severity")}" is for a line`);if(!Array.isArray(e.severity))throw new Error(`"${t("severity")}" must be a list of bands`);e.severity.forEach((e,o)=>{const r=e,n=r?.from;if(!("number"==typeof n&&Number.isFinite(n)||"string"==typeof n&&(Number.isFinite(Number(n))||Mp(n)))||""===n)throw new Error(`"${t(`severity[${o}].from`)}" must be a number or an entity id`);if("string"!=typeof r?.color||""===r.color)throw new Error(`"${t(`severity[${o}].color`)}" is required`)})}}(r,o),void 0!==r.at&&!Lp.includes(r.at))throw new Error(`"${o("at")}" must be one of: ${Lp.join(", ")}`)})}}function Wp(e){return Array.isArray(e.annotations)?e.annotations:[]}function Rp(e){const t=new Set;for(const o of Wp(e))for(const e of[o.value,o.from,o.to,"state"===o.type||"calendar"===o.type?o.entity:void 0])Op(e)&&t.add(e.trim());return[...t]}function qp(e,t,o){if(void 0===e)return;if(Tp(e))return e;const r=Rr(e);if(null!==r)return r;const n=t.states[e.trim()],a=Rr(n?.state);if(null===a)return;const i=n?.attributes?.unit_of_measurement,s=Va("string"==typeof i?i:void 0,o);return s?s.apply(a):a}function Bp(e){return e.series[0]?.entity.unit||void 0}function Zp(e,t,o){const r=[],n=xr("day",t.start,t.end,o,800);for(const a of e){const e=Dp.exec(a);if(e){for(const t of n){const n=fr(t,o.timeZone);r.push(yr(o.timeZone,n.year,n.month,n.day,+e[1],+e[2],+(e[3]??0)))}continue}const t=Up.exec(a),i=t?yr(o.timeZone,+t[1],+t[2],+t[3],+t[4],+t[5],+(t[6]??0)):Date.parse(a);Number.isFinite(i)&&r.push(i)}return[...new Set(r.filter(e=>e>=t.start&&e<=t.end))].sort((e,t)=>e-t)}function Vp(e,t,o,r){const n=[],a=t?.trim().toLowerCase();for(let i=0;i<e.length;i++){const t=e[i];if(i>0&&e[i-1].s===t.s)continue;if(void 0!==a&&t.s.toLowerCase()!==a)continue;let s=i+1;for(;s<e.length&&e[s].s===t.s;)s++;const l=s<e.length?e[s].t:r,c=Math.max(t.t,o.start);l<=o.start||c>o.end||n.push({start:c,end:Math.min(l,o.end),s:t.s})}return n}function Gp(e){return Math.ceil(5.8*e.length)+10}const Yp=new WeakMap;function Xp(e){const t=Yp.get(e);t&&t.generation++,Yp.delete(e),function(e){const t=Sp.get(e);t?.statistics.pause(),t?.history.pause()}(e),function(e){const t=sp.get(e);t&&t.generation++,sp.delete(e)}(e)}function Kp(e,t){const o=Wp(e.raw).filter(e=>"calendar"===e.type&&e.entity).map(e=>e.entity.trim());if(0===o.length)return[];const r=lp(e,o,t.range,t.live,t.zone);return Wp(e.raw).filter(e=>"calendar"===e.type&&e.entity).map(e=>{return{a:e,events:(o=r.get(e.entity.trim())??[],n=t.range,a=e.match,o.filter(e=>Math.max(e.end,e.start)>=n.start&&e.start<=n.end&&function(e,t){const o=(t??"").split(",").map(e=>e.trim().toLowerCase()).filter(e=>""!==e);if(0===o.length)return!0;const r=e.toLowerCase();return o.some(e=>r.includes(e))}(e.summary,a)))};var o,n,a})}function Jp(e,t,o){if(void 0===o)return Z;const r=(t.range.end-t.range.start)/100,n=Kp(e,t).flatMap(({a:e,events:t})=>function(e,t,o){return e.filter(e=>e.end>e.start?t>=e.start&&t<e.end:Math.abs(t-e.start)<=o)}(t,o,r).map(t=>({event:t,color:Le(e.color??Fp.calendar)})));return cp(e.hass,n)}const Qp=e=>Math.round(1e4*e)/100+"%";function em(e,t){return e.entity&&t.find(t=>t.entity.entityId===e.entity.trim())||t[0]}function tm(e,t,o,r){const n=e.points.filter(e=>null!==e.v&&(r||!e.carried&&(e.t!==o.end||"last"===t)));if(0!==n.length)return"first"===t?n[0]:"last"===t?n[n.length-1]:n.reduce((e,o)=>("max"===t?o.v>e.v:o.v<e.v)?o:e)}function om(e,t,o,r){const n=Wp(e.raw),a=!0===e.raw.zones&&t.series[0]?function(e,t){const[o,r]=t.domain;return e.map((n,a)=>{const i=Math.max(o,Number.isFinite(n.from)?n.from:o),s=Math.min(r,a+1<e.length?e[a+1].from:r);if(!(s>i))return q``;const l=t.y(s),c=t.y(i);return q`<rect class="zone" x="0" width=${ui} y=${l} height=${c-l} fill=${Le(n.color)}></rect>`})}(t.series[0].entity.bands,o):[];if(0===n.length&&0===a.length)return{behind:Z,front:Z,overlay:Z};const i=[...a],s=[],l=[],{range:c}=t,d=e=>o.x(e),[u,h]=o.domain,p=function(e,t,o){const r=[...new Set(Wp(e.raw).filter(e=>"state"===e.type&&e.entity).map(e=>e.entity.trim()))];if(0===r.length)return new Map;const n=r.join(",");let a=Yp.get(e.host);if(!a||a.shape!==n||t.start<a.from||!o&&t.end>a.to+6e4||o&&a.to!==1/0){const i=(a?.generation??0)+1,s={shape:n,from:t.start,to:o?1/0:t.end,status:"loading",data:new Map,generation:i};a=s,Yp.set(e.host,s);const l=e.hass.callWS?.({type:"history/history_during_period",start_time:new Date(t.start).toISOString(),end_time:new Date(t.end).toISOString(),entity_ids:r,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});l&&l.then(t=>{if(Yp.get(e.host)===s&&s.generation===i){for(const e of r){const o=(t?.[e]??[]).map(e=>({t:Math.round(1e3*(e.lu??e.lc??0)),s:String(e.s??"")})).filter(e=>e.t>0);s.data.set(e,o.slice(-2e3))}s.status="ready",e.requestUpdate()}},()=>{Yp.get(e.host)===s&&(s.status="error")})}const i=a;if("ready"===i.status&&o)for(const s of r){const t=e.hass.states[s];if(!t)continue;const o=Date.parse(t.last_changed??t.last_updated??""),r=i.data.get(s)??[],n=r[r.length-1];Number.isFinite(o)&&(!n||o>n.t&&n.s!==t.state)&&(r.push({t:o,s:t.state}),i.data.set(s,r))}return i.data}(e,c,t.live),m=new Map(Kp(e,t).map(({a:e,events:t})=>[e,t])),f=Ap(e,t),g=Math.min(c.end,Date.now()),y=Bp(t),v=[],_=(e,t,o,r)=>{const n=o.slice(0,2e3);if(s.push(q`${n.map(e=>q`<line class="mark-line ${r}" x1=${d(e)} x2=${d(e)} y1="0" y2=${hi} stroke=${t}></line>`)}`),e.label&&n.length<=60)for(const a of n)v.push({t:a,label:e.label,color:t})};for(const x of n){const r=Le(x.color??Fp[x.type]),n="line"===x.type?f.get(Ep(x)??""):void 0,a=n&&Cp(n,o,r,!1!==x.dash,x.zone,zp(x,e.hass,y));if(a)a.zone&&i.push(a.zone),s.push(a.line),x.label&&l.push(R`<span
            class="annotation-label threshold ${a.top<.12?"below":""}"
            style="top:${Qp(a.top)};--cd-annotation:${r}"
            >${x.label}</span
          >`);else if("line"===x.type){const t=qp(x.value,e.hass,y);if(void 0===t||t<u||t>h)continue;const n=o.y(t);if(s.push(q`<line class="threshold ${!1===x.dash?"":"dashed"}" x1="0" x2=${ui} y1=${n} y2=${n} stroke=${r}></line>`),x.label){const e=n/hi;l.push(R`<span
            class="annotation-label threshold ${e<.12?"below":""}"
            style="top:${Qp(e)};--cd-annotation:${r}"
            >${x.label}</span
          >`)}}else if("band"===x.type){const t=void 0===x.from?u:qp(x.from,e.hass,y),n=void 0===x.to?h:qp(x.to,e.hass,y);if(void 0===t||void 0===n)continue;const a=Math.max(u,Math.min(t,n)),s=Math.min(h,Math.max(t,n));if(!(s>a))continue;const c=o.y(s);i.push(q`<rect class="band" x="0" width=${ui} y=${c} height=${o.y(a)-c} fill=${r}></rect>`),x.label&&l.push(R`<span class="annotation-label band" style="top:${Qp(c/hi)};--cd-annotation:${r}"
            >${x.label}</span
          >`)}else if("time"===x.type)_(x,r,Zp(Ip(x.times),c,t.zone),"time");else if("state"===x.type){const e=Vp(p.get(x.entity.trim())??[],x.state,c,g);x.shade&&i.push(q`${e.map(e=>q`<rect class="state-shade" x=${d(e.start)} width=${Math.max(0,d(e.end)-d(e.start))} y="0" height=${hi} fill=${r}></rect>`)}`),_(x,r,e.map(e=>e.start).filter(e=>e>c.start),"state")}else if("calendar"===x.type){const e=m.get(x)??[],t=e.filter(e=>ip(e)||x.shade&&e.end>e.start);i.push(q`${t.map(e=>{const t=d(Math.max(e.start,c.start)),o=d(Math.min(e.end,c.end));return q`<rect class="calendar-shade" x=${t} width=${Math.max(0,o-t)} y="0" height=${hi} fill=${r}></rect>`})}`);const o=e.filter(e=>!ip(e)&&e.start>=c.start);if(s.push(q`${o.map(e=>q`<line class="mark-line calendar" x1=${d(e.start)} x2=${d(e.start)} y1="0" y2=${hi} stroke=${r}></line>`)}`),e.length<=60)for(const n of e){const e=x.label||n.summary;e&&v.push({t:Math.max(n.start,c.start),label:e,color:r})}}else if("point"===x.type){const n=em(x,t.series),a=n&&tm(n,x.at??"max",c,void 0!==t.group);if(!n||!a)continue;const i=d(a.t)/ui,s=o.y(a.v)/hi;if(!(i>=0&&i<=1&&s>=0&&s<=1))continue;const u=Kt(Gt(a.v,n.entity.decimals,e.hass),n.entity.unit),h=i<.1?"start":i>.9?"end":"";l.push(R`<span class="annotation-dot" style="left:${Qp(i)};top:${Qp(s)};background:${r}"></span>
          <span
            class="annotation-label point ${h} ${s<.2?"below":""}"
            style="left:${Qp(i)};top:${Qp(s)};--cd-annotation:${r}"
            >${x.label?R`<span class="point-name">${x.label}</span> `:Z}${u}</span
          >`)}}const b=function(e,t,o=2){const r=e.map((e,t)=>t).sort((t,o)=>e[t].x-e[o].x),n=Array.from({length:o},()=>-1/0),a=e.map(()=>{});for(const i of r){const{x:o,width:r}=e[i],s=o+2+r>t?o-2-r:o+2,l=n.findIndex(e=>s>=e+4);l<0||(n[l]=s+r,a[i]=l)}return a}(v.map(e=>({x:d(e.t)/ui*r,width:Gp(e.label)})),r);return v.forEach((t,o)=>{const n=b[o];if(void 0===n)return;const a=d(t.t)/ui,i=a*r+2+Gp(t.label)>r;l.push(R`<span
        class="annotation-label mark ${i?"end":""}"
        style="left:${Qp(a)};top:${15*n}px;--cd-annotation:${t.color}"
        title=${Ye(e.hass,"annotation_at",{label:t.label,time:bl(t.t,e.hass)})}
        >${t.label}</span
      >`)}),{behind:i.length?q`<g class="annotations-behind">${i}</g>`:Z,front:s.length?q`<g class="annotations-front">${s}</g>`:Z,overlay:l.length?R`<div class="annotation-labels">${l}</div>`:Z}}const rm=a`
  .plot .zone {
    opacity: 0.1;
  }
  .plot .band {
    opacity: 0.14;
  }
  .plot .state-shade {
    opacity: 0.12;
  }
  .plot .calendar-shade {
    opacity: 0.1;
  }
  .plot .threshold {
    stroke-width: 1.5;
  }
  .plot .threshold.dashed {
    stroke-dasharray: 6 4;
  }
  .plot .threshold.stepped {
    stroke-linejoin: round;
  }
  .plot .threshold-zone {
    opacity: 0.1;
  }
  .plot .mark-line {
    stroke-width: 1;
    stroke-dasharray: 3 3;
    opacity: 0.9;
  }
  .annotation-labels {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .annotation-label {
    position: absolute;
    font-size: 10px;
    line-height: 1.2;
    padding: 1px 4px;
    border-radius: 3px;
    white-space: nowrap;
    max-width: 45%;
    overflow: hidden;
    text-overflow: ellipsis;
    color: color-mix(in srgb, var(--cd-annotation) 75%, var(--primary-text-color));
    background: color-mix(in srgb, var(--card-background-color, #fff) 82%, transparent);
  }
  .annotation-label.threshold {
    right: 2px;
    transform: translateY(calc(-100% - 1px));
  }
  .annotation-label.threshold.below {
    transform: translateY(1px);
  }
  .annotation-label.band {
    left: 2px;
    transform: translateY(1px);
  }
  .annotation-label.mark {
    transform: translateX(2px);
    max-width: none;
  }
  .annotation-label.mark.end {
    transform: translateX(calc(-100% - 2px));
  }
  .tooltip-events {
    margin-top: 2px;
    padding-top: 2px;
    border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
  }
  .tooltip-event .event-swatch {
    border-radius: 2px;
  }
  .tooltip-event-more {
    color: var(--secondary-text-color);
  }
  .annotation-dot {
    position: absolute;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    border: 2px solid var(--card-background-color, #fff);
    transform: translate(-50%, -50%);
  }
  .annotation-label.point {
    transform: translate(-50%, calc(-100% - 7px));
    font-weight: 500;
    color: var(--primary-text-color);
    border: 1px solid color-mix(in srgb, var(--cd-annotation) 60%, transparent);
    background: color-mix(in srgb, var(--card-background-color, #fff) 90%, transparent);
  }
  .annotation-label.point .point-name {
    color: var(--secondary-text-color);
    font-weight: 400;
  }
  .annotation-label.point.below {
    transform: translate(-50%, 7px);
  }
  .annotation-label.point.start {
    transform: translate(-6px, calc(-100% - 7px));
  }
  .annotation-label.point.end {
    transform: translate(calc(-100% + 6px), calc(-100% - 7px));
  }
  .annotation-label.point.start.below {
    transform: translate(-6px, 7px);
  }
  .annotation-label.point.end.below {
    transform: translate(calc(-100% + 6px), 7px);
  }
`
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */,nm="important",am=" !"+nm,im=me(class extends fe{constructor(e){if(super(e),e.type!==de||"style"!==e.name||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,o)=>{const r=e[o];return null==r?t:t+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${r};`},"")}update(e,[t]){const{style:o}=e.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(t)),this.render(t);for(const r of this.ft)null==t[r]&&(this.ft.delete(r),r.includes("-")?o.removeProperty(r):o[r]=null);for(const r in t){const e=t[r];if(null!=e){this.ft.add(r);const t="string"==typeof e&&e.endsWith(am);r.includes("-")||t?o.setProperty(r,t?e.slice(0,-11):e,t?nm:""):o[r]=e}}return B}});class sm{constructor(e){this.host=e,e.addController(this)}hostConnected(){var e;this.stop=(e=()=>this.host.requestUpdate(),"undefined"==typeof window?()=>{}:(window.addEventListener(Be,e),()=>window.removeEventListener(Be,e)))}hostDisconnected(){this.stop?.(),this.stop=void 0}}const lm=Object.keys(Ue),cm=Object.keys(Ae),dm="custom",um={text:{}},hm={entity:{domain:["sensor","input_number","number"]}};function pm(e){return"string"==typeof e&&""!==e.trim()&&!Number.isFinite(Number(e))}const mm={icon:{}};function fm(e){return void 0===e?"none":lm.find(t=>Ue[t]&&$s(Ue[t],e))??"custom"}function gm(e){return cm.includes(e)}class ym extends le{constructor(){super(),this.languageController=new sm(this),this._customOpen=new Set,this._entityOpen=new Set}willUpdate(e){e.has("bands")&&(this._customOpen.size&&(this._customOpen=new Set),this._entityOpen.size&&(this._entityOpen=new Set))}_entityValue(e){const t=this.hass?.states[e]?.state,o=void 0===t||""===t.trim()?NaN:Number(t);return Number.isFinite(o)?o:void 0}_t(e){return Ye(this.hass,e)}_getSelectors(){const e=`${Ge(this.hass)}|${this.unit??""}`;if(this._selectors?.key===e)return this._selectors;const t=lm.map(e=>({value:e,label:this._t(`editor_preset_${e}`)})),o=e=>({select:{mode:"dropdown",options:e}});return this._selectors={key:e,preset:o(t),presetCustom:o([...t,{value:dm,label:this._t("editor_preset_custom")}]),color:o([...cm,dm].map(e=>({value:e,label:this._t(`editor_color_${e}`)}))),from:{number:{mode:"box",step:"any",...this.unit?{unit_of_measurement:this.unit}:{}}}},this._selectors}_emit(e){this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:e&&e.length?e:void 0}}))}_presetChanged(e){e.stopPropagation();const t=e.detail?.value;if(!t||t===dm||!lm.includes(t))return;if(t===fm(this.bands))return;const o=Ue[t];this._emit(o?structuredClone(o):void 0)}_updateBand(e,t,o){const r=[...this.bands??[]],n={...r[e]};null==o||""===o?delete n[t]:n[t]=o,r[e]=n,this._emit(r)}_fromChanged(e,t){t.stopPropagation();const o=Number(t.detail?.value);""!==t.detail?.value&&null!=t.detail?.value&&Number.isFinite(o)&&this._updateBand(e,"from",o)}_fromEntityChanged(e,t){t.stopPropagation();const o=t.detail?.value;"string"==typeof o&&""!==o&&this._updateBand(e,"from",o)}_toggleFromMode(e){const t=this.bands?.[e]?.from,o=new Set(this._entityOpen);pm(t)?this._updateBand(e,"from",this._entityValue(t)??0):o.delete(e)||o.add(e),this._entityOpen=o}_colorChanged(e,t){t.stopPropagation();const o=t.detail?.value,r=this.bands?.[e]?.color??"primary";if(!o)return;const n=new Set(this._customOpen);o!==dm?(n.delete(e),this._customOpen=n,o!==r&&this._updateBand(e,"color",o)):gm(r)&&(this._customOpen=n.add(e))}_customColorChanged(e,t){t.stopPropagation();const o="string"==typeof t.detail?.value?t.detail.value.trim():"";if(!o)return;const r=new Set(this._customOpen);r.delete(e),this._customOpen=r,this._updateBand(e,"color",o)}_iconChanged(e,t){t.stopPropagation(),this._updateBand(e,"icon",t.detail?.value)}_labelChanged(e,t){t.stopPropagation(),this._updateBand(e,"label",t.detail?.value)}_removeBand(e){const t=[...this.bands??[]];t.splice(e,1),this._emit(t)}_addBand(){const e=[...this.bands??[]],t=e[e.length-1]?.from,o="number"==typeof t?t:pm(t)?this._entityValue(t)??NaN:"string"==typeof t&&""!==t.trim()?Number(t):NaN;e.push({from:Number.isFinite(o)?o+10:0,color:"primary"}),this._emit(e)}_duplicateWarning(){const e=new Set;for(const t of this.bands??[]){const o="string"!=typeof t.from||pm(t.from)?t.from:Number(t.from);if("number"==typeof o&&Number.isFinite(o)){if(e.has(o))return R`<ha-alert class="warning" data-warning="bands" alert-type="warning"
          >${Ye(this.hass,"editor_warn_band_same_start",{from:String(o)})}</ha-alert
        >`;e.add(o)}}return Z}_renderBand(e,t,o){const r=!gm(e.color)||this._customOpen.has(t),n=pm(e.from)?e.from:void 0,a=void 0!==n||this._entityOpen.has(t);return R`<div class="band">
      <span
        class="swatch"
        role="img"
        aria-label=${gm(e.color)?this._t(`editor_color_${e.color}`):e.color}
        style=${im({"--swatch":Le(e.color)})}
      ></span>
      <ha-selector
        .required=${!1}
        data-role="from"
        .hass=${this.hass}
        .label=${this._t("editor_band_from")}
        .selector=${o.from}
        .value=${void 0!==n?this._entityValue(n):e.from}
        .disabled=${a}
        @value-changed=${e=>this._fromChanged(t,e)}
      ></ha-selector>
      <ha-selector
        .required=${!0}
        data-role="color"
        .hass=${this.hass}
        .label=${this._t("editor_band_color")}
        .selector=${o.color}
        .value=${r?dm:e.color}
        @value-changed=${e=>this._colorChanged(t,e)}
      ></ha-selector>
      <ha-selector
        .required=${!1}
        data-role="label"
        .hass=${this.hass}
        .label=${this._t("editor_band_label")}
        .selector=${um}
        .value=${e.label??""}
        @value-changed=${e=>this._labelChanged(t,e)}
      ></ha-selector>
      <ha-selector
        .required=${!1}
        data-role="icon"
        .hass=${this.hass}
        .label=${this._t("editor_band_icon")}
        .selector=${mm}
        .value=${e.icon??""}
        @value-changed=${e=>this._iconChanged(t,e)}
      ></ha-selector>
      <ha-icon-button
        class="from-mode"
        .path=${a?"M4,17V9H2V7H6V17H4M22,15C22,16.11 21.1,17 20,17H16V15H20V13H18V11H20V9H16V7H20A2,2 0 0,1 22,9V10.5A1.5,1.5 0 0,1 20.5,12A1.5,1.5 0 0,1 22,13.5V15M14,15V17H8V13C8,11.89 8.9,11 10,11H12V9H8V7H12A2,2 0 0,1 14,9V11C14,12.11 13.1,13 12,13H10V15H14Z":"M3.9,12C3.9,10.29 5.29,8.9 7,8.9H11V7H7A5,5 0 0,0 2,12A5,5 0 0,0 7,17H11V15.1H7C5.29,15.1 3.9,13.71 3.9,12M8,13H16V11H8V13M17,7H13V8.9H17C18.71,8.9 20.1,10.29 20.1,12C20.1,13.71 18.71,15.1 17,15.1H13V17H17A5,5 0 0,0 22,12A5,5 0 0,0 17,7Z"}
        .label=${this._t(a?"editor_band_from_number":"editor_band_from_entity")}
        aria-pressed=${a?"true":"false"}
        @click=${()=>this._toggleFromMode(t)}
      ></ha-icon-button>
      <ha-icon-button
        class="remove"
        .path=${Zl}
        .label=${this._t("editor_remove_band")}
        @click=${()=>this._removeBand(t)}
      ></ha-icon-button>
      ${a?R`<ha-selector
              .required=${!1}
              class="from-entity"
              data-role="from-entity"
              .hass=${this.hass}
              .label=${this._t("editor_band_from_entity_label")}
              .selector=${hm}
              .value=${n??""}
              @value-changed=${e=>this._fromEntityChanged(t,e)}
            ></ha-selector>`:Z}
      ${r?R`<ha-selector
              .required=${!1}
              class="custom"
              data-role="custom-color"
              .hass=${this.hass}
              .label=${this._t("editor_band_custom_color")}
              .selector=${um}
              .value=${gm(e.color)?Le(e.color):e.color}
              @value-changed=${e=>this._customColorChanged(t,e)}
            ></ha-selector>`:Z}
    </div>`}render(){const e=this._getSelectors(),t=fm(this.bands);return R`<ha-selector
        .required=${!0}
        data-role="preset"
        .hass=${this.hass}
        .label=${this._t("editor_preset")}
        .selector=${t===dm?e.presetCustom:e.preset}
        .value=${t}
        @value-changed=${this._presetChanged}
      ></ha-selector>
      ${(this.bands??[]).map((t,o)=>this._renderBand(t,o,e))} ${this._duplicateWarning()}
      <button type="button" class="add-band" @click=${this._addBand}>${this._t("editor_add_band")}</button>`}}ym.properties={hass:{attribute:!1},bands:{attribute:!1},unit:{attribute:!1},_customOpen:{state:!0},_entityOpen:{state:!0}},ym.styles=a`
    :host {
      display: block;
      container-type: inline-size;
    }
    .warning {
      display: block;
      margin-top: 12px;
    }
    /* Two lines per band: where it starts and its colour, then its label and icon. */
    .band {
      display: grid;
      grid-template-columns: 20px minmax(0, 1fr) minmax(0, 1fr) auto auto;
      grid-template-areas:
        'swatch from color mode remove'
        '. label icon icon icon';
      gap: 8px;
      align-items: center;
      margin-top: 12px;
    }
    .band + .band {
      padding-top: 12px;
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
    }
    .swatch {
      grid-area: swatch;
    }
    [data-role='from'] {
      grid-area: from;
    }
    [data-role='color'] {
      grid-area: color;
    }
    [data-role='label'] {
      grid-area: label;
    }
    [data-role='icon'] {
      grid-area: icon;
    }
    .from-mode {
      grid-area: mode;
    }
    .remove {
      grid-area: remove;
    }
    /* Narrow: the start keeps its buttons; the colour, label and icon each get a line wide enough to read. */
    @container (max-width: 420px) {
      .band {
        grid-template-areas:
          'swatch from from mode remove'
          '. color color color color'
          '. label label label label'
          '. icon icon icon icon';
      }
    }
    .swatch {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: var(--swatch);
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      box-sizing: border-box;
    }
    /* Optional extra lines go below the two named ones, so a band without them has no gap. */
    .custom,
    .from-entity {
      grid-column: 2 / -1;
    }
    .add-band {
      margin-top: 8px;
      padding: 6px 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 8px;
      background: none;
      color: var(--primary-color);
      font: inherit;
      cursor: pointer;
    }
    .add-band:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
  `,customElements.get("cd-bands-editor")||customElements.define("cd-bands-editor",ym);const vm={line:["value","dash","history","zone"],band:["from","to"],time:["times"],state:["entity","state","shade"],point:["at","series"],calendar:["calendar","calendar_match","calendar_shade"]},_m={series:"entity",calendar:"entity",calendar_match:"match",calendar_shade:"shade"},bm=e=>_m[e]??e,xm={dash:!0,shade:!1,at:"max",history:!1,zone:"none",calendar_shade:!1};function wm(e,t,o){return{select:{mode:"dropdown",options:o.map(o=>({value:o,label:Ye(e,`editor_annotation_${t}_${o}`)}))}}}const $m=new Map;function km(e,t){const o={...e};return t.length?o.annotations=t:delete o.annotations,o}function Mm(e,t,o){if("calendar"===e){return{type:e,entity:Object.keys(o?.states??{}).find(e=>e.startsWith("calendar."))??"calendar.example"}}if("line"===e)return{type:e,value:0};if("band"===e)return{type:e,from:0,to:1};if("time"===e)return{type:e,times:["07:00"]};if("state"===e){const o=(t.entities??[])[0];return{type:e,entity:"string"==typeof o?o:o?.entity??"sensor.example",state:"on"}}return{type:e,at:"max"}}function zm(e){const t=Array.isArray(e.config.annotations)?e.config.annotations:[],o=(e.config.entities??[]).map(e=>"string"==typeof e?e:e.entity),r=t=>Ye(e.hass,t),n=(o,r)=>{const n=[...t];r?n[o]=r:n.splice(o,1),e.commit(km(e.config,n))};return R`<style>
      .annotations-title {
        font-weight: 500;
        margin: 16px 0 4px;
      }
      .annotation {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        gap: 4px;
        align-items: start;
        padding: 8px 0;
        border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      }
      .annotation-bands-title {
        margin: 8px 0 0;
        color: var(--secondary-text-color);
      }
      .annotation-add {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        margin-top: 8px;
        color: var(--secondary-text-color);
      }
      .annotation-add button {
        padding: 4px 10px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
        border-radius: 8px;
        background: none;
        color: var(--primary-color);
        font: inherit;
        cursor: pointer;
      }
      .annotation-add button:focus-visible {
        outline: 2px solid var(--primary-color, #03a9f4);
        outline-offset: 2px;
      }
    </style>
    <div class="annotations">
      <div class="annotations-title">${r("editor_annotations")}</div>
      ${t.map((t,a)=>R`<div class="annotation" data-index=${a}>
            <div class="annotation-fields">
              <ha-form
                data-section="annotation"
                .hass=${e.hass}
                .data=${function(e){const t={type:e.type};for(const o of[...vm[e.type],"label","color"]){let r=e[bm(o)];"times"===o?r=Ip(e.times).join(", "):"value"!==o&&"from"!==o&&"to"!==o||void 0===r||(r=String(r)),t[o]=r??xm[o]}return t}(t)}
                .schema=${function(e,t,o){const r=`${e}|${Ge(t)}|${o.join(",")}`;let n=$m.get(r);if(n)return n;const a={value:{text:{}},from:{text:{}},to:{text:{}},times:{text:{}},entity:{entity:{}},series:{entity:{include_entities:o}},calendar:{entity:{domain:"calendar"}},calendar_match:{text:{}},calendar_shade:{boolean:{}},state:{text:{}},shade:{boolean:{}},dash:{boolean:{}},at:wm(t,"at",Lp),history:{boolean:{}},zone:wm(t,"zone",["none",...kp])};return n=[{name:"type",selector:wm(t,"type",Np)},...vm[e].map(e=>({name:e,selector:a[e]})),{type:"grid",name:"",schema:[{name:"label",selector:{text:{}}},{name:"color",selector:{text:{}}}]}],$m.set(r,n),n}(Np.includes(t.type)?t.type:"line",e.hass,o)}
                .computeLabel=${e=>r(`editor_annotation_${e.name}`)}
                .computeHelper=${t=>Bl(e.hass,`editor_annotation_${t.name}`)}
                @value-changed=${e=>{e.stopPropagation(),n(a,function(e,t){const o=e.type??t.type,r={type:o},n=o===t.type?[...vm[o],"label","color"]:["label","color"];for(const a of n){let t=e[a];"string"==typeof t&&(t=t.trim()),void 0!==t&&""!==t&&t!==xm[a]&&("value"!==a&&"from"!==a&&"to"!==a||!Number.isFinite(Number(t))||(t=Number(t)),"times"===a&&(t=Ip(t)),r[bm(a)]=t)}return o===t.type&&void 0!==t.severity&&(r.severity=t.severity),r}(e.detail?.value??{},t))}}
              ></ha-form>
              ${"line"===t.type&&void 0!==t.zone?R`<div class="annotation-bands">
                      <div class="annotation-bands-title">${r("editor_annotation_severity")}</div>
                      <cd-bands-editor
                        .hass=${e.hass}
                        .bands=${t.severity}
                        @value-changed=${e=>{e.stopPropagation(),n(a,function(e,t){const o={...e};return t&&t.length?o.severity=t:delete o.severity,o}(t,e.detail?.value))}}
                      ></cd-bands-editor>
                    </div>`:Z}
            </div>
            <ha-icon-button
              class="remove"
              .path=${Zl}
              .label=${r("editor_annotation_remove")}
              @click=${()=>n(a)}
            ></ha-icon-button>
          </div>`)}
      <div class="annotation-add">
        <span>${r("editor_annotation_add")}</span>
        ${Np.map(o=>R`<button
              type="button"
              data-type=${o}
              @click=${()=>e.commit(km(e.config,[...t,Mm(o,e.config,e.hass)]))}
            >
              + ${r(`editor_annotation_add_${o}`)}
            </button>`)}
      </div>
    </div>`}const Em=Mr,Sm=["below","above"],Am=["linear","recent"],jm=864e5,Cm={day:108e5,week:2*jm,month:7*jm,year:30*jm},Nm=e=>"string"==typeof e&&/^[a-z_]+\.[a-z0-9_]+$/.test(e.trim()),Lm=e=>"object"==typeof e&&null!==e&&!Array.isArray(e);function Fm(e){const t=e.goal;if(Lm(t))return{...void 0!==t.target?{target:t.target}:{},period:t.period??"month",direction:t.direction??"below",project:t.project??"linear"}}function Tm(e){const t=Lm(e.goal)?e.goal.target:void 0;return Nm(t)?[t.trim()]:[]}function Om(e,t){if("number"==typeof e.target)return e.target;if(!Nm(e.target))return;const o=Number(t?.states[e.target.trim()]?.state);return Number.isFinite(o)&&""!==t?.states[e.target.trim()]?.state?o:void 0}function Pm(e,t){for(let o=e.length-1;o>=0;o--){const r=e[o];if(r.t<=t&&null!==r.v)return r}}function Dm(e,t,o,r,n){const a=Pm(e,Math.min(o,t.end));if(!a)return;const i=a.v;if(o>=t.end)return{at:a,end:i};const s=a.t-t.start;if(s<=0)return{at:a,end:i};let l=i/s;if("recent"===r){const o=Math.max(t.start,a.t-Cm[n]),r=Pm(e,o),s=r?r.v:0;a.t>o&&(l=(i-s)/(a.t-o))}return{at:a,end:i+l*(t.end-a.t)}}function Um(e,t,o){return{share:0===t?0===e?0:Math.sign(e):(e-t)/Math.abs(t),good:"below"===o?e<=t:e>=t}}function Im(e){if(!e)return[];const t=e.range.start;return[0,e.target,e.projection?.end].filter(e=>"number"==typeof e&&Number.isFinite(e)).map(e=>({t:t,v:e}))}const Hm=(e,t,o)=>Kt(Gt(e,t.decimals,o),t.unit);function Wm(e,t){if(void 0===e.target||!e.projection)return;const{share:o,good:r}=Um(e.projection.end,e.target,e.goal.direction),n=Hm(e.projection.end,e.entity,t),a=function(e,t){const o={style:"percent",maximumFractionDigits:0};try{return new Intl.NumberFormat(t?.locale?.language??t?.language??"en",o).format(e)}catch{return new Intl.NumberFormat("en",o).format(e)}}(Math.abs(o),t);return{text:Ye(t,`goal_${e.ended?"ended":"pace"}_${o>0?"over":o<0?"under":"on"}`,{value:n,percent:a}),good:r}}function Rm(e,t){if(!e||void 0===e.target)return Z;const{start:o,end:r}=e.range,n=t.x(o),a=t.x(r),i=t.y(0),s=t.y(e.target);return q`<g class="goal">
    <path class="goal-ideal" d="M${n} ${i}L${a} ${s}" fill="none"></path>
    <path class="goal-target" d="M${n} ${s}L${a} ${s}" fill="none"></path>
  </g>`}function qm(e,t){const o=e?.projection;if(!e||!o||e.ended)return Z;const r=void 0===e.target||Um(o.end,e.target,e.goal.direction).good;return q`<path
    class="goal-projection ${r?"good":"bad"}"
    d="M${t.x(o.at.t)} ${t.y(o.at.v)}L${t.x(e.range.end)} ${t.y(o.end)}"
    fill="none"
  ></path>`}const Bm=e=>Math.round(1e4*e)/100+"%";function Zm(e,t,o){if(!e)return Z;const r=[];if(void 0!==e.target){const n=t.y(e.target)/hi;n>=0&&n<=1&&r.push(R`<span class="goal-label goal-target-label" style="top:${Bm(n)}"
          >${Ye(o,"goal_target",{value:Hm(e.target,e.entity,o)})}</span
        >`)}const n=e.projection;if(n&&!e.ended){const a=void 0===e.target||Um(n.end,e.target,e.goal.direction).good,i=t.x(e.range.end)/ui,s=t.y(n.end)/hi,l=t.x(n.at.t)/ui,c=t.y(n.at.v)/hi;l>=0&&l<=1&&c>=0&&c<=1&&r.push(R`<span class="goal-dot now" style="left:${Bm(l)};top:${Bm(c)}"></span>`),s>=0&&s<=1&&r.push(R`<span class="goal-dot end ${a?"good":"bad"}" style="left:${Bm(i)};top:${Bm(s)}"></span>
          <span class="goal-label goal-end-label ${a?"good":"bad"}" style="top:${Bm(s)}"
            >${Gt(n.end,e.entity.decimals,o)}</span
          >`)}return r.length?R`<div class="goal-layer" aria-hidden="true">${r}</div>`:Z}const Vm=a`
  .goal-pill {
    display: inline-block;
    margin: 0 0 6px;
    padding: 2px 10px;
    border-radius: 12px;
    font-size: 0.8125em;
    font-weight: 500;
  }
  .goal-pill.good {
    color: var(--success-color, #43a047);
    background: color-mix(in srgb, var(--success-color, #43a047) 15%, transparent);
  }
  .goal-pill.bad {
    color: var(--error-color, #db4437);
    background: color-mix(in srgb, var(--error-color, #db4437) 15%, transparent);
  }
  .goal-ideal {
    stroke: var(--secondary-text-color);
    stroke-width: 1.2px;
    stroke-dasharray: 4 3;
    opacity: 0.8;
  }
  .goal-target {
    stroke: var(--success-color, #43a047);
    stroke-width: 1.4px;
  }
  .goal-projection {
    stroke-width: 2px;
    stroke-dasharray: 2 3;
    stroke-linecap: round;
  }
  .goal-projection.good,
  .goal-dot.end.good,
  .goal-end-label.good {
    stroke: var(--success-color, #43a047);
    color: var(--success-color, #43a047);
  }
  .goal-projection.bad,
  .goal-dot.end.bad,
  .goal-end-label.bad {
    stroke: var(--error-color, #db4437);
    color: var(--error-color, #db4437);
  }
  .goal-layer {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .goal-dot {
    position: absolute;
    width: 8px;
    height: 8px;
    margin: -4px 0 0 -4px;
    border-radius: 50%;
    background: currentColor;
  }
  .goal-dot.now {
    color: var(--primary-color);
  }
  .goal-label {
    position: absolute;
    font-size: 11px;
    line-height: 1;
    transform: translateY(calc(-100% - 4px));
    white-space: nowrap;
  }
  .goal-target-label {
    left: 4px;
    color: var(--success-color, #43a047);
  }
  .goal-end-label {
    right: 6px;
    font-weight: 600;
  }
`,Gm=e=>"object"==typeof e&&null!==e&&!Array.isArray(e),Ym={period:"month",direction:"below",project:"linear"};function Xm(e){const t=e.goal;if(!Gm(t))return{goal_on:!1};const o={goal_on:!0};"number"==typeof t.target&&(o.goal_target=t.target),"string"==typeof t.target&&(o.goal_target_entity=t.target);for(const r of Object.keys(Ym))o[`goal_${r}`]=t[r]??Ym[r];return o}const Km=(e,t,o)=>({select:{mode:"dropdown",options:o.map(o=>({value:o,label:Ye(e,`editor_goal_${t}_${o}`)}))}}),Jm=new Map;function Qm(e){const t=t=>Ye(e.hass,t);return R`<div class="goal" data-section="goal">
    <div style="font-weight: 500; margin: 16px 0 4px">${t("editor_goal")}</div>
    <ha-form
      data-section="goal-options"
      .hass=${e.hass}
      .data=${Xm(e.config)}
      .schema=${function(e,t){const o=`${Ge(e)}|${t}`;let r=Jm.get(o);return r||(r=[{name:"goal_on",selector:{boolean:{}}},...t?[{type:"grid",name:"",schema:[{name:"goal_target",selector:{number:{mode:"box",step:"any"}}},{name:"goal_target_entity",selector:{entity:{domain:["sensor","input_number","number"]}}}]},{type:"grid",name:"",schema:[{name:"goal_period",selector:Km(e,"period",Em)},{name:"goal_direction",selector:Km(e,"direction",Sm)},{name:"goal_project",selector:Km(e,"project",Am)}]}]:[]],Jm.set(o,r)),r}(e.hass,Gm(e.config.goal))}
      .computeLabel=${e=>t(`editor_${e.name}`)}
      .computeHelper=${t=>Bl(e.hass,`editor_${t.name}`)}
      @value-changed=${t=>{t.stopPropagation(),e.commit(function(e,t){const o={...e};if(!0!==t.goal_on)return delete o.goal,o;const r=Xm(e),n={...Gm(e.goal)?e.goal:{}},a="string"==typeof t.goal_target_entity?t.goal_target_entity.trim():"",i="number"==typeof t.goal_target&&Number.isFinite(t.goal_target)?t.goal_target:void 0;let s=n.target;a!==(r.goal_target_entity??"")?s=a||i:i!==r.goal_target&&(s=i??(a||void 0)),void 0===s||""===s?delete n.target:n.target=s;for(const l of Object.keys(Ym)){const e=t[`goal_${l}`];void 0===e||e===Ym[l]?delete n[l]:n[l]=e}return o.goal=n,o}(e.config,t.detail?.value??{}))}}
    ></ha-form>
  </div>`}const ef=2*Math.PI,tf=1440,of=6e4,rf=["on","open","opening","closing","home","playing","heating","cooling","drying","active","running","cleaning","detected"],nf=new Set(["unavailable","unknown"]);function af(e){return void 0===e||""===e||nf.has(e)}function sf(e,t,o,r){const n=e[e.length-1];n&&n.end===t?n.end=o:e.push(r?{start:t,end:o,carried:r}:{start:t,end:o})}function lf(e,t){const o=[];for(const r of e){const e=Math.max(t.start,r.start),n=Math.min(t.end,r.end);if(n<=e)continue;const a=!0===r.carried||r.start<t.start;o.push(a?{start:e,end:n,carried:a}:{start:e,end:n})}return o}function cf(e){return e.filter(e=>!e.carried).length}function df(e,t,o){return(e+gr(e,o)-(t+gr(t,o)))/of}function uf(e,t,o){const r=e.start,n=e.end,a=gr(r,o),i=gr(Math.max(r,n-1e3),o),s=t+gr(t,o),l=(e,t)=>(e=>Math.min(tf,Math.max(0,e)))((e+t-s)/of);if(a===i)return[[l(r,a),l(n,a)]];const c=function(e,t,o){const r=gr(e,o);for(;t-e>1e3;){const n=Math.floor((e+t)/2);gr(n,o)===r?e=n:t=n}return 1e3*Math.floor(t/1e3)}(r,n-1e3,o);return[[l(r,a),l(c,a)],[l(c,i),l(n,i)]].filter(([e,t])=>t>e)}function hf(e){return e/tf*ef}function pf(e,[t,o]){const r=Math.max(0,Math.ceil(t-.5)),n=Math.min(tf,Math.ceil(o-.5));for(let a=r;a<n;a++)e[a]=1}const mf=[15,30,60];function ff(e,t){const o=t*of,r=[];for(let n=e.start;n<e.end;n+=o)r.push(n);return r.push(e.end),r}const gf=new Set(["sum","change"]);function yf(e,t){if("max"===t)return Math.max(...e);if("min"===t)return Math.min(...e);if("first"===t)return e[0];if("last"===t)return e[e.length-1];const o=e.reduce((e,t)=>e+t,0);return gf.has(t)?o:o/e.length}function vf(e){return gf.has(e)}function _f(e){const t=Math.max(0,Math.round(e/of)),o=Math.floor(t/60),r=t-60*o;return 0===o?`${r} m`:r?`${o} h ${r} m`:`${o} h`}function bf(e,t){return[xf(e*Math.sin(t)),xf(-e*Math.cos(t))]}function xf(e){return Math.round(100*e)/100||0}function wf(e,t,o,r){if(t<=0||r<=o)return"";const n=Math.max(0,e);if(r-o>=ef-1e-6){const e=(e,t)=>{const[o,r]=bf(e,0),[n,a]=bf(e,Math.PI);return`M${o} ${r}A${e} ${e} 0 1 ${t} ${n} ${a}A${e} ${e} 0 1 ${t} ${o} ${r}Z`};return n>0?`${e(t,1)}${e(n,0)}`:e(t,1)}const a=r-o>Math.PI?1:0,[i,s]=bf(t,o),[l,c]=bf(t,r),d=`M${i} ${s}A${t} ${t} 0 ${a} 1 ${l} ${c}`;if(0===n)return`${d}L0 0Z`;const[u,h]=bf(n,r),[p,m]=bf(n,o);return`${d}L${u} ${h}A${n} ${n} 0 ${a} 0 ${p} ${m}Z`}const $f=["off","line","time","countdown"],kf=6e4;function Mf(e){const t=e.now_marker;if(void 0!==t&&!$f.includes(t))throw new Error(`"now_marker" must be one of: ${$f.join(", ")}`)}function zf(e,t,o,r,n){if("countdown"===e){const e=function(e,t,o){let r;for(const n of Wp(e)){if("time"!==n.type)continue;const e=Zp(Ip(n.times),{start:t+1,end:t+1728e5},o)[0];void 0!==e&&(!r||e<r.t)&&(r={t:e,label:n.label})}return r}(t,o,r);if(e){const t=_f(Math.ceil((e.t-o)/kf)*kf);return e.label?Ye(n,"now_marker_countdown",{label:e.label,duration:t}):Ye(n,"now_marker_next",{duration:t})}}return"time"===e||"countdown"===e?_l(o,n):""}const Ef=new WeakMap;function Sf(e,t){if(Ef.has(e.host))return;const o=kf-t%kf+50;Ef.set(e.host,setTimeout(()=>{Ef.delete(e.host),"undefined"!=typeof document&&"hidden"===document.visibilityState?Sf(e,Date.now()):e.requestUpdate()},o))}function Af(e){const t=Ef.get(e);void 0!==t&&clearTimeout(t),Ef.delete(e)}function jf(e,t,o,r,n,a=Date.now()){const i=(s=e.raw,$f.includes(s.now_marker)?s.now_marker:"off");var s;if("off"===i||!t.live||!function(e,t){const o=(e.end-e.start)/200;return t>e.start&&t<e.end-o}(o,a))return Z;Sf(e,a);const l=r.x(a)/ui;if(!(l>=0&&l<=1))return Z;const c=zf(i,e.raw,a,t.zone,e.hass),d=c?function(e,t,o,r,n){const a=[];for(const i of Wp(e)){if("time"!==i.type||!i.label)continue;const e=Gp(i.label);for(const s of Zp(Ip(i.times),t,o)){const t=r(s)/ui*n;a.push(t+2+e>n?[t-2-e,t-2]:[t+2,t+2+e])}}return a}(e.raw,o,t.zone,r.x,n):[],u="end"===function(e,t,o,r){const n=[e+8,e+8+t],a=[e-8-t,e-8],i=([e,t])=>r.every(([o,r])=>t+4<=o||e>=r+4),s=n[1]<=o,l=a[0]>=0;return s&&i(n)?"start":l&&i(a)?"end":s?"start":"end"}(l*n,(e=>Math.ceil(6.2*e.length)+18)(c),n,d),h=Math.round(1e4*l)/100+"%";return R`<div class="now-marker" style="left:${h}" title=${_l(a,e.hass)}>
    <span class="now-line"></span>
    <span class="now-dot"></span>
    ${c?R`<span class="now-label ${u?"end":""}" aria-live="off">${c}</span>`:Z}
  </div>`}const Cf=a`
  .now-marker {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 0;
    pointer-events: none;
    transition: left 0.6s ease-out;
    z-index: 1;
  }
  :host([static]) .now-marker {
    transition: none;
  }
  .now-line {
    position: absolute;
    top: 0;
    bottom: 0;
    left: -1px;
    width: 2px;
    background: var(--primary-text-color);
    opacity: 0.85;
  }
  .now-dot {
    position: absolute;
    top: -3px;
    left: -4px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--primary-text-color);
  }
  .now-label {
    position: absolute;
    top: -2px;
    left: 8px;
    font-size: 11px;
    font-weight: 500;
    line-height: 16px;
    padding: 0 8px;
    border-radius: 8px;
    white-space: nowrap;
    color: var(--card-background-color, #fff);
    background: var(--primary-text-color);
  }
  .now-label.end {
    left: auto;
    right: 8px;
  }
`,Nf=[{name:"now_marker",path:["now_marker"],default:"off"}];function Lf(e){return[{name:"now_marker",selector:{select:{mode:"dropdown",options:$f.map(t=>({value:t,label:Ye(e,`editor_now_marker_${t}`)}))}}}]}function Ff(e,t,o){return{select:{mode:"dropdown",options:o.map(o=>({value:o,label:Ye(e,`editor_${t}_${o}`)}))}}}const Tf=[{name:"period_calendar",path:["period","calendar"],default:"rolling"},{name:"period_last",path:["period","last"],default:24},{name:"period_unit",path:["period","unit"],default:"hour"},{name:"period_offset",path:["period","offset"],default:0},{name:"period_until",path:["period","until"],default:"now"},{name:"period_navigate",path:["period","navigate"],default:!1},{name:"source",path:["source"],default:"history"},{name:"energy_flows",path:["energy_flows"]},{name:"group_by",path:["group_by"],default:"none"},{name:"aggregate",path:["aggregate"],default:"mean"}],Of={name:"energy_split",path:["energy_split"],default:!0};function Pf(e){const t=e?.period,o=e?.style,r="energy"===e?.source?"|energy"+(ro.includes(o)?"|split":""):"",n=eo.includes(o)?r||"|energy-able":"";return`${t?.calendar?"calendar":"rolling"}${e?.group_by?"|grouped":""}${n}`}function Df(e,t){const[o,...r]=Pf(t).split("|"),n="calendar"===o,a=r.includes("grouped"),i=r.includes("energy")||r.includes("energy-able")?[...mi,"energy"]:mi;return[{type:"grid",name:"",schema:[{name:"period_calendar",selector:Ff(e,"period_calendar",["rolling",...Mr])},...n?[{name:"period_until",selector:Ff(e,"period_until",zr)}]:[{name:"period_last",selector:{number:{min:1,mode:"box"}}},{name:"period_unit",selector:Ff(e,"period_unit",kr)}],{name:"period_offset",selector:{number:{min:0,mode:"box"}}}]},{name:"period_navigate",selector:{boolean:{}}},{name:"source",selector:Ff(e,"source",i)},...r.includes("energy")?[Uf(e,Jt)]:[],...r.includes("split")?[{name:"energy_split",selector:{boolean:{}}}]:[],{type:"grid",name:"",schema:[{name:"group_by",selector:Ff(e,"group_by",["none",...sn])},...a?[{name:"aggregate",selector:Ff(e,"aggregate",ln)}]:[]]}]}function Uf(e,t){return{name:"energy_flows",selector:{select:{multiple:!0,mode:"list",options:t.map(t=>({value:t,label:Ye(e,`energy_flow_${t}`)}))}}}}const If=[{name:"source",path:["source"],default:"current"},...Tf.filter(e=>e.name.startsWith("period_")&&"period_navigate"!==e.name),{name:"energy_flows",path:["energy_flows"]}];function Hf(e){return"energy"!==e?.source?"current":e.period?.calendar?"calendar":"rolling"}function Wf(e,t){const o=Hf(t),r={name:"source",selector:Ff(e,"source",["current","energy"])};if("current"===o)return[r];return[r,Df(e,{...t,source:"history"})[0],Uf(e,"sankey"===t?.style?io:Jt)]}const Rf=Tf.filter(e=>["period_last","period_unit","source"].includes(e.name));function qf(e){return[{type:"grid",name:"",schema:[{name:"period_last",selector:{number:{min:1,mode:"box"}}},{name:"period_unit",selector:Ff(e,"period_unit",kr)}]},{name:"source",selector:Ff(e,"source",mi)}]}const Bf=[{name:"header",path:["header"],default:"above"},{name:"compact",path:["compact"],default:!1},{name:"legend_toggle",path:["legend_toggle"],default:!1}];function Zf(e,t=!0){return[{type:"grid",name:"",schema:[{name:"header",selector:Ff(e,"header",Mc)},{name:"compact",selector:{boolean:{}}}]},...t?Ya:[]]}const Vf=[{name:"x_axis",path:["x_axis"],default:Zs},{name:"y_axis",path:["y_axis"],default:Vs},{name:"axis_labels",path:["axis_labels"],default:Gs},{name:"grid_horizontal",path:["gridlines","horizontal"],default:Ys},{name:"grid_vertical",path:["gridlines","vertical"],default:Xs},{name:"y_min",path:["y_min"]},{name:"y_max",path:["y_max"]},{name:"tooltip",path:["tooltip"],default:!0}];function Gf(e){return[{type:"grid",name:"",schema:[{name:"x_axis",selector:{boolean:{}}},{name:"y_axis",selector:{boolean:{}}},{name:"grid_horizontal",selector:{boolean:{}}},{name:"grid_vertical",selector:{boolean:{}}}]},{name:"axis_labels",selector:Ff(e,"axis_labels",Bs)},{type:"grid",name:"",schema:[{name:"y_min",selector:{number:{mode:"box",step:"any"}}},{name:"y_max",selector:{number:{mode:"box",step:"any"}}}]},{name:"tooltip",selector:{boolean:{}}}]}const Yf=[{name:"point_action",path:["point_action","action"],default:"none"},{name:"point_action_window",path:["point_action","window"],default:"2h"}];function Xf(e){return[{type:"grid",name:"",schema:[{name:"point_action",selector:Ff(e,"point_action",["none","history"])},{name:"point_action_window",selector:{text:{}}}]}]}const Kf=[{type:"grid",name:"",schema:[{name:"zoom",selector:{boolean:{}}},{name:"overview",selector:{boolean:{}}}]}],Jf=[{name:"zones",selector:{boolean:{}}}];function Qf(e,t){return[{name:"labels",selector:{boolean:{}}},...!0===t?.labels?[{type:"grid",name:"",schema:[{name:"labels_show",selector:Ff(e,"labels_show",Xd)},{name:"labels_position",selector:Ff(e,"labels_position",Kd)}]},{name:"labels_overlap",selector:{boolean:{}}}]:[]]}const eg=[{name:"sync",selector:{text:{}}}];function tg(e,t){return[{name:"multiples",selector:{boolean:{}}},...!0===t?.multiples?[{type:"grid",name:"",schema:[{name:"multiples_scale",selector:Ff(e,"multiples_scale",ep)},{name:"multiples_columns",selector:{number:{min:1,max:6,mode:"box"}}}]}]:[]]}const og=new Map;function rg(e,t,o){const r=`${e}|${Ge(t)}`;let n=og.get(r);return n||(n=o(),og.set(r,n)),n}const ng=["data","look","axes","extras","layout"],ag={data:["period_","source","energy_","group_by","aggregate","compare","readings","bucket","bins","bin_width","days","hours","points_per_hour","cycle_plot_","series_aggregate","entity_aggregate","under_aggregate","measure"],axes:["x_axis","y_axis","axis_labels","grid_horizontal","grid_vertical","y_min","y_max","x_min","x_max","min_range","y_scale","value_axis","value_grid","value_min","value_max","tooltip","point_action","keyboard_nav","trend_y_","trend_tooltip"],extras:["zoom","overview","forecast_","zones","now_","show_now","extremes","anomalies","extrema","average","normal_range"],layout:["sync","header","compact","legend_toggle","table_","multiples","summary_"]};function ig(e,t){return t.endsWith("_")?e.startsWith(t):e===t||e.startsWith(`${t}_`)}function sg(e){const t=e.name||e.schema?.find(e=>e.name)?.name||"";for(const o of ng)if("look"!==o&&ag[o].some(e=>ig(t,e)))return o;return"look"}function lg(e){return e.reduce((e,t)=>e+(t.schema?lg(t.schema):1),0)}const cg=new WeakMap;function dg(e,t){const o=cg.get(t);if(o)return o;const r=t;let n=t;if(lg(r)>=9&&!r.some(e=>"expandable"===e.type)){const t=new Map;for(const e of r){const o=sg(e);t.set(o,[...t.get(o)??[],e])}t.size>1&&(n=ng.filter(e=>t.has(e)).map((o,r)=>({type:"expandable",name:"",flatten:!0,expanded:0===r,title:Ye(e,`editor_chart_group_${o}`),schema:t.get(o)})))}return cg.set(t,n),n}function ug(e,t,o,r,n={}){return R`<ha-form
    data-section=${t}
    .hass=${e.hass}
    .data=${ks(e.config,r)}
    .schema=${dg(e.hass,o)}
    .computeLabel=${t=>Ye(e.hass,n[t.name]??`editor_${t.name}`)}
    .computeHelper=${t=>Bl(e.hass,n[t.name]??`editor_${t.name}`)}
    @value-changed=${t=>{t.stopPropagation();const o=function(e,t){if("energy"!==t.source){if("energy"!==e.source||void 0===t.energy_flows&&void 0===t.energy_split)return t;const o={...t};return delete o.energy_flows,delete o.energy_split,o}if("energy"===e.source)return t;if(to.includes(t.style))return void 0===t.period?{...t,period:{calendar:"day"}}:t;const o={...t,aggregate:"change"};return"column"===t.style||void 0!==t.group_by&&"none"!==t.group_by||(o.group_by="hour"),o}(e.config,Ms(e.config,r,t.detail?.value??{}));o!==e.config&&e.commit(o)}}
  ></ha-form>`}const hg=[...Tf,{name:"compare",path:["compare"],default:[]},{name:"compare_style",path:["compare_style"],default:"grey"},{name:"curve",path:["curve"],default:"smooth"},{name:"color_by",path:["color_by"],default:"series"},{name:"labels",path:["labels"],default:!1},{name:"labels_show",path:["labels_show"],default:"all"},{name:"labels_position",path:["labels_position"],default:"auto"},{name:"labels_overlap",path:["labels_overlap"],default:!1},{name:"line_width",path:["line_width"],default:Di},{name:"dots",path:["dots"],default:!1},...Vf,...Yf,...bd,{name:"y_scale",path:["y_scale"],default:Ks},{name:"zoom",path:["zoom"],default:!1},{name:"overview",path:["overview"],default:!1},...Gu,{name:"zones",path:["zones"],default:!1},...Nf,...wu,...mh,...Kh,{name:"sync",path:["sync"]},...Bf,...Rc,{name:"multiples",path:["multiples"],default:!1},{name:"multiples_scale",path:["multiples_scale"],default:"auto"},{name:"multiples_columns",path:["multiples_columns"]},...Dl];const pg=["none","std","min_max","ci95"],mg={std:["mean"],ci95:["mean"],min_max:["mean","min","max","first","last"]};function fg(e,t,o,r,n,a){return t.map((t,i)=>{return function(e,t){if(!e.length)return null;const o=nn(e.map(e=>e.min??e.v)),r=an(e.map(e=>e.max??e.v));if("min_max"===t)return{lo:o,hi:r};if(e.length<2)return null;const n=e.reduce((e,t)=>e+t.dt,0),a=t=>n>0?t.dt/n:1/e.length,i=e.reduce((e,t)=>e+t.v*a(t),0),s=Math.sqrt(e.reduce((e,t)=>e+(t.v-i)**2*a(t),0)),l="std"===t?s:1.96*s/Math.sqrt(e.length);return{lo:Math.max(o,i-l),hi:Math.min(r,i+l)}}(n?(s=e,l=t,c=o[i],s.filter(e=>e.t>=l&&e.t<c&&null!==e.v&&!e.carried).map(e=>({v:e.v,dt:1,min:e.min??void 0,max:e.max??void 0}))):function(e,t,o,r){const n=Math.min(o,r);if(!(n>t))return[];let a=0;for(;a<e.length&&e[a].t<t;)a++;const i=[],s=e[a-1],l=a<e.length&&e[a].t<n?e[a].t:n;s&&null!==s.v&&l>t&&i.push({v:s.v,dt:l-t});for(let c=a;c<e.length&&e[c].t<n;c++){const t=c+1<e.length&&e[c+1].t<n?e[c+1].t:n,o=e[c].v;null!==o&&i.push({v:o,dt:t-e[c].t})}return i}(e,t,o[i],a),r);var s,l,c})}const gg=(e,t)=>Math.round(e/t*1e4)/100+"%",yg=e=>Math.min(hi,Math.max(0,e));const vg=a`
  /* Caps top and bottom, the stem down the middle; caps at most 14 px wide. */
  .whisker-bar {
    position: absolute;
    box-sizing: border-box;
    max-width: 14px;
    transform: translateX(-50%);
    border-top: 1.5px solid var(--primary-text-color);
    border-bottom: 1.5px solid var(--primary-text-color);
    opacity: 0.8;
    animation: cd-whisker-in var(--cd-duration) var(--cd-easing);
  }
  .whisker-bar::before {
    content: '';
    position: absolute;
    left: calc(50% - 0.75px);
    top: 0;
    bottom: 0;
    border-left: 1.5px solid var(--primary-text-color);
  }
  :host([static]) .whisker-bar {
    animation: none;
  }
  @keyframes cd-whisker-in {
    from {
      opacity: 0;
    }
  }
`;function _g(e,t){return e.map(e=>({name:e.name,color:e.color,v:bg(e.points,t)??0}))}function bg(e,t){for(const o of e)if(o.t===t)return o.v;return null}const xg=a`
  .cost-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 2px 12px;
    padding: 0 0 6px;
    font-size: 0.8125em;
    color: var(--secondary-text-color);
  }
  .cost-band {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  .cost-band .swatch {
    width: 8px;
    height: 8px;
  }
  .tooltip-row.cost-part .tooltip-name {
    padding-left: 10px;
  }
`,wg={hour:66,day:52,week:52,month:60};const $g={hour:"hour",day:"day",week:"day",month:"month"};function kg(e,t,o,r){if("hour"===o)return`${bl(e,r)} – ${_l(t,r)}`;const n="day"===o?{weekday:"short",day:"numeric",month:"short"}:"week"===o?{day:"numeric",month:"short"}:{month:"long",year:"numeric"};let a;try{a=new Intl.DateTimeFormat(r?.locale?.language??"en",{...n,timeZone:fl(r)})}catch{a=new Intl.DateTimeFormat("en",n)}return"week"===o?a.formatRange(e,t-1):a.format(e)}const Mg=(e,t)=>Math.round(e/t*1e4)/100+"%",zg=e=>Math.min(hi,Math.max(0,e));function Eg(e,t,o,r,n,a,i,s){const l=zg(e.y(n)),c=zg(e.y(r));return R`<div
    class="col ${i?`cap-${i}`:""} ${n<=0&&"both"!==i?"down":""}"
    data-series=${s}
    style="left:${Mg(t,ui)};width:${Mg(o,ui)};top:${Mg(l,hi)};height:${Mg(c-l,hi)};background:${a}"
  ></div>`}function Sg(e,t,o,r,n,a){return R`<span
    class="point-label col-label ${a?"below":""}"
    style="left:${Mg(t,ui)};top:${Mg(zg(o),hi)}"
    >${Gt(r,n,e.hass)}</span
  >`}function Ag(e,t,o,r){const n=e.y(r);return n<0||n>hi?R``:R`<div
    class="target-mark"
    style="left:${Mg(t-.1*o,ui)};width:${Mg(1.2*o,ui)};top:${Mg(n,hi)}"
  ></div>`}function jg(e,t,o,r,n,a,i){const s=e.raw,l=t.series,c=l.length,d=!0===s.range,u="bands"===s.color_by,h=vc(e)/ui,p=!0===s.labels&&"percent"!==n&&o.times.length*(a?1:c)<=60,m=e.config.show.target&&"percent"!==n,f=Math.min(Math.max(0,r.domain[0]),r.domain[1]),g=(e,t)=>u?Le(Pe(t,e.entity.bands).color):e.color,y={columns:[],labels:[],targets:[]},v=a?zl(o.values):[];return o.times.forEach((t,n)=>{const s=r.x(t),u=r.x(o.ends[n]);if(a){const[t,i]=Uc(s,u,0,1);let c=-1,d=-1;a.forEach((e,t)=>{const o=e[n];o&&o[1]>o[0]&&(c=t),o&&o[1]<o[0]&&(d=t)}),a.forEach((e,a)=>{const s=e[n];if(!s||s[0]===s[1])return;const u=o.values[a][n],h=a===c?"top":a===d?"bottom":"";y.columns.push(Eg(r,t,i,Math.min(...s),Math.max(...s),g(l[a],u),h,a))});const f=v[n];if(p&&null!==f&&i*h>=24){const o=f>=0?Math.max(0,...a.map(e=>e[n]?.[1]??0)):Math.min(0,...a.map(e=>e[n]?.[1]??0)),s=Math.max(...l.map(e=>e.entity.decimals));y.labels.push(Sg(e,t+i/2,r.y(o),f,s,f<0))}const _=l[0].entity.target;return void(m&&null!==_&&y.targets.push(Ag(r,t,i,_)))}l.forEach((a,l)=>{const v=o.values[l][n];if(null===v)return;const[_,b]=Uc(s,u,l,c);if(a.costParts&&!d){const o=_g(a.costParts,t);let n=f,i=f;const s=o.reduce((e,t,o)=>t.v>0?o:e,-1),c=o.reduce((e,t,o)=>t.v<0?o:e,-1);return o.forEach((e,t)=>{if(0===e.v)return;const o=e.v>0?n:i+e.v,a=e.v>0?n+e.v:i;e.v>0?n+=e.v:i+=e.v;const d=t===s?"top":t===c?"bottom":"";y.columns.push(Eg(r,_,b,o,a,Le(e.color),d,l))}),void(p&&b*h>=24&&y.labels.push(Sg(e,_+b/2,r.y(v>=0?n:i),v,a.entity.decimals,v<0)))}if(d){const e=o.lows[l][n]??v,t=o.highs[l][n]??v;y.columns.push(Eg(r,_,b,e,t,g(a,v),"both",l)),y.columns.push(R`<div
            class="col-mark"
            style="left:${Mg(_,ui)};width:${Mg(b,ui)};top:${Mg(zg(r.y(v)),hi)}"
          ></div>`)}else{if(y.columns.push(Eg(r,_,b,Math.min(f,v),Math.max(f,v),g(a,v),v>=f?"top":"bottom",l)),p&&b*h>=24){const t=go(a.entity,v);y.labels.push(Sg(e,_+b/2,r.y(v),t,a.entity.decimals,v<f))}const t=i?.[l][n];t&&y.columns.push(function(e,t,o,r){const n=yg(e.y(r.hi)),a=yg(e.y(r.lo));return R`<div
    class="whisker-bar"
    style="left:${gg(t,ui)};width:${gg(o,ui)};top:${gg(n,hi)};height:${gg(a-n,hi)}"
  ></div>`}(r,_+b/2,.4*b,t))}m&&null!==a.entity.target&&y.targets.push(Ag(r,_,b,a.entity.target))})}),y}const Cg=Tf.map(e=>"period_last"===e.name?{...e,default:Lc.last}:"period_unit"===e.name?{...e,default:Lc.unit}:"group_by"===e.name||"aggregate"===e.name?{...e,default:"auto"}:e),Ng=[...Cg,Of,{name:"stack",path:["stack"],default:"none"},{name:"color_by",path:["color_by"],default:"series"},{name:"range",path:["range"],default:!1},{name:"column_labels",path:["labels"],default:!1},{name:"rounded",path:["rounded"],default:!0},{name:"error_bars",path:["error_bars"],default:"none"},...Vf,...Yf,...bd,...Nf,...Bf,...Dl,...Rc];function Lg(e){const t=e.period;return t&&"object"==typeof t&&void 0===t.calendar?void 0!==t.last&&void 0!==t.unit?e:{...e,period:{last:Lc.last,unit:Lc.unit,...t}}:e}const Fg=[{name:"column_color",path:["color"]}],Tg=a`
  .columns {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .col {
    position: absolute;
    box-sizing: border-box;
    transform-origin: 50% 100%;
    animation: cd-col-grow var(--cd-duration) var(--cd-easing);
  }
  .col.down {
    transform-origin: 50% 0;
  }
  .col.cap-top {
    border-radius: var(--r) var(--r) 0 0;
  }
  .col.cap-bottom {
    border-radius: 0 0 var(--r) var(--r);
  }
  .col.cap-both {
    border-radius: var(--r);
    opacity: 0.75;
  }
  .col-mark {
    position: absolute;
    height: 0;
    border-top: 2px solid var(--card-background-color, #fff);
    transform: translateY(-1px);
  }
  .target-mark {
    position: absolute;
    height: 0;
    border-top: 2px solid var(--primary-text-color);
    transform: translateY(-1px);
    border-radius: 1px;
  }
  .slot-hover {
    position: absolute;
    top: 0;
    bottom: 0;
    background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
  }
  .point-label.col-label.below {
    transform: translate(-50%, 4px);
  }
  :host([static]) .col {
    animation: none;
  }
  @keyframes cd-col-grow {
    from {
      transform: scaleY(0);
    }
  }
  /* Labels over the plot stay readable above the columns. */
  .axes-inside .y-axis,
  .axes-inside .x-axis {
    z-index: 1;
  }
`,Og={layout:"chart",group:"history",height:240,styles:a`
    ${zi}
    ${kc}
    ${_d}
    ${Yd}
    ${jc}
    ${Tg}
    ${vg}
    ${Cf}
    ${xg}
    ${od}
    ${Cd}
  `,thumbnail:()=>q`
    <path d="M7 36 V22 a2 2 0 0 1 2 -2 h4 a2 2 0 0 1 2 2 V36 Z" fill="var(--primary-color, #03a9f4)" />
    <path d="M19 36 V12 a2 2 0 0 1 2 -2 h4 a2 2 0 0 1 2 2 V36 Z" fill="var(--primary-color, #03a9f4)" />
    <path d="M31 36 V18 a2 2 0 0 1 2 -2 h4 a2 2 0 0 1 2 2 V36 Z" fill="var(--primary-color, #03a9f4)" />
    <path d="M43 36 V8 a2 2 0 0 1 2 -2 h4 a2 2 0 0 1 2 2 V36 Z" fill="var(--warning-color, #f59e0b)" />
    <path d="M55 36 V26 a2 2 0 0 1 2 -2 h2 a2 2 0 0 1 2 2 V36 Z" fill="var(--primary-color, #03a9f4)" />
    <path d="M4 36.5 H62" stroke="var(--secondary-text-color, #888)" stroke-width="1" />`,validate:function(e){if(Mf(e),void 0!==e.group_by&&!(e=>Cc.includes(e))(e.group_by))throw new Error(`"group_by" must be one of: ${Cc.join(", ")}`);if(void 0!==e.aggregate&&!Nc.includes(e.aggregate))throw new Error(`"aggregate" must be one of: ${Nc.join(", ")}`);const t={...e};"auto"!==e.group_by&&"none"!==e.group_by||delete t.group_by,"auto"===e.aggregate&&delete t.aggregate,fi(t),Qs(e),pd(e),Id(e),zc(e),Ul(e),Zc(e),wd(e),$l(e),function(e){if(void 0!==e.error_bars&&!pg.includes(e.error_bars))throw new Error(`"error_bars" must be one of: ${pg.join(", ")}`)}(e);for(const o of["range","rounded","labels"])if(void 0!==e[o]&&"boolean"!=typeof e[o])throw new Error(`"${o}" must be true or false`);if(void 0!==e.color_by&&"series"!==e.color_by&&"bands"!==e.color_by)throw new Error('"color_by" must be one of: series, bands')},editor:function(e){const t="none"===e.config.group_by,o={...e.config,group_by:void 0},r=rg(`column|${Pf(o)}|${t}|${Bc(e.config)}`,e.hass,()=>[...Df(e.hass,o).slice(0,-1),{type:"grid",name:"",schema:[{name:"group_by",selector:Ff(e.hass,"group_by",Cc)},...t?[]:[{name:"aggregate",selector:Ff(e.hass,"aggregate",Nc)}]]},{type:"grid",name:"",schema:[{name:"stack",selector:Ff(e.hass,"stack",wl)},{name:"color_by",selector:Ff(e.hass,"color_by",["series","bands"])}]},{type:"grid",name:"",schema:[{name:"range",selector:{boolean:{}}},{name:"column_labels",selector:{boolean:{}}},{name:"rounded",selector:{boolean:{}}}]},...t?[]:[{name:"error_bars",selector:Ff(e.hass,"error_bars",pg)}],...Gf(e.hass),...Xf(e.hass),...xd,...Lf(e.hass),...Zf(e.hass),...qc(e.config),{type:"grid",name:"",schema:[{name:"summary_text",selector:{text:{}}},{name:"summary_show",selector:{boolean:{}}}]}]);return R`${ug({...e,commit:t=>e.commit(Lg(t))},"chart",r,Ng)}${tc(e,!0)}`},watch:e=>Zn(e),entityFields:e=>({schema:rg("column-entity",e,()=>[{name:"column_color",selector:{text:{}}}]),fields:Fg}),disconnect(e){wi(e),yc(e),ud(e),Af(e),Ed(e)},render:function(e){const t={...e,raw:Pc(e.raw,e.items)},o=t.raw,r=!0===o.range,n=function(e){const t=e.error_bars;return t&&"none"!==t?t:void 0}(o),a=n&&!r&&"none"===(o.stack??"none")&&void 0!==o.group_by&&function(e,t){return mg[e].includes(t)}(n,o.aggregate)?n:void 0,i=Date.now(),s=yi(t,i,{range:r||"min_max"===a,hourly:void 0!==a&&"statistics"===o.source}),l=bi(s,t),c=$i(s,t),d=function(e){const t=new Map;for(const o of e)for(const e of o.costParts??[])t.has(e.name)||t.set(e.name,e.color);return t.size?R`<div class="cost-legend">
    ${[...t].map(([e,t])=>R`<span class="cost-band"><span class="swatch" style="background:${Le(t)}"></span>${e}</span>`)}
  </div>`:Z}(s.series),u=Qc(t,Ec(o),l===Z&&c===Z&&d===Z?Z:R`${l}${c}${d}`),{layout:h,header:p}=u,m=ki(s,t);if(m)return Sc("over"===h.header?{...h,header:"above"}:h,p,m);if(u.table)return Sc(h,p,td(t,s,{heading:kg,now:i}));const f=r?"none":o.stack??"none",g=s.group,y=Dc(s.series.map(e=>e.points),g?1/0:s.range.end),v=g&&y.ends.length?{...s.range,end:Math.max(s.range.end,...y.ends)}:s.range,_="none"===f?void 0:Ml(y.values,f),b=a&&g?s.series.map(e=>fg(e.readings??[],y.times,y.ends,a,"statistics"===s.source,Math.min(s.range.end,i))):void 0,x=(b??[]).flat().flatMap(e=>e?[e.lo,e.hi]:[]);for(const H of"none"===f?s.series:[])for(const e of H.costParts?y.times:[]){const t=_g(H.costParts,e);x.push(t.reduce((e,t)=>e+Math.max(0,t.v),0),t.reduce((e,t)=>e+Math.min(0,t.v),0))}const w=s.series.map(e=>e.entity.target).filter(e=>null!==e);let $;$=_?El(_):r?Ic([...y.lows.flat(),...y.highs.flat(),...y.values.flat(),...w],!1):Ic([...y.values.flat(),...x,...t.config.show.target?w:[]]);let k=o;"percent"===f?k={y_min:$[0]<0?-100:0,y_max:$[1]>0?100:0,...o}:!r&&$&&(k=function(e,t){const o={...t};return void 0===t.y_min&&e[0]>=0&&(o.y_min=0),void 0===t.y_max&&e[1]<=0&&(o.y_max=0),o}($,o));let M=_c({...t,raw:k},v,$);const{scales:z}=M,E=y.times.map((e,t)=>(e+y.ends[t])/2),S=new Map(E.map((e,t)=>[e,t]));if(g&&E.length){const e=Hc(E.length,vc(t)/wg[g.unit]),o=$g[g.unit],r="day"===g.unit&&E.length<=8?6048e5:s.range.end-s.range.start;M={...M,unit:o,times:E.filter((t,o)=>o%e===0),label:e=>xl(y.times[S.get(e)],o,r,t.hass)}}const A=jg(t,s,y,z,f,_,b),j=s.series.map((e,t)=>({...e,points:E.map((e,o)=>({t:e,v:y.values[t][o],min:y.lows[t][o],max:y.highs[t][o]}))})),C={dotY:()=>null,heading:e=>{const o=S.get(e);return void 0===o?bl(e,t.hass):g?kg(y.times[o],y.ends[o],g.unit,t.hass):bl(y.times[o],t.hass)}},N=(e,o)=>Gt(e,o.entity.decimals,t.hass);if(r&&(C.text=(e,t)=>{if(!t||null===t.v)return"—";const o=t.min??t.v,r=t.max??t.v;return Kt(`${N(o,e)} – ${N(r,e)}`,e.entity.unit)}),b){const e=new Map(s.series.map((e,t)=>[e.index,b[t]]));C.text=(o,r)=>{if(!r||null===r.v)return"—";const n=e.get(o.index)?.[S.get(r.t)??-1],a=Kt(N(r.v,o),o.entity.unit);return n?Ye(t.hass,"error_bars_tooltip",{value:a,low:N(n.lo,o),high:N(n.hi,o)}):a}}if(_||r||!s.series.some(e=>e.costParts)||(C.footer=e=>function(e,t,o){const r=[];for(const{s:n,p:a}of t){if(!n.costParts||!a||null===a.v)continue;const t=o(a.t);if(void 0!==t)for(const o of _g(n.costParts,t))0!==o.v&&r.push(R`<div class="tooltip-row cost-part">
          <span class="swatch" style="background:${Le(o.color)}"></span>
          <span class="tooltip-name">${o.name}</span>
          <span class="tooltip-value"
            >${Kt(Gt(o.v,n.entity.decimals,e.hass),n.entity.unit)}</span
          >
        </div>`)}return r.length?R`${r}`:Z}(t,e,e=>y.times[S.get(e)??-1])),_){const e=zl(y.values),o=gd(j),r=Math.max(...j.map(e=>e.entity.decimals));C.footer=n=>yd(t,e[S.get(n[0]?.p?.t??NaN)??-1]??null,o,r),"percent"===f&&(C.text=(e,t)=>{const o=t?_[e.index][S.get(t.t)??-1]:null;return t&&null!==t.v&&o?`${Kt(N(go(e.entity,t.v),e),e.entity.unit)} · ${Math.round(Math.abs(o[1]-o[0]))} %`:"—"})}const L=hd(o),F=L?cd(t.host):void 0,T=e=>{const t=S.get(e);return void 0===t?void 0:{start:y.times[t],end:y.ends[t]}};C.after=Zd(t,j,F,T);const O=void 0===F?void 0:S.get(F),P=void 0===O?Z:R`<div
          class="slot-hover"
          style="left:${Mg(z.x(y.times[O]),ui)};width:${Mg(z.x(y.ends[O])-z.x(y.times[O]),ui)}"
        ></div>`,D=Ye(t.hass,"chart_aria",{style:Ye(t.hass,"editor_style_column"),names:s.series.map(e=>e.entity.name).join(", ")}),U=jd(t,j,z,v,D,{...C,position:(e,t)=>{const o=S.get(t.t),n=s.series.findIndex(t=>t.index===e.index);if(void 0===o||n<0||null===t.v)return null;const a=z.x(y.times[o]),i=z.x(y.ends[o]);if(_){const e=_[n][o],[t,r]=Uc(a,i,0,1);return e?[t+r/2,zg(z.y(e[1]))]:null}const[l,c]=Uc(a,i,n,s.series.length);return[l+c/2,zg(z.y(r?y.highs[n][o]??t.v:t.v))]}}),I=!1===o.rounded?0:4;return Sc(h,p,$c({axes:M,ctx:t,content:q``,label:D,summary:Rl(t,s.series,{range:v,live:s.live&&!g,when:g?e=>kg(e,y.ends[y.times.indexOf(e)]??e,g.unit,t.hass):void 0}),overlay:R`<div class="columns" style="--r:${I}px">${P}${A.columns}${A.targets}</div>
        <div class="point-labels">${A.labels}</div>
        ${"over"===h.header?Ac(p):Z}
        ${jf(t,s,v,z,vc(t))}
        ${L?vd(t,j,z,F,vc(t),C):Z} ${U.layer}`,hover:L?md(t,v,j.map(e=>e.points)):void 0,tap:Gd(t,v,j,!1,T),keys:U.keys}))}};function Pg(e,t){if(!e)return t;const[o,r]=e,n={};return void 0===t.y_min&&o>=0&&o<=r/2&&(n.y_min=0),void 0===t.y_max&&r<=0&&r>=o/2&&(n.y_max=0),Object.keys(n).length?{...t,...n}:t}function Dg(e){const t=[];return e.forEach((o,r)=>{r>0&&t.push([o[0],e[r-1][1]]),t.push(o)}),t}function Ug(e,t,o){if(e.length<2)return"";const[r,n,a]="step"===o?[Dg(e),Dg(t),"straight"]:[e,t,o];return`${ci(r,a)}${ci([...n].reverse(),a).replace(/^M/,"L")}Z`}function Ig(e,t){return"step"===t?ci(Dg(e),"straight"):ci(e,t)}function Hg(e,t,o,r,n={}){const a=Hi(e.entity.config,r),i=e.entity.config.line_width??r.line_width,s=o.y(Math.min(Math.max(0,o.domain[0]),o.domain[1])),l=function(e){const t=e.entity.config.negative_color;return"string"==typeof t&&t.trim()?Le(t.trim()):e.color}(e),c=`cd-area-${e.index}`,d=`cd-area-line-${e.index}`,u=l!==e.color,h=q`${function(e,t,o,r,n=.42,a=.05){const i=Math.min(1,Math.max(0,r/hi));return q`<linearGradient id=${e} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2=${hi}>
    <stop offset="0" stop-color=${t} stop-opacity=${n}></stop>
    <stop offset=${i} stop-color=${t} stop-opacity=${a}></stop>
    <stop offset=${i} stop-color=${o} stop-opacity=${a}></stop>
    <stop offset="1" stop-color=${o} stop-opacity=${n}></stop>
  </linearGradient>`}(c,e.color,l,s,n.stacked?.6:.42,n.stacked?.35:.05)}
    ${u?function(e,t,o,r){const n=Math.min(1,Math.max(0,r/hi));return q`<linearGradient id=${e} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2=${hi}>
    <stop offset=${n} stop-color=${t}></stop>
    <stop offset=${n} stop-color=${o}></stop>
  </linearGradient>`}(d,e.color,l,s):Z}`,p=[],m=[],f=[];if(n.layers){const r=n.layers;let a=[];const i=()=>{if(a.length){const n=a.map(e=>[o.x(t[e].t),o.y(r[e][1])]),i=a.map(e=>[o.x(t[e].t),o.y(r[e][0])]);p.push(Ug(n,i,e.curve)),m.push(Ig(n,e.curve))}a=[]};for(let e=0;e<t.length;e++)r[e]?a.push(e):i();i()}else for(const v of di(t)){const t=v.map(e=>[o.x(e.t),o.y(e.v)]);p.push(Ug(t,t.map(([e])=>[e,s]),e.curve)),m.push(Ig(t,e.curve))}if(a.dots){const e=n.range;t.forEach((t,r)=>{if(null===t.v||e&&(t.t===e.start||t.t===e.end))return;const a=n.layers?n.layers[r]?.[1]:t.v;void 0!==a&&f.push([o.x(t.t),o.y(a)])})}const g=i??2,y=u?`url(#${d})`:e.color;return{defs:h,body:q`<g class="series" data-series=${e.index}>
    <path class="fill" d=${p.join("")} fill="url(#${c})" stroke="none"></path>
    <path class="line ${e.dash?"dashed":""}" d=${m.join("")} fill="none" stroke=${y}
      style="stroke-width:${g}px"></path>
    ${f.length>0&&f.length<=200?q`<path class="dots" d=${Ri(f)} fill="none" stroke=${y}
            style="stroke-width:${qi(g)}px"></path>`:Z}
  </g>`}}const Wg=[...Tf,Of,{name:"curve",path:["curve"],default:"smooth"},{name:"stack",path:["stack"],default:"none"},{name:"line_width",path:["line_width"],default:2},{name:"dots",path:["dots"],default:!1},...Vf,...Yf,...bd,...Bf,...Dl,...Rc];const Rg={name:"negative_color",path:["negative_color"]},qg=new Map;const Bg=a`
  .plot .fill {
    vector-effect: none;
  }
  .style-area .line,
  .plot .series .line {
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .plot .series .dots {
    stroke-linecap: round;
  }
  .plot .series .line.dashed {
    stroke-dasharray: 6 5;
  }
`,Zg={layout:"chart",group:"history",height:240,styles:a`
    ${zi}
    ${kc}
    ${_d}
    ${Yd}
    ${jc}
    ${Bg}
    ${Td}
    ${od}
    ${Cd}
  `,thumbnail:()=>q`
    <defs>
      <linearGradient id="cd-thumb-area" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="var(--primary-color, #03a9f4)" stop-opacity="0.5" />
        <stop offset="1" stop-color="var(--primary-color, #03a9f4)" stop-opacity="0.05" />
      </linearGradient>
    </defs>
    <path d="M4 30 C14 28 16 12 26 14 S40 26 46 18 S56 8 60 10 V36 H4 Z" fill="url(#cd-thumb-area)" />
    <path d="M4 30 C14 28 16 12 26 14 S40 26 46 18 S56 8 60 10" fill="none"
      stroke="var(--primary-color, #03a9f4)" stroke-width="2.5" stroke-linecap="round" />`,validate(e){fi(e),Qs(e),pd(e),Id(e),Vi(e),zc(e),Ul(e),Zc(e),wd(e),$l(e),function(e){for(const t of e.entities??[]){if("object"!=typeof t)continue;const e=t.negative_color;if(void 0!==e&&"string"!=typeof e)throw new Error(`"negative_color" of ${t.entity} must be a colour`)}}(e)},editor:function(e){const t=rg(`area|${Pf(e.config)}|${Bc(e.config)}`,e.hass,()=>[...Df(e.hass,e.config),{type:"grid",name:"",schema:[{name:"curve",selector:Ff(e.hass,"curve",ii)},{name:"stack",selector:Ff(e.hass,"stack",wl)}]},{type:"grid",name:"",schema:[{name:"line_width",selector:ns},{name:"dots",selector:{boolean:{}}}]},...Gf(e.hass),...Xf(e.hass),...xd,...Zf(e.hass),{type:"grid",name:"",schema:[{name:"summary_text",selector:{text:{}}},{name:"summary_show",selector:{boolean:{}}}]},...qc(e.config)]);return R`${ug(e,"chart",t,Wg)}${tc(e)}`},entityFields:function(e,t){const o=!0===t.dots;let r=qg.get(o);return r||(r=[...is(o),Rg],qg.set(o,r)),{schema:rg("area-entity",e,()=>[...ps(e),{name:"negative_color",selector:{text:{}}}]),fields:r}},watch:e=>Zn(e),disconnect(e){wi(e),yc(e),ud(e),Ed(e)},render:function(e){const t=e.raw.stack??"none",o=yi(e,Date.now(),{ghost:"none"===t&&qa(e.raw)}),r=bi(o,e),n=$i(o,e),a=Qc(e,Ec(e.raw),r===Z&&n===Z?Z:R`${r}${n}`),{layout:i,header:s}=a,l=ki(o,e);if(l)return Sc("over"===i.header?{...i,header:"above"}:i,s,l);if(a.table)return Sc(i,s,td(e,o,{heading:kg}));const c=o.series.map(e=>({...e,points:ac(e.points,500)}));let d,u,h=c;const p={};let m=Z;if("none"===t){const t=Hs([...c.map(e=>e.points),...c.flatMap(e=>e.hidden?[e.hidden]:[])]);u=_c({...e,raw:Pg(t,e.raw)},o.range,t);const r=u.scales,n=Wi(c,t=>Hi(t.entity.config,e.raw).onTop);d=n.map(t=>Hg(t,t.points,r,e.raw,{range:o.range})),m=Nd(c,r)}else{const r=function(e){const t=[...new Set(e.flatMap(e=>e.map(e=>e.t)))].sort((e,t)=>e-t);return{times:t,values:e.map(e=>t.map(t=>kl(e,t)))}}(c.map(e=>e.points)),n=Ml(r.values,t),a=zl(r.values);h=c.map((e,t)=>({...e,points:r.times.map((e,o)=>({t:e,v:r.values[t][o]}))}));const i=El(n),s="percent"===t?{y_min:i[0]<0?-100:0,y_max:i[1]>0?100:0}:{};u=_c({...e,raw:Pg(i,{...s,...e.raw})},o.range,i);const l=u.scales;d=h.map((t,r)=>Hg(t,t.points,l,e.raw,{layers:n[r],stacked:!0,range:o.range})).reverse();const m=new Map;h.forEach(e=>e.points.forEach((e,t)=>m.set(e,t))),p.dotY=(e,t)=>{const o=n[e.index][m.get(t)??-1];return o?l.y(o[1]):null};const f=gd(h),g=Math.max(...h.map(e=>e.entity.decimals));p.footer=t=>{const o=t.length?m.get(t[0].p):void 0;return yd(e,void 0===o?null:a[o],f,g)},"percent"===t&&(p.text=(t,o)=>{const r=o?n[t.index][m.get(o)??-1]:null;if(!o||null===o.v||!r)return"—";const a=Math.round(Math.abs(r[1]-r[0]));return`${Kt(Gt(go(t.entity,o.v),t.entity.decimals,e.hass),t.entity.unit)} · ${a} %`})}const f=hd(e.raw),g=Ye(e.hass,"chart_aria",{style:Ye(e.hass,"editor_style_area"),names:o.series.map(e=>e.entity.name).join(", ")}),y=jd(e,h,u.scales,o.range,g,p);return Sc(i,s,$c({axes:u,ctx:e,content:q`${m}${d.map(e=>e.body)}`,summary:Rl(e,o.series,{range:o.range,live:o.live}),defs:q`${d.map(e=>e.defs)}`,label:g,overlay:R`${"over"===i.header?Ac(s):Z}
      ${f?vd(e,h,u.scales,cd(e.host),vc(e),{...p,after:Zd(e,h,cd(e.host))}):Z}
      ${y.layer}`,hover:f?md(e,o.range,h.map(e=>e.points)):void 0,tap:Gd(e,o.range,h),...Fd(e,o,o.range,u.scales),keys:y.keys}))}},Vg={layout:"rows",group:"bars",height:46,minColumnWidth:160,styles:a`
    .style-bar .entity {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 6px 0;
    }
    .style-bar .icon {
      flex: none;
      color: var(--state-icon-color, var(--secondary-text-color));
      --mdc-icon-size: 22px;
    }
    .style-bar .track {
      position: relative;
      flex: 1;
      min-width: 0;
      height: 34px;
      border-radius: 8px;
      overflow: hidden;
      background: var(--cd-track);
    }
    .style-bar .fill {
      position: absolute;
      top: 0;
      bottom: 0;
      left: calc(var(--start) * 100%);
      width: calc((var(--end) - var(--start)) * 100%);
      border-radius: 8px;
      background: var(--c-start);
      background-image: linear-gradient(90deg, var(--c-start), var(--c-end));
      transition:
        left var(--cd-duration) var(--cd-easing),
        width var(--cd-duration) var(--cd-easing);
    }
    .style-bar .target {
      position: absolute;
      top: 5px;
      bottom: 5px;
      width: 3px;
      border-radius: 2px;
      left: calc(var(--target) * (100% - 3px));
      background: rgba(255, 255, 255, 0.85);
      transition: left var(--cd-duration) var(--cd-easing);
    }
    .style-bar .text {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 0 12px;
      font-size: 14px;
      color: var(--primary-text-color);
    }
    /* A white copy of the text, clipped to the fill so it reads on the colour and the track alike. */
    .style-bar .text.on-fill {
      color: #fff;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
      clip-path: inset(0 calc((1 - var(--end)) * 100%) 0 calc(var(--start) * 100%));
      transition: clip-path var(--cd-duration) var(--cd-easing);
    }
    /* Light fills (amber, pale custom colours) take dark text instead. */
    .style-bar .text.on-fill.dark {
      color: #1d1f24;
      text-shadow: none;
    }
    /* Mostly see-through fills show the card behind, so the text follows the theme. */
    .style-bar .text.on-fill.theme {
      color: var(--primary-text-color);
      text-shadow: none;
    }
    .style-bar .name {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      min-width: 0;
    }
    .style-bar .value {
      flex: none;
      white-space: nowrap;
      margin-left: auto;
    }
  `,render(e,{show:t,hass:o}){const r=t.value||!e.available,n=R`${t.name?R`<span class="name">${e.name}</span>`:Z}${r?R`<span class="value">${e.display}</span>`:Z}`;return R`
      ${t.icon?R`<ha-state-icon
              class="icon"
              .hass=${o}
              .stateObj=${e.stateObj}
              .icon=${pp(e)}
            ></ha-state-icon>`:Z}
      <div class="track">
        <div class="fill"></div>
        ${t.target&&null!==e.targetPosition&&e.available?R`<div class="target"></div>`:Z}
        <div class="text">${n}</div>
        ${e.available?R`<div class="text on-fill ${Oe(e.band.color)}" aria-hidden="true">${n}</div>`:Z}
      </div>
    `}};function Gg(e,t){const o=e.reduce((e,t)=>e+t.w,0);let r,n=0;for(const a of e){const e=(n+a.w/2)/o;if(n+=a.w,t<=e)return r?r.v+(a.v-r.v)*(t-r.at)/(e-r.at):a.v;r={at:e,v:a.v}}return e[e.length-1].v}const Yg=["tukey","range"];function Xg(e,t){if(e.length<=t)return[...e];const o=[];for(let r=0;r<t;r++)o.push(e[Math.floor(r*e.length/t)]);return o}const Kg=e=>"number"==typeof e&&Number.isFinite(e);function Jg(e){for(const t of["x_min","x_max"])if(void 0!==e[t]&&!Kg(e[t]))throw new Error(`"${t}" must be a number`);if(Kg(e.x_min)&&Kg(e.x_max)&&e.x_min>=e.x_max)throw new Error('"x_min" must be below "x_max"')}const Qg=[{name:"x_min",path:["x_min"]},{name:"x_max",path:["x_max"]}],ey=[{type:"grid",name:"",schema:[{name:"x_min",selector:{number:{mode:"box",step:"any"}}},{name:"x_max",selector:{number:{mode:"box",step:"any"}}}]}];function ty(e){return{min:Kg(e.x_min)?e.x_min:void 0,max:Kg(e.x_max)?e.x_max:void 0}}function oy(e,t,o,r={}){const n=el(e.raw),a=Math.max(2,Math.min(8,Math.round(gc(e)/70))),i=al(t,r.x??{},a),s=al(o,{min:n.min??r.yFloor,max:n.max},4);return{options:n,value:s,times:i.ticks,unit:"minute",range:{start:i.domain[0],end:i.domain[1]},scales:{x:Rs(i.domain,[0,ui]),y:Rs(s.domain,[hi,0]),domain:s.domain}}}function ry(e){const[t,o]=e.times;return void 0===t||void 0===o?0:Math.max(0,-Math.floor(Math.log10(Math.abs(o-t))+1e-9))}const ny=new WeakMap;function ay(e){return ny.get(e)?.i}function iy(e){const t=ny.get(e);void 0!==t?.timer&&clearTimeout(t.timer),ny.delete(e)}function sy(e,t){const o=function(e){let t=ny.get(e);return t||(t={},ny.set(e,t)),t}(e.host),r=t=>{t!==o.i&&(o.i=t,e.requestUpdate())},n=()=>{void 0!==o.timer&&clearTimeout(o.timer),o.timer=void 0};return{move(e){n();const o=e.currentTarget.getBoundingClientRect(),a=o.width>0?Math.min(1,Math.max(0,(e.clientX-o.left)/o.width)):0,i=o.height>0?Math.min(1,Math.max(0,(e.clientY-o.top)/o.height)):0;r(t(a,i,o.width,o.height))},leave(e){n(),"touch"===e.pointerType||"pen"===e.pointerType?o.timer=setTimeout(()=>{o.timer=void 0,r(void 0)},nd):r(void 0)}}}const ly=e=>Math.round(1e4*e)/100+"%";function cy(e){const{x:t,y:o,plotWidth:r,title:n,rows:a,dot:i,band:s}=e;if(!(t>=0&&t<=1))return Z;const l=rd(t,r);return R`<div class="hover-layer" aria-hidden="true">
    ${s?R`<div class="pick-band" style="left:${ly(s[0])};width:${ly(s[1]-s[0])}"></div>`:Z}
    ${i&&o>=0&&o<=1?R`<span class="hover-dot" style="left:${ly(t)};top:${ly(o)};background:${i}"></span>`:Z}
    <div class="tooltip ${l}" style=${l.startsWith("pin")?"":`left:${ly(t)}`}>
      <div class="tooltip-time">${n}</div>
      ${a.map(e=>R`<div class="tooltip-row">
            ${e.color?R`<span class="swatch" style="background:${e.color}"></span>`:Z}
            <span class="tooltip-name">${e.name}</span>
            <span class="tooltip-value">${e.value}</span>
          </div>`)}
    </div>
  </div>`}const dy=a`
  .pick-band {
    position: absolute;
    top: 0;
    bottom: 0;
    background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
  }
`,uy=["vertical","horizontal"],hy=.72;function py(e,t){const o=e.bounds.length>1,r=o?e.bounds.slice(0,-1).map((t,o)=>[t,e.bounds[o+1]]):[[e.range.start,e.range.end]],n=[];return r.forEach(([r,a],i)=>{const s=Math.min(a,e.until);e.series.forEach((a,l)=>{let c,d;"statistics"===e.source?({samples:c,extremes:d}=function(e,t,o){const r=[];let n=1/0,a=-1/0;for(const i of e)i.t<t||i.t>=o||i.carried||null===i.v||(r.push({v:i.v,w:1}),n=Math.min(n,i.v,"number"==typeof i.min?i.min:i.v),a=Math.max(a,i.v,"number"==typeof i.max?i.max:i.v));return{samples:r,extremes:r.length?[n,a]:void 0}}(a.points,r,s)):c=function(e,t,o){const r=[];if(o<=t)return r;for(let n=0;n<e.length;n++){const a=e[n];if(a.t>=o)break;const i=n+1<e.length?e[n+1].t:1/0,s=Math.max(a.t,t),l=Math.min(i,o);l<=s||null===a.v||r.push({v:a.v,w:l-s})}return r}(a.points,r,s);const u=function(e,t,o){const r=e.filter(e=>e.w>0&&Number.isFinite(e.v)).sort((e,t)=>e.v-t.v);if(0===r.length)return;const n=Gg(r,.25),a=Gg(r,.5),i=Gg(r,.75),s=r.reduce((e,t)=>e+t.w,0),l=r.reduce((e,t)=>e+t.v*t.w,0)/s,c=Math.min(r[0].v,o?.[0]??1/0),d=Math.max(r[r.length-1].v,o?.[1]??-1/0),u={count:r.length,q1:n,median:a,q3:i,mean:l,min:c,max:d};if("range"===t)return{...u,low:c,high:d,outliers:[]};const h=1.5*(i-n),p=r.filter(e=>e.v>=n-h&&e.v<=i+h),m=Math.min(p[0]?.v??n,n),f=Math.max(p[p.length-1]?.v??i,i);let g=[...new Set(r.filter(e=>e.v<m||e.v>f).map(e=>e.v))];return g.length>60&&(g=g.map(e=>({v:e,d:e<m?m-e:e-f})).sort((e,t)=>t.d-e.d).slice(0,60).map(e=>e.v).sort((e,t)=>e-t)),{...u,low:m,high:f,outliers:g}}(c,t,d);u&&n.push({category:o?i:l,slot:o?l:0,series:a,stats:u,readings:Xg(c.map(e=>e.v),120)})})}),{boxes:n,categories:o?r.length:e.series.length,slots:o?e.series.length:1}}function my(e,t){const o=Math.max(1,Math.ceil(e/Math.max(1,t))),r=[];for(let n=0;n<e;n+=o)r.push(n);return r}const fy=new Map;function gy(e,t,o){const r=hy/t;return{centre:e.category-.36+r*(e.slot+.5),half:Math.min(.4*r,o)}}function yy(e,t,o,r){const{stats:n,series:a}=e,{centre:i,half:s}=t,l=(e,t,o)=>q`<line class=${o} x1=${e[0]} y1=${e[1]} x2=${t[0]} y2=${t[1]}></line>`,[c,d]=o(i-s,n.q1),[u,h]=o(i+s,n.q3),p=r&&e.readings.length?q`<path class="readings" d=${Ri(e.readings.map((e,t)=>o(i+function(e){const t=43758.5453*Math.sin(12.9898*(e+1));return 2*(t-Math.floor(t))-1}(t)*s*.8,e)))}></path>`:Z;return q`<g class="box" data-series=${a.index} style="--box-color:${a.color}">
    ${l(o(i,n.low),o(i,n.q1),"whisker")}
    ${l(o(i,n.q3),o(i,n.high),"whisker")}
    ${l(o(i-s/2,n.low),o(i+s/2,n.low),"cap")}
    ${l(o(i-s/2,n.high),o(i+s/2,n.high),"cap")}
    <rect
      class="body"
      x=${Math.min(c,u)}
      y=${Math.min(d,h)}
      width=${Math.abs(u-c)}
      height=${Math.abs(h-d)}
    ></rect>
    ${p}
    ${l(o(i-s,n.median),o(i+s,n.median),"median")}
    ${n.outliers.length?q`<path class="outliers" d=${Ri(n.outliers.map(e=>o(i,e)))}></path>`:Z}
  </g>`}const vy=[...Tf,{name:"orientation",path:["orientation"],default:"vertical"},{name:"whiskers",path:["whiskers"],default:"tukey"},{name:"readings",path:["readings"],default:!1},...Vf,...Bf];const _y=[{name:"box_color",selector:{text:{}}}],by=[{name:"box_color",path:["color"]}],xy={layout:"chart",group:"distribution",height:240,styles:a`
    ${zi}
    ${kc}
    ${_d}
    ${jc}
    ${dy}
    .style-box .box line {
      stroke: var(--box-color);
      stroke-width: 1.5;
    }
    .style-box .box .median {
      stroke-width: 3;
    }
    .style-box .box .body {
      fill: color-mix(in srgb, var(--box-color) 22%, transparent);
      stroke: var(--box-color);
      stroke-width: 1.5;
      vector-effect: non-scaling-stroke;
    }
    .style-box .box .outliers {
      fill: none;
      stroke: var(--box-color);
      stroke-width: 6px;
      stroke-linecap: round;
    }
    .style-box .box .readings {
      fill: none;
      stroke: var(--box-color);
      stroke-width: 4px;
      stroke-linecap: round;
      opacity: 0.45;
    }
  `,thumbnail:()=>q`
    <g stroke="var(--primary-color, #03a9f4)" stroke-width="2" fill="none" stroke-linecap="round">
      <line x1="16" y1="4" x2="16" y2="12" /><line x1="16" y1="28" x2="16" y2="36" />
      <rect x="9" y="12" width="14" height="16" rx="1.5"
        fill="color-mix(in srgb, var(--primary-color, #03a9f4) 25%, transparent)" />
      <line x1="9" y1="19" x2="23" y2="19" stroke-width="3" />
      <line x1="44" y1="8" x2="44" y2="16" /><line x1="44" y1="27" x2="44" y2="32" />
      <rect x="37" y="16" width="14" height="11" rx="1.5"
        fill="color-mix(in srgb, var(--primary-color, #03a9f4) 25%, transparent)" />
      <line x1="37" y1="22" x2="51" y2="22" stroke-width="3" />
      <circle cx="44" cy="4" r="1.6" fill="var(--primary-color, #03a9f4)" />
    </g>`,validate:function(e){fi(e),Qs(e),pd(e),zc(e);const t=e;if(void 0!==t.orientation&&!uy.includes(t.orientation))throw new Error(`"orientation" must be one of: ${uy.join(", ")}`);if(void 0!==t.whiskers&&!Yg.includes(t.whiskers))throw new Error(`"whiskers" must be one of: ${Yg.join(", ")}`);if(void 0!==t.readings&&"boolean"!=typeof t.readings)throw new Error('"readings" must be true or false')},editor:function(e){const t={...e.config,group_by:void 0},o=rg(`box|${Pf(t)}`,e.hass,()=>[...Df(e.hass,t),{type:"grid",name:"",schema:[{name:"orientation",selector:Ff(e.hass,"orientation",uy)},{name:"whiskers",selector:Ff(e.hass,"whiskers",Yg)}]},{name:"readings",selector:{boolean:{}}},...Gf(e.hass),...Zf(e.hass)]);return ug(e,"chart",o,vy)},entityFields:()=>({schema:_y,fields:by}),disconnect(e){wi(e),yc(e),iy(e)},render(e){const t=oi(function(e,t=Date.now()){const o=Nr(e.raw.period),r=e.raw.source??"history",n=$r(e.hass),a=Fr(o,t,n,o.navigate?Or(e.host,o):0),i=cn(e.raw),s={start:i?_r(i.unit,a.start,n):a.start,end:a.end},l=e.items.map(e=>({entity:e.entityId,attribute:e.config.attribute,...yt(e.config),...Tt(e.config.state_map)})),c="statistics"===r?{period:i?"hour"===i.unit?"5minute":"hour":Xr(s),types:["mean","min","max"],value:"mean"}:void 0,d=kn(e.host,e.requestUpdate).get(e.hass,l,s,r,{live:a.live,statistics:c}),u=Ha(e,s,a.live),h=e.items.map((e,t)=>{const o=e.config;return{index:t,entity:e,points:Ra(e.config,Ga(d.data.get(rn(l[t]))??[],e.conversion),u),color:Le(o.color??pi[t%pi.length]),curve:"straight",dash:!1}}),p=Math.min(s.end,t);for(const m of h)Object.assign(m,gi(m.entity,m.points,s,p,n,e.hass));return{status:Wa(d.status,u),error:d.error,range:s,period:o,source:r,series:h,live:a.live,back:a.back,zone:n,bounds:i?xr(i.unit,s.start,s.end,n):[],unit:i?.unit,until:p}}(e),e),o=bi(t,e),r=$i(t,e),n=o===Z&&r===Z?Z:R`${o}${r}`,a=Ec(e.raw),i=ki(t,e);if(i)return Sc("over"===a.header?{...a,header:"above"}:a,n,i);const s=e.raw,l=s.orientation??"vertical",c=s.whiskers??"tukey",{boxes:d,categories:u,slots:h}=py(t,c);let p=1/0,m=-1/0;for(const L of d)p=Math.min(p,L.stats.low,...L.stats.outliers,...!0===s.readings?L.readings:[]),m=Math.max(m,L.stats.high,...L.stats.outliers,...!0===s.readings?L.readings:[]);const f=t.bounds.length>1,g="vertical"===l,y=g?Math.max(4,Math.floor(vc(e)/Math.max(1,u)/6.5)):16,v=o=>f?function(e,t,o){const r=e.bounds[t],n=e.range.end-e.range.start;return"hour"===e.unit?xl(r,"hour",n,o):"month"===e.unit?xl(r,"month",n,o):xl(r,"day","week"===e.unit?1/0:n,o)}(t,o,e.hass):((e,t=16)=>e.length>t?`${e.slice(0,t-1)}…`:e)(t.series[o]?.entity.name??"",y),_=Math.max(0,...Array.from({length:u},(e,t)=>v(t).length)),b=function(e,t,o,r,n,a=0){const i=el(e.raw),s={min:i.min,max:i.max},l=[-.5,o-.5];if("vertical"===t){const t=vc(e),a=al(r,s,4);return{options:i,value:a,times:my(o,Math.floor(t/n)),unit:"day",range:{start:l[0],end:l[1]},scales:{x:Rs(l,[0,ui]),y:Rs(a.domain,[hi,0]),domain:a.domain}}}const c=gc(e)-32-(i.y&&"outside"===i.labels?a:0),d=al(r,s,Math.max(2,Math.min(8,Math.round(c/70)))),u=!0===e.raw.compact?6:10;return{options:{...i,horizontal:i.vertical,vertical:i.horizontal},value:{domain:l,ticks:my(o,u),decimals:0},times:d.ticks,unit:"day",range:{start:d.domain[0],end:d.domain[1]},scales:{x:Rs(d.domain,[0,ui]),y:Rs(l,[0,hi]),domain:l}}}(e,l,u,d.length?[p,m]:void 0,f?56:1,6*_+12),x=g?b.scales.x:b.scales.y,w=g?b.scales.y:b.scales.x,$=(e,t)=>g?[x(e),w(t)]:[w(t),x(e)],k=g?vc(e):a.compact?110:160,M=k>0?u/k*22:1/0,z=q`${d.map(e=>yy(e,gy(e,h,M),$,!0===s.readings))}`,E=Ye(e.hass,"box_aria",{names:t.series.map(e=>e.entity.name).join(", ")}),S=hd(e.raw),A=S?ay(e.host):void 0,j=(t,o)=>Kt(Gt(o,t.series.entity.decimals,e.hass),t.series.entity.unit);let C=Z;const N=void 0===A?void 0:d[A];if(N){const o=t=>Ye(e.hass,t),{stats:r}=N,n=[{name:o("box_highest"),value:j(N,r.max)},{name:o("box_upper_quartile"),value:j(N,r.q3)},{name:o("box_median"),value:j(N,r.median),color:N.series.color},{name:o("box_lower_quartile"),value:j(N,r.q1)},{name:o("box_lowest"),value:j(N,r.min)},{name:o("box_mean"),value:j(N,r.mean)},{name:o("box_count"),value:String(r.count)}];if(r.outliers.length){const e=r.outliers.length;n.push({name:o("box_outliers"),value:e>=60?`${e}+`:String(e)})}const a=gy(N,h,M),i=f?`${function(e,t,o){const r="month"===t?{month:"long",year:"numeric"}:"hour"===t?{weekday:"short",day:"numeric",month:"short",hour:"numeric",minute:"2-digit",hour12:gl(o)}:{weekday:"day"===t?"short":void 0,day:"numeric",month:"short"},n=o?.locale?.language??"en",a=`${n}|${t}|${fl(o)}|${r.hour12}`;let i=fy.get(a);if(!i){try{i=new Intl.DateTimeFormat(n,{...r,timeZone:fl(o)})}catch{i=new Intl.DateTimeFormat("en",r)}fy.set(a,i)}return i.format(e)}(t.bounds[N.category],t.unit,e.hass)}${h>1?` · ${N.series.entity.name}`:""}`:N.series.entity.name;C=cy(g?{x:x(a.centre)/ui,y:w(r.median)/hi,plotWidth:vc(e),title:i,rows:n,band:[x(N.category-.5)/ui,x(N.category+.5)/ui]}:{x:w(r.high)/ui,y:x(a.centre)/hi,plotWidth:vc(e),title:i,rows:n})}return Sc(a,n,$c({axes:b,ctx:e,content:z,label:E,overlay:R`${"over"===a.header?Ac(n):Z}${C}`,hover:S?sy(e,(e,t)=>function(e,t,o,r){const n=r*t-.5,a=Math.min(t-1,Math.max(0,Math.round(n))),i=n-a+.36;if(o>1&&(i<0||i>=hy))return;const s=Math.min(o-1,Math.max(0,Math.floor(i/(hy/o)))),l=e.findIndex(e=>e.category===a&&e.slot===s);return l<0?void 0:l}(d,u,h,g?e:t)):void 0,...g?{xLabel:v}:{yLabel:v,xLabel:t=>Gt(t,ry(b),e.hass)}}))}},wy=["none","linear"];const $y=["entity","time"],ky=[2,80],My=[2,30],zy=[0,20];function Ey(e,t){const o=new Set;for(const i of e)for(const e of i)e.t!==t&&o.add(e.t);const r=[...o].sort((e,t)=>e-t),n=e.map(()=>-1),a=[];for(const i of r){const t=[];let o=!0;e.forEach((e,r)=>{for(;n[r]+1<e.length&&e[n[r]+1].t<=i;)n[r]++;const a=e[n[r]];a&&null!==a.v?t.push(a.v):o=!1}),o&&a.push({t:i,v:t})}return a}function Sy(e,t){if(e.length<=t)return e;const o=e.length/t,r=[];for(let n=0;n<t-1;n++)r.push(e[Math.floor(n*o)]);return r.push(e[e.length-1]),r}function Ay(e,t){let o=Math.floor(e/1e3)^Math.imul(t+1,2654435769)|0;return o=Math.imul(o^o>>>16,73244475),o=Math.imul(o^o>>>16,73244475),o^=o>>>16,(o>>>0)/4294967295*2-1}function jy(e,[t,o],r,n){const a=r*r+(n*n-r*r)*(o>t?Math.min(1,Math.max(0,(e-t)/(o-t))):.5);return Math.round(10*Math.sqrt(a))/10}const Cy=e=>"number"==typeof e&&Number.isFinite(e);function Ny(e,t,[o,r]){const n=e[t];if(void 0!==n&&(!Cy(n)||n<o||n>r))throw new Error(`"${t}" must be a number from ${o} to ${r}`)}function Ly(e,t){return{against:"bubble"===t?"entity":e.against??"entity",fit:"scatter"===t&&wy.includes(e.fit)?e.fit:"none",nowPoint:"scatter"===t&&!0===e.now_point,dotSize:Cy(e.dot_size)?e.dot_size:6,jitter:Cy(e.jitter)?e.jitter:0,minSize:Cy(e.min_size)?e.min_size:6,maxSize:Cy(e.max_size)?e.max_size:32}}function Fy(e,t){if(fi(e),Qs(e),pd(e),zc(e),Jg(e),Ny(e,"jitter",zy),"scatter"===t){if(void 0!==e.against&&!$y.includes(e.against))throw new Error(`"against" must be one of: ${$y.join(", ")}`);if(Ny(e,"dot_size",My),void 0!==e.fit&&!wy.includes(e.fit))throw new Error(`"fit" must be one of: ${wy.join(", ")}`);if(void 0!==e.now_point&&"boolean"!=typeof e.now_point)throw new Error('"now_point" must be true or false')}else{Ny(e,"min_size",ky),Ny(e,"max_size",ky);const o=Ly(e,t);if(o.minSize>o.maxSize)throw new Error('"min_size" must not be above "max_size"')}}function Ty(e,t){return Le(e.entity.config.color??pi[(e.index-t)%pi.length])}const Oy=(e,t,o)=>Kt(Gt(e,t.entity.decimals,o),t.entity.unit);function Py(e,t,o,r){const n=Kt(Gt(e.slope,function(e,t=2){return Number.isFinite(e)&&0!==e?Math.min(6,Math.max(0,t-1-Math.floor(Math.log10(Math.abs(e))))):0}(e.slope),r),o.entity.unit),a=Ye(r,"scatter_fit_r2",{value:Gt(e.r2,2,r)});return`${t.entity.unit?Ye(r,"scatter_fit_slope",{value:n,unit:t.entity.unit}):Ye(r,"scatter_fit_slope_plain",{value:n})} · ${a}`}function Dy(e,t,o=Date.now()){const r=Ly(e.raw,t),{against:n}=r,a=Ec(e.raw),i=yi(e,o),s=bi(i,e),l="time"===n,c=l?0:1,d=i.series.map((e,o)=>l?e.color:"bubble"===t?1===o?Ty(e,1):void 0:0===o?void 0:Ty(e,c)),u=function(e,t,o,r){const{show:n}=o.config;return n.name||n.value?R`<div class="series-header">
    ${e.map((e,a)=>{const i=t[a],s=void 0!==i?R`<span class="swatch" style="background:${i}"></span>`:R`<span class="role"
              >${Ye(o.hass,"bubble"===r&&2===a?"bubble_role_size":"scatter_role_x")}</span
            >`;return R`<div class="entity series-item" data-index=${e.index} tabindex="0" aria-label=${e.entity.label}>
        ${s} ${n.name?R`<span class="series-name">${e.entity.name}</span>`:Z}
        ${n.value?R`<span class="series-value">${e.entity.display}</span>`:Z}
      </div>`})}
  </div>`:Z}(i.series,d,e,t),h=s===Z&&u===Z?Z:R`${s}${u}`,p="over"===a.header?{...a,header:"above"}:a;if(i.series.length<function(e,t){return"bubble"===e?3:"entity"===t?2:1}(t,n))return Sc(p,h,R`<div class="chart-message">
        ${Ye(e.hass,"bubble"===t?"bubble_needs_three":"scatter_needs_two")}
      </div>`);const m=ki(i,e);if(m)return Sc(p,h,m);const f="history"!==i.source||i.group?void 0:Math.min(i.range.end,o),g=function(e,t,o,r){const{series:n}=e;if("time"===o)return n.map(e=>({s:e,samples:Sy(e.points.filter(e=>null!==e.v&&e.t!==r&&!e.carried).map(e=>({t:e.t,v:[e.t,e.v]})),800)}));if("bubble"===t){const[e,t,o]=n;return[{s:t,samples:Sy(Ey([e.points,t.points,o.points],r),400)}]}const[a,...i]=n;return i.map(e=>{const t=Ey([a.points,e.points],r);return{s:e,samples:Sy(t,800),pairs:t}})}(i,t,n,f),y=g.flatMap(e=>e.samples);if(0===y.length)return Sc(p,h,R`<div class="chart-message">${Ye(e.hass,"chart_no_data")}</div>`);const v="scatter"===t&&!l,_=i.series[0],b=v&&r.nowPoint&&i.range.end>=o?g.flatMap(({s:e})=>{const t=function(e,t){const o=e.entity.value,r=t.entity.value;return null!==o&&null!==r&&Number.isFinite(o)&&Number.isFinite(r)?[o,r]:void 0}(_,e);return t?[{s:e,v:t}]:[]}):[],x=[...y.map(e=>e.v[1]),...b.map(e=>e.v[1])],w=[nn(x),an(x)];let $,k;if(l)$=_c(e,i.range,Hs(i.series.map(e=>e.points)));else{const t=[...y.map(e=>e.v[0]),...b.map(e=>e.v[0])];$=oy(e,[nn(t),an(t)],w,{x:ty(e.raw)});const o=ry($);k=t=>Gt(t,o,e.hass)}const{scales:M}=$,z=vc(e)||1,E=r.jitter*ui/z,S=r.jitter*hi/(a.compact?96:162);const A="bubble"===t?y.map(e=>e.v[2]):[],j=A.length?[nn(A),an(A)]:[0,0],C=g.flatMap(({s:e,samples:o})=>{const n=l?e.color:Ty(e,c);return o.map(o=>({series:e,t:o.t,x:M.x(o.v[0])+(E?Ay(o.t,2*e.index)*E:0),y:M.y(o.v[1])+(S?Ay(o.t,2*e.index+1)*S:0),v:l?[o.v[1]]:o.v,color:n,d:"bubble"===t?jy(o.v[2],j,r.minSize,r.maxSize):void 0}))}),N=v&&"linear"===r.fit?g.flatMap(({s:e,pairs:t})=>{const o=(t??[]).map(e=>[e.v[0],e.v[1]]),r=function(e){const t=e.length;if(t<2)return;let o=0,r=0;for(const[c,d]of e)o+=c,r+=d;o/=t,r/=t;let n=0,a=0,i=0;for(const[c,d]of e){const e=c-o,t=d-r;n+=e*e,a+=e*t,i+=t*t}const s=16*Number.EPSILON*Math.max(1,Math.abs(o));if(!(n>t*s*s))return;const l=a/n;return{slope:l,intercept:r-l*o,r2:i>0?Math.min(1,Math.max(0,a*a/(n*i))):1,n:t}}(o),n=o.map(e=>e[0]);return r?[{s:e,color:Ty(e,c),fit:r,span:[nn(n),an(n)]}]:[]}):[],L=N.map(({s:e,color:t,fit:o,span:r})=>{const n=function(e,[t,o],[r,n]){const a=t=>e.intercept+e.slope*t;let i=Math.min(t,o),s=Math.max(t,o);const l=Math.min(r,n),c=Math.max(r,n);if(0===e.slope){if(e.intercept<l||e.intercept>c)return}else{const t=(l-e.intercept)/e.slope,o=(c-e.intercept)/e.slope;if(i=Math.max(i,Math.min(t,o)),s=Math.min(s,Math.max(t,o)),!(s>i))return}return[[i,a(i)],[s,a(s)]]}(o,[Math.max(r[0],$.range.start),Math.min(r[1],$.range.end)],M.domain);if(!n)return Z;const[a,i,s,l]=[M.x(n[0][0]),M.y(n[0][1]),M.x(n[1][0]),M.y(n[1][1])];return q`<line class="fit-halo" x1=${a} y1=${i} x2=${s} y2=${l}></line>
      <line class="fit-line" data-series=${e.index} x1=${a} y1=${i} x2=${s} y2=${l} stroke=${t}></line>`}),F=b.map(({s:t,v:o})=>{const r=M.x(o[0])/ui;return R`<span
      class="fit-now"
      style="left:${Iy(r)};top:${Iy(M.y(o[1])/hi)};border-color:${Ty(t,c)}"
      ><span class="fit-now-label ${r>.85?"end":""}">${Ye(e.hass,"scatter_now")}</span></span
    >`}),T="bubble"===t?q`${[...C].sort((e,t)=>(t.d??0)-(e.d??0)).map(e=>q`<path class="bubble" d=${Ri([[e.x,e.y]])} stroke=${e.color} style="stroke-width:${e.d}px"></path>`)}`:q`${g.map(({s:e})=>{const t=C.filter(t=>t.series===e);return t.length?q`<path class="dots" data-series=${e.index} d=${Ri(t.map(e=>[e.x,e.y]))}
                stroke=${t[0].color} style="stroke-width:${r.dotSize}px"></path>`:Z})}${L}`,O=hd(e.raw),P=O?ay(e.host):void 0,D=void 0!==P?C[P]:void 0,U=[Ye(e.hass,"chart_aria",{style:Ye(e.hass,`editor_style_${t}`),names:i.series.map(e=>e.entity.name).join(", ")}),...N.map(({s:t,fit:o})=>`${t.entity.name}: ${Py(o,_,t,e.hass)}`)].join(". "),I=Math.max(16,"bubble"===t?r.maxSize/2:r.dotSize);return Sc(a,h,R`${$c({axes:$,ctx:e,content:T,label:U,xLabel:k,overlay:R`${"over"===a.header?Ac(h):Z}
      ${F.length?R`<div class="fit-now-layer" aria-hidden="true">${F}</div>`:Z}
      ${D?Uy(D,i,t,n,e,z):Z}`,hover:O?sy(e,(e,t,o,r)=>function(e,t,o,r,n,a=24){let i,s=a*a;const l=t*r,c=o*n;return e.forEach(([e,t],o)=>{const a=e/ui*r-l,d=t/hi*n-c,u=a*a+d*d;u<=s&&(s=u,i=o)}),i}(C.map(e=>[e.x,e.y]),e,t,o,r,I)):void 0})}
    ${"bubble"===t?function(e,[t,o],r,n){const a=(t,o)=>R`<span class="size-item"
      ><span class="size-dot" style="width:${o}px;height:${o}px"></span>${Oy(t,e,n)}</span
    >`;return R`<div class="size-legend" aria-hidden="true">
    <span class="size-name">${e.entity.name}</span>
    ${a(t,jy(t,[t,o],r.minSize,r.maxSize))}
    ${o>t?a(o,jy(o,[t,o],r.minSize,r.maxSize)):Z}
  </div>`}(i.series[2],j,r,e.hass):Z}
    ${N.length?function(e,t,o){return R`<div class="fit-legend">
    ${e.map(({s:r,color:n,fit:a})=>R`<span class="fit-item"
          ><span class="fit-swatch" style="background:${n}"></span>${e.length>1?R`<span class="fit-name">${r.entity.name}</span>`:Z}<span class="fit-text">${Py(a,t,r,o)}</span></span
        >`)}
  </div>`}(N,_,e.hass):Z}`)}function Uy(e,t,o,r,n,a){const i="time"===r?[e.series]:"bubble"===o?t.series.slice(0,3):[t.series[0],e.series];return cy({x:e.x/ui,y:e.y/hi,plotWidth:a,title:bl(e.t,n.hass),dot:e.color,rows:i.map((t,o)=>({color:t===e.series?e.color:void 0,name:t.entity.name,value:Oy(e.v[o],t,n.hass)}))})}const Iy=e=>Math.round(1e4*e)/100+"%";const Hy=a`
  ${zi}
  ${kc}
  ${_d}
  ${jc}
  ${dy}
  .plot .dots,
  .plot .bubble {
    fill: none;
    stroke-linecap: round;
  }
  .plot .dots {
    stroke-opacity: 0.8;
  }
  .plot .bubble {
    stroke-opacity: 0.55;
  }
  .role {
    flex: none;
    align-self: center;
    font-size: 0.6875em;
    line-height: 1;
    padding: 2px 5px;
    border-radius: 8px;
    color: var(--secondary-text-color);
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
  }
  .size-legend {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 12px;
    padding-top: 6px;
    font-size: 0.8125em;
    color: var(--secondary-text-color);
  }
  .size-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .size-dot {
    flex: none;
    border-radius: 50%;
    border: 1px solid var(--secondary-text-color);
    background: color-mix(in srgb, var(--secondary-text-color) 25%, transparent);
    box-sizing: border-box;
  }
  .frame.compact .size-legend {
    padding-top: 2px;
  }
  .plot .fit-line {
    stroke-width: 2;
    stroke-linecap: round;
  }
  .plot .fit-halo {
    stroke: var(--card-background-color, #fff);
    stroke-width: 5;
    stroke-linecap: round;
    stroke-opacity: 0.85;
  }
  .fit-now-layer {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .fit-now {
    position: absolute;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    border: 2px solid;
    box-shadow: 0 0 0 2px var(--card-background-color, #fff);
    transform: translate(-50%, -50%);
  }
  .fit-now-label {
    position: absolute;
    left: 100%;
    bottom: 100%;
    margin-left: 2px;
    font-size: 11px;
    line-height: 1;
    white-space: nowrap;
    color: var(--primary-text-color);
    text-shadow: 0 0 3px var(--card-background-color, #fff);
  }
  .fit-now-label.end {
    left: auto;
    right: 100%;
    margin-left: 0;
    margin-right: 2px;
  }
  .fit-legend {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 12px;
    padding-top: 6px;
    font-size: 0.8125em;
    color: var(--secondary-text-color);
  }
  .fit-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }
  .fit-swatch {
    flex: none;
    width: 14px;
    height: 2px;
    border-radius: 1px;
  }
  .fit-name {
    color: var(--primary-text-color);
  }
  .frame.compact .fit-legend {
    padding-top: 2px;
  }
`;function Wy(e){wi(e),yc(e),ud(e),iy(e)}const Ry=Vf.map(e=>"x_axis"===e.name?{...e,name:"xy_x_axis"}:e);const qy=(e,t,o=1)=>({number:{min:e,max:t,step:o,mode:"box",unit_of_measurement:"px"}}),By={scatter:[...Tf,{name:"against",path:["against"],default:"entity"},{name:"dot_size",path:["dot_size"],default:6},{name:"jitter",path:["jitter"],default:0},{name:"scatter_fit",path:["fit"],default:"none"},{name:"scatter_now_point",path:["now_point"],default:!1},...Qg,...Ry,...Bf],bubble:[...Tf,{name:"min_size",path:["min_size"],default:6},{name:"max_size",path:["max_size"],default:32},{name:"jitter",path:["jitter"],default:0},...Qg,...Ry,...Bf]};function Zy(e){return t=>{const o="scatter"===e&&"time"===t.config.against,r=rg(`${e}|${Pf(t.config)}|${o}`,t.hass,()=>{return[...Df(t.hass,t.config),..."scatter"===e?[{name:"against",selector:Ff(t.hass,"against",$y)},{type:"grid",name:"",schema:[{name:"dot_size",selector:qy(My[0],My[1])},{name:"jitter",selector:qy(zy[0],zy[1])}]},...o?[]:[{name:"scatter_fit",selector:Ff(t.hass,"scatter_fit",wy)},{name:"scatter_now_point",selector:{boolean:{}}}]]:[{type:"grid",name:"",schema:[{name:"min_size",selector:qy(ky[0],ky[1])},{name:"max_size",selector:qy(ky[0],ky[1])}]},{name:"jitter",selector:qy(zy[0],zy[1])}],...o?[]:ey,...(r=t.hass,[{type:"grid",name:"",schema:[{name:"xy_x_axis",selector:{boolean:{}}},{name:"y_axis",selector:{boolean:{}}},{name:"grid_horizontal",selector:{boolean:{}}},{name:"grid_vertical",selector:{boolean:{}}}]},{name:"axis_labels",selector:Ff(r,"axis_labels",Bs)},{type:"grid",name:"",schema:[{name:"y_min",selector:{number:{mode:"box",step:"any"}}},{name:"y_max",selector:{number:{mode:"box",step:"any"}}}]},{name:"tooltip",selector:{boolean:{}}}]),...Zf(t.hass,!1)];var r});return ug(t,"chart",r,By[e])}}const Vy=[{name:"dot_color",path:["color"]}],Gy=[{name:"dot_color",selector:{text:{}}}];function Yy(){return{schema:Gy,fields:Vy}}const Xy={layout:"chart",group:"distribution",height:270,styles:Hy,thumbnail:()=>q`
    <g fill="var(--primary-color, #03a9f4)" fill-opacity="0.6">
      <circle cx="14" cy="28" r="4" /><circle cx="27" cy="20" r="7" /><circle cx="44" cy="24" r="5" />
      <circle cx="52" cy="11" r="8" /><circle cx="36" cy="33" r="3" />
    </g>`,validate:e=>Fy(e,"bubble"),editor:Zy("bubble"),entityFields:()=>Yy(),disconnect:Wy,render:e=>Dy(e,"bubble")},Ky={from:0,to:1};const Jy=(e,t,o)=>Math.min(o,Math.max(t,e));function Qy(e,t){const o=Jy(t,0,1);let r=Jy(e.to-e.from,o,1);Number.isFinite(r)||(r=1);const n=Jy(Number.isFinite(e.from)?e.from:0,0,1-r);return{from:n,to:n+r}}function ev(e){return e.from>1e-9||e.to<1-1e-9}function tv(e,t,o,r){const n=e.to-e.from,a=e.from+Jy(t,0,1)*n,i=Jy(n/o,r,1),s=a-Jy(t,0,1)*i;return Qy({from:s,to:s+i},r)}function ov(e,t){const o=e.to-e.from,r=Jy(e.from+t,0,1-o);return{from:r,to:r+o}}function rv(e,t,o,r){const n=e.to-e.from,a=e.from+Jy(Math.min(t,o),0,1)*n,i=e.from+Jy(Math.max(t,o),0,1)*n;if(i-a>=r)return{from:a,to:i};const s=(a+i)/2;return Qy({from:s-r/2,to:s+r/2},r)}function nv(e,t){const o=e.end-e.start;return{start:e.start+t.from*o,end:e.start+t.to*o}}function av(e,t){if(0===e.length)return e;let o=0,r=e.length;for(;o<r;){const n=o+r>>1;(e[n].end??e[n].t)<t.start?o=n+1:r=n}const n=Math.max(0,o-1);let a=o;for(;a<e.length&&e[a].t<=t.end;)a++;const i=e.slice(n,Math.min(e.length,a+1));return i.length===e.length?e:i}const iv=new WeakMap;function sv(e,t){const o={zoom:!0===(r=e.raw).zoom,overview:!0===r.overview};var r;const n=t.range.end-t.range.start,a=n>0?Math.min(1,function(e){return e.group?2*{hour:36e5,day:864e5,week:6048e5,month:2592e6}[e.group.unit]:3e5}(t)/n):1,i=`${JSON.stringify(t.period)}|${t.back}|${t.group?.unit??""}|${t.source}`,s=function(e,t){let o=iv.get(e);return o&&o.key===t||(o={key:t,window:Ky,pointers:new Map},iv.set(e,o)),o}(e.host,i);o.zoom||o.overview||(s.window=Ky);const l=Qy(s.window,a),c=t=>{const o=Qy(t,a);o.from===s.window.from&&o.to===s.window.to||(s.window=o,e.requestUpdate())};return{options:o,window:l,zoomed:ev(l),range:nv(t.range,l),minSpan:a,current:()=>Qy(s.window,a),set:c,reset:()=>c(Ky)}}const lv=e=>{const t=e.currentTarget.getBoundingClientRect();return{f:t.width>0?Jy((e.clientX-t.left)/t.width,0,1):0,width:t.width}};function cv(e){try{e.currentTarget.setPointerCapture?.(e.pointerId)}catch{}}const dv=e=>e?.leave({pointerType:"mouse"});function uv(e,t,o){const r=iv.get(e.host),n=()=>{r.gesture=void 0,r.select&&(r.select=void 0,e.requestUpdate())};return{down(e){const{f:n,width:a}=lv(e);if(r.pointers.set(e.pointerId,n),2===r.pointers.size){const[e,n]=[...r.pointers.values()];return r.gesture={kind:"pinch",w0:t.current(),start:e<=n?[e,n]:[n,e]},r.select=void 0,void dv(o)}if(!(r.pointers.size>2)){if("mouse"===e.pointerType&&0===e.button){const o=t.current();r.gesture={kind:ev(o)?"pan":"select",x0:n,w0:o,moved:!1,px:a},cv(e)}o?.move(e)}},move(n){if(!r.pointers.has(n.pointerId))return void o?.move(n);const{f:a}=lv(n);r.pointers.set(n.pointerId,a);const i=r.gesture;if("pinch"===i?.kind){if(r.pointers.size<2)return;const[e,o]=[...r.pointers.values()];return void t.set(function(e,t,o,r){const n=e.to-e.from,a=e.from+t[0]*n,i=e.from+t[1]*n,s=o[1]-o[0];if(Math.abs(s)<.02||Math.abs(t[1]-t[0])<.02)return ov(e,-((o[0]+o[1])/2-(t[0]+t[1])/2)*n);const l=Jy((i-a)/s,r,1),c=a-o[0]*l;return Qy({from:c,to:c+l},r)}(i.w0,i.start,e<=o?[e,o]:[o,e],t.minSpan))}if(i&&("pan"===i.kind||"select"===i.kind))return!i.moved&&Math.abs(a-i.x0)*i.px<4?void o?.move(n):(i.moved||dv(o),i.moved=!0,void("pan"===i.kind?t.set(ov(i.w0,-(a-i.x0)*(i.w0.to-i.w0.from))):(r.select=[i.x0,a],e.requestUpdate())));o?.move(n)},up(e){const{f:o,width:a}=lv(e),i=r.gesture;if(r.pointers.delete(e.pointerId),"pinch"===i?.kind)return void(0===r.pointers.size&&(r.gesture=void 0));"select"===i?.kind&&i.moved&&t.set(rv(i.w0,i.x0,o,t.minSpan));const s=!i||!("moved"in i)||!i.moved;if(n(),"mouse"!==e.pointerType&&s){const n=e.timeStamp||Date.now(),i=r.lastTap;i&&n-i.at<300&&Math.abs(o-i.x)*a<30?(r.lastTap=void 0,t.reset()):r.lastTap={at:n,x:o}}},cancel(e){r.pointers.delete(e.pointerId),"pinch"===r.gesture?.kind&&r.pointers.size>=2||(n(),o?.leave(e))},leave(e){r.gesture&&"mouse"===e.pointerType||(r.pointers.delete(e.pointerId),o?.leave(e))},wheel(e){const{f:o}=lv(e);if(e.ctrlKey||e.metaKey){e.preventDefault();const r=1===e.deltaMode?16*e.deltaY:e.deltaY;return void t.set(tv(t.current(),o,Math.exp(-Jy(r,-100,100)/200),t.minSpan))}const r=e.shiftKey&&0===e.deltaX?e.deltaY:e.deltaX,n=t.current();if(ev(n)&&Math.abs(r)>Math.abs(e.shiftKey?0:e.deltaY)){e.preventDefault();const{width:o}=lv(e);t.set(ov(n,r/Math.max(o,1)*(n.to-n.from)))}},dblclick(){t.reset()}}}function hv(e,t){const o=iv.get(e.host),r=o?.select,n=r?R`<div
        class="zoom-select"
        style="left:${100*Math.min(...r)}%;width:${100*Math.abs(r[1]-r[0])}%"
      ></div>`:Z,a=t.zoomed?R`<button
        class="zoom-reset"
        title=${Ye(e.hass,"zoom_reset")}
        @pointerdown=${e=>e.stopPropagation()}
        @click=${e=>{e.stopPropagation(),t.reset()}}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${pv}></path></svg>
        <span>${Ye(e.hass,"zoom_reset")}</span>
      </button>`:Z;return n===Z&&a===Z?Z:R`${n}${a}`}const pv="M15.5,14H14.71L14.43,13.73C15.41,12.59 16,11.11 16,9.5A6.5,6.5 0 0,0 9.5,3A6.5,6.5 0 0,0 3,9.5A6.5,6.5 0 0,0 9.5,16C11.11,16 12.59,15.41 13.73,14.43L14,14.71V15.5L19,20.5L20.5,19L15.5,14M9.5,14C7,14 5,12 5,9.5C5,7 7,5 9.5,5C12,5 14,7 14,9.5C14,12 12,14 9.5,14M7,9H12V10H7V9Z";const mv=a`
  .plot-area.zoomable {
    touch-action: pan-y;
  }
  .plot-area.zoomable.zoomed {
    cursor: grab;
  }
  .plot-area.zoomable.zoomed:active {
    cursor: grabbing;
  }
  .zoom-select {
    position: absolute;
    top: 0;
    bottom: 0;
    background: color-mix(in srgb, var(--primary-color) 15%, transparent);
    border-left: 1px solid var(--primary-color);
    border-right: 1px solid var(--primary-color);
    pointer-events: none;
    z-index: 1;
  }
  .zoom-reset {
    position: absolute;
    top: 2px;
    right: 2px;
    /* Under the tooltip: the box only covers it while the pointer is away from the corner. */
    z-index: 1;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 8px 2px 6px;
    font: inherit;
    font-size: 11px;
    line-height: 18px;
    color: var(--primary-color);
    background: color-mix(in srgb, var(--card-background-color, #fff) 85%, transparent);
    border: 1px solid color-mix(in srgb, var(--primary-color) 40%, transparent);
    border-radius: 12px;
    cursor: pointer;
  }
  .zoom-reset svg {
    width: 14px;
    height: 14px;
    fill: currentColor;
  }
  .zoom-reset:hover {
    background: color-mix(in srgb, var(--primary-color) 12%, var(--card-background-color, #fff));
  }
  .zoom-reset:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 1px;
  }
  .frame.compact .zoom-reset span {
    display: none;
  }
  .frame.compact .zoom-reset {
    padding: 2px;
  }
  .overview {
    position: relative;
    grid-column: 2;
    grid-row: 3;
    height: 32px;
    margin-top: 6px;
    border-radius: 4px;
    background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
    touch-action: none;
    cursor: crosshair;
    user-select: none;
    -webkit-user-select: none;
  }
  .frame.compact .overview {
    height: 22px;
    margin-top: 4px;
  }
  .overview-lines {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
  .overview-lines path {
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
    opacity: 0.8;
  }
  .overview-shade {
    position: absolute;
    top: 0;
    bottom: 0;
    background: color-mix(in srgb, var(--card-background-color, #fff) 60%, transparent);
    pointer-events: none;
  }
  .overview-window {
    position: absolute;
    top: 0;
    bottom: 0;
    box-sizing: border-box;
    border: 1px solid color-mix(in srgb, var(--primary-color) 70%, transparent);
    border-radius: 4px;
    background: color-mix(in srgb, var(--primary-color) 8%, transparent);
    cursor: grab;
  }
  .overview:not(.zoomed) .overview-window {
    border-color: transparent;
    background: none;
    cursor: crosshair;
  }
  .overview-window:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 1px;
  }
  .overview-handle {
    position: absolute;
    top: 50%;
    width: 4px;
    height: 14px;
    border-radius: 2px;
    background: var(--primary-color);
    transform: translate(-50%, -50%);
    cursor: ew-resize;
  }
  .overview-handle.left {
    left: 0;
  }
  .overview-handle.right {
    left: 100%;
  }
  .overview:not(.zoomed) .overview-handle {
    display: none;
  }
  .plot-wrap.has-overview {
    grid-template-rows: minmax(0, 1fr) auto auto;
    height: 220px;
  }
  .frame.compact .plot-wrap.has-overview {
    height: 140px;
  }
`,fv="chartdeck-sync";const gv=new WeakMap;function yv(e,t){const o=gv.get(e);o&&window.dispatchEvent(new CustomEvent(fv,{detail:{group:o.group,source:e,message:t}}))}function vv(e){const t=gv.get(e);t&&window.removeEventListener(fv,t.listener),gv.delete(e)}function _v(e,t,o){const r="string"==typeof(n=e.raw).sync&&""!==n.sync.trim()?n.sync.trim():void 0;var n;let a=gv.get(e.host);if(!r)return void(a&&vv(e.host));if(!a||a.group!==r){a&&vv(e.host);const t={group:r,handlers:new Map,ctx:e,listener:()=>{}};t.listener=e=>function(e,t){if(!t||t.group!==e.group||t.source===e.ctx.host)return;const o=t.message;if("hover"===o.type){if(o.t===e.remote)return;e.remote=o.t,e.ctx.requestUpdate()}else if("period"===o.type){const t={period:JSON.parse(o.period)};if(o.period!==e.period||!t.period.navigate||Or(e.ctx.host,t.period)===o.steps)return;Pr(e.ctx.host,t.period,o.steps),e.steps=o.steps,e.ctx.requestUpdate()}e.handlers.get(o.type)?.(o)}(t,e.detail),window.addEventListener(fv,t.listener),gv.set(e.host,t),a=t}a.ctx=e,o!==a.sent&&(a.sent=o,yv(e.host,{type:"hover",t:o}));const i=(e=>JSON.stringify(e.period))(t),s=t.period.navigate?Or(e.host,t.period):0;return a.period===i&&a.steps!==s&&yv(e.host,{type:"period",period:i,steps:s}),a.period=i,a.steps=s,void 0===o?a.remote:void 0}const bv=["series","bands"];function xv(e,t,o){const r=e=>{const t=(hi-o.y(e))/hi;return Number.isFinite(t)?Math.min(1,Math.max(0,t)):0},n=[];return t.forEach((e,o)=>{const a=Number.isFinite(e.from)?r(e.from):0,i=o+1<t.length?r(t[o+1].from):1,s=Le(e.color);n.push(q`<stop offset=${a} stop-color=${s}></stop><stop offset=${i} stop-color=${s}></stop>`)}),q`<linearGradient id=${e} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1=${hi} y2="0">
    ${n}
  </linearGradient>`}function wv(e,t,o,r,n){const a=Hi(e.entity.config,n),i=ac(e.points,500),s=di(i).map(o=>ci(o.map(e=>[t.x(e.t),t.y(e.v)]),e.curve)).join(""),l=a.dots?i.filter(e=>null!==e.v&&e.t!==r.start&&e.t!==r.end):[],c=l.length>0&&l.length<=200?q`<path
          class="dots"
          d=${Ri(l.map(e=>[t.x(e.t),t.y(e.v)]))}
          fill="none"
          stroke=${o}
          style="stroke-width:${qi(a.width)}px"
        ></path>`:Z;return q`<g class="series" data-series=${e.index}>
    <path
      class="line ${e.dash?"dashed":""}"
      d=${s}
      fill="none"
      stroke=${o}
      style="stroke-width:${a.width}px"
    ></path>
    ${c}
  </g>`}function $v(e,t,o,r,n,a,i){const{range:s}=e;return au(t.map(e=>({points:e.points.filter(e=>e.t>=o.start&&e.t<=o.end),decimals:e.entity.decimals,color:e.color})),n,{at:e=>[r.x(e.t)/ui,r.y(e.v)/hi],width:vc(i),height:a?96:162,skip:t=>void 0===e.group&&(t.t===s.start||t.t===s.end)},i.hass)}function kv(e,t){const o="outside"===t.labels;return(e?110:180)-(o&&t.x?e?14:18:0)-(o&&t.y?6:0)}function Mv(e,t,o){const r=e.series.reduce((e,t)=>e+t.entity.name.length+t.entity.display.length+6,0);return{l:0,t:0,r:Math.min(o,8*r),b:t?24:34}}const zv={layout:"chart",group:"history",height:240,styles:a`
    ${zi}
    ${kc}
    ${_d}
    ${Yd}
    ${jc}
    ${mv}
    ${rm}
    ${Xh}
    ${iu}
    ${xu}
    ${op}
    ${Td}
    ${Zu}
    ${ph}
    ${Lh}
    ${Cf}
    ${Vm}
    ${od}
    ${Cd}
    .style-line .line {
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .style-line .dots {
      stroke-linecap: round;
    }
    .style-line .line.dashed {
      stroke-dasharray: 6 5;
    }
  `,thumbnail:()=>q`
    <path d="M4 30 C14 28 16 14 26 16 S40 26 46 18 S56 8 60 10" fill="none"
      stroke="var(--primary-color, #03a9f4)" stroke-width="3" stroke-linecap="round" />
    <path d="M4 34 C16 33 22 26 32 28 S50 30 60 24" fill="none" stroke="var(--warning-color, #f59e0b)"
      stroke-width="2.5" stroke-linecap="round" stroke-dasharray="4 3" />`,validate(e){if(fi(e),Qs(e),pd(e),Id(e),Vi(e),zc(e),Ul(e),function(e){for(const t of["zoom","overview"])if(void 0!==e[t]&&"boolean"!=typeof e[t])throw new Error(`"${t}" must be true or false`)}(e),Hp(e),function(e){const t=e;if(void 0!==t.labels&&"boolean"!=typeof t.labels)throw new Error('"labels" must be true or false');if(void 0!==t.labels_show&&!Xd.includes(t.labels_show))throw new Error(`"labels_show" must be one of: ${Xd.join(", ")}`);if(void 0!==t.labels_position&&!Kd.includes(t.labels_position))throw new Error(`"labels_position" must be one of: ${Kd.join(", ")}`);if(void 0!==t.labels_overlap&&"boolean"!=typeof t.labels_overlap)throw new Error('"labels_overlap" must be true or false')}(e),function(e){const t=e.extremes;if(void 0!==t){if("object"!=typeof t||null===t||Array.isArray(t))throw new Error('"extremes" must have "min", "max" (true or false) and "average"');const e=t;for(const t of["min","max"])if(void 0!==e[t]&&"boolean"!=typeof e[t])throw new Error(`"extremes.${t}" must be true or false`);if(void 0!==e.average&&!su.includes(e.average))throw new Error(`"extremes.average" must be one of: ${su.join(", ")}`)}for(const o of e.entities??[]){if("object"!=typeof o)continue;const e=o.extremes;if(void 0!==e&&"boolean"!=typeof e)throw new Error(`"extremes" of ${o.entity} must be true or false`)}}(e),function(e){if(void 0!==e.sync&&("string"!=typeof e.sync||""===e.sync.trim()))throw new Error('"sync" must be a group name')}(e),function(e){if(void 0!==e.multiples&&"boolean"!=typeof e.multiples)throw new Error('"multiples" must be true or false');if(void 0!==e.multiples_scale&&!ep.includes(e.multiples_scale))throw new Error(`"multiples_scale" must be one of: ${ep.join(", ")}`);const t=e.multiples_columns;if(void 0!==t&&!(Number.isInteger(t)&&t>=1&&t<=6))throw new Error('"multiples_columns" must be a whole number from 1 to 6')}(e),function(e){const t=e.forecast_hours;if(void 0!==t&&!("number"==typeof t&&Number.isFinite(t)&&t>0))throw new Error('"forecast_hours" must be a number above 0');for(const o of e.entities??[]){if("object"!=typeof o)continue;const e=o.forecast;if(void 0===e)continue;const t=`"forecast" of ${o.entity}`;if("object"!=typeof e||null===e||Array.isArray(e))throw new Error(`${t} must have an "entity"`);const r=e;if(void 0!==r.entity&&!Cu(r.entity))throw new Error(`"forecast.entity" of ${o.entity} must be an entity id`);for(const n of["attribute","value_key","time_key"])if(!Nu(r[n]))throw new Error(`"forecast.${n}" of ${o.entity} must be text`);if(void 0!==r.type&&!Su.includes(r.type))throw new Error(`"forecast.type" of ${o.entity} must be one of: ${Su.join(", ")}`);if(void 0!==r.multiply&&("number"!=typeof r.multiply||!Number.isFinite(r.multiply)))throw new Error(`"forecast.multiply" of ${o.entity} must be a number`)}}(e),function(e){const t=e;for(const r of["anomalies","anomalies_band"])if(void 0!==t[r]&&"boolean"!=typeof t[r])throw new Error(`"${r}" must be true or false`);if(void 0!==t.anomalies_window&&"auto"!==t.anomalies_window&&void 0===rh(t.anomalies_window))throw new Error('"anomalies_window" must be a time such as 30min, 2h or 1d (or auto)');const o=t.anomalies_sigma;if(void 0!==o&&!("number"==typeof o&&Number.isFinite(o)&&o>0))throw new Error('"anomalies_sigma" must be a number above 0');if(void 0!==t.anomalies_color&&"string"!=typeof t.anomalies_color)throw new Error('"anomalies_color" must be text')}(e),function(e){const t=wh(e),o=t.find(e=>void 0===xh(e));if(void 0!==o)throw new Error(`"compare" has "${String(o)}": use 1d, 7d, 1y, 3mo or 12h`);if(t.length>4)throw new Error('"compare" can have at most 4 offsets');const r=e.compare_style;if(void 0!==r&&!yh.includes(r))throw new Error(`"compare_style" must be one of: ${yh.join(", ")}`)}(e),Mf(e),function(e){const t=e.goal;if(void 0===t)return;if(!Lm(t))throw new Error('"goal" must have a "target"');const o=t.target;if(!(void 0===o||Nm(o)||"number"==typeof o&&Number.isFinite(o)))throw new Error('"goal.target" must be a number or an entity id');const r=[["period",Em],["direction",Sm],["project",Am]];for(const[i,s]of r)if(void 0!==t[i]&&!s.includes(t[i]))throw new Error(`"goal.${i}" must be one of: ${s.join(", ")}`);const n=e.entities?.[0],a=Lm(n)?n.transform:void 0;if(void 0!==a&&"cumulative"!==a)throw new Error(`"goal" paces the first entity's running total, so that entity can't also have "transform: ${String(a)}"`)}(e),function(e){const t=e;for(const a of["normal_range","normal_range_median","normal_range_marks"])if(void 0!==t[a]&&"boolean"!=typeof t[a])throw new Error(`"${a}" must be true or false`);const o=t.normal_range_weeks;if(void 0!==o&&!(Number.isInteger(o)&&o>=1&&o<=12))throw new Error('"normal_range_weeks" must be a whole number from 1 to 12');if(void 0!==t.normal_range_days&&!Oh.includes(t.normal_range_days))throw new Error(`"normal_range_days" must be one of: ${Oh.join(", ")}`);for(const a of["normal_range_low","normal_range_high"])if(void 0!==t[a]&&!Uh(t[a]))throw new Error(`"${a}" must be a number from 0 to 100`);if(!((t.normal_range_low??10)<(t.normal_range_high??90)))throw new Error('"normal_range_low" must be below "normal_range_high"');if(void 0!==t.normal_range_color&&"string"!=typeof t.normal_range_color)throw new Error('"normal_range_color" must be text');if(!0!==t.normal_range)return;if(void 0!==e.goal)throw new Error('"normal_range" can\'t be used with "goal": the goal draws a running total');const r=(e.entities??[]).filter(e=>"object"==typeof e&&null!==e),n=r.find(e=>void 0!==e.transform);if(n)throw new Error(`"normal_range" can't be used with "transform: ${String(n.transform)}": the usual range is worked out from the readings themselves`);if(Bn(e)&&(e.entities??[]).some(t=>qn("string"==typeof t?{}:t,e)))throw new Error('"normal_range" can\'t be used with "cost": the usual range is in the entity\'s own unit, not money')}(e),Zc(e),wd(e),void 0!==e.color_by&&!bv.includes(e.color_by))throw new Error(`"color_by" must be one of: ${bv.join(", ")}`)},editor:function(e){const t=rg(`line|${Pf(e.config)}|${o=e.config,!0===o?.labels?"labels":""}|${(e=>!0===e?.multiples?"multiples":"")(e.config)}|${Xu(e.config)}|${fh(e.config)}|${Fh(e.config)}|${Jh(e.config)}|${Bc(e.config)}`,e.hass,()=>{return[...Df(e.hass,e.config),...Th(e.hass,e.config),{type:"grid",name:"",schema:[{name:"curve",selector:Ff(e.hass,"curve",ii)},{name:"color_by",selector:Ff(e.hass,"color_by",["series","bands"])}]},{type:"grid",name:"",schema:[{name:"line_width",selector:ns},{name:"dots",selector:{boolean:{}}}]},...Qf(e.hass,e.config),...Gf(e.hass),...Xf(e.hass),...xd,{name:"y_scale",selector:Ff(e.hass,"y_scale",qs)},...Kf,...Ku(e.config),...Jf,...Lf(e.hass),...(t=e.hass,[{type:"grid",name:"",schema:[{name:"extremes_max",selector:{boolean:{}}},{name:"extremes_min",selector:{boolean:{}}}]},{name:"extremes_average",selector:{select:{mode:"dropdown",options:su.map(e=>({value:e,label:Ye(t,`editor_extremes_average_${e}`)}))}}}]),...gh(e.config),...Qh(e.hass,e.config),...eg,...Zf(e.hass),...qc(e.config),...tg(e.hass,e.config),{type:"grid",name:"",schema:[{name:"summary_text",selector:{text:{}}},{name:"summary_show",selector:{boolean:{}}}]}];var t});var o;return R`${ug(e,"chart",t,hg)}${tc(e)}${Qm(e)}${zm(e)}`},entityFields:(e,t)=>{const o=ps(e),r=is(!0===t.dots);return function(e,t){const o=Ge(e);let r=Ju.get(o);if(!r||r.base!==t.schema){const n=t=>Ye(e,t);r={base:t.schema,schema:[...t.schema,{type:"expandable",name:"",flatten:!0,title:n("editor_forecast_title"),schema:[{name:"forecast_entity",selector:{entity:{}}},{type:"grid",name:"",schema:[{name:"forecast_attribute",selector:{text:{}}},{name:"forecast_type",selector:{select:{mode:"dropdown",options:Su.map(e=>({value:e,label:n(`editor_forecast_type_${e}`)}))}}},{name:"forecast_value_key",selector:{text:{}}},{name:"forecast_time_key",selector:{text:{}}},{name:"forecast_multiply",selector:{number:{mode:"box",step:"any"}}}]}]}]},Ju.set(o,r)}let n=Qu.get(t.fields);return n||(n=[...t.fields,...Vu],Qu.set(t.fields,n)),{schema:r.schema,fields:n}}(e,hu(uu(t))?{schema:Mu(o,e),fields:Eu(r)}:{schema:o,fields:r})},watch:e=>[...Rp(e),...Fu(e),...Zn(e),...Tm(e)],disconnect(e){wi(e),yc(e),ud(e),function(e){iv.delete(e)}(e),Xp(e),vv(e),function(e){Iu(e,new Set),Uu.delete(e)}(e),function(e){for(const t of Mh.get(e)?.values()??[])t.pause()}(e),Af(e),function(e){const t=qh.get(e);t?.statistics.pause(),t?.history.pause()}(e),Ed(e)},render(e){const t=function(e){const t=Fm(e.raw);if(!t)return e;const o=Lm(e.raw.period)?e.raw.period:{},r={...e.raw,period:{calendar:t.period,until:"end",...void 0!==o.offset?{offset:o.offset}:{},...void 0!==o.navigate?{navigate:o.navigate}:{}}};delete r.group_by,delete r.aggregate,void 0===r.y_min&&(r.y_min=0);const n=e.items.map((e,t)=>t>0||"cumulative"===e.config.transform?e:{...e,config:{...e.config,transform:"cumulative",transform_reset:"none"}});return{...e,raw:r,items:n}}(e),o=Wu(t,yi(t,Date.now(),{ghost:qa(t.raw),raw:!0})),r=o.frame,n=cd(t.host),a=_v(t,r,n),i=bi(r,t),s=$i(r,t),l=jh(t,r),c=function(e,t,o=Date.now()){const r=Fm(e.raw),n=t.series.find(e=>0===e.index);if(r&&n)return{goal:r,target:Om(r,e.hass),projection:Dm(n.points,t.range,o,r.project,r.period),range:t.range,entity:n.entity,ended:o>=t.range.end}}(t,r),d=function(e,t){const o=e?Wm(e,t):void 0;return o?R`<div class="goal-pill ${o.good?"good":"bad"}" role="status">${o.text}</div>`:Z}(c,t.hass),u=Zh(t,r),h=t.config.show.name?R`${function(e,t){if(0===t.length)return Z;const o=e.raw.compare_style??"grey",r=new Set,n=t.filter(e=>!r.has(e.ghost)&&!!r.add(e.ghost));return R`<div class="compare-key">
    ${n.map(t=>R`<span class="compare-item"
          ><svg viewBox="0 0 18 6" aria-hidden="true">
            <line
              x1="1"
              x2="17"
              y1="3"
              y2="3"
              stroke=${"grey"===o?"var(--secondary-text-color)":"currentColor"}
              stroke-dasharray=${Ch[t.ghost%Ch.length]||Z}
            ></line></svg
          >${kh(t.offset,e.hass)}</span
        >`)}
  </div>`}(t,l)}${Yh(t,u)}`:Z,p=Qc(t,Ec(t.raw),i===Z&&s===Z&&d===Z?Z:R`${i}${s}${d}${h}`),{layout:m,header:f}=p,g=ki(r,t);if(g)return Sc("over"===m.header?{...m,header:"above"}:m,f,g);if(p.table)return Sc(m,f,td(t,r,{heading:kg}));const y=function(e){if(!0===e.multiples)return{scale:e.multiples_scale??"auto",columns:e.multiples_columns}}(t.raw);if(y){const e=Qc(t,{...m,header:"above"},i),o="log"===t.raw.y_scale?{...r,series:r.series.map(e=>({...e,points:uc(e.points),...e.hidden?{hidden:uc(e.hidden)}:{}}))}:r;return Sc(e.layout,e.header,tp(t,o,y,n??a,(e,r,i)=>function(e,t,o,r,n,a,i=Z,s=cd(e.host)){const{scales:l}=r,c=Jd(e.raw),d=hd(e.raw),u="bands"===e.raw.color_by,h=u?q`${o.map(e=>xv(`cd-bands-${e.index}${a}`,e.entity.bands,l))}`:Z,p=Wi(o,t=>Hi(t.entity.config,e.raw).onTop),m=q`${p.map(o=>wv(o,l,u?`url(#cd-bands-${o.index}${a})`:o.color,t.range,e.raw))}`,f=Ye(e.hass,"chart_aria",{style:Ye(e.hass,"editor_style_line"),names:o.map(e=>e.entity.name).join(", ")});return $c({axes:r,ctx:e,content:q`${Nd(o,l)}${m}`,label:f,defs:h,overlay:R`${i} ${c?$v(t,o,t.range,l,c,!0,e):Z}
    ${d?vd(e,o,l,s,n,{after:Zd(e,o,s)}):Z}`,hover:d?md(e,t.range,o.map(e=>e.points)):void 0,tap:Gd(e,t.range,o)})}(t,o,[e],r,i,`-${e.index}`,Z,n??a)))}const v=sv(t,r),_=v.range,b="log"===t.raw.y_scale,x=v.zoomed?r.series.map(e=>({...e,points:av(e.points,_),...e.hidden?{hidden:av(e.hidden,_)}:{}})):r.series,w=o.series.map(e=>({...e,points:(b?uc:e=>e)(v.zoomed?av(e.points,_):e.points)})),$=b?x.map(e=>({...e,points:uc(e.points),...e.hidden?{hidden:uc(e.hidden)}:{}})):x,k=l.map(e=>{const t=v.zoomed?av(e.points,_):e.points;return{...e,points:b?uc(t):t}}),M=function(e,t,o,r,n){const a=Wp(e).filter(e=>"line"===e.type).map(e=>qp(e.value,t,o)).filter(Tp);return r&&n?[...a,...jp(Ap(r,n),n.range)]:a}(t.raw,t.hass,Bp(r),t,r).filter(e=>!b||e>0).map(e=>({t:_.start,v:e})),z=$.flatMap(e=>e.hidden?[e.hidden]:[]),E=Hs([...$.map(e=>e.points),...z,...k.map(e=>e.points),...w.map(e=>e.points),M,Im(c),(S=u,A=_.start,S.flatMap(e=>e.slots.flatMap(e=>e?[{t:A,v:e.lo},{t:A,v:e.hi}]:[])))]);var S,A;if(b&&!E){const e=R`<div class="chart-message">${Ye(t.hass,"chart_log_nothing")}</div>`;return Sc("over"===m.header?{...m,header:"above"}:m,f,e)}const j=_c(t,_,E),{scales:C}=j,N=hd(t.raw)&&!function(e){const t=iv.get(e)?.gesture;return!!t&&("pinch"===t.kind||"moved"in t&&t.moved)}(t.host),L="bands"===t.raw.color_by,F=L?q`${x.map(e=>xv(`cd-bands-${e.index}`,e.entity.bands,C))}`:Z,T=Wi($,e=>Hi(e.entity.config,t.raw).onTop),O=q`${T.map(e=>wv(e,C,L?`url(#cd-bands-${e.index})`:e.color,r.range,t.raw))}`,P=hd(t.raw)?md(t,_,[...x,...w].map(e=>e.points)):void 0,D=om(t,r,C,vc(t)),U=function(e,t,o,r){const n=Ih(e.raw);if(!n||0===t.length)return{behind:Z,overlay:Z};const a=[],i=[];for(const{s:l,slots:c}of t){const e=Gh(c,r),t=ch(e,1,o.x,o.y);if(t&&a.push(q`<path class="normal-band" data-series=${l.index} d=${t} fill=${l.color}></path>`),n.median){const t=e.map((e,t)=>e?{t:e.t,v:e.v}:{t:t,v:null}),r=di(t).map(e=>ci(e.map(e=>[o.x(e.t),o.y(e.v)]),"straight")).join("");r&&a.push(q`<path class="normal-median" d=${r} fill="none" stroke=${l.color}></path>`)}if(n.marks)for(const r of Rh(l.points,c).slice(0,60)){const e=o.x(r.t)/ui,t=o.y(r.v)/hi;e>=0&&e<=1&&t>=0&&t<=1&&i.push({s:l,o:r,x:e,y:t})}}const s=t=>{const o=o=>Gt(o,t.s.entity.decimals,e.hass);return Ye(e.hass,"above"===t.o.side?"normal_range_above":"normal_range_below",{name:t.s.entity.name,value:Kt(o(t.o.v),t.s.entity.unit),low:o(t.o.lo),high:Kt(o(t.o.hi),t.s.entity.unit)})};return{behind:a.length?q`<g class="normal-range">${a}</g>`:Z,overlay:i.length?R`<div class="anomaly-layer normal-range-marks" style="--cd-anomaly:${Le(n.color)}">
          ${i.map(e=>R`<span
                class="anomaly-dot normal-range-dot"
                style="left:${Vh(e.x)};top:${Vh(e.y)}"
                role="img"
                aria-label=${s(e)}
                title=${s(e)}
              ></span>`)}
        </div>`:Z}}(t,u,C,r.range),I=Jd(t.raw),H=vc(t),W=bu({ctx:t,series:x,scales:C,range:_,group:r.group,timeWeighted:"history"===r.source&&void 0===r.group,width:H,height:kv(m.compact,j.options),until:Math.min(_.end,Date.now()),obstacles:"over"===m.header?[Mv(r,m.compact,H)]:[]}),B=hh({ctx:t,series:$,scales:C,range:_,width:H,height:kv(m.compact,j.options),obstacles:"over"===m.header?[Mv(r,m.compact,H)]:[]}),V=Ye(t.hass,"chart_aria",{style:Ye(t.hass,"editor_style_line"),names:r.series.map(e=>e.entity.name).join(", ")}),G=jd(t,x,C,_,V),Y=Fd(t,r,_,C,v.options.overview?function(e,t,o,r){const n=iv.get(e.host),a=t.window,i=e=>lv(e),s=nv(o,a),l=Ye(e.hass,"zoom_window",{from:bl(s.start,e.hass),to:bl(s.end,e.hass)}),c=e=>Math.round(1e4*e)/100+"%";return R`<div
    class="overview ${t.zoomed?"zoomed":""}"
    @pointerdown=${e=>{if(e.button>0)return;e.stopPropagation();const{f:o,width:r}=i(e),a=t.current(),s=10/Math.max(r,1);let l="new";ev(a)&&(Math.abs(o-a.from)<=s?l="left":Math.abs(o-a.to)<=s?l="right":o>a.from&&o<a.to&&(l="move")),n.gesture={kind:l,f0:o,w0:a,moved:!1,px:r},cv(e)}}
    @pointermove=${e=>{const o=n.gesture;if(!o||!("f0"in o))return;const{f:r}=i(e);if(!o.moved&&Math.abs(r-o.f0)*o.px<4)return;o.moved=!0;const{w0:a}=o;"move"===o.kind?t.set(ov(a,r-o.f0)):"left"===o.kind?t.set({from:Math.min(r,a.to-t.minSpan),to:a.to}):"right"===o.kind?t.set({from:a.from,to:Math.max(r,a.from+t.minSpan)}):t.set(rv(Ky,o.f0,r,t.minSpan))}}
    @pointerup=${()=>{const e=n.gesture;if(e&&"f0"in e&&(n.gesture=void 0,!e.moved&&"new"===e.kind&&ev(e.w0))){const o=e.w0.to-e.w0.from;t.set({from:e.f0-o/2,to:e.f0+o/2})}}}
    @pointercancel=${()=>n.gesture=void 0}
    @dblclick=${e=>{e.stopPropagation(),t.reset()}}
  >
    <svg class="overview-lines" viewBox="0 0 ${ui} ${40}" preserveAspectRatio="none" aria-hidden="true">
      ${r}
    </svg>
    <div class="overview-shade" style="left:0;width:${c(a.from)}"></div>
    <div class="overview-shade" style="left:${c(a.to)};right:0"></div>
    <div
      class="overview-window"
      style="left:${c(a.from)};width:${c(a.to-a.from)}"
      tabindex="0"
      role="slider"
      aria-label=${Ye(e.hass,"zoom_window_label")}
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow=${Math.round((a.from+a.to)/2*100)}
      aria-valuetext=${l}
      @keydown=${e=>{const o=t.current(),r=o.to-o.from,n=.5,a={ArrowLeft:()=>ov(o,-r/4),ArrowRight:()=>ov(o,r/4),ArrowUp:()=>tv(o,n,1.5,t.minSpan),ArrowDown:()=>tv(o,n,1/1.5,t.minSpan),"+":()=>tv(o,n,1.5,t.minSpan),"=":()=>tv(o,n,1.5,t.minSpan),"-":()=>tv(o,n,1/1.5,t.minSpan),Home:()=>ov(o,-1),End:()=>ov(o,1),Escape:()=>Ky}[e.key];a&&(e.preventDefault(),e.stopPropagation(),t.set(a()))}}
    >
      <span class="overview-handle left"></span><span class="overview-handle right"></span>
    </div>
  </div>`}(t,v,r.range,function(e,t){const o=Hs(e.map(e=>e.points));if(!o)return q``;const[r,n]=Ws(o),a=Rs([t.start,t.end],[0,ui]),i=Rs([r,n],[38,2]);return q`${e.map(e=>{const t=di(ac(e.points,200)).map(e=>1===e.length?`M${a(e[0].t).toFixed(1)},${i(e[0].v).toFixed(1)}h0.5`:`M${e.map(e=>`${a(e.t).toFixed(1)},${i(e.v).toFixed(1)}`).join("L")}`).join("");return q`<path d=${t} fill="none" stroke=${e.color}></path>`})}`}(r.series,r.range)):Z);return Sc(m,f,$c({axes:j,ctx:t,content:q`${D.behind}${U.behind}${Nh(k,C)}${Nd($,C)}${B.behind}${W.lines}${Rm(c,C)}${Ru(w,C)}${O}${qm(c,C)}${D.front}`,label:V,defs:F,overlay:R`${"over"===m.header?Ac(f):Z}
        ${I?$v(r,$,_,C,I,m.compact,t):Z}
        ${hv(t,v)} ${D.overlay} ${W.overlay} ${B.overlay} ${U.overlay}
        ${jf(t,r,_,C,H)} ${Zm(c,C,t.hass)}
        ${w.length?Bu(t,w,C):Z} ${G.layer}
        ${N?vd(t,[...x,...k,...qu(t,w,_.start)],C,n??a,vc(t),{footer:()=>Jp(t,r,n??a),after:Zd(t,x,n??a)}):Z}`,hover:P,summary:Rl(t,r.series,{range:r.range,live:r.live}),gestures:v.options.zoom?uv(t,v,P):void 0,tap:Gd(t,_,x,v.options.zoom),classes:v.options.zoom?"zoomable "+(v.zoomed?"zoomed":""):"",keys:G.keys,...Y}))}},Ev=["line","column","area"],Sv=["auto","left","right"],Av=e=>e.config,jv=e=>Av(e).type??"line";function Cv(e,t){const o={...e},r=t.some(e=>"column"===jv(e));return"none"!==e.group_by&&(void 0!==e.group_by&&"auto"!==e.group_by||r)?void 0!==e.group_by&&"auto"!==e.group_by||(o.group_by=Tc(Nr(e.period))):delete o.group_by,"auto"===e.aggregate&&delete o.aggregate,o}function Nv(e,t){const o=e.flatMap(e=>e.points.map(e=>e.v));return Ic(o,t.includes("column"))}const Lv=[...Tf.map(e=>"group_by"===e.name||"aggregate"===e.name?{...e,default:"auto"}:e),{name:"curve",path:["curve"],default:"smooth"},{name:"line_width",path:["line_width"],default:Di},{name:"dots",path:["dots"],default:!1},{name:"rounded",path:["rounded"],default:!0},...Vf,...Bf];const Fv=[{name:"series_type",path:["type"],default:"line"},{name:"series_axis",path:["y_axis"],default:"auto"},{name:"series_color",path:["color"]},{name:"series_aggregate",path:["aggregate"],default:"auto"},{name:"curve",path:["curve"]},{name:"line_width",path:["line_width"]},{name:"dash",path:["dash"],default:!1},{name:"negative_color",path:["negative_color"]}],Tv={layout:"chart",group:"history",height:240,styles:a`
    ${zi}
    ${kc}
    ${_d}
    ${jc}
    ${Bg}
    ${Tg}
    .lines-over {
      pointer-events: none;
    }
    .lines-over .line {
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .lines-over .dots {
      stroke-linecap: round;
    }
    .lines-over .line.dashed {
      stroke-dasharray: 6 5;
    }
  `,thumbnail:()=>q`
    <path d="M10 36 V22 a2 2 0 0 1 2 -2 h6 a2 2 0 0 1 2 2 V36 Z" fill="var(--primary-color, #03a9f4)" opacity="0.8" />
    <path d="M27 36 V14 a2 2 0 0 1 2 -2 h6 a2 2 0 0 1 2 2 V36 Z" fill="var(--primary-color, #03a9f4)" opacity="0.8" />
    <path d="M44 36 V18 a2 2 0 0 1 2 -2 h6 a2 2 0 0 1 2 2 V36 Z" fill="var(--primary-color, #03a9f4)" opacity="0.8" />
    <path d="M4 26 C14 20 22 8 32 10 S50 22 60 6" fill="none" stroke="var(--warning-color, #f59e0b)"
      stroke-width="2.5" stroke-linecap="round" />`,validate:function(e){if(void 0!==e.group_by&&!Cc.includes(e.group_by))throw new Error(`"group_by" must be one of: ${Cc.join(", ")}`);if(void 0!==e.aggregate&&!Nc.includes(e.aggregate))throw new Error(`"aggregate" must be one of: ${Nc.join(", ")}`);const t={...e};if("auto"!==e.group_by&&"none"!==e.group_by||delete t.group_by,"auto"===e.aggregate&&delete t.aggregate,fi(t),cn(t),Qs(e),pd(e),Vi(e),zc(e),void 0!==e.rounded&&"boolean"!=typeof e.rounded)throw new Error('"rounded" must be true or false');for(const o of e.entities??[]){if("object"!=typeof o)continue;const e=o;if(void 0!==e.type&&!Ev.includes(e.type))throw new Error(`"type" of ${o.entity} must be one of: ${Ev.join(", ")}`);if(void 0!==e.y_axis&&"left"!==e.y_axis&&"right"!==e.y_axis)throw new Error(`"y_axis" of ${o.entity} must be one of: left, right`);if(void 0!==e.aggregate&&!ln.includes(e.aggregate))throw new Error(`"aggregate" of ${o.entity} must be one of: ${ln.join(", ")}`)}},editor:function(e){const t="none"===e.config.group_by,o={...e.config,group_by:void 0},r=rg(`combined|${Pf(o)}|${t}`,e.hass,()=>[...Df(e.hass,o).slice(0,-1),{type:"grid",name:"",schema:[{name:"group_by",selector:Ff(e.hass,"group_by",Cc)},...t?[]:[{name:"aggregate",selector:Ff(e.hass,"aggregate",Nc)}]]},{name:"curve",selector:Ff(e.hass,"curve",ii)},{type:"grid",name:"",schema:[{name:"line_width",selector:ns},{name:"dots",selector:{boolean:{}}},{name:"rounded",selector:{boolean:{}}}]},...Gf(e.hass),...Zf(e.hass)]);return ug(e,"chart",r,Lv)},entityFields:e=>({schema:rg("combined-entity",e,()=>[{type:"grid",name:"",schema:[{name:"series_type",selector:Ff(e,"series_type",Ev)},{name:"series_axis",selector:Ff(e,"series_axis",Sv)},{name:"series_color",selector:{text:{}}},{name:"series_aggregate",selector:Ff(e,"series_aggregate",["auto",...ln])}]},{type:"grid",name:"",schema:[{name:"curve",selector:Ff(e,"curve",ii)},{name:"line_width",selector:ns},{name:"dash",selector:{boolean:{}}},{name:"negative_color",selector:{text:{}}}]}]),fields:Fv}),disconnect(e){wi(e),yc(e),ud(e)},render:function(e){const t={...e,raw:Cv(e.raw,e.items)},o=t.raw,r=yi(t,Date.now(),{aggregate:t=>function(e,t){const o=t.aggregate;return Av(e).aggregate??(o&&"auto"!==o?o:Oc(e)?"change":"mean")}(t,e.raw)}),n=bi(r,t),a=$i(r,t),i=n===Z&&a===Z?Z:R`${n}${a}`,s=ki(r,t),l=Ec(o);if(s)return Sc("over"===l.header?{...l,header:"above"}:l,i,s);const c=r.series.map(e=>jv(e.entity)),d=function(e){const t=e[0]?.unit,o=e.map(e=>Av(e).y_axis??(e.unit===t?"left":"right"));return o.includes("left")?o:o.map(()=>"left")}(r.series.map(e=>e.entity)),u=r.group,h=r.series.map(e=>u?{...e,points:e.points.map(e=>({...e,t:void 0!==e.end?(e.t+e.end)/2:e.t}))}:e),p=u?Math.max(r.range.end,an(r.series.flatMap(e=>e.points.map(e=>e.end??0)))):0,m=u?{...r.range,end:p}:r.range,f=e=>h.filter((t,o)=>d[o]===e),g=e=>c.filter((t,o)=>d[o]===e),y=Nv(f("left"),g("left"));let v=o;y&&g("left").includes("column")?v={...o,y_min:o.y_min??(y[0]>=0?0:void 0),y_max:o.y_max??(y[1]<=0?0:void 0)}:g("left").includes("area")&&(v=Pg(y,o));const _=_c({...t,raw:v},m,y),b=_.scales,x=f("right"),w=Nv(x,g("right")),$={};w&&(g("right").includes("column")||g("right").includes("area"))&&(w[0]>=0&&w[0]<=w[1]/2&&($.min=0),w[1]<=0&&w[1]>=w[0]/2&&($.max=0));const k=x.length?al(w,$,4):void 0,M=k?{x:b.x,y:Rs(k.domain,[hi,0]),domain:k.domain}:void 0,z=e=>"right"===d[e.index]&&M?M:b,E=h.filter(e=>"area"===c[e.index]).map(e=>Hg(e,e.points,z(e),o,{range:m})),S=h.filter(e=>"line"===c[e.index]).map(e=>wv({...e,points:e.points},z(e),e.color,m,o)),A=h.filter(e=>"column"===c[e.index]),j=Dc(r.series.filter(e=>"column"===c[e.index]).map(e=>e.points),u?1/0:r.range.end),C=!1===o.rounded?0:4,N=[];j.times.forEach((e,t)=>{const o=b.x(e),r=b.x(j.ends[t]);A.forEach((e,n)=>{const a=j.values[n][t];if(null===a)return;const i=z(e),s=Math.min(Math.max(0,i.domain[0]),i.domain[1]),[l,c]=Uc(o,r,n,A.length);N.push(Eg(i,l,c,Math.min(s,a),Math.max(s,a),e.color,a>=s?"top":"bottom",e.index))})});const L=j.times.map((e,t)=>(e+j.ends[t])/2),F=h.map(e=>{if("column"!==c[e.index]||u)return e;const t=A.indexOf(e);return{...e,points:L.map((e,o)=>({t:e,v:j.values[t][o]}))}}),T=new Map;for(const D of r.series)for(const e of D.points)void 0!==e.end&&T.set((e.t+e.end)/2,[e.t,e.end]);const O=hd(o),P=Ye(t.hass,"chart_aria",{style:Ye(t.hass,"editor_style_combined"),names:r.series.map(e=>e.entity.name).join(", ")});return Sc(l,i,$c({axes:_,ctx:t,right:k&&M?{value:k,y:M.y}:void 0,content:q`${E.map(e=>e.body)}`,defs:q`${E.map(e=>e.defs)}`,label:P,overlay:R`<div class="columns" style="--r:${C}px">${N}</div>
        <svg class="plot lines-over" viewBox="0 0 ${ui} ${hi}" preserveAspectRatio="none" aria-hidden="true">
          ${S}
        </svg>
        ${"over"===l.header?Ac(i):Z}
        ${O?vd(t,F,b,cd(t.host),vc(t),{dotY:(e,t)=>"column"===c[e.index]||null===t.v?null:z(e).y(t.v),heading:e=>{const o=T.get(e);return o&&u?kg(o[0],o[1],u.unit,t.hass):bl(e,t.hass)}}):Z}`,hover:O?md(t,m,F.map(e=>e.points)):void 0}))}};function Ov(e,t){const o=new Array(168).fill(0),r=new Array(168).fill(0);for(const n of e){if(null===n.v)continue;const e=fr(n.t,t.timeZone),a=(e.weekday-t.firstDay+7)%7*24+e.hour;o[a]+=n.v,r[a]+=1}return o.map((e,t)=>({row:Math.floor(t/24),hour:t%24,v:r[t]?e/r[t]:null,count:r[t]}))}function Pv(e,t={}){const o=e.filter(e=>null!==e);if(0===o.length&&(void 0===t.min||void 0===t.max))return;let r=t.min??Math.min(...o),n=t.max??Math.max(...o);return n<=r&&(void 0===t.max?n=r+1:r=n-1),[r,n]}function Dv(e,[t,o]){return Math.min(1,Math.max(0,(e-t)/(o-t)))}function Uv(e,t){const o=Math.round(12+88*t);return o>=100?e:`color-mix(in srgb, ${e} ${o}%, var(--card-background-color, #fff))`}const Iv=Math.sqrt(3)/2,Hv=["hours","calendar"],Wv=["scale","bands"],Rv=["square","rounded","hexagon"],qv=10,Bv=1e4,Zv={hours:{last:4,unit:"week",source:"history"},calendar:{last:12,unit:"month",source:"statistics"}},Vv=e=>"number"==typeof e&&Number.isFinite(e);function Gv(e){return e.grid??"hours"}function Yv(e){const t=Gv(e),o=Zv[t],r=e.period??{};return{...e,group_by:"hours"===t?"hour":"day",source:e.source??o.source,period:void 0!==r.calendar?r:{...r,last:r.last??o.last,unit:r.unit??o.unit}}}const Xv=new Map;function Kv(e,t,o){const r=e?.locale?.language??e?.language??"en",n=`${r}|${t}|${JSON.stringify(o)}`;let a=Xv.get(n);if(!a){try{a=new Intl.DateTimeFormat(r,{...o,timeZone:t})}catch{a=new Intl.DateTimeFormat("en",{...o,timeZone:"UTC"})}Xv.set(n,a)}return a}function Jv(e,t){return Kv(t,"UTC",{weekday:"short"}).format(Date.UTC(2024,0,e))}function Qv(e,t,o=!1){return Kv(t,"UTC",{hour:"numeric",...o?{minute:"2-digit"}:{},hour12:gl(t)}).format(Date.UTC(2024,0,1,e))}function e_(e,t,o,r,n="cell"){const[a,i]=e.centre(t.col,t.row),s=r?`fill:${r}`:"",l=r?"":"empty";if("hexagon"===o)return q`<path class="${n} ${l}" d=${function(e,t,o){const r=o/Math.sqrt(3),n=[0,1,2,3,4,5].map(o=>{const n=(60*o-90)*Math.PI/180;return`${Math.round(100*(e+r*Math.cos(n)))/100},${Math.round(100*(t+r*Math.sin(n)))/100}`});return`M${n.join("L")}Z`}(a,i,8.8)} style=${s}></path>`;const c=8.8;return q`<rect class="${n} ${l}" x=${a-4.4} y=${i-4.4} width=${c} height=${c}
    rx=${"rounded"===o?2:.4} style=${s}></rect>`}const t_=e=>Math.round(1e4*e)/100+"%";function o_(e,t,o){const{zone:r}=t,n=function(e,t){if(0===e.length)return{cells:[],weeks:0,months:[]};const o=e=>{const o=fr(e,t.timeZone);return Math.round(Date.UTC(o.year,o.month-1,o.day)/864e5)},r=o(_r("week",e[0].t,t)),n=[],a=[];let i=-1;for(const s of e){const e=fr(s.t,t.timeZone),l=Math.floor((o(s.t)-r)/7);n.push({t:s.t,col:l,row:(e.weekday-t.firstDay+7)%7,v:s.v});const c=12*e.year+e.month;c!==i&&(-1!==i&&1!==e.day||a.push({col:l,t:s.t}),i=c)}return a.length>1&&a[1].col-a[0].col<3&&a.shift(),{cells:n,weeks:n[n.length-1].col+1,months:a}}(e.points,r),a=Kv(o,r.timeZone,{weekday:"short",day:"numeric",month:"short",year:"numeric"}),i=Kv(o,r.timeZone,{month:"short"}),s=e=>(r.firstDay-1+e)%7+1;return{cells:n.cells.map(e=>({col:e.col,row:e.row,v:e.v,title:()=>a.format(e.t)})),cols:Math.max(1,n.weeks),rows:7,rowLabels:[0,1,2,3,4,5,6].map(e=>({row:e,text:Jv(s(e),o)})),colLabels:n.months.map(e=>({col:e.col,text:i.format(e.t)}))}}function r_(e,t,o,r){const n=o.raw,a=Gv(o.raw),i=n.cell_shape??"rounded",s="bands"===n.color_by,l=gc(o),c="hours"===a?function(e,t,o,r){const{zone:n}=t,a=e=>(n.firstDay-1+e)%7+1,i=Ov(e.points,n).map(e=>({col:e.hour,row:e.row,v:e.v,count:e.count,title:()=>`${Jv(a(e.row),o)} ${Qv(e.hour,o,!0)} – ${Qv((e.hour+1)%24,o,!0)}`})),s=r?3:6;return{cells:i,cols:24,rows:7,rowLabels:[0,1,2,3,4,5,6].map(e=>({row:e,text:Jv(a(e),o)})),colLabels:Array.from({length:24/s},(e,t)=>({col:t*s,text:Qv(t*s,o)}))}}(e,t,o.hass,l>=400):o_(e,t,o.hass),d=function(e,t,o){if("hexagon"===o){const o=qv/Math.sqrt(3),r=qv*Iv,n=e*qv+5,a=(t-1)*r+2*o;return{width:n,height:a,centre:(e,t)=>[e*qv+5+t%2*5,o+t*r],at(i,s){const l=Math.min(t-1,Math.max(0,Math.round((s*a-o)/r))),c=Math.floor((i*n-l%2*5)/qv);return[Math.min(e-1,Math.max(0,c)),l]}}}return{width:e*qv,height:t*qv,centre:(e,t)=>[e*qv+5,t*qv+5],at:(o,r)=>[Math.min(e-1,Math.floor(o*e)),Math.min(t-1,Math.floor(r*t))]}}(c.cols,c.rows,i),u=Math.max(0,l-72)/d.width*qv,h=Math.ceil(13/Math.max(1,u*("hexagon"===i?Iv:1))),p=c.rowLabels.filter(e=>e.row%h===0);let m=-1/0;const f=c.colLabels.filter(e=>!((e.col-m)*u<32)&&(m=e.col,!0)),g=Pv(c.cells.map(e=>e.v),{min:Vv(n.color_min)?n.color_min:void 0,max:Vv(n.color_max)?n.color_max:void 0}),y=t=>{if(null!==t)return s?Le(Pe(t,e.entity.bands).color):g?Uv(e.color,Dv(t,g)):e.color},v=ay(o.host),_=void 0!==v&&Math.floor(v/Bv)===e.index?v%Bv:void 0,b=new Map(c.cells.map((e,t)=>[8*e.col+e.row,t])),x=hd(o.raw)?sy(o,(t,o)=>{const[r,n]=d.at(t,o),a=b.get(8*r+n);return void 0===a?void 0:e.index*Bv+a}):void 0,w=void 0===_?void 0:c.cells[_];let $=Z;if(w){const[t,r]=d.centre(w.col,w.row),n=null===w.v?Ye(o.hass,"heatmap_empty"):Kt(Gt(w.v,e.entity.decimals,o.hass),e.entity.unit);$=cy({x:t/d.width,y:r/d.height,plotWidth:Math.max(0,l-80),title:w.title(),rows:[{color:y(w.v)??"var(--cd-track)",name:e.entity.name,value:n},...void 0!==w.count&&null!==w.v?[{name:Ye(o.hass,"heatmap_hours"),value:String(w.count)}]:[]]})}const{show:k}=o.config,M=k.name||k.value||r?R`<div class="series-header">
          <div class="entity series-item" data-index=${e.index} tabindex="0" aria-label=${e.entity.label}>
            ${s?Z:R`<span class="swatch" style="background:${e.color}"></span>`}
            ${k.name||r?R`<span class="series-name">${e.entity.name}</span>`:Z}
            ${k.value?R`<span class="series-value">${e.entity.display}</span>`:Z}
          </div>
        </div>`:Z,z=Ye(o.hass,"heatmap_aria",{name:e.entity.name});return R`<div class="hm grid-${a} shape-${i}">
    ${M}
    <div class="hm-body">
      <div class="hm-rows" aria-hidden="true">
        ${p.map(e=>R`<span class="hm-label" style="top:${t_(d.centre(0,e.row)[1]/d.height)}">${e.text}</span>`)}
      </div>
      <div
        class="hm-plot ${x?"hoverable":""}"
        @pointerdown=${x?.move}
        @pointermove=${x?.move}
        @pointerleave=${x?.leave}
        @pointercancel=${x?.leave}
      >
        <svg class="hm-svg" viewBox="0 0 ${d.width} ${d.height}" role="img" aria-label=${z}>
          ${c.cells.map(e=>e_(d,e,i,y(e.v)))}
          ${w?e_(d,w,i,"none","cell picked"):Z}
        </svg>
        ${$}
      </div>
      <div class="hm-cols" aria-hidden="true">
        ${f.map(e=>R`<span class="hm-label" style="left:${t_(e.col*qv/d.width)}">${e.text}</span>`)}
      </div>
    </div>
    ${!1===n.legend?Z:function(e,t,o,r){const n=e.entity,a=e=>Gt(e,n.decimals,r.hass);return o?R`<div class="hm-legend bands">
      ${De(n.bands,a,n.unit).map(e=>R`<span class="hm-key"
            ><span class="hm-swatch" style="background:${e.color}"></span>${e.text}</span
          >`)}
    </div>`:t?R`<div class="hm-legend scale">
    <span class="hm-end">${a(t[0])}</span>
    <span class="hm-gradient" style="background:linear-gradient(to right, ${Uv(e.color,0)}, ${e.color})"></span>
    <span class="hm-end">${Kt(a(t[1]),n.unit)}</span>
  </div>`:Z}(e,g,s,o)}
  </div>`}const n_=new Map;const a_={layout:"chart",group:"distribution",height:220,styles:a`
    ${zi}
    ${_d}
    .hm + .hm {
      margin-top: 12px;
    }
    .hm-body {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      grid-template-rows: auto auto;
      column-gap: 6px;
    }
    .hm-rows {
      position: relative;
      grid-column: 1;
      grid-row: 1;
      min-width: 2em;
    }
    .hm-plot {
      position: relative;
      grid-column: 2;
      grid-row: 1;
    }
    .hm-plot.hoverable {
      cursor: crosshair;
    }
    .hm-svg {
      display: block;
      width: 100%;
      height: auto;
      opacity: 0;
      transition: opacity var(--cd-duration) var(--cd-easing);
    }
    :host([ready]) .hm-svg {
      opacity: 1;
    }
    :host([static]) .hm-svg {
      transition: none;
    }
    .hm-svg .cell.empty {
      fill: var(--cd-track);
    }
    .hm-svg .cell.picked {
      fill: none;
      stroke: var(--primary-text-color);
      stroke-width: 1px;
      vector-effect: non-scaling-stroke;
    }
    .hm-cols {
      position: relative;
      grid-column: 2;
      grid-row: 2;
      height: 16px;
    }
    .hm-label {
      position: absolute;
      font-size: 11px;
      line-height: 1;
      color: var(--secondary-text-color);
      white-space: nowrap;
      pointer-events: none;
    }
    .hm-rows .hm-label {
      right: 0;
      transform: translateY(-50%);
    }
    .hm-cols .hm-label {
      top: 4px;
    }
    .grid-calendar .hm-label {
      font-size: 10px;
    }
    .hm-legend {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 4px 10px;
      padding-top: 6px;
      font-size: 11px;
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }
    .hm-legend.scale {
      justify-content: flex-end;
      gap: 6px;
    }
    .hm-gradient {
      width: min(160px, 40%);
      height: 8px;
      border-radius: 4px;
    }
    .hm-key {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .hm-swatch {
      width: 10px;
      height: 10px;
      border-radius: 2px;
    }
  `,thumbnail:()=>q`
    ${[0,1,2,3].map(e=>[0,1,2,3,4,5,6].map(t=>q`<rect x=${4+8*t} y=${4+8.5*e} width="7" height="7.5" rx="1.5"
          fill="var(--primary-color, #03a9f4)" fill-opacity=${.15+.85*((3*t+5*e)%7/6)}></rect>`))}`,validate:function(e){const t=e,o=(e,o)=>{const r=t[e];if(void 0!==r&&!o.includes(r))throw new Error(`"${e}" must be one of: ${o.join(", ")}`)};o("grid",Hv),o("color_by",Wv),o("cell_shape",Rv);for(const r of["color_min","color_max"])if(void 0!==t[r]&&!Vv(t[r]))throw new Error(`"${r}" must be a number`);if(Vv(t.color_min)&&Vv(t.color_max)&&t.color_min>=t.color_max)throw new Error('"color_min" must be below "color_max"');if(void 0!==t.legend&&"boolean"!=typeof t.legend)throw new Error('"legend" must be true or false');fi(Yv(e)),pd(e)},editor:function(e){const t=Gv(e.config),o=rg(`heatmap|${Pf({...e.config,group_by:void 0})}`,e.hass,()=>[{name:"grid",selector:Ff(e.hass,"grid",Hv)},...Df(e.hass,{...e.config,group_by:void 0}).filter(e=>!JSON.stringify(e).includes('"group_by"')),{name:"aggregate",selector:Ff(e.hass,"aggregate",ln)},{type:"grid",name:"",schema:[{name:"color_by",selector:Ff(e.hass,"color_by",Wv)},{name:"cell_shape",selector:Ff(e.hass,"cell_shape",Rv)}]},{type:"grid",name:"",schema:[{name:"color_min",selector:{number:{mode:"box",step:"any"}}},{name:"color_max",selector:{number:{mode:"box",step:"any"}}}]},{type:"grid",name:"",schema:[{name:"legend",selector:{boolean:{}}},{name:"tooltip",selector:{boolean:{}}}]}]);return ug(e,"chart",o,function(e){let t=n_.get(e);if(!t){const o=Zv[e],r={period_last:o.last,period_unit:o.unit,source:o.source};t=[{name:"grid",path:["grid"],default:"hours"},...Tf.filter(e=>"group_by"!==e.name).map(e=>e.name in r?{...e,default:r[e.name]}:e),{name:"color_by",path:["color_by"],default:"scale"},{name:"cell_shape",path:["cell_shape"],default:"rounded"},{name:"color_min",path:["color_min"]},{name:"color_max",path:["color_max"]},{name:"legend",path:["legend"],default:!0},{name:"tooltip",path:["tooltip"],default:!0}],n_.set(e,t)}return t}(t))},entityFields:()=>({schema:[{name:"series_color",selector:{text:{}}}],fields:[{name:"series_color",path:["color"]}]}),disconnect(e){wi(e),yc(e),iy(e)},render(e){const t=yi({...e,raw:Yv(e.raw)}),o=bi(t,e),r=ki(t,e);if(r)return R`<div class="frame">${o}${r}</div>`;const n=t.series.length>1;return R`<div class="frame">${o}${t.series.map(o=>r_(o,t,e,n))}</div>`}},i_=["day","week"],s_=2*Math.PI;function l_(e,t,o){const{day:r,fraction:n}=function(e,t){const o=fr(e,t);return{day:Math.round(Date.UTC(o.year,o.month-1,o.day)/864e5),fraction:(3600*o.hour+60*o.minute+o.second)/86400}}(e,o.timeZone);if("day"===t)return r+n;return(r-(o.firstDay-4+7)%7+n)/7}const c_=e=>e-Math.floor(e);function d_(e,t,o,r,n=e/2){const a=.16*n,i=Math.max(t,.25),s=(n-a)/(i+r);return{size:e,centre:e/2,turns:i,phase:c_(o),hole:a,pitch:s,width:s*r}}function u_(e,t){return e.hole+e.width/2+t*e.pitch}function h_(e,t){return s_*(t+e.phase)}function p_(e,t,o){return[e.centre+t*Math.sin(o),e.centre-t*Math.cos(o)]}const m_=e=>Math.round(100*e)/100;function f_(e,t,o){if(!(o>t))return"";const r=Math.max(1,Math.ceil(90*(o-t))),n=[],a=[];for(let i=0;i<=r;i++){const s=t+(o-t)*i/r,l=u_(e,s),c=h_(e,s),[d,u]=p_(e,l+e.width/2,c),[h,p]=p_(e,Math.max(0,l-e.width/2),c);n.push(`${m_(d)},${m_(u)}`),a.unshift(`${m_(h)},${m_(p)}`)}return`M${n.join("L")}L${a.join("L")}Z`}function g_(e,t=6){if("week"===e)return[0,1,2,3,4,5,6].map(e=>e/7);const o=[];for(let r=0;r<24;r+=t)o.push(r/24);return o}const y_={day:7,week:4},v_={day:31,week:13},__=["scale","bands"],b_=200,x_=1e5,w_=e=>"number"==typeof e&&Number.isFinite(e);function $_(e){const t=e,o=t.turn??"day";return{turn:o,turns:w_(t.turns)?t.turns:y_[o],ring:(w_(t.ring_width)?t.ring_width:80)/100}}function k_(e){const t=$_(e),o=e.period??{},r={};for(const n of["offset","navigate"])void 0!==o[n]&&(r[n]=o[n]);return{...e,group_by:"hour",period:{...r,last:t.turns,unit:t.turn}}}const M_=new Map;function z_(e,t,o){const r=e?.locale?.language??e?.language??"en",n=`${r}|${t}|${JSON.stringify(o)}`;let a=M_.get(n);if(!a){try{a=new Intl.DateTimeFormat(r,{...o,timeZone:t})}catch{a=new Intl.DateTimeFormat("en",{...o,timeZone:"UTC"})}M_.set(n,a)}return a}function E_(e,t,o,r){const n=o.raw,a=$_(o.raw),i="bands"===n.color_by,{range:s,zone:l}=t,c=Math.min(s.end,r),d=function(e,t,o,r,n){const a=l_(t,r,n),i=[];for(const s of e){if(null===s.v||s.t>=o)continue;const e=Math.min(s.end??s.t+36e5,o),t=l_(s.t,r,n)-a,l=l_(e,r,n)-a;l>t&&i.push({t:s.t,end:e,v:s.v,u0:t,u1:l})}return i.sort((e,t)=>e.u0-t.u0)}(e.points,s.start,c,a.turn,l),u=l_(s.end,a.turn,l)-l_(s.start,a.turn,l),h=d_(b_,u,l_(s.start,a.turn,l),a.ring,84),p=function(e){const t=Math.max(120,e-32),o=t>=406;return{px:Math.round(Math.min(300,o?t-150-16:t)),side:o}}(gc(o)),m=b_/p.px,f=Pv(d.map(e=>e.v),{min:w_(n.color_min)?n.color_min:void 0,max:w_(n.color_max)?n.color_max:void 0}),g=t=>i?Le(Pe(t,e.entity.bands).color):f?Uv(e.color,Dv(t,f)):e.color,y=ay(o.host),v=void 0!==y&&Math.floor(y/x_)===e.index?y%x_:void 0,_=void 0===v?void 0:d[v],b=hd(o.raw)?sy(o,(t,o,r)=>{const n=function(e,t,o,r=0){const n=t-e.centre,a=o-e.centre,i=Math.hypot(n,a),s=c_(Math.atan2(n,-a)/s_)-e.phase,l=s+Math.round((i-u_(e,s))/e.pitch);if(!(l<0||l>e.turns))return Math.abs(i-u_(e,l))<=e.width/2+r?l:void 0}(h,t*b_,o*b_,1200/Math.max(1,r)),a=void 0===n?void 0:function(e,t){let o=0,r=e.length-1;for(;o<=r;){const n=o+r>>1,a=e[n];if(t<a.u0)r=n-1;else{if(!(t>=a.u1))return n;o=n+1}}}(d,n);return void 0===a?void 0:e.index*x_+a}):void 0;let x=Z;if(_){const t=(_.u0+_.u1)/2,[r,n]=p_(h,u_(h,t),h_(h,t)),a=z_(o.hass,l.timeZone,{weekday:"short",day:"numeric",month:"short"}),i=z_(o.hass,l.timeZone,{hour:"numeric",minute:"2-digit",hour12:gl(o.hass)});x=cy({x:r/b_,y:n/b_,plotWidth:p.px,title:`${a.format(_.t)} ${i.format(_.t)} – ${i.format(_.end)}`,rows:[{color:g(_.v),name:e.entity.name,value:Kt(Gt(_.v,e.entity.decimals,o.hass),e.entity.unit)}]})}const w=function(e,t,o,r){if("week"===e){const e=z_(o,"UTC",{weekday:"short"});return g_("week").map((o,r)=>({f:o,text:e.format(Date.UTC(2024,0,(t.zone.firstDay-1+r)%7+1))}))}const n=z_(o,"UTC",{hour:"numeric",hour12:gl(o)});return g_("day",r?3:6).map(e=>({f:e,text:n.format(Date.UTC(2024,0,1,Math.round(24*e)))}))}(a.turn,t,o.hass,p.px>=220),$=11*m,k=f_(h,0,h.turns),M=t.live&&d.length?(()=>{const[e,t]=p_(h,u_(h,h.turns),h_(h,h.turns));return q`<circle class="sp-now" cx=${e} cy=${t} r=${Math.min(h.width/2,4*m)}></circle>`})():Z,z=Math.round(u),E=Ye(o.hass,"spiral_aria",{name:e.entity.name,n:z}),{show:S}=o.config,A=t.series.length>1,j=Ye(o.hass,"week"===a.turn?"spiral_turn_week_note":"spiral_turn_day_note",{n:z});return R`<div class="sp ${p.side?"side":"stacked"}">
    <div
      class="sp-plot ${b?"hoverable":""}"
      style="width:${p.px}px;height:${p.px}px"
      @pointerdown=${b?.move}
      @pointermove=${b?.move}
      @pointerleave=${b?.leave}
      @pointercancel=${b?.leave}
    >
      <svg class="sp-svg" viewBox="0 0 ${b_} ${b_}" role="img" aria-label=${E}>
        <path class="sp-track" d=${k}></path>
        <g class="entity sp-pieces" data-index=${e.index}>
          ${d.map(e=>q`<path class="sp-piece" d=${f_(h,e.u0,e.u1)} style="fill:${g(e.v)};stroke:${g(e.v)}"></path>`)}
        </g>
        ${_?q`<path class="sp-picked" d=${f_(h,_.u0,_.u1)}></path>`:Z}
        ${M}
        <g class="sp-labels" aria-hidden="true" style="font-size:${$}px">
          ${w.map(({f:e,text:t})=>{const[o,r]=p_(h,92,e*Math.PI*2);return q`<text x=${o} y=${r}>${t}</text>`})}
        </g>
      </svg>
      ${x}
    </div>
    <div class="sp-side">
      ${S.name||S.value||A?R`<div class="entity series-item" data-index=${e.index} tabindex="0" aria-label=${e.entity.label}>
              ${i?Z:R`<span class="swatch" style="background:${e.color}"></span>`}
              ${S.name||A?R`<span class="series-name">${e.entity.name}</span>`:Z}
              ${S.value?R`<span class="series-value">${e.entity.display}</span>`:Z}
            </div>`:Z}
      <div class="sp-note">${j}</div>
      <div class="sp-note">${Ye(o.hass,"spiral_inner_oldest")}</div>
      ${!1===n.legend?Z:function(e,t,o,r){const n=e.entity,a=e=>Gt(e,n.decimals,r.hass);return o?R`<div class="sp-legend bands">
      ${De(n.bands,a,n.unit).map(e=>R`<span class="sp-key"
            ><span class="sp-swatch" style="background:${e.color}"></span>${e.text}</span
          >`)}
    </div>`:t?R`<div class="sp-legend scale">
    <span class="sp-end">${a(t[0])}</span>
    <span class="sp-gradient" style="background:linear-gradient(to right, ${Uv(e.color,0)}, ${e.color})"></span>
    <span class="sp-end">${Kt(a(t[1]),n.unit)}</span>
  </div>`:Z}(e,f,i,o)}
    </div>
  </div>`}const S_=[{name:"spiral_turn",path:["turn"],default:"day"},{name:"spiral_turns",path:["turns"]},...Tf.filter(e=>["period_offset","period_navigate","source","aggregate"].includes(e.name)),{name:"color_by",path:["color_by"],default:"scale"},{name:"spiral_ring_width",path:["ring_width"],default:80},{name:"color_min",path:["color_min"]},{name:"color_max",path:["color_max"]},{name:"legend",path:["legend"],default:!0},{name:"tooltip",path:["tooltip"],default:!0}];const A_={layout:"chart",group:"history",height:340,styles:a`
    ${zi}
    ${_d}
    .sp {
      display: flex;
      align-items: center;
      gap: 8px 16px;
    }
    .sp.stacked {
      flex-direction: column;
      align-items: stretch;
    }
    .sp + .sp {
      margin-top: 12px;
    }
    .sp-plot {
      position: relative;
      flex: none;
      max-width: 100%;
    }
    .sp.stacked .sp-plot {
      align-self: center;
    }
    .sp-plot.hoverable {
      cursor: crosshair;
    }
    .sp-svg {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
      opacity: 0;
      transition: opacity var(--cd-duration) var(--cd-easing);
    }
    :host([ready]) .sp-svg {
      opacity: 1;
    }
    :host([static]) .sp-svg {
      transition: none;
    }
    .sp-track {
      fill: var(--cd-track);
    }
    .sp-piece {
      /* Drawn in its own colour, so neighbouring hours meet without a hairline seam. */
      stroke-width: 0.3px;
    }
    .sp-picked {
      fill: none;
      stroke: var(--primary-text-color);
      stroke-width: 1px;
      vector-effect: non-scaling-stroke;
    }
    .sp-now {
      fill: var(--primary-text-color);
      stroke: var(--card-background-color, #fff);
      stroke-width: 1px;
      vector-effect: non-scaling-stroke;
    }
    .sp-labels text {
      fill: var(--secondary-text-color);
      text-anchor: middle;
      dominant-baseline: central;
      pointer-events: none;
    }
    .sp-side {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
      flex: 1 1 0;
    }
    .sp-side .series-item {
      padding-bottom: 2px;
    }
    .sp-note {
      font-size: 0.8125em;
      color: var(--secondary-text-color);
    }
    .sp-legend {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 4px 10px;
      padding-top: 6px;
      font-size: 11px;
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }
    .sp-legend.scale {
      gap: 6px;
      flex-wrap: nowrap;
    }
    .sp-gradient {
      flex: 1 1 auto;
      min-width: 40px;
      max-width: 160px;
      height: 8px;
      border-radius: 4px;
    }
    .sp-key {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .sp-swatch {
      width: 10px;
      height: 10px;
      border-radius: 2px;
    }
  `,thumbnail:()=>{const e=d_(40,3,0,.7,19);return q`<g transform="translate(12 0)">
      ${[0,1,2,3,4,5,6,7,8,9,10,11].map(t=>q`<path d=${f_(e,t/4,(t+1)/4)} fill="var(--primary-color, #03a9f4)"
          fill-opacity=${.2+5*t%12/11*.8}></path>`)}
    </g>`},validate:function(e){const t=e;if(void 0!==t.turn&&!i_.includes(t.turn))throw new Error(`"turn" must be one of: ${i_.join(", ")}`);const o=t.turn??"day",r=v_[o];if(void 0!==t.turns&&!(Number.isInteger(t.turns)&&t.turns>=1&&t.turns<=r))throw new Error(`"turns" must be a whole number from 1 to ${r}`);if(void 0!==t.ring_width&&!(w_(t.ring_width)&&t.ring_width>=20&&t.ring_width<=100))throw new Error('"ring_width" must be a number from 20 to 100');if(void 0!==t.color_by&&!__.includes(t.color_by))throw new Error(`"color_by" must be one of: ${__.join(", ")}`);for(const n of["color_min","color_max"])if(void 0!==t[n]&&!w_(t[n]))throw new Error(`"${n}" must be a number`);if(w_(t.color_min)&&w_(t.color_max)&&t.color_min>=t.color_max)throw new Error('"color_min" must be below "color_max"');if(void 0!==t.legend&&"boolean"!=typeof t.legend)throw new Error('"legend" must be true or false');fi(k_(e)),pd(e)},editor:function(e){const t=$_(e.config),o=rg(`spiral|${t.turn}`,e.hass,()=>[{type:"grid",name:"",schema:[{name:"spiral_turn",selector:Ff(e.hass,"spiral_turn",i_)},{name:"spiral_turns",selector:{number:{min:1,max:v_[t.turn],mode:"box",placeholder:y_[t.turn]}}},{name:"period_offset",selector:{number:{min:0,mode:"box"}}}]},{name:"period_navigate",selector:{boolean:{}}},{type:"grid",name:"",schema:[{name:"source",selector:Ff(e.hass,"source",mi)},{name:"aggregate",selector:Ff(e.hass,"aggregate",ln)}]},{type:"grid",name:"",schema:[{name:"color_by",selector:Ff(e.hass,"color_by",__)},{name:"spiral_ring_width",selector:{number:{min:20,max:100,step:5,mode:"slider",unit_of_measurement:"%"}}}]},{type:"grid",name:"",schema:[{name:"color_min",selector:{number:{mode:"box",step:"any"}}},{name:"color_max",selector:{number:{mode:"box",step:"any"}}}]},{type:"grid",name:"",schema:[{name:"legend",selector:{boolean:{}}},{name:"tooltip",selector:{boolean:{}}}]}]);return ug(e,"chart",o,S_)},entityFields:()=>({schema:[{name:"series_color",selector:{text:{}}}],fields:[{name:"series_color",path:["color"]}]}),disconnect(e){wi(e),yc(e),iy(e)},render(e){const t=Date.now(),o=yi({...e,raw:k_(e.raw)},t),r=bi(o,e),n=ki(o,e);return n?R`<div class="frame">${r}${n}</div>`:R`<div class="frame">${r}${o.series.map(r=>E_(r,o,e,t))}</div>`}},j_=["time","readings"],C_=100,N_=e=>Number(e.toPrecision(12));function L_(e,t){const{mode:o,until:r,statistics:n}=t;if(0===e.length)return[];if(void 0!==e[0].end)return e.map(e=>null===e.v?0:"readings"===o?1:Math.max(0,Math.min(e.end,r)-e.t));if(n){if("readings"===o)return e.map(e=>null===e.v||e.carried?0:1);const t=e.slice(1).map((t,o)=>t.t-e[o].t).filter(e=>e>0).sort((e,t)=>e-t),r=t.length?t[Math.floor(t.length/2)]:36e5;return e.map(e=>null===e.v||e.carried?0:r)}const a=e.length-1;return e.map((t,n)=>{if(null===t.v)return 0;if("readings"===o){const o=n===a&&n>0&&t.t>=r&&e[n-1].v===t.v;return t.carried||o?0:1}const i=n<a?e[n+1].t:Math.max(t.t,r);return Math.max(0,Math.min(i,r)-t.t)})}const F_=6e4,T_=36e5;const O_=["percent","total"],P_=["side","overlap"],D_=["series","bands"],U_=e=>"number"==typeof e&&Number.isFinite(e);function I_(e,t,o){if(void 0!==e[t]&&!o.includes(e[t]))throw new Error(`"${t}" must be one of: ${o.join(", ")}`)}function H_(e,t){const o=yi(e,t),r={count:(n=e.raw).count??"time",showAs:n.show_as??"percent",bars:n.bars??"side",bands:"bands"===n.color_by,bins:U_(n.bins)?n.bins:void 0,width:U_(n.bin_width)?n.bin_width:void 0};var n;const a=Math.min(o.range.end,t),i=o.series.map(e=>L_(e.points,{mode:r.count,until:a,statistics:"statistics"===o.source}));let s=1/0,l=-1/0;o.series.forEach((e,t)=>e.points.forEach((e,o)=>{null!==e.v&&i[t][o]>0&&(s=Math.min(s,e.v),l=Math.max(l,e.v))}));const c=ty(e.raw),d="side"===r.bars&&o.series.length>1,u=Math.max(5,Math.min(24,Math.round(vc(e)/(d?40:28)))),h=s===1/0?[]:function(e,t,o={},r=12){const n=o.min??e,a=o.max??t;if(void 0!==o.bins&&void 0===o.width){let[e,t]=[n,a];t>e||([e,t]=[e-.5,e+.5]);const r=(t-e)/o.bins;return Array.from({length:o.bins+1},(n,a)=>a===o.bins?t:N_(e+a*r))}const i=a-n;if(!Number.isFinite(i))return[n,a];let s=o.width??(i>0?tl(i,r):tl(Math.max(Math.abs(n),1),10));if(s>0&&Number.isFinite(s)||(s=tl(i,r)),i/s>C_&&(s=tl(i,50)),Math.max(Math.abs(n),Math.abs(a))/s>1e12)return[n,a>n?a:n+1];const l=o.min??N_(Math.floor(n/s+1e-9)*s);let c=o.max??N_(Math.ceil(a/s-1e-9)*s);c>l||(c=N_(l+s));const d=[l];for(let u=1;u<=400&&d[d.length-1]<c-1e-9*s;u++)d.push(Math.min(c,N_(l+u*s)));return d}(s,l,{bins:r.bins,width:r.width,min:c.min,max:c.max},u),p=o.series.map((e,t)=>{const o=function(e,t,o){const r=new Array(Math.max(0,o.length-1)).fill(0);return e.forEach((e,n)=>{if(null===e.v||!(t[n]>0))return;const a=function(e,t){const o=t.length-1;if(o<1||e<t[0]||e>t[o])return-1;if(e===t[o])return o-1;let r=0,n=o-1;for(;r<n;){const o=r+n+1>>1;t[o]<=e?r=o:n=o-1}return r}(e.v,o);a>=0&&(r[a]+=t[n])}),r}(e.points,i[t],h),n=o.reduce((e,t)=>e+t,0),a=o.map(e=>"percent"===r.showAs?n>0?e/n*100:0:"time"===r.count?e/36e5:e);return{series:e,totals:o,heights:a,whole:n}});return{frame:o,opts:r,edges:h,data:p,side:d}}function W_(e,t,o){return"time"===t?function(e){if(e<F_)return e>0?"< 1 min":"0 min";const t=Math.round(e/F_);if(t<60)return`${t} min`;if(e<864e5){const e=Math.floor(t/60),o=t%60;return o?`${e} h ${o} min`:`${e} h`}const o=Math.round(e/T_),r=Math.floor(o/24),n=o%24;return n?`${r} d ${n} h`:`${r} d`}(e):1===e?Ye(o.hass,"histogram_reading"):Ye(o.hass,"histogram_readings",{n:Gt(e,0,o.hass)})}const R_={layout:"chart",group:"distribution",height:240,styles:a`
    ${zi}
    ${kc}
    ${_d}
    ${jc}
    ${dy}
    .style-histogram .bin {
      shape-rendering: crispEdges;
    }
    .style-histogram .overlap .bin {
      fill-opacity: 0.35;
      stroke-width: 1.5px;
      vector-effect: non-scaling-stroke;
    }
  `,thumbnail:()=>q`
    <g fill="var(--primary-color, #03a9f4)">
      <rect x="6" y="28" width="7" height="8" rx="1" />
      <rect x="14" y="20" width="7" height="16" rx="1" />
      <rect x="22" y="8" width="7" height="28" rx="1" />
      <rect x="30" y="12" width="7" height="24" rx="1" />
      <rect x="38" y="22" width="7" height="14" rx="1" />
      <rect x="46" y="30" width="7" height="6" rx="1" />
    </g>
    <path d="M4 37 H60" stroke="var(--secondary-text-color, #727272)" stroke-width="1" />`,validate(e){if(fi(e),Qs(e),pd(e),zc(e),Jg(e),I_(e,"count",j_),I_(e,"show_as",O_),I_(e,"bars",P_),I_(e,"color_by",D_),void 0!==e.bins&&!(Number.isInteger(e.bins)&&e.bins>=1&&e.bins<=C_))throw new Error('"bins" must be a whole number from 1 to 100');if(void 0!==e.bin_width&&!(U_(e.bin_width)&&e.bin_width>0))throw new Error('"bin_width" must be a number above 0')},editor:function(e){const t=e.hass,o=rg(`histogram|${Pf(e.config)}`,t,()=>[...Df(t,e.config),{type:"grid",name:"",schema:[{name:"count",selector:Ff(t,"count",j_)},{name:"show_as",selector:Ff(t,"show_as",O_)}]},{type:"grid",name:"",schema:[{name:"bins",selector:{number:{min:1,max:C_,mode:"box"}}},{name:"bin_width",selector:{number:{min:0,mode:"box",step:"any"}}}]},...ey,{type:"grid",name:"",schema:[{name:"bars",selector:Ff(t,"bars",P_)},{name:"color_by",selector:Ff(t,"color_by",D_)}]},...Gf(t).map(e=>"grid"===e.type?{...e,schema:e.schema.map(e=>"x_axis"===e.name?{...e,name:"hist_x_axis"}:e)}:e),...Zf(t)]);return ug(e,"chart",o,V_)},entityFields:()=>({schema:B_,fields:q_}),disconnect(e){wi(e),yc(e),iy(e)},render(e){const t=Date.now(),{frame:o,opts:r,edges:n,data:a,side:i}=H_(e,t),s=bi(o,e),l=$i(o,e),c=s===Z&&l===Z?Z:R`${s}${l}`,d=Ec(e.raw),u=ki(o,e)??(n.length<2?ki({...o,series:[]},e):void 0);if(u)return Sc("over"===d.header?{...d,header:"above"}:d,c,u);const h=Math.max(0,...a.flatMap(e=>e.heights)),p=oy(e,[n[0],n[n.length-1]],[0,h],{x:{min:n[0],max:n[n.length-1]},yFloor:0}),{scales:m}=p,f=m.y(Math.max(0,p.value.domain[0])),g=a.length,y="overlap"===r.bars&&g>1,v=q`${a.map((e,t)=>{const o=e.heights.map((o,a)=>{if(!(o>0))return Z;const s=m.x(n[a]),l=m.x(n[a+1]),c=Math.min(4,.08*(l-s)),d=(l-s-2*c)/(i?g:1),u=s+c+(i?d*t:0),h=m.y(o),p=r.bands&&e.series.entity.bands.length?Le(Pe((n[a]+n[a+1])/2,e.series.entity.bands).color):e.series.color;return q`<rect class="bin" x=${u} y=${Math.min(h,f)} width=${Math.max(.5,d)} height=${Math.abs(f-h)} fill=${p} stroke=${y?p:"none"}></rect>`});return q`<g class="series" data-series=${e.series.index}>${o}</g>`})}`,_=function(e){if(e.length<2)return 0;const t=e[1]-e[0],o=e.every(e=>Math.abs(e-Number(e.toFixed(ol(t))))<1e-6*t);return o?ol(t):Math.min(4,ol(t)+1)}(n),b=hd(e.raw),x=b?ay(e.host):void 0;let w=Z;if(void 0!==x&&x<n.length-1){const t=a[0]?.series.entity.unit??"",o=Gt(n[x],_,e.hass),i=Gt(n[x+1],_,e.hass),s=m.x(n[x])/ui,l=m.x(n[x+1])/ui,c=vc(e);w=cy({x:"right"===rd(l,c)?l:s,y:0,plotWidth:c,title:Kt(`${o} – ${i}`,t),band:[s,l],rows:a.map(t=>{const o=t.whole>0?t.totals[x]/t.whole*100:0;return{color:t.series.color,name:t.series.entity.name,value:`${Gt(o,o>0&&o<1?1:0,e.hass)}% · ${W_(t.totals[x],r.count,e)}`}})})}const $=Ye(e.hass,"chart_aria",{style:Ye(e.hass,"editor_style_histogram"),names:o.series.map(e=>e.entity.name).join(", ")});return Sc(d,c,$c({axes:p,ctx:e,content:q`<g class=${y?"overlap":"side"}>${v}</g>`,label:$,xLabel:t=>Gt(t,ry(p),e.hass),yLabel:t=>"percent"===r.showAs?`${Gt(t,p.value.decimals,e.hass)}%`:"time"===r.count?`${Gt(t,p.value.decimals,e.hass)} h`:Gt(t,p.value.decimals,e.hass),overlay:R`${"over"===d.header?Ac(c):Z}${w}`,hover:b?sy(e,e=>{const t=n[0]+e*(n[n.length-1]-n[0]),o=n.findIndex((e,o)=>o<n.length-1&&t>=e&&t<=n[o+1]);return o<0?void 0:o}):void 0}))}},q_=[{name:"bar_color",path:["color"]}],B_=[{name:"bar_color",selector:{text:{}}}],Z_=Vf.map(e=>"x_axis"===e.name?{...e,name:"hist_x_axis"}:e),V_=[...Tf,{name:"count",path:["count"],default:"time"},{name:"show_as",path:["show_as"],default:"percent"},{name:"bins",path:["bins"]},{name:"bin_width",path:["bin_width"]},...Qg,{name:"bars",path:["bars"],default:"side"},{name:"color_by",path:["color_by"],default:"series"},...Z_,...Bf];const G_={"24h":864e5,"7d":6048e5},Y_={"24h":3e5,"7d":36e5};async function X_(e,t,o,r,n=Date.now()){const a={start:n-G_[r],end:n},i=[{entity:t,attribute:o}];if("7d"===r&&!o){const o=function(e){const t=e.filter(e=>null!==e.v);if(!t.length)return null;const o=t.map(e=>e.min??e.v).filter(e=>null!==e),r=t.map(e=>e.max??e.v).filter(e=>null!==e);return{min:Math.min(...o),max:Math.max(...r),mean:t.reduce((e,t)=>e+t.v,0)/t.length}}((await Qr(e,i,a,{period:"hour",types:["mean","min","max"],value:"mean"})).get(t)??[]);if(o)return o}const s=o?`${t}|${o}`:t;return function(e,t){let o=1/0,r=-1/0,n=0,a=0,i=0,s=0;return e.forEach((l,c)=>{if(null===l.v)return;o=Math.min(o,l.v),r=Math.max(r,l.v),i+=l.v,s++;const d=Math.max(l.t,t.start),u=Math.min(c+1<e.length?e[c+1].t:t.end,t.end);u>d&&(n+=l.v*(u-d),a+=u-d)}),0===s?null:{min:o,max:r,mean:a>0?n/a:i/s}}((await Jr(e,i,a)).get(s)??[],a)}const K_=new Map;function J_(e,t,o,r,n,a=Date.now()){if(!r||"off"===r||!e.callWS||!e.states[t])return null;const i=`${t}|${o??""}|${r}`;let s=K_.get(i);if(s||(s={ghost:null,at:-1/0,loading:!1,waiting:new Set},K_.set(i,s)),!s.loading&&a-s.at>Y_[r]){const n=s;n.loading=!0,n.at=a;const i=e=>{n.ghost=e,n.loading=!1;const t=[...n.waiting];n.waiting.clear();for(const o of t)o()};X_(e,t,o,r,a).then(i,()=>i(n.ghost))}return s.loading&&n&&s.waiting.add(n),s.ghost}function Q_(e,t,o,r,n){if(!e||!o||"off"===o)return Z;const a=function(e,t,o){const r=o-t,n=e=>r>0?Math.min(1,Math.max(0,(e-t)/r)):0;return{from:n(e.min),to:n(e.max),mean:n(e.mean)}}(e,t.min,t.max);let i=r.at(a.from),s=r.at(a.to);if(s-i<2){const e=(i+s)/2;i=e-1,s=e+1}const l=r.at(a.mean),[c,d]=_t(r.cx,r.cy,r.tick[0],l),[u,h]=_t(r.cx,r.cy,r.tick[1],l);return q`<g class="ghost">
    <title>${function(e,t,o,r,n){const a=e=>Kt(Gt(e,o,n),r);return Ye(n,`ghost_title_${t}`,{min:a(e.min),max:a(e.max),mean:a(e.mean)})}(e,o,t.decimals,t.unit,n)}</title>
    <path class="ghost-band" d=${bt(r.cx,r.cy,r.r,i,s)} style="stroke-width: ${r.width}px"></path>
    <line class="ghost-mean" x1=${c.toFixed(2)} y1=${d.toFixed(2)} x2=${u.toFixed(2)} y2=${h.toFixed(2)}></line>
  </g>`}const eb=a`
  .ghost-band {
    fill: none;
    stroke: var(--primary-text-color);
    stroke-opacity: 0.2;
    stroke-linecap: butt;
  }
  .ghost-mean {
    stroke: var(--primary-text-color);
    stroke-opacity: 0.75;
    stroke-width: 2px;
    stroke-linecap: round;
  }
`;function tb(e){let t=0;for(const o of e)t+=o.codePointAt(0)>=11904?1/.58:1;return t}function ob(e,t=76,o=12,r=8,n=11){const a=e.trim().slice(0,80).trimEnd();let i=[a];if(tb(a)>n){let e=tb(a);for(let t=a.indexOf(" ");t>0;t=a.indexOf(" ",t+1)){const o=Math.max(tb(a.slice(0,t)),tb(a.slice(t+1)));o<e&&(e=o,i=[a.slice(0,t),a.slice(t+1)])}}const s=Math.max(...i.map(tb));return{lines:i,size:Math.max(r,Math.min(o,Math.floor(t/(.58*Math.max(1,s)))))}}const rb=65,nb=66,ab=50,ib=[-90,90],sb=e=>String(Math.round(1e3*e)/1e3+0);function lb(e,t,o,r,n,a=11){const{lines:i,size:s}=ob(e,t,o,r,a),l=n-1.2*(i.length-1)*s;return q`<text class="na" text-anchor="middle" style="font-size: ${s}px">${i.map((e,t)=>q`<tspan x=${rb} y=${sb(l+1.2*t*s)}>${e}</tspan>`)}</text>`}const cb={layout:"tiles",group:"gauges",height:140,minColumnWidth:134,styles:a`
    ${eb}
    /* A definite width that shrinks with a narrow tile (the svg inside is sized in %). */
    .needle-gauge {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      padding: 6px 0;
      width: 130px;
      max-width: 100%;
      margin: 0 auto;
    }
    /* 130 px wide, smaller only when the tile is narrower. */
    .needle-gauge svg {
      display: block;
      width: min(130px, 100%);
      height: auto;
      aspect-ratio: 130 / 104;
      overflow: visible;
    }
    .needle-gauge svg.compact {
      aspect-ratio: 130 / 82;
    }
    .needle-gauge .seg {
      fill: none;
      stroke-width: 12px;
      stroke-linecap: round;
    }
    .needle-gauge .tickmark {
      stroke: var(--secondary-text-color);
      stroke-width: 1.2px;
    }
    .needle-gauge .needle {
      fill: var(--primary-text-color);
      transform-box: view-box;
      transform-origin: 65px 66px;
      transition: transform 0.9s cubic-bezier(0.22, 1.4, 0.36, 1);
    }
    :host(:not([ready])) .needle-gauge .needle {
      transform: rotate(-90deg) !important;
    }
    :host(:not([ready])) .needle-gauge.fitted .needle {
      transform: rotate(var(--needle-start)) !important;
    }
    .needle-gauge .hub {
      fill: var(--primary-text-color);
    }
    .needle-gauge .hub-dot {
      fill: var(--card-background-color, var(--ha-card-background));
    }
    .needle-gauge .target-mark {
      fill: var(--primary-text-color);
    }
    .needle-gauge .value {
      font-size: 15px;
      font-weight: 500;
      fill: var(--primary-text-color);
    }
    .needle-gauge .tick-label {
      font-size: 9px;
      fill: var(--secondary-text-color);
    }
    .needle-gauge .center-text {
      font-size: 15px;
      font-weight: 500;
      fill: var(--primary-text-color);
    }
    .needle-gauge .na {
      font-size: 12px;
      fill: var(--secondary-text-color);
    }
    .needle-gauge .icon {
      color: var(--state-icon-color, var(--secondary-text-color));
      --mdc-icon-size: 18px;
    }
    .needle-gauge .name {
      display: flex;
      align-items: center;
      gap: 4px;
      max-width: 130px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .needle-gauge .name span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  `,render(e,{show:t,hass:o,requestUpdate:r}){const n=e.config.gauge,a=Mt(ib,n),i=e=>Et(a,e),s=function(e,t,o){const r=o-t,n=[];return r>0?(e.forEach((a,i)=>{const s=0===i?t:Math.max(a.from,t),l=Math.min(i+1<e.length?e[i+1].from:1/0,o);l>s&&n.push({from:(s-t)/r,to:(l-t)/r,color:a.color})}),n):n}(e.bands,e.min,e.max),l=s.map((e,t)=>{const o=i(e.from)+(t>0?1:0),r=i(e.to)-(t<s.length-1?1:0);return r>o?q`<path class="seg" d=${bt(rb,nb,ab,o,r)} stroke=${Le(e.color)}></path>`:Z}),c=e=>{const[t,o]=_t(rb,nb,36,e),[r,n]=_t(rb,nb,40,e);return q`<line class="tickmark" x1=${t.toFixed(2)} y1=${o.toFixed(2)} x2=${r.toFixed(2)} y2=${n.toFixed(2)}></line>`},d=n?.tickLabels?function(e,t,o=5){if(!(Number.isFinite(e)&&Number.isFinite(t)&&t>e))return[];const r=jt(t-e,o),n=[];for(let a=Math.ceil(e/r)*r;a<t-.4*r;a+=r)a>e+.4*r&&n.push(Number(a.toPrecision(12)));return[e,...n,t]}(e.min,e.max):[],u=e.max-e.min,h=d.length?d.map(t=>c(i((t-e.min)/u))):Array.from({length:11},(e,t)=>c(i(t/10))),p=jt(u),m=Q_(J_(o,e.entityId,e.config.attribute,n?.ghost,r),e,n?.ghost,{cx:rb,cy:nb,r:40.5,width:6,tick:[36,44],at:i},o),f=t.target&&null!==e.targetPosition,g=f?67:60,y=zt(n)||d.length>0,v=y?Math.max(94,Math.ceil(At(rb,nb,ab,a[0],a[1],6).y1)+14):94,_=d.map(t=>{const r=i((t-e.min)/u),[n,a]=_t(rb,nb,g,r),{anchor:s,dy:l}=Nt(r);return q`<text class="tick-label" x=${n.toFixed(2)} y=${a.toFixed(2)} dy="${l}em" text-anchor=${s}>${Gt(t,Ct(t,p),o)}</text>`});let b=Z;if(t.target&&null!==e.targetPosition&&e.available){const t=i(e.targetPosition),[o,r]=_t(rb,nb,57,t),[n,a]=_t(rb,nb,64,t-3),[s,l]=_t(rb,nb,64,t+3);b=q`<polygon class="target-mark" points="${o.toFixed(2)},${r.toFixed(2)} ${n.toFixed(2)},${a.toFixed(2)} ${s.toFixed(2)},${l.toFixed(2)}"></polygon>`}const x=!t.value,w=e.available?Lt(e,n):{kind:"value"};let $={x:0,y:0,w:130,h:x?82:104};if(y){const t=function(e,t,o,r,n,a){const i=[At(rb,nb,ab,t[0],t[1],n.hasTarget?15:7),At(rb,nb,43,t[0],t[1],0),{x0:57,y0:58,x1:73,y1:74},n.compact?{x0:2,y0:40,x1:128,y1:82}:{x0:2,y0:n.valueY-16,x1:128,y1:n.valueY+6}],s=e.max-e.min;for(const c of o){const o=Et(t,(c-e.min)/s),[l,d]=_t(rb,nb,n.labelR,o),{anchor:u,dy:h}=Nt(o),p=9*Gt(c,Ct(c,r),a).length*.6,m="start"===u?l:"end"===u?l-p:l-p/2,f=d+9*h;i.push({x0:m,y0:f-9,x1:m+p,y1:f+2})}const l=St(...i);return{x0:Math.floor(l.x0-2),y0:Math.floor(l.y0-2),x1:Math.ceil(l.x1+2),y1:Math.ceil(l.y1+2)}}(e,a,d,p,{hasTarget:f,labelR:g,valueY:v,compact:x},o);$={x:t.x0,y:t.y0,w:t.x1-t.x0,h:t.y1-t.y0}}const k=y?`width: min(${sb($.w)}px, 100%); aspect-ratio: ${sb($.w)} / ${sb($.h)}`:void 0;return R`<div
      class="needle-gauge ${y?"fitted":""}"
      style=${y?`--needle-start: ${sb(a[0])}deg; width: ${sb(Math.max(130,$.w))}px`:Z}
    >
      <svg
        class=${x?"compact":""}
        viewBox="${sb($.x)} ${sb($.y)} ${sb($.w)} ${sb($.h)}"
        style=${k??Z}
        aria-hidden="true"
      >
        ${l} ${m} ${h} ${_} ${b}
        ${e.available?q`<g class="needle" style="transform: rotate(${sb(i(e.position))}deg)"><path d=${M=rb,z=nb,E=42,S=3,`M${vt(M)} ${vt(z-E)} L${vt(M+S)} ${vt(z)} L${vt(M-S)} ${vt(z)} Z`}></path></g>`:Z}
        <circle class="hub" cx=${rb} cy=${nb} r="6"></circle>
        <circle class="hub-dot" cx=${rb} cy=${nb} r="2.5"></circle>
        ${e.available?t.value?"value"===w.kind?q`<text class="value" x=${rb} y=${v} text-anchor="middle">${e.display}</text>`:"text"===w.kind?q`<text
                      class="center-text"
                      x=${rb}
                      y=${v}
                      text-anchor="middle"
                      style=${w.band?`fill: ${Le(e.band.color)}`:Z}
                    >${w.text}</text>`:Z:Z:x?function(e){return lb(e,58,11,7,55)}(e.display):function(e,t=94){return lb(e,126,12,8,t,18)}(e.display,v)}
      </svg>
      ${t.name&&"name"!==n?.center||t.icon?R`<div class="name">
              ${t.icon?R`<ha-state-icon
                      class="icon"
                      .hass=${o}
                      .stateObj=${e.stateObj}
                      .icon=${pp(e)}
                    ></ha-state-icon>`:Z}
              ${t.name&&"name"!==n?.center?R`<span class="name-text">${e.name}</span>`:Z}
            </div>`:Z}
    </div>`;var M,z,E,S}};function db(e){return e.map(e=>e.available&&e.value>0?e.value:0)}function ub(e,t=100){const o=e.reduce((e,t)=>e+Math.max(0,t),0);if(o<=0)return e.map(()=>0);const r=e.map(e=>Math.max(0,e)/o*t),n=r.map(Math.floor);let a=t-n.reduce((e,t)=>e+t,0);const i=r.map((e,t)=>({i:t,rest:e-n[t]})).sort((e,t)=>t.rest-e.rest||e.i-t.i);for(const{i:s}of i){if(a<=0)break;n[s]+=1,a-=1}return n}function hb(e,t){return t>0?e/t*(180/Math.PI):0}function pb(e){const t=Math.max(0,e.end-e.start);return`--a:${(e.start-90).toFixed(3)}deg;--len:${t.toFixed(3)}`}function mb(e,t,o,r,n="primary"){return"bands"===r?Le(e.band.color):"shades"===r?function(e,t,o){return o<=1||t<=0?e:`color-mix(in srgb, ${e} ${Math.round(100-Math.min(t,o-1)/(o-1)*65)}%, var(--card-background-color, #fff))`}(Le(n),t,o):Le(function(e){const t=e.config.color;return"string"==typeof t&&""!==t.trim()?t:void 0}(e)??pi[t%pi.length])}function fb(e){const t=new Set(e.filter(e=>e.available).map(e=>e.unit));return 1===t.size?[...t][0]:""}function gb(e,t,o,r=e.map(e=>e.available?e.value:0)){const n=e.map((e,t)=>({e:e,v:r[t]})).filter(({e:e})=>e.available);if(!n.length)return;const a=n.reduce((e,{v:t})=>e+t,0),i="total"===t?a:a/n.length,s=Math.max(...n.map(({e:e})=>e.decimals));return{value:i,text:Gt(i,s,o),unit:fb(e)}}function yb(e){return Ee(e.config)?0:Z}function vb(e,t){const{show:o}=t.config;return!e.length||!o.name&&!o.value&&e.every(e=>void 0===e.share)?Z:R`<div class="parts-legend">
    ${e.map(e=>R`<div
          class="entity part-row ${Ee(e.entity.config)?"interactive":""} ${e.entity.available?"":"unavailable"}"
          data-index=${e.index}
          tabindex=${yb(e.entity)}
          aria-label=${void 0===e.share?e.entity.label:`${e.entity.label}, ${e.share}`}
        >
          <span class="swatch ${e.entity.available?"":"empty"}" style="background:${e.color}"></span>
          ${o.name?R`<span class="part-name">${e.entity.name}</span>`:Z}
          ${o.value?R`<span class="part-value value">${e.entity.display}</span>`:Z}
          ${void 0===e.share?Z:R`<span class="part-share">${e.share}</span>`}
        </div>`)}
  </div>`}function _b(e,t){return Kt(Gt(e,0,t),"%")}function bb(e,t){return Ye(e.hass,"parts_aria",{style:Ye(e.hass,t),names:e.items.map(e=>e.name).join(", ")})}function xb(e,t,o){return R`<div class="centre" aria-hidden="true">
    <div class="centre-value">${e}${t?R`<span class="centre-unit">${t}</span>`:Z}</div>
    ${o?R`<div class="centre-caption">${o}</div>`:Z}
  </div>`}function wb(e,t,o){const r=e[t];if(void 0!==r&&!o.includes(r))throw new Error(`"${t}" must be one of: ${o.join(", ")}`)}function $b(e,t,o,r){const n=e[t];if(void 0!==n&&("number"!=typeof n||!Number.isFinite(n)||n<o||n>r))throw new Error(`"${t}" must be a number from ${o} to ${r}`)}function kb(e,t){const o=e[t];if(void 0!==o&&"boolean"!=typeof o)throw new Error(`"${t}" must be true or false`)}function Mb(e,t){const o=e[t];if(void 0!==o&&"string"!=typeof o)throw new Error(`"${t}" must be text`)}const zb=a`
  .parts {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    padding: 4px 0;
  }
  @container (min-width: 400px) {
    .parts {
      flex-direction: row;
      align-items: center;
      gap: 24px;
    }
    .parts > .parts-legend {
      flex: 1;
    }
  }
  .dial {
    position: relative;
    flex: none;
    width: 180px;
    max-width: 100%;
    aspect-ratio: 1;
  }
  .dial svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .seg {
    fill: none;
    stroke-dasharray: var(--len) 360;
    transform: rotate(var(--a));
    transform-box: view-box;
    transform-origin: 50px 50px;
    transition:
      stroke-dasharray var(--cd-duration) var(--cd-easing),
      transform var(--cd-duration) var(--cd-easing),
      stroke var(--cd-duration) var(--cd-easing);
  }
  :host(:not([ready])) .seg {
    stroke-dasharray: 0 360;
  }
  :host([static]) .seg {
    transition: none;
  }
  /* Parts inside a drawing take taps; the keyboard reaches each entity through its legend row. */
  .dial .entity.interactive {
    cursor: pointer;
  }
  .centre {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    text-align: center;
  }
  .centre-value {
    font-size: 28px;
    font-weight: 500;
    line-height: 1.1;
    color: var(--primary-text-color);
  }
  .centre-unit {
    font-size: 14px;
    margin-left: 3px;
    color: var(--secondary-text-color);
  }
  .centre-caption {
    font-size: 12px;
    color: var(--secondary-text-color);
  }
  .parts-legend {
    display: flex;
    flex-direction: column;
    width: 100%;
    min-width: 0;
  }
  .part-row {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 4px;
    min-width: 0;
    border-radius: 4px;
  }
  .part-row + .part-row {
    border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
    border-radius: 0;
  }
  .part-row .swatch {
    flex: none;
    width: 10px;
    height: 10px;
    border-radius: 50%;
  }
  .part-row .swatch.empty {
    background: none !important;
    box-shadow: inset 0 0 0 1.5px var(--secondary-text-color);
  }
  .part-name {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .part-value {
    color: var(--secondary-text-color);
    font-size: 0.875em;
    white-space: nowrap;
  }
  .part-share {
    min-width: 3.2em;
    text-align: right;
    font-weight: 500;
    white-space: nowrap;
  }
`,Eb=["series","bands"];function Sb(e,t,o,r){const{show:n}=o.config,a=function(e,t,o){const r=t-e;if(!(r>0))return{count:0,per:1};const n=void 0!==o&&o>0?o:r<=20?1:r/10,a=Math.ceil(r/n-1e-9);return a>100?{count:100,per:r/100}:{count:a,per:n}}(e.min,e.max,r.perIcon),i=e.available?function(e,t,o,r){const n=Math.min(o.count,Math.max(0,(e-t)/o.per)),a=r?n:Math.floor(n+1e-9);return Array.from({length:o.count},(e,t)=>Math.min(1,Math.max(0,a-t)))}(e.value,e.min,a,r.partial):a.count?Array(a.count).fill(0):[],s=mb(e,t,o.items.length,r.colorBy),l=e.config.icon??r.unitIcon??(e.stateObj?void 0:"mdi:checkbox-blank-circle"),c=a.count>20?20:28,d=e.available?R`<span class="picto-now">${e.valueText}</span
        ><span class="picto-of"
          >/ ${Kt(Gt(e.max,Number.isInteger(e.max)?0:e.decimals,o.hass),e.unit)}</span
        >`:e.display;return R`<div
    class="entity picto-row ${Ee(e.config)?"interactive":""} ${e.available?"":"unavailable"}"
    data-index=${t}
    tabindex=${yb(e)}
    aria-label=${e.label}
  >
    ${n.name?R`<span class="name picto-name">${e.name}</span>`:Z}
    <div class="picto-icons" style="--mdc-icon-size:${c}px" role="img" aria-label=${e.label}>
      ${function(e,t){if(e<=0)return[];if(!(t>0))return[[0,e]];const o=[];for(let r=0;r<e;r+=t)o.push([r,Math.min(e,r+t)]);return o}(i.length,r.groupSize).map(([t,r])=>R`<span class="picto-group">${i.slice(t,r).map((r,n)=>((t,r)=>R`<span class="unit" style="--i:${r};--fill:${(100*t).toFixed(1)}%">
      <ha-state-icon class="unit-empty" .hass=${o.hass} .stateObj=${e.stateObj} .icon=${l}></ha-state-icon>
      <span class="unit-full" style="color:${s}"
        ><ha-state-icon .hass=${o.hass} .stateObj=${e.stateObj} .icon=${l}></ha-state-icon
      ></span>
    </span>`)(r,t+n))}</span>`)}
    </div>
    ${n.value?R`<span class="value picto-value">${d}</span>`:Z}
  </div>`}const Ab=[{name:"unit_icon",path:["unit_icon"]},{name:"per_icon",path:["per_icon"]},{name:"group_size",path:["group_size"],default:5},{name:"color_by",path:["color_by"],default:"series"},{name:"partial",path:["partial"],default:!0}];const jb={layout:"chart",group:"totals",height:180,styles:a`
    .pictograph {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 4px 0;
    }
    .picto-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      grid-template-areas: 'name name' 'icons value';
      align-items: end;
      column-gap: 12px;
      row-gap: 4px;
      padding: 2px 4px;
    }
    @container (max-width: 360px) {
      .picto-row {
        grid-template-areas: 'name value' 'icons icons';
        align-items: baseline;
      }
      .picto-value {
        line-height: normal;
      }
    }
    .picto-name {
      grid-area: name;
      color: var(--secondary-text-color);
      font-size: 0.875em;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .picto-icons {
      grid-area: icons;
      display: flex;
      flex-wrap: wrap;
      gap: 4px 12px;
      min-width: 0;
    }
    .picto-group {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      min-width: 0;
    }
    .picto-value {
      grid-area: value;
      white-space: nowrap;
      line-height: var(--mdc-icon-size, 28px);
    }
    .picto-now {
      font-size: 1.5em;
      font-weight: 500;
    }
    .picto-of {
      margin-left: 4px;
      color: var(--secondary-text-color);
      font-size: 0.875em;
    }
    .unit {
      position: relative;
      display: inline-flex;
    }
    .unit-empty {
      color: color-mix(in srgb, var(--primary-text-color, #212121) 15%, transparent);
    }
    .unit-full {
      position: absolute;
      inset: 0;
      display: inline-flex;
      clip-path: inset(0 calc(100% - var(--fill)) 0 0);
      transition: clip-path calc(var(--cd-duration) / 2) var(--cd-easing);
      transition-delay: calc(var(--i) * 30ms);
    }
    :host(:not([ready])) .unit-full {
      clip-path: inset(0 100% 0 0);
    }
    :host([static]) .unit-full {
      transition: none;
    }
    @supports not (color: color-mix(in srgb, red 50%, white)) {
      .unit-empty {
        color: var(--divider-color, rgba(127, 127, 127, 0.3));
      }
    }
  `,thumbnail:()=>q`
    ${[0,1,2,3,4].map(e=>q`<circle cx=${10+11*e} cy="14" r="4" fill=${e<3?"var(--primary-color, #03a9f4)":"var(--divider-color, rgba(127, 127, 127, 0.3))"} />
        <path d="M${3+11*e} 30 a7 7 0 0 1 14 0 z" fill=${e<3?"var(--primary-color, #03a9f4)":"var(--divider-color, rgba(127, 127, 127, 0.3))"} />`)}`,validate(e){Mb(e,"unit_icon");const t=e.per_icon;if(void 0!==t&&("number"!=typeof t||!Number.isFinite(t)||t<=0))throw new Error('"per_icon" must be a number more than 0');if($b(e,"group_size",0,50),void 0!==e.group_size&&!Number.isInteger(e.group_size))throw new Error('"group_size" must be a whole number');wb(e,"color_by",Eb),kb(e,"partial")},editor:function(e){const t=rg("pictograph",e.hass,()=>[{name:"unit_icon",selector:{icon:{}}},{type:"grid",name:"",schema:[{name:"per_icon",selector:{number:{min:0,step:"any",mode:"box"}}},{name:"group_size",selector:{number:{min:0,max:50,mode:"box"}}},{name:"color_by",selector:Ff(e.hass,"color_by",Eb)}]},{name:"partial",selector:{boolean:{}}}]);return ug(e,"chart",t,Ab)},render:function(e){const t={perIcon:(o=e.raw).per_icon,unitIcon:o.unit_icon||void 0,groupSize:o.group_size??5,partial:!1!==o.partial,colorBy:o.color_by??"series"};var o;return R`<div class="pictograph" role="group" aria-label=${bb(e,"editor_style_pictograph")}>
    ${e.items.map((o,r)=>Sb(o,r,e,t))}
  </div>`}},Cb=["donut","pie"],Nb=["total","none"],Lb=["series","bands","shades"],Fb=48;function Tb(e,t){const o=function(e){const t=e.reduce((e,t)=>e+Math.max(0,t),0);return e.map(e=>t>0?Math.max(0,e)/t:0)}(e),r=o.filter(e=>e>0).length,n="donut"===t.shape?41.5:24;let a=0;return"donut"===t.shape&&(r>1&&(a+=hb(t.gap,n)),t.rounded&&(a+=hb(13,n))),function(e,t=0,o=360){const r=o-t;let n=t;return e.map(e=>{const t=n;return n+=e*r,{start:t,end:n}})}(o).map((e,t)=>o[t]>0?function(e,t){const o=e.end-e.start,r=Math.min(Math.max(0,t),o)/2;return{start:e.start+r,end:e.end-r}}(e,a):void 0)}const Ob=[{name:"shape",path:["shape"],default:"donut"},{name:"color_by",path:["color_by"],default:"series"},{name:"center",path:["center"],default:"total"},{name:"center_label",path:["center_label"],default:""},{name:"gap",path:["gap"],default:2},{name:"shade_color",path:["shade_color"],default:""},{name:"rounded",path:["rounded"],default:!1},{name:"gradient",path:["gradient"],default:!1},{name:"show_percent",path:["show_percent"],default:!0}];const Pb={layout:"chart",group:"totals",height:200,styles:a`
    ${zb}
    .style-pie .track {
      stroke: var(--cd-track);
    }
    .style-pie .separator {
      stroke: var(--card-background-color, #fff);
      transform: rotate(var(--a));
      transform-box: view-box;
      transform-origin: 50% 50%;
      transition: transform var(--cd-duration) var(--cd-easing);
    }
    :host(:not([ready])) .style-pie .separator {
      opacity: 0;
    }
    :host([static]) .style-pie .separator {
      transition: none;
    }
  `,thumbnail:()=>q`
    <circle cx="32" cy="20" r="14" fill="none" stroke="var(--primary-color, #03a9f4)" stroke-width="6"
      pathLength="100" stroke-dasharray="44 56" transform="rotate(-90 32 20)" />
    <circle cx="32" cy="20" r="14" fill="none" stroke="var(--warning-color, #f59e0b)" stroke-width="6"
      pathLength="100" stroke-dasharray="28 72" stroke-dashoffset="-46" transform="rotate(-90 32 20)" />
    <circle cx="32" cy="20" r="14" fill="none" stroke="var(--success-color, #43a047)" stroke-width="6"
      pathLength="100" stroke-dasharray="22 78" stroke-dashoffset="-76" transform="rotate(-90 32 20)" />`,validate(e){wb(e,"shape",Cb),wb(e,"center",Nb),wb(e,"color_by",Lb),$b(e,"gap",0,10),kb(e,"rounded"),kb(e,"gradient"),kb(e,"show_percent"),Mb(e,"shade_color"),Mb(e,"center_label")},editor:function(e){const t=rg(`pie|${Hf(e.config)}`,e.hass,()=>[...Wf(e.hass,e.config),{type:"grid",name:"",schema:[{name:"shape",selector:Ff(e.hass,"shape",Cb)},{name:"color_by",selector:Ff(e.hass,"color_by",Lb)},{name:"center",selector:Ff(e.hass,"center",Nb)},{name:"center_label",selector:{text:{}}},{name:"gap",selector:{number:{min:0,max:10,step:.5,mode:"slider"}}},{name:"shade_color",selector:{text:{}}}]},{name:"rounded",selector:{boolean:{}}},{name:"gradient",selector:{boolean:{}}},{name:"show_percent",selector:{boolean:{}}}]);return ug(e,"chart",t,[...If,...Ob])},render:function(e){const t={shape:(o=e.raw).shape??"donut",center:o.center??"total",colorBy:o.color_by??"series",shadeColor:o.shade_color||"primary",gap:o.gap??2,rounded:!0===o.rounded,gradient:!0===o.gradient,percent:!1!==o.show_percent,centerLabel:o.center_label??""};var o;const r=e.items,n=db(r),a=r.map((e,o)=>mb(e,o,r.length,t.colorBy,t.shadeColor)),i=Tb(n,t),s="donut"===t.shape,l=s?41.5:24,c=s?13:Fb,d=s?35/Fb:0,u=i.filter(Boolean).length;if(0===u&&yo(r))return R`<div class="chart-message">${Ye(e.hass,"energy_nothing_flowed")}</div>`;const h=t.gradient?q`<defs>${r.map((e,t)=>i[t]?function(e,t,o){return q`<radialGradient id=${e} gradientUnits="userSpaceOnUse" cx="50" cy="50" r=${Fb}>
    <stop offset=${o} style="stop-color:color-mix(in srgb, ${t} 65%, #fff)"></stop>
    <stop offset="1" style="stop-color:${t}"></stop>
  </radialGradient>`}(`cd-pie-${t}`,a[t],d):Z)}</defs>`:Z,p=r.map((e,o)=>{const r=i[o];if(!r)return Z;const n=t.gradient?`url(#cd-pie-${o})`:a[o];return q`<g
      class="entity slice ${Ee(e.config)?"interactive":""}"
      data-index=${o}
      aria-label=${e.label}
    >
      <circle
        class="seg"
        cx="50"
        cy="50"
        r=${l}
        pathLength="360"
        stroke-width=${c}
        stroke-linecap=${s&&t.rounded?"round":"butt"}
        style="${pb(r)};stroke:${n}"
      ></circle>
    </g>`}),m=!s&&t.gap>0&&u>1?i.map(e=>e?q`<line class="separator" x1="50" y1="50" x2="50" y2=${1}
                stroke-width=${t.gap} style="--a:${e.start.toFixed(3)}deg"></line>`:Z):Z,f=0===u?q`<circle class="track" cx="50" cy="50" r=${l} stroke-width=${c} fill="none"></circle>`:Z,g=ub(n),y=r.map((o,r)=>({index:r,entity:o,color:a[r],share:t.percent&&n[r]>0?_b(g[r],e.hass):void 0})),v=gb(r,"total",e.hass,n),_=s&&"total"===t.center&&v?xb(v.text,"",t.centerLabel||fb(r)):Z;return R`<div class="parts">
    <div class="dial">
      <svg viewBox="0 0 100 100" role="img" aria-label=${bb(e,"editor_style_pie")}>
        ${h}${f}${p}${m}
      </svg>
      ${_}
    </div>
    ${vb(y,e)}
  </div>`}};let Db=0;const Ub=new WeakMap;const Ib=60,Hb=60,Wb=e=>String(Math.round(1e3*e)/1e3+0);function Rb(e){return Math.min(22,Math.floor(124/Math.max(1,e.length)))}function qb(e){const t=function(e,t){const o=e/2;return[-o+t[0]*e,-o+t[1]*e]}(e,[0,1]),o=bt(Ib,Hb,46,t[0],t[1]),r=e<360;return{layout:"tiles",group:"gauges",height:r?135:155,minColumnWidth:128,styles:a`
      ${eb}
      /* A definite width: the dial is a size container and can't size the tile itself. */
      .radial {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        padding: 6px 0;
        width: 124px;
        max-width: 100%;
        margin: 0 auto;
      }
      /* The dial is 124 px wide, smaller only when its tile is narrower; positions inside it
         are in cqw (1 % of the dial's width) so they scale with it. */
      .radial .dial {
        position: relative;
        container-type: inline-size;
        width: min(124px, 100%);
        aspect-ratio: 124 / 120;
      }
      .radial svg {
        display: block;
        width: 100%;
        height: 100%;
        overflow: visible;
      }
      .radial.cropped .dial {
        aspect-ratio: 124 / 100;
      }
      .radial .track {
        fill: none;
        stroke: var(--cd-track);
        stroke-width: 11px;
        stroke-linecap: round;
      }
      .radial .disc {
        fill: var(--cd-track);
        opacity: 0.5;
      }
      .radial .value-arc {
        fill: none;
        stroke-width: 11px;
        stroke-linecap: round;
        transition:
          stroke-dasharray var(--cd-duration) var(--cd-easing),
          stroke-dashoffset var(--cd-duration) var(--cd-easing);
      }
      :host(:not([ready])) .radial .value-arc {
        stroke-dasharray: 0 100 !important;
        stroke-dashoffset: 0 !important;
      }
      .radial .value-arc.empty {
        opacity: 0;
      }
      .radial .stop-start {
        stop-color: var(--c-start);
      }
      .radial .stop-end {
        stop-color: var(--c-end);
      }
      .radial .tick {
        stroke: var(--primary-text-color);
        stroke-width: 2.5px;
      }
      .radial .value {
        font-size: 22px;
        font-weight: 500;
        fill: var(--primary-text-color);
      }
      .radial .center-text {
        font-weight: 500;
        fill: var(--primary-text-color);
      }
      .radial .unit {
        font-size: 11px;
        fill: var(--secondary-text-color);
      }
      .radial .na {
        font-size: 12px;
        fill: var(--secondary-text-color);
      }
      .radial .icon {
        position: absolute;
        left: 50%;
        top: 25cqw;
        transform: translateX(-50%);
        color: var(--state-icon-color, var(--secondary-text-color));
        --mdc-icon-size: 14.52cqw;
      }
      /* With the value hidden, the icon is all that sits in the hollow, so it moves to the
         dial centre (y 60, also on the cropped arc) and grows to fill it. */
      .radial .icon.centre {
        top: 48.39cqw;
        transform: translate(-50%, -50%);
        --mdc-icon-size: 22.58cqw;
      }
      /* A custom sweep crops --y0 drawing units off the top: move the icon up by as much. */
      .radial .dial.fitted .icon {
        top: calc(25cqw - var(--y0) * 0.8065cqw);
      }
      .radial .dial.fitted .icon.centre {
        top: calc(48.39cqw - var(--y0) * 0.8065cqw);
      }
      .radial .name {
        max-width: min(124px, 100%);
        font-size: 12px;
        color: var(--secondary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    `,render(e,{show:n,hass:a,requestUpdate:i}){const s=function(e){let t=Ub.get(e);return t||(t="cd-g-"+ ++Db,Ub.set(e,t)),t}(e.config),l=e.config.gauge,c=Mt(t,l),d=zt(l),u=d?bt(Ib,Hb,46,c[0],c[1]):o;let h=0,p=r?100:120;if(d){const e=St(At(Ib,Hb,46,c[0],c[1],6.5),{x0:26,y0:26,x1:94,y1:94});h=Math.max(0,Math.floor(e.y0)),p=Math.min(120,Math.ceil(e.y1))-h}const m=p<120,f=e.available&&n.value?Lt(e,l):{kind:"none"},g=e.span[1]-e.span[0]<=0,y=`stroke-dasharray: ${Wb(100*(e.span[1]-e.span[0]))} 100; stroke-dashoffset: ${Wb(100*-e.span[0])}`,v=(_=e.band.color,Object.prototype.hasOwnProperty.call(Ae,_)?Ae[_].fallback:Ce(_)?_:je);var _;const b=function(e){return!e.includes("var(")&&("undefined"==typeof CSS||"function"!=typeof CSS.supports||CSS.supports("color",e))}(v)?`url(#${s}) ${v}`:`url(#${s})`,x=n.icon?6:0,w=Rb(e.valueText);let $=Z;if(n.target&&null!==e.targetPosition&&e.available){const t=Et(c,e.targetPosition),[o,r]=_t(Ib,Hb,39.5,t),[n,a]=_t(Ib,Hb,52.5,t);$=q`<line class="tick" x1=${o.toFixed(2)} y1=${r.toFixed(2)} x2=${n.toFixed(2)} y2=${a.toFixed(2)}></line>`}const k=Q_(J_(a,e.entityId,e.config.attribute,l?.ghost,i),e,l?.ghost,{cx:Ib,cy:Hb,r:37.5,width:4,tick:[35,40.5],at:e=>Et(c,e)},a);return R`<div class="radial ${m?"cropped":""}">
        <div class="dial ${d?"fitted":""}" style=${d?`aspect-ratio: 124 / ${p}; --y0: ${h}`:Z}>
          <svg viewBox="0 ${h} 120 ${p}" aria-hidden="true">
            <defs>
              <linearGradient id=${s} x1="0" y1="1" x2="1" y2="0">
                <stop class="stop-start" offset="0"></stop>
                <stop class="stop-end" offset="1"></stop>
              </linearGradient>
            </defs>
            <circle class="disc" cx=${Ib} cy=${Hb} r="34"></circle>
            <path class="track" d=${u}></path>
            ${k}
            ${e.available?q`<path
                  class="value-arc ${g?"empty":""}"
                  d=${u}
                  pathLength="100"
                  style=${y}
                  stroke=${b}
                ></path>`:Z}
            ${$}
            ${e.available?q`${"text"===f.kind?q`<text
                        class="center-text"
                        x=${Ib}
                        y=${66+x}
                        text-anchor="middle"
                        style="font-size: ${Math.min(18,Rb(f.text))}px${f.band?`; fill: ${Le(e.band.color)}`:""}"
                      >${f.text}</text>`:"value"===f.kind?q`<text
                        class="value"
                        x=${Ib}
                        y=${64+x}
                        text-anchor="middle"
                        style=${w<22?`font-size: ${w}px`:Z}
                      >${e.valueText}</text>
                      <text class="unit" x=${Ib} y=${80+x} text-anchor="middle">${e.unit}</text>`:Z}`:function(e){const{lines:t,size:o}=ob(e),r=64-1.2*(t.length-1)*o/2;return q`<text class="na" text-anchor="middle" style="font-size: ${o}px">${t.map((e,t)=>q`<tspan x=${Ib} y=${Wb(r+1.2*t*o)}>${e}</tspan>`)}</text>`}(e.display)}
          </svg>
          ${n.icon&&e.available?R`<ha-state-icon
                  class="icon ${n.value&&"none"!==f.kind?"":"centre"}"
                  .hass=${a}
                  .stateObj=${e.stateObj}
                  .icon=${pp(e)}
                ></ha-state-icon>`:Z}
        </div>
        ${n.name&&"name"!==l?.center?R`<span class="name">${e.name}</span>`:Z}
      </div>`}}}const Bb=qb(360),Zb=qb(270),Vb=["average","total","none"],Gb=["series","bands"];function Yb(e){return{start:e.start_angle??0,end:e.end_angle??270,center:e.center??"average",colorBy:e.color_by??"series",rounded:!1!==e.rounded_ends}}const Xb=[{name:"start_angle",path:["start_angle"],default:0},{name:"end_angle",path:["end_angle"],default:270},{name:"center",path:["center"],default:"average"},{name:"color_by",path:["color_by"],default:"series"},{name:"rounded_ends",path:["rounded_ends"],default:!0}];const Kb={layout:"chart",group:"totals",height:200,styles:a`
    ${zb}
    .style-rings .centre-box {
      position: absolute;
      inset: 0 0 auto 0;
    }
    .style-rings .part-value {
      color: var(--primary-text-color);
      font-size: 1em;
      font-weight: 500;
    }
    .style-rings .ring-track {
      fill: none;
      stroke: var(--cd-track);
      stroke-dasharray: var(--len) 360;
      transform: rotate(var(--a));
      transform-box: view-box;
      transform-origin: 50px 50px;
    }
  `,thumbnail:()=>q`
    <circle cx="32" cy="20" r="16" fill="none" stroke="var(--divider-color, rgba(127, 127, 127, 0.3))"
      stroke-width="4" pathLength="100" stroke-dasharray="75 100" transform="rotate(-90 32 20)" stroke-linecap="round" />
    <circle cx="32" cy="20" r="16" fill="none" stroke="var(--success-color, #43a047)" stroke-width="4"
      pathLength="100" stroke-dasharray="62 100" transform="rotate(-90 32 20)" stroke-linecap="round" />
    <circle cx="32" cy="20" r="10" fill="none" stroke="var(--divider-color, rgba(127, 127, 127, 0.3))"
      stroke-width="4" pathLength="100" stroke-dasharray="75 100" transform="rotate(-90 32 20)" stroke-linecap="round" />
    <circle cx="32" cy="20" r="10" fill="none" stroke="var(--primary-color, #03a9f4)" stroke-width="4"
      pathLength="100" stroke-dasharray="48 100" transform="rotate(-90 32 20)" stroke-linecap="round" />`,validate(e){$b(e,"start_angle",-360,360),$b(e,"end_angle",-360,360);const{start:t,end:o}=Yb(e);if(o<=t||o-t>360)throw new Error('"end_angle" must be after "start_angle", and at most 360 degrees after it');wb(e,"center",Vb),wb(e,"color_by",Gb),kb(e,"rounded_ends")},editor:function(e){const t=rg("rings",e.hass,()=>[{type:"grid",name:"",schema:[{name:"start_angle",selector:{number:{min:-360,max:360,step:5,mode:"box"}}},{name:"end_angle",selector:{number:{min:-360,max:360,step:5,mode:"box"}}},{name:"center",selector:Ff(e.hass,"center",Vb)},{name:"color_by",selector:Ff(e.hass,"color_by",Gb)}]},{name:"rounded_ends",selector:{boolean:{}}}]);return ug(e,"chart",t,Xb,{start_angle:"editor_rings_start_angle"})},render:function(e){const t=Yb(e.raw),o=e.items,{radii:r,width:n}=function(e){if(e<=0)return{radii:[],width:0};const t=Math.min(9,28/(1.33*e)),o=1.33*t;return{radii:Array.from({length:e},(e,r)=>48-t/2-r*o),width:t}}(o.length),a=o.map((e,r)=>mb(e,r,o.length,t.colorBy)),i=t.rounded?"round":"butt",s=pb({start:t.start,end:t.end}),l=o.map((e,o)=>{const l=e.available?q`<circle class="seg" cx="50" cy="50" r=${r[o]} pathLength="360" stroke-width=${n}
          stroke-linecap=${i} style="${pb(function(e,t,o){return{start:t,end:t+Math.min(1,Math.max(0,e))*(o-t)}}(e.position,t.start,t.end))};stroke:${a[o]}"></circle>`:Z;return q`<g
      class="entity ring ${Ee(e.config)?"interactive":""} ${e.available?"":"unavailable"}"
      data-index=${o}
      aria-label=${e.label}
    >
      <circle class="ring-track" cx="50" cy="50" r=${r[o]} pathLength="360" stroke-width=${n}
        stroke-linecap=${i} style=${s}></circle>
      ${l}
    </g>`}),c="none"===t.center?void 0:gb(o,t.center,e.hass),d=c?xb(c.text,c.unit,Ye(e.hass,`parts_${t.center}`)):Z,u=o.map((e,t)=>({index:t,entity:e,color:a[t]})),h=function(e,t){const o=e=>-Math.cos(e*Math.PI/180),r=360*Math.ceil((e-180)/360)+180<=t?1:Math.max(o(e),o(t));return Math.min(100,Math.max(66,50+48*r+6))}(t.start,t.end);return R`<div class="parts">
    <div class="dial" style="aspect-ratio:100 / ${h.toFixed(2)}">
      <svg viewBox="0 0 100 ${h.toFixed(2)}" role="img" aria-label=${bb(e,"editor_style_rings")}>
        ${l}
      </svg>
      <div class="centre-box" style="height:${(100/h*100).toFixed(2)}%">${d}</div>
    </div>
    ${vb(u,e)}
  </div>`}},Jb={layout:"chart",group:"distribution",height:240,styles:Hy,thumbnail:()=>q`
    <g fill="var(--primary-color, #03a9f4)">
      <circle cx="10" cy="32" r="2.5" /><circle cx="17" cy="27" r="2.5" /><circle cx="22" cy="29" r="2.5" />
      <circle cx="28" cy="21" r="2.5" /><circle cx="34" cy="23" r="2.5" /><circle cx="40" cy="15" r="2.5" />
      <circle cx="47" cy="17" r="2.5" /><circle cx="53" cy="9" r="2.5" />
    </g>
    <g fill="var(--warning-color, #f59e0b)">
      <circle cx="14" cy="18" r="2.5" /><circle cx="31" cy="33" r="2.5" /><circle cx="50" cy="28" r="2.5" />
    </g>`,validate:e=>Fy(e,"scatter"),editor:Zy("scatter"),entityFields:()=>Yy(),disconnect:Wy,render:e=>Dy(e,"scatter")};function Qb(e){const[t,o]=e;return Array.from({length:10},(e,r)=>{const n=(r+.5)/10;return n>t&&n<=o})}const ex={layout:"rows",group:"bars",height:50,minColumnWidth:180,styles:a`
    /* Each row is measured on its own, so a narrow column (columns: 2 or 3) switches layout
       even when the card as a whole is wide. A container can't restyle itself, hence .seg. */
    .style-segmented .entity {
      container-type: inline-size;
      padding: 6px 0;
    }
    .style-segmented .seg {
      display: flex;
      align-items: flex-end;
      gap: 12px;
    }
    .style-segmented .icon {
      flex: none;
      align-self: flex-end;
      color: var(--state-icon-color, var(--secondary-text-color));
      --mdc-icon-size: 22px;
    }
    .style-segmented .body {
      flex: 1;
      min-width: 0;
    }
    .style-segmented .name {
      display: flex;
      gap: 8px;
      font-size: 14px;
      margin-bottom: 6px;
      white-space: nowrap;
      color: var(--primary-text-color);
    }
    .style-segmented .name .label {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .style-segmented .name .status {
      flex: none;
      margin-left: auto;
      color: var(--secondary-text-color);
    }
    .style-segmented .cells {
      display: flex;
      gap: 4px;
      height: 20px;
    }
    .style-segmented .cell {
      position: relative;
      flex: 1;
      border-radius: 4px;
      background: var(--cd-track);
    }
    .style-segmented .cell::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: 4px;
      background: var(--c-start);
      background-image: linear-gradient(180deg, var(--c-start), var(--c-end));
      opacity: 0;
      transition: opacity calc(var(--cd-duration) / 3) var(--cd-easing);
    }
    .style-segmented .cell.on::before {
      opacity: 1;
      transition-delay: calc(var(--i) * 45ms);
    }
    :host(:not([ready])) .style-segmented .cell::before {
      opacity: 0;
      transition-delay: 0s;
    }
    .style-segmented .cell.mark {
      outline: 2px solid var(--primary-text-color);
      outline-offset: 0;
    }
    /* Every row reserves the card's longest value (--cd-value-ch), so the cell strips line up,
       but never more than about a third (35 %) of the row. */
    .style-segmented .value {
      flex: none;
      min-width: min(max(48px, calc(var(--cd-value-ch, 4) * 1ch + 4px)), 35%);
      white-space: nowrap;
      text-align: right;
      font-size: 14px;
      padding-bottom: 2px;
      color: var(--primary-text-color);
    }
    /* Narrow cards: the value joins the name line so the cells get the full width. */
    @container (max-width: 279px) {
      .style-segmented .seg {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        grid-template-areas:
          'icon name value'
          'icon cells cells';
        column-gap: 12px;
        align-items: end;
      }
      .style-segmented .body {
        display: contents;
      }
      .style-segmented .icon {
        grid-area: icon;
      }
      .style-segmented .name {
        grid-area: name;
      }
      .style-segmented .cells {
        grid-area: cells;
        gap: 2px;
      }
      .style-segmented .value {
        grid-area: value;
        min-width: 0;
        margin-bottom: 6px;
        padding-bottom: 0;
      }
    }
  `,render(e,{show:t,hass:o}){const r=e.available?Qb(e.span):Qb([0,0]),n=t.target&&e.available&&null!==e.targetPosition?Math.min(9,Math.max(0,Math.floor(10*e.targetPosition))):-1,a=!e.available;return R`<div class="seg">
      ${t.icon?R`<ha-state-icon
              class="icon"
              .hass=${o}
              .stateObj=${e.stateObj}
              .icon=${pp(e)}
            ></ha-state-icon>`:Z}
      <div class="body">
        ${t.name||a?R`<div class="name">
                ${t.name?R`<span class="label">${e.name}</span>`:Z}
                ${a?R`<span class="status">${e.display}</span>`:Z}
              </div>`:Z}
        <div class="cells">
          ${r.map((e,t)=>R`<i class="cell ${e?"on":""} ${t===n?"mark":""}" style="--i:${t}"></i>`)}
        </div>
      </div>
      ${t.value?R`<span class="value">${e.available?e.display:""}</span>`:Z}
    </div>`}},tx={layout:"tiles",group:"bars",height:230,tilesPerRow:4,minColumnWidth:80,styles:a`
    .style-tank .entity {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      gap: 6px;
      padding: 6px 0;
    }
    /* Equal-width tiles, so tubes are evenly spaced and wrapped rows line up. */
    .style-tank .layout-tiles {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
      align-items: end;
    }
    .style-tank .icon {
      color: var(--state-icon-color, var(--secondary-text-color));
      --mdc-icon-size: 22px;
    }
    .style-tank .value {
      font-size: 13px;
      text-align: center;
      color: var(--primary-text-color);
    }
    .style-tank .tube {
      position: relative;
      width: 40px;
      height: 140px;
      border-radius: 10px;
      overflow: hidden;
      background: var(--cd-track);
    }
    .style-tank .fill {
      position: absolute;
      left: 0;
      right: 0;
      bottom: calc(var(--start) * 100%);
      height: calc((var(--end) - var(--start)) * 100%);
      border-radius: 10px;
      background: var(--c-start);
      background-image: linear-gradient(0deg, var(--c-start), var(--c-end));
      transition:
        bottom var(--cd-duration) var(--cd-easing),
        height var(--cd-duration) var(--cd-easing);
    }
    .style-tank .target {
      position: absolute;
      left: 0;
      right: 0;
      height: 3px;
      bottom: calc(var(--target) * (100% - 3px));
      background: var(--primary-text-color);
      transition: bottom var(--cd-duration) var(--cd-easing);
    }
    .style-tank .name {
      max-width: 100%;
      font-size: 12px;
      color: var(--secondary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  `,render:(e,{show:t,hass:o})=>R`
      ${t.icon?R`<ha-state-icon
              class="icon"
              .hass=${o}
              .stateObj=${e.stateObj}
              .icon=${pp(e)}
            ></ha-state-icon>`:Z}
      ${t.value||!e.available?R`<span class="value">${e.display}</span>`:Z}
      <div class="tube">
        <div class="fill"></div>
        ${t.target&&null!==e.targetPosition&&e.available?R`<div class="target"></div>`:Z}
      </div>
      ${t.name?R`<span class="name">${e.name}</span>`:Z}
    `},ox=[{from:-1/0,color:"red"},{from:20,color:"amber"},{from:40,color:"green"}];function rx(e,t,o){const{show:r}=o.config,n=e.available?function(e){return e.available&&null!==e.value?e.config.severity===Pt?Pe(e.value,ox).color:e.band.color:"grey"}(e):void 0;return R`<div
    class="entity battery ${e.available?"":"unavailable"}"
    data-index=${t}
    tabindex="0"
    role="img"
    aria-label=${e.label}
    title=${e.label}
  >
    ${function(e,t){const o=38*Math.min(1,Math.max(0,e));return q`<svg class="glyph" viewBox="0 0 ${49} ${22}" width=${49} height=${22}
    aria-hidden="true">
    <rect class="body ${t?"":"empty"}" x="0.75" y="0.75" width=${42.5} height=${20.5} rx="4"></rect>
    <rect class="cap" x=${45} y=${7} width="3" height="8" rx="1"></rect>
    ${t&&o>0?q`<rect class="level" x=${3} y=${3} width=${o.toFixed(2)} height=${16} rx="2"
          fill=${Le(t)}></rect>`:Z}
  </svg>`}(e.available?e.position:0,n)}
    ${r.value||!e.available?R`<span class="battery-value">${e.display}</span>`:Z}
    ${r.name?R`<span class="battery-name">${e.name}</span>`:Z}
  </div>`}const nx={layout:"chart",group:"bars",height:230,styles:a`
    .battery-grid {
      display: grid;
      gap: 14px ${8}px;
      padding: 4px 0;
    }
    .battery-grid .battery {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 3px;
      min-width: 0;
      padding: 4px 2px;
      cursor: pointer;
    }
    .battery .glyph {
      display: block;
      margin-bottom: 4px;
      overflow: visible;
    }
    .battery .body {
      fill: none;
      stroke: var(--secondary-text-color);
      stroke-width: 1.5;
    }
    .battery .body.empty {
      stroke-dasharray: 3 2;
      opacity: 0.6;
    }
    .battery .cap {
      fill: var(--secondary-text-color);
    }
    .battery .level {
      transition: width var(--cd-duration) var(--cd-easing);
    }
    :host(:not([ready])) .battery .level {
      width: 0;
    }
    :host([static]) .battery .level {
      transition: none;
    }
    .battery-value {
      font-size: 14px;
      font-weight: 500;
      color: var(--primary-text-color);
      white-space: nowrap;
    }
    .battery.unavailable .battery-value {
      font-weight: 400;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .battery-name {
      max-width: 100%;
      font-size: 12px;
      color: var(--secondary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  `,thumbnail:()=>q`
    ${[[4,4,.9,"var(--success-color, #43a047)"],[34,4,.55,"var(--success-color, #43a047)"],[4,23,.3,"var(--warning-color, #f59e0b)"],[34,23,.12,"var(--error-color, #db4437)"]].map(([e,t,o,r])=>q`
        <rect x=${e} y=${t} width="22" height="12" rx="2.5" fill="none" stroke="var(--secondary-text-color, #727272)"
          stroke-width="1.2"></rect>
        <rect x=${e+22.5} y=${t+4} width="2" height="4" rx="0.5"
          fill="var(--secondary-text-color, #727272)"></rect>
        <rect x=${e+2} y=${t+2} width=${18*o} height="8" rx="1" fill=${r}></rect>`)}`,render(e){const t=e.items.map(e=>e.label).join(", ");return R`<div
      class="battery-grid"
      style=${function(e){return void 0===e?"grid-template-columns: repeat(auto-fill, minmax(88px, 1fr))":`grid-template-columns: repeat(auto-fill, minmax(max(min(76px, 100%), calc((100% - ${8*(e-1)}px) / ${e} - 0.5px)), 1fr))`}(e.config.columns)}
      role="img"
      aria-label=${Ye(e.hass,"battery_aria",{levels:t})}
    >
      ${e.items.map((t,o)=>rx(t,o,e))}
    </div>`}},ax={layout:"rows",group:"bars",height:44,minColumnWidth:140,styles:a`
    .style-thin .entity {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 6px 0;
    }
    .style-thin .icon {
      flex: none;
      color: var(--state-icon-color, var(--secondary-text-color));
      --mdc-icon-size: 22px;
    }
    .style-thin .body {
      flex: 1;
      min-width: 0;
    }
    .style-thin .top {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      font-size: 14px;
      margin-bottom: 7px;
      color: var(--primary-text-color);
    }
    .style-thin .name {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      min-width: 0;
    }
    .style-thin .value {
      flex: none;
      white-space: nowrap;
      margin-left: auto;
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    .style-thin .track {
      position: relative;
      height: 8px;
      border-radius: 4px;
      overflow: hidden;
      background: var(--cd-track);
    }
    .style-thin .fill {
      position: absolute;
      top: 0;
      bottom: 0;
      left: calc(var(--start) * 100%);
      width: calc((var(--end) - var(--start)) * 100%);
      border-radius: 4px;
      background: var(--c-start);
      background-image: linear-gradient(90deg, var(--c-start), var(--c-end));
      transition:
        left var(--cd-duration) var(--cd-easing),
        width var(--cd-duration) var(--cd-easing);
    }
    .style-thin .target {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 2px;
      left: calc(var(--target) * (100% - 2px));
      background: var(--primary-text-color);
      transition: left var(--cd-duration) var(--cd-easing);
    }
  `,render(e,{show:t,hass:o}){const r=t.value||!e.available;return R`
      ${t.icon?R`<ha-state-icon
              class="icon"
              .hass=${o}
              .stateObj=${e.stateObj}
              .icon=${pp(e)}
            ></ha-state-icon>`:Z}
      <div class="body">
        ${t.name||r?R`<div class="top">
                ${t.name?R`<span class="name">${e.name}</span>`:Z}
                ${r?R`<span class="value">${e.display}</span>`:Z}
              </div>`:Z}
        <div class="track">
          <div class="fill"></div>
          ${t.target&&null!==e.targetPosition&&e.available?R`<div class="target"></div>`:Z}
        </div>
      </div>
    `}},ix=["one","each"],sx=["series","bands"];function lx(e){if(1===e.length){const t=e[0];return t.available?[ub([t.position,1-t.position])[0]]:[0]}return ub(db(e),100)}function cx(e,t){const{col:o,row:r}=function(e){return{col:e%10,row:9-Math.floor(e/10)}}(e);return q`<rect
    class="cell ${t?"filled":""}"
    x=${10*o+.8}
    y=${10*r+.8}
    width="8.4"
    height="8.4"
    rx="1.6"
    style="--k:${e}${t?`;fill:${t}`:""}"
  ></rect>`}function dx(e,t,o,r){let n=0;const a=e.map((e,r)=>{const a=n;if(n+=e,!e)return Z;const i=o[r];return q`<g class="entity ${Ee(i.config)?"interactive":""}" data-index=${r}>
      ${Array.from({length:e},(e,o)=>cx(a+o,t[r]))}
    </g>`}),i=Array.from({length:100-n},(e,t)=>cx(n+t,void 0));return R`<svg class="waffle" viewBox="0 0 100 100" role="img" aria-label=${r}>
    ${a}
    <g class="empty">${i}</g>
  </svg>`}const ux=[{name:"waffles",path:["waffles"],default:"one"},{name:"color_by",path:["color_by"],default:"series"},{name:"headline",path:["headline"],default:!0},{name:"show_percent",path:["show_percent"],default:!0}];const hx={layout:"chart",group:"totals",height:210,styles:a`
    ${zb}
    .waffle-box {
      flex: none;
      width: 180px;
      max-width: 100%;
    }
    .waffle {
      display: block;
      width: 100%;
      height: auto;
    }
    .cell {
      fill: color-mix(in srgb, var(--primary-text-color, #212121) 10%, transparent);
      transform-box: fill-box;
      transform-origin: center;
      transition:
        opacity calc(var(--cd-duration) / 2) var(--cd-easing),
        transform calc(var(--cd-duration) / 2) var(--cd-easing),
        fill var(--cd-duration) var(--cd-easing);
      transition-delay: calc(var(--k) * 4ms);
    }
    :host(:not([ready])) .cell.filled {
      opacity: 0;
      transform: scale(0.4);
    }
    :host([static]) .cell {
      transition: none;
    }
    @supports not (color: color-mix(in srgb, red 50%, white)) {
      .cell {
        fill: var(--divider-color, rgba(127, 127, 127, 0.2));
      }
    }
    .waffle .entity.interactive {
      cursor: pointer;
    }
    .waffle-side {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 8px;
      width: 100%;
      min-width: 0;
    }
    .waffle-headline {
      display: flex;
      flex-direction: column;
      padding: 0 4px;
    }
    .waffle-big {
      font-size: 32px;
      font-weight: 500;
      line-height: 1.1;
    }
    .waffle-caption {
      color: var(--secondary-text-color);
    }
    .waffles {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
      gap: 12px 16px;
      padding: 4px 0;
    }
    .waffle-item {
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 4px;
      min-width: 0;
    }
    .waffle-item .waffle {
      margin-bottom: 4px;
    }
    .waffle-name {
      color: var(--secondary-text-color);
      font-size: 0.875em;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .waffle-value {
      font-weight: 500;
    }
    .waffle-raw {
      color: var(--secondary-text-color);
      font-size: 0.75em;
    }
  `,thumbnail:()=>q`
    ${Array.from({length:25},(e,t)=>{const o=t%5,r=4-Math.floor(t/5);return q`<rect x=${20+5*o} y=${8+5*r} width="4" height="4" rx="0.8" fill=${t<9?"var(--warning-color, #f59e0b)":t<15?"var(--primary-color, #03a9f4)":"var(--divider-color, rgba(127, 127, 127, 0.3))"} />`})}`,validate(e){wb(e,"waffles",ix),wb(e,"color_by",sx),kb(e,"headline"),kb(e,"show_percent")},editor:function(e){const t=rg("waffle",e.hass,()=>[{type:"grid",name:"",schema:[{name:"waffles",selector:Ff(e.hass,"waffles",ix)},{name:"color_by",selector:Ff(e.hass,"color_by",sx)}]},{name:"headline",selector:{boolean:{}}},{name:"show_percent",selector:{boolean:{}}}]);return ug(e,"chart",t,ux)},render(e){const t={waffles:(o=e.raw).waffles??"one",colorBy:o.color_by??"series",headline:!1!==o.headline,percent:!1!==o.show_percent};var o;return"each"===t.waffles?function(e,t){const{show:o}=e.config;return R`<div class="waffles">
    ${e.items.map((r,n)=>{const a=mb(r,n,e.items.length,t.colorBy),[i]=lx([r]),s=_b(i,e.hass),l=o.value&&t.percent&&r.available&&r.display!==s;return R`<div
        class="entity waffle-item ${Ee(r.config)?"interactive":""} ${r.available?"":"unavailable"}"
        data-index=${n}
        tabindex=${yb(r)}
      >
        ${dx([i],[a],[r],r.label)}
        ${o.name?R`<span class="waffle-name">${r.name}</span>`:Z}
        <span class="value waffle-value">${r.available&&t.percent?s:r.display}</span>
        ${l?R`<span class="waffle-raw">${r.display}</span>`:Z}
      </div>`})}
  </div>`}(e,t):function(e,t){const o=e.items,r=o.map((e,r)=>mb(e,r,o.length,t.colorBy)),n=lx(o),a=e=>n[e]>0||1===o.length&&o[e].available,i=o.map((i,s)=>({index:s,entity:i,color:r[s],share:!t.percent||!a(s)||t.headline&&1===o.length?void 0:_b(n[s],e.hass)})),s=o[0],l=t.headline&&s&&a(0)?R`<div class="waffle-headline">
          <span class="waffle-big">${_b(n[0],e.hass)}</span>
          <span class="waffle-caption">${s.name}</span>
        </div>`:Z;return R`<div class="parts">
    <div class="waffle-box">${dx(n,r,o,bb(e,"editor_style_waffle"))}</div>
    <div class="waffle-side">${l}${vb(i,e)}</div>
  </div>`}(e,t)}};function px(e,t){return Le(pi[e%pi.length])}function mx(e,t){const o=Math.round(Math.min(100,Math.max(0,t)));return o>=100?e:`color-mix(in srgb, ${e} ${o}%, var(--card-background-color, #fff))`}const fx=["funnel","pyramid"],gx=["first","previous","none"],yx=["series","bands"];function vx(e,t){const o=e=>Math.round(100*e)/100,r=o((100-e)/2),n=o((100-t)/2);return`${r},0 ${o(100-r)},0 ${o(100-n)},10 ${n},10`}const _x=[{name:"funnel_shape",path:["shape"],default:"funnel"},{name:"funnel_percent_of",path:["percent_of"],default:"first"},{name:"funnel_color_by",path:["color_by"],default:"series"}];function bx(e,t,o){const r=e[t];if(void 0!==r&&!o.includes(r))throw new Error(`"${t}" must be one of: ${o.join(", ")}`)}const xx={layout:"chart",group:"totals",height:240,styles:a`
    .style-funnel .funnel {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 4px 0;
    }
    .style-funnel .stage {
      display: grid;
      grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
      align-items: center;
      gap: 12px;
    }
    .style-funnel .funnel.no-labels .stage {
      grid-template-columns: minmax(0, 1fr);
    }
    .style-funnel .shape {
      position: relative;
      height: 44px;
    }
    .style-funnel .shape svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: visible;
      transform: scaleX(0);
      transform-origin: 50% 50%;
      transition: transform var(--cd-duration) var(--cd-easing);
    }
    :host([ready]) .style-funnel .shape svg {
      transform: scaleX(1);
    }
    .style-funnel polygon.empty {
      fill: none;
      stroke: var(--secondary-text-color);
      stroke-width: 1;
      stroke-dasharray: 4 3;
      vector-effect: non-scaling-stroke;
    }
    .style-funnel .percent {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      font-weight: 500;
      color: #fff;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
      pointer-events: none;
    }
    .style-funnel .percent.dark {
      color: #1d1f24;
      text-shadow: none;
    }
    .style-funnel .percent.theme {
      color: var(--primary-text-color);
      text-shadow: none;
    }
    .style-funnel .label {
      display: flex;
      flex-direction: column;
      min-width: 0;
      line-height: 1.25;
    }
    .style-funnel .name {
      color: var(--secondary-text-color);
      font-size: 0.875em;
      overflow: hidden;
      overflow-wrap: anywhere;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
    }
    .style-funnel .value {
      font-weight: 500;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .style-funnel .unavailable .value {
      color: var(--secondary-text-color);
      font-weight: 400;
    }
  `,thumbnail:()=>q`
    <polygon points="6,4 58,4 48,15 16,15" fill="var(--warning-color, #f59e0b)" />
    <polygon points="16,17 48,17 41,27 23,27" fill="var(--success-color, #1fae7a)" />
    <polygon points="23,29 41,29 38,37 26,37" fill="var(--primary-color, #03a9f4)" />`,validate(e){bx(e,"shape",fx),bx(e,"percent_of",gx),bx(e,"color_by",yx)},editor:function(e){const t=rg("funnel",e.hass,()=>[{name:"funnel_shape",selector:Ff(e.hass,"funnel_shape",fx)},{type:"grid",name:"",schema:[{name:"funnel_percent_of",selector:Ff(e.hass,"funnel_percent_of",gx)},{name:"funnel_color_by",selector:Ff(e.hass,"funnel_color_by",yx)}]}]);return ug(e,"chart",t,_x)},render(e){const{items:t,raw:o,hass:r,config:n}=e,a=o.shape??"funnel",i="bands"===o.color_by,s=t.map(e=>e.available?e.value:null),l=function(e){const t=Math.max(0,...e.map(e=>null!==e&&e>0?e:0));return e.map(e=>t>0&&null!==e&&e>0?e/t*100:0)}(s),c=function(e,t){return e.map((o,r)=>{if(o<=0)return{top:0,bottom:0};const n=e[r+1],a=r===e.length-1;return"pyramid"===t?{top:a?0:n>0?n:.8*o,bottom:o}:{top:o,bottom:!a&&n>0?n:.8*o}})}(l,a),d=function(e,t){return"none"===t?e.map(()=>null):e.map((o,r)=>{if(null===o)return null;if("previous"===t&&0===r)return 100;const n="first"===t?e[0]:e[r-1];return null!=n&&n>0?o/n*100:null})}(s,o.percent_of??"first"),{show:u}=n,h=u.name||u.value,p=t.map((e,t)=>{const o=function(e,t,o){if(o)return e.band.color;const r=e.config.color;return"string"==typeof r&&r?r:pi[t%pi.length]}(e,t,i),n=d[t],a=null===n?"":`${Gt(n,0,r)}%`,s=l[t]<22?"theme":Oe(o),p=Ee(e.config),{top:m,bottom:f}=c[t],g=l[t]>0;return R`<div
        class="entity stage ${p?"interactive":""} ${e.available?"":"unavailable"}"
        data-index=${t}
        role="img"
        aria-label=${a?`${e.label}, ${a}`:e.label}
        tabindex=${p?0:Z}
      >
        <div class="shape">
          <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
            ${g?q`<polygon points=${vx(m,f)} fill=${Le(o)}></polygon>`:q`<polygon class="empty" points=${vx(30,30)}></polygon>`}
          </svg>
          ${a?R`<div class="percent ${s}" aria-hidden="true">${a}</div>`:Z}
        </div>
        ${h?R`<div class="label" aria-hidden="true">
                ${u.name?R`<span class="name">${e.name}</span>`:Z}
                ${u.value?R`<span class="value">${e.display}</span>`:Z}
              </div>`:Z}
      </div>`});"pyramid"===a&&p.reverse();const m=Ye(r,"funnel_aria",{style:Ye(r,`editor_funnel_shape_${a}`).replace(/ \(.*\)$/,""),names:t.map(e=>e.name).join(", ")});return R`<div class="funnel ${h?"":"no-labels"}" role="group" aria-label=${m}>${p}</div>`}},wx=["floor","area","device","label"];function $x(e){if(null==e||""===e)return[];const t=Array.isArray(e)?e:[e];if(t.some(e=>!wx.includes(e)))throw new Error(`"group_by" must be one or more of: ${wx.join(", ")}`);return wx.filter(e=>t.includes(e))}function kx(e){$x(e.group_by),(e.entities??[]).forEach((e,t)=>{const o="object"==typeof e&&e?e.group:void 0;if(null!=o&&"string"!=typeof o)throw new Error(`Entity ${t+1}: "group" must be text, such as "Kitchen" or "Ground floor / Kitchen"`)})}function Mx(e){return"string"!=typeof e?[]:e.split("/").map(e=>e.trim()).filter(Boolean).slice(0,8)}function zx(e){const t=e.replace(/_/g," ").trim();return t.charAt(0).toUpperCase()+t.slice(1)}function Ex(e,t,o,r){const n=Mx(e.config.group);return n.length?n:t.map(t=>function(e,t,o){const r=o,n=r.entities?.[e],a=n?.device_id?r.devices?.[n.device_id]:void 0,i=n?.area_id??a?.area_id??void 0;switch(t){case"area":return i?r.areas?.[i]?.name??zx(i):void 0;case"floor":{const e=i?r.areas?.[i]?.floor_id:void 0;return e?r.floors?.[e]?.name??zx(e):void 0}case"device":return a?a.name_by_user??a.name??void 0:void 0;case"label":{const e=[...n?.labels??[],...a?.labels??[]][0];return e?r.labels?.[e]?.name??zx(e):void 0}}}(e.entityId,t,o)??r)}function Sx(e,t,o){const r={name:o,path:[],value:0,depth:0,children:[]};e.forEach((e,o)=>{let n=r;for(const r of t[o]??[]){let e=n.children.find(e=>void 0===e.entity&&e.name===r);e||(e={name:r,path:[...n.path,r],value:0,depth:n.depth+1,children:[]},n.children.push(e)),n=e}n.children.push({name:e.name,path:n.path,value:0,depth:n.depth+1,children:[],entity:e,index:o})});const n=e=>{e.value=e.entity?function(e){return e.available&&null!==e.value&&e.value>0?e.value:0}(e.entity):e.children.reduce((e,t)=>e+n(t),0);const t=new Map(e.children.map((e,t)=>[e,t]));return e.children.sort((e,o)=>o.value-e.value||t.get(e)-t.get(o)),e.value};return n(r),r}function Ax(e,t){let o=e;for(const r of t)if(o=o.children.find(e=>void 0===e.entity&&e.name===r),!o)return;return o}function jx(e){return e.children.length?1+Math.max(...e.children.map(jx)):0}function Cx(e){const t=[],o=(e,r,n,a)=>{if(t.push({node:e,level:r,x0:n,x1:a}),e.value<=0)return;let i=n;for(const t of e.children){if(t.value<=0)continue;const s=(a-n)*t.value/e.value;o(t,r+1,i,i+s),i+=s}};return o(e,0,0,1),t}const Nx=2*Math.PI;function Lx(e,t){return[Fx(e*Math.sin(t)),Fx(-e*Math.cos(t))]}function Fx(e){return Math.round(100*e)/100||0}function Tx(e,t,o,r){if(t<=0||r<=o)return"";const n=Math.max(0,e);if(r-o>=Nx-1e-6){const e=(e,t)=>{const[o,r]=Lx(e,0),[n,a]=Lx(e,Math.PI);return`M${o} ${r}A${e} ${e} 0 1 ${t} ${n} ${a}A${e} ${e} 0 1 ${t} ${o} ${r}Z`};return n>0?`${e(t,1)}${e(n,0)}`:e(t,1)}const a=r-o>Math.PI?1:0,[i,s]=Lx(t,o),[l,c]=Lx(t,r),d=`M${i} ${s}A${t} ${t} 0 ${a} 1 ${l} ${c}`;if(0===n)return`${d}L0 0Z`;const[u,h]=Lx(n,r),[p,m]=Lx(n,o);return`${d}L${u} ${h}A${n} ${n} 0 ${a} 0 ${p} ${m}Z`}function Ox(e,t){return t>0?e*Nx/t:0}function Px(e){return e.map(([e,t])=>`${e},${t}`).join(" ")}function Dx(e){const t=Math.sin(e);return Math.abs(t)<.2?"middle":t>0?"start":"end"}function Ux(e,t,o,r,n=void 0){const a=e.config.entities??[],i=a.length,s=rg(`${t}-${i}`,e.hass,()=>a.map((e,t)=>({name:`e${t}`,selector:r}))),l=e=>{const t=a[e];return"object"==typeof t?t[o]:void 0},c={};for(let d=0;d<i;d++)c[`e${d}`]=l(d)??n;return R`<div class="entity-options" data-section=${t}>
    <div style="margin: 16px 0 4px; font-weight: 500">${Ye(e.hass,`editor_${t}`)}</div>
    ${0===i?R`<div style="color: var(--secondary-text-color)">
            ${Ye(e.hass,"editor_entity_options_none")}
          </div>`:R`<ha-form
            .hass=${e.hass}
            .data=${c}
            .schema=${s}
            .computeLabel=${t=>{const o=Oi(a[Number(t.name.slice(1))]),r=e.hass?.states[o]?.attributes?.friendly_name;return"string"==typeof r&&r?r:o}}
            @value-changed=${t=>{t.stopPropagation();const r=t.detail?.value??{};let a=e.config;for(let e=0;e<i;e++){const t=r[`e${e}`],i=t===n||""===t?void 0:t;i!==l(e)&&(a=Pi(a,e,o,i))}a!==e.config&&e.commit(a)}}
          ></ha-form>`}
  </div>`}const Ix=[{name:"group_by",path:["group_by"],default:[]}];function Hx(e){return{name:"group_by",selector:{select:{multiple:!0,mode:"list",options:wx.map(t=>({value:t,label:Ye(e,`editor_group_by_${t}`)}))}}}}function Wx(e){const t=e.config.group_by;if(void 0===t||Array.isArray(t))return e;let o;try{o=$x(t)}catch{return e}return{...e,config:{...e.config,group_by:o}}}function Rx(e){return Ux(e,"entity_groups","group",{text:{}})}const qx={group_by:"editor_hierarchy_group_by"},Bx=["limits","shared"],Zx={aqi:"AQI",carbon_dioxide:"CO₂",carbon_monoxide:"CO",pm1:"PM1",pm10:"PM10",pm25:"PM2.5",volatile_organic_compounds:"VOC",volatile_organic_compounds_parts:"VOC"};function Vx(e,t,o){return e.available&&null!==e.value?"limits"===t?e.position:o>0?Math.min(1,Math.max(0,e.value/o)):0:null}function Gx(e,t,o){const r=$x(t.group_by),n=r.length>0||e.some(e=>Mx(e.config.group).length),a=t.scale??"limits",i=e.filter(e=>e.available&&null!==e.value).map(e=>e.value),s=i.length?Math.max(...i):0,l=e=>{const t=e.config.axis;return"string"==typeof t&&t.trim()?t.trim():void 0};if(!n)return{axes:e.map(e=>({name:l(e)??e.name,entity:e})),series:[{name:"",color:px(0),points:e.map((e,t)=>({index:t,axis:t,r:Vx(e,a,s)}))}]};const c=Ye(o,"radar_other"),d=[],u=[];return e.forEach((e,t)=>{const n=e.stateObj?.attributes?.device_class,i=l(e)??("string"==typeof n?function(e){if(Object.prototype.hasOwnProperty.call(Zx,e))return Zx[e];const t=e.replace(/_/g," ");return t.charAt(0).toUpperCase()+t.slice(1)}(n):e.name);let h=d.findIndex(e=>e.name===i);-1===h&&(h=d.push({name:i})-1);const p=Ex(e,r,o,c).join(" / ")||c;let m=u.find(e=>e.name===p);m||(m={name:p,color:px(u.length),points:[]},u.push(m)),m.points.push({index:t,axis:h,r:Vx(e,a,s)})}),{axes:d,series:u}}const Yx=[{name:"radar_scale",path:["scale"],default:"limits"},{name:"radar_fill",path:["fill"],default:!0},...Ix];const Xx={layout:"chart",group:"compare",height:280,styles:a`
    .radar-plot {
      display: block;
      width: 100%;
      height: 240px;
      overflow: visible;
    }
    .radar-plot .grid {
      fill: none;
      stroke: var(--divider-color, rgba(127, 127, 127, 0.25));
      stroke-width: 1;
    }
    .radar-plot .axis-label {
      fill: var(--secondary-text-color);
      font-size: 12px;
    }
    .radar-plot .axis-value {
      fill: var(--primary-text-color);
      font-weight: 500;
    }
    .radar-plot .axis-value.muted {
      fill: var(--secondary-text-color);
      font-weight: 400;
    }
    .radar-plot .area {
      stroke-width: 2;
      stroke-linejoin: round;
      fill-opacity: 0;
    }
    .radar-plot .area.filled {
      fill-opacity: 0.2;
    }
    .radar-plot .dot {
      fill: var(--card-background-color, #fff);
      stroke-width: 2;
    }
    .radar-plot .hit {
      fill: transparent;
    }
    .radar-plot .marker {
      cursor: pointer;
      outline: none;
    }
    .radar-plot .marker:focus-visible .dot {
      stroke-width: 4;
    }
    .radar-grow {
      transform-box: fill-box;
      transform-origin: center;
      transform: scale(0);
      transition: transform var(--cd-duration) var(--cd-easing);
    }
    :host([ready]) .radar-grow {
      transform: scale(1);
    }
    :host([static]) .radar-grow {
      transition: none;
    }
    .radar-legend {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 4px 16px;
      padding-top: 4px;
      font-size: 0.875em;
      color: var(--secondary-text-color);
    }
    .radar-legend-item {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .radar-legend .swatch {
      width: 10px;
      height: 10px;
      border-radius: 50%;
    }
  `,thumbnail:()=>q`
    <polygon points="32,4 52,15 49,34 15,34 12,15" fill="none" stroke="var(--divider-color, #ccc)" />
    <polygon points="32,10 46,17 40,30 20,32 18,18" fill="var(--primary-color, #03a9f4)" fill-opacity="0.25"
      stroke="var(--primary-color, #03a9f4)" stroke-width="2" stroke-linejoin="round" />`,validate(e){if(kx(e),void 0!==e.scale&&!Bx.includes(e.scale))throw new Error(`"scale" must be one of: ${Bx.join(", ")}`);if(void 0!==e.fill&&"boolean"!=typeof e.fill)throw new Error('"fill" must be true or false');(e.entities??[]).forEach((e,t)=>{const o="object"==typeof e&&e?e.axis:void 0;if(null!=o&&"string"!=typeof o)throw new Error(`Entity ${t+1}: "axis" must be text`)})},editor:function(e){const t=rg("radar",e.hass,()=>[{name:"radar_scale",selector:Ff(e.hass,"radar_scale",Bx)},{name:"radar_fill",selector:{boolean:{}}},Hx(e.hass)]);return R`${ug(Wx(e),"chart",t,Yx,qx)} ${Rx(e)}
  ${Ux(e,"radar_axis","axis",{text:{}})}`},render(e){const t=Gx(e.items,e.raw,e.hass),o=t.axes.length,r=1===t.series.length&&""===t.series[0].name,n=!1!==e.raw.fill,a=Ye(e.hass,"radar_aria",{names:(r?e.items.map(e=>e.name):t.series.map(e=>e.name)).join(", ")});return R`<svg
        class="radar-plot"
        viewBox="${-170} ${-120} ${340} ${240}"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label=${a}
      >
        ${function(e){const t=Array.from({length:4},(e,t)=>84*(t+1)/4);return q`${t.map(t=>e>=3?q`<polygon class="grid" points=${Px(Array.from({length:e},(o,r)=>Lx(t,Ox(r,e))))}></polygon>`:q`<circle class="grid" r=${t}></circle>`)}
    ${Array.from({length:e},(t,o)=>{const[r,n]=Lx(84,Ox(o,e));return q`<line class="grid spoke" x1="0" y1="0" x2=${r} y2=${n}></line>`})}`}(o)} ${function(e,t,o){const r=e.axes.length,n=o&&t.config.show.value;return q`${e.axes.map((e,o)=>{const a=Ox(o,r),[i,s]=Lx(96,a),l=Dx(a),c=Math.cos(a)<-.2,d=n&&e.entity?2:1,u=c?10:Math.abs(Math.cos(a))<=.2?4-6*(d-1):12*-(d-1);return q`<text class="axis-label" x=${i} y=${s+u} text-anchor=${l}>
      ${t.config.show.name||!n?q`<tspan>${e.name}</tspan>`:Z}
      ${n&&e.entity?q`<tspan class="axis-value ${e.entity.available?"":"muted"}" x=${i} dy="13">${e.entity.display}</tspan>`:Z}
    </text>`})}`}(t,e,r)}
        <g class="radar-grow">
          <circle r=${84} fill="none" stroke="none"></circle>
          ${t.series.map(t=>function(e,t,o,r){const n=e.points.filter(e=>null!==e.r).sort((e,t)=>e.axis-t.axis).map(e=>({p:e,xy:Lx(84*e.r,Ox(e.axis,t))}));return q`<g class="series">
    ${n.length>1?q`<polygon class="area ${r?"filled":""}" points=${Px(n.map(e=>e.xy))}
            stroke=${e.color} fill=${r?e.color:"none"}></polygon>`:Z}
    ${n.map(({p:t,xy:r})=>q`<g class="entity marker" data-index=${t.index} tabindex="0" aria-label=${o[t.index].label}
        role="img">
        <circle class="hit" cx=${r[0]} cy=${r[1]} r="9"></circle>
        <circle class="dot" cx=${r[0]} cy=${r[1]} r="3.5" stroke=${e.color}></circle>
      </g>`)}
  </g>`}(t,o,e.items,n))}
        </g>
      </svg>
      ${r?Z:R`<div class="radar-legend">
              ${t.series.map(e=>R`<span class="radar-legend-item"
                    ><span class="swatch" style="background:${e.color}"></span>${e.name}</span
                  >`)}
            </div>`}`}},Kx=["shared","limits"],Jx=["series","shades","bands"];const Qx=[{name:"polar_scale",path:["scale"],default:"shared"},{name:"polar_color_by",path:["color_by"],default:"series"},{name:"polar_color",path:["color"],default:"primary"}],ew=Object.keys(Ae);const tw={layout:"chart",group:"compare",height:260,styles:a`
    .polar-plot {
      display: block;
      width: 100%;
      height: 240px;
      overflow: visible;
    }
    .polar-plot .ring {
      fill: none;
      stroke: var(--divider-color, rgba(127, 127, 127, 0.25));
      stroke-dasharray: 3 3;
    }
    .polar-plot .ring:last-of-type {
      stroke-dasharray: none;
    }
    .polar-plot .ring-label {
      fill: var(--secondary-text-color);
      font-size: 10px;
      paint-order: stroke;
      stroke: var(--card-background-color, #fff);
      stroke-width: 3px;
      stroke-linejoin: round;
    }
    .polar-plot .slice-label {
      fill: var(--secondary-text-color);
      font-size: 12px;
    }
    .polar-plot .slice-value {
      fill: var(--primary-text-color);
      font-weight: 500;
    }
    .polar-plot .slice-label.muted .slice-value {
      fill: var(--secondary-text-color);
      font-weight: 400;
    }
    .polar-plot .slice {
      cursor: pointer;
      outline: none;
      stroke: var(--card-background-color, #fff);
      stroke-width: 0.5;
    }
    .polar-plot .slice:focus-visible {
      stroke: var(--primary-text-color);
      stroke-width: 2;
    }
    .polar-grow {
      transform-box: fill-box;
      transform-origin: center;
      transform: scale(0);
      transition: transform var(--cd-duration) var(--cd-easing);
    }
    :host([ready]) .polar-grow {
      transform: scale(1);
    }
    :host([static]) .polar-grow {
      transition: none;
    }
  `,thumbnail:()=>q`
    <g transform="translate(32 21)">
      <path d=${Tx(0,18,-.6,.6)} fill="var(--primary-color, #03a9f4)" />
      <path d=${Tx(0,12,.65,1.85)} fill="var(--warning-color, #ffa600)" />
      <path d=${Tx(0,15,1.9,3.1)} fill="var(--success-color, #43a047)" />
      <path d=${Tx(0,9,3.15,4.35)} fill="var(--error-color, #db4437)" />
      <path d=${Tx(0,13,4.4,5.6)} fill="var(--purple-color, #8b6cff)" />
    </g>`,validate(e){if(void 0!==e.scale&&!Kx.includes(e.scale))throw new Error(`"scale" must be one of: ${Kx.join(", ")}`);if(void 0!==e.color_by&&!Jx.includes(e.color_by))throw new Error(`"color_by" must be one of: ${Jx.join(", ")}`);if(void 0!==e.color&&("string"!=typeof e.color||!e.color))throw new Error('"color" must be a colour name, such as "primary", or any CSS colour')},editor:function(e){const t=rg("polar_area",e.hass,()=>[{name:"polar_scale",selector:Ff(e.hass,"polar_scale",Kx)},{type:"grid",name:"",schema:[{name:"polar_color_by",selector:Ff(e.hass,"polar_color_by",Jx)},{name:"polar_color",selector:{select:{mode:"dropdown",custom_value:!0,options:ew.map(t=>({value:t,label:Ye(e.hass,`editor_color_${t}`)}))}}}]}]);return ug(e,"chart",t,Qx)},render(e){const t=e.raw.scale??"shared",o=e.raw.color_by??"series",r=e.raw.color??"primary",n=e.items.length,a=e.items.filter(e=>e.available&&null!==e.value).map(e=>e.value),i=a.length?Math.max(0,...a):0,s=e.items.map((e,a)=>{const s=function(e,t,o){return e.available&&null!==e.value?"limits"===t?e.position:o>0?Math.min(1,Math.max(0,e.value/o)):0:null}(e,t,i);if(null===s||s<=0)return Z;const[l,c]=function(e,t){if(t<=1)return[0,2*Math.PI];const o=Math.PI/t,r=Ox(e,t);return[r-o+.02,r+o-.02]}(a,n),d=6+86*s;return q`<path class="entity slice" data-index=${a} tabindex="0" role="img" aria-label=${e.label}
        d=${Tx(6,d,l,c)} fill=${function(e,t,o,r,n){return"bands"===r?Le(e.band.color):"shades"===r?mx(Le(n),30+70*o):px(t)}(e,a,s,o,r)}></path>`}),l=Ye(e.hass,"polar_area_aria",{names:e.items.map(e=>e.name).join(", ")});return R`<svg
      class="polar-plot"
      viewBox="${-170} ${-120} ${340} ${240}"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label=${l}
    >
      ${q`${Array.from({length:3},(e,t)=>q`<circle class="ring" r=${92*(t+1)/3}></circle>`)}`}
      <g class="polar-grow">
        <circle r=${92} fill="none" stroke="none"></circle>
        ${s}
      </g>
      ${function(e,t,o){const r=e.items.find(e=>e.available);if("shared"!==t||!r||o<=0)return q``;const n=e.items.length>1?Math.PI/e.items.length:0;return q`${Array.from({length:3},(t,a)=>{const i=92*(a+1)/3,[s,l]=Lx(i,n),c=Kt(Gt(o*(a+1)/3,r.decimals,e.hass),r.unit);return q`<text class="ring-label" x=${s+3} y=${l-2}>${c}</text>`})}`}(e,t,i)} ${function(e){const t=e.items.length,{show:o}=e.config;return o.name||o.value?q`${e.items.map((e,r)=>{const n=Ox(r,t),[a,i]=Lx(104,n),s=Math.cos(n)<-.2,l=o.name&&o.value?2:1,c=s?10:Math.abs(Math.cos(n))<=.2?4-6*(l-1):13*-(l-1);return q`<text class="slice-label ${e.available?"":"muted"}" x=${a} y=${i+c} text-anchor=${Dx(n)}>
      ${o.name?q`<tspan>${e.name}</tspan>`:Z}
      ${o.value?q`<tspan class="slice-value" x=${a} dy=${o.name?13:0}>${e.display}</tspan>`:Z}
    </text>`})}`:q``}(e)}
    </svg>`}},ow=new WeakMap;function rw(e){return!1!==e.drill_down}function nw(e){if(void 0!==e.drill_down&&"boolean"!=typeof e.drill_down)throw new Error('"drill_down" must be true or false')}function aw(e,t){ow.set(e.host,t),e.requestUpdate()}function iw(e,t){return rw(e.raw)?function(e,t){let o=e;const r=[];for(const n of t){const e=Ax(o,[n]);if(!e||e.value<=0)break;o=e,r.push(n)}return{node:o,path:r}}(t,(o=e.host,ow.get(o)??[])):{node:t,path:[]};var o}function sw(e,t,o){if(!rw(e.raw)||t.entity||t.value<=0)return;const r=()=>aw(e,t.path);return{label:Ye(e.hass,"drill_into",{label:o}),click:e=>{e.stopPropagation(),r()},keydown:e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),r())}}}function lw(e,t,o,r){if(!o.path.length)return Z;const n=o.path.slice(0,-1),a=n.length&&Ax(t,n)?.name||Ye(e.hass,"drill_top");return R`<div class="drill-bar">
    <button
      type="button"
      class="drill-back"
      aria-label=${Ye(e.hass,"drill_back",{name:a})}
      @click=${()=>aw(e,n)}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path d="M15.4 7.4 14 6l-6 6 6 6 1.4-1.4-4.6-4.6z" fill="currentColor"></path>
      </svg>
      <span>${a}</span>
    </button>
    <div class="drill-current">
      <span class="drill-name">${o.node.name}</span>
      ${r?R`<span class="drill-total">${r}</span>`:Z}
    </div>
  </div>`}const cw=a`
  .drill-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-bottom: 8px;
    min-width: 0;
  }
  .drill-back {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    min-width: 0;
    max-width: 55%;
    padding: 4px 12px 4px 6px;
    border: none;
    border-radius: 16px;
    background: color-mix(in srgb, var(--primary-color, #03a9f4) 12%, transparent);
    color: var(--primary-color, #03a9f4);
    font: inherit;
    font-size: 0.875em;
    font-weight: 500;
    cursor: pointer;
  }
  .drill-back span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .drill-back:focus-visible {
    outline: 2px solid var(--primary-color, #03a9f4);
    outline-offset: 2px;
  }
  .drill-current {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    min-width: 0;
    line-height: 1.2;
  }
  .drill-name {
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 100%;
  }
  .drill-total {
    color: var(--secondary-text-color);
    font-size: 0.875em;
  }
  .drillable {
    cursor: pointer;
    outline: none;
  }
`;function dw(e,t){const o=e.reduce((e,t)=>e+t,0);if(o<=0||t<=0)return 1/0;const r=Math.max(...e),n=Math.min(...e),a=t*t;return Math.max(a*r/(o*o),o*o/(a*n))}function uw(e,t){const o=Math.min(t,e.w/2,e.h/2);return{x:e.x+o,y:e.y+o,w:e.w-2*o,h:e.h-2*o}}const hw=["group","bands"],pw=240;function mw(e,t,o,r){const n=[],a=[],i=(e,t,o,s)=>{const l=e.children.filter(e=>e.value>0),c=function(e,t){const o=e.map(()=>({x:t.x,y:t.y,w:0,h:0})),r=e.map((e,t)=>({v:Number.isFinite(e)&&e>0?e:0,i:t})).filter(e=>e.v>0).sort((e,t)=>t.v-e.v||e.i-t.i),n=r.reduce((e,t)=>e+t.v,0);if(n<=0||t.w<=0||t.h<=0)return o;const a=t.w*t.h/n;let{x:i,y:s,w:l,h:c}=t,d=[];const u=()=>{const e=d.reduce((e,t)=>e+t.area,0);if(l>=c){const t=e/c;let r=s;for(const e of d){const n=e.area/t;o[e.i]={x:i,y:r,w:t,h:n},r+=n}i+=t,l-=t}else{const t=e/l;let r=i;for(const e of d){const n=e.area/t;o[e.i]={x:r,y:s,w:n,h:t},r+=n}s+=t,c-=t}d=[]};for(const h of r){const e=h.v*a,t=Math.min(l,c),o=d.map(e=>e.area);0===d.length||dw([...o,e],t)<=dw(o,t)||u(),d.push({area:e,i:h.i})}return d.length&&u(),o}(l.map(e=>e.value),t);l.forEach((e,t)=>{const l=c[t],d=s&&void 0===r?t:o;if(e.entity)return void a.push({node:e,rect:uw(l,1.5),series:d,rank:t});const u=uw(l,1.5),h=u.h>=44&&u.w>=56;n.push({node:e,rect:u,series:d,head:h});const p=uw(h?{...u,y:u.y+22-3,h:u.h-22+3}:u,3);i(e,p,d,!1)})};return i(e,{x:0,y:0,w:t,h:o},r??0,!0),{groups:n,leaves:a}}function fw(e){const t=new Set(e.filter(e=>e.available).map(e=>e.unit));return 1===t.size?[...t][0]:void 0}function gw(e,t,o){const r=t.items.find(e=>e.available)?.decimals??1;return Kt(Gt(e,r,t.hass),o)}const yw=new WeakMap,vw=new WeakMap;const _w=(e,t)=>e/t*100+"%";function bw(e,t){return`left:${_w(e.x,t)};top:${_w(e.y,pw)};width:${_w(e.w,t)};height:${_w(e.h,pw)}`}function xw(e,t,o,r,n){const a=e.node.entity,i=function(e,t){const o=e.node.entity;if("bands"===t)return o.band.color;const r=o.config.color;return"string"==typeof r&&r?r:pi[e.series%pi.length]}(e,r),s="group"===r&&e.node.path.length?mx(Le(i),Math.max(70,100-12*(e.rank??0))):Le(i),l=Oe(i),{w:c,h:d}=e.rect,{show:u}=t.config,h=c>=120&&d>=70&&null!==a.value&&a.value>=.25*n,p=d>=20&&c>=44,m=u.value&&d>=36;return R`<div
    class="entity tile text-${l} ${h?"big":""}"
    data-index=${e.node.index}
    tabindex="0"
    role="img"
    aria-label=${a.label}
    title=${a.label}
    style="${bw(e.rect,o)};background:${s}"
  >
    ${p&&u.name?R`<span class="tile-name">${a.name}</span>`:Z}
    ${p&&m?R`<span class="tile-value">${a.display}</span>`:Z}
  </div>`}const ww=[{name:"treemap_color_by",path:["color_by"],default:"group"},...Ix,{name:"drill_down",path:["drill_down"],default:!0}];const $w={layout:"chart",group:"totals",height:280,styles:a`
    ${cw}
    .treemap-head {
      display: flex;
      justify-content: flex-end;
      align-items: baseline;
      gap: 8px;
      min-height: 20px;
      padding-bottom: 6px;
      color: var(--secondary-text-color);
      font-size: 0.875em;
    }
    .treemap {
      position: relative;
      height: ${pw}px;
    }
    .treemap .group,
    .treemap .tile {
      position: absolute;
      box-sizing: border-box;
      border-radius: 6px;
      overflow: hidden;
    }
    .treemap .group-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 6px;
      height: ${22}px;
      padding: 3px 8px 0;
      box-sizing: border-box;
      font-size: 12px;
      white-space: nowrap;
    }
    .treemap .group-name {
      font-weight: 500;
      color: var(--primary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .treemap .group-total {
      color: var(--secondary-text-color);
    }
    .treemap .tile {
      display: flex;
      flex-direction: column;
      padding: 5px 8px;
      gap: 1px;
      cursor: pointer;
      outline: none;
      opacity: 0;
      transform: scale(0.96);
      transition:
        opacity var(--cd-duration) var(--cd-easing),
        transform var(--cd-duration) var(--cd-easing);
    }
    :host([ready]) .treemap .tile {
      opacity: 1;
      transform: none;
    }
    :host([static]) .treemap .tile {
      transition: none;
    }
    .treemap .tile:focus-visible {
      box-shadow: inset 0 0 0 2px var(--primary-text-color);
    }
    .treemap .tile.text-light {
      color: #fff;
    }
    .treemap .tile.text-dark {
      color: rgba(0, 0, 0, 0.87);
    }
    .treemap .tile.text-theme {
      color: var(--primary-text-color);
    }
    .treemap .tile-name,
    .treemap .tile-value {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      line-height: 1.25;
    }
    .treemap .tile-name {
      font-size: 13px;
      font-weight: 500;
    }
    .treemap .tile-value {
      font-size: 12px;
      opacity: 0.9;
    }
    .treemap .tile.big .tile-value {
      font-size: 22px;
      font-weight: 500;
      opacity: 1;
    }
    .treemap-message {
      display: flex;
      align-items: center;
      justify-content: center;
      height: ${pw}px;
      color: var(--secondary-text-color);
      font-size: 0.875em;
      text-align: center;
    }
    .treemap-missing {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 12px;
      padding-top: 8px;
      font-size: 0.875em;
      color: var(--secondary-text-color);
    }
    .treemap-missing .entity {
      cursor: pointer;
      border-radius: 4px;
    }
    .treemap-missing .entity:focus-visible {
      outline: 2px solid var(--primary-color);
    }
  `,thumbnail:()=>q`
    <rect x="4" y="4" width="28" height="32" rx="3" fill="var(--primary-color, #03a9f4)" />
    <rect x="34" y="4" width="26" height="17" rx="3" fill="var(--warning-color, #f59e0b)" />
    <rect x="34" y="23" width="14" height="13" rx="3" fill="var(--success-color, #43a047)" />
    <rect x="50" y="23" width="10" height="13" rx="3" fill="var(--success-color, #43a047)" opacity="0.7" />`,validate(e){if(kx(e),nw(e),void 0!==e.color_by&&!hw.includes(e.color_by))throw new Error(`"color_by" must be one of: ${hw.join(", ")}`)},editor:function(e){const t=rg("treemap",e.hass,()=>[{name:"treemap_color_by",selector:Ff(e.hass,"treemap_color_by",hw)},Hx(e.hass),{name:"drill_down",selector:{boolean:{}}}]);return R`${ug(Wx(e),"chart",t,ww,qx)} ${Rx(e)}`},disconnect:function(e){vw.get(e)?.disconnect(),vw.delete(e)},render(e){const t=function(e){const t=e.host;if(!vw.has(t)&&"function"==typeof ResizeObserver){const o=new ResizeObserver(()=>{const o=t.shadowRoot?.querySelector(".treemap"),r=o?.clientWidth??0;r>0&&Math.abs(r-(yw.get(t)??0))>=1&&(yw.set(t,r),e.requestUpdate())});o.observe(t),vw.set(t,o)}return yw.get(t)??400}(e),o=function(e){const t=$x(e.raw.group_by),o=Ye(e.hass,"treemap_other"),r=e.items.map(r=>Ex(r,t,e.hass,o));return Sx(e.items,r,"")}(e),r=iw(e,o),n=r.node,a=e.raw.color_by??"group",i=fw(e.items),s=r.path.length?o.children.filter(e=>e.value>0).findIndex(e=>e.name===r.path[0]):void 0,{groups:l,leaves:c}=mw(n,t,pw,s),d=e.items.map((e,t)=>({e:e,index:t})).filter(({e:e})=>!e.available),u=void 0!==i&&e.config.show.value&&n.value>0?gw(n.value,e,i):"",h=u&&!r.path.length?Ye(e.hass,"treemap_total",{value:u}):"",p=Ye(e.hass,"treemap_aria",{names:(n.children.length?n.children:[]).map(e=>e.name).join(", ")}),m=c.length?R`<div class="treemap" role="img" aria-label=${p}>
          ${l.map(o=>function(e,t,o,r,n){const a=Le(pi[e.series%pi.length]),i=void 0===n?"":gw(e.node.value,t,n),s=sw(t,e.node,i?`${e.node.name}, ${i}`:e.node.name);return R`<div
    class="group ${s?"drillable":""}"
    style="${bw(e.rect,o)};background:${"bands"===r?"var(--cd-track)":mx(a,14)}"
    role=${s?"button":Z}
    tabindex=${s?0:Z}
    aria-label=${s?.label??Z}
    data-path=${e.node.path.join("/")}
    @click=${s?.click}
    @keydown=${s?.keydown}
  >
    ${e.head?R`<div class="group-head">
            <span class="group-name">${e.node.name}</span>
            ${t.config.show.value&&i&&e.rect.w>=110?R`<span class="group-total">${i}</span>`:Z}
          </div>`:Z}
  </div>`}(o,e,t,a,i))}
          ${c.map(o=>xw(o,e,t,a,n.value))}
        </div>`:R`<div class="treemap-message">${Ye(e.hass,"treemap_empty")}</div>`;return R`${lw(e,o,r,u)}
    ${h?R`<div class="treemap-head"><span class="treemap-total">${h}</span></div>`:Z} ${m}
    ${d.length?R`<div class="treemap-missing">
            <span>${Ye(e.hass,"treemap_no_reading")}</span>
            ${d.map(({e:e,index:t})=>R`<span class="entity" data-index=${t} tabindex="0" aria-label=${e.label}
                  >${e.name} (${e.display})</span
                >`)}
          </div>`:Z}`}};function kw(e){return null!==e&&Number.isFinite(e)&&e>0?e:0}function Mw(e,t,o){const r=new Set,n=[t];for(;n.length;){const t=n.pop();if(t===o)return!0;r.has(t)||(r.add(t),n.push(...e.get(t)??[]))}return!1}function zw(e){const t=new Map,o=[];for(const r of e)r.from&&r.to&&r.from!==r.to&&(Mw(t,r.to,r.from)||(t.set(r.from,[...t.get(r.from)??[],r.to]),o.push(r)));return o}function Ew(e){return null!==e&&Number.isFinite(e)&&e>0?e:0}function Sw(e,t){const o=zw(e),r=function(e){const t=new Map;for(const o of e)t.set(o.from,t.get(o.from)??0),t.set(o.to,t.get(o.to)??0);for(let o=0;o<=t.size;o++){let o=!1;for(const r of e){const e=t.get(r.from)+1;e>t.get(r.to)&&(t.set(r.to,e),o=!0)}if(!o)break}return t}(o),n=new Map;for(const _ of o)n.has(_.from)||n.set(_.from,n.size),n.has(_.to)||n.set(_.to,n.size);const a=o.filter(e=>Ew(e.value)>0),i=new Map,s=e=>{let t=i.get(e);return t||(t={name:e,order:n.get(e),column:r.get(e),value:0,in:0,out:0,x:0,y:0,h:0},i.set(e,t)),t},l=a.map(e=>{const t=Ew(e.value),o=s(e.from),r=s(e.to);return o.out+=t,r.in+=t,{flow:e,value:t,source:o,target:r,width:0,y0:0,y1:0}}),c=[...i.values()].sort((e,t)=>e.order-t.order);for(const _ of c)_.value=Math.max(_.in,_.out);const d=[...new Set(c.map(e=>e.column))].sort((e,t)=>e-t);for(const _ of c)_.column=d.indexOf(_.column);const u=d.length;if(0===u)return{nodes:c,links:l,columns:u};const h=d.map((e,t)=>c.filter(e=>e.column===t)),p=e=>t.above?.(e,u)??0,m=h.map(e=>e.reduce((e,t)=>e+p(t),0)+t.gap*(e.length-1)),f=h.map(e=>e.reduce((e,t)=>e+t.value,0)),g=Math.max(0,Math.min(...h.map((e,o)=>(t.height-m[o])/f[o]))),y=t.width-t.left-t.right-t.nodeWidth;h.forEach((e,o)=>{let r=(t.height-(f[o]*g+m[o]))/2;const n=t.left+(u>1?y*o/(u-1):y/2);for(const a of e)r+=p(a),a.x=n,a.y=r,a.h=a.value*g,r+=a.h+t.gap});const v=e=>e.y+e.h/2;for(const _ of l)_.width=_.value*g;for(const _ of c){const e=l.filter(e=>e.source===_).sort((e,t)=>v(e.target)-v(t.target));let t=_.y;for(const r of e)r.y0=t+r.width/2,t+=r.width;const o=l.filter(e=>e.target===_).sort((e,t)=>v(e.source)-v(t.source));t=_.y;for(const r of o)r.y1=t+r.width/2,t+=r.width}return{nodes:c,links:l,columns:u}}function Aw(e,t){return e.length*t*.58}function jw(e,t,o){if(Aw(e,o)<=t)return e;const r=Math.floor(t/(.58*o))-1;return r>=1?`${e.slice(0,r).trimEnd()}…`:""}function Cw(e,t,o){const r=e.map((e,t)=>t).sort((t,o)=>e[t]-e[o]),n=[...e];let a=-1/0;for(const s of r)n[s]=Math.max(n[s],a+t,t/2),a=n[s];let i=1/0;for(const s of[...r].reverse())n[s]=Math.min(n[s],i-t,o-t/2),i=n[s];return n}const Nw=["percent","value","both","none"],Lw=200;const Fw=(e,t)=>(t>0?e/t*100:0)+"%";function Tw(e,t,o,r,n,a){const i=o.items[e.cell.index],s=n[e.category],l=`${Gt(100*e.share,e.share>0&&e.share<.01?1:0,o.hass)}%`,c=function(e,t,o,r,n){if("none"===o||e.h<18)return"";const a=e=>Aw(e,11)<=t-6;if("percent"===o)return a(r)?r:"";if("value"===o)return a(n)?n:"";const i=`${r} · ${n}`;return a(i)?i:a(r)?r:""}(e,t.w,a,l,i.display),d=`${i.label} (${l}, ${t.name})`;return R`<div
    class="entity segment text-${Oe(s)}"
    data-index=${e.cell.index}
    tabindex="0"
    role="img"
    aria-label=${d}
    title=${`${t.name}, ${e.cell.category}: ${i.display} (${l})`}
    style="left:${Fw(t.x,r)};width:${Fw(t.w,r)};top:${Fw(e.y,Lw)};height:${Fw(e.h,Lw)};background:${Le(s)}"
  >
    ${c?R`<span class="segment-text">${c}</span>`:Z}
  </div>`}const Ow=[{name:"marimekko_segment_labels",path:["segment_labels"],default:"percent"},...Ix];const Pw=[{name:"marimekko_group",path:["group"],default:""},{name:"marimekko_category",path:["category"],default:""},{name:"marimekko_color",path:["color"]}],Dw=[{type:"grid",name:"",schema:[{name:"marimekko_group",selector:{text:{}}},{name:"marimekko_category",selector:{text:{}}}]},{name:"marimekko_color",selector:{text:{}}}];const Uw={layout:"chart",group:"totals",height:290,styles:a`
    .mekko-wrap {
      position: relative;
    }
    .mekko {
      position: relative;
      height: ${Lw}px;
    }
    .mekko .segment {
      position: absolute;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      border-radius: 0;
      border-bottom: 1.5px solid var(--card-background-color, var(--ha-card-background, #fff));
      cursor: pointer;
      outline: none;
      opacity: 0;
      transition: opacity var(--cd-duration) var(--cd-easing);
    }
    :host([ready]) .mekko .segment {
      opacity: 1;
    }
    :host([static]) .mekko .segment {
      transition: none;
    }
    .mekko .segment:hover {
      filter: brightness(1.08);
    }
    .mekko .segment:focus-visible {
      box-shadow: inset 0 0 0 2px var(--primary-text-color);
    }
    .mekko .segment.text-light {
      color: #fff;
    }
    .mekko .segment.text-dark {
      color: rgba(0, 0, 0, 0.87);
    }
    .mekko .segment.text-theme {
      color: var(--primary-text-color);
    }
    .mekko .segment-text {
      font-size: ${11}px;
      white-space: nowrap;
      pointer-events: none;
    }
    .mekko-row {
      position: relative;
      height: 18px;
      font-size: 11px;
    }
    .mekko-row span {
      position: absolute;
      top: 0;
      overflow: hidden;
      text-align: center;
      text-overflow: ellipsis;
      white-space: nowrap;
      line-height: 18px;
    }
    .mekko-totals {
      color: var(--secondary-text-color);
    }
    .mekko-names {
      margin-top: 2px;
      color: var(--primary-text-color);
      font-size: 12px;
    }
    .mekko-legend {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 14px;
      padding-top: 10px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .mekko-key {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .mekko-key .dot {
      width: 10px;
      height: 10px;
      border-radius: 2px;
    }
    .mekko-missing {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 12px;
      padding-top: 8px;
      font-size: 0.875em;
      color: var(--secondary-text-color);
    }
    .mekko-missing .entity {
      cursor: pointer;
      border-radius: 4px;
    }
    .mekko-missing .entity:focus-visible {
      outline: 2px solid var(--primary-color);
    }
  `,thumbnail:()=>q`
    <rect x="4" y="4" width="24" height="14" fill="var(--primary-color, #03a9f4)" />
    <rect x="4" y="19" width="24" height="7" fill="var(--warning-color, #f59e0b)" />
    <rect x="4" y="27" width="24" height="9" fill="var(--success-color, #43a047)" />
    <rect x="30" y="4" width="16" height="8" fill="var(--primary-color, #03a9f4)" />
    <rect x="30" y="13" width="16" height="12" fill="var(--warning-color, #f59e0b)" />
    <rect x="30" y="26" width="16" height="10" fill="var(--success-color, #43a047)" />
    <rect x="48" y="4" width="12" height="20" fill="var(--primary-color, #03a9f4)" />
    <rect x="48" y="25" width="12" height="11" fill="var(--success-color, #43a047)" />`,validate:function(e){if(kx(e),void 0!==e.segment_labels&&!Nw.includes(e.segment_labels))throw new Error(`"segment_labels" must be one of: ${Nw.join(", ")}`);(e.entities??[]).forEach((e,t)=>{const o="object"==typeof e&&e?e.category:void 0;if(null!=o&&"string"!=typeof o)throw new Error(`Entity ${t+1}: "category" must be text, such as "Heating"`)})},editor:function(e){const t=rg("marimekko",e.hass,()=>[{name:"marimekko_segment_labels",selector:Ff(e.hass,"marimekko_segment_labels",Nw)},Hx(e.hass)]);return ug(Wx(e),"chart",t,Ow,qx)},entityFields:()=>({schema:Dw,fields:Pw}),disconnect:yc,render:function(e){const t=Math.max(120,gc(e)-32),o=function(e){const t=$x(e.raw.group_by),o=Ye(e.hass,"treemap_other"),r=t=>{const o=e.config.entities.indexOf(e.items[t].config);return o<0?1/0:o},n=e.items.map((r,n)=>{const a=r.config,i=Ex(r,t,e.hass,o),s="string"==typeof a.category&&a.category.trim()?a.category.trim():r.name;return{index:n,group:i.length?i.join(" / "):o,category:s,value:r.available?r.value:null}});return n.sort((e,t)=>r(e.index)-r(t.index)||e.index-t.index)}(e),r=function(e,t,o,r,n="none"){const a=e.filter(e=>kw(e.value)>0),i=[];for(const h of a)i.includes(h.category)||i.push(h.category);const s=[];for(const h of a){let e=s.find(e=>e.name===h.group);e||(e={name:h.group,cells:[],total:0},s.push(e)),e.cells.push(h),e.total+=kw(h.value)}if("none"!==n){const e=new Map(s.map((e,t)=>[e,t])),t="ascending"===n?1:-1;s.sort((o,r)=>t*(o.total-r.total)||e.get(o)-e.get(r))}const l=s.reduce((e,t)=>e+t.total,0),c=Math.max(0,t-r*Math.max(0,s.length-1));let d=0;const u=s.map(e=>{const t=l>0?e.total/l:0,n=t*c,a=e=>i.indexOf(e.category),s=e.cells.map((e,t)=>({c:e,i:t})).sort((e,t)=>a(e.c)-a(t.c)||e.i-t.i).map(({c:e})=>e);let u=o;const h=s.map(t=>{const r=kw(t.value),n=r/e.total,i=n*o;return u-=i,{cell:t,value:r,share:n,category:a(t),y:u,h:i}}),p={name:e.name,total:e.total,share:t,x:d,w:n,segments:h};return d+=n+r,p});return{columns:u,categories:i,total:l}}(o,t,Lw,3,e.config.sort),n=e.raw.segment_labels??"percent",{show:a}=e.config,i=fw(e.items),s=e.items.map((e,t)=>({e:e,index:t})).filter(({e:e})=>!e.available),l=s.length?R`<div class="mekko-missing">
        <span>${Ye(e.hass,"treemap_no_reading")}</span>
        ${s.map(({e:e,index:t})=>R`<span class="entity" data-index=${t} tabindex="0" aria-label=${e.label}
              >${e.name} (${e.display})</span
            >`)}
      </div>`:Z;if(!r.columns.length)return R`<div class="chart-message">${Ye(e.hass,"treemap_empty")}</div>
      ${l}`;const c=function(e,t){return e.categories.map((o,r)=>{for(const n of e.columns)for(const e of n.segments){const r=e.cell.category===o?t(e.cell.index):void 0;if(r)return r}return pi[r%pi.length]})}(r,t=>{const o=e.items[t].config.color;return"string"==typeof o&&o?o:void 0}),d=t=>void 0===i?"":gw(t.total,e,i),u=r.columns.map(e=>d(e)?`${e.name} ${d(e)}`:e.name).join(", "),h=Ye(e.hass,"marimekko_aria",{columns:u}),p=a.value&&void 0!==i;return R`<div class="mekko-wrap">
    ${p?R`<div class="mekko-row mekko-totals" aria-hidden="true">
            ${r.columns.map(e=>((e,t)=>Aw(e,11)<=t.w+3)(d(e),e)?R`<span style="left:${Fw(e.x,t)};width:${Fw(e.w,t)}">${d(e)}</span>`:Z)}
          </div>`:Z}
    <div class="mekko" role="img" aria-label=${h}>
      ${r.columns.map(o=>o.segments.map(r=>Tw(r,o,e,t,c,n)))}
    </div>
    ${a.name?R`<div class="mekko-row mekko-names" aria-hidden="true">
            ${r.columns.map(e=>e.w>=14?R`<span style="left:${Fw(e.x,t)};width:${Fw(e.w,t)}" title=${e.name}
                    >${e.name}</span
                  >`:Z)}
          </div>`:Z}
    ${r.categories.length>1?R`<div class="mekko-legend" aria-hidden="true">
            ${r.categories.map((e,t)=>R`<span class="mekko-key"
                  ><span class="dot" style="background:${Le(c[t])}"></span>${e}</span
                >`)}
          </div>`:Z}
    ${l}
  </div>`}},Iw=["full","half"],Hw=["group","bands"],Ww=240;function Rw(e){return Math.max(45,100-20*(e-1))}function qw(e){const t=$x(e.raw.group_by),o=Ye(e.hass,"hierarchy_other"),r=e.items.map(r=>Ex(r,t,e.hass,o));return Sx(e.items,r,Ye(e.hass,"hierarchy_total"))}function Bw(e){const t=new Set(e.filter(e=>e.available).map(e=>e.unit));return 1===t.size?[...t][0]:void 0}function Zw(e,t){const o=new Map,r=new Map;let n=0;for(const{node:a,level:i}of e){if(0===i)continue;const e=a.entity?a.entity.config.color:void 0;let s;s=1===i?"string"==typeof e&&e?e:pi[n++%pi.length]:r.get(a)??"grey";for(const t of a.children)r.set(t,s);if("bands"===t){o.set(a,a.entity?{fill:Le(a.entity.band.color),text:Oe(a.entity.band.color)}:{fill:"var(--cd-track)",text:"theme"});continue}const l=Rw(i);o.set(a,{fill:mx(Le(s),l),text:l>=100?Oe(s):"theme"})}return o}function Vw(e,t,o){const r=t.items.find(e=>e.available)?.decimals??1;return Kt(Gt(e,r,t.hass),o)}function Gw(e,t,o){return e.entity?e.entity.label:void 0===o?e.name:`${e.name}, ${Vw(e.value,t,o)}`}function Yw(e){const t=e.items.map((e,t)=>({e:e,index:t})).filter(({e:e})=>!e.available);return t.length?R`<div class="hierarchy-missing">
    <span>${Ye(e.hass,"hierarchy_no_reading")}</span>
    ${t.map(({e:e,index:t})=>R`<span class="entity" data-index=${t} tabindex="0" aria-label=${e.label}
          >${e.name} (${e.display})</span
        >`)}
  </div>`:Z}const Xw=[{name:"hierarchy_color_by",path:["color_by"],default:"group"},...Ix,{name:"drill_down",path:["drill_down"],default:!0}],Kw=[{name:"sunburst_shape",path:["shape"],default:"full"},...Xw];function Jw(e,t){if(kx(e),nw(e),void 0!==e.color_by&&!Hw.includes(e.color_by))throw new Error(`"color_by" must be one of: ${Hw.join(", ")}`);if(t&&void 0!==e.shape&&!Iw.includes(e.shape))throw new Error(`"shape" must be one of: ${Iw.join(", ")}`)}function Qw(e,t,o=t){if(t.value<=0)return R`<div class="hierarchy-message">${Ye(e.hass,"hierarchy_empty")}</div>`;const r=e.raw.shape??"full",n=e.raw.color_by??"group",a=Bw(e.items),i=Cx(t),s=Zw(Cx(o),n),l=function(e,t){const o=72/Math.max(1,t);return{start:"half"===e?-Math.PI/2:0,sweep:"half"===e?Math.PI:2*Math.PI,radii:e=>[40+(e-1)*o,40+e*o],viewBox:"half"===e?"-116 -116 232 124":"-116 -116 232 232"}}(r,jx(t)),c=i.filter(e=>e.level>0).map(t=>{const[o,r]=l.radii(t.level),n=Tx(o,r,l.start+t.x0*l.sweep,l.start+t.x1*l.sweep),i=Gw(t.node,e,a),c=s.get(t.node).fill;return t.node.entity?q`<path class="entity arc leaf" data-index=${t.node.index} tabindex="0" role="img"
            aria-label=${i} d=${n} fill=${c}><title>${i}</title></path>`:function(e,t,o,r,n){const a=sw(e,t,o);return q`<path
    class="arc group ${a?"drillable":""}"
    data-path=${t.path.join("/")}
    role=${a?"button":Z}
    tabindex=${a?0:Z}
    aria-label=${a?.label??o}
    d=${r}
    fill=${n}
    @click=${a?.click}
    @keydown=${a?.keydown}
  ><title>${o}</title></path>`}(e,t.node,i,n,c)}),d=void 0!==a&&e.config.show.value?Vw(t.value,e,a):"",u=t.children.filter(e=>e.value>0).map(e=>e.name);return R`<div class="sunburst-wrap ${r}">
    <svg
      class="sunburst"
      viewBox=${l.viewBox}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label=${Ye(e.hass,"sunburst_aria",{names:u.join(", ")})}
    >
      <g class="sunburst-grow">${c}</g>
    </svg>
    <div class="sunburst-centre">${d?R`<span class="centre-value">${d}</span>`:Z}</div>
  </div>`}function e$(e,t,o=t){const r=e.raw.color_by??"group",n=Bw(e.items),a=Zw(Cx(o),r),i=t.children.filter(e=>e.value>0);return R`<div class="hierarchy-legend">
    ${i.map(t=>{const o=R`<span class="swatch" style="background:${a.get(t)?.fill}"></span>`,r=e.config.show.value&&void 0!==n?R`<span class="legend-value">${Vw(t.value,e,n)}</span>`:Z;return t.entity?R`<span class="entity legend-item" data-index=${t.index} tabindex="0" aria-label=${t.entity.label}
            >${o}${t.name} ${r}</span
          >`:function(e,t,o,r,n){const a=sw(e,t,Gw(t,e,n));return R`<span
    class="legend-item ${a?"drillable":""}"
    data-path=${t.path.join("/")}
    role=${a?"button":Z}
    tabindex=${a?0:Z}
    aria-label=${a?.label??Z}
    @click=${a?.click}
    @keydown=${a?.keydown}
    >${o}${t.name} ${r}</span
  >`}(e,t,o,r,n)})}
  </div>`}function t$(e,t,o=t){if(t.value<=0)return R`<div class="hierarchy-message">${Ye(e.hass,"hierarchy_empty")}</div>`;const r=e.raw.color_by??"group",n=Bw(e.items),a=Cx(t),i=Zw(Cx(o),r),s=jx(t)+1,{show:l}=e.config,c=t.children.filter(e=>e.value>0).map(e=>e.name);return R`<div
    class="icicle"
    role="img"
    aria-label=${Ye(e.hass,"icicle_aria",{names:c.join(", ")})}
  >
    ${a.map(t=>{const o=(t.x1-t.x0)*Ww,r=`left:${t.level/s*100}%;width:${100/s}%;top:${100*t.x0}%;height:${100*(t.x1-t.x0)}%`,a=Gw(t.node,e,n),c=0===t.level?void 0:i.get(t.node),d=t.node.entity?t.node.entity.display:void 0!==n?Vw(t.node.value,e,n):"",u=R`<div class="cell-fill" style=${c?`background:${c.fill}`:""}>
        ${o>=18&&(l.name||0===t.level)?R`<span class="cell-name">${t.node.name}</span>`:Z}
        ${o>=34&&l.value&&d?R`<span class="cell-value">${d}</span>`:Z}
      </div>`,h=`cell level-${Math.min(t.level,1)} text-${c?.text??"root"}`;return t.node.entity?R`<div
            class="entity ${h} leaf"
            data-index=${t.node.index}
            tabindex="0"
            role="img"
            aria-label=${a}
            title=${a}
            style=${r}
          >
            ${u}
          </div>`:function(e,t,o,r,n,a){const i=o.includes("text-root")?void 0:sw(e,t,r);return R`<div
    class="${o} group ${i?"drillable":""}"
    data-path=${t.path.join("/")}
    title=${r}
    style=${n}
    role=${i?"button":Z}
    tabindex=${i?0:Z}
    aria-label=${i?.label??Z}
    @click=${i?.click}
    @keydown=${i?.keydown}
  >
    ${a}
  </div>`}(e,t.node,h,a,r,u)})}
  </div>`}const o$=a`
  ${cw}
  .hierarchy-message {
    display: flex;
    align-items: center;
    justify-content: center;
    height: ${Ww}px;
    color: var(--secondary-text-color);
    font-size: 0.875em;
    text-align: center;
  }
  .hierarchy-missing,
  .hierarchy-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    padding-top: 8px;
    font-size: 0.875em;
    color: var(--secondary-text-color);
  }
  .hierarchy-legend {
    justify-content: center;
  }
  .hierarchy-legend .legend-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .hierarchy-legend .legend-value {
    color: var(--primary-text-color);
    font-weight: 500;
  }
  .hierarchy-legend .swatch {
    width: 10px;
    height: 10px;
    border-radius: 50%;
  }
  .hierarchy-missing .entity,
  .hierarchy-legend .entity {
    cursor: pointer;
    border-radius: 4px;
  }
  .hierarchy-missing .entity:focus-visible,
  .hierarchy-legend .entity:focus-visible {
    outline: 2px solid var(--primary-color);
  }
`,r$={layout:"chart",group:"totals",height:290,styles:a`
    ${o$}
    .sunburst-wrap {
      position: relative;
      height: ${Ww}px;
    }
    .sunburst-wrap.half {
      height: ${144}px;
    }
    .sunburst {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    .sunburst .arc {
      stroke: var(--card-background-color, #fff);
      stroke-width: 1.5;
      stroke-linejoin: round;
    }
    .sunburst .arc.leaf {
      cursor: pointer;
      outline: none;
    }
    .sunburst .arc.leaf:focus-visible {
      stroke: var(--primary-text-color);
      stroke-width: 2.5;
    }
    .sunburst-grow {
      transform: scale(0.6) rotate(-30deg);
      opacity: 0;
      transition:
        transform var(--cd-duration) var(--cd-easing),
        opacity var(--cd-duration) var(--cd-easing);
    }
    :host([ready]) .sunburst-grow {
      transform: none;
      opacity: 1;
    }
    :host([static]) .sunburst-grow {
      transition: none;
    }
    .sunburst-centre {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      max-width: 72px;
      text-align: center;
      line-height: 1.2;
      pointer-events: none;
    }
    .sunburst-wrap.half .sunburst-centre {
      top: auto;
      bottom: 4px;
      transform: translateX(-50%);
    }
    .sunburst-centre > * {
      pointer-events: auto;
    }
    .centre-value {
      font-size: 1.15em;
      font-weight: 500;
      /* A long total ("339.4 kWh") wraps its unit under the number rather than over the rings. */
      overflow-wrap: normal;
    }
  `,thumbnail:()=>q`
    <circle cx="32" cy="20" r="7" fill="none" />
    <path d="M32 9 A11 11 0 0 1 42 25 L37 22 A6 6 0 0 0 32 14 Z" fill="var(--primary-color, #03a9f4)" />
    <path d="M42 25 A11 11 0 0 1 21 23 L26 21 A6 6 0 0 0 37 22 Z" fill="var(--warning-color, #f59e0b)" />
    <path d="M21 23 A11 11 0 0 1 32 9 L32 14 A6 6 0 0 0 26 21 Z" fill="var(--success-color, #43a047)" />
    <path d="M32 3 A17 17 0 0 1 48 26 L42 25 A11 11 0 0 0 32 9 Z" fill="var(--primary-color, #03a9f4)" opacity="0.6" />
    <path d="M48 26 A17 17 0 0 1 32 37 L32 31 A11 11 0 0 0 42 25 Z" fill="var(--warning-color, #f59e0b)" opacity="0.6" />`,validate:e=>Jw(e,!0),editor:function(e){const t=rg("sunburst",e.hass,()=>[{type:"grid",name:"",schema:[{name:"sunburst_shape",selector:Ff(e.hass,"sunburst_shape",Iw)},{name:"hierarchy_color_by",selector:Ff(e.hass,"hierarchy_color_by",Hw)}]},Hx(e.hass),{name:"drill_down",selector:{boolean:{}}}]);return R`${ug(Wx(e),"chart",t,Kw,qx)}
  ${Rx(e)}`},render(e){const t=qw(e),o=iw(e,t);return R`${lw(e,t,o,"")} ${Qw(e,o.node,t)}
    ${o.node.value>0?e$(e,o.node,t):Z} ${Yw(e)}`}},n$={layout:"chart",group:"totals",height:280,styles:a`
    ${o$}
    .icicle {
      position: relative;
      height: ${Ww}px;
    }
    .icicle .cell {
      position: absolute;
      box-sizing: border-box;
      padding: 1.5px;
    }
    .icicle .cell-fill {
      box-sizing: border-box;
      width: 100%;
      height: 100%;
      border-radius: 5px;
      padding: 3px 8px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      line-height: 1.25;
      opacity: 0;
      transform: translateX(-8px);
      transition:
        opacity var(--cd-duration) var(--cd-easing),
        transform var(--cd-duration) var(--cd-easing);
    }
    :host([ready]) .icicle .cell-fill {
      opacity: 1;
      transform: none;
    }
    :host([static]) .icicle .cell-fill {
      transition: none;
    }
    .icicle .text-root .cell-fill {
      background: color-mix(in srgb, var(--primary-text-color, #212121) 78%, var(--card-background-color, #fff));
      color: var(--card-background-color, #fff);
    }
    .icicle .text-light {
      color: #fff;
    }
    .icicle .text-dark {
      color: rgba(0, 0, 0, 0.87);
    }
    .icicle .text-theme {
      color: var(--primary-text-color);
    }
    .icicle .cell-name,
    .icicle .cell-value {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .icicle .cell-name {
      font-size: 13px;
      font-weight: 500;
    }
    .icicle .cell-value {
      font-size: 12px;
      opacity: 0.9;
    }
    .icicle .leaf {
      cursor: pointer;
      outline: none;
    }
    .icicle .leaf:focus-visible .cell-fill {
      box-shadow: inset 0 0 0 2px var(--primary-text-color);
    }
  `,thumbnail:()=>q`
    <rect x="4" y="4" width="16" height="32" rx="2" fill="var(--primary-text-color, #212121)" opacity="0.75" />
    <rect x="22" y="4" width="17" height="19" rx="2" fill="var(--primary-color, #03a9f4)" />
    <rect x="22" y="25" width="17" height="11" rx="2" fill="var(--warning-color, #f59e0b)" />
    <rect x="41" y="4" width="19" height="11" rx="2" fill="var(--primary-color, #03a9f4)" opacity="0.7" />
    <rect x="41" y="17" width="19" height="6" rx="2" fill="var(--primary-color, #03a9f4)" opacity="0.7" />
    <rect x="41" y="25" width="19" height="11" rx="2" fill="var(--warning-color, #f59e0b)" opacity="0.7" />`,validate:e=>Jw(e,!1),editor:function(e){const t=rg("icicle",e.hass,()=>[{name:"hierarchy_color_by",selector:Ff(e.hass,"hierarchy_color_by",Hw)},Hx(e.hass),{name:"drill_down",selector:{boolean:{}}}]);return R`${ug(Wx(e),"chart",t,Xw,qx)} ${Rx(e)}`},render(e){const t=qw(e),o=iw(e,t);return R`${lw(e,t,o,"")} ${t$(e,o.node,t)} ${Yw(e)}`}};function a$(e,t,o=5){if(!Number.isFinite(e)||!Number.isFinite(t))return[];e>t&&([e,t]=[t,e]),e===t&&(e-=.5,t+=.5);const r=function(e,t=5){if(!Number.isFinite(e)||e<=0||t<1)return 1;const o=e/t,r=10**Math.floor(Math.log10(o)),n=o/r;return(n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10)*r}(t-e,o),n=Math.floor(e/r+1e-9)*r,a=Math.ceil(t/r-1e-9)*r,i=[];for(let s=0,l=n;l<=a+r/2&&s<100;s++,l=n+s*r)i.push(Number(l.toPrecision(12)));return i}function i$(e){let t=1/0,o=-1/0;for(const r of e)"number"==typeof r&&Number.isFinite(r)&&(r<t&&(t=r),r>o&&(o=r));return t===1/0?void 0:[t,o]}function s$([e,t]){return[Math.min(0,e),Math.max(0,t)]}function l$(e,t){let o=null;for(const r of e){if(r.t>t)break;o=r.v}return o}const c$=["grouped","stacked","percent"],d$=["series","bands"],u$=pi;function h$(e,t){if("grouped"!==t)return 36;const o=Math.max(1,e.segments.length);return 12*o+3*(o-1)+16}function p$(e){return"string"==typeof e&&""!==e.trim()?e.trim():"number"==typeof e?String(e):void 0}function m$(e,t){return`${Gt(100*Math.abs(e),0,t)} %`}const f$=e=>`${(100*e).toFixed(3)}%`;const g$=[{name:"mode",path:["mode"],default:"grouped"},{name:"bars_color_by",path:["color_by"],default:"series"}];const y$=[{name:"bar_group",path:["group"]},{name:"bar_series",path:["series"]},{name:"bar_color",path:["color"]}];const v$={layout:"chart",group:"compare",height:200,styles:a`
    .bars {
      padding: 4px 0;
    }
    .bar-rows {
      position: relative;
      transition: height var(--cd-duration) var(--cd-easing);
    }
    .bar-row {
      position: absolute;
      left: 0;
      right: 0;
      top: 0;
      display: flex;
      align-items: center;
      transition: transform var(--cd-duration) var(--cd-easing);
    }
    .row-name {
      flex: none;
      width: var(--name-w);
      padding-right: 8px;
      box-sizing: border-box;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 0.875em;
    }
    .row-plot {
      position: relative;
      flex: 1;
      min-width: 0;
      align-self: stretch;
      margin: 0 var(--value-w) 0 var(--neg-w);
    }
    .bars .zero {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 1px;
      background: var(--divider-color, rgba(127, 127, 127, 0.3));
    }
    .bar-seg {
      position: absolute;
      box-sizing: border-box;
      border-radius: 4px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      transform-origin: left center;
      transition:
        left var(--cd-duration) var(--cd-easing),
        width var(--cd-duration) var(--cd-easing),
        transform var(--cd-duration) var(--cd-easing);
    }
    .bar-seg.negative {
      transform-origin: right center;
    }
    .mode-stacked .bar-seg,
    .mode-percent .bar-seg {
      border-radius: 2px;
      border-right: 1px solid var(--card-background-color, #fff);
    }
    :host(:not([ready])) .bar-seg {
      transform: scaleX(0);
    }
    .bar-seg:focus-visible {
      outline: 2px solid var(--primary-text-color);
      outline-offset: 1px;
    }
    .seg-text {
      font-size: 11px;
      line-height: 1;
      white-space: nowrap;
      color: #fff;
      pointer-events: none;
    }
    .seg-text.dark {
      color: rgba(0, 0, 0, 0.8);
    }
    .seg-text.theme {
      color: var(--primary-text-color);
    }
    .bar-value {
      position: absolute;
      display: flex;
      align-items: center;
      padding: 0 4px;
      font-size: 11px;
      line-height: 1;
      white-space: nowrap;
      color: var(--primary-text-color);
      transition:
        left var(--cd-duration) var(--cd-easing),
        right var(--cd-duration) var(--cd-easing);
    }
    .bar-value.unavailable {
      color: var(--secondary-text-color);
    }
    .bar-value.total {
      font-size: 12px;
      font-weight: 500;
    }
    :host([static]) .bar-row,
    :host([static]) .bar-rows,
    :host([static]) .bar-value {
      transition: none;
    }
    .bar-legend {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 16px;
      padding-top: 8px;
      font-size: 0.875em;
      color: var(--secondary-text-color);
    }
    .bar-legend-item {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .bar-legend .swatch {
      width: 10px;
      height: 10px;
      border-radius: 50%;
    }
  `,thumbnail:()=>q`
    <rect x="4" y="6" width="40" height="5" rx="2" fill="var(--primary-color, #03a9f4)" />
    <rect x="4" y="12" width="30" height="5" rx="2" fill="var(--warning-color, #f59e0b)" />
    <rect x="4" y="23" width="22" height="5" rx="2" fill="var(--primary-color, #03a9f4)" />
    <rect x="4" y="29" width="34" height="5" rx="2" fill="var(--warning-color, #f59e0b)" />
    <line x1="4" y1="3" x2="4" y2="37" stroke="var(--secondary-text-color, #727272)" stroke-width="1" />`,validate:function(e){if(void 0!==e.mode&&!c$.includes(e.mode))throw new Error(`"mode" must be one of: ${c$.join(", ")}`);if(void 0!==e.color_by&&!d$.includes(e.color_by))throw new Error(`"color_by" must be one of: ${d$.join(", ")}`);(e.entities??[]).forEach((e,t)=>{if("object"==typeof e&&null!==e)for(const o of["group","series"]){const r=e[o];if(null!=r&&"string"!=typeof r&&"number"!=typeof r)throw new Error(`Entity ${t+1}: "${o}" must be text`)}})},editor:function(e){const t=rg("grouped_bars",e.hass,()=>[{type:"grid",name:"",schema:[{name:"mode",selector:Ff(e.hass,"mode",c$)},{name:"bars_color_by",selector:Ff(e.hass,"bars_color_by",d$)}]}]);return ug(e,"chart",t,g$)},entityFields:e=>({schema:rg("grouped_bars_entity",e,()=>[{type:"grid",name:"",schema:[{name:"bar_group",selector:{text:{}}},{name:"bar_series",selector:{text:{}}}]},{name:"bar_color",selector:{text:{}}}]),fields:y$}),render:function(e){const{hass:t}=e,o=e.raw.mode??"grouped",r="bands"===e.raw.color_by,n=function(e,t,o="none"){const r=new Map,n=[];for(const l of e){let e=r.get(l.group);e||(e={key:l.group,label:l.group,segments:[],total:null},r.set(l.group,e)),n.includes(l.series)||n.push(l.series);const t=e.segments.length;e.segments.push({index:l.index,series:l.series,value:l.value,from:0,to:0,slot:t}),null!==l.value&&(e.total=(e.total??0)+l.value)}const a=[...r.values()];for(const l of a){const e=l.segments.reduce((e,t)=>e+Math.abs(t.value??0),0);let o=0,r=0;for(const n of l.segments){if(null===n.value)continue;const a="percent"===t?0===e?0:n.value/e:n.value;"grouped"===t?n.to=a:a>=0?(n.from=o,n.to=o+=a):(n.from=r,n.to=r+=a)}}const i=a.flatMap(e=>e.segments.flatMap(e=>null===e.value?[]:[e.from,e.to])),s=s$(i$(i)??[0,1]);if(s[0]===s[1]&&(s[1]=1),"none"!==o){const e="ascending"===o?1:-1;a.sort((t,o)=>null===t.total!=(null===o.total)?null===t.total?1:-1:((t.total??0)-(o.total??0))*e)}return{rows:a,domain:s,series:n}}(function(e){return function(e){const t=e.config.entities;return e.items.map((e,o)=>({e:e,index:o,at:t.indexOf(e.config)})).sort((e,t)=>(-1===e.at?1/0:e.at)-(-1===t.at?1/0:t.at)||e.index-t.index)}(e).map(({e:e,index:t})=>{const o=e.config;return{index:t,group:p$(o.group)??`\0${t}`,series:p$(o.series)??"",value:e.available?e.value:null}})}(e),o,e.config.sort),[a,i]=n.domain,s=e=>(e-a)/(i-a),l=s(0),c=t=>{const o=e.items[t.index],a=o.config.color;return r?o.band.color:"string"==typeof a&&a?a:u$[n.series.indexOf(t.series)%u$.length]},{show:d}=e.config,u=!r&&n.series.some(e=>""!==e)&&!1!==e.raw.show?.legend,h=e.items.map(e=>e.display.length),p=d.value&&"percent"!==o?Math.min(12,Math.max(4,...h)):0,m=p?Math.round(6.5*p+8):4,f=Math.max(0,...n.rows.map(t=>(t.label.startsWith("\0")?e.items[t.segments[0].index].name:t.label).length));let g=0;const y=n.rows.map(e=>{const t=g;return g+=h$(e,o),{row:e,top:t}}),v=Ye(t,"grouped_bars_aria",{names:e.items.map(e=>e.name).join(", ")}),_=a<0;return R`<div
    class="bars mode-${o}"
    role="img"
    aria-label=${v}
    style="--name-w:${d.name?`min(35%, calc(${f}ch + 16px))`:"0px"};--value-w:${m}px;--neg-w:${_?m:0}px"
  >
    <div class="bar-rows" style="height:${g}px">
      ${Me(y,e=>e.row.key,({row:r,top:n})=>R`<div class="bar-row" style="transform:translateY(${n}px);height:${h$(r,o)}px">
            ${d.name?R`<div class="row-name">
                    ${r.label.startsWith("\0")?e.items[r.segments[0].index].name:r.label}
                  </div>`:Z}
            <div class="row-plot">
              <div class="zero" style="left:${f$(l)}"></div>
              ${r.segments.map(r=>(r=>{const n=e.items[r.index],a=c(r),i=s(Math.min(r.from,r.to)),u=Math.abs(s(r.to)-s(r.from)),h="grouped"===o?8+15*r.slot:8,p="grouped"===o?12:20,m=r.to<r.from||"grouped"===o&&r.to<0,f="percent"===o&&n.available?r.to-r.from:0,g="percent"===o&&d.value&&Math.abs(f)>=.12;return R`<div
        class="entity bar-seg ${m?"negative":""} ${n.available?"":"unavailable"}"
        data-index=${r.index}
        tabindex="0"
        role="button"
        aria-label=${"percent"===o&&n.available?`${n.label} (${m$(f,t)})`:n.label}
        style="left:${f$(i)};width:${f$(u)};top:${h}px;height:${p}px;background:${Le(a)}"
      >
        ${g?R`<span class="seg-text ${Oe(a)}" aria-hidden="true">${m$(f,t)}</span>`:Z}
      </div>
      ${"grouped"===o&&d.value?R`<span
              class="bar-value ${n.available?"":"unavailable"} ${m?"left":""}"
              style="${m?"right":"left"}:${f$(m?1-s(r.to):n.available?s(r.to):l)};top:${h}px;height:${p}px"
              aria-hidden="true"
              >${n.display}</span
            >`:Z}`})(r))} ${(r=>{if("stacked"!==o||!d.value)return Z;const n=e.items[r.segments[0].index],a=r.segments.filter(e=>null!==e.value).map(e=>e.to),i=Math.max(0,...a),l=Math.min(0,...a),c=0===i&&l<0,u=null===r.total?n.display:Kt(Gt(r.total,n.decimals,t),n.unit);return R`<span
      class="bar-value total ${null===r.total?"unavailable":""} ${c?"left":""}"
      style="${c?"right":"left"}:${f$(c?1-s(l):s(i))};top:${8}px;height:${20}px"
      aria-hidden="true"
      >${u}</span
    >`})(r)}
            </div>
          </div>`)}
    </div>
    ${u?R`<div class="bar-legend">
            ${n.series.filter(e=>""!==e).map(e=>{const t=function(e,t){for(const o of e.rows)for(const e of o.segments)if(e.series===t)return e;return}(n,e);return R`<span class="bar-legend-item"
                  ><span class="swatch" style="background:${Le(t?c(t):"grey")}"></span
                  >${e}</span
                >`})}
          </div>`:Z}
  </div>`}};function _$(e,t,o,r=""){const n=Ee(e.config);return R`<div
    class="entity ${r} ${n?"interactive":""} ${e.available?"":"unavailable"}"
    data-index=${t}
    role="meter"
    aria-valuenow=${e.available?String(e.value):Z}
    aria-valuemin=${e.min}
    aria-valuemax=${e.max}
    aria-label=${e.label}
    tabindex=${n?0:Z}
    style=${function(e){const t=Le(e.band.color);return`--start:${e.span[0]};--end:${e.span[1]};--pos:${e.position};--target:${e.targetPosition??0};--c-start:${t}`}(e)}
  >
    ${o}
  </div>`}const b$=a`
  .compare .entity.interactive {
    cursor: pointer;
  }
  .compare .entity:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
    border-radius: 4px;
  }
  .compare .name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    min-width: 0;
  }
  .compare .value {
    font-weight: 500;
    white-space: nowrap;
  }
  .compare .entity.unavailable .value {
    color: var(--secondary-text-color);
    font-weight: 400;
    font-size: 0.875em;
    white-space: normal;
  }
  .compare .sub {
    color: var(--secondary-text-color);
    font-size: 0.8em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`,x$=["shades","colours"];function w$(e,t,o,r){const{show:n}=o.config,a=function(e){const t=[];return e.bands.forEach((o,r)=>{const n=e.bands[r+1],a=Number.isFinite(o.from)?dp(o.from,e.min,e.max):0,i=n?dp(n.from,e.min,e.max):1;i<=a||t.push({from:t.length?a:0,to:i,color:o.color,level:0})}),t.forEach((e,t)=>e.level=t),t}(e),i=n.target?function(e,t){if(null!==e.target)return Ye(t,"compare_target",{target:Kt(Gt(e.target,e.decimals,t),e.unit)})}(e,o.hass):void 0,s=n.value||!e.available,l=R`
    ${n.name?R`<div class="label">
            <span class="name">${e.name}</span>${i?R`<span class="sub">${i}</span>`:Z}
          </div>`:Z}
    <div class="track">
      ${a.map(e=>R`<div
            class="range"
            style="left:${100*e.from}%;width:${100*(e.to-e.from)}%;background:${function(e,t,o){return"colours"===o?`color-mix(in srgb, ${Le(e.color)} 22%, transparent)`:`color-mix(in srgb, var(--primary-text-color, #212121) ${t<=1?8:6+Math.round(e.level/(t-1)*12)}%, transparent)`}(e,a.length,r)}"
          ></div>`)}
      ${e.available?R`<div class="fill"></div>`:Z}
      ${n.target&&e.available&&null!==e.targetPosition?R`<div class="target"></div>`:Z}
    </div>
    ${s?R`<span class="value">${e.display}</span>`:R`<span></span>`}
  `;return _$(e,t,l,"bullet-row")}const $$={layout:"chart",group:"compare",height:120,styles:a`
    ${b$}
    .style-bullet .bullets {
      display: grid;
      grid-template-columns: minmax(0, auto) minmax(96px, 1fr) fit-content(8em);
      column-gap: 12px;
    }
    .style-bullet .bullets.no-name {
      grid-template-columns: minmax(96px, 1fr) fit-content(8em);
    }
    .style-bullet .bullet-row {
      display: grid;
      grid-column: 1 / -1;
      grid-template-columns: subgrid;
      align-items: center;
      padding: 6px 0;
    }
    .style-bullet .label {
      display: flex;
      flex-direction: column;
      min-width: 0;
      max-width: 14em;
    }
    .style-bullet .track {
      position: relative;
      height: 28px;
      border-radius: 6px;
      overflow: hidden;
      background: var(--cd-track);
    }
    .style-bullet .range {
      position: absolute;
      top: 0;
      bottom: 0;
    }
    .style-bullet .fill {
      position: absolute;
      top: 30%;
      bottom: 30%;
      left: calc(var(--start) * 100%);
      width: calc((var(--end) - var(--start)) * 100%);
      border-radius: 4px;
      background: var(--c-start);
      background-image: linear-gradient(90deg, var(--c-start), color-mix(in srgb, var(--c-start) 80%, #fff));
      transition:
        left var(--cd-duration) var(--cd-easing),
        width var(--cd-duration) var(--cd-easing);
    }
    .style-bullet .target {
      position: absolute;
      top: 3px;
      bottom: 3px;
      width: 3px;
      border-radius: 2px;
      left: calc(var(--target) * (100% - 3px));
      background: var(--primary-text-color);
      transition: left var(--cd-duration) var(--cd-easing);
    }
    .style-bullet .value {
      text-align: right;
      min-width: calc(var(--cd-value-ch, 4) * 0.62em);
    }
  `,thumbnail:()=>q`
    <rect x="4" y="8" width="56" height="10" rx="2" fill="var(--primary-text-color, #212121)" opacity="0.08" />
    <rect x="4" y="8" width="30" height="10" rx="2" fill="var(--primary-text-color, #212121)" opacity="0.12" />
    <rect x="4" y="11" width="38" height="4" rx="2" fill="var(--primary-color, #03a9f4)" />
    <rect x="46" y="6" width="2" height="14" rx="1" fill="var(--primary-text-color, #212121)" />
    <rect x="4" y="24" width="56" height="10" rx="2" fill="var(--primary-text-color, #212121)" opacity="0.08" />
    <rect x="4" y="24" width="24" height="10" rx="2" fill="var(--primary-text-color, #212121)" opacity="0.12" />
    <rect x="4" y="27" width="48" height="4" rx="2" fill="var(--warning-color, #f59e0b)" />
    <rect x="40" y="22" width="2" height="14" rx="1" fill="var(--primary-text-color, #212121)" />`,validate(e){if(void 0!==e.ranges&&!x$.includes(e.ranges))throw new Error(`"ranges" must be one of: ${x$.join(", ")}`)},editor(e){const t=rg("bullet",e.hass,()=>[{name:"ranges",selector:Ff(e.hass,"ranges",x$)}]);return ug(e,"chart",t,[{name:"ranges",path:["ranges"],default:"shades"}])},render(e){const t=e.raw.ranges??"shades",o=Ye(e.hass,"chart_aria",{style:Ye(e.hass,"editor_style_bullet"),names:e.items.map(e=>e.name).join(", ")});return R`<div class="compare bullets ${e.config.show.name?"":"no-name"}" role="group" aria-label=${o}>
      ${e.items.map((o,r)=>w$(o,r,e,t))}
    </div>`}},k$=["vertical","horizontal"];function M$(e,t,o){const{show:r}=t.config;return R`<div class="lane">
    <div class="scale">
      ${e.available?R`<div class="stem"></div>
              ${r.target&&null!==e.targetPosition?R`<div class="target"></div>`:Z}
              <div class="dot"></div>
              ${o&&r.value?R`<span class="value tip">${e.display}</span>`:Z}`:o?R`<span class="value tip">${e.display}</span>`:Z}
    </div>
  </div>`}function z$(e,t,o){const{show:r}=o.config;return _$(e,t,R`${M$(e,o,!0)} ${r.name?R`<span class="name">${e.name}</span>`:Z}`,"pop")}function E$(e,t,o){const{show:r}=o.config,n=r.value||!e.available;return _$(e,t,R`${r.name?R`<span class="name">${e.name}</span>`:Z} ${M$(e,o,!1)}
  ${n?R`<span class="value">${e.display}</span>`:R`<span></span>`}`,"pop")}const S$={layout:"chart",group:"compare",height:200,styles:a`
    ${b$}
    .style-lollipop .lane {
      position: relative;
    }
    .style-lollipop .scale {
      position: absolute;
    }
    .style-lollipop .stem {
      position: absolute;
      background: var(--c-start);
      border-radius: 2px;
    }
    .style-lollipop .dot {
      position: absolute;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: var(--c-start);
      background-image: radial-gradient(
        circle at 35% 30%,
        color-mix(in srgb, var(--c-start) 70%, #fff),
        var(--c-start)
      );
    }
    .style-lollipop .target {
      position: absolute;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      border: 2px solid var(--primary-text-color);
      background: var(--card-background-color, #fff);
      box-sizing: content-box;
    }

    /* Upright: one column per entity over a shared baseline. */
    .style-lollipop .vertical {
      display: flex;
      align-items: stretch;
    }
    .style-lollipop .vertical .pop {
      flex: 1 1 0;
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
    }
    .style-lollipop .vertical .lane {
      align-self: stretch;
      height: 150px;
      border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
    }
    .style-lollipop .vertical .scale {
      left: 50%;
      top: 26px;
      bottom: 0;
    }
    .style-lollipop .vertical .stem {
      left: -1.5px;
      width: 3px;
      bottom: calc(var(--start) * 100%);
      height: calc((var(--end) - var(--start)) * 100%);
      transition:
        bottom var(--cd-duration) var(--cd-easing),
        height var(--cd-duration) var(--cd-easing);
    }
    .style-lollipop .vertical .dot {
      left: -7px;
      bottom: calc(var(--pos) * 100% - 7px);
      transition: bottom var(--cd-duration) var(--cd-easing);
    }
    .style-lollipop .vertical .target {
      left: -6px;
      bottom: calc(var(--target) * 100% - 6px);
    }
    .style-lollipop .vertical .tip {
      position: absolute;
      left: 0;
      bottom: calc(var(--pos) * 100% + 10px);
      transform: translateX(-50%);
      font-size: 0.875em;
      line-height: 1.2;
      padding: 0 3px;
      border-radius: 3px;
      background: var(--card-background-color, #fff);
      z-index: 1;
      transition: bottom var(--cd-duration) var(--cd-easing);
    }
    .style-lollipop .vertical .name {
      max-width: 100%;
      color: var(--secondary-text-color);
      font-size: 0.875em;
      padding: 0 2px;
    }
    .style-lollipop .vertical .entity.unavailable .value {
      font-size: 0.75em;
      white-space: nowrap;
    }

    /* Across: one row per entity, stems growing to the right. */
    .style-lollipop .horizontal {
      display: grid;
      grid-template-columns: minmax(0, auto) minmax(96px, 1fr) fit-content(8em);
      column-gap: 12px;
    }
    .style-lollipop .horizontal.no-name {
      grid-template-columns: minmax(96px, 1fr) fit-content(8em);
    }
    .style-lollipop .horizontal .pop {
      display: grid;
      grid-column: 1 / -1;
      grid-template-columns: subgrid;
      align-items: center;
      padding: 6px 0;
    }
    .style-lollipop .horizontal .name {
      max-width: 14em;
    }
    .style-lollipop .horizontal .lane {
      height: 20px;
      border-left: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
    }
    .style-lollipop .horizontal .scale {
      top: 50%;
      left: 0;
      right: 7px;
    }
    .style-lollipop .horizontal .stem {
      top: -1.5px;
      height: 3px;
      left: calc(var(--start) * 100%);
      width: calc((var(--end) - var(--start)) * 100%);
      transition:
        left var(--cd-duration) var(--cd-easing),
        width var(--cd-duration) var(--cd-easing);
    }
    .style-lollipop .horizontal .dot {
      top: -7px;
      left: calc(var(--pos) * 100% - 7px);
      transition: left var(--cd-duration) var(--cd-easing);
    }
    .style-lollipop .horizontal .target {
      top: -6px;
      left: calc(var(--target) * 100% - 6px);
    }
    .style-lollipop .horizontal .value {
      text-align: right;
    }
  `,thumbnail:()=>q`
    <line x1="4" y1="36" x2="60" y2="36" stroke="var(--divider-color, #ccc)" stroke-width="1" />
    <line x1="14" y1="36" x2="14" y2="14" stroke="var(--success-color, #1fae7a)" stroke-width="2.5" />
    <circle cx="14" cy="14" r="5" fill="var(--success-color, #1fae7a)" />
    <line x1="32" y1="36" x2="32" y2="22" stroke="var(--success-color, #1fae7a)" stroke-width="2.5" />
    <circle cx="32" cy="22" r="5" fill="var(--success-color, #1fae7a)" />
    <line x1="50" y1="36" x2="50" y2="8" stroke="var(--success-color, #1fae7a)" stroke-width="2.5" />
    <circle cx="50" cy="8" r="5" fill="var(--success-color, #1fae7a)" />`,validate(e){if(void 0!==e.orientation&&!k$.includes(e.orientation))throw new Error(`"orientation" must be one of: ${k$.join(", ")}`)},editor(e){const t=rg("lollipop",e.hass,()=>[{name:"orientation",selector:Ff(e.hass,"orientation",k$)}]);return ug(e,"chart",t,[{name:"orientation",path:["orientation"],default:"vertical"}])},render(e){const t=e.raw.orientation??"vertical",o=Ye(e.hass,"chart_aria",{style:Ye(e.hass,"editor_style_lollipop"),names:e.items.map(e=>e.name).join(", ")}),r="vertical"===t?z$:E$;return R`<div
      class="compare ${t} ${e.config.show.name?"":"no-name"}"
      role="group"
      aria-label=${o}
    >
      ${e.items.map((t,o)=>r(t,o,e))}
    </div>`}},A$=["change","current"],j$=["vertical","horizontal"];function C$(e){const t=e.find(e=>null!==e.v);return t?t.v:null}const N$={vertical:.14,horizontal:.24};function L$(e,t){const{items:o,raw:r,hass:n}=e,a=r.steps??"change",i=!0===r.start_from_first,s=e=>t?.series[e]?.points??[],l=(e,t)=>{const o="change"===a?function(e){const t=e.filter(e=>null!==e.v);return 0===t.length?null:t[t.length-1].v-t[0].v}(s(t)):e.available?e.value:null;return null===o?null:function(e){return!0===e.config.invert}(e)?-o:o},c=i&&o.length?{value:C$(s(0)),index:0}:null,d=o.map((e,t)=>({value:l(e,t),index:t})).slice(i?1:0),{bars:u}=function(e,t,o){const r=[];let n=0;if(e){const t=e.value??0;r.push({kind:"start",from:0,to:t,delta:t,index:e.index,missing:null===e.value}),n=t}for(const s of t){const e=s.value??0;r.push({kind:"step",from:n,to:n+e,delta:e,index:s.index,missing:null===s.value}),n+=e}o&&r.push({kind:"total",from:0,to:n,delta:n,missing:!1});let a=0,i=0;for(const s of r)a=Math.min(a,s.from,s.to),i=Math.max(i,s.from,s.to);return a===i&&(i=a+1),{bars:r,domain:[a,i]}}(c,d,!1!==r.total),h=o[0]?.decimals??1;return u.map(e=>{const t=void 0===e.index?void 0:o[e.index],r=t?.decimals??h;let a,i;return"start"===e.kind?(a=Ye(n,"waterfall_start"),i=e.missing?Ye(n,"waterfall_no_readings"):Gt(e.to,r,n)):"total"===e.kind?(a=Ye(n,c?"waterfall_end":"waterfall_total"),i=Gt(e.to,h,n)):(a=t.name,i=e.missing?t.available?Ye(n,"waterfall_no_readings"):t.display:function(e,t,o){const r=Gt(Math.abs(e),t,o);return 0===Number(e.toFixed(t))?Gt(0,t,o):`${e>0?"+":"−"}${r}`}(e.delta,r,n)),{...e,name:a,label:i,entity:t}})}function F$(e,t){const o="horizontal"===e.raw.orientation,r=t.flatMap(e=>[e.from,e.to]);let n=Math.min(0,...r),a=Math.max(0,...r);n===a&&(a=n+1);const i=(a-n)*N$[o?"horizontal":"vertical"];a+=i,n<0&&(n-=i);const s=e=>(e-n)/(a-n)*100,l=t.length,c=100/l,d=o?.64:.6,u=e=>c*e+c*(1-d)/2,h=e=>u(e)+c*d,p=e.items[0]?.unit??"",m=Ye(e.hass,"waterfall_aria",{bars:t.map(e=>`${e.name} ${e.missing?e.label:Kt(e.label,e.entity?.unit??p)}`).join(", ")}),f=e=>void 0===e.index?"":"entity",g=t.map((e,t)=>{const r=`--a0:${s(Math.min(e.from,e.to))}%;--a1:${s(Math.max(e.from,e.to))}%;--c0:${u(t)}%;--c1:${h(t)}%;--cm:${(u(t)+h(t))/2}%;--color:${function(e){return"step"!==e.kind?Le("primary"):Le(e.delta<0?"red":"green")}(e)}`,n=t+1<l?`--a:${s(e.to)}%;--c0:${h(t)}%;--c1:${u(t+1)}%`:"";return R`<div
        class="bar ${e.kind} ${e.missing?"missing":""} ${e.delta<0?"fall":"rise"} ${f(e)}"
        data-index=${e.index??Z}
        tabindex=${void 0===e.index?Z:0}
        aria-label=${`${e.name}, ${e.label}`}
        style=${r}
      ></div>
      <span class="bar-label ${e.missing?"missing":""} ${e.kind}" style=${r}
        >${e.missing&&!o?"–":e.label}</span
      >
      ${n?R`<div class="connector" style=${n}></div>`:Z}`}),y=t.map(e=>R`<div class="bar-name ${f(e)}" data-index=${e.index??Z} title=${e.name}>
        <span>${e.name}</span>
      </div>`);return R`<div class="wf ${o?"horizontal":"vertical"}" style="--n:${l}">
    <div class="names">${y}</div>
    <div class="wf-plot" role="img" aria-label=${m}>
      <div class="zero" style="--a:${s(0)}%"></div>
      ${g}
    </div>
  </div>`}const T$=[...Rf,{name:"steps",path:["steps"],default:"change"},{name:"orientation",path:["orientation"],default:"vertical"},{name:"start_from_first",path:["start_from_first"],default:!1},{name:"total",path:["total"],default:!0}];function O$(e,t){if(void 0!==e&&"boolean"!=typeof e)throw new Error(`"${t}" must be true or false`)}const P$={layout:"chart",group:"totals",height:240,styles:a`
    ${zi}
    .wf {
      display: grid;
      gap: 6px;
    }
    .wf.vertical {
      grid-template-rows: 180px auto;
    }
    .wf.vertical .names {
      grid-row: 2;
      display: grid;
      grid-template-columns: repeat(var(--n), minmax(0, 1fr));
    }
    .wf.vertical .wf-plot {
      grid-row: 1;
    }
    .wf.horizontal {
      grid-template-columns: minmax(0, max-content) minmax(0, 1fr);
      max-width: 100%;
    }
    .wf.horizontal .names {
      display: grid;
      grid-template-rows: repeat(var(--n), 30px);
      max-width: 140px;
    }
    .wf.horizontal .wf-plot {
      height: calc(var(--n) * 30px);
    }
    .wf-plot {
      position: relative;
      min-width: 0;
    }
    .bar-name {
      min-width: 0;
      display: flex;
      align-items: center;
      font-size: 0.8125em;
      color: var(--secondary-text-color);
    }
    .bar-name span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .wf.vertical .bar-name {
      justify-content: center;
      padding: 0 2px;
    }
    .bar-name.entity {
      cursor: pointer;
      border-radius: 4px;
    }
    .bar {
      position: absolute;
      box-sizing: border-box;
      background: linear-gradient(var(--color), color-mix(in srgb, var(--color) 80%, #fff));
      border-radius: 4px;
      transition: transform var(--cd-duration) var(--cd-easing);
    }
    .bar.entity {
      cursor: pointer;
    }
    .bar.missing {
      background: none;
      border: 1.5px dashed var(--secondary-text-color);
      opacity: 0.6;
    }
    .wf.vertical .bar {
      left: var(--c0);
      width: calc(var(--c1) - var(--c0));
      bottom: var(--a0);
      height: max(calc(var(--a1) - var(--a0)), 2px);
      transform-origin: 50% 100%;
      transform: scaleY(0);
    }
    .wf.horizontal .bar {
      top: var(--c0);
      height: calc(var(--c1) - var(--c0));
      left: var(--a0);
      width: max(calc(var(--a1) - var(--a0)), 2px);
      transform-origin: 0 50%;
      transform: scaleX(0);
    }
    .wf.vertical .bar.missing {
      height: 16px;
      bottom: calc(var(--a0) - 8px);
    }
    .wf.horizontal .bar.missing {
      width: 16px;
      left: calc(var(--a0) - 8px);
    }
    :host([ready]) .wf .bar {
      transform: none;
    }
    .bar-label {
      position: absolute;
      font-size: 0.8125em;
      font-weight: 500;
      line-height: 1;
      white-space: nowrap;
      pointer-events: none;
      color: var(--primary-text-color);
    }
    .bar-label:not(.start):not(.total):not(.missing) {
      color: var(--color);
    }
    .bar-label.missing {
      color: var(--secondary-text-color);
      font-weight: 400;
    }
    .wf.horizontal .bar-label.missing {
      margin-left: 10px;
    }
    .wf.vertical .bar-label {
      left: var(--cm);
      bottom: calc(var(--a1) + 4px);
      transform: translateX(-50%);
    }
    .wf.horizontal .bar-label {
      left: calc(var(--a1) + 6px);
      top: var(--cm);
      transform: translateY(-50%);
    }
    .connector {
      position: absolute;
      pointer-events: none;
      border: 0 dashed var(--secondary-text-color);
      opacity: 0.6;
    }
    .wf.vertical .connector {
      left: var(--c0);
      width: calc(var(--c1) - var(--c0));
      bottom: var(--a);
      border-top-width: 1px;
    }
    .wf.horizontal .connector {
      top: var(--c0);
      height: calc(var(--c1) - var(--c0));
      left: var(--a);
      border-left-width: 1px;
    }
    /* Narrow cards: smaller text so neighbouring columns' labels don't run into each other. */
    @container (max-width: 400px) {
      .wf .bar-label,
      .wf .bar-name {
        font-size: 0.6875em;
      }
      .wf.horizontal .names {
        max-width: 96px;
      }
    }
    .zero {
      position: absolute;
      pointer-events: none;
      background: var(--divider-color, rgba(127, 127, 127, 0.3));
    }
    .wf.vertical .zero {
      left: 0;
      right: 0;
      bottom: var(--a);
      height: 1px;
    }
    .wf.horizontal .zero {
      top: 0;
      bottom: 0;
      left: var(--a);
      width: 1px;
    }
  `,thumbnail:()=>q`
    <rect x="4" y="22" width="9" height="14" rx="1.5" fill="var(--primary-color, #03a9f4)" />
    <rect x="16" y="10" width="9" height="12" rx="1.5" fill="var(--success-color, #43a047)" />
    <rect x="28" y="10" width="9" height="8" rx="1.5" fill="var(--error-color, #db4437)" />
    <rect x="40" y="18" width="9" height="6" rx="1.5" fill="var(--error-color, #db4437)" />
    <rect x="52" y="24" width="9" height="12" rx="1.5" fill="var(--primary-color, #03a9f4)" />`,validate(e){if(fi(e),void 0!==e.steps&&!A$.includes(e.steps))throw new Error(`"steps" must be one of: ${A$.join(", ")}`);if(void 0!==e.orientation&&!j$.includes(e.orientation))throw new Error(`"orientation" must be one of: ${j$.join(", ")}`);O$(e.start_from_first,"start_from_first"),O$(e.total,"total");for(const t of e.entities??[])"object"==typeof t&&O$(t.invert,"invert")},editor:function(e){const t=rg("waterfall",e.hass,()=>[...qf(e.hass),{type:"grid",name:"",schema:[{name:"steps",selector:Ff(e.hass,"steps",A$)},{name:"orientation",selector:Ff(e.hass,"orientation",j$)}]},{name:"start_from_first",selector:{boolean:{}}},{name:"total",selector:{boolean:{}}}]);return R`${ug(e,"chart",t,T$)}
  ${Ux(e,"waterfall_invert","invert",{boolean:{}},!1)}`},disconnect:wi,render(e){let t;if("change"===((o=e.raw).steps??"change")||!0===o.start_from_first){t=yi(e);const o=ki(t,e);if(o)return o}var o;return F$(e,L$(e,t))}},D$=["value","change"],U$=["direction","group"],I$=["bad","good"];const H$={"5minute":3e5,hour:36e5,day:864e5,month:26784e5};function W$(e,t,o){const r=function(e,t,o=1e-9){return Math.abs(t-e)<=o?"flat":t>e?"up":"down"}(e,t);return"flat"===r?"grey":"up"===r==("bad"===o)?"red":"green"}function R$(e,t,o){const r=1===o.last,n=Ye(e,`slope_unit_${o.unit}${r?"":"_other"}`);return Ye(e,r?`slope_${t}_one`:`slope_${t}`,{n:o.last,unit:n})}function q$(e,t,o){const r=function(e,t){if(null!==e&&null!==t&&0!==e)return(t-e)/Math.abs(e)}(e,t);if(void 0===r)return"";const n=Math.round(100*r);return`${n>0?"+":n<0?"−":""}${Gt(Math.abs(n),0,o)} %`}function B$(e,t,o,r){const n="statistics"===e.source?H$[Xr(e.range)]:0,a="group"===t.raw.color_by,i="good"===t.raw.increase?"good":"bad",s=new Map,l=e.series.map(e=>{const t=e.entity.available?e.entity.value:null,[l,c]=function(e,t,o,r,n=0){const a=t.find(e=>null!==e.v),i=l$(t,o.start)??(a&&a.t-o.start<=n?a.v:null);if("value"===e)return[i,r];const s=l$(t,o.middle);return[null===i||null===s?null:s-i,null===s||null===r?null:r-s]}(o,e.points,r,t,n),d=function(e){const t=e.config.group;return"string"==typeof t&&""!==t.trim()?t.trim():void 0}(e.entity),u=e.entity.config.color;let h;if(a){const t=d??`#${e.index}`;s.has(t)||s.set(t,pi[s.size%pi.length]),h=u??s.get(t)}else h=null!==l&&null!==c?W$(l,c,i):"grey";return{index:e.index,entity:e.entity,from:l,to:c,color:Le(h),group:d}});return l}const Z$=[...Rf,{name:"measure",path:["measure"],default:"value"},{name:"color_by",path:["color_by"],default:"direction"},{name:"increase",path:["increase"],default:"bad"}],V$=[{name:"group",path:["group"]}],G$={layout:"chart",group:"compare",height:230,styles:a`
    ${zi}
    .style-slope .slope-head,
    .style-slope .slope-plot {
      --lw: min(36%, 180px);
    }
    .slope-head {
      display: grid;
      grid-template-columns: var(--lw) 1fr var(--lw);
      gap: 0 8px;
      padding: 4px 0 6px;
      font-size: 0.875em;
      color: var(--secondary-text-color);
    }
    .slope-head .from {
      grid-column: 1;
      text-align: right;
    }
    .slope-head .to {
      grid-column: 3;
    }
    .slope-head .unit {
      grid-column: 2;
      text-align: center;
    }
    .slope-plot {
      position: relative;
      margin: 8px 0;
    }
    .slope-plot .axis {
      position: absolute;
      top: -6px;
      bottom: -6px;
      border-left: 1px dashed var(--divider-color, rgba(127, 127, 127, 0.3));
    }
    .slope-plot .axis.from {
      left: calc(var(--lw) + 8px);
    }
    .slope-plot .axis.to {
      right: calc(var(--lw) + 8px);
    }
    .slope-plot .entity {
      position: absolute;
      inset: 0;
      pointer-events: none;
      outline: none;
      opacity: 1;
      transition: opacity var(--cd-duration) var(--cd-easing);
    }
    :host(:not([ready])) .slope-plot .entity {
      opacity: 0;
    }
    .slope-plot .entity > * {
      pointer-events: auto;
      cursor: pointer;
    }
    .slope-plot .entity:focus-visible .lbl {
      outline: 2px solid var(--primary-color);
      outline-offset: 1px;
      border-radius: 3px;
    }
    .slope-plot svg {
      position: absolute;
      top: 0;
      bottom: 0;
      left: calc(var(--lw) + 8px);
      right: calc(var(--lw) + 8px);
      width: calc(100% - 2 * var(--lw) - 16px);
      height: 100%;
      overflow: visible;
      pointer-events: none;
    }
    .slope-plot svg line {
      vector-effect: non-scaling-stroke;
      stroke-width: 3;
      stroke-linecap: round;
      pointer-events: stroke;
    }
    .slope-plot .dot {
      position: absolute;
      width: 10px;
      height: 10px;
      margin: -5px 0 0 -5px;
      border-radius: 50%;
    }
    .slope-plot .dot.from {
      left: calc(var(--lw) + 8px);
    }
    .slope-plot .dot.to {
      left: calc(100% - var(--lw) - 8px);
    }
    .slope-plot .lbl {
      position: absolute;
      transform: translateY(-50%);
      width: var(--lw);
      display: flex;
      gap: 4px;
      align-items: baseline;
      font-size: 0.875em;
      line-height: 1.2;
      white-space: nowrap;
      min-width: 0;
    }
    .slope-plot .lbl.from {
      left: 0;
      justify-content: flex-end;
    }
    .slope-plot .lbl.to {
      right: 0;
    }
    .slope-plot .lbl .name {
      color: var(--secondary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      min-width: 0;
    }
    .slope-plot .lbl .value {
      font-weight: 500;
      flex: none;
    }
    .slope-plot .lbl .pct {
      flex: none;
      padding-left: 2px;
      font-size: 0.9em;
    }
    /* Narrow cards: the change column would squeeze the names to nothing. */
    @container (max-width: 380px) {
      .slope-plot .lbl .pct {
        display: none;
      }
    }
    .slope-legend {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 16px;
      padding: 4px 0;
      font-size: 0.875em;
      color: var(--secondary-text-color);
    }
    .slope-legend-item {
      display: flex;
      align-items: center;
      gap: 6px;
    }
  `,thumbnail:()=>q`
    <line x1="14" y1="28" x2="50" y2="10" stroke="var(--error-color, #ef3b5a)" stroke-width="2.5" stroke-linecap="round" />
    <line x1="14" y1="12" x2="50" y2="22" stroke="var(--success-color, #1fae7a)" stroke-width="2.5" stroke-linecap="round" />
    <line x1="14" y1="32" x2="50" y2="30" stroke="var(--error-color, #ef3b5a)" stroke-width="2.5" stroke-linecap="round" />
    ${[[14,28],[50,10],[14,12],[50,22],[14,32],[50,30]].map(([e,t])=>q`<circle cx=${e} cy=${t} r="3" fill="var(--primary-text-color, #212121)" />`)}`,validate(e){fi(e);const t=(t,o)=>{if(void 0!==e[t]&&!o.includes(e[t]))throw new Error(`"${t}" must be one of: ${o.join(", ")}`)};t("measure",D$),t("color_by",U$),t("increase",I$);for(const o of e.entities??[]){const e="object"==typeof o&&o?o.group:void 0;if(void 0!==e&&"string"!=typeof e)throw new Error('"group" must be text')}},editor(e){const t=rg("slope",e.hass,()=>[...qf(e.hass),{name:"measure",selector:Ff(e.hass,"measure",D$)},{type:"grid",name:"",schema:[{name:"color_by",selector:Ff(e.hass,"color_by",U$)},{name:"increase",selector:Ff(e.hass,"increase",I$)}]}]);return ug(e,"chart",t,Z$)},entityFields:e=>({schema:rg("slope-entity",e,()=>[{name:"group",selector:{text:{}}}]),fields:V$}),disconnect:wi,render(e){const t=Date.now(),o=Nr(e.raw.period),r="change"===e.raw.measure?"change":"value",n=yi("change"===r?{...e,raw:{...e.raw,period:{last:2*o.last,unit:o.unit}}}:e,t),a=Lr(o,t).start,i={start:n.range.start,middle:a},s=e.hass,l=R$(s,"change"===r?"previous":"ago",o),c="change"===r?R$(s,"last",o):Ye(s,"slope_now");if("ready"!==n.status)return R`${ki(n,e)}`;const d=B$(n,e,r,i),u=d.flatMap(e=>[e.from,e.to]),h=i$(u);if(!h)return R`<div class="chart-message">${Ye(s,"chart_no_data")}</div>`;const{show:p}=e.config,m=new Set(d.filter(e=>e.entity.stateObj).map(e=>e.entity.unit)),f=1===m.size?[...m][0]:void 0,g=(e,t)=>{const o=Gt(t,e.entity.decimals,s);return void 0===f&&e.entity.unit?`${o} ${e.entity.unit}`:o},y=d.filter(e=>null!==e.from||null!==e.to),v=Math.max(160,22*y.length),[_,b]=Ws(h,.06),x=e=>9+(b-e)/(b-_)*(v-18),w=e=>{const t=y.filter(t=>null!==e(t)),o=function(e,t,o,r){const n=e.map((e,t)=>({y:e,i:t})).sort((e,t)=>e.y-t.y||e.i-t.i),a=n.map(e=>Math.min(r,Math.max(o,e.y)));for(let s=1;s<a.length;s++)a[s]=Math.max(a[s],a[s-1]+t);if(a.length&&a[a.length-1]>r){a[a.length-1]=r;for(let e=a.length-2;e>=0;e--)a[e]=Math.min(a[e],a[e+1]-t)}if(a.length&&a[0]<o){a[0]=o;for(let e=1;e<a.length;e++)a[e]=Math.max(a[e],a[e-1]+t)}const i=new Array(e.length);return n.forEach((e,t)=>i[e.i]=a[t]),i}(t.map(t=>x(e(t))),18,9,v-9);return new Map(t.map((e,t)=>[e,o[t]]))},$=w(e=>e.from),k=w(e=>e.to),M=Ye(s,"slope_no_reading"),z=Ye(s,"chart_aria",{style:Ye(s,"editor_style_slope"),names:d.map(e=>e.entity.name).join(", ")});return R`<div class="slope-head">
        <span class="from">${l}</span>
        ${f?R`<span class="unit">${f}</span>`:Z}
        <span class="to">${c}</span>
      </div>
      <div class="slope-plot" style="height:${v}px" role="group" aria-label=${z}>
        <div class="axis from"></div>
        <div class="axis to"></div>
        ${y.map(e=>{const t=Ye(s,"slope_entity_aria",{name:e.entity.name,from:null===e.from?M:g(e,e.from),to:null===e.to?M:g(e,e.to)}),o=p.value&&null!==e.from&&null!==e.to?q$(e.from,e.to,s):"",r=e=>p.name?R`<span class="name">${e}</span>`:Z;return R`<div class="entity" data-index=${e.index} tabindex="0" role="img" aria-label=${t}>
        ${null!==e.from&&null!==e.to?R`<svg viewBox="0 0 100 ${v}" preserveAspectRatio="none">
                <line x1="0" y1=${x(e.from)} x2="100" y2=${x(e.to)} stroke=${e.color}></line>
              </svg>`:Z}
        ${null!==e.from?R`<span class="dot from" style="top:${x(e.from)}px;background:${e.color}"></span>
                <span class="lbl from" style="top:${$.get(e)}px"
                  >${r(e.entity.name)}${p.value?R`<span class="value">${g(e,e.from)}</span>`:Z}</span
                >`:Z}
        ${null!==e.to?R`<span class="dot to" style="top:${x(e.to)}px;background:${e.color}"></span>
                <span class="lbl to" style="top:${k.get(e)}px"
                  >${p.value?R`<span class="value">${g(e,e.to)}</span>`:Z}${r(e.entity.name)}${o?R`<span class="pct" style="color:${e.color}">${o}</span>`:Z}</span
                >`:Z}
      </div>`})}
      </div>
      ${"group"===e.raw.color_by?function(e){const t=new Map;for(const o of e)o.group&&!t.has(o.group)&&t.set(o.group,o.color);return t.size?R`<div class="slope-legend">
    ${[...t].map(([e,t])=>R`<span class="slope-legend-item"><span class="swatch" style="background:${t}"></span>${e}</span>`)}
  </div>`:Z}(d):Z}`}},Y$=["range","then","target"],X$=["horizontal","vertical"];function K$(e,t,o,r,n){const a=e.available?e.value:null,i=[];if("range"===t){const e=function(e){return i$(e.flatMap(e=>[e.v,e.min,e.max]))}(o),t=e?i$([e[0],e[1],a]):void 0;t&&i.push({kind:"low",value:t[0]},{kind:"high",value:t[1]}),null===a||!n&&t||i.push({kind:"now",value:a})}else{const n="then"===t?l$(o,r)??function(e){for(const t of e)if(null!==t.v)return t.v;return null}(o):e.target;null!==n&&i.push({kind:t,value:n}),null!==a&&i.push({kind:"now",value:a})}return i.sort((e,t)=>e.value-t.value)}function J$(e){if(0===e.length)return[];const t=e.some(e=>"low"===e.kind)?e.filter(e=>"now"!==e.kind):e,o=t[0],r=t[t.length-1];return o===r?[r]:[o,r]}function Q$(e,t,o,r,n){return e.map((e,a)=>{const i=K$(e,t,o(a),r,n);return{index:a,entity:e,marks:i,labelled:J$(i)}})}function ek(e,t){return 1===t.last?Ye(e,`dumbbell_ago_${t.unit}_one`):Ye(e,`dumbbell_ago_${t.unit}`,{n:t.last})}const tk={low:Le("blue"),high:Le("red"),then:Le("grey"),target:"var(--primary-text-color, #212121)"};function ok(e,t){return"target"===e||"now"===e&&"range"===t}function rk(e,t,o){return"now"!==e?tk[e]:"range"===t?"var(--primary-text-color, #212121)":Le(o.band.color)}const nk="range",ak="horizontal",ik=!0;function sk(e){return{ends:e.ends??nk,orientation:e.orientation??ak,showNow:void 0===e.show_now?ik:!0===e.show_now}}function lk(e,t,o){const r=e.entity;if(0===e.marks.length)return`${r.name}, ${r.available?Ye(t.hass,"dumbbell_no_value"):r.display}`;const n=e.marks.map(e=>`${(e=>"then"===e?ek(t.hass,o):Ye(t.hass,`dumbbell_${e}`))(e.kind)} ${Kt(Gt(e.value,r.decimals,t.hass),r.unit)}`);return`${r.name}: ${n.join(", ")}`}const ck=[...Rf,{name:"ends",path:["ends"],default:nk},{name:"show_now",path:["show_now"],default:ik},{name:"orientation",path:["orientation"],default:ak}];const dk={layout:"chart",group:"compare",height:220,styles:a`
    ${zi}
    .db {
      --pad: 40px;
      --span: calc(100% - 2 * var(--pad));
      --dot: 14px;
      display: flex;
      flex-direction: column;
    }
    .db.no-values {
      --pad: 12px;
    }
    .db-legend {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      align-items: center;
      gap: 4px 14px;
      padding: 2px 0 6px;
      font-size: 0.8125em;
      color: var(--secondary-text-color);
    }
    .db-unit {
      margin-right: auto;
    }
    /* Narrow cards: every other tick label, so they don't run together. */
    @container (max-width: 400px) {
      .db.horizontal .db-tick:nth-child(even) {
        visibility: hidden;
      }
    }
    .db-key {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .db-swatch {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--mark);
      box-sizing: border-box;
    }
    .db-swatch.ring,
    .db-dot.ring {
      background: var(--card-background-color, #fff);
      border: 2.5px solid var(--mark);
    }
    .db-row {
      position: relative;
      cursor: pointer;
      border-radius: 6px;
      outline: none;
    }
    .db-row:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -2px;
    }
    .db-name {
      color: var(--primary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .db-plot {
      position: relative;
    }
    .db-grid,
    .db-bar,
    .db-dot,
    .db-label,
    .db-tick {
      position: absolute;
    }
    .db-dot {
      width: var(--dot);
      height: var(--dot);
      border-radius: 50%;
      background: var(--mark);
      box-sizing: border-box;
      z-index: 1;
    }
    .db-dot.now.ring {
      z-index: 2;
    }
    .db-label,
    .db-tick,
    .db-status {
      font-size: 0.8125em;
      color: var(--secondary-text-color);
      white-space: nowrap;
      line-height: 1;
    }
    .db-status {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .db-bar,
    .db-dot,
    .db-label {
      transition:
        left var(--cd-duration) var(--cd-easing),
        width var(--cd-duration) var(--cd-easing),
        bottom var(--cd-duration) var(--cd-easing),
        height var(--cd-duration) var(--cd-easing),
        opacity var(--cd-duration) var(--cd-easing);
    }
    :host(:not([ready])) .db-bar,
    :host(:not([ready])) .db-dot,
    :host(:not([ready])) .db-label {
      opacity: 0;
    }

    /* Rows: value across, one entity per row. */
    .db.horizontal .db-row {
      display: grid;
      grid-template-columns: var(--name-w) minmax(0, 1fr);
      align-items: center;
      column-gap: 8px;
      height: 36px;
    }
    .db.horizontal.no-names .db-row,
    .db.horizontal.no-names .db-axis {
      grid-template-columns: minmax(0, 1fr);
    }
    .db.horizontal .db-plot {
      height: 100%;
    }
    .db.horizontal .db-grid {
      top: 0;
      bottom: 0;
      left: calc(var(--pad) + var(--span) * var(--f));
      border-left: 1px dashed var(--divider-color, rgba(127, 127, 127, 0.3));
    }
    .db.horizontal .db-bar {
      top: 50%;
      height: 6px;
      transform: translateY(-50%);
      border-radius: 3px;
      left: calc(var(--pad) + var(--span) * var(--a));
      width: calc(var(--span) * (var(--b) - var(--a)));
      background: linear-gradient(to right, var(--from), var(--to));
      opacity: 0.45;
    }
    .db.horizontal .db-dot {
      top: 50%;
      left: calc(var(--pad) + var(--span) * var(--f));
      transform: translate(-50%, -50%);
    }
    .db.horizontal .db-label {
      top: 50%;
      left: calc(var(--pad) + var(--span) * var(--f));
    }
    .db.horizontal .db-label.lo {
      transform: translate(calc(-100% - 11px), -50%);
    }
    .db.horizontal .db-label.hi {
      transform: translate(11px, -50%);
    }
    .db.horizontal .db-axis {
      display: grid;
      grid-template-columns: var(--name-w) minmax(0, 1fr);
      column-gap: 8px;
      height: 22px;
    }
    .db.horizontal .db-axis .db-plot {
      grid-column: -2;
    }
    .db.horizontal .db-tick {
      top: 6px;
      left: calc(var(--pad) + var(--span) * var(--f));
      transform: translateX(-50%);
    }

    /* Columns: value up, one entity per column. */
    .db.vertical .db-body {
      display: flex;
    }
    .db.vertical .db-row {
      flex: 1 1 0;
      min-width: 0;
      display: flex;
      flex-direction: column-reverse;
      align-items: stretch;
    }
    .db.vertical .db-name {
      text-align: center;
      font-size: 0.8125em;
      padding-top: 4px;
      height: 1.4em;
    }
    .db.vertical .db-plot {
      height: 180px;
    }
    /* Columns are narrow and tall: status text runs up the column. */
    .db.vertical .db-status {
      writing-mode: vertical-rl;
      transform: rotate(180deg);
      overflow: hidden;
    }
    .db.vertical {
      --pad: 22px;
    }
    .db.vertical .db-grid {
      left: 0;
      right: 0;
      bottom: calc(var(--pad) + var(--span) * var(--f));
      border-top: 1px dashed var(--divider-color, rgba(127, 127, 127, 0.3));
    }
    .db.vertical .db-bar {
      left: 50%;
      width: 6px;
      transform: translateX(-50%);
      border-radius: 3px;
      bottom: calc(var(--pad) + var(--span) * var(--a));
      height: calc(var(--span) * (var(--b) - var(--a)));
      background: linear-gradient(to top, var(--from), var(--to));
      opacity: 0.45;
    }
    .db.vertical .db-dot {
      left: 50%;
      bottom: calc(var(--pad) + var(--span) * var(--f));
      transform: translate(-50%, 50%);
    }
    .db.vertical .db-label {
      left: 50%;
      bottom: calc(var(--pad) + var(--span) * var(--f));
    }
    .db.vertical .db-label.lo {
      transform: translate(-50%, calc(100% + 11px));
    }
    .db.vertical .db-label.hi {
      transform: translate(-50%, -11px);
    }
    .db.vertical .db-axis {
      flex: none;
      position: relative;
      width: 3.5em;
      height: 180px;
    }
    .db.vertical .db-tick {
      right: 6px;
      bottom: calc(var(--pad) + var(--span) * var(--f));
      transform: translateY(50%);
    }
  `,thumbnail:()=>q`
    <line x1="14" y1="11" x2="44" y2="11" stroke="var(--primary-text-color, #212121)" stroke-opacity="0.25"
      stroke-width="3" stroke-linecap="round" />
    <line x1="8" y1="20" x2="34" y2="20" stroke="var(--primary-text-color, #212121)" stroke-opacity="0.25"
      stroke-width="3" stroke-linecap="round" />
    <line x1="22" y1="29" x2="56" y2="29" stroke="var(--primary-text-color, #212121)" stroke-opacity="0.25"
      stroke-width="3" stroke-linecap="round" />
    <circle cx="14" cy="11" r="4" fill="var(--info-color, #2f6fe4)" />
    <circle cx="44" cy="11" r="4" fill="var(--error-color, #ef3b5a)" />
    <circle cx="8" cy="20" r="4" fill="var(--info-color, #2f6fe4)" />
    <circle cx="34" cy="20" r="4" fill="var(--error-color, #ef3b5a)" />
    <circle cx="22" cy="29" r="4" fill="var(--info-color, #2f6fe4)" />
    <circle cx="56" cy="29" r="4" fill="var(--error-color, #ef3b5a)" />`,validate(e){if(fi(e),void 0!==e.ends&&!Y$.includes(e.ends))throw new Error(`"ends" must be one of: ${Y$.join(", ")}`);if(void 0!==e.orientation&&!X$.includes(e.orientation))throw new Error(`"orientation" must be one of: ${X$.join(", ")}`);if(void 0!==e.show_now&&"boolean"!=typeof e.show_now)throw new Error('"show_now" must be true or false')},editor:function(e){const{ends:t}=sk(e.config),o=rg(`dumbbell-${t}`,e.hass,()=>[{type:"grid",name:"",schema:[{name:"ends",selector:Ff(e.hass,"ends",Y$)},{name:"orientation",selector:Ff(e.hass,"orientation",X$)}]},..."target"===t?[]:qf(e.hass),..."range"===t?[{name:"show_now",selector:{boolean:{}}}]:[]]);return ug(e,"chart",o,ck)},disconnect:wi,render(e){const{ends:t,orientation:o,showNow:r}=sk(e.raw),n=Nr(e.raw.period);let a;if("target"===t)a=Q$(e.items,t,()=>[],0,r);else{const o=yi(e);if("ready"!==o.status)return ki(o,e)??R``;a=Q$(e.items,t,e=>o.series[e]?.points??[],o.range.start,r)}const i=i$(a.flatMap(e=>e.marks.map(e=>e.value))),s=i?a$(i[0],i[1],4):[],[l,c]=s.length?[s[0],s[s.length-1]]:[0,1],d=e=>c===l?.5:(e-l)/(c-l),u=function(e){const t=new Set(e.map(e=>e.unit).filter(e=>""!==e));return 1===t.size?[...t][0]:""}(e.items),h=function(e){if(e.length<2)return 0;const t=Math.abs(e[1]-e[0]);for(let o=0;o<6;o++)if(Math.abs(Math.round(t*10**o)-t*10**o)<1e-6)return o;return 6}(s),{show:p}=e.config,m=Math.max(...e.items.map(e=>e.name.length)),f=`min(${Math.min(m,16)+1}ch, 38%)`,g=Ye(e.hass,"chart_aria",{style:Ye(e.hass,"editor_style_dumbbell"),names:e.items.map(e=>e.name).join(", ")}),y=s.map(t=>R`<span class="db-tick" style="--f:${d(t)}">${Gt(t,h,e.hass)}</span>`),v=a.map(o=>function(e,t,o,r,n,a){const i=e.entity,{show:s}=t.config,l=e.labelled[0],c=e.labelled[e.labelled.length-1],d=e=>ok(e.kind,o)?"color-mix(in srgb, var(--primary-text-color, #212121) 30%, transparent)":rk(e.kind,o,i);return R`<div
    class="entity db-row ${i.available?"":"unavailable"}"
    data-index=${e.index}
    tabindex="0"
    role="img"
    aria-label=${lk(e,t,a)}
  >
    ${s.name?R`<span class="db-name">${i.name}</span>`:Z}
    <div class="db-plot">
      ${n.map(e=>R`<span class="db-grid" style="--f:${r(e)}"></span>`)}
      ${0===e.marks.length?R`<span class="db-status value">${i.available?"–":i.display}</span>`:R`${e.labelled.length>1?R`<span
                    class="db-bar"
                    style="--a:${r(l.value)};--b:${r(c.value)};--from:${d(l)};--to:${d(c)}"
                  ></span>`:Z}
            ${e.marks.map(e=>R`<span
                  class="db-dot ${e.kind} ${ok(e.kind,o)?"ring":""}"
                  style="--f:${r(e.value)};--mark:${rk(e.kind,o,i)}"
                ></span>`)}
            ${s.value?e.labelled.map((o,n)=>R`<span
                        class="db-label ${0===n&&e.labelled.length>1?"lo":"hi"}"
                        style="--f:${r(o.value)}"
                        >${Gt(o.value,i.decimals,t.hass)}</span
                      >`):Z}`}
    </div>
  </div>`}(o,e,t,d,s,n)),_=`db ${o} ${p.name?"":"no-names"} ${p.value?"":"no-values"}`;return R`<div class=${_} style="--name-w:${f}" role="group" aria-label=${g}>
      ${i?function(e,t,o,r,n,a){const i=t=>Ye(e.hass,t),s=new Set(r.map(e=>Le(e.entity.band.color))),l=1===s.size?[...s][0]:Le("primary"),c="range"===t?[[i("dumbbell_low"),tk.low,!1],...o?[[i("dumbbell_now"),rk("now",t,r[0].entity),!0]]:[],[i("dumbbell_high"),tk.high,!1]]:["then"===t?[ek(e.hass,n),tk.then,!1]:[i("dumbbell_target"),tk.target,!0],[i("dumbbell_now"),l,!1]];return R`<div class="db-legend">
    ${a?R`<span class="db-unit">${a}</span>`:Z}
    ${c.map(([e,t,o])=>R`<span class="db-key"
          ><span class="db-swatch ${o?"ring":""}" style="--mark:${t}"></span>${e}</span
        >`)}
  </div>`}(e,t,r,a,n,u):Z}
      ${"horizontal"===o?R`${v}
            ${s.length?R`<div class="db-axis" aria-hidden="true"><div class="db-plot">${y}</div></div>`:Z}`:R`<div class="db-body">
              ${s.length?R`<div class="db-axis" aria-hidden="true">${y}</div>`:Z}${v}
            </div>`}
    </div>`}};function uk(e){const t={...e,source:e.source??"statistics"};if("history"===t.source&&void 0===e.group_by){const o=e.period??{},r=(o.last??24)*({hour:1,day:24,week:168,month:720}[o.unit??"hour"]??1);t.group_by="day"===o.calendar||!o.calendar&&r<=48?"hour":"day"}return t}function hk(e){return e.flatMap((t,o)=>o>0?[[t[0],e[o-1][1]],t]:[t])}function pk(e,t,o){if(e.length<2)return"";const[r,n,a]="step"===o?[hk(e),hk(t),"straight"]:[e,t,o];return`${ci(r,a)}${ci([...n].reverse(),a).replace(/^M/,"L")}Z`}const mk=[...Tf.map(e=>"source"===e.name?{...e,default:"statistics"}:e),{name:"curve",path:["curve"],default:"smooth"},{name:"mean",path:["mean"],default:!0},{name:"line_width",path:["line_width"],default:Di},...Vf,...Bf];const fk=[{name:"range_color",path:["color"]},{name:"curve",path:["curve"]},{name:"dash",path:["dash"],default:!1}],gk={layout:"chart",group:"history",height:240,styles:a`
    ${zi}
    ${kc}
    ${_d}
    ${jc}
    .plot .band {
      fill-opacity: 0.22;
    }
    .plot .band-edge {
      stroke-width: 1px;
      stroke-opacity: 0.45;
    }
    .plot .series .line {
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .plot .series .line.dashed {
      stroke-dasharray: 6 5;
    }
  `,thumbnail:()=>q`
    <path d="M4 18 C14 12 22 8 32 12 S50 20 60 10 V24 C50 32 42 26 32 28 S14 32 4 30 Z"
      fill="var(--primary-color, #03a9f4)" fill-opacity="0.25" />
    <path d="M4 24 C14 22 22 18 32 20 S50 26 60 17" fill="none"
      stroke="var(--primary-color, #03a9f4)" stroke-width="2.5" stroke-linecap="round" />`,validate(e){if(fi(e),Qs(e),pd(e),Vi(e),zc(e),void 0!==e.mean&&"boolean"!=typeof e.mean)throw new Error('"mean" must be true or false')},editor:function(e){const t=rg(`range_area|${Pf(e.config)}`,e.hass,()=>[...Df(e.hass,e.config),{name:"curve",selector:Ff(e.hass,"curve",ii)},{type:"grid",name:"",schema:[{name:"mean",selector:{boolean:{}}},{name:"line_width",selector:ns}]},...Gf(e.hass),...Zf(e.hass)]);return ug(e,"chart",t,mk)},entityFields:e=>({schema:rg("range-area-entity",e,()=>[{type:"grid",name:"",schema:[{name:"range_color",selector:{text:{}}},{name:"curve",selector:Ff(e,"curve",ii)},{name:"dash",selector:{boolean:{}}}]}]),fields:fk}),disconnect(e){wi(e),yc(e),ud(e)},render:function(e){const t={...e,raw:uk(e.raw)},o=yi(t,Date.now(),{range:!0}),r=bi(o,t),n=$i(o,t),a=r===Z&&n===Z?Z:R`${r}${n}`,i=ki(o,t),s=Ec(t.raw);if(i)return Sc("over"===s.header?{...s,header:"above"}:s,a,i);const l=o.series,c=_c(t,o.range,Hs(l.map(e=>e.points))),d=!1!==t.raw.mean,u=t.raw.line_width??Di,h={text:(e,o)=>{if(!o||null===o.v)return"—";const r=o=>Gt(o,e.entity.decimals,t.hass),n=o.min??o.v,a=o.max??o.v;return Kt(`${r(n)} – ${r(a)}`,e.entity.unit)+(d?` · ${r(o.v)}`:"")}};d||(h.dotY=()=>null);const p=hd(t.raw),m=Ye(t.hass,"chart_aria",{style:Ye(t.hass,"editor_style_range_area"),names:o.series.map(e=>e.entity.name).join(", ")});return Sc(s,a,$c({axes:c,ctx:t,content:q`${l.map(e=>function(e,t,o,r){const n=[],a=[],i=[];for(const s of function(e){const t=[];let o=[];for(const r of e)null!==r.v?o.push({t:r.t,v:r.v,lo:r.min??r.v,hi:r.max??r.v}):(o.length&&t.push(o),o=[]);return o.length&&t.push(o),t}(e.points)){const o=s.map(e=>[t.x(e.t),t.y(e.hi)]),r=s.map(e=>[t.x(e.t),t.y(e.lo)]);n.push(pk(o,r,e.curve)),a.push(ci(o,e.curve),ci(r,e.curve)),i.push(ci(s.map(e=>[t.x(e.t),t.y(e.v)]),e.curve))}return q`<g class="series" data-series=${e.index}>
    <path class="band" d=${n.join("")} fill=${e.color} stroke="none"></path>
    <path class="band-edge" d=${a.join("")} fill="none" stroke=${e.color}></path>
    ${o?q`<path class="line ${e.dash?"dashed":""}" d=${i.join("")} fill="none" stroke=${e.color}
            style="stroke-width:${r}px"></path>`:Z}
  </g>`}(e,c.scales,d,u))}`,label:m,overlay:R`${"over"===s.header?Ac(a):Z}
      ${p?vd(t,l,c.scales,cd(t.host),vc(t),h):Z}`,hover:p?md(t,o.range,l.map(e=>e.points)):void 0}))}},yk=["line","area","column"];function vk(e,t){return e.config.spark??t.spark??"line"}function _k(e){const t=e.period??{},o=(t.last??24)*({hour:1,day:24,week:168,month:720}[t.unit??"hour"]??1);return(t.calendar?"day"===t.calendar:o<=48)?"hour":"day"}function bk(e,t){return void 0===e.group_by&&0!==t.length&&t.every(e=>"column"===e)?{...e,group_by:_k(e),aggregate:e.aggregate??"mean"}:e}function xk(e,t,o,r){return un(e,xr(_k(t),o.start,o.end,$r(r)),t.aggregate??"mean",Date.now())}function wk(e,t,o,r){const n=ac(e.points,120),a=n.filter(e=>null!==e.v).map(e=>e.v),i=function(e,t){if(0===e.length)return;let o=Math.min(...e),r=Math.max(...e);return t?(o=Math.min(o,0),r=Math.max(r,0),o===r?[o,o+1]:[o,r]):([o,r]=Ws([o,r],.1),[o,r])}(a,"column"===t);if(!i)return q``;const s=Rs([o.start,o.end],[0,100]),l=Rs(i,[23,1]),c=l(Math.min(Math.max(0,i[0]),i[1]));if("column"===t){const t=[];return n.forEach((e,r)=>{if(null===e.v)return;const a=e.end??n[r+1]?.t??o.end,i=s(e.t),d=Math.max(0,Math.min(100,s(a))-i);if(d<=0)return;const u=Math.min(l(e.v),c);t.push(q`<rect x=${i+.12*d} width=${.76*d} y=${u} height=${Math.abs(l(e.v)-c)}></rect>`)}),q`<g class="spark-columns" fill=${e.color}>${t}</g>`}const d=di(n).map(e=>e.map(e=>[s(e.t),l(e.v)])),u=d.map(t=>ci(t,e.curve)).join(""),h="area"===t?d.filter(e=>e.length>1).map(t=>`${ci(t,"step"===e.curve?"straight":e.curve)}L${t[t.length-1][0]},${c}L${t[0][0]},${c}Z`).join(""):"";return q`${h?q`<path class="spark-fill" d=${h} fill=${e.color} stroke="none"></path>`:Z}
    <path class="spark-line" d=${u} fill="none" stroke=${e.color} style="stroke-width:${r}px"></path>`}const $k=[...Tf,{name:"spark",path:["spark"],default:"line"},{name:"curve",path:["curve"],default:"smooth"},{name:"line_width",path:["line_width"],default:1.5},{name:"spark_bar",path:["bar"],default:!1}];const kk=[{name:"spark",path:["spark"]},{name:"spark_color",path:["color"]}];const Mk={layout:"chart",group:"history",height:120,styles:a`
    ${zi}
    /* One grid for every row, so the sparklines line up whatever each value's width. */
    .spark-rows {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(64px, 38%) auto;
      column-gap: 12px;
    }
    .spark-rows.icons {
      grid-template-columns: auto minmax(0, 1fr) minmax(64px, 38%) auto;
    }
    .spark-rows.bars {
      grid-template-columns: minmax(0, 1fr) minmax(64px, 38%);
    }
    .spark-rows.icons.bars {
      grid-template-columns: auto minmax(0, 1fr) minmax(64px, 38%);
    }
    .spark-row {
      grid-column: 1 / -1;
      display: grid;
      grid-template-columns: subgrid;
      align-items: center;
      padding: 6px 0;
      min-height: 28px;
      border-radius: 6px;
      cursor: pointer;
    }
    .spark-row:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    .spark-row .icon {
      color: var(--state-icon-color, var(--secondary-text-color));
      --mdc-icon-size: 22px;
    }
    .spark-row .name {
      font-size: 14px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      min-width: 0;
    }
    .spark-row .value {
      font-size: 14px;
      font-weight: 500;
      white-space: nowrap;
      text-align: right;
      min-width: calc(var(--cd-value-ch, 4) * 1ch);
      font-variant-numeric: tabular-nums;
    }
    .spark-row.unavailable .value {
      color: var(--secondary-text-color);
      font-weight: 400;
      font-size: 13px;
      max-width: 7em;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    /* Narrow cards: the names keep their room, the sparklines give some up. */
    @container (max-width: 360px) {
      .spark-rows {
        grid-template-columns: minmax(0, 1fr) minmax(48px, 30%) auto;
      }
      .spark-rows.icons {
        grid-template-columns: auto minmax(0, 1fr) minmax(48px, 30%) auto;
      }
      .spark-rows.bars {
        grid-template-columns: minmax(0, 1fr) minmax(48px, 30%);
      }
      .spark-rows.icons.bars {
        grid-template-columns: auto minmax(0, 1fr) minmax(48px, 30%);
      }
    }
    .spark {
      width: 100%;
      height: 28px;
      overflow: visible;
    }
    .spark path {
      vector-effect: non-scaling-stroke;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .spark .spark-fill {
      fill-opacity: 0.22;
    }
    .spark-body {
      min-width: 0;
    }
    .spark-body .top {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 6px;
    }
    .spark-body .value {
      font-weight: 400;
      font-size: 13px;
      color: var(--secondary-text-color);
      min-width: 0;
    }
    .spark-track {
      position: relative;
      height: 8px;
      border-radius: 4px;
      overflow: hidden;
      background: var(--cd-track);
    }
    .spark-bar {
      position: absolute;
      top: 0;
      bottom: 0;
      left: calc(var(--start) * 100%);
      width: calc((var(--end) - var(--start)) * 100%);
      border-radius: 4px;
      background: var(--c-start);
      background-image: linear-gradient(90deg, var(--c-start), var(--c-end));
    }
    .spark-target {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 2px;
      left: calc(var(--target) * (100% - 2px));
      background: var(--primary-text-color);
    }
    .spark-message {
      color: var(--secondary-text-color);
      font-size: 0.875em;
      padding: 4px 0;
    }
    .spark-message.error {
      color: var(--error-color, #db4437);
    }
  `,thumbnail:()=>q`
    <path d="M4 12 L12 9 L20 13 L28 6 L36 10" fill="none" stroke="var(--primary-color, #03a9f4)"
      stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <rect x="42" y="7" width="18" height="4" rx="2" fill="var(--secondary-text-color, #888)" opacity="0.5" />
    <path d="M4 27 L12 25 L20 29 L28 23 L36 26 V32 H4 Z" fill="var(--warning-color, #f59e0b)" opacity="0.3" />
    <path d="M4 27 L12 25 L20 29 L28 23 L36 26" fill="none" stroke="var(--warning-color, #f59e0b)"
      stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <rect x="42" y="25" width="14" height="4" rx="2" fill="var(--secondary-text-color, #888)" opacity="0.5" />`,validate:function(e){fi(e);const t=[e.spark,...(e.entities??[]).map(e=>"object"==typeof e?e.spark:void 0)];for(const r of t)if(void 0!==r&&!yk.includes(r))throw new Error(`"spark" must be one of: ${yk.join(", ")}`);if(void 0!==e.bar&&"boolean"!=typeof e.bar)throw new Error('"bar" must be true or false');const o=e.line_width;if(void 0!==o&&("number"!=typeof o||o<Ui||o>Ii))throw new Error('"line_width" must be a number from 0.5 to 12')},editor:function(e){const t=rg(`sparkline|${Pf(e.config)}`,e.hass,()=>[...Df(e.hass,e.config),{type:"grid",name:"",schema:[{name:"spark",selector:Ff(e.hass,"spark",yk)},{name:"curve",selector:Ff(e.hass,"curve",ii)}]},{type:"grid",name:"",schema:[{name:"line_width",selector:ns},{name:"spark_bar",selector:{boolean:{}}}]}]);return ug(e,"chart",t,$k)},entityFields:e=>({schema:rg("sparkline-entity",e,()=>[{type:"grid",name:"",schema:[{name:"spark",selector:Ff(e,"spark",yk)},{name:"spark_color",selector:{text:{}}}]}]),fields:kk}),disconnect(e){wi(e)},render:function(e){const t=e.items.map(t=>vk(t,e.raw)),o={...e,raw:bk(e.raw,t)},r=yi(o),{show:n}=o.config,a=!0===o.raw.bar,i=o.raw.line_width??1.5,s="error"===r.status?R`<div class="spark-message error">${Ye(o.hass,"chart_error",{error:r.error??""})}</div>`:Z,l=r.series.map((s,l)=>{const c=s.entity,d=c.config.color,u=Le(d||c.band.color),h="column"===vk(c,e.raw)&&void 0===o.raw.group_by,p={...s,color:u,points:h?xk(s.points,o.raw,r.range,o.hass):s.points},m=c.config.line_width??i,f=n.name?R`<span class="name">${c.name}</span>`:Z,g=n.value||!c.available?R`<span class="value">${c.display}</span>`:Z;return R`<div
      class="entity spark-row ${a?"with-bar":""} ${c.available?"":"unavailable"}"
      data-index=${l}
      tabindex="0"
      aria-label=${c.label}
    >
      ${n.icon?R`<ha-state-icon
              class="icon"
              .hass=${o.hass}
              .stateObj=${c.stateObj}
              .icon=${pp(c)}
            ></ha-state-icon>`:Z}
      ${a?R`<div class="spark-body">
              <div class="top">${f}${g}</div>
              ${function(e,t){const o=Fe(e.band.color);return R`<div
    class="spark-track"
    style="--start:${e.span[0]};--end:${e.span[1]};--c-start:${o.start};--c-end:${o.end};--target:${e.targetPosition??0}"
  >
    <div class="spark-bar"></div>
    ${t&&null!==e.targetPosition&&e.available?R`<div class="spark-target"></div>`:Z}
  </div>`}(c,n.target)}
            </div>`:f}
      <svg
        class="spark ${"loading"===r.status?"loading":""}"
        viewBox="0 0 ${100} ${24}"
        preserveAspectRatio="none"
        role="img"
        aria-label=${Ye(o.hass,"spark_aria",{name:c.name})}
      >
        ${"ready"===r.status?wk(p,t[l],r.range,m):Z}
      </svg>
      ${a?Z:g}
    </div>`});return R`${bi(r,o)}${s}
    <div class="spark-rows ${n.icon?"icons":""} ${a?"bars":""}">${l}</div>`}},zk=["wiggle","centre","share","zero"],Ek=["inside_out","listed"];function Sk(e){return e.map(e=>null===e||!Number.isFinite(e)||e<0?0:e)}function Ak(e,t,o){const r="share"===o?function(e){const t=e[0]?.length??0,o=Array.from({length:t},(t,o)=>e.reduce((e,t)=>e+t[o],0));return e.map(e=>e.map((e,t)=>o[t]>0?e/o[t]*100:0))}(e):e,n=t.map(e=>r[e]);let a=function(e,t){const o=e[0]?.length??0,r=Array.from({length:o},(t,o)=>e.reduce((e,t)=>e+t[o],0));if("zero"===t||"share"===t)return new Array(o).fill(0);if("centre"===t)return r.map(e=>-e/2);const n=new Array(o).fill(0);for(let l=1;l<o;l++){let t=0,o=0;for(let r=0;r<e.length;r++){const n=e[r][l];let a=(n-e[r][l-1])/2;for(let t=0;t<r;t++)a+=e[t][l]-e[t][l-1];t+=n,o+=a*n}n[l]=n[l-1]-(t?o/t:0)}let a=1/0,i=-1/0;for(let l=0;l<o;l++)a=Math.min(a,n[l]),i=Math.max(i,n[l]+r[l]);const s=o?-(a+i)/2:0;return n.map(e=>e+s)}(n,o);const i=new Array(e.length);for(const s of t){const e=a.map((e,t)=>e+r[s][t]);i[s]={lower:a,upper:e},a=e}return i}function jk(e){let t=0,o=-1/0;return e.upper.forEach((r,n)=>{const a=r-e.lower[n];a>o&&(o=a,t=n)}),{at:t,thickness:Math.max(0,o)}}function Ck(e,t,o){const r=Math.min(e.range.end,t);if(e.group){const t=e.series[0]?.points??[],o=t.map((e,t)=>t).filter(e=>t[e].t<r);return{times:o.map(e=>(t[e].t+Math.min(t[e].end??t[e].t,r))/2),values:e.series.map(e=>o.map(t=>e.points[t]?.v??null))}}let n=Math.min(240,Math.max(24,Math.round(o/4)));if("statistics"===e.source){const t=Math.max(1,...e.series.map(e=>e.points.filter(e=>!e.carried).length));n=Math.min(n,t)}const a=function(e,t,o){const r=Math.max(e.start+1,Math.min(e.end,t)),n=Math.max(1,Math.round(o)),a=(r-e.start)/n,i=[];for(let s=0;s<n;s++)i.push(e.start+s*a);return i.push(r),i}(e.range,r,n);return{times:a.slice(0,-1).map((e,t)=>(e+a[t+1])/2),values:e.series.map(t=>function(e,t,o,r){return("statistics"===o?hn(e,t,"mean",r):un(e,t,"mean",r)).map(e=>e.v)}(t.points,a,e.source,r))}}function Nk(e){return e.baseline??"wiggle"}const Lk=e=>Math.round(1e4*e)/100+"%";function Fk(e,t,o,r,n,a,i){const[s,l]=r.domain,c=Ec(n.raw).compact?110:180,d=vc(n),u=e=>e/(l-s)*c,h=new Map,p=[];for(const[f,g]of e.series.entries()){const e=t[f],{at:s,thickness:l}=jk(e);if(u(l)<18)continue;const m=i[f][s],y=a?`${Gt(e.upper[s]-e.lower[s],0,n.hass)} %`:null===m?"":Kt(Gt(m,g.entity.decimals,n.hass),g.entity.unit),v=`${g.entity.name} ${y}`.trim();h.set(g.index,v),p.push({key:g.index,x:o[s]/ui*d,y:r.y((e.upper[s]+e.lower[s])/2)/hi*c,width:6.2*v.length,thickness:u(l)})}const m=function(e,t){const o=[],r=new Map;for(const n of[...e].sort((e,t)=>t.thickness-e.thickness||e.key-t.key)){if(n.width>t-4)continue;const e=Math.min(Math.max(2,n.x-n.width/2),t-n.width-2),a={left:e,right:e+n.width,top:n.y-6.5,bottom:n.y+6.5},i=o.some(e=>a.left<e.right+4&&a.right>e.left-4&&a.top<e.bottom&&a.bottom>e.top);i||(o.push(a),r.set(n.key,e))}return r}(p,d);return R`<div class="stream-labels" aria-hidden="true">
    ${p.map(t=>{const o=m.get(t.key);if(void 0===o)return Z;const r=e.series.find(e=>e.index===t.key);return R`<span
        class="stream-label ${Oe(function(e){return e.entity.config.color??pi[e.index%pi.length]}(r))}"
        style="left:${Lk(d?o/d:0)};top:${Lk(t.y/c)}"
        >${h.get(t.key)}</span
      >`})}
  </div>`}function Tk(e,t,o,r,n,a,i,s){if(void 0===i)return Z;const l=ad(o.times.map(e=>({t:e})),i);if(l<0)return Z;const c=a[l]/ui,d=rd(c,vc(e)),u=[...n].reverse().map(e=>t.series[e]),h=r.map(e=>e.upper[l]-e.lower[l]),p=o.values.reduce((e,t)=>e+Math.max(0,t[l]??0),0),m=new Set(t.series.map(e=>e.entity.unit));return R`<div class="hover-layer" aria-hidden="true">
    <div class="crosshair" style="left:${Lk(c)}"></div>
    <div class="tooltip ${d}" style=${d.startsWith("pin")?"":`left:${Lk(c)}`}>
      <div class="tooltip-time">${bl(o.times[l],e.hass)}</div>
      ${u.map(t=>R`<div class="tooltip-row">
            <span class="swatch" style="background:${t.color}"></span>
            <span class="tooltip-name">${t.entity.name}</span>
            <span class="tooltip-value">${(t=>{const r=o.values[t.index][l];if(null===r)return"—";const n=Kt(Gt(r,t.entity.decimals,e.hass),t.entity.unit);return s?`${n} · ${Gt(h[t.index],0,e.hass)} %`:n})(t)}</span>
          </div>`)}
      ${1===m.size&&t.series.length>1?R`<div class="tooltip-row total">
              <span class="tooltip-name">${Ye(e.hass,"stream_total")}</span>
              <span class="tooltip-value"
                >${Kt(Gt(p,t.series[0].entity.decimals,e.hass),t.series[0].entity.unit)}</span
              >
            </div>`:Z}
    </div>
  </div>`}const Ok=[...Tf,{name:"baseline",path:["baseline"],default:"wiggle"},{name:"stream_order",path:["stream_order"],default:"inside_out"},{name:"stream_curve",path:["curve"],default:"smooth"},{name:"stream_labels",path:["labels"],default:!0},...Vf,...Bf],Pk=new Set(["y_axis","grid_horizontal","y_min","y_max"]);function Dk(e){return e.map(e=>{const t=e;if(!Pk.has(t.name)){if(t.schema){const e=t.schema.filter(e=>!Pk.has(e.name));return e.length?{...t,schema:e}:void 0}return t}}).filter(e=>void 0!==e)}const Uk={schema:[{name:"fill_color",selector:{text:{}}}],fields:[{name:"fill_color",path:["color"]}]},Ik={layout:"chart",group:"totals",height:240,styles:a`
    ${zi}
    ${kc}
    ${_d}
    ${jc}
    .style-streamgraph .stream {
      cursor: pointer;
      stroke: var(--card-background-color, #fff);
      stroke-width: 1px;
      stroke-linejoin: round;
    }
    .stream-labels {
      position: absolute;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
    }
    .stream-label {
      position: absolute;
      transform: translateY(-50%);
      font-size: 11px;
      font-weight: 500;
      line-height: 1;
      white-space: nowrap;
      color: #fff;
    }
    .stream-label.dark {
      color: rgba(0, 0, 0, 0.8);
    }
    .stream-label.theme {
      color: var(--primary-text-color);
    }
    .tooltip-row.total {
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      margin-top: 2px;
      padding-top: 2px;
    }
  `,thumbnail:()=>q`
    <path d="M4 20 C14 12 22 14 32 16 S50 10 60 14 L60 22 C50 20 42 24 32 22 S14 22 4 24 Z"
      fill="var(--primary-color, #03a9f4)" />
    <path d="M4 24 C14 22 22 22 32 22 S50 20 60 22 L60 28 C50 30 40 34 32 30 S14 30 4 28 Z"
      fill="var(--success-color, #43a047)" />
    <path d="M4 28 C14 30 22 30 32 30 S50 30 60 28 L60 31 C50 34 40 38 32 34 S14 33 4 31 Z"
      fill="var(--warning-color, #f59e0b)" />`,validate(e){if(fi(e),Qs(e),pd(e),zc(e),void 0!==e.baseline&&!zk.includes(e.baseline))throw new Error(`"baseline" must be one of: ${zk.join(", ")}`);if(void 0!==e.stream_order&&!Ek.includes(e.stream_order))throw new Error(`"stream_order" must be one of: ${Ek.join(", ")}`);if(void 0!==e.labels&&"boolean"!=typeof e.labels)throw new Error('"labels" must be true or false')},editor:function(e){const t=function(e){const t=Nk(e);return`${Pf(e)}|${"wiggle"===t||"centre"===t?"floating":"axis"}`}(e.config),o=rg(`streamgraph|${t}`,e.hass,()=>{const o=Gf(e.hass);return[...Df(e.hass,e.config),{type:"grid",name:"",schema:[{name:"baseline",selector:Ff(e.hass,"baseline",zk)},{name:"stream_order",selector:Ff(e.hass,"stream_order",Ek)}]},{type:"grid",name:"",schema:[{name:"stream_curve",selector:Ff(e.hass,"curve",["smooth","straight","step"])},{name:"stream_labels",selector:{boolean:{}}}]},...t.endsWith("floating")?Dk(o):o,...Zf(e.hass)]});return ug(e,"chart",o,Ok)},entityFields:()=>Uk,disconnect(e){wi(e),yc(e),ud(e)},render(e){const t=Date.now(),o=yi(e,t),r=bi(o,e),n=$i(o,e),a=r===Z&&n===Z?Z:R`${r}${n}`,i=ki(o,e),s=Ec(e.raw);if(i)return Sc("over"===s.header?{...s,header:"above"}:s,a,i);const l=Nk(e.raw),c="share"===l,d="wiggle"===l||"centre"===l,u=Ck(o,t,vc(e)),h=u.values.map(Sk),p="listed"===(e.raw.stream_order??"inside_out")?h.map((e,t)=>t):function(e){const t=e.map((e,t)=>{let o=0;for(let r=1;r<e.length;r++)e[r]>e[o]&&(o=r);return{i:t,at:o,sum:e.reduce((e,t)=>e+t,0)}});t.sort((e,t)=>e.at-t.at||e.i-t.i);let o=0,r=0;const n=[],a=[];for(const i of t)o<r?(o+=i.sum,n.push(i.i)):(r+=i.sum,a.push(i.i));return[...a.reverse(),...n]}(h);const m=Ak(h,p,l),f=function(e){let t=1/0,o=-1/0;for(const r of e){for(const e of r.lower)t=Math.min(t,e);for(const e of r.upper)o=Math.max(o,e)}return t===1/0?void 0:[t,o]}(m);let g=e.raw;if(d){const[t,o]=f??[0,1],r=o>t?.04*(o-t):1;g={...e.raw,y_axis:!1,y_min:t-r,y_max:o+r,gridlines:{...e.raw.gridlines??{},horizontal:!1}}}else c?g={...e.raw,y_min:0,y_max:100}:void 0===e.raw.y_min&&(g={...e.raw,y_min:0});const y=_c({...e,raw:g},o.range,f),{scales:v}=y,_=u.times.map(e=>v.x(e)),b=e.raw.curve??"smooth",x=Math.min(o.range.end,t),w=[v.x(o.range.start),..._,v.x(x)],$=0===u.times.length?q``:q`${p.map(e=>{const t=o.series[e];return q`<path
              class="stream entity"
              data-index=${t.index}
              aria-label=${t.entity.label}
              d=${function(e,t,o,r){const n=t.map((t,r)=>[t,o.y(e.upper[r])]),a=t.map((t,r)=>[t,o.y(e.lower[r])]).reverse();return 0===n.length?"":`${ci(n,r)}L${ci(a,r).slice(1)}Z`}((e=>({lower:[e.lower[0],...e.lower,e.lower[e.lower.length-1]],upper:[e.upper[0],...e.upper,e.upper[e.upper.length-1]]}))(m[e]),w,v,b)}
              fill=${t.color}
            ></path>`})}`,k=hd(e.raw),M=Ye(e.hass,"chart_aria",{style:Ye(e.hass,"editor_style_streamgraph"),names:o.series.map(e=>e.entity.name).join(", ")}),z=u.times.map(e=>({t:e,v:0}));return Sc(s,a,$c({axes:y,ctx:{...e},content:$,label:M,overlay:R`${"over"===s.header?Ac(a):Z}
        ${!1!==e.raw.labels&&u.times.length?Fk(o,m,_,v,e,c,u.values):Z}
        ${k?Tk(e,o,u,m,p,_,cd(e.host),c):Z}`,hover:k?md(e,o.range,[z]):void 0}))}};const Hk=["columns","line"],Wk=.7;function Rk(e){return{last:14,unit:"day",...e.period??{}}}function qk(e){return e.group_by??"day"}function Bk(e,t=Date.now()){const o=Nr(Rk(e.raw)),r=e.raw.source??"statistics";const n=qk(e.raw),a=e.raw.aggregate??"mean",i=$r(e.hass),s=Fr(o,t,i,o.navigate?Or(e.host,o):0),l=_r(n,s.start,i),c=xr(n,l,s.end,i),d={start:l,end:c[c.length-1]},u=Math.min(s.end,t),h=e.items.map(e=>({entity:e.entityId,attribute:e.config.attribute,...yt(e.config),...Tt(e.config.state_map)})),p=kn(e.host,e.requestUpdate),m="statistics"===r?function(e,t,o){let r="hour";return"hour"===e?r="5minute":"day"!==e&&t.timeZone===o&&(r="day"),{period:r,types:["mean","min","max","state"],value:"mean"}}(n,i,e.hass.config?.time_zone):void 0,f=p.get(e.hass,h,{start:l,end:s.end},r,{live:s.live,statistics:m}),g=Ha(e,{start:l,end:s.end},s.live);let y=[];const v=e.items.map((t,o)=>{const n=t.config;let s;const l=gi(t,Ra(t.config,Ga(f.data.get(rn(h[o]))??[],t.conversion),g),d,u,i,e.hass);return 0===o?(y="statistics"===r?function(e,t,o){const r=[];let n=0;for(let a=0;a+1<t.length;a++){const i=t[a],s=t[a+1];for(;n<e.length&&e[n].t<i;)n++;let l=null;for(let t=n;t<e.length&&e[t].t<s;t++){const r=e[t];if(null===r.v||r.carried||i>=o)continue;const n="number"==typeof r.max?Math.max(r.max,r.v):r.v,a="number"==typeof r.min?Math.min(r.min,r.v):r.v;l?(l.high=Math.max(l.high,n),l.low=Math.min(l.low,a),l.close=r.v):l={t:i,end:s,open:r.v,high:n,low:a,close:r.v}}r.push(l)}return r}(l.points,c,u):function(e,t,o){const[r,n,a,i]=["first","max","min","last"].map(r=>un(e,t,r,o));return r.map((e,t)=>null===e.v||null===n[t].v||null===a[t].v||null===i[t].v?null:{t:e.t,end:e.end??e.t,open:e.v,high:n[t].v,low:a[t].v,close:i[t].v})}(l.points,c,u),s=y.map((e,t)=>({t:c[t],end:c[t+1],v:e?e.close:null}))):s=function(e,t,o,r,n){return"history"===r?un(e,t,o,n):"sum"===o||"change"===o?un(e,t,"change",n):hn(e,t,o,n)}(l.points,c,a,r,u),{index:o,entity:l.entity,points:s,color:Le(n.color??(0===o?pi[0]:"grey")),curve:"smooth",dash:!1}});return{status:Wa(f.status,g),error:f.error,range:d,period:o,source:r,series:v,live:s.live,back:s.back,zone:i,group:{unit:n,aggregate:a},candles:y,unit:n}}const Zk=e=>Math.round(1e4*e)/100+"%";function Vk(e,t,o,r){if(void 0===r)return Z;const n=t.series[0].points.map(e=>({t:(e.t+(e.end??e.t))/2})),a=ad(n,r);if(a<0)return Z;const i=t.candles[a],s=o(n[a].t)/ui,l=rd(s,vc(e)),c=t.series[0].entity,d=(t,o=c)=>Kt(Gt(t,o.decimals,e.hass),o.unit),u=i?[[Ye(e.hass,"candle_open"),d(i.open)],[Ye(e.hass,"candle_high"),d(i.high)],[Ye(e.hass,"candle_low"),d(i.low)],[Ye(e.hass,"candle_close"),d(i.close)]]:[[c.name,"—"]];for(const h of t.series.slice(1)){const e=h.points[a]?.v;u.push([h.entity.name,null==e?"—":d(e,h.entity),h.color])}return R`<div class="hover-layer" aria-hidden="true">
    <div class="crosshair" style="left:${Zk(s)}"></div>
    <div class="tooltip ${l}" style=${l.startsWith("pin")?"":`left:${Zk(s)}`}>
      <div class="tooltip-time">${function(e,t,o,r){if("hour"===t)return bl(e,o);const n="month"===t?{month:"long",year:"numeric",timeZone:r.timeZone}:{weekday:"day"===t?"short":void 0,day:"numeric",month:"short",timeZone:r.timeZone};let a;try{a=new Intl.DateTimeFormat(o?.locale?.language??o?.language??"en",n)}catch{a=new Intl.DateTimeFormat("en",n)}const i=a.format(e);return"week"===t?Ye(o,"candle_week_of",{date:i}):i}(t.series[0].points[a].t,t.unit,e.hass,t.zone)}</div>
      ${u.map(([e,t,o])=>R`<div class="tooltip-row">
            ${o?R`<span class="swatch" style="background:${o}"></span>`:Z}
            <span class="tooltip-name">${e}</span>
            <span class="tooltip-value">${t}</span>
          </div>`)}
    </div>
  </div>`}const Gk=[...Tf.map(e=>"period_last"===e.name?{...e,default:14}:"period_unit"===e.name?{...e,default:"day"}:"source"===e.name?{...e,default:"statistics"}:"group_by"===e.name?{name:"candle_by",path:["group_by"],default:"day"}:"aggregate"===e.name?{name:"under_aggregate",path:["aggregate"],default:"mean"}:e),{name:"up_color",path:["up_color"],default:"green"},{name:"down_color",path:["down_color"],default:"red"},{name:"underneath",path:["underneath"],default:"columns"},...Vf,...Bf];const Yk={schema:[{name:"fill_color",selector:{text:{}}}],fields:[{name:"fill_color",path:["color"]}]},Xk={layout:"chart",group:"history",height:240,styles:a`
    ${zi}
    ${kc}
    ${_d}
    ${jc}
    .candle {
      cursor: pointer;
    }
    .candle .wick {
      stroke-width: 1.5px;
    }
    .under-columns rect {
      opacity: 0.45;
    }
    .under-line {
      stroke-width: 2px;
      stroke-linejoin: round;
      opacity: 0.7;
    }
  `,thumbnail:()=>q`
    <g stroke-width="1.5">
      <line x1="12" x2="12" y1="8" y2="26" stroke="var(--error-color, #db4437)" />
      <rect x="8" y="11" width="8" height="10" fill="var(--error-color, #db4437)" />
      <line x1="26" x2="26" y1="14" y2="32" stroke="var(--error-color, #db4437)" />
      <rect x="22" y="18" width="8" height="9" fill="var(--error-color, #db4437)" />
      <line x1="40" x2="40" y1="10" y2="30" stroke="var(--success-color, #43a047)" />
      <rect x="36" y="14" width="8" height="12" fill="var(--success-color, #43a047)" />
      <line x1="54" x2="54" y1="4" y2="22" stroke="var(--success-color, #43a047)" />
      <rect x="50" y="7" width="8" height="10" fill="var(--success-color, #43a047)" />
    </g>`,validate(e){fi(e),Qs(e),pd(e),zc(e),Nr(Rk(e));for(const t of["up_color","down_color"])if(void 0!==e[t]&&("string"!=typeof e[t]||""===e[t]))throw new Error(`"${t}" must be a colour name or CSS colour`);if(void 0!==e.underneath&&!Hk.includes(e.underneath))throw new Error(`"underneath" must be one of: ${Hk.join(", ")}`)},editor:function(e){const t=rg(`candlestick|${e.config.period?.calendar?"calendar":"rolling"}`,e.hass,()=>{return[...(t=e.hass,o=e.config,Df(t,{...o,group_by:qk(o)}).map(e=>{const o=e;return o.schema?.some(e=>"group_by"===e.name)?{...o,schema:[{name:"candle_by",selector:Ff(t,"group_by",sn)},{name:"under_aggregate",selector:Ff(t,"aggregate",ln)}]}:e})),{type:"grid",name:"",schema:[{name:"up_color",selector:{text:{}}},{name:"down_color",selector:{text:{}}}]},{name:"underneath",selector:Ff(e.hass,"underneath",Hk)},...Gf(e.hass),...Zf(e.hass)];var t,o});return ug(e,"chart",t,Gk)},entityFields:()=>Yk,disconnect(e){wi(e),yc(e),ud(e)},render(e){const t=oi(Bk(e),e,e=>0===e.index),o=bi(t,e),r=$i(t,e),n=o===Z&&r===Z?Z:R`${o}${r}`,a=ki(t,e),i=Ec(e.raw);if(a)return Sc("over"===i.header?{...i,header:"above"}:i,n,a);const s=_c(e,t.range,function(e){let t=1/0,o=-1/0;for(const r of e)r&&(t=Math.min(t,r.low),o=Math.max(o,r.high));return t===1/0?void 0:[t,o]}(t.candles)),l=t.series.length>1;l&&(s.scales.y=Rs(s.value.domain,[146,0]));const{x:c,y:d}=s.scales,u=Le(e.raw.up_color??"green"),h=Le(e.raw.down_color??"red"),p=t.series[0],m=t.candles.map(e=>{if(!e)return Z;const t=c(e.t),o=c(e.end)-t,r=t+o/2,n=e.close>=e.open?u:h,a=d(Math.max(e.open,e.close)),i=Math.max(1.5,d(Math.min(e.open,e.close))-a);return q`<g
        class="candle entity ${e.close>=e.open?"up":"down"}"
        data-index="0"
        aria-label=${p.entity.label}
      >
        <line class="wick" x1=${r} x2=${r} y1=${d(e.high)} y2=${d(e.low)} stroke=${n}></line>
        <rect class="body" x=${t+o*(1-Wk)/2} width=${o*Wk} y=${a} height=${i} fill=${n}></rect>
      </g>`}),f=e.raw.underneath??"columns",g=q`${l?function(e,t,o){const r=e.series.slice(1);return q`${r.map((e,n)=>{const a=e.points.map(e=>e.v).filter(e=>null!==e),i=Math.min(0,...a),s=Math.max(0,...a),l=Rs([i,s===i?i+1:s],[hi,156]);if("line"===o){const o=di(e.points).map(e=>ci(e.map(e=>[t((e.t+(e.end??e.t))/2),l(e.v)]),"straight")).join("");return q`<path class="under-line entity" data-index=${e.index} d=${o} fill="none" stroke=${e.color}></path>`}return q`<g class="under-columns entity" data-index=${e.index} fill=${e.color}>
      ${e.points.map(e=>{if(null===e.v)return Z;const o=t(e.t),a=t(e.end??e.t)-o,i=a*Wk/r.length,s=o+a*(1-Wk)/2+n*i,c=l(Math.max(0,e.v));return q`<rect x=${s} width=${Math.max(.5,.9*i)} y=${c} height=${Math.max(0,l(Math.min(0,e.v))-c)}></rect>`})}
    </g>`})}`}(t,c,f):Z}${m}`,y=hd(e.raw),v=Ye(e.hass,"chart_aria",{style:Ye(e.hass,"editor_style_candlestick"),names:t.series.map(e=>e.entity.name).join(", ")}),_=p.points.map(e=>({t:(e.t+(e.end??e.t))/2,v:e.v}));return Sc(i,n,$c({axes:s,ctx:e,content:g,label:v,overlay:R`${"over"===i.header?Ac(n):Z}
        ${y?Vk(e,t,c,cd(e.host)):Z}`,hover:y?md(e,t.range,[_]):void 0}))}},Kk=["horizontal","vertical"],Jk=1e3,Qk=100,eM=e=>"number"==typeof e&&Number.isFinite(e),tM=[{name:"orientation",path:["orientation"],default:"horizontal"},{name:"value_axis",path:["value_axis"],default:!0},{name:"value_grid",path:["value_grid"],default:!0},{name:"value_min",path:["value_min"]},{name:"value_max",path:["value_max"]},{name:"tooltip",path:["tooltip"],default:!0},{name:"compact",path:["compact"],default:!1}];function oM(e){return[{name:"orientation",selector:Ff(e,"orientation",Kk)},{type:"grid",name:"",schema:[{name:"value_axis",selector:{boolean:{}}},{name:"value_grid",selector:{boolean:{}}},{name:"value_min",selector:{number:{mode:"box",step:"any"}}},{name:"value_max",selector:{number:{mode:"box",step:"any"}}}]},{type:"grid",name:"",schema:[{name:"tooltip",selector:{boolean:{}}},{name:"compact",selector:{boolean:{}}}]}]}function rM(e){for(const t of["compact","tooltip"])if(void 0!==e[t]&&"boolean"!=typeof e[t])throw new Error(`"${t}" must be true or false`);if(void 0!==e.orientation&&!Kk.includes(e.orientation))throw new Error(`"orientation" must be one of: ${Kk.join(", ")}`);for(const t of["value_axis","value_grid"])if(void 0!==e[t]&&"boolean"!=typeof e[t])throw new Error(`"${t}" must be true or false`);for(const t of["value_min","value_max"])if(void 0!==e[t]&&!eM(e[t]))throw new Error(`"${t}" must be a number`);if(eM(e.value_min)&&eM(e.value_max)&&e.value_min>=e.value_max)throw new Error('"value_min" must be below "value_max"')}function nM(e){return{orientation:e.orientation??"horizontal",axis:!1!==e.value_axis,grid:!1!==e.value_grid,min:eM(e.value_min)?e.value_min:void 0,max:eM(e.value_max)?e.value_max:void 0}}function aM(e){return Math.min(140,Math.max(64,Math.round(.3*(e-32))))}function iM(e,t,o,r=64){const n=nM(e.raw),a=!0===e.raw.compact,i=gc(e),s=Math.max(1,t);if("horizontal"===n.orientation){const e=Rs(o.domain,[0,Jk]);return{orientation:n.orientation,count:s,width:Jk,height:s*Qk,at:(t,o,r=0)=>[e(t),(o+.5+r)*Qk],valuePx:Math.max(40,i-32-aM(i)-8),bandPx:Math.min(a?Math.round(.69*r):r,s>12?28:s>6?40:1/0)}}const l=Rs(o.domain,[Jk,0]),c=Math.max(40,i-32-(n.axis?40:0));return{orientation:n.orientation,count:s,width:s*Qk,height:Jk,at:(e,t,o=0)=>[(t+.5+o)*Qk,l(e)],valuePx:a?110:180,bandPx:c/s}}function sM(e,t){return"horizontal"===t?Math.max(2,Math.min(8,Math.floor(e/64))):e>140?4:3}function lM(e,t,o,r){const n=nM(t),a=al(e,{min:n.min,max:n.max},o);return{domain:a.domain,ticks:a.ticks,format:e=>Gt(e,a.decimals,r)}}function cM(e,t){const o=function(e){for(const t of[1,2,3,4,6,12])if(t>=e)return t;return Math.max(12,tl(e,1))}(24/Math.max(1,e)),r=[];for(let i=0;i<=24;i+=o)r.push(i);let n;const a={hour:"numeric",minute:"2-digit",timeZone:"UTC",hour12:gl(t)};try{n=new Intl.DateTimeFormat(t?.locale?.language??t?.language??"en",a)}catch{n=new Intl.DateTimeFormat("en",a)}return{domain:[0,24],ticks:r,format:e=>n.format(Date.UTC(2e3,0,1,0,Math.round(60*e)))}}const dM=e=>Math.round(1e4*e)/100+"%",uM=new WeakMap;function hM(e){return uM.get(e)}function pM(e){uM.delete(e)}function mM(e,t,o,r,n){const a=(t+.5)/e.count,i="horizontal"===e.orientation?a>.5?`top:auto;bottom:${dM(1-t/e.count)};right:0`:`top:${dM((t+1)/e.count)};right:0`:a>.5?`top:0;right:${dM(1-t/e.count)}`:`top:0;left:${dM((t+1)/e.count)}`;return R`<div class="hover-layer" aria-hidden="true">
    <div class="tooltip band-tooltip" style=${i}>
      <div class="tooltip-time"><span class="swatch" style="background:${n}"></span> ${o}</div>
      ${r.map(([e,t])=>R`<div class="tooltip-row">
            <span class="tooltip-name">${e}</span>
            <span class="tooltip-value">${t}</span>
          </div>`)}
    </div>
  </div>`}function fM({ctx:e,geometry:t,categories:o,scale:r,content:n,label:a,overlay:i=Z,hover:s=!1}){const l=nM(e.raw),c="horizontal"===t.orientation,d=r.ticks.filter(e=>e>=r.domain[0]&&e<=r.domain[1]),u=l.grid?q`<g class="grid">${d.map(e=>{const[o,r]=t.at(e,0);return c?q`<line x1=${o} x2=${o} y1="0" y2=${t.height}></line>`:q`<line x1="0" x2=${t.width} y1=${r} y2=${r}></line>`})}</g>`:Z,h=l.axis&&d.length?R`<div class="cat-axis">
          ${c?Z:R`<span class="cat-sizer" aria-hidden="true"
                  >${d.map(r.format).reduce((e,t)=>t.length>e.length?t:e,"")}</span
                >`}
          ${d.map(e=>{const o=(e=>{const[o,r]=t.at(e,0);return c?o/t.width:r/t.height})(e);return R`<span class="axis-label ${c?o<.04?"start":o>.96?"end":"":o<.08?"top":""}" style="${c?"left":"top"}:${dM(o)}"
              >${r.format(e)}</span
            >`})}
        </div>`:Z,p=s?function(e,t){const o=t=>{uM.get(e.host)!==t&&(void 0===t?uM.delete(e.host):uM.set(e.host,t),e.requestUpdate())};return{move(e){const r=e.currentTarget.getBoundingClientRect(),n="horizontal"===t.orientation,a=n?r.height:r.width,i=n?e.clientY-r.top:e.clientX-r.left;a>0&&o(Math.min(t.count-1,Math.max(0,Math.floor(i/a*t.count))))},leave(){o(void 0)}}}(e,t):void 0,m=R`<div class="cat-labels">
    ${o.map(e=>R`<div class="entity cat-label" data-index=${e.index} tabindex="0" aria-label=${e.label}>
          <span class="cat-name"><span class="swatch" style="background:${e.color}"></span>${e.name}</span>
          ${e.detail?R`<span class="cat-detail">${e.detail}</span>`:Z}
        </div>`)}
  </div>`,f=c?`height:${t.count*t.bandPx}px`:`height:${t.valuePx}px`,g=c&&t.bandPx<40;return R`<div
    class="cat-plot ${t.orientation} ${h===Z?"":"has-axis"} ${g?"dense":""}"
  >
    ${c?m:h}
    <div
      class="plot-area ${s?"hoverable":""}"
      style=${f}
      @pointerdown=${p?.move}
      @pointermove=${p?.move}
      @pointerleave=${p?.leave}
      @pointercancel=${p?.leave}
    >
      <svg
        class="plot"
        viewBox="0 0 ${t.width} ${t.height}"
        preserveAspectRatio="none"
        role="img"
        aria-label=${a}
      >
        ${u}
        <g class="cat-content">${n}</g>
      </svg>
      ${i}
    </div>
    ${c?h:m}
  </div>`}const gM=a`
  .cat-plot {
    display: grid;
    gap: 0 8px;
  }
  .cat-plot.horizontal {
    grid-template-columns: clamp(64px, 30%, 140px) minmax(0, 1fr);
  }
  .cat-plot.vertical {
    grid-template-columns: auto minmax(0, 1fr);
  }
  .cat-plot .plot-area {
    position: relative;
    min-width: 0;
  }
  .cat-plot.horizontal .plot-area,
  .cat-plot.vertical .plot-area {
    grid-column: 2;
    grid-row: 1;
  }
  .cat-plot .plot {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .cat-plot .plot path,
  .cat-plot .plot line,
  .cat-plot .plot rect {
    vector-effect: non-scaling-stroke;
  }
  .cat-plot .grid line {
    stroke: var(--divider-color, rgba(127, 127, 127, 0.25));
    stroke-width: 1;
  }
  .cat-content {
    opacity: 0;
    transition: opacity var(--cd-duration) var(--cd-easing);
  }
  :host([ready]) .cat-content {
    opacity: 1;
  }
  :host([static]) .cat-content {
    transition: none;
  }
  .cat-labels {
    display: flex;
    min-width: 0;
  }
  .horizontal .cat-labels {
    grid-column: 1;
    grid-row: 1;
    flex-direction: column;
  }
  .vertical .cat-labels {
    grid-column: 2;
    grid-row: 2;
    padding-top: 4px;
  }
  .cat-label {
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-width: 0;
    flex: 1 1 0;
    cursor: pointer;
    border-radius: 4px;
  }
  .vertical .cat-label {
    align-items: center;
    text-align: center;
  }
  .cat-label:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 1px;
  }
  .cat-name,
  .cat-detail {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 100%;
  }
  .cat-name {
    font-size: 0.875em;
  }
  .cat-name .swatch {
    display: inline-block;
    width: 8px;
    height: 8px;
    margin-right: 6px;
    vertical-align: middle;
  }
  .cat-detail {
    font-size: 0.75em;
    color: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
  }
  .frame.compact .cat-detail,
  .cat-plot.dense .cat-detail {
    display: none;
  }
  .cat-axis {
    position: relative;
  }
  .horizontal .cat-axis {
    grid-column: 2;
    grid-row: 2;
    height: 18px;
  }
  .horizontal .cat-axis .axis-label {
    top: 5px;
    transform: translateX(-50%);
  }
  .horizontal .cat-axis .axis-label.start {
    transform: none;
  }
  .horizontal .cat-axis .axis-label.end {
    transform: translateX(-100%);
  }
  .vertical .cat-axis {
    grid-column: 1;
    grid-row: 1;
    min-width: 24px;
  }
  .vertical .cat-axis .axis-label {
    right: 0;
    transform: translateY(-50%);
  }
  .vertical .cat-axis .axis-label.top {
    transform: none;
  }
  .cat-plot .axis-label {
    position: absolute;
    font-size: 11px;
    line-height: 1;
    color: var(--secondary-text-color);
    white-space: nowrap;
    pointer-events: none;
    font-variant-numeric: tabular-nums;
  }
  .cat-sizer {
    display: block;
    height: 0;
    overflow: hidden;
    visibility: hidden;
    font-size: 11px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .band-tooltip {
    position: absolute;
    min-width: 120px;
  }
  .band-tooltip .tooltip-time {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .band-tooltip .swatch {
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }
`;function yM(e,t,o){const r=[];for(let n=0;n<e.length;n++){const a=e[n];if(null===a.v||!Number.isFinite(a.v))continue;const i=n+1<e.length?e[n+1].t:o;if(t&&n>0&&n===e.length-1&&a.t>=o)continue;const s=t?Math.max(1,Math.min(i,o)-a.t):1;r.push({t:a.t,v:a.v,w:s,real:!0!==a.carried})}return r}function vM(e,t,o){const r=yM(e,t,o),n=r.filter(e=>e.real).map(e=>({...e,w:1}));if(n.length||!t)return{readings:n};const a=r.find(e=>!e.real);return a?{readings:[{...a,w:1,real:!0}],held:a.v}:{readings:n}}function _M(e){return[...e].sort((e,t)=>e.v-t.v)}function bM(e,t){const o=e.length;if(0===o)return Number.NaN;if(1===o)return e[0].v;const r=e.reduce((e,t)=>e+t.w,0),n=Math.min(1,Math.max(0,t))*r;let a=0,i=-1/0,s=e[0].v;for(const l of e){const e=a+l.w/2;if(n<=e)return i===-1/0?l.v:s+(l.v-s)*(n-i)/(e-i||1);a+=l.w,i=e,s=l.v}return e[o-1].v}function xM(e){if(0===e.length)return;const t=_M(e),o=bM(t,.25),r=bM(t,.5),n=bM(t,.75),a=1.5*(n-o),i=t.filter(e=>e.v>=o-a&&e.v<=n+a),s=t.reduce((e,t)=>e+t.w,0);return{n:e.length,min:t[0].v,max:t[t.length-1].v,q1:o,median:r,q3:n,low:i.length?i[0].v:o,high:i.length?i[i.length-1].v:n,mean:s>0?t.reduce((e,t)=>e+t.v*t.w,0)/s:r}}function wM(e){const t=e.length;if(0===t)return 1;const o=_M(e),r=o.reduce((e,t)=>e+t.w,0),n=o.reduce((e,t)=>e+t.v*t.w,0)/r,a=Math.sqrt(o.reduce((e,t)=>e+t.w*(t.v-n)**2,0)/r),i=bM(o,.75)-bM(o,.25),s=i>0?Math.min(a,i/1.34):a,l=o.reduce((e,t)=>e+t.w*t.w,0),c=l>0?r*r/l:t;let d=1/0;for(let h=1;h<o.length;h++){const e=o[h].v-o[h-1].v;e>0&&e<d&&(d=e)}const u=.9*s*Math.max(1,c)**-.2;return u>0?Math.max(u,d===1/0?0:d):d!==1/0?d:.01*Math.abs(n)||1}function $M(e,t,o,r=64){if(0===e.length)return[];let n=1/0,a=-1/0;for(const u of e)n=Math.min(n,u.v),a=Math.max(a,u.v);const i=Math.max(o[0],n-2*t),s=Math.min(o[1],a+2*t);if(!(s>i))return[];const l=Array.from({length:r+1},(e,t)=>i+(s-i)*t/r),c=function(e,t,o){const r=e.reduce((e,t)=>e+t.w,0);if(0===r||t<=0)return o.map(()=>0);const n=1/(r*t*Math.sqrt(2*Math.PI));return o.map(o=>{let r=0;for(const n of e){const e=(o-n.v)/t;e>-6&&e<6&&(r+=n.w*Math.exp(-.5*e*e))}return r*n})}(e,t,l),d=Math.max(...c);return l.map((e,t)=>({x:e,d:d>0?c[t]/d:0}))}function kM(e){const t=43758.5453*Math.sin(12.9898*(e+1));return t-Math.floor(t)-.5}function MM(e,t){const o=e.filter(e=>e.real);if(o.length<=t)return o;const r=[];for(let n=0;n<t;n++)r.push(o[Math.floor(n*o.length/t)]);return r}const zM=["violin","raincloud"],EM=["none","day","week","month"],SM=.42;function AM(e){const t=e.shape??"violin";return{shape:t,box:!1!==e.box,readings:e.readings??"raincloud"===t,bandwidth:"number"==typeof e.bandwidth?e.bandwidth:void 0,split:e.split_by??"none"}}function jM(e,t,o,r){const n="month"===t?{month:"short",year:"numeric",timeZone:o.timeZone}:{weekday:"day"===t?"short":void 0,day:"numeric",month:"short",timeZone:o.timeZone};try{return new Intl.DateTimeFormat(r?.locale?.language??r?.language??"en",n).format(e)}catch{return new Intl.DateTimeFormat("en",n).format(e)}}const CM=(e,t,o)=>e?Kt(Gt(e.median,t.entity.decimals,o),t.entity.unit):"";function NM(e,t,o,r,n,a,i){const s=(e,t)=>e?Ye(i,"violin_median",{value:CM(e,t,i)}):Ye(i,"violin_none");if("none"===o.split)return e.map((e,o)=>{const r=xM(t[o]);return{series:e,readings:t[o],summary:r,name:e.entity.name,detail:s(r,e)}});const l=e.map((e,o)=>function(e,t,o){const r=t.slice(0,-1).map(()=>[]);for(const n of e)for(let e=0;e+1<t.length;e++){const a=t[e],i=t[e+1];if(!o){n.t>=a&&n.t<i&&r[e].push(n);continue}const s=Math.min(i,n.t+n.w)-Math.max(a,n.t);s<=0||r[e].push({t:Math.max(a,n.t),v:n.v,w:s,real:n.real&&n.t>=a})}return r}(t[o],r,n)),c=[];for(let d=0;d+1<r.length;d++)for(let t=0;t<e.length;t++){const n=l[t][d];if(0===n.length)continue;const u=xM(n),h=jM(r[d],o.split,a,i);c.push({series:e[t],readings:n,summary:u,name:e.length>1?`${h} · ${e[t].entity.name}`:h,detail:s(u,e[t])})}return c}function LM(e,t,o,r,n=0,a=.42){if(0===e.length)return"";const i=e.map(e=>t.at(e.x,o,n-e.d*a)),s=e.map(e=>t.at(e.x,o,r?n:n+e.d*a));return function(e,t){const o=e=>Math.round(100*e)/100;return`${[...e,...[...t].reverse()].map(([e,t],r)=>`${r?"L":"M"}${o(e)},${o(t)}`).join("")}Z`}(i,s)}function FM(e,t,o,r,n){const{summary:a,series:i}=e;if(!a)return q``;const s=r.bandwidth??wM(e.readings),l=$M(e.readings,s,n),c="raincloud"===r.shape,d=Math.min(1,110/o.bandPx),u=q`<path class="shape" d=${LM(l,o,t,c,c?-.04*d:0,(c?.44:SM)*d)}
    fill=${i.color} stroke=${i.color}></path>`,h=c?.08*d:0,p=function([e,t],[o,r]){return{x:Math.min(e,o),y:Math.min(t,r),width:Math.abs(o-e),height:Math.abs(r-t)}}(o.at(a.q1,t,h-.045*d),o.at(a.q3,t,h+.045*d)),[m,f]=o.at(a.low,t,h),[g,y]=o.at(a.high,t,h),v=r.box?q`<g class="box">
        <line class="whisker" x1=${m} y1=${f} x2=${g} y2=${y} stroke=${i.color}></line>
        <rect class="iqr" x=${p.x} y=${p.y} width=${p.width} height=${p.height} fill=${i.color}></rect>
        <path class="median" d=${Ri([o.at(a.median,t,h)])}></path>
      </g>`:Z,_=r.readings?q`<path class="dots" stroke=${i.color} d=${Ri(MM(e.readings,300).map((e,r)=>o.at(e.v,t,d*function(e,t,o){return o?.3+.22*kM(e):1.6*kM(e)*SM*t}(r,function(e,t){if(0===e.length)return 0;let o=0;for(;o<e.length-1&&e[o+1].x<t;)o++;const r=e[o],n=e[Math.min(e.length-1,o+1)];return n.x===r.x?r.d:r.d+(n.d-r.d)*(t-r.x)/(n.x-r.x)}(l,e.v),c))))}></path>`:Z;return q`<g class="group">${u}${v}${_}</g>`}const TM=(e,t,o)=>{const r=e=>Gt(e,t.entity.decimals,o),n=e=>Kt(e,t.entity.unit);return[[Ye(o,"dist_median"),n(r(e.median))],[Ye(o,"dist_middle"),n(`${r(e.q1)} – ${r(e.q3)}`)],[Ye(o,"dist_range"),n(`${r(e.min)} – ${r(e.max)}`)],[Ye(o,"dist_count"),Gt(e.n,0,o)]]},OM=[...Tf,{name:"shape",path:["shape"],default:"violin"},{name:"box",path:["box"],default:!0},{name:"split_by",path:["split_by"],default:"none"},{name:"bandwidth",path:["bandwidth"]},...tM],PM=new Map;const DM={schema:[{name:"fill_color",selector:{text:{}}}],fields:[{name:"fill_color",path:["color"]}]},UM={layout:"chart",group:"distribution",height:240,styles:a`
    ${zi}
    ${_d}
    ${jc}
    ${gM}
    .style-violin .shape {
      fill-opacity: 0.35;
      stroke-width: 1.5px;
      stroke-linejoin: round;
    }
    .style-violin .whisker {
      stroke-width: 1.5px;
    }
    .style-violin .median {
      stroke: var(--card-background-color, #fff);
      stroke-width: 6px;
      stroke-linecap: round;
    }
    .style-violin .dots {
      fill: none;
      stroke-width: 4px;
      stroke-linecap: round;
      stroke-opacity: 0.7;
    }
  `,thumbnail:()=>q`
    <path d="M6 14 C14 6 22 6 32 10 S50 6 58 14 C50 22 42 18 32 18 S14 22 6 14 Z"
      fill="var(--primary-color, #03a9f4)" fill-opacity="0.4" stroke="var(--primary-color, #03a9f4)" stroke-width="1.5" />
    <line x1="18" x2="46" y1="14" y2="14" stroke="var(--primary-color, #03a9f4)" stroke-width="1.5" />
    <rect x="26" y="12" width="12" height="4" fill="var(--primary-color, #03a9f4)" />
    <path d="M10 32 C18 24 26 22 34 26 S50 26 56 32 Z" fill="var(--success-color, #43a047)" fill-opacity="0.4"
      stroke="var(--success-color, #43a047)" stroke-width="1.5" />
    <g fill="var(--success-color, #43a047)"><circle cx="20" cy="36" r="1.3" /><circle cx="28" cy="37" r="1.3" />
      <circle cx="34" cy="35.5" r="1.3" /><circle cx="42" cy="37" r="1.3" /></g>`,validate(e){if(fi(e),pd(e),rM(e),void 0!==e.shape&&!zM.includes(e.shape))throw new Error(`"shape" must be one of: ${zM.join(", ")}`);if(void 0!==e.split_by&&!EM.includes(e.split_by))throw new Error(`"split_by" must be one of: ${EM.join(", ")}`);for(const o of["box","readings"])if(void 0!==e[o]&&"boolean"!=typeof e[o])throw new Error(`"${o}" must be true or false`);const t=e.bandwidth;if(void 0!==t&&!("number"==typeof t&&Number.isFinite(t)&&t>0))throw new Error('"bandwidth" must be a number above 0')},editor:function(e){const t=AM(e.config),o=rg(`violin|${Pf(e.config)}`,e.hass,()=>[...Df(e.hass,e.config),{type:"grid",name:"",schema:[{name:"shape",selector:Ff(e.hass,"shape",zM)},{name:"split_by",selector:Ff(e.hass,"split_by",EM)}]},{type:"grid",name:"",schema:[{name:"box",selector:{boolean:{}}},{name:"readings",selector:{boolean:{}}}]},{name:"bandwidth",selector:{number:{min:0,mode:"box",step:"any"}}},...oM(e.hass)]);return ug(e,"chart",o,function(e){let t=PM.get(e);return t||(t=[...OM,{name:"readings",path:["readings"],default:"raincloud"===e}],PM.set(e,t)),t}(t.shape))},entityFields:()=>DM,disconnect(e){wi(e),yc(e),pM(e)},render(e){const t=Date.now(),o=yi(e,t),r=bi(o,e),n={...Ec(e.raw),header:"above"},a=ki(o,e);if(a)return Sc(n,r,a);const i=AM(e.raw),s=Math.min(o.range.end,t),l="history"===o.source&&!o.group,c=o.series.map(e=>yM(e.points,l,s)),d="none"===i.split?[]:xr(i.split,o.range.start,s,o.zone),u=NM(o.series,c,i,d,l,o.zone,e.hass);let h=1/0,p=-1/0;for(const k of u){if(!k.summary)continue;const e=i.bandwidth??wM(k.readings);h=Math.min(h,k.summary.min-e),p=Math.max(p,k.summary.max+e)}const m=nM(e.raw),f=iM(e,u.length,{domain:[0,1]}),g=lM(h===1/0?void 0:[h,p],e.raw,sM(f.valuePx,m.orientation),e.hass),y=iM(e,u.length,g),v=q`${u.map((e,t)=>FM(e,t,y,i,g.domain))}`,_=u.map(e=>({index:e.series.index,name:e.name,detail:e.detail,color:e.series.color,label:`${e.name}, ${e.detail}`})),b=hd(e.raw),x=b?hM(e.host):void 0,w=void 0===x?void 0:u[x],$=Ye(e.hass,"chart_aria",{style:Ye(e.hass,"raincloud"===i.shape?"violin_raincloud":"editor_style_violin"),names:o.series.map(e=>e.entity.name).join(", ")});return Sc(n,r,fM({ctx:e,geometry:y,categories:_,scale:g,content:v,label:$,hover:b,overlay:w?.summary&&void 0!==x?mM(y,x,w.name,TM(w.summary,w.series,e.hass),w.series.color):Z}))}},IM=.75;function HM(e){const t=e.map((e,t)=>t).sort((t,o)=>e[t].at-e[o].at||t-o),o=new Array(e.length).fill(0),r=[];let n=0;const a=function(e){let t=0;for(const o of e)o.r>t&&(t=o.r);return t}(e);for(const i of t){const{at:t,r:s}=e[i];for(;n<r.length&&t-r[n].at>s+a+IM;)n++;const l=r.slice(n).filter(e=>Math.abs(e.at-t)<e.r+s+IM),c=[0];for(const e of l){const o=e.r+s+IM,r=Math.sqrt(Math.max(0,o*o-(e.at-t)**2));c.push(e.y+r,e.y-r)}const d=c.sort((e,t)=>Math.abs(e)-Math.abs(t)||t-e).find(e=>l.every(o=>(o.at-t)**2+(o.y-e)**2>=(o.r+s+IM)**2-1e-6)),u=d??0;o[i]=u,r.push({at:t,r:s,y:u})}return o}function WM(e,t,o=1){let r=1,n=HM(e);const a=t=>function(e,t){let o=0;return e.forEach((e,r)=>{o=Math.max(o,Math.abs(t[r])+e.r)}),o}(e.map(e=>({...e,r:e.r*t})),n),i=Math.min(...e.map(e=>e.r)),s=Math.min(1,o/Math.max(i,1e-9));for(let l=0;l<4;l++){const o=a(r);if(o<=t)return{offsets:n,scale:r};const i=Math.max(s,r*Math.sqrt(t/o)*.95);if(i>=r)break;r=i,n=HM(e.map(e=>({...e,r:e.r*r})))}if(a(r)>t){const o=Math.max(0,t-Math.max(...e.map(e=>e.r*r))),a=Math.max(...n.map(Math.abs));a>0&&(n=n.map(e=>e*o/a))}return{offsets:n,scale:r}}const RM=["value","time_of_day"];function qM(e){return{placeBy:e.place_by??"value",dot:"number"==typeof e.dot_size?e.dot_size:6,sized:!0===e.size_by_value}}const BM=/^(binary_sensor|switch|input_boolean|light|fan|siren|automation)\./;function ZM(e,t,o){const r=Math.min(e.range.end,o);return e.series.map(o=>{const n="time_of_day"===t.placeBy&&BM.test(o.entity.entityId);let a,i;n?a=function(e){const t=[];let o=null;for(const r of e)null!==r.v&&(1!==r.v||1===o||r.carried||t.push(r),o=r.v);return t}(o.points).map(e=>({t:e.t,v:1,w:1,real:!0})):(({readings:a,held:i}=vM(o.points,"history"===e.source&&!e.group,r)),void 0!==i&&"time_of_day"===t.placeBy&&(a=[]));const s=MM(a,400);return{series:o,positions:s.map(o=>"time_of_day"===t.placeBy?function(e,t){const o=fr(e,t);return o.hour+o.minute/60+o.second/3600}(o.t,e.zone.timeZone):o.v),values:s.map(e=>e.v),total:void 0===i?a.length:0,events:n,...void 0===i?{}:{held:i}}})}function VM(e,t,o,r,n){if(0===e.positions.length)return q``;const a=n.dot/2,i=r.domain[1]-r.domain[0]||1,s=Math.min(...e.values),l=Math.max(...e.values),c=e.values.map(t=>{if(!n.sized||e.events)return a;const o=function(e,t,o,r){if(!(o>t))return r;const n=Math.min(1,Math.max(0,(e-t)/(o-t)));return r*Math.sqrt(.12+.88*n)}(t,s,l,a);return Math.max(.5,Math.round(o/a*6)/6)*a}),d=e.positions.map((e,t)=>({at:(e-r.domain[0])/i*o.valuePx,r:c[t]})),{offsets:u,scale:h}=WM(d,o.bandPx/2-1,1),p=new Map;return d.forEach((r,n)=>{const a=Math.round(r.r*h*2*100)/100,i=p.get(a)??[];i.push(o.at(e.positions[n],t,u[n]/o.bandPx)),p.set(a,i)}),q`<g class="swarm entity" data-index=${e.series.index} stroke=${e.series.color}>
    ${[...p].map(([e,t])=>q`<path class="dots" d=${Ri(t)} style="stroke-width:${e}px"></path>`)}
  </g>`}function GM(e,t,o,r){const n=xM(e.positions.map((e,t)=>({t:t,v:e,w:1,real:!0})));if(!n)return[];const a=n=>o?t.format(n):Kt(Gt(n,e.series.entity.decimals,r),e.series.entity.unit);return void 0!==e.held?[[Ye(r,"swarm_held"),a(e.held)]]:[[Ye(r,"dist_count"),Gt(e.total,0,r)],...e.positions.length<e.total?[[Ye(r,"swarm_shown"),Gt(e.positions.length,0,r)]]:[],[Ye(r,"dist_median"),a(n.median)],[Ye(r,"dist_middle"),`${a(n.q1)} – ${a(n.q3)}`],[Ye(r,o?"swarm_earliest_latest":"swarm_lowest_highest"),`${a(n.min)} – ${a(n.max)}`]]}const YM=[...Tf,{name:"place_by",path:["place_by"],default:"value"},{name:"dot_size",path:["dot_size"],default:6},{name:"size_by_value",path:["size_by_value"],default:!1},...tM];function XM(e){return e.map(e=>{const t=e;return t.schema?{...t,schema:t.schema.filter(e=>"value_min"!==e.name&&"value_max"!==e.name)}:e})}const KM={schema:[{name:"fill_color",selector:{text:{}}}],fields:[{name:"fill_color",path:["color"]}]},JM={layout:"chart",group:"distribution",height:260,styles:a`
    ${zi}
    ${_d}
    ${jc}
    ${gM}
    .swarm .dots {
      fill: none;
      stroke-linecap: round;
      stroke-opacity: 0.85;
    }
  `,thumbnail:()=>q`
    <g fill="var(--primary-color, #03a9f4)">
      <circle cx="10" cy="14" r="2.2" /><circle cx="16" cy="11" r="2.2" /><circle cx="16" cy="17" r="2.2" />
      <circle cx="21" cy="14" r="2.2" /><circle cx="26" cy="11" r="2.2" /><circle cx="26" cy="17" r="2.2" />
      <circle cx="31" cy="14" r="2.2" /><circle cx="44" cy="14" r="2.2" /><circle cx="52" cy="14" r="2.2" />
    </g>
    <g fill="var(--warning-color, #f59e0b)">
      <circle cx="14" cy="30" r="2.2" /><circle cx="30" cy="30" r="2.2" /><circle cx="36" cy="27" r="2.2" />
      <circle cx="36" cy="33" r="2.2" /><circle cx="41" cy="30" r="2.2" /><circle cx="46" cy="27" r="2.2" />
      <circle cx="46" cy="33" r="2.2" /><circle cx="51" cy="30" r="2.2" /><circle cx="56" cy="27" r="2.2" />
    </g>`,validate(e){if(fi(e),rM(e),void 0!==e.place_by&&!RM.includes(e.place_by))throw new Error(`"place_by" must be one of: ${RM.join(", ")}`);const t=e.dot_size;if(void 0!==t&&!("number"==typeof t&&t>=2&&t<=16))throw new Error('"dot_size" must be a number from 2 to 16');if(void 0!==e.size_by_value&&"boolean"!=typeof e.size_by_value)throw new Error('"size_by_value" must be true or false')},editor:function(e){const t=qM(e.config),o=rg(`beeswarm|${Pf(e.config)}|${t.placeBy}`,e.hass,()=>[...Df(e.hass,e.config),{name:"place_by",selector:Ff(e.hass,"place_by",RM)},{type:"grid",name:"",schema:[{name:"dot_size",selector:{number:{min:2,max:16,step:1,mode:"box",unit_of_measurement:"px"}}},{name:"size_by_value",selector:{boolean:{}}}]},..."value"===t.placeBy?oM(e.hass):XM(oM(e.hass))]);return ug(e,"chart",o,YM)},entityFields:()=>KM,disconnect(e){wi(e),yc(e),pM(e)},render(e){const t=Date.now(),o=yi(e,t),r=bi(o,e),n={...Ec(e.raw),header:"above"},a=ki(o,e);if(a)return Sc(n,r,a);const i=qM(e.raw),s=ZM(o,i,t),l=nM(e.raw),c=sM(iM(e,s.length,{domain:[0,1]},96).valuePx,l.orientation);let d;if("time_of_day"===i.placeBy)d=cM(c,e.hass);else{const t=s.flatMap(e=>e.positions);d=lM(t.length?[Math.min(...t),Math.max(...t)]:void 0,e.raw,c,e.hass)}const u=iM(e,s.length,d,96),h=q`${s.map((e,t)=>VM(e,t,u,d,i))}`,p=s.map(t=>{const o=function(e,t){if(void 0!==e.held)return Ye(t,"swarm_no_change",{value:Kt(Gt(e.held,e.series.entity.decimals,t),e.series.entity.unit)});if(0===e.total)return Ye(t,"swarm_none");const o=Gt(e.total,0,t);return Ye(t,e.events?"swarm_events":"swarm_readings",{n:o})}(t,e.hass);return{index:t.series.index,name:t.series.entity.name,detail:o,color:t.series.color,label:`${t.series.entity.name}, ${o}`}}),m=hd(e.raw),f=m?hM(e.host):void 0,g=void 0===f?void 0:s[f],y=Ye(e.hass,"chart_aria",{style:Ye(e.hass,"editor_style_beeswarm"),names:o.series.map(e=>e.entity.name).join(", ")});return Sc(n,r,fM({ctx:e,geometry:u,categories:p,scale:d,content:h,label:y,hover:m,overlay:g&&g.positions.length>0&&void 0!==f?mM(u,f,g.series.entity.name,GM(g,d,"time_of_day"===i.placeBy,e.hass),g.series.color):Z}))}},QM=["median","mean","none"];function ez(e,t){if(e.summary&&"none"!==t)return"mean"===t?e.summary.mean:e.summary.median}function tz(e,t,o){return Kt(Gt(t,e.series.entity.decimals,o),e.series.entity.unit)}function oz(e,t,o,r){if(0===e.shown.length)return q``;const n=function(e,t,o,r,n){const a=Math.max(0,o-r/Math.max(1,n));return e.map(e=>Ay(e,t)*a/2)}(e.shown.map(e=>e.t),e.series.index,r.jitter,r.dot,o.bandPx),a=e.shown.map((e,r)=>o.at(e.v,t,n[r])),i=void 0===e.held?ez(e,r.marker):void 0,s=Math.max(r.jitter,.3)/2+.06,l=void 0===i?Z:(()=>{const[e,n]=o.at(i,t,-s),[a,l]=o.at(i,t,s);return q`<line class="strip-halo" x1=${e} y1=${n} x2=${a} y2=${l}></line>
            <line class="strip-marker ${r.marker}" x1=${e} y1=${n} x2=${a} y2=${l}></line>`})();return q`<g class="strip entity" data-index=${e.series.index} stroke=${e.series.color}>
    <path class="dots" d=${Ri(a)} style="stroke-width:${r.dot}px"></path>
    ${l}
  </g>`}function rz(e,t){const o=e.summary;if(!o)return[];const r=o=>tz(e,o,t);return void 0!==e.held?[[Ye(t,"swarm_held"),r(e.held)]]:[[Ye(t,"dist_count"),Gt(e.total,0,t)],...e.shown.length<e.total?[[Ye(t,"swarm_shown"),Gt(e.shown.length,0,t)]]:[],[Ye(t,"dist_median"),r(o.median)],[Ye(t,"strip_mean"),r(o.mean)],[Ye(t,"dist_middle"),`${r(o.q1)} – ${r(o.q3)}`],[Ye(t,"dist_range"),`${r(o.min)} – ${r(o.max)}`]]}const nz=[...Tf,{name:"strip_marker",path:["marker"],default:"median"},{name:"strip_jitter",path:["jitter"],default:70},{name:"dot_size",path:["dot_size"],default:5},...tM];const az={schema:[{name:"fill_color",selector:{text:{}}}],fields:[{name:"fill_color",path:["color"]}]},iz={layout:"chart",group:"distribution",height:240,styles:a`
    ${zi}
    ${_d}
    ${jc}
    ${gM}
    .strip .dots {
      fill: none;
      stroke-linecap: round;
      stroke-opacity: 0.7;
    }
    .strip .strip-halo {
      stroke: var(--card-background-color, #fff);
      stroke-width: 5px;
      stroke-linecap: round;
    }
    .strip .strip-marker {
      stroke: var(--primary-text-color);
      stroke-width: 2px;
      stroke-linecap: round;
    }
  `,thumbnail:()=>q`
    <g fill="var(--primary-color, #03a9f4)" fill-opacity="0.6">
      ${[8,12,15,17,19,20,22,24,27,31,36].map((e,t)=>q`<circle cx=${e+6} cy=${12+7*t%5-2} r="2" />`)}
    </g>
    <g fill="var(--warning-color, #f59e0b)" fill-opacity="0.6">
      ${[24,29,32,35,37,39,41,44,48,53].map((e,t)=>q`<circle cx=${e+2} cy=${29+3*t%5-2} r="2" />`)}
    </g>
    <path d="M26 6V18M41 23V35" stroke="var(--primary-text-color, #212121)" stroke-width="2" stroke-linecap="round" />`,validate(e){if(fi(e),rM(e),void 0!==e.marker&&!QM.includes(e.marker))throw new Error(`"marker" must be one of: ${QM.join(", ")}`);const t=e.jitter;if(void 0!==t&&!("number"==typeof t&&t>=0&&t<=100))throw new Error('"jitter" must be a number from 0 to 100');const o=e.dot_size;if(void 0!==o&&!("number"==typeof o&&o>=2&&o<=16))throw new Error('"dot_size" must be a number from 2 to 16')},editor:function(e){const t=rg(`strip_plot|${Pf(e.config)}`,e.hass,()=>[...Df(e.hass,e.config),{name:"strip_marker",selector:Ff(e.hass,"strip_marker",QM)},{type:"grid",name:"",schema:[{name:"strip_jitter",selector:{number:{min:0,max:100,step:5,mode:"slider",unit_of_measurement:"%"}}},{name:"dot_size",selector:{number:{min:2,max:16,step:1,mode:"box",unit_of_measurement:"px"}}}]},...oM(e.hass)]);return ug(e,"chart",t,nz)},entityFields:()=>az,disconnect(e){wi(e),yc(e),pM(e)},render(e){const t=Date.now(),o=yi(e,t),r=bi(o,e),n={...Ec(e.raw),header:"above"},a=ki(o,e);if(a)return Sc(n,r,a);const i={jitter:("number"==typeof(s=e.raw).jitter?s.jitter:70)/100,dot:"number"==typeof s.dot_size?s.dot_size:5,marker:s.marker??"median"};var s;const l=function(e,t){const o=Math.min(e.range.end,t);return e.series.map(t=>{const{readings:r,held:n}=vM(t.points,"history"===e.source&&!e.group,o);return{series:t,shown:MM(r,2e3),summary:xM(r),total:void 0===n?r.length:0,...void 0===n?{}:{held:n}}})}(o,t),c=nM(e.raw),d=sM(iM(e,l.length,{domain:[0,1]},56).valuePx,c.orientation),u=l.flatMap(e=>e.summary?[e.summary.min,e.summary.max]:[]),h=lM(u.length?[Math.min(...u),Math.max(...u)]:void 0,e.raw,d,e.hass),p=iM(e,l.length,h,56),m=q`${l.map((e,t)=>oz(e,t,p,i))}`,f=l.map(t=>{const o=function(e,t,o){if(void 0!==e.held)return Ye(o,"swarm_no_change",{value:tz(e,e.held,o)});if(0===e.total)return Ye(o,"swarm_none");const r=ez(e,t);return void 0===r?Ye(o,"swarm_readings",{n:Gt(e.total,0,o)}):Ye(o,"mean"===t?"strip_mean_value":"strip_median_value",{value:tz(e,r,o)})}(t,i.marker,e.hass);return{index:t.series.index,name:t.series.entity.name,detail:o,color:t.series.color,label:`${t.series.entity.name}, ${o}`}}),g=hd(e.raw),y=g?hM(e.host):void 0,v=void 0===y?void 0:l[y],_=Ye(e.hass,"chart_aria",{style:Ye(e.hass,"editor_style_strip_plot"),names:o.series.map(e=>e.entity.name).join(", ")});return Sc(n,r,fM({ctx:e,geometry:p,categories:f,scale:h,content:m,label:_,hover:g,overlay:v&&v.summary&&void 0!==y?mM(p,y,v.series.entity.name,rz(v,e.hass),v.series.color):Z}))}},sz=["auto","source","target"],lz=10,cz=e=>"string"==typeof e?e.trim():"";function dz(e){return e.items.flatMap((e,t)=>{const o=e.config,r=cz(o.from),n=cz(o.to);return r&&n?[{index:t,from:r,to:n,value:e.available?e.value:null}]:[]})}const uz=new WeakMap,hz=(e,t)=>e.column>0&&e.column<t-1,pz=(e,t)=>0===e.column?"left":hz(e,t)&&e.in>0&&e.out>0?"above":"right";function mz(e,t){return R`<div class="chart-message">${Ye(t,e)}</div>`}const fz=[{name:"link_color",path:["link_color"],default:"auto"}];const gz=[{name:"from",path:["from"],default:""},{name:"to",path:["to"],default:""},{name:"flow_color",path:["color"]}],yz=[{type:"grid",name:"",schema:[{name:"from",selector:{text:{}}},{name:"to",selector:{text:{}}}]},{name:"flow_color",selector:{text:{}}}];const vz={layout:"chart",group:"totals",height:220,styles:a`
    ${zi}
    ${_d}
    .sankey-wrap {
      position: relative;
    }
    .sankey {
      display: block;
      width: 100%;
      height: auto;
      overflow: visible;
    }
    .sankey .link {
      fill-opacity: 0.35;
      transition:
        fill-opacity 0.15s ease,
        opacity var(--cd-duration) var(--cd-easing);
    }
    .sankey.dark .link {
      fill-opacity: 0.45;
    }
    .sankey.hovering .link {
      fill-opacity: 0.2;
    }
    .sankey .flow:hover .link,
    .sankey .flow:focus-visible .link,
    .sankey .flow.active .link {
      fill-opacity: 0.75;
    }
    .sankey .flow {
      cursor: pointer;
      outline: none;
    }
    .sankey .flow:focus-visible {
      box-shadow: none;
    }
    .sankey .flow:focus-visible .link {
      fill-opacity: 0.85;
    }
    :host(:not([ready])) .sankey .link {
      opacity: 0;
    }
    .sankey .node {
      transition: opacity var(--cd-duration) var(--cd-easing);
    }
    :host(:not([ready])) .sankey .node {
      opacity: 0;
    }
    :host([static]) .sankey .node {
      transition: none;
    }
    .sankey .label {
      pointer-events: none;
    }
    .sankey .name {
      fill: var(--primary-text-color);
    }
    .sankey .value {
      fill: var(--secondary-text-color);
    }
    .sankey-tip {
      pointer-events: none;
      white-space: nowrap;
      max-width: none;
      transform: translate(-50%, calc(-100% - 6px));
    }
  `,thumbnail:()=>q`
    <g fill="none" stroke-opacity="0.4">
      <path d="M10 11 C32 11 32 9 54 9" stroke="var(--primary-color, #03a9f4)" stroke-width="10" />
      <path d="M10 21 C32 21 32 25 54 25" stroke="var(--primary-color, #03a9f4)" stroke-width="10" />
      <path d="M10 32 C32 32 32 33 54 33" stroke="var(--warning-color, #f59e0b)" stroke-width="6" />
    </g>
    <rect x="6" y="6" width="4" height="20" rx="1" fill="var(--primary-color, #03a9f4)" />
    <rect x="6" y="29" width="4" height="6" rx="1" fill="var(--warning-color, #f59e0b)" />
    <rect x="54" y="4" width="4" height="10" rx="1" fill="var(--success-color, #43a047)" />
    <rect x="54" y="20" width="4" height="16" rx="1" fill="var(--purple-color, #8b6cff)" />`,validate:function(e){if(void 0!==e.link_color&&!sz.includes(e.link_color))throw new Error(`"link_color" must be one of: ${sz.join(", ")}`);const t=[];(e.entities??[]).forEach((e,o)=>{if("object"!=typeof e||null===e)return;const r=e;for(const t of["from","to"])if(void 0!==r[t]&&"string"!=typeof r[t])throw new Error(`Entity ${o+1}: "${t}" must be a node name`);const n=cz(r.from),a=cz(r.to);if(n&&a&&n===a)throw new Error(`Entity ${o+1}: "from" and "to" must be different nodes`);n&&a&&t.push([n,a])});const o=function(e){const t=new Map;for(const[a,i]of e){if(a===i)return[a,i];t.set(a,[...t.get(a)??[],i])}const o=new Map,r=[],n=e=>{if("open"===o.get(e))return[...r.slice(r.indexOf(e)),e];if("done"!==o.get(e)){o.set(e,"open"),r.push(e);for(const o of t.get(e)??[]){const e=n(o);if(e)return e}r.pop(),o.set(e,"done")}};for(const a of t.keys()){const e=n(a);if(e)return e}}(t);if(o)throw new Error(`Flows can't go round in a loop: ${o.join(" → ")}`)},editor:function(e){const t=rg(`sankey|${Hf(e.config)}`,e.hass,()=>[...Wf(e.hass,e.config),{name:"link_color",selector:Ff(e.hass,"link_color",sz)}]);return ug(e,"chart",t,[...If,...fz])},entityFields:()=>({schema:yz,fields:gz}),disconnect(e){yc(e),uz.delete(e)},render:function(e){const t=dz(e);if(!t.length)return mz("sankey_no_flows",e.hass);const o=e.items[t[0].index],r=t=>Kt(Gt(t,o.decimals,e.hass),o.unit),n=Math.max(200,gc(e)-32),{show:a}=e.config,i=function(e,t,o){const r=t<400?11:12,n=r+3,a=Sw(e,{width:t,height:200,left:0,right:0,nodeWidth:lz,gap:12}),i=a.columns,s=new Map;for(const _ of a.nodes)s.set(_.column,(s.get(_.column)??0)+1);const l=Math.max(200,44*Math.max(0,...s.values())),c=.3*t,d=e=>({name:o.name?e.name:"",value:o.value?o.format(e.value):""}),u=e=>{const t=a.nodes.filter(t=>pz(t,i)===e&&!hz(t,i)).map(e=>Math.max(Aw(d(e).name,r),Aw(d(e).value,r)));return t.length&&Math.max(...t)>0?Math.min(c,Math.max(...t))+6+3:2},h=u("left"),p=u("right"),m=a.nodes.some(e=>"above"===pz(e,i)),f=m&&(o.name||o.value)?20:0,g=Sw(e,{width:t,height:l-f,left:h,right:p,nodeWidth:lz,gap:12,above:(e,t)=>"above"===pz(e,t)&&f?20:0});for(const _ of g.nodes)_.y+=f;for(const _ of g.links)_.y0+=f,_.y1+=f;const y=i>1?(t-h-p-lz)/(i-1):t,v=[];if(o.name||o.value){for(const o of g.nodes){const e=pz(o,i),n=d(o);if("above"===e){const a=o.x+5,i=Math.min(1.6*y,2*a,2*(t-a)),s=Aw(`${n.name} ${n.value}`,r)<=i||!n.name?n.value:"",l=jw(n.name,s?i-Aw(` ${s}`,r):i,r);v.push({node:o,side:e,name:l,value:s,y:o.y-6});continue}const a=hz(o,i)?y-lz-12:("left"===e?h:p)-6-2,s=Aw(n.value,r)<=a?n.value:"";v.push({node:o,side:e,name:jw(n.name,a,r),value:s,y:o.y+o.h/2})}const e=o.name&&o.value?2*n:n;for(let t=0;t<i;t++){const o=v.filter(e=>"above"!==e.side&&e.node.column===t);Cw(o.map(e=>e.y),e,l).forEach((e,t)=>o[t].y=e)}}return{width:t,height:l,font:r,layout:g,labels:v}}(t,n,{name:a.name,value:a.value,format:r}),{layout:s}=i;if(!s.links.length)return mz(yo(e.items)?"energy_nothing_flowed":"sankey_nothing",e.hass);const l=function(e,t,o){const r=zw(e),n=new Set(r.map(e=>e.to)),a=new Map;for(const c of r)for(const e of[c.from,c.to])a.has(e)||a.set(e,"");const i=e=>"target"===t||"auto"===t&&n.has(e.from)?e.to:e.from,s=new Set;for(const c of r){const e=o(c.index);e&&!s.has(i(c))&&(a.set(i(c),Le(e)),s.add(i(c)))}[...a.keys()].forEach((e,t)=>{s.has(e)||a.set(e,Le(pi[t%pi.length]))});const l=new Map;for(const c of r){const e=o(c.index);l.set(c.index,e?Le(e):a.get(i(c)))}return{node:a,link:l}}(t,e.raw.link_color??"auto",t=>{const o=e.items[t].config.color;return"string"==typeof o&&o?o:void 0}),c=uz.get(e.host),d=t=>()=>{void 0===t?uz.delete(e.host):uz.set(e.host,t),e.requestUpdate()},u=!0===e.hass.themes?.darkMode,h=t=>Ye(e.hass,"sankey_flow",{from:t.flow.from,to:t.flow.to,value:r(t.value)}),p=Ye(e.hass,"sankey_aria",{flows:s.links.map(h).join(", ")}),m=s.links.find(e=>e.flow.index===c),f=s.links.map(t=>{const o=e.items[t.flow.index],r=Ee(o.config);return q`<g
      class="entity flow ${r?"interactive":""} ${t===m?"active":""}"
      data-index=${t.flow.index}
      tabindex=${r?0:Z}
      aria-label=${`${h(t)} (${o.name})`}
      @pointerenter=${d(t.flow.index)}
      @pointerleave=${d(void 0)}
      @focus=${d(t.flow.index)}
      @blur=${d(void 0)}
    >
      <title>${h(t)}</title>
      <path class="link" d=${function(e,t){const o=e.source.x+t,r=e.target.x,n=(o+r)/2,a=Math.max(1,e.width)/2,i=e=>Math.round(10*e)/10,[s,l,c,d]=[e.y0-a,e.y1-a,e.y1+a,e.y0+a].map(i);return`M${i(o)},${s}C${i(n)},${s} ${i(n)},${l} ${i(r)},${l}L${i(r)},${c}C${i(n)},${c} ${i(n)},${d} ${i(o)},${d}Z`}(t,lz)} fill=${l.link.get(t.flow.index)}></path>
    </g>`}),g=s.nodes.map(e=>q`<rect class="node" x=${e.x} y=${e.y} width=${lz} height=${Math.max(2,e.h).toFixed(1)} rx="2"
        fill=${l.node.get(e.name)}></rect>`);return R`<div class="sankey-wrap">
    <svg
      class="sankey ${u?"dark":""} ${m?"hovering":""}"
      viewBox="0 0 ${i.width} ${i.height}"
      role="img"
      aria-label=${p}
    >
      <g class="links">${f}</g>
      <g class="nodes">${g}</g>
      <g class="labels" aria-hidden="true">${i.labels.map(e=>function(e,t){const o=e.node;if("above"===e.side)return q`<text class="label" x=${o.x+5} y=${e.y} text-anchor="middle" font-size=${t}>
      <tspan class="name">${e.name}</tspan>${e.value?q`<tspan class="value">${e.name?" ":""}${e.value}</tspan>`:Z}
    </text>`;const r="left"===e.side?o.x-6:o.x+lz+6,n="left"===e.side?"end":"start",a=e.name&&e.value,i=t+3;return q`<text class="label" x=${r} text-anchor=${n} font-size=${t}>
    ${e.name?q`<tspan class="name" x=${r} y=${a?e.y-2:e.y+t/3}>${e.name}</tspan>`:Z}
    ${e.value?q`<tspan class="value" x=${r} y=${a?e.y-2+i:e.y+t/3}>${e.value}</tspan>`:Z}
  </text>`}(e,i.font))}</g>
    </svg>
    ${function(e,t,o,r){if(!e)return Z;const n=(e.source.x+lz+e.target.x)/2,a=(e.y0+e.y1)/2-e.width/2,i=Math.min(Math.max(n,70),t.width-70);return R`<div
    class="tooltip sankey-tip"
    aria-hidden="true"
    style="left:${i/t.width*100}%;top:${Math.max(a,0)/t.height*100}%"
  >
    <div class="tooltip-row">
      <span class="swatch" style="background:${o}"></span>
      <span class="tooltip-name">${e.flow.from} → ${e.flow.to}</span>
      <span class="tooltip-value">${r}</span>
    </div>
  </div>`}(m,i,m?l.link.get(m.flow.index):"",m?r(m.value):"")}
  </div>`}};function _z(e,t,o="none"){const r=function(e){return e.filter(e=>e.from&&e.to&&e.from!==e.to&&Ew(e.value)>0)}(e),n=new Map,a=e=>{let t=n.get(e);return t||(t={name:e,order:n.size,in:0,out:0,total:0,start:0,end:0},n.set(e,t)),t};for(const m of r){const e=Ew(m.value);a(m.from).out+=e,a(m.to).in+=e}const i=[...n.values()];for(const m of i)m.total=m.in+m.out;if("none"!==o){const e="ascending"===o?1:-1;i.sort((t,o)=>e*(t.total-o.total)||t.order-o.order)}const s=r.reduce((e,t)=>e+Ew(t.value),0);if(!i.length)return{nodes:i,ribbons:[],total:s};const l=Math.min(Math.max(0,t),180/i.length),c=360-l*i.length,d=2*s;let u=l/2;for(const m of i)m.start=u,m.end=u+m.total/d*c,u=m.end+l;const h=new Map(i.map((e,t)=>[e,t])),p=r.map(e=>({flow:e,value:Ew(e.value),source:n.get(e.from),target:n.get(e.to),s:{start:0,end:0},t:{start:0,end:0}}));for(const m of i){const e=h.get(m),t=p.flatMap((e,t)=>{const o=[];return e.source===m&&o.push({r:e,i:t,send:!0,other:e.target}),e.target===m&&o.push({r:e,i:t,send:!1,other:e.source}),o}),o=t=>(h.get(t)-e+i.length)%i.length;t.sort((e,t)=>o(t.other)-o(e.other)||Number(t.send)-Number(e.send)||e.i-t.i);const r=m.total>0?(m.end-m.start)/m.total:0;let n=m.start;for(const a of t){const e={start:n,end:n+a.r.value*r};a.send?a.r.s=e:a.r.t=e,n=e.end}}return{nodes:i,ribbons:p,total:s}}const bz=e=>(Math.abs(e)<.005?0:e).toFixed(2);function xz(e,t,o,r,n){const[a,i]=_t(e,t,o,n);return`A${bz(o)} ${bz(o)} 0 ${n-r>180?1:0} 1 ${bz(a)} ${bz(i)}`}const wz=12,$z=new WeakMap;function kz(e){return q`<text class="label" x=${e.x.toFixed(1)} text-anchor=${e.anchor} font-size=${wz}>
    ${e.name?q`<tspan class="name" x=${e.x.toFixed(1)} y=${e.y.toFixed(1)}>${e.name}</tspan>`:Z}
    ${e.value?q`<tspan class="value" x=${e.x.toFixed(1)} y=${(e.y+(e.name?15:0)).toFixed(1)}>${e.value}</tspan>`:Z}
  </text>`}function Mz(e,t){return R`<div class="chart-message">${Ye(t,e)}</div>`}const zz=[{name:"chord_pad",path:["pad"],default:3},{name:"chord_ribbon_opacity",path:["ribbon_opacity"]}];const Ez=[{name:"from",path:["from"],default:""},{name:"to",path:["to"],default:""},{name:"flow_color",path:["color"]}],Sz=[{type:"grid",name:"",schema:[{name:"from",selector:{text:{}}},{name:"to",selector:{text:{}}}]},{name:"flow_color",selector:{text:{}}}];const Az={layout:"chart",group:"totals",height:300,styles:a`
    ${zi}
    ${_d}
    .chord-wrap {
      position: relative;
    }
    .chord {
      display: block;
      width: 100%;
      height: auto;
      overflow: visible;
      --cd-ribbon-opacity: 0.35;
    }
    .chord.dark {
      --cd-ribbon-opacity: 0.45;
    }
    .chord .ribbon path {
      fill-opacity: var(--cd-ribbon-opacity);
      transition:
        fill-opacity 0.15s ease,
        opacity var(--cd-duration) var(--cd-easing);
    }
    .chord.hovering .ribbon path {
      fill-opacity: calc(var(--cd-ribbon-opacity) * 0.4);
    }
    .chord .ribbon:hover path,
    .chord .ribbon:focus-visible path,
    .chord .ribbon.active path {
      fill-opacity: 0.8;
    }
    .chord .ribbon {
      cursor: pointer;
      outline: none;
    }
    .chord .ribbon:focus-visible {
      box-shadow: none;
    }
    .chord .node {
      transition: opacity var(--cd-duration) var(--cd-easing);
    }
    :host(:not([ready])) .chord .ribbon path,
    :host(:not([ready])) .chord .node {
      opacity: 0;
    }
    :host([static]) .chord .ribbon path,
    :host([static]) .chord .node {
      transition: none;
    }
    .chord .label {
      pointer-events: none;
    }
    .chord .name {
      fill: var(--primary-text-color);
    }
    .chord .value {
      fill: var(--secondary-text-color);
    }
    .chord-tip {
      pointer-events: none;
      white-space: nowrap;
      max-width: none;
      transform: translate(-50%, calc(-100% - 6px));
    }
  `,thumbnail:()=>q`
    <g fill-opacity="0.45">
      <path d="M36.4 7.8 A13 13 0 0 1 43.3 13.5 Q32 20 38.5 31.3 A13 13 0 0 1 32 33 Q32 20 36.4 7.8Z"
        fill="var(--primary-color, #03a9f4)" />
      <path d="M44.8 17.7 A13 13 0 0 1 44.6 23.4 Q32 20 25.5 31.3 A13 13 0 0 1 19.8 24.4 Q32 20 44.8 17.7Z"
        fill="var(--warning-color, #f59e0b)" />
      <path d="M19.2 17.7 A13 13 0 0 1 23.6 10 Q32 20 35.4 7.4 A13 13 0 0 1 38.5 8.7 Q32 20 19.2 17.7Z"
        fill="var(--purple-color, #8b6cff)" />
    </g>
    <g fill="none" stroke-width="3">
      <path d="M33.1 4 A16 16 0 0 1 47 25.5" stroke="var(--primary-color, #03a9f4)" />
      <path d="M46.1 27.5 A16 16 0 0 1 29.2 35.8" stroke="var(--warning-color, #f59e0b)" />
      <path d="M27.1 35.2 A16 16 0 0 1 16.2 22.8" stroke="var(--success-color, #43a047)" />
      <path d="M16 20.6 A16 16 0 0 1 29.8 4.2" stroke="var(--purple-color, #8b6cff)" />
    </g>`,validate:function(e){if(void 0!==e.pad&&("number"!=typeof e.pad||!(e.pad>=0&&e.pad<=20)))throw new Error('"pad" must be a number of degrees from 0 to 20');if(void 0!==e.ribbon_opacity&&("number"!=typeof e.ribbon_opacity||!(e.ribbon_opacity>0&&e.ribbon_opacity<=1)))throw new Error('"ribbon_opacity" must be a number above 0, up to 1');(e.entities??[]).forEach((e,t)=>{if("object"!=typeof e||null===e)return;const o=e;for(const a of["from","to"])if(void 0!==o[a]&&"string"!=typeof o[a])throw new Error(`Entity ${t+1}: "${a}" must be a node name`);const r="string"==typeof o.from?o.from.trim():"",n="string"==typeof o.to?o.to.trim():"";if(r&&n&&r===n)throw new Error(`Entity ${t+1}: "from" and "to" must be different nodes`)})},editor:function(e){return ug(e,"chart",rg("chord",e.hass,()=>[{type:"grid",name:"",schema:[{name:"chord_pad",selector:{number:{min:0,max:20,step:1,mode:"box",unit_of_measurement:"°"}}},{name:"chord_ribbon_opacity",selector:{number:{min:.05,max:1,step:.05,mode:"slider"}}}]}]),zz)},entityFields:()=>({schema:Sz,fields:Ez}),disconnect(e){yc(e),$z.delete(e)},render:function(e){const t=dz(e);if(!t.length)return Mz("sankey_no_flows",e.hass);const o=_z(t,"number"==typeof e.raw.pad?e.raw.pad:3,e.config.sort);if(!o.ribbons.length)return Mz("sankey_nothing",e.hass);const r=e.items[t[0].index],n=t=>Kt(Gt(t,r.decimals,e.hass),r.unit),a=Math.max(200,gc(e)-32),{show:i}=e.config,s=function(e,t,o){const r=e=>({name:o.name?e.name:"",value:o.value?o.format(e.total):""}),n=t/4,a=Math.max(0,...e.nodes.map(e=>Math.max(Aw(r(e).name,wz),Aw(r(e).value,wz)))),i=o.name||o.value?Math.min(n,a)+8:4,s=Math.max(50,Math.min(120,t/2-i)),l=(o.name?1:0)+(o.value?1:0),c=l?8+15*l:4,d=Math.round(2*(s+c)),u=t/2,h=d/2,p=[];if(l)for(const m of e.nodes){const e=(m.start+m.end)/2,[o,n]=_t(u,h,s+8,e),a=Math.sin(e*Math.PI/180),i=Math.cos(e*Math.PI/180),c=a>.3?"start":a<-.3?"end":"middle",d="middle"===c?Math.min(t,2*Math.min(o,t-o)):"start"===c?t-o:o,f=r(m),g=15*l,y=i>.3?n-g:i<-.3?n:n-g/2;p.push({node:m,x:o,y:y+wz,anchor:c,name:jw(f.name,d-2,wz),value:Aw(f.value,wz)<=d?f.value:""})}return{width:t,height:d,cx:u,cy:h,r:s,labels:p}}(o,a,{name:i.name,value:i.value,format:n}),l=function(e,t){const o=new Map;for(const n of[...e.nodes].sort((e,t)=>e.order-t.order))o.set(n.name,Le(pi[n.order%pi.length]));const r=new Map;for(const n of e.ribbons){const e=t(n.flow.index);r.set(n.flow.index,e?Le(e):o.get(n.source.name))}return{node:o,ribbon:r}}(o,t=>{const o=e.items[t].config.color;return"string"==typeof o&&o?o:void 0}),c=$z.get(e.host)??{},d=t=>()=>{t?$z.set(e.host,t):$z.delete(e.host),e.requestUpdate()},u=o.ribbons.find(e=>e.flow.index===c.ribbon),h=!0===e.hass.themes?.darkMode,p=t=>Ye(e.hass,"sankey_flow",{from:t.flow.from,to:t.flow.to,value:n(t.value)}),m=Ye(e.hass,"chord_aria",{flows:o.ribbons.map(p).join(", ")}),f="number"==typeof e.raw.ribbon_opacity?e.raw.ribbon_opacity:void 0,g=s.r-10-2,y=o.ribbons.map(t=>{const o=e.items[t.flow.index],r=Ee(o.config);return q`<g
      class="entity ribbon ${r?"interactive":""} ${(e=>e===u||void 0!==c.node&&(e.source.name===c.node||e.target.name===c.node))(t)?"active":""}"
      data-index=${t.flow.index}
      tabindex=${r?0:Z}
      aria-label=${`${p(t)} (${o.name})`}
      @pointerenter=${d({ribbon:t.flow.index})}
      @pointerleave=${d(void 0)}
      @focus=${d({ribbon:t.flow.index})}
      @blur=${d(void 0)}
    >
      <title>${p(t)}</title>
      <path d=${function(e,t,o,r,n){const[a,i]=_t(e,t,o,r.start),[s,l]=_t(e,t,o,n.start);return`M${bz(a)} ${bz(i)} ${xz(e,t,o,r.start,r.end)} Q${bz(e)} ${bz(t)} ${bz(s)} ${bz(l)} ${xz(e,t,o,n.start,n.end)} Q${bz(e)} ${bz(t)} ${bz(a)} ${bz(i)}Z`}(s.cx,s.cy,g,t.s,t.t)} fill=${l.ribbon.get(t.flow.index)}></path>
    </g>`}),v=o.nodes.map(e=>q`<path class="node" d=${function(e,t,o,r,n,a){const[i,s]=_t(e,t,r,n),[l,c]=_t(e,t,o,a),d=a-n>180?1:0,[u,h]=_t(e,t,r,a),[p,m]=_t(e,t,o,n);return`M${bz(i)} ${bz(s)} A${bz(r)} ${bz(r)} 0 ${d} 1 ${bz(u)} ${bz(h)} L${bz(l)} ${bz(c)} A${bz(o)} ${bz(o)} 0 ${d} 0 ${bz(p)} ${bz(m)}Z`}(s.cx,s.cy,s.r-10,s.r,e.start,Math.max(e.end,e.start+.5))}
        fill=${l.node.get(e.name)}
        @pointerenter=${d({node:e.name})}
        @pointerleave=${d(void 0)}
      ><title>${e.name} ${n(e.total)}</title></path>`),_=void 0!==u||void 0!==c.node;return R`<div class="chord-wrap">
    <svg
      class="chord ${h?"dark":""} ${_?"hovering":""}"
      viewBox="0 0 ${s.width} ${s.height}"
      role="img"
      aria-label=${m}
      style=${void 0===f?Z:`--cd-ribbon-opacity:${f}`}
    >
      <g class="ribbons">${y}</g>
      <g class="nodes">${v}</g>
      <g class="labels" aria-hidden="true">${s.labels.map(kz)}</g>
    </svg>
    ${function(e,t,o,r){if(!e)return Z;const n=t.r-10-2,[a,i]=_t(t.cx,t.cy,n,(e.s.start+e.s.end)/2),[s,l]=_t(t.cx,t.cy,n,(e.t.start+e.t.end)/2),c=(a+s)/4+t.cx/2,d=(i+l)/4+t.cy/2,u=Math.min(Math.max(c,70),t.width-70);return R`<div
    class="tooltip chord-tip"
    aria-hidden="true"
    style="left:${u/t.width*100}%;top:${Math.max(d,0)/t.height*100}%"
  >
    <div class="tooltip-row">
      <span class="swatch" style="background:${o}"></span>
      <span class="tooltip-name">${e.flow.from} → ${e.flow.to}</span>
      <span class="tooltip-value">${r}</span>
    </div>
  </div>`}(u,s,u?l.ribbon.get(u.flow.index):"",u?n(u.value):"")}
  </div>`}},jz=new Set(["source","group_by","aggregate"]),Cz=[...Tf.filter(e=>!jz.has(e.name)),{name:"bar_labels",path:["bar_labels"],default:"state"},{name:"x_axis",path:["x_axis"],default:!0},{name:"grid_vertical",path:["gridlines","vertical"],default:!0},{name:"tooltip",path:["tooltip"],default:!0},{name:"timeline_legend",path:["header"],default:"above"},{name:"compact",path:["compact"],default:!1}];const Nz={text:{}};function Lz(e){const t=e.state_colors;return t&&"object"==typeof t&&!Array.isArray(t)?Object.entries(t):[]}function Fz(e,t){const o=new Set(Lz(e).map(([e])=>e)),r=(e.entities??[]).map(e=>"string"==typeof e?e:e.entity),n=r.map(e=>t?.states[e]?.state).filter(e=>!!e);return[...n,"on","off","home","not_home","heat","idle"].find(e=>!o.has(e)&&"unavailable"!==e&&"unknown"!==e)??`state_${o.size+1}`}function Tz(e){const t=Lz(e.config),o=t=>Ye(e.hass,t),r=t=>e.commit(function(e,t){const o={...e},r=t.filter(([e])=>""!==e.trim());return r.length?o.state_colors=Object.fromEntries(r.map(([e,t])=>[e.trim(),t])):delete o.state_colors,o}(e.config,t)),n=(e,o)=>n=>{n.stopPropagation();const a=String(n.detail?.value??""),i=t.map(e=>[...e]);1===o&&""===a.trim()||(i[e][o]=a,r(i))};return R`<div class="state-colors" data-section="state-colors">
    <style>
      .state-colors {
        margin-top: 16px;
      }
      .state-colors .sc-title {
        font-weight: 500;
      }
      .state-colors .sc-help {
        font-size: 0.875em;
        color: var(--secondary-text-color);
        margin: 2px 0 8px;
      }
      .state-colors .sc-row {
        display: grid;
        grid-template-columns: 16px 1fr 1fr auto;
        gap: 8px;
        align-items: center;
        margin-bottom: 8px;
      }
      .state-colors .sc-swatch {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        border: 1px solid var(--divider-color);
      }
      .state-colors .sc-add {
        font: inherit;
        color: var(--primary-color);
        background: none;
        border: 1px solid color-mix(in srgb, var(--primary-color) 40%, transparent);
        border-radius: 8px;
        padding: 6px 12px;
        cursor: pointer;
      }
    </style>
    <div class="sc-title">${o("editor_state_colors")}</div>
    <div class="sc-help">${o("editor_state_colors_help")}</div>
    ${t.map(([a,i],s)=>R`<div class="sc-row">
          <span class="sc-swatch" style="background:${Le(i)}"></span>
          <ha-selector
            data-role="state"
            .hass=${e.hass}
            .label=${o("editor_state_colors_state")}
            .selector=${Nz}
            .value=${a}
            @value-changed=${n(s,0)}
          ></ha-selector>
          <ha-selector
            data-role="color"
            .hass=${e.hass}
            .label=${o("editor_state_colors_color")}
            .selector=${Nz}
            .value=${i}
            @value-changed=${n(s,1)}
          ></ha-selector>
          <ha-icon-button
            class="sc-remove"
            .path=${Zl}
            .label=${o("editor_state_colors_remove")}
            @click=${()=>r(t.filter((e,t)=>t!==s))}
          ></ha-icon-button>
        </div>`)}
    <button
      type="button"
      class="sc-add"
      @click=${()=>r([...t,[Fz(e.config,e.hass),"primary"]])}
    >
      ${o("editor_state_colors_add")}
    </button>
  </div>`}const Oz=[{name:"timeline_group",path:["group"]}];const Pz=["state","duration","both","none"],Dz={normal:30,compact:22},Uz={normal:24,compact:18};function Iz(e,t){if(void 0!==e){if("object"!=typeof e||null===e||Array.isArray(e))throw new Error(`${t} must map states to colours, like "on: amber"`);for(const[o,r]of Object.entries(e))if("string"!=typeof r||""===r.trim())throw new Error(`${t}: the colour for "${o}" must be text`)}}function Hz(e){const t=e.state_colors;return t&&"object"==typeof t&&!Array.isArray(t)?t:void 0}function Wz(e,t,o){const r=t.entity.stateObj??{entity_id:t.entity.entityId,state:o,attributes:{}},n=t.entity.config.attribute;try{return n?e.formatEntityAttributeValue?.(r,n,o)??o:e.formatEntityState?.({...r,state:o},o)??o}catch{return o}}function Rz(e,t,o){return Fl(t,e.domain,Hz(o))}const qz=e=>Math.round(1e4*e)/100+"%";function Bz(e,t,o,r){const n=o.raw.bar_labels??"state";return e.spans.map(a=>{if(Al(a.state))return Z;const{left:i,width:s}=function(e,t){const o=t.end-t.start;if(!(o>0))return{left:0,width:0};const r=Math.max(t.start,e.start),n=Math.min(t.end,e.end);return{left:(r-t.start)/o,width:Math.max(0,n-r)/o}}(a,t.range);if(s<=0)return Z;const l=a.state,c=Rz(e,l,o.raw),d=function(e,t,o){const r=Tl(o.end-o.start);return"state"===e?t:"duration"===e?r:"both"===e?`${t} · ${r}`:""}(n,Wz(o.hass,e.series,l),a),u=""!==d&&function(e){return 6.2*e.length+10}(d)<=s*r;return R`<div
      class="tl-bar ${c.quiet?"quiet":""} text-${c.text}"
      style="left:${qz(i)};width:${qz(s)};--tl-color:${c.color}"
    >
      ${u?R`<span class="tl-label">${d}</span>`:Z}
    </div>`})}const Zz={layout:"chart",group:"history",height:200,styles:a`
    ${zi}
    ${kc}
    ${_d}
    ${jc}
    .tl-legend {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 14px;
      padding: 0 0 8px;
      font-size: 0.875em;
      color: var(--secondary-text-color);
    }
    .tl-key {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;
    }
    .swatch.quiet {
      opacity: 0.45;
    }
    .tl-wrap {
      display: grid;
      grid-template-columns: fit-content(35%) minmax(0, 1fr);
      grid-template-rows: auto auto;
    }
    .tl-wrap.no-names {
      grid-template-columns: 0 minmax(0, 1fr);
    }
    .tl-names {
      grid-column: 1;
      grid-row: 1;
      display: flex;
      flex-direction: column;
      min-width: 0;
      padding-right: 10px;
    }
    .tl-name,
    .tl-heading {
      display: flex;
      align-items: center;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      height: var(--tl-row);
    }
    .tl-name {
      font-size: 0.875em;
      cursor: pointer;
      border-radius: 4px;
    }
    .tl-name span {
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .tl-name:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -2px;
    }
    .tl-heading {
      height: var(--tl-heading);
      font-size: 0.75em;
      font-weight: 500;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--secondary-text-color);
    }
    .tl-plot {
      position: relative;
      grid-column: 2;
      grid-row: 1;
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .tl-gap {
      height: var(--tl-heading);
      position: relative;
    }
    .tl-gap::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      top: 50%;
      border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
    }
    .tl-row {
      position: relative;
      height: var(--tl-row);
      cursor: pointer;
    }
    .tl-track,
    .tl-bar {
      position: absolute;
      top: 4px;
      bottom: 4px;
      border-radius: 6px;
    }
    .tl-track {
      left: 0;
      right: 0;
      background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
    }
    .tl-bars {
      position: absolute;
      inset: 0;
      clip-path: inset(0 100% 0 0);
      transition: clip-path var(--cd-duration) var(--cd-easing);
    }
    :host([ready]) .tl-bars {
      clip-path: inset(0 0 0 0);
    }
    .tl-bar {
      min-width: 2px;
      background: var(--tl-color);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      box-sizing: border-box;
    }
    .tl-bar.quiet {
      background: color-mix(in srgb, var(--tl-color) 30%, transparent);
    }
    .tl-label {
      font-size: 11px;
      font-weight: 500;
      line-height: 1;
      padding: 0 5px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .tl-bar.text-dark .tl-label {
      color: #1c1c1c;
    }
    .tl-bar.text-light .tl-label {
      color: #fff;
    }
    .tl-bar.text-theme .tl-label {
      color: var(--primary-text-color);
    }
    .tl-grid {
      position: absolute;
      top: 0;
      bottom: 0;
      border-left: 1px dashed var(--divider-color, rgba(127, 127, 127, 0.25));
      pointer-events: none;
    }
    .tl-now {
      position: absolute;
      top: 0;
      bottom: 0;
      border-left: 1.5px dashed var(--secondary-text-color);
      opacity: 0.7;
      pointer-events: none;
    }
    .tl-hint {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      padding: 0 8px;
      font-size: 0.75em;
      color: var(--secondary-text-color);
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
    .tl-for {
      font-weight: 400;
      color: var(--secondary-text-color);
    }
    .tl-wrap .x-axis {
      position: relative;
      grid-column: 2;
      grid-row: 2;
      height: 18px;
    }
    .tl-wrap .x-axis .axis-label {
      top: 5px;
    }
    .frame.compact .tl-legend {
      padding-bottom: 4px;
      font-size: 0.8em;
    }
    .frame.compact .tl-wrap .x-axis {
      height: 14px;
    }
    .frame.compact .tl-wrap .x-axis .axis-label {
      top: 3px;
    }
    .frame.compact .tl-track,
    .frame.compact .tl-bar {
      top: 3px;
      bottom: 3px;
      border-radius: 4px;
    }
  `,thumbnail:()=>q`
    <rect x="4" y="7" width="56" height="7" rx="3" fill="var(--divider-color, rgba(127,127,127,.25))" />
    <rect x="12" y="7" width="16" height="7" rx="3" fill="var(--warning-color, #f59e0b)" />
    <rect x="40" y="7" width="14" height="7" rx="3" fill="var(--warning-color, #f59e0b)" />
    <rect x="4" y="17" width="56" height="7" rx="3" fill="var(--divider-color, rgba(127,127,127,.25))" />
    <rect x="22" y="17" width="12" height="7" rx="3" fill="var(--primary-color, #03a9f4)" />
    <rect x="34" y="17" width="6" height="7" rx="3" fill="var(--purple-color, #8b6cff)" />
    <rect x="4" y="27" width="56" height="7" rx="3" fill="var(--divider-color, rgba(127,127,127,.25))" />
    <rect x="4" y="27" width="22" height="7" rx="3" fill="var(--success-color, #1fae7a)" />
    <rect x="44" y="27" width="16" height="7" rx="3" fill="var(--success-color, #1fae7a)" />`,validate:function(e){if(Nr(e.period),void 0!==e.source&&"history"!==e.source)throw new Error('"source" must be history: a state timeline reads states, which statistics don\'t keep');if(void 0!==e.group_by)throw new Error('"group_by" does not apply to a state timeline');if(void 0!==e.bar_labels&&!Pz.includes(e.bar_labels))throw new Error(`"bar_labels" must be one of: ${Pz.join(", ")}`);if(void 0!==e.x_axis&&"boolean"!=typeof e.x_axis)throw new Error('"x_axis" must be true or false');const t=e.gridlines;if(void 0!==t&&("object"!=typeof t||null===t||Array.isArray(t)))throw new Error('"gridlines" must have "vertical" (true or false)');if(void 0!==t?.vertical&&"boolean"!=typeof t.vertical)throw new Error('"gridlines.vertical" must be true or false');Iz(e.state_colors,'"state_colors"');for(const o of e.entities??[]){if("object"!=typeof o)continue;const e=o;if(void 0!==e.group&&"string"!=typeof e.group)throw new Error(`"group" of ${o.entity} must be text`)}pd(e),zc(e)},editor:function(e){const t=rg(`timeline|${Pf(e.config)}`,e.hass,()=>{return[...(t=e.hass,o=e.config,Df(t,o).filter(e=>!jz.has(e.name??"")&&!(e.schema??[]).some(e=>jz.has(e.name??"")))),{name:"bar_labels",selector:Ff(e.hass,"bar_labels",["state","duration","both","none"])},{type:"grid",name:"",schema:[{name:"x_axis",selector:{boolean:{}}},{name:"grid_vertical",selector:{boolean:{}}},{name:"tooltip",selector:{boolean:{}}},{name:"compact",selector:{boolean:{}}}]},{name:"timeline_legend",selector:Ff(e.hass,"timeline_legend",["above","hidden"])}];var t,o});return R`${ug(e,"chart",t,Cz)}${Tz(e)}`},entityFields:function(e){return{schema:rg("timeline_entity",e,()=>[{name:"timeline_group",selector:{text:{}}}]),fields:Oz}},disconnect(e){wi(e),yc(e),ud(e)},render(e){const t=Date.now(),o=yi(e,t,{text:!0}),r=Ec(e.raw),n=r.compact?"compact":"normal",a=bi(o,e),i=Math.min(o.range.end,t),s=o.series.map(e=>({series:e,spans:jl(e.points,i),domain:e.entity.entityId.split(".")[0],measurement:!1}));for(const E of s)E.measurement=Ol(E.spans);const l="hidden"!==r.header,c=(e,t)=>R`<div class="frame ${r.compact?"compact":""}">${e}${t}</div>`,d="ready"!==o.status?ki(o,e):s.every(e=>e.spans.every(e=>Al(e.state)))?R`<div class="chart-message">${Ye(e.hass,"timeline_no_states")}</div>`:void 0;if(d)return c(a,d);const u=e.config.show.name,h=gc(e),p=Math.max(0,...s.map(e=>e.series.entity.name.length)),m=u?Math.min(.35*h,7*p+10):0,f=Math.max(40,h-32-m),g=function(e,t,o){const r=Math.max(2,Math.min(8,Math.round(o/70))),n=ul(fl(t.hass)),{unit:a,ticks:i}=ml(e.range,r,n);return{unit:a,ticks:i,x:Rs([e.range.start,e.range.end],[0,1]),offset:n}}(o,e,f),y=!1!==e.raw.x_axis,v=e.raw.gridlines?.vertical??!0,_=hd(e.raw),b=new Map(s.map(e=>[e.series.index,e])),x=function(e,t){const o=[],r=new Set;for(const n of e){const a=t(n);if(void 0!==a){if(!r.has(a)){r.add(a),o.push({heading:a});for(const r of e)t(r)===a&&o.push({item:r})}}else o.push({item:n})}return o}(o.series.map(e=>b.get(e.index)),e=>(e=>{const t=e.entity.config.group;return"string"==typeof t&&""!==t.trim()?t.trim():void 0})(e.series)),w=o.range.end-o.range.start,$=o.live&&o.range.end>t&&t>o.range.start,k=Ye(e.hass,"chart_aria",{style:Ye(e.hass,"editor_style_timeline"),names:s.map(e=>e.series.entity.name).join(", ")}),M=_?md(e,o.range,[Array.from({length:241},(e,t)=>({t:o.range.start+w*t/240,v:null})),...s.map(e=>e.spans.map(e=>({t:e.start,v:null})))]):void 0,z=`--tl-row:${Dz[n]}px;--tl-heading:${Uz[n]}px`;return c(R`${a}${l?function(e,t){const o=new Map;for(const n of e)if(!n.measurement)for(const e of n.spans){if(Al(e.state))continue;const r=Wz(t.hass,n.series,e.state);o.has(r)||o.set(r,{label:r,color:Rz(n,e.state,t.raw)})}if(0===o.size)return Z;const r=[...o.values()];return R`<div class="tl-legend">
    ${[...r.filter(e=>!e.color.quiet),...r.filter(e=>e.color.quiet)].map(({label:e,color:t})=>R`<span class="tl-key"
          ><span class="swatch ${t.quiet?"quiet":""}" style="background:${t.color}"></span>${e}</span
        >`)}
  </div>`}(s,e):Z}`,R`<div class="tl-wrap ${u?"":"no-names"}" style=${z}>
        ${u?R`<div class="tl-names">
                ${x.map(e=>"heading"in e?R`<div class="tl-heading">${e.heading}</div>`:R`<div
                        class="entity tl-name"
                        data-index=${e.item.series.index}
                        tabindex="0"
                        aria-label=${e.item.series.entity.label}
                      >
                        <span>${e.item.series.entity.name}</span>
                      </div>`)}
              </div>`:Z}
        <div
          class="tl-plot plot-area ${M?"hoverable":""}"
          role="img"
          aria-label=${k}
          @pointerdown=${M?.move}
          @pointermove=${M?.move}
          @pointerleave=${M?.leave}
          @pointercancel=${M?.leave}
        >
          ${v?g.ticks.map(e=>R`<div class="tl-grid" style="left:${qz(g.x(e))}"></div>`):Z}
          ${x.map(t=>"heading"in t?R`<div class="tl-gap"></div>`:R`<div class="entity tl-row" data-index=${t.item.series.index}>
                  <div class="tl-track"></div>
                  ${t.item.measurement?R`<div class="tl-hint">${Ye(e.hass,"timeline_measurement")}</div>`:R`<div class="tl-bars">${Bz(t.item,o,e,f)}</div>`}
                </div>`)}
          ${$?R`<div class="tl-now" style="left:${qz(g.x(t))}" title=${Ye(e.hass,"timeline_now")}></div>`:Z}
          ${_?function(e,t,o,r){const n=cd(o.host);if(void 0===n)return Z;const a=(n-t.range.start)/(t.range.end-t.range.start);if(!(a>=0&&a<=1))return Z;const i=rd(a,r);return R`<div class="hover-layer" aria-hidden="true">
    <div class="crosshair" style="left:${qz(a)}"></div>
    <div class="tooltip ${i}" style=${i.startsWith("pin")?"":`left:${qz(a)}`}>
      <div class="tooltip-time">${bl(n,o.hass)}</div>
      ${e.map(e=>{const t=function(e,t){return e.find(o=>t>=o.start&&(t<o.end||t===o.end&&o===e[e.length-1]))}(e.spans,n),r=t?.state,a=Al(r),i=a?void 0:Rz(e,r,o.raw),s=void 0===r||""===r?"—":Wz(o.hass,e.series,r);return R`<div class="tooltip-row">
          <span class="swatch" style="background:${i?.color??"transparent"}"></span>
          <span class="tooltip-name">${e.series.entity.name}</span>
          <span class="tooltip-value"
            >${s}${t&&!a?R` <span class="tl-for"
                    >${Ye(o.hass,"timeline_for",{duration:Tl(t.end-t.start)})}</span
                  >`:Z}</span
          >
        </div>`})}
    </div>
  </div>`}(s,o,e,f):Z}
        </div>
        ${y?R`<div class="x-axis">
                ${g.ticks.map(t=>{const o=g.x(t);return R`<span class="axis-label ${o<.05?"start":o>.95?"end":""}" style="left:${qz(o)}"
                    >${xl(t,g.unit,w,e.hass,g.offset)}</span
                  >`})}
              </div>`:Z}
      </div>`)}},Vz=["normal","percent"],Gz=["auto","hour","day","week","month"];function Yz(e,t){const o=[];let r=0;for(let n=0;n+1<t.length;n++){const a=t[n],i=t[n+1],s={start:a,end:i,time:new Map,recorded:0};for(o.push(s);r<e.length&&e[r].end<=a;)r++;for(let t=r;t<e.length&&e[t].start<i;t++){const o=e[t];if(Al(o.state))continue;const r=Math.min(i,o.end)-Math.max(a,o.start);if(r<=0)continue;const n=o.state;s.time.set(n,(s.time.get(n)??0)+r),s.recorded+=r}}return o}function Xz(e){return"hour"===e?6e4:36e5}function Kz(e,t,o,r){return"percent"===o?t.recorded>0?e/t.recorded*100:0:e/Xz(r)}const Jz=[55,32,18];const Qz={hour:66,day:52,week:52,month:60},eE={hour:"hour",day:"day",week:"day",month:"month"},tE={hour:15,day:6},oE={normal:180,compact:110};const rE=(e,t)=>Math.round(e/t*1e4)/100+"%";function nE(e,t,o,r){return"percent"===t?`${Gt(e,0,r.hass)} %`:"hour"===o?`${Gt(e,0,r.hass)} min`:`${Gt(e,1,r.hass)} h`}const aE=new Set(["source","energy_flows","group_by","aggregate"]),iE=[...Tf.filter(e=>!aE.has(e.name)).map(e=>"period_last"===e.name?{...e,default:Lc.last}:"period_unit"===e.name?{...e,default:Lc.unit}:e),{name:"group_by",path:["group_by"],default:"auto"},{name:"state_duration_states",path:["states"]},{name:"stack",path:["stack"],default:"normal"},{name:"column_labels",path:["labels"],default:!1},...Vf,...Bf];const sE={layout:"chart",group:"history",height:240,styles:a`
    ${zi}
    ${kc}
    ${_d}
    ${jc}
    ${Tg}
    .sd-legend {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 14px;
      padding: 4px 0 8px;
      font-size: 0.875em;
      color: var(--secondary-text-color);
    }
    .sd-key {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;
    }
    /* A hairline of card colour between slices, so two greys never run together. */
    .sd-slice {
      box-shadow: inset 0 1px 0 var(--card-background-color, #fff);
    }
    .sd-hit {
      position: absolute;
      top: 0;
      bottom: 0;
      pointer-events: auto;
      cursor: pointer;
      border-radius: 4px;
    }
    .sd-hit:focus-visible {
      outline: 2px solid var(--primary-color);
    }
    .sd-label {
      position: absolute;
      transform: translate(-50%, -50%);
      font-size: 10px;
      font-weight: 500;
      line-height: 1;
      white-space: nowrap;
      pointer-events: none;
    }
    .sd-label.text-dark {
      color: #1c1c1c;
    }
    .sd-label.text-light {
      color: #fff;
    }
    .sd-label.text-theme {
      color: var(--primary-text-color);
    }
    .frame.compact .sd-legend {
      padding: 0 0 4px;
      font-size: 0.8em;
    }
  `,thumbnail:()=>q`
    <rect x="6" y="22" width="9" height="14" fill="var(--warning-color, #f59e0b)" />
    <rect x="6" y="12" width="9" height="10" fill="var(--primary-color, #03a9f4)" />
    <rect x="6" y="6" width="9" height="6" rx="2" fill="var(--secondary-text-color, #888)" opacity="0.35" />
    <rect x="20" y="26" width="9" height="10" fill="var(--warning-color, #f59e0b)" />
    <rect x="20" y="13" width="9" height="13" fill="var(--primary-color, #03a9f4)" />
    <rect x="20" y="6" width="9" height="7" rx="2" fill="var(--secondary-text-color, #888)" opacity="0.35" />
    <rect x="34" y="18" width="9" height="18" fill="var(--warning-color, #f59e0b)" />
    <rect x="34" y="10" width="9" height="8" fill="var(--primary-color, #03a9f4)" />
    <rect x="34" y="6" width="9" height="4" rx="2" fill="var(--secondary-text-color, #888)" opacity="0.35" />
    <rect x="48" y="28" width="9" height="8" fill="var(--warning-color, #f59e0b)" />
    <rect x="48" y="20" width="9" height="8" rx="2" fill="var(--primary-color, #03a9f4)" />
    <path d="M3 36.5 H61" stroke="var(--secondary-text-color, #888)" stroke-width="1" />`,validate:function(e){if(Nr(e.period),void 0!==e.source&&"history"!==e.source)throw new Error('"source" must be history: time in each state is worked out from states, which statistics don\'t keep');if(void 0!==e.group_by&&!(e=>Gz.includes(e))(e.group_by))throw new Error(`"group_by" must be one of: ${Gz.join(", ")}`);if(void 0!==e.stack&&!Vz.includes(e.stack))throw new Error(`"stack" must be one of: ${Vz.join(", ")}`);const t=e.states;if(void 0!==t&&(!Array.isArray(t)||t.some(e=>"string"!=typeof e||""===e.trim())))throw new Error('"states" must be a list of states, like [heating, idle, off]');if(void 0!==e.labels&&"boolean"!=typeof e.labels)throw new Error('"labels" must be true or false');Iz(e.state_colors,'"state_colors"'),Qs(e),pd(e),zc(e)},editor:function(e){const t={...e.config,group_by:void 0},o=rg(`state_duration|${Pf(t)}`,e.hass,()=>[...Df(e.hass,t).filter(e=>!aE.has(e.name??"")&&!(e.schema??[]).some(e=>aE.has(e.name??""))),{type:"grid",name:"",schema:[{name:"group_by",selector:Ff(e.hass,"group_by",Gz)},{name:"stack",selector:Ff(e.hass,"stack",Vz)}]},{name:"state_duration_states",selector:{text:{multiple:!0}}},{name:"column_labels",selector:{boolean:{}}},...Gf(e.hass),...Zf(e.hass,!1)]);return R`${ug({...e,commit:t=>e.commit(function(e){const t=e.states;if(!Array.isArray(t))return e;const o=t.map(e=>String(e??"").trim()).filter(e=>""!==e),r={...e};o.length?r.states=o:delete r.states;return r}(Lg(t)))},"chart",o,iE)}
  ${Tz(e)}`},disconnect(e){wi(e),yc(e),ud(e)},render:function(e){const t=function(e){const t=e.group_by;return void 0!==t&&"auto"!==t?t:Tc(Nr(e.period??Lc))}(e.raw),o={...e.raw,period:e.raw.period??{...Lc},group_by:t};delete o.aggregate;const r={...e,raw:o},n=Date.now(),a=yi(r,n,{text:!0}),i=Ec(o),s=bi(a,r),l="over"===i.header?{...i,header:"above"}:i;if("ready"!==a.status)return Sc(l,s,ki(a,r));const c=o.stack??"normal",d=Math.min(a.range.end,n),u=xr(t,a.range.start,a.range.end,a.zone),h=[];let p=!1;for(const R of a.series){const e=jl(R.readings??[],d);Ol(e)?p=!0:h.push({series:R,domain:R.entity.entityId.split(".")[0],groups:Yz(e,u)})}const m=Hz(o),f=(e,t=h[0])=>Fl(e,t.domain,m),g=function(e){const t=e.states;return Array.isArray(t)&&t.length?t.map(e=>String(e).trim()):void 0}(o),y=h.length?function(e,t,o){if(t&&t.length)return[...new Set(t)];const r=new Map;for(const i of e)for(const e of i)for(const[t,o]of e.time)r.set(t,(r.get(t)??0)+o);const n=(e,t)=>(r.get(t)??0)-(r.get(e)??0)||(e<t?-1:e>t?1:0),a=[...r.keys()];return[...a.filter(e=>!o(e)).sort(n),...a.filter(e=>o(e)).sort(n)]}(h.map(e=>e.groups),g,e=>f(e).quiet):[],v=function(e,t){const o=new Map;for(const r of e)t(r)&&o.set(r,Jz[Math.min(o.size,Jz.length-1)]);return o}(y,e=>f(e).quiet),_=(e,t)=>v.has(t)?`color-mix(in srgb, ${e.color} ${v.get(t)}%, transparent)`:e.color,b=h.some(e=>e.groups.some(e=>y.some(t=>(e.time.get(t)??0)>0)));if(!b){const e=p&&0===h.length?"timeline_measurement":"timeline_no_states";return Sc(l,s,R`<div class="chart-message">${Ye(r.hass,e)}</div>`)}const x=R`${s}${"hidden"===i.header?Z:function(e,t,o,r){return e.length?R`<div class="sd-legend">
    ${e.map(e=>R`<span class="sd-key"
        ><span class="swatch" style="background:${r(e)}"></span>${Wz(o.hass,t[0].series,e)}</span
      >`)}
  </div>`:Z}(y,h,r,e=>_(f(e),e))}`,w=u.slice(0,-1),$=u.slice(1),k={start:u[0],end:u[u.length-1]},M=function(e,t,o){if("percent"===t)return 100;const r=Math.max(0,...e.map(e=>e.end-e.start));return r/Xz(o)}(h[0].groups,c,t);let z=_c({...r,raw:{y_min:0,y_max:M,...o}},k,[0,M]);const E="normal"===c?tE[t]:void 0;if(E&&void 0===o.y_min&&void 0===o.y_max){const e=Array.from({length:Math.floor(M/E)+1},(e,t)=>t*E);z={...z,value:{...z.value,ticks:e,decimals:0}}}const{scales:S}=z,A=w.map((e,t)=>(e+$[t])/2),j=new Map(A.map((e,t)=>[e,t])),C=Hc(A.length,vc(r)/Qz[t]),N="day"===t&&A.length<=8?6048e5:k.end-k.start;z={...z,unit:eE[t],times:A.filter((e,t)=>t%C===0),label:e=>xl(w[j.get(e)],eE[t],N,r.hass)};const L=vc(r)/ui,F=oE[i.compact?"compact":"normal"]/hi,T=!0===o.labels,O=h.length,P=[],D=[],U=e=>Math.min(hi,Math.max(0,e));w.forEach((e,o)=>{const n=S.x(e),a=S.x($[o]);h.forEach((e,i)=>{const s=e.groups[o],[l,d]=Uc(n,a,i,O),u=y.map(e=>({state:e,v:Kz(s.time.get(e)??0,s,c,t)})).filter(e=>e.v>0);let h=0;u.forEach(({state:o,v:n},a)=>{const s=f(o,e),p=U(S.y(h)),m=U(S.y(h+n));if(h+=n,p-m<=0)return;const g=_(s,o);P.push(R`<div
            class="col sd-slice ${a===u.length-1?"cap-top":""}"
            data-series=${i}
            style="left:${rE(l,ui)};width:${rE(d,ui)};top:${rE(m,hi)};height:${rE(p-m,hi)};background:${g}"
          ></div>`),T&&(p-m)*F>=14&&d*L>=26&&D.push(R`<span
              class="sd-label text-${s.text}"
              style="left:${rE(l+d/2,ui)};top:${rE((p+m)/2,hi)}"
              >${nE(n,c,t,r)}</span
            >`)}),P.push(R`<div
          class="entity sd-hit"
          data-index=${e.series.index}
          style="left:${rE(l,ui)};width:${rE(d,ui)}"
        ></div>`)})});const I=h.length>1,H=new Map,W=[];for(const R of h)for(const e of y){if(!R.groups.some(t=>(t.time.get(e)??0)>0))continue;const t=Wz(r.hass,R.series,e),o=f(e,R),n={...R.series,entity:{...R.series.entity,name:I?`${R.series.entity.name} · ${t}`:t},color:_(o,e),points:A.map((t,o)=>({t:t,v:R.groups[o].time.get(e)??0}))};H.set(n,{row:R}),W.push(n)}const B=hd(o),V=B?cd(r.host):void 0,G=void 0===V?void 0:j.get(V),Y=void 0===G?Z:R`<div
          class="slot-hover"
          style="left:${rE(S.x(w[G]),ui)};width:${rE(S.x($[G])-S.x(w[G]),ui)}"
        ></div>`,X={dotY:()=>null,heading:e=>{const o=j.get(e);return void 0===o?bl(e,r.hass):kg(w[o],$[o],t,r.hass)},text:(e,o)=>{if(!o||!o.v)return"—";const n=Tl(o.v);if("percent"!==c)return n;const a=H.get(e).row.groups[j.get(o.t)??-1];return a?`${nE(Kz(o.v,a,c,t),c,t,r)} · ${n}`:n}},K=Ye(r.hass,"chart_aria",{style:Ye(r.hass,"editor_style_state_duration"),names:h.map(e=>e.series.entity.name).join(", ")});return Sc(i,x,$c({axes:z,ctx:r,content:q``,label:K,yLabel:e=>function(e,t,o,r,n){const a=Gt(e,r,n.hass);return"percent"===t?`${a} %`:"hour"===o?`${a} min`:`${a} h`}(e,c,t,z.value.decimals,r),overlay:R`<div class="columns" style="--r:${4}px">${Y}${P}</div>
        <div class="point-labels">${D}</div>
        ${"over"===i.header?Ac(x):Z}
        ${B?vd(r,W,S,V,vc(r),X):Z}`,hover:B?md(r,k,W.map(e=>e.points)):void 0}))}},lE={current:"current_temperature",target:"temperature",low:"target_temp_low",high:"target_temp_high",action:"hvac_action"},cE=Object.keys(lE);const dE=["heat","cool","dry","fan"],uE={heating:"heat",preheating:"heat",cooling:"cool",defrosting:"cool",drying:"dry",fan:"fan"};function hE(e){return void 0!==e&&Object.prototype.hasOwnProperty.call(uE,e)?uE[e]:void 0}function pE(e,t){let o=0,r=e.length;for(;o<r;){const n=o+r>>1;e[n].t<=t?o=n+1:r=n}return o>0?e[o-1]:void 0}const mE=e=>(Math.round(100*e)/100).toString();const fE=new Set(["source","group_by","aggregate"]),gE=[...Tf.filter(e=>!fE.has(e.name)),{name:"set_point",path:["set_point"],default:!0},{name:"shading",path:["shading"],default:!0},{name:"shade_fan",path:["shade_fan"],default:!1},{name:"curve",path:["curve"],default:"smooth"},{name:"line_width",path:["line_width"],default:Di},{name:"current_color",path:["current_color"]},{name:"set_point_color",path:["set_point_color"]},{name:"heating_color",path:["heating_color"]},{name:"cooling_color",path:["cooling_color"]},...Vf,...Bf];function yE(e){return Df(e.hass,e.config).filter(e=>!fE.has(e.name??"")&&!(e.schema??[]).some(e=>fE.has(e.name??"")))}const vE="var(--state-climate-heat-color, #ff8100)",_E="var(--state-climate-cool-color, #2b9af9)",bE="var(--state-climate-dry-color, #efbd07)",xE="var(--state-climate-fan_only-color, #8a8a8a)",wE=["set_point","shading","shade_fan"],$E=["current_color","set_point_color","heating_color","cooling_color"];function kE(e,t,o){if(t.stateObj&&e?.formatEntityAttributeValue){const r=e.formatEntityAttributeValue(t.stateObj,lE.action,o);if(r)return r}const r=Ye(e,`climate_action_${o}`);return r===`climate_action_${o}`?o:r}function ME(e,t,o,r,n){return"number"==typeof t?e.text(t):"number"==typeof o&&"number"==typeof r?Ye(n,"climate_range",{low:Gt(o,e.decimals,n),high:e.text(r)}):"—"}const zE=e=>Math.round(1e4*e)/100+"%";function EE(e,t,o,r,n,a,i){if(void 0===i)return Z;const s=n.x(i)/ui;if(!(s>=0&&s<=1))return Z;const l=rd(s,vc(e)),c=pE(o.current,i),d=pE(o.action,i)?.s,u=hE(d),h=e=>pE(e,i)?.v??void 0,p=c&&null!==c.v?n.y(c.v)/hi:-1,m=(e,t,o)=>R`<div class="tooltip-row">
      ${e}<span class="tooltip-name">${t}</span><span class="tooltip-value">${o}</span>
    </div>`;return R`<div class="hover-layer" aria-hidden="true">
    <div class="crosshair" style="left:${zE(s)}"></div>
    ${p>=0&&p<=1?R`<span
            class="hover-dot"
            style="left:${zE(s)};top:${zE(p)};background:${r.colors.current}"
          ></span>`:Z}
    <div class="tooltip ${l}" style=${l.startsWith("pin")?"":`left:${zE(s)}`}>
      <div class="tooltip-time">${bl(i,e.hass)}</div>
      ${m(R`<span class="swatch" style="background:${r.colors.current}"></span>`,t.name,a.text(c?.v))}
      ${r.setPoint?m(R`<span class="swatch set-point-swatch" style="border-color:${r.colors.setPoint}"></span>`,Ye(e.hass,"climate_set_point"),ME(a,h(o.target),h(o.low),h(o.high),e.hass)):Z}
      ${d?m(R`<span
                class="swatch action-swatch"
                style=${u?`background:${r.colors[u]}`:"background:transparent;outline:1px solid var(--divider-color);outline-offset:-1px"}
              ></span>`,kE(e.hass,t,d),""):Z}
    </div>
  </div>`}const SE=(e,t=!1)=>R`<div class="chart-message ${t?"error":""}">${e}</div>`;const AE={layout:"chart",group:"history",height:240,styles:a`
    ${zi}
    ${kc}
    ${_d}
    ${jc}
    .style-climate .current {
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .style-climate .set-point {
      stroke-dasharray: 6 5;
      stroke-width: 2px;
    }
    .style-climate .range-band {
      fill-opacity: 0.08;
    }
    .style-climate .action-span {
      fill-opacity: 0.2;
    }
    .style-climate .set-point-swatch {
      box-sizing: border-box;
      height: 0;
      border-radius: 0;
      border-top: 3px dashed;
    }
    .style-climate .action-swatch {
      border-radius: 2px;
      opacity: 0.45;
    }
  `,thumbnail:()=>q`
    <rect x="14" y="4" width="14" height="32" fill="var(--state-climate-heat-color, #ff8100)" opacity="0.25" />
    <rect x="40" y="4" width="8" height="32" fill="var(--state-climate-heat-color, #ff8100)" opacity="0.25" />
    <path d="M4 26 H14 V14 H50 V24 H60" fill="none" stroke="var(--error-color, #ef3b5a)" stroke-width="2"
      stroke-dasharray="3 2" />
    <path d="M4 28 C10 30 12 27 16 22 S24 15 30 16 S44 18 50 17 S56 24 60 27" fill="none"
      stroke="var(--primary-color, #03a9f4)" stroke-width="3" stroke-linecap="round" />`,validate(e){fi(e),Qs(e),pd(e),Vi(e),zc(e),function(e){if(void 0!==e.source&&"history"!==e.source)throw new Error("\"source\" must be history: long-term statistics don't keep a thermostat's set point or action");if(void 0!==e.group_by)throw new Error('"group_by" is not available on a climate chart');for(const t of wE)if(void 0!==e[t]&&"boolean"!=typeof e[t])throw new Error(`"${t}" must be true or false`);for(const t of $E)if(void 0!==e[t]&&("string"!=typeof e[t]||""===e[t]))throw new Error(`"${t}" must be a colour name or CSS colour`)}(e)},editor:function(e){const t=rg(`climate|${Pf(e.config)}`,e.hass,()=>[...yE(e),{type:"grid",name:"",schema:[{name:"set_point",selector:{boolean:{}}},{name:"shading",selector:{boolean:{}}},{name:"shade_fan",selector:{boolean:{}}}]},{type:"grid",name:"",schema:[{name:"curve",selector:Ff(e.hass,"curve",ii)},{name:"line_width",selector:ns}]},{type:"grid",name:"",schema:[{name:"current_color",selector:{text:{}}},{name:"set_point_color",selector:{text:{}}},{name:"heating_color",selector:{text:{}}},{name:"cooling_color",selector:{text:{}}}]},...Gf(e.hass),...Zf(e.hass,!1)]);return ug(e,"chart",t,gE)},disconnect(e){wi(e),yc(e),ud(e)},render(e){const t=Ec(e.raw),o=function(e){const t=(t,o)=>Le(e[t]??o);return{setPoint:!1!==e.set_point,shading:!1!==e.shading,shadeFan:!0===e.shade_fan,colors:{current:t("current_color","primary"),setPoint:t("set_point_color","red"),heat:t("heating_color",vE),cool:t("cooling_color",_E),dry:bE,fan:xE}}}(e.raw),r=e.items[0],n=Nr(e.raw.period),a=$r(e.hass),i=Date.now(),s=Fr(n,i,a,n.navigate?Or(e.host,n):0),l={start:s.start,end:s.end},c=function(e,t){const o=t.config?.unit_system,r=o?.temperature??"°C",n=e.config.unit??r,a=e.config.decimals??1,i=Va(r,e.config.unit);return{unit:n,decimals:a,...i?{conversion:i}:{},convert:e=>i&&"number"==typeof e&&Number.isFinite(e)?i.apply(e):e,text:e=>"number"==typeof e&&Number.isFinite(e)?Kt(Gt(e,a,t),n):"—"}}(r,e.hass),d=r.entityId.startsWith("climate."),u=function(e,t,o,r){const{show:n}=e.config;if(!n.name&&!n.value)return Z;const a=t.stateObj?.attributes??{},i=t.entityId.startsWith("climate.")&&void 0!==t.stateObj&&!["unavailable","unknown"].includes(t.stateObj.state),s="string"==typeof a[lE.action]?a[lE.action]:void 0,l=hE(s),c=(e,t,o)=>R`<div class="entity series-item" data-index="0" tabindex="0" aria-label=${`${t}, ${o}`}>
      ${e} ${n.name?R`<span class="series-name">${t}</span>`:Z}
      ${n.value?R`<span class="series-value">${o}</span>`:Z}
    </div>`;return R`<div class="series-header">
    ${c(R`<span class="swatch" style="background:${o.colors.current}"></span>`,t.name,i?r.text(r.convert(a[lE.current])):t.display)}
    ${o.setPoint&&i?c(R`<span class="swatch set-point-swatch" style="border-color:${o.colors.setPoint}"></span>`,Ye(e.hass,"climate_set_point"),ME(r,r.convert(a[lE.target]),r.convert(a[lE.low]),r.convert(a[lE.high]),e.hass)):Z}
    ${i&&s?R`<div
            class="entity series-item action-item"
            data-index="0"
            tabindex="0"
            aria-label=${kE(e.hass,t,s)}
          >
            <span
              class="swatch action-swatch"
              style=${l?`background:${o.colors[l]}`:"background:transparent;outline:1px solid var(--divider-color);outline-offset:-1px"}
            ></span>
            <span class="series-value action-value">${kE(e.hass,t,s)}</span>
          </div>`:Z}
  </div>`}(e,r,d?o:{...o,setPoint:!1},c);if(!d)return Sc({...t,header:"above"},u,SE(Ye(e.hass,"climate_not_thermostat",{name:r.name})));const h=function(e){const t={};for(const o of cE)t[o]="action"===o?{entity:e,attribute:lE[o],text:!0}:{entity:e,attribute:lE[o]};return t}(r.entityId),p=kn(e.host,e.requestUpdate).get(e.hass,Object.values(h),l,"history",{live:s.live}),m=function(e,t,o,r){const n={};for(const a of cE){const i=e.get(r(t[a]))??[],s=i[i.length-1],l="action"===a?void 0!==s?.s:null!=s?.v;n[a]=s&&l&&s.t<o?[...i,{...s,t:o,carried:!0}]:i}return n}(p.data,h,Math.min(l.end,i),rn),f=e=>Ga(e,c.conversion),g=c.conversion?{...m,current:f(m.current),target:f(m.target),low:f(m.low),high:f(m.high)}:m,y=bi({status:p.status,error:p.error,range:l,period:n,live:s.live,back:s.back,zone:a},e),v=y===Z&&u===Z?Z:R`${y}${u}`,_=o.shadeFan?["heat","cool","dry","fan"]:["heat","cool","dry"],b=o.shading?function(e,t,o=dE){const r=[];let n;for(const a of e){if(n&&a.s===n.action)continue;n&&(n.end=a.t,n.end>n.start&&r.push(n),n=void 0);const e=hE(a.s);e&&o.includes(e)&&(n={kind:e,action:a.s,start:a.t,end:t})}return n&&t>n.start&&r.push({...n,end:Math.max(n.end,t)}),r}(g.action,Math.min(l.end,i),_):[],x=o.setPoint?[g.current,g.target,g.low,g.high]:[g.current];let w;if("loading"===p.status?w=SE(Ye(e.hass,"chart_loading")):"error"===p.status?w=SE(Ye(e.hass,"chart_error",{error:p.error??""}),!0):x.every(e=>e.every(e=>null===e.v))&&0===b.length&&(w=SE(Ye(e.hass,"chart_no_data"))),w)return Sc("over"===t.header?{...t,header:"above"}:t,v,w);const $=_c(e,l,Hs(x)),{scales:k}=$,M=e.raw.line_width??Di,z=e.raw.curve??"smooth",E=q`${b.map(e=>q`<rect
        class="action-span action-${e.kind}"
        x=${k.x(e.start)}
        y="0"
        width=${Math.max(0,k.x(e.end)-k.x(e.start))}
        height=${hi}
        fill=${o.colors[e.kind]}
      ></rect>`)}`,S=function(e,t){const o=new Map(t.map(e=>[e.t,e.v]));return e.map(e=>{const t=o.get(e.t);return{t:e.t,v:null!==e.v&&"number"==typeof t?[e.v,t]:null}})}(g.low,g.high),A=o.setPoint?q`
        <path class="range-band" d=${function(e,t,o){let r="",n=[];const a=e=>{if(!n.length)return;const a=n[n.length-1];if(e>a.t&&n.push({t:e,v:a.v}),n.length>1){const e=n.map(e=>[t(e.t),o(e.v[1])]),a=n.map(e=>[t(e.t),o(e.v[0])]);r+=`M${mE(e[0][0])},${mE(e[0][1])}`;for(let t=1;t<e.length;t++)r+=`H${mE(e[t][0])}V${mE(e[t][1])}`;r+=`V${mE(a[a.length-1][1])}`;for(let t=a.length-2;t>=0;t--)r+=`V${mE(a[t][1])}H${mE(a[t][0])}`;r+="Z"}n=[]};for(const i of e)null===i.v?a(i.t):n.push({t:i.t,v:i.v});return n.length&&a(e[e.length-1].t),r}(S,k.x,k.y)} fill=${o.colors.setPoint}></path>
        ${[g.target,g.low,g.high].map(e=>q`<path class="set-point" d=${function(e,t){return function(e){const t=[];let o=[];const r=e=>{if(!o.length)return;const r=o[o.length-1];e>r.t&&o.push({t:e,v:r.v}),t.push(o),o=[]};for(const a of e){if(null===a.v){r(a.t);continue}const e=o[o.length-1];e&&e.v===a.v||o.push({t:a.t,v:a.v})}const n=e[e.length-1];return o.length&&r(n.t),t}(e).map(e=>ci(e.map(e=>[t.x(e.t),t.y(e.v)]),"step")).join("")}(e,k)} fill="none" stroke=${o.colors.setPoint}></path>`)}`:Z,j=di(ac(g.current,500)).map(e=>ci(e.map(e=>[k.x(e.t),k.y(e.v)]),z)).join(""),C=q`${E}${A}<path
      class="current"
      d=${j}
      fill="none"
      stroke=${o.colors.current}
      style="stroke-width:${M}px"
    ></path>`,N=Ye(e.hass,"chart_aria",{style:Ye(e.hass,"editor_style_climate"),names:r.name}),L=hd(e.raw);return Sc(t,v,$c({axes:$,ctx:e,content:C,label:N,overlay:R`${"over"===t.header?Ac(v):Z}
        ${L?EE(e,r,g,o,k,c,cd(e.host)):Z}`,hover:L?md(e,l,[g.current,g.target,g.low,g.high,g.action]):void 0}))}},jE=[4,8,16];function CE(e,t){const o=360/t;return Math.floor(Hr(e)/o+.5)%t}function NE(e,t){return Dr[e*(16/t)%16]}function LE(e,t,o,r){if(t<0)return null;const n=e[t];return o-n.t<r?n.v:null}function FE(e,t){let o=0;for(let r=0;r<t.length&&t[r]<=e;r++)o=r;return o}const TE=e=>Math.round(100*e)/100||0;function OE(e,t){return[TE(e*Math.sin(t)),TE(-e*Math.cos(t))]}const PE=Tf.filter(e=>"group_by"!==e.name&&"aggregate"!==e.name).map(e=>"period_last"===e.name?{...e,default:30}:"period_unit"===e.name?{...e,default:"day"}:e),DE=[...PE,{name:"sectors",path:["sectors"],default:"16"},{name:"calm",path:["calm"]},{name:"tooltip",path:["tooltip"],default:!0},{name:"compact",path:["compact"],default:!1}];function UE(e,t){if(void 0===t)return Ye(e.hass,"editor_wind_none");const o="string"==typeof t?t:t.entity;return("string"==typeof t?void 0:t.name)??e.hass?.states[o]?.attributes?.friendly_name??o}const IE={last:30,unit:"day"};function HE(e){const t=e.period;return null==t?Nr(IE):"object"!=typeof t||Array.isArray(t)?Nr(t):Nr({...IE,...t})}function WE(e){const t=e.sectors;if(null==t||""===t)return 16;const o="string"==typeof t?Number(t):t;if(!jE.includes(o))throw new Error(`"sectors" must be one of: ${jE.join(", ")}`);return o}function RE(e){const t=e.calm;if(null==t||""===t)return;const o="string"==typeof t?Number(t):t;if("number"!=typeof o||!Number.isFinite(o)||o<0)throw new Error('"calm" must be a number of 0 or more');return o}const qE=["color-mix(in srgb, var(--primary-color, #2f6fe4) 35%, var(--card-background-color, #fff))","color-mix(in srgb, var(--primary-color, #2f6fe4) 62%, var(--card-background-color, #fff))","var(--primary-color, #2f6fe4)","color-mix(in srgb, var(--primary-color, #2f6fe4) 68%, var(--primary-text-color, #212121))","color-mix(in srgb, var(--purple-color, #8b6cff) 80%, var(--primary-text-color, #212121))"],BE=(e,t)=>Gt(e,Number.isInteger(e)?0:1,t.hass);function ZE(e,t,o){return Number.isFinite(e)?void 0===t?`${BE(e,o)}+`:`${BE(e,o)}–${BE(t,o)}`:void 0===t?"":`< ${BE(t,o)}`}function VE(e,t,o=!1){const r=100*e;return 0===r?`${Gt(0,0,t.hass)}%`:`${Gt(r,o||r<1?1:0,t.hass)}%`}const GE=new WeakMap;function YE(e,t){GE.get(e.host)!==t&&(void 0===t?GE.delete(e.host):GE.set(e.host,t),e.requestUpdate())}const XE=124;function KE(e,t,o,r){const{rose:n,n:a,bands:i,rings:s}=e,l=2*Math.PI/a,c=.09*l,d=hd(r.raw),u=n.sectors.map((o,s)=>{if(n.totals[s]<=0)return Z;const u=s*l-l/2+c,h=s*l+l/2-c;let p=0;const m=o.map((t,o)=>{if(t<=0)return Z;const r=function(e,t,o,r){if(t<=e||r<=o)return"";const n=r-o>Math.PI?1:0,[a,i]=OE(t,o),[s,l]=OE(t,r),c=`M${a} ${i}A${t} ${t} 0 ${n} 1 ${s} ${l}`;if(e<=0)return`${c}L0 0Z`;const[d,u]=OE(e,r),[h,p]=OE(e,o);return`${c}L${d} ${u}A${e} ${e} 0 ${n} 0 ${h} ${p}Z`}(e.radius(p),e.radius(p+t),u,h);return p+=t,q`<path d=${r} style="fill:${i[o].color}"></path>`}),f=NE(s,a),g=t.index>=0;return q`<g
      class="petal ${g?"entity":""}"
      data-index=${g?t.index:Z}
      data-sector=${s}
      tabindex=${g||d?0:Z}
      aria-label=${`${f} ${VE(n.totals[s],r,!0)}`}
      @pointerenter=${d?()=>YE(r,s):Z}
      @pointerleave=${d?()=>YE(r,void 0):Z}
      @focus=${d?()=>YE(r,s):Z}
      @blur=${d?()=>YE(r,void 0):Z}
    >${m}</g>`}),h=function(e){const t=e.length;let o=0,r=1/0;for(let n=0;n<t;n++){const a=(Math.floor(t/8)+n)%t,i=Math.max(e[a],e[(a+1)%t]);i<r-1e-9&&(o=a,r=i)}return 2*(o+.5)*Math.PI/t}(n.totals),p=["N","E","S","W"].map((e,t)=>{const[o,r]=OE(113,t*Math.PI/2);return q`<text class="compass ${"N"===e?"north":""}" x=${o} y=${r+4}>${e}</text>`});return R`<svg class="rose" viewBox="${-124} ${-124} ${248} ${248}" role="img" aria-label=${o}>
    ${s.map(t=>q`<circle class="ring" r=${e.radius(t/100)}></circle>`)}
    <circle class="rim" r=${102}></circle>
    <line class="spoke" x1="0" y1=${-102} x2="0" y2=${102}></line>
    <line class="spoke" x1=${-102} y1="0" x2=${102} y2="0"></line>
    <g class="petals">${u}</g>
    <circle class="calm-circle" r=${9}></circle>
    ${p}
    ${s.map(t=>{const[o,n]=OE(e.radius(t/100),h),a=Math.sin(h)>=0?"start":"end";return q`<text class="ring-label" x=${o+("start"===a?3:-3)} y=${n} text-anchor=${a}>${Gt(t,Number.isInteger(t)?0:1,r.hass)}%</text>`})}
  </svg>`}function JE(e,t,o,r){const n=void 0!==o&&o.index>=0;return R`<div
    class="stat stat-${r} ${n?"entity":""}"
    data-index=${n?o.index:Z}
    tabindex=${n?0:Z}
  >
    <span class="stat-label">${e}</span>
    <span class="stat-value">${t}</span>
  </div>`}function QE(e,t,o,r){const n=(e,t)=>Ye(r.hass,e,t),{rose:a}=e,i=a.prevailing<0?"—":`${NE(a.prevailing,e.n)} · ${VE(a.totals[a.prevailing],r)}`,s=e=>null===e?"—":Kt(Gt(e,o?.decimals??1,r.hass),o?.unit??"");return R`<div class="readout">
    <div class="stats">
      ${JE(n("wind_prevailing"),i,t.direction,"prevailing")}
      ${o?R`${JE(n("wind_mean_speed"),s(a.meanSpeed),t.speed,"mean")}
            ${JE(n("wind_strongest"),s(function(e){let t=null;for(const o of e){const e="number"==typeof o.max&&Number.isFinite(o.max)?o.max:o.v;null!==e&&(null===t||e>t)&&(t=e)}return t}(o.points)),t.speed,"strongest")}
            ${JE(n("wind_calm"),VE(a.calm,r),t.speed,"calm")}`:Z}
    </div>
    ${o?R`<div class="speed-legend">
            <div class="stat-label">${o.unit?n("wind_speed_unit",{unit:o.unit}):n("wind_speed")}</div>
            <div class="keys">
              ${e.bands.map(e=>R`<div class="key">
                    <span class="key-swatch" style="background:${e.color}"></span>
                    <span class="key-label">${e.label}</span>
                  </div>`)}
            </div>
          </div>`:Z}
  </div>`}const eS={layout:"chart",group:"distribution",height:280,styles:a`
    ${zi}
    ${_d}
    ${jc}
    .wind {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 8px 20px;
    }
    .rose-wrap {
      position: relative;
      flex: 1 1 200px;
      max-width: 270px;
      aspect-ratio: 1;
    }
    .rose {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    .rose .ring {
      fill: none;
      stroke: var(--divider-color, rgba(127, 127, 127, 0.3));
      stroke-dasharray: 3 3;
    }
    .rose .rim,
    .rose .spoke {
      fill: none;
      stroke: var(--divider-color, rgba(127, 127, 127, 0.3));
    }
    .rose .calm-circle {
      fill: var(--card-background-color, #fff);
      stroke: var(--divider-color, rgba(127, 127, 127, 0.3));
    }
    .rose text {
      font-family: inherit;
      fill: var(--secondary-text-color);
      text-anchor: middle;
      font-size: 12px;
    }
    .rose .compass.north {
      fill: var(--primary-text-color);
      font-weight: 500;
    }
    .rose .ring-label {
      font-size: 10px;
      paint-order: stroke;
      stroke: var(--card-background-color, #fff);
      stroke-width: 3px;
      stroke-linejoin: round;
    }
    .rose .petal {
      outline: none;
      transform-box: view-box;
      transform-origin: 0 0;
      transform: scale(0);
      transition: transform var(--cd-duration) var(--cd-easing);
    }
    :host([ready]) .rose .petal {
      transform: scale(1);
    }
    .rose .petal.entity {
      cursor: pointer;
    }
    .rose .petal:focus-visible path {
      stroke: var(--primary-text-color);
      stroke-width: 1.5px;
    }
    .rose-tip {
      top: 0;
      white-space: nowrap;
    }
    .tooltip.rose-tip.right {
      transform: translate(10px, -50%);
    }
    .tooltip.rose-tip.left {
      transform: translate(calc(-100% - 10px), -50%);
    }
    .readout {
      flex: 1 1 150px;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
      gap: 8px 16px;
    }
    .stat {
      display: flex;
      flex-direction: column;
      min-width: 0;
      border-radius: 4px;
    }
    .stat.entity {
      cursor: pointer;
    }
    .stat:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    .stat-label {
      color: var(--secondary-text-color);
      font-size: 0.875em;
    }
    .stat-value {
      font-size: 1.25em;
      font-weight: 500;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      font-variant-numeric: tabular-nums;
    }
    .keys {
      display: flex;
      gap: 4px;
      margin-top: 6px;
    }
    .key {
      flex: 1 1 0;
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }
    .key-swatch {
      width: 100%;
      height: 10px;
      border-radius: 2px;
    }
    .key-label {
      font-size: 11px;
      color: var(--secondary-text-color);
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    .frame.compact .rose-wrap {
      max-width: 170px;
      flex-basis: 150px;
    }
    .frame.compact .wind {
      gap: 4px 12px;
    }
    .frame.compact .readout {
      gap: 8px;
    }
    .frame.compact .stats {
      gap: 4px 12px;
    }
    .frame.compact .stat-value {
      font-size: 1.05em;
    }
  `,thumbnail:()=>q`
    <circle cx="32" cy="20" r="17" fill="none" stroke="var(--divider-color, #ccc)" stroke-dasharray="2 2" />
    <path d="M32 20 L21 29 A14 14 0 0 1 18 23 Z" fill="var(--primary-color, #03a9f4)" />
    <path d="M32 20 L27 34 A15 15 0 0 1 22 32 Z" fill="var(--primary-color, #03a9f4)" opacity="0.7" />
    <path d="M32 20 L23 14 A10 10 0 0 1 26 11 Z" fill="var(--primary-color, #03a9f4)" opacity="0.5" />
    <path d="M32 20 L36 12 A9 9 0 0 1 40 15 Z" fill="var(--primary-color, #03a9f4)" opacity="0.4" />
    <path d="M32 20 L40 24 A9 9 0 0 1 37 27 Z" fill="var(--primary-color, #03a9f4)" opacity="0.4" />`,validate(e){fi(e),HE(e),pd(e),zc(e),WE(e),RE(e)},editor:function(e){const t=rg(`wind_rose|${Pf(e.config)}`,e.hass,()=>[...Df(e.hass,e.config).filter(e=>!e.schema?.some(e=>"group_by"===e.name)),{type:"grid",name:"",schema:[{name:"sectors",selector:Ff(e.hass,"sectors",jE.map(String))},{name:"calm",selector:{number:{min:0,mode:"box",step:"any"}}}]},{type:"grid",name:"",schema:[{name:"tooltip",selector:{boolean:{}}},{name:"compact",selector:{boolean:{}}}]}]),o=e.config.entities??[],r={...e,config:(n=e.config,"number"==typeof n.sectors?{...n,sectors:String(n.sectors)}:n),commit:t=>e.commit(function(e){if("string"!=typeof e.sectors)return e;const t=Number(e.sectors);return{...e,sectors:Number.isFinite(t)?t:e.sectors}}(t))};var n;const a="margin: 0 0 12px; color: var(--secondary-text-color); font-size: 0.875em; line-height: 1.4;";return R`<p class="wind-roles" style=${a}>
      ${Ye(e.hass,"editor_wind_roles")}
      <br /><b
        >${Ye(e.hass,"editor_wind_now",{direction:UE(e,o[0]),speed:UE(e,o[1])})}</b
      >
    </p>
    ${"statistics"===e.config.source?R`<p class="wind-statistics" style=${a}>${Ye(e.hass,"editor_wind_statistics")}</p>`:Z}
    ${ug(r,"chart",t,DE)}`},disconnect(e){wi(e),GE.delete(e)},render(e){const t={...Ec(e.raw),header:"above"},o=function(e){const t=e.config.entities.length?e.config.entities:e.items.map(e=>e.config),o=t=>t&&{id:t.entity,entity:t,index:e.items.findIndex(e=>e.entityId===t.entity)};return{direction:o(t[0]),speed:o(t[1])}}(e),r=o.direction;if(!r)return R``;const n=function(e,t,o,r=Date.now()){const n=HE(e.raw),a=e.raw.source??"history",i=$r(e.hass),s=Fr(n,r,i,n.navigate?Or(e.host,n):0),l={start:s.start,end:s.end},c=[{entity:t.id,attribute:t.entity.attribute,bearing:!0},...o?[{entity:o.id,attribute:o.entity.attribute}]:[]],d="statistics"===a?function(e){return{period:e.end-e.start<=1728e5?"5minute":"hour",types:["mean","max"],value:"mean"}}(l):void 0,u=d?pn[d.period]:1/0,h=d?{start:l.start-u,end:l.end}:l,p=kn(e.host,e.requestUpdate).get(e.hass,c,h,a,{live:s.live,statistics:d}),m=o?[t.entity,o.entity]:[t.entity],f=Ia(e.host,e.hass,m,h,s.live,e.requestUpdate,e.raw),g=(e,t)=>Ra(t.entity,p.data.get(rn(e))??[],f),y=g(c[0],t),v=o?g(c[1],o):void 0;return{frame:{status:Wa(p.status,f),error:p.error,range:l,period:n,source:a,series:[],live:s.live,back:s.back,zone:i},direction:y,speed:v?.some(e=>null!==e.v)?v:void 0,until:Math.min(l.end,r),maxHold:u}}(e,r,o.speed),{frame:a}=n,i=bi(a,e),s=R`<div class="chart-message">${Ye(e.hass,"chart_no_data")}</div>`,l="ready"!==a.status?ki(a,e):n.direction.every(e=>null===e.v)?s:void 0;if(l)return Sc(t,i,l);const c=WE(e.raw),d=n.speed?o.speed:void 0,u=d?function(e,t){const o=e.entity.attribute?"":String(t.hass.states[e.id]?.attributes?.unit_of_measurement??""),r=e.entity.unit??o,n=void 0===e.entity.unit?void 0:Va(o||void 0,e.entity.unit);return n?{unit:r,conversion:n}:{unit:r}}(d,e):void 0,h=u?.unit,p=n.speed&&Ga(n.speed,u?.conversion),m=function(e){switch((e??"").trim().toLowerCase()){case"km/h":case"kmh":case"kph":return{from:[0,12,20,29,39],calm:1.8};case"mph":return{from:[0,8,13,19,25],calm:1.1};case"kn":case"kt":case"kts":case"knot":case"knots":return{from:[0,7,11,17,22],calm:1};case"ft/s":return{from:[0,10,20,30,40],calm:1.6};default:return{from:[0,3,6,9,12],calm:.5}}}(h),f=d?function(e,t,o){return e!==Pt&&e.length>0?e.map((t,r)=>({from:t.from,color:Le(t.color),label:t.label??ZE(t.from,e[r+1]?.from,o)})):t.map((e,r)=>({from:e,color:qE[r%qE.length],label:ZE(e,t[r+1],o)}))}(vp(d.entity.severity,e.hass,h),m.from,e):[{from:0,color:"var(--primary-color, #2f6fe4)",label:""}],g=d?RE(e.raw)??m.calm:0,y=function(e,t,o,r=1/0){const n=new Set([o]);for(const c of t?[e,t]:[e])for(const e of c)n.add(e.t),Number.isFinite(r)&&n.add(e.t+r);const a=[...n].filter(e=>e<=o).sort((e,t)=>e-t),i=[];let s=-1,l=-1;for(let c=0;c+1<a.length;c++){const o=a[c],n=a[c+1]-o;for(;s+1<e.length&&e[s+1].t<=o;)s++;const d=LE(e,s,o,r);if(null===d)continue;let u=null;if(t){for(;l+1<t.length&&t[l+1].t<=o;)l++;if(u=LE(t,l,o,r),null===u)continue}const h=i[i.length-1];h&&h.dir===d&&h.speed===u?h.ms+=n:i.push({dir:d,speed:u,ms:n})}return i}(n.direction,p,n.until,n.maxHold),v=function(e,t,o,r=0){const n=Math.max(1,o.length),a=Array.from({length:t},()=>new Array(n).fill(0));let i=0,s=0,l=0,c=0;for(const m of e){if(i+=m.ms,null!==m.speed&&(l+=m.ms,c+=m.speed*m.ms,m.speed<r)){s+=m.ms;continue}const e=null===m.speed?0:FE(m.speed,o);a[CE(m.dir,t)][e]+=m.ms}const d=e=>i>0?e/i:0,u=a.map(e=>e.map(d)),h=u.map(e=>e.reduce((e,t)=>e+t,0));let p=-1;return h.forEach((e,t)=>{e>0&&(p<0||e>h[p])&&(p=t)}),{total:i,calm:d(s),sectors:u,totals:h,prevailing:p,meanSpeed:l>0?c/l:null}}(y,c,f.map(e=>e.from),g);if(v.total<=0)return Sc(t,i,s);const _=function(e){if(!(e>0))return[];const t=e/3,o=10**Math.floor(Math.log10(t)),r=[1,2,2.5,5,10].map(e=>e*o).find(e=>e>=t-1e-9)??10*o,n=Math.max(1,Math.ceil(e/r-1e-9));return Array.from({length:n},(e,t)=>Math.round((t+1)*r*1e3)/1e3)}(100*Math.max(0,...v.totals)),b=(_[_.length-1]??100)/100,x={rose:v,n:c,bands:f,rings:_,radius:e=>10+e/b*90},w=t=>VE(t,e),$={direction:v.prevailing<0?"":NE(v.prevailing,c),share:v.prevailing<0?"":w(v.totals[v.prevailing]),calm:w(v.calm)},k=Ye(e.hass,v.prevailing<0?"wind_aria_still":d?"wind_aria_calm":"wind_aria",$),M=d?{unit:h??"",decimals:d.index>=0?e.items[d.index].decimals:1,points:p??[]}:void 0;return Sc(t,i,R`<div class="wind">
        <div class="rose-wrap">
          ${KE(x,r,k,e)} ${function(e,t,o){const r=GE.get(o.host);if(!(void 0!==r&&hd(o.raw)&&e.rose.totals[r]>0))return Z;const n=2*r*Math.PI/e.n,[a,i]=OE(e.radius(e.rose.totals[r]),n),s=a>0?"left":"right",l=void 0===t?[{color:e.bands[0].color,name:Ye(o.hass,"wind_share"),share:e.rose.totals[r]}]:e.rose.sectors[r].map((o,r)=>({color:e.bands[r].color,name:Kt(e.bands[r].label,t),share:o})).filter(e=>e.share>0);return R`<div class="hover-layer" aria-hidden="true">
    <div
      class="tooltip rose-tip ${s}"
      style="left:${(a+XE)/248*100}%;top:${(i+XE)/248*100}%"
    >
      <div class="tooltip-time">${NE(r,e.n)} · ${VE(e.rose.totals[r],o,!0)}</div>
      ${l.map(e=>R`<div class="tooltip-row">
            <span class="swatch" style="background:${e.color}"></span>
            <span class="tooltip-name">${e.name}</span>
            <span class="tooltip-value">${VE(e.share,o,!0)}</span>
          </div>`)}
    </div>
  </div>`}(x,M?M.unit:void 0,e)}
        </div>
        ${QE(x,{direction:r,speed:d},M,e)}
      </div>`)}},tS=[{name:"days",path:["days"],default:1},{name:"period_offset",path:["period","offset"],default:0},{name:"period_navigate",path:["period","navigate"],default:!1},{name:"center",path:["center"],default:"total"},{name:"bucket",path:["bucket"],default:"60"},{name:"aggregate",path:["aggregate"],default:"auto"},{name:"tooltip",path:["tooltip"],default:!0}];const oS=[{type:"grid",name:"",schema:[{name:"ring_color",selector:{text:{}}},{name:"active",selector:{text:{multiple:!0}}}]}],rS=[{name:"ring_color",path:["color"]},{name:"active",path:["active"]}];const nS=["total","now","none"],aS=new Set(["alarm_control_panel","automation","binary_sensor","calendar","climate","cover","device_tracker","fan","humidifier","input_boolean","lawn_mower","light","lock","media_player","person","remote","schedule","script","siren","switch","timer","vacuum","valve","water_heater"]),iS=e=>e.split(".")[0];function sS(e){const t=e.config.active;if("string"==typeof t&&""!==t.trim()||Array.isArray(t)&&t.length>0)return"state";if(aS.has(iS(e.entityId)))return"state";const o=e.stateObj?.attributes??{};if(!e.config.attribute&&(void 0!==o.unit_of_measurement||void 0!==o.state_class))return"numeric";const r=e.stateObj?.state,n="string"==typeof r&&""!==r.trim()&&Number.isFinite(Number(r));return e.available&&n?"numeric":"state"}function lS(e,t){return e.config.attribute?e.config.attribute:"state"===t&&"climate"===iS(e.entityId)?"hvac_action":void 0}function cS(e,t){if(void 0!==t.aggregate)return t.aggregate;if(void 0!==e.config.transform)return"mean";const o=e.stateObj?.attributes?.state_class;return"total_increasing"===o||"total"===o?"change":"mean"}function dS(e,t,o,r){const n=t.stateObj;let a=o.replace(/_/g," ");if(n){const t=r?e.formatEntityAttributeValue?.(n,r,o):e.formatEntityState?.(n,o);t&&(a=t)}return a.toLocaleLowerCase()}function uS(e,t){const o=Math.round(e)%tf,r=Date.UTC(2e3,0,1,Math.floor(o/60),o%60);return new Intl.DateTimeFormat(t?.locale?.language??"en",{hour:"numeric",minute:"2-digit",hour12:gl(t),timeZone:"UTC"}).format(r)}function hS(e,t,o){return Kt(Gt(e,t.decimals,o),t.unit)}function pS(e,t=Date.now()){const{raw:o,hass:r}=e,n=o.days??1,a=Number(o.bucket??60),i=function(e,t){const o=Nr(e.period);return 1===t?{last:1,unit:"day",calendar:"day",offset:o.offset,navigate:o.navigate,until:"end"}:{last:t,unit:"day",offset:o.offset,navigate:o.navigate,until:"end"}}(o,n),s=Math.max(0,i.offset+(i.navigate?Or(e.host,i):0)),l=$r(r),c=function(e,t,o,r){const n=br("day",_r("day",e,t),-r*o,t),a=[];for(let i=o-1;i>=-1;i--)a.push(br("day",n,-i,t));return a}(t,l,n,s),d=0===s,u=c[c.length-1],h=Math.min(u,t),p=e.items.map(sS),m=e.items.map((e,t)=>({entity:e.entityId,attribute:lS(e,p[t]),text:!0})),f=kn(e.host,e.requestUpdate).get(r,m,{start:c[0],end:d?t:u},"history",{live:d}),g={start:c[0],end:h},y=Ha(e,{start:c[0],end:d?t:u},d),v=Wa(f.status,y),_=Math.max(1,c.slice(0,-1).filter(e=>e<h).length),b=e.items.map((e,t)=>{const i=p[t],s=e.config,d=e.stateObj?Ra(e.config,f.data.get(rn(m[t]))??[],y):[],u={index:t,entity:e,kind:i,color:Le(s.color??pi[t%pi.length]),missing:!e.stateObj,hasData:!1,intervals:[],runs:[],slots:[],heights:[],aggregate:cS(e,o),totalMs:0,count:0,stat:""};if("state"===i){const e=function(e){if("string"==typeof e&&""!==e.trim())return new Set([e.trim()]);if(Array.isArray(e)){const t=e.filter(e=>"string"==typeof e&&""!==e.trim()).map(e=>e.trim());if(t.length)return new Set(t)}return new Set(rf)}(s.active),t=function(e,t,o){const r={active:[],known:[]};for(let n=0;n<e.length;n++){const a=e[n],i=n+1<e.length?e[n+1].t:t.end,s=Math.max(t.start,a.t),l=Math.min(t.end,i);if(l<=s||af(a.s))continue;const c=!0===a.carried||a.t<t.start;sf(r.known,s,l,c),o.has(a.s)&&(sf(r.active,s,l,c),r.word=a.s)}return r}(d,g,e);u.hasData=t.known.length>0,u.word=t.word;const o=t.active;1===n?u.intervals=function(e,t=6e4){if(e.length<=1440)return e;const o=[];for(const r of e){const e=o[o.length-1];e&&r.start-e.end<t?e.end=Math.max(e.end,r.end):o.push({...r})}return o}(o):u.runs=function(e,t,o,r){const n=new Uint16Array(tf),a=new Uint16Array(tf);for(let s=0;s+1<o.length;s++){const i={start:o[s],end:o[s+1]},l=new Uint8Array(tf),c=new Uint8Array(tf);for(const e of lf(t,i))for(const t of uf(e,i.start,r))pf(c,t);for(const t of lf(e,i))for(const e of uf(t,i.start,r))pf(l,e);for(let e=0;e<tf;e++)a[e]+=c[e],n[e]+=l[e]&c[e]}const i=[];for(let s=0;s<tf;s++){if(0===n[s])continue;const e=i[i.length-1];e&&e.to===s&&e.on===n[s]&&e.of===a[s]?e.to=s+1:i.push({from:s,to:s+1,on:n[s],of:a[s]})}return i}(o,t.known,c,l.timeZone),u.totalMs=o.reduce((e,t)=>e+t.end-t.start,0)/_;let a=0;for(let r=0;r+1<c.length;r++)a+=cf(lf(o,{start:c[r],end:c[r+1]}));u.count=a/_;const i=e=>1===n?e:Ye(r,"day_clock_a_day",{text:e}),h=[i(_f(u.totalMs))];u.count>0&&h.push(i(function(e,t){const o=Math.round(10*t)/10;return 1===o?Ye(e,"day_clock_times_one"):Ye(e,"day_clock_times",{n:o})}(r,u.count))),u.stat=h.join(" · ")}else{const t=Ga(d.map(e=>({...e,v:Rr(e.s),s:void 0})),e.conversion),o=gi(e,t,g,h,l,r);u.entity=o.entity,u.slots=function(e,t,o,r,n,a){const i=new Map;for(let s=0;s+1<t.length;s++){const l={start:t[s],end:t[s+1]};if(l.start>=n)break;const c=un(e,ff(l,o),r,n),d=new Map;for(const e of c){if(null===e.v)continue;const t=Math.floor(df(e.t,l.start,a)/o);t<0||t*o>=tf||d.set(t,[...d.get(t)??[],e.v])}for(const[e,t]of d)i.set(e,[...i.get(e)??[],yf(t,r)])}return[...i.entries()].sort((e,t)=>e[0]-t[0]).map(([e,t])=>({index:e,v:t.reduce((e,t)=>e+t,0)/t.length,days:t.length}))}(o.points,c,a,u.aggregate,h,l.timeZone);const i=vf(u.aggregate);if(u.heights=function(e,t){if(0===e.length)return[];const o=e.map(e=>e.v);if(t){const e=Math.max(...o.map(Math.abs));return o.map(t=>e>0?Math.abs(t)/e:0)}const r=Math.min(...o),n=Math.max(...o);return o.map(e=>n>r?.15+.85*(e-r)/(n-r):1)}(u.slots,i),u.hasData=u.slots.length>0,u.hasData){const e=u.slots.reduce((e,t)=>t.v>e.v?t:e),t=uS(e.index*a,r);if(i){const e=hS(u.slots.reduce((e,t)=>e+t.v,0),u.entity,r);u.stat=Ye(r,"day_clock_busiest",{total:1===n?e:Ye(r,"day_clock_a_day",{text:e}),time:t})}else u.stat=Ye(r,"day_clock_peak",{value:hS(e.v,u.entity,r),time:t})}}return u.missing?u.stat=Ye(r,"entity_not_found"):u.hasData||"ready"!==v||(u.stat=Ye(r,"day_clock_no_data")),u});return{status:v,error:f.error,rings:b,bounds:c,days:n,bucket:a,live:d,now:t,period:i,back:s,zone:l}}const mS=new WeakMap;function fS(e){let t=mS.get(e);return t||(t={},mS.set(e,t)),t}function gS(e,t,o){const r=fS(e.host);void 0!==r.timer&&clearTimeout(r.timer),r.timer=void 0,r.ring===t&&r.item===o||(r.ring=t,r.item=o,e.requestUpdate())}const yS=new WeakMap;function vS(e,t){if(yS.has(e.host))return;const o=6e4-t%6e4+50;yS.set(e.host,setTimeout(()=>{yS.delete(e.host),"undefined"!=typeof document&&"hidden"===document.visibilityState?vS(e,Date.now()):e.requestUpdate()},o))}const _S=-132,bS=-120,xS=264,wS=240,$S=92;function kS(e,t,o){const r=mS.get(e.host);if(void 0===r?.ring||void 0===r.item)return Z;const n=t.rings[r.ring],a=o[r.ring]?.[r.item];if(!n||!a)return Z;const{time:i,value:s}=function(e,t,o,r){const n=(e,t)=>Ye(r,"day_clock_range",{from:e,to:t});if("numeric"===e.kind){const a=e.slots[t],i=n(uS(a.index*o.bucket,r),uS((a.index+1)*o.bucket,r)),s=hS(a.v,e.entity,r);return{time:i,value:1===o.days?s:Ye(r,"day_clock_average_value",{value:s})}}if(o.days>1){const o=e.runs[t];return{time:n(uS(o.from,r),uS(o.to,r)),value:Ye(r,"day_clock_on_days",{on:o.on,of:o.of})}}const a=e.intervals[t],i=o.live&&a.end>=o.now-1e3,s=i?Ye(r,"day_clock_now").toLocaleLowerCase():_l(a.end,r),l=_f(a.end-a.start);return{time:n(_l(a.start,r),s),value:i?Ye(r,"day_clock_so_far",{duration:l}):l}}(n,a.item,t,e.hass),[l,c]=bf(a.r+4,a.angle);return R`<div class="dc-tip tooltip ${`${l<0?"tip-right":"tip-left"} ${c<0?"tip-down":"tip-up"}`}" style="left:${(l-_S)/xS*100}%;top:${(c-bS)/wS*100}%" aria-hidden="true">
    <div class="tooltip-time">${i}</div>
    <div class="tooltip-row">
      <span class="swatch" style="background:${n.color}"></span>
      <span class="tooltip-name">${n.entity.name}</span>
      <span class="tooltip-value">${s}</span>
    </div>
  </div>`}function MS(e,t,o){const r=t.toLocaleLowerCase().includes(o.toLocaleLowerCase())?Ye(e,"day_clock_on"):o;return Ye(e,"day_clock_state",{name:t,state:r})}function zS(e,t){const o=e.entity;if(!o.stateObj)return o.display;if("numeric"===e.kind)return Ye(t,"day_clock_state",{name:o.name,state:o.display});const r=lS(o,"state"),n=r?o.stateObj.attributes?.[r]:o.stateObj.state;return"string"!=typeof n?Ye(t,"day_clock_state",{name:o.name,state:o.display}):MS(t,o.name,dS(t,o,n,r))}function ES(e){return e.rings.find(e=>!e.missing)}function SS(e,t,o){const r=Math.min(o,t/Math.max(1,.56*e.length)),n=.62*o;if(r>=n)return{size:r,text:e};const a=Math.max(3,Math.floor(t/(.56*n))-1);return{size:n,text:`${e.slice(0,a).trimEnd()}…`}}function AS(e,t,o){const r=function(e,t){const o=e.raw.center??"total";if("none"===o||0===t.rings.length)return;const{hass:r}=e,n=ES(t);if("now"===o&&t.live&&1===t.days&&n)return[_l(t.now,r),zS(n,r)];const a=t.rings.find(e=>"state"===e.kind&&e.hasData);if(a){const e=a.word?dS(r,a.entity,a.word,lS(a.entity,"state")):Ye(r,"day_clock_on"),o=MS(r,a.entity.name,e);return[_f(a.totalMs),1===t.days?o:Ye(r,"day_clock_per_day",{label:o})]}const i=t.rings.find(e=>"numeric"===e.kind&&e.hasData);if(!i)return;const s=vf(i.aggregate)?hS(i.slots.reduce((e,t)=>e+t.v,0),i.entity,r):i.entity.display;return[s,i.entity.name]}(e,t);if(!r)return Z;const n=Math.min(18,.4*o),a=Math.min(11,.25*o),i=(1.05*n+1.3*a)/2,s=2*Math.sqrt(Math.max(0,o*o-i*i))-8,l=SS(r[0],s,n),c=SS(r[1],s,a),d=.3*l.size+c.size,u=(-.75*l.size+d+.3*c.size)/2;return q`<g class="dc-centre" aria-hidden="true">
    <text class="dc-centre-value" y=${-u} font-size=${l.size}>${l.text}</text>
    <text class="dc-centre-label" y=${d-u} font-size=${c.size}>${c.text}</text>
  </g>`}function jS(e,t){const o=function(e,t=92,o=44){const r=e.map(e=>"state"===e?15:22),n=r.reduce((e,t)=>e+t,0)+4*Math.max(0,e.length-1),a=t-o,i=n>a?a/n:1,s=[];let l=t;for(const c of r){const e=c*i;s.push({r0:l-e,r1:l}),l-=e+4*i}return{rings:s,hole:s.length?s[s.length-1].r0:t}}(t.rings.map(e=>e.kind),$S),r=hd(e.raw),n=t.rings.map((e,r)=>{const{r0:n,r1:a}=o.rings[r];return"state"===e.kind?function(e,t,o,r){const n=t.zone.timeZone;return 1===t.days?e.intervals.map((e,a)=>{const i=uf(e,t.bounds[0],n),s=i.map(([e,t])=>wf(o,r,hf(e),hf(t))).join("");return{d:s,angle:hf(i.length?(i[0][0]+i[i.length-1][1])/2:0),r:r,item:a}}):e.runs.map((e,t)=>({d:wf(o,r,hf(e.from),hf(e.to)),angle:hf((e.from+e.to)/2),r:r,opacity:Math.max(.12,e.on/Math.max(1,e.of)),item:t}))}(e,t,n,a):function(e,t,o,r){const n=tf/t.bucket,a=Math.min(.03,ef/n/8),i=vf(e.aggregate),s=[];return e.slots.forEach((t,l)=>{if(i&&0===t.v)return;const c=t.index/n*ef+a,d=(t.index+1)/n*ef-a,u=o+Math.max(.04,e.heights[l])*(r-o);s.push({d:wf(o,u,c,d),angle:(c+d)/2,r:u,item:l})}),s}(e,t,n,a)}),a=mS.get(e.host),i=t.rings.map((i,s)=>{const{r0:l,r1:c}=o.rings[s],d=1===t.days&&n[s].length<=48,u="state"===i.kind?q`<path class="dc-track" d=${wf(l,c,0,ef)}></path>`:q`<circle class="dc-base" r=${l}></circle>`;return q`<g
      class="entity dc-ring ${i.kind}"
      data-index=${i.index}
      tabindex="0"
      role="group"
      aria-label=${`${i.entity.name}, ${i.stat}`}
    >
      ${u}
      ${n[s].map((t,o)=>q`<path
            class="dc-mark ${a?.ring===s&&a.item===o?"hover":""}"
            d=${t.d}
            fill=${i.color}
            fill-opacity=${t.opacity??Z}
            tabindex=${d?"0":Z}
            @pointerenter=${r?()=>gS(e,s,o):Z}
            @pointerdown=${r?()=>gS(e,s,o):Z}
            @pointerleave=${r?t=>function(e,t){if("touch"!==t.pointerType&&"pen"!==t.pointerType)return void gS(e,void 0,void 0);const o=fS(e.host);void 0!==o.timer&&clearTimeout(o.timer),o.timer=setTimeout(()=>{o.timer=void 0,gS(e,void 0,void 0)},nd)}(e,t):Z}
            @focus=${r?()=>gS(e,s,o):Z}
            @blur=${r?()=>gS(e,void 0,void 0):Z}
          ></path>`)}
    </g>`}),s=function(e){const t=e?.locale?.language??"en";let o=gl(e);if(void 0===o)try{o=!0===new Intl.DateTimeFormat(t,{hour:"numeric"}).resolvedOptions().hour12}catch{o=!1}return o?[0,6,12,18].map(e=>new Intl.DateTimeFormat(t,{hour:"numeric",hour12:!0,timeZone:"UTC"}).format(Date.UTC(2e3,0,1,e))):["00","06","12","18"]}(e.hass),l=Array.from({length:24},(e,t)=>{const o=t/24*ef,r=t%6==0,[n,a]=bf(95,o),[i,s]=bf($S+(r?9:6),o);return q`<line class="dc-tick ${r?"major":""}" x1=${n} y1=${a} x2=${i} y2=${s}></line>`}),c=q`
    <text class="dc-label" x="0" y=${-107} text-anchor="middle">${s[0]}</text>
    <text class="dc-label" x=${104} y="3.5" text-anchor="start">${s[1]}</text>
    <text class="dc-label" x="0" y=${114} text-anchor="middle">${s[2]}</text>
    <text class="dc-label" x=${-104} y="3.5" text-anchor="end">${s[3]}</text>`;let d=Z;if(t.live&&1===t.days){const e=hf(df(t.now,t.bounds[0],t.zone.timeZone)),[r,n]=bf(o.hole,e),[a,i]=bf(101,e);d=q`
      <path class="dc-future" d=${wf(o.hole-1,93,e,ef)}></path>
      <line class="dc-hand" x1=${r} y1=${n} x2=${a} y2=${i}></line>
      <circle class="dc-hand-dot" cx=${a} cy=${i} r="2.6"></circle>`}const u=Ye(e.hass,"chart_aria",{style:Ye(e.hass,"editor_style_day_clock"),names:t.rings.map(e=>e.entity.name).join(", ")});return R`<div class="dc-dial">
    <svg class="dc-svg" viewBox="${_S} ${bS} ${xS} ${wS}" role="img" aria-label=${u}>
      ${l}${c}
      <g class="dc-marks">${i}</g>
      ${d} ${AS(e,t,o.hole)}
    </svg>
    ${r?kS(e,t,n):Z}
  </div>`}function CS(e,t,o=!1){return R`<div class="frame">
    ${e}
    <div class="chart-message ${o?"error":""}">${t}</div>
  </div>`}const NS={layout:"chart",group:"history",height:280,styles:a`
    ${zi}
    ${_d}
    .dc-body {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 8px 20px;
      padding-bottom: 4px;
    }
    .dc-dial {
      position: relative;
      flex: 0 1 280px;
      min-width: 200px;
      aspect-ratio: 264 / 240;
    }
    .dc-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    .dc-track {
      fill: var(--cd-track);
    }
    .dc-base {
      fill: none;
      stroke: var(--divider-color, rgba(127, 127, 127, 0.3));
      stroke-width: 1;
    }
    .dc-mark {
      outline: none;
      transition: fill-opacity 0.15s ease;
    }
    .dc-ring:hover .dc-mark:not(.hover),
    .dc-ring:focus-within .dc-mark:not(.hover) {
      fill-opacity: 0.75;
    }
    .dc-mark.hover {
      stroke: var(--primary-text-color);
      stroke-width: 1.2;
      paint-order: stroke;
    }
    .dc-ring {
      cursor: pointer;
      outline: none;
    }
    .dc-ring:focus-visible .dc-track,
    .dc-ring:focus-visible .dc-base {
      stroke: var(--primary-color);
      stroke-width: 1.5;
    }
    .dc-tick {
      stroke: var(--secondary-text-color);
      stroke-opacity: 0.5;
      stroke-width: 1;
    }
    .dc-tick.major {
      stroke-opacity: 1;
      stroke-width: 1.5;
    }
    .dc-label {
      fill: var(--secondary-text-color);
      font-size: 10px;
    }
    .dc-future {
      fill: var(--card-background-color, #fff);
      fill-opacity: 0.55;
      pointer-events: none;
    }
    .dc-hand {
      stroke: var(--primary-text-color);
      stroke-width: 2;
      stroke-linecap: round;
      pointer-events: none;
    }
    .dc-hand-dot {
      fill: var(--primary-text-color);
    }
    .dc-centre text {
      text-anchor: middle;
      pointer-events: none;
    }
    .dc-centre-value {
      fill: var(--primary-text-color);
      font-weight: 500;
    }
    .dc-centre-label {
      fill: var(--secondary-text-color);
    }
    .dc-marks {
      opacity: 0;
      transition: opacity var(--cd-duration) var(--cd-easing);
    }
    :host([ready]) .dc-marks {
      opacity: 1;
    }
    :host([static]) .dc-marks,
    :host([static]) .dc-mark {
      transition: none;
    }
    .dc-legend {
      flex: 1 1 160px;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .dc-item {
      display: flex;
      gap: 8px;
      align-items: baseline;
      min-width: 0;
    }
    .dc-swatch {
      flex: none;
      width: 10px;
      height: 10px;
      border-radius: 2px;
    }
    .dc-text {
      min-width: 0;
    }
    .dc-name {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dc-stat {
      color: var(--secondary-text-color);
      font-size: 0.875em;
    }
    .dc-item.missing .dc-name {
      color: var(--secondary-text-color);
    }
    .dc-foot {
      margin-top: 4px;
    }
    .dc-now {
      font-weight: 500;
      font-size: 1.1em;
    }
    .dc-tip {
      position: absolute;
      pointer-events: none;
      z-index: 1;
      white-space: nowrap;
    }
    .dc-tip.tip-right {
      transform: translate(6px, 0);
    }
    .dc-tip.tip-left {
      transform: translate(calc(-100% - 6px), 0);
    }
    .dc-tip.tip-right.tip-up {
      transform: translate(6px, -100%);
    }
    .dc-tip.tip-left.tip-up {
      transform: translate(calc(-100% - 6px), -100%);
    }
  `,thumbnail:()=>q`
    <circle cx="32" cy="20" r="15" fill="none" stroke="var(--divider-color, #ccc)" stroke-width="5" />
    <path d="M32 5 A15 15 0 0 1 46.5 16" fill="none" stroke="var(--error-color, #db4437)" stroke-width="5" />
    <path d="M38 33.8 A15 15 0 0 1 22 31" fill="none" stroke="var(--error-color, #db4437)" stroke-width="5" />
    <circle cx="32" cy="20" r="8" fill="none" stroke="var(--divider-color, #ccc)" stroke-width="3" />
    <path d="M32 12 A8 8 0 0 1 39.5 17.5" fill="none" stroke="var(--primary-color, #03a9f4)" stroke-width="3" />
    <line x1="32" y1="20" x2="19" y2="28" stroke="var(--primary-text-color, #212121)" stroke-width="1.5"
      stroke-linecap="round" />`,validate:function(e){pd(e),Na(e),Nr(e.period);const t=e.days;if(void 0!==t&&("number"!=typeof t||!Number.isInteger(t)||t<1||t>31))throw new Error('"days" must be a whole number from 1 to 31');if(void 0!==e.center&&!nS.includes(e.center))throw new Error(`"center" must be one of: ${nS.join(", ")}`);if(void 0!==e.bucket&&!mf.includes(Number(e.bucket)))throw new Error(`"bucket" must be one of: ${mf.join(", ")}`);if(void 0!==e.aggregate&&!ln.includes(e.aggregate))throw new Error(`"aggregate" must be one of: ${ln.join(", ")}`);for(const o of e.entities??[]){if("object"!=typeof o||null===o)continue;const e=o.active;if(void 0===e)continue;const t="string"==typeof e&&""!==e.trim()||Array.isArray(e)&&e.every(e=>"string"==typeof e);if(!t)throw new Error('"active" must be a state or a list of states')}},editor:function(e){var t;return ug({...e,config:(t=e.config,"number"==typeof t.bucket?{...t,bucket:String(t.bucket)}:t),commit:t=>e.commit(function(e){return"string"==typeof e.bucket?{...e,bucket:Number(e.bucket)}:e}(t))},"chart",rg("day_clock",e.hass,()=>{return[{type:"grid",name:"",schema:[{name:"days",selector:{number:{min:1,max:31,mode:"box"}}},{name:"period_offset",selector:{number:{min:0,mode:"box"}}}]},{name:"period_navigate",selector:{boolean:{}}},{name:"center",selector:Ff(t=e.hass,"day_clock_center",["total","now","none"])},{type:"grid",name:"",schema:[{name:"bucket",selector:Ff(t,"bucket",mf.map(String))},{name:"aggregate",selector:Ff(t,"aggregate",["auto",...ln])}]},{name:"tooltip",selector:{boolean:{}}}];var t}),tS)},entityFields:function(){return{schema:oS,fields:rS}},disconnect(e){wi(e),function(e){const t=yS.get(e);void 0!==t&&clearTimeout(t),yS.delete(e)}(e);const t=mS.get(e);void 0!==t?.timer&&clearTimeout(t.timer),mS.delete(e)},render(e){const t=pS(e);t.live&&vS(e,t.now);const o=bi({period:t.period,range:{start:t.bounds[0],end:t.bounds[t.bounds.length-1]},back:t.back,zone:t.zone},e,t.now);return"loading"===t.status?CS(o,Ye(e.hass,"chart_loading")):"error"===t.status?CS(o,Ye(e.hass,"chart_error",{error:t.error??""}),!0):t.rings.every(e=>!e.hasData)?CS(o,Ye(e.hass,"chart_no_data")):R`<div class="frame">
      ${o}
      <div class="dc-body">${jS(e,t)} ${function(e,t){const{hass:o}=e;let r=Z;return t.days>1?r=R`<div class="dc-foot">
      <div class="dc-stat">${Ye(o,"day_clock_average",{n:t.days})}</div>
    </div>`:t.live&&ES(t)&&(r=R`<div class="dc-foot">
      <div class="dc-stat">${Ye(o,"day_clock_now")}</div>
      <div class="dc-now">${_l(t.now,o)} · ${zS(ES(t),o)}</div>
    </div>`),R`<div class="dc-legend">
    ${t.rings.map(e=>R`<div class="dc-item ${e.missing?"missing":""}">
          <span class="dc-swatch" style="background:${e.color}"></span>
          <div class="dc-text">
            <div class="dc-name">${e.entity.name}</div>
            <div class="dc-stat">${e.stat}</div>
          </div>
        </div>`)}
    ${r}
  </div>`}(e,t)}</div>
    </div>`}},LS=["day_of_week","hour_of_day","day_of_month"];function FS(e,t){const o=fr(e,t);return Math.round(Date.UTC(o.year,o.month-1,o.day)/864e5)}function TS(e,t){const o=fr(e,t);return 12*o.year+o.month-1}function OS(e,t,o){const r=t.map(()=>new Array(o).fill(0)),n=t.map(()=>new Array(o).fill(0));for(const a of e)a.slot<0||a.slot>=o||(r[a.panel][a.slot]+=a.v,n[a.panel][a.slot]+=1);return t.map((e,t)=>({key:e,values:r[t].map((e,o)=>n[t][o]?e/n[t][o]:null)}))}function PS(e,t,o,r){const n=o.timeZone;if("day_of_week"===t){const t=Ov(e,o);return{panels:[0,1,2,3,4,5,6].map(e=>({key:e,values:t.slice(24*e,24*e+24).map(e=>e.v)})),slots:24,first:0}}const a=e.filter(e=>null!==e.v),i=Math.max(r.start,r.end-1);if("hour_of_day"===t){const e=FS(r.start,n),t=FS(i,n)-e+1,o=a.map(t=>({panel:fr(t.t,n).hour,slot:FS(t.t,n)-e,v:t.v}));return{panels:OS(o,Array.from({length:24},(e,t)=>t),t),slots:t,first:e}}const s=TS(r.start,n),l=TS(i,n)-s+1,c=a.map(e=>({panel:fr(e.t,n).day-1,slot:TS(e.t,n)-s,v:e.v}));return{panels:OS(c,Array.from({length:31},(e,t)=>t+1),l),slots:l,first:s}}function DS(e){const t=e.filter(e=>null!==e);return t.length?t.reduce((e,t)=>e+t,0)/t.length:void 0}const US={day_of_week:8,hour_of_day:2,day_of_month:26},IS={day_of_week:26,hour_of_day:13,day_of_month:104},HS={day_of_week:"history",hour_of_day:"history",day_of_month:"statistics"},WS=100,RS=100,qS=1e3;function BS(e){const t=e,o=t.cycle??"day_of_week";return{cycle:o,weeks:"number"==typeof t.weeks?t.weeks:US[o]}}function ZS(e){const t=BS(e),o=e.period??{},r={};for(const n of["offset","navigate"])void 0!==o[n]&&(r[n]=o[n]);return{...e,source:e.source??HS[t.cycle],group_by:"day_of_month"===t.cycle?"day":"hour",period:{...r,last:t.weeks,unit:"week"}}}const VS=new Map;function GS(e,t){const o=e?.locale?.language??e?.language??"en",r=`${o}|${JSON.stringify(t)}`;let n=VS.get(r);if(!n){try{n=new Intl.DateTimeFormat(o,{...t,timeZone:"UTC"})}catch{n=new Intl.DateTimeFormat("en",{...t,timeZone:"UTC"})}VS.set(r,n)}return n}const YS=(e,t)=>GS(t,{hour:"numeric",hour12:gl(t)}).format(Date.UTC(2024,0,1,e)),XS=(e,t)=>GS(t,{hour:"numeric",minute:"2-digit",hour12:gl(t)}).format(Date.UTC(2024,0,1,e)),KS=(e,t,o,r=!1)=>GS(o,{weekday:r?"long":"short"}).format(Date.UTC(2024,0,(t-1+e)%7+1));function JS(e,t,o,r){return"day_of_week"===t?KS(e,o,r):"hour_of_day"===t?YS(e,r):String(e)}function QS(e,t,o,r,n,a){if("day_of_week"===r)return`${KS(t,n,a,!0)} ${XS(o,a)} – ${XS((o+1)%24,a)}`;if("hour_of_day"===r){return`${GS(a,{weekday:"short",day:"numeric",month:"short"}).format(864e5*(e.first+o))} ${XS(t,a)}`}const i=e.first+o;return GS(a,{day:"numeric",month:"long",year:"numeric"}).format(Date.UTC(Math.floor(i/12),i%12,t))}function eA(e,t,o){return Ye(o,{day_of_week:"cycle_note_week",hour_of_day:"cycle_note_hour",day_of_month:"cycle_note_month"}[e],{n:t})}function tA(e,t,o){const r=e.series.map(t=>({series:t,data:PS(t.points,o.cycle,e.zone,e.range)})),n=r[0].data.panels,a=r.flatMap(e=>e.data.panels.flatMap(e=>e.values)).filter(e=>null!==e),i=al(a.length?[Math.min(...a),Math.max(...a)]:void 0,{},3),[s,l]=i.domain,c=e=>96-(e-s)/(l-s||1)*92,d=Math.max(0,gc(t)-32-36),u=function(e,t,o,r=4){const n=Math.max(1,Math.floor((t+r)/(o+r)));if(n>=e)return e;const a=Math.ceil(e/n);return Math.ceil(e/a)}(n.length,d,30,4),h=Math.ceil(n.length/u),p=1===h?120:86,m=(d-4*(u-1))/u,f=r.length>1,g=t.hass,y=e.zone.firstDay,v=hd(t.raw),_=r[0].data.slots,b=ay(t.host),x=void 0===b?void 0:Math.floor(b/qS),w=void 0===b?void 0:b%qS,$=v?sy(t,(e,t,o)=>{const r=Math.min(u-1,Math.floor(e*u)),a=Math.min(h-1,Math.floor(t*h))*u+r;if(a>=n.length)return;const i=(o+4)/u,s=Math.min(1,Math.max(0,(e*o-r*i)/Math.max(1,i-4)));return a*qS+Math.round(s*Math.max(0,_-1))}):void 0,k=(e,t)=>Kt(Gt(t,e.series.entity.decimals,g),e.series.entity.unit);let M=Z;if(void 0!==x&&void 0!==w&&x<n.length){const e=x%u,t=Math.floor(x/u),a=e*((d+4)/u)+(_<=1?.5:w/(_-1))*m,i=n[x].key;M=cy({x:d>0?a/d:0,y:(t+.5)/h,plotWidth:d,title:QS(r[0].data,i,w,o.cycle,y,g),rows:r.flatMap(e=>{const t=e.data.panels[x].values[w],r=DS(e.data.panels[x].values);return[{color:e.series.color,name:e.series.entity.name,value:null===t?"—":k(e,t)},...void 0===r?[]:[{name:Ye(g,"cycle_panel_average",{name:JS(i,o.cycle,y,g)}),value:k(e,r)}]]})})}const z=`grid-template-columns:repeat(${u}, minmax(0, 1fr));grid-auto-rows:${p}px`,E=i.ticks.filter(e=>e>=s&&e<=l),S=e.series[0].entity.unit,A=Ye(g,"chart_aria",{style:Ye(g,"editor_style_cycle_plot"),names:e.series.map(e=>e.entity.name).join(", ")}),j="day_of_week"===o.cycle?`${YS(0,g)} – ${YS(23,g)}`:function(e,t,o){const r=e.slots-1;if("hour_of_day"===t){const t=GS(o,{day:"numeric",month:"short"});return`${t.format(864e5*e.first)} – ${t.format(864e5*(e.first+r))}`}const n=GS(o,{month:"short",year:"numeric"}),a=e=>Date.UTC(Math.floor(e/12),e%12,1);return`${n.format(a(e.first))} – ${n.format(a(e.first+r))}`}(r[0].data,o.cycle,g),C=h>1?14:0;return R`<div class="cy" role="img" aria-label=${A}>
    ${1===h?R`<div class="cy-titles" style="grid-template-columns:repeat(${u}, minmax(0, 1fr))" aria-hidden="true">
            ${S?R`<span class="cy-unit">${S}</span>`:Z}
            ${n.map(e=>R`<span class="cy-title">${JS(e.key,o.cycle,y,g)}</span>`)}
          </div>`:Z}
    <div class="cy-body">
      <div class="cy-axis" aria-hidden="true">
        ${Array.from({length:h},(e,t)=>R`<div class="cy-axis-row" style="height:${p}px">
              ${E.map(e=>R`<span class="cy-tick" style="top:calc(${C}px + ${c(e)/RS} * (100% - ${C}px))"
                    >${Gt(e,i.decimals,g)}</span
                  >`)}
              ${0===t&&C>0&&S?R`<span class="cy-unit">${S}</span>`:Z}
            </div>`)}
      </div>
      <div
        class="cy-grid ${$?"hoverable":""}"
        style=${z}
        @pointerdown=${$?.move}
        @pointermove=${$?.move}
        @pointerleave=${$?.leave}
        @pointercancel=${$?.leave}
      >
        ${n.map((e,t)=>R`<div class="cy-panel" style="padding-top:${C}px">
              <svg class="cy-svg" viewBox="0 0 ${WS} ${RS}" preserveAspectRatio="none">
                <rect class="cy-bg" x="0" y="0" width=${WS} height=${RS} rx="3"></rect>
                ${r.map(e=>function(e,t,o,r){const{values:n}=e.data.panels[t],a=e.data.slots,i=e=>a<=1?50:e/(a-1)*WS,s=n.map((e,t)=>({k:t,v:e})),l=di(s).map(e=>1===e.length?`M${i(e[0].k)},${o(e[0].v)}h0.01`:ci(e.map(e=>[i(e.k),o(e.v)]),"straight")).join(""),c=DS(n);return q`<g class="cy-series" data-series=${e.series.index}>
    ${void 0===c?Z:q`<line class="cy-mean ${r?"multi":""}" x1="0" x2=${WS} y1=${o(c)} y2=${o(c)}
            stroke=${r?e.series.color:"var(--cd-cycle-mean)"}></line>`}
    <path class="cy-line" d=${l} stroke=${e.series.color}></path>
  </g>`}(e,t,c,f))}
                ${x===t&&void 0!==w?q`<line class="cy-guide" x1=${(_<=1?.5:w/(_-1))*WS}
                      x2=${(_<=1?.5:w/(_-1))*WS} y1="0" y2=${RS}></line>`:Z}
              </svg>
              ${h>1?R`<span class="cy-inline-title">${JS(e.key,o.cycle,y,g)}</span>`:Z}
            </div>`)}
        ${M}
      </div>
    </div>
    <div class="cy-ends" aria-hidden="true">${j}</div>
    <div class="cy-legend">
      ${r.map(e=>R`<span
            class="entity cy-key"
            data-index=${e.series.index}
            tabindex="0"
            aria-label=${e.series.entity.label}
          >
            <span class="cy-swatch" style="background:${e.series.color}"></span>${f?e.series.entity.name:eA(o.cycle,o.weeks,g)}
          </span>`)}
      ${f?R`<span class="cy-key">${eA(o.cycle,o.weeks,g)}</span>`:Z}
      <span class="cy-key"><span class="cy-dash"></span>${Ye(g,"cycle_mean_legend")}</span>
    </div>
  </div>`}const oA=[{name:"cycle_plot_cycle",path:["cycle"],default:"day_of_week"},{name:"cycle_plot_weeks",path:["weeks"]},...Tf.filter(e=>["period_offset","period_navigate","source","aggregate"].includes(e.name)),{name:"tooltip",path:["tooltip"],default:!0}];const rA={layout:"chart",group:"history",height:230,styles:a`
    ${zi}
    ${_d}
    .cy {
      --cd-cycle-mean: var(--error-color, #db4437);
    }
    .cy-titles,
    .cy-grid {
      display: grid;
      gap: ${4}px;
    }
    .cy-titles {
      position: relative;
      margin-left: 36px;
      padding-bottom: 4px;
    }
    .cy-title,
    .cy-inline-title {
      font-size: 11px;
      color: var(--secondary-text-color);
      text-align: center;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .cy-body {
      display: flex;
      gap: 0;
    }
    .cy-axis {
      flex: none;
      width: 32px;
      margin-right: 4px;
      display: flex;
      flex-direction: column;
      gap: ${4}px;
    }
    .cy-axis-row {
      position: relative;
    }
    .cy-tick {
      position: absolute;
      right: 0;
      transform: translateY(-50%);
      font-size: 10px;
      line-height: 1;
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .cy-unit {
      position: absolute;
      right: 0;
      top: -1px;
      font-size: 10px;
      line-height: 1;
      color: var(--secondary-text-color);
      white-space: nowrap;
    }
    .cy-titles .cy-unit {
      left: -36px;
      width: 32px;
      top: 1px;
      text-align: right;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .cy-grid {
      position: relative;
      flex: 1 1 auto;
      min-width: 0;
    }
    .cy-grid.hoverable {
      cursor: crosshair;
    }
    .cy-panel {
      position: relative;
      min-width: 0;
      box-sizing: border-box;
    }
    .cy-inline-title {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      font-size: 10px;
      pointer-events: none;
    }
    .cy-svg {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    .cy-svg path,
    .cy-svg line {
      vector-effect: non-scaling-stroke;
    }
    .cy-bg {
      fill: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
    }
    .cy-line {
      fill: none;
      stroke-width: 1.75px;
      stroke-linejoin: round;
      stroke-linecap: round;
      opacity: 0;
      transition: opacity var(--cd-duration) var(--cd-easing);
    }
    :host([ready]) .cy-line {
      opacity: 1;
    }
    :host([static]) .cy-line {
      transition: none;
    }
    .cy-mean {
      stroke-width: 1.25px;
      stroke-dasharray: 3 2;
    }
    .cy-mean.multi {
      opacity: 0.7;
    }
    .cy-guide {
      stroke: var(--secondary-text-color);
      stroke-width: 1px;
    }
    .cy-ends {
      margin-left: 36px;
      padding-top: 3px;
      font-size: 10px;
      color: var(--secondary-text-color);
      white-space: nowrap;
      min-width: 0;
    }
    .cy-legend {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 14px;
      padding-top: 8px;
      font-size: 0.8125em;
      color: var(--secondary-text-color);
    }
    .cy-key {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
      border-radius: 4px;
    }
    .cy-key.entity {
      cursor: pointer;
    }
    .cy-key.entity:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    .cy-swatch {
      flex: none;
      width: 10px;
      height: 10px;
      border-radius: 2px;
    }
    .cy-dash {
      flex: none;
      width: 14px;
      border-top: 2px dashed var(--cd-cycle-mean);
    }
  `,thumbnail:()=>q`
    ${[0,1,2,3,4].map(e=>q`<g transform="translate(${3+12*e} 6)">
        <rect width="10" height="28" rx="1.5" fill="var(--primary-text-color, #212121)" fill-opacity="0.06"></rect>
        <path d=${e<3?"M1 22L3 21L4 8L5 20L7 12L9 20":"M1 22L3 14L5 13L7 14L9 22"} fill="none"
          stroke="var(--primary-color, #03a9f4)" stroke-width="1.2" stroke-linejoin="round"></path>
        <path d="M1 17H9" stroke="var(--error-color, #db4437)" stroke-width="0.8" stroke-dasharray="1.5 1"></path>
      </g>`)}`,validate:function(e){const t=e;if(void 0!==t.cycle&&!LS.includes(t.cycle))throw new Error(`"cycle" must be one of: ${LS.join(", ")}`);const o=IS[t.cycle??"day_of_week"];if(void 0!==t.weeks&&!(Number.isInteger(t.weeks)&&t.weeks>=1&&t.weeks<=o))throw new Error(`"weeks" must be a whole number from 1 to ${o}`);fi(ZS(e)),pd(e)},editor:function(e){const t=BS(e.config),o=rg(`cycle_plot|${t.cycle}`,e.hass,()=>[{name:"cycle_plot_cycle",selector:Ff(e.hass,"cycle_plot_cycle",LS)},{type:"grid",name:"",schema:[{name:"cycle_plot_weeks",selector:{number:{min:1,max:IS[t.cycle],mode:"box",placeholder:US[t.cycle]}}},{name:"period_offset",selector:{number:{min:0,mode:"box"}}}]},{name:"period_navigate",selector:{boolean:{}}},{type:"grid",name:"",schema:[{name:"source",selector:Ff(e.hass,"source",mi)},{name:"aggregate",selector:Ff(e.hass,"aggregate",ln)}]},{name:"tooltip",selector:{boolean:{}}}]),r=oA.map(e=>"source"===e.name?{...e,default:HS[t.cycle]}:e);return ug(e,"chart",o,r)},entityFields:()=>({schema:[{name:"series_color",selector:{text:{}}}],fields:[{name:"series_color",path:["color"]}]}),disconnect(e){wi(e),yc(e),iy(e)},render(e){const t=BS(e.raw),o=yi({...e,raw:ZS(e.raw)}),r=bi(o,e),n=$i(o,e),a=ki(o,e);return a?R`<div class="frame">${r}${n}${a}</div>`:R`<div class="frame">${r}${n}${tA(o,e,t)}</div>`}};function nA(e,t){if(null!=e&&""!==e){if("number"==typeof e&&Number.isFinite(e))return{value:e,soft:!1};if("string"==typeof e){const t=e.trim(),o=t.startsWith("~"),r=Number(o?t.slice(1):t);if(""!==t&&"~"!==t&&Number.isFinite(r))return{value:r,soft:o}}throw new Error(`"${t}" must be a number, or ~ and a number for a soft limit (e.g. "~0")`)}}function aA(e,t={}){let[o,r]=e??[t.min?.value??0,t.max?.value??1];if(t.fromZero&&(o>0&&(o=0),r<0&&(r=0)),void 0!==t.minRange&&r-o<t.minRange){const e=(o+r)/2;o=e-t.minRange/2,r=e+t.minRange/2}let[n,a]=Ws([o,r],.1);t.fromZero&&0===o&&(n=0),t.fromZero&&0===r&&(a=0);const{min:i,max:s}=t;return i&&(n=i.soft&&o<i.value?n:i.value),s&&(a=s.soft&&r>s.value?a:s.value),a<=n&&(a=n+1),[n,a]}function iA(e,t,o){const r=[];for(const c of e){const e=Math.min(c.end??c.t,o);if(c.t>=o)break;r.push({...c,start:c.t,end:e,t:Math.round((c.t+e)/2)})}const n=r.filter(e=>null!==e.v);if(0===n.length)return r;const a=r[0],i=r[r.length-1],s=[...r];null!==a.v&&a.t>t.start&&s.unshift({t:t.start,v:a.v,carried:!0});const l=Math.min(t.end,o);return null!==i.v&&i.t<l&&s.push({t:l,v:i.v,carried:!0}),s}function sA(e,t){if(void 0!==e&&!ln.includes(e))throw new Error(`${t} must be one of: ${ln.join(", ")}`)}const lA=[...Tf,{name:"points_per_hour",path:["points_per_hour"],default:.5},{name:"graph",path:["graph"],default:"line"},{name:"fill",path:["fill"],default:"fade"},{name:"curve",path:["curve"],default:"smooth"},{name:"line_width",path:["line_width"],default:Di},{name:"points",path:["points"],default:"hover"},{name:"labels",path:["labels"],default:"hover"},{name:"height",path:["height"],default:150},{name:"bar_spacing",path:["bar_spacing"],default:4},{name:"color_transition",path:["color_transition"],default:"smooth"},{name:"extrema",path:["extrema"],default:!1},{name:"average",path:["average"],default:!1},{name:"legend",path:["legend"],default:!0},{name:"trend_y_min",path:["y_min"]},{name:"trend_y_max",path:["y_max"]},{name:"min_range",path:["min_range"]},{name:"y_min_secondary",path:["y_min_secondary"]},{name:"y_max_secondary",path:["y_max_secondary"]},{name:"min_range_secondary",path:["min_range_secondary"]},{name:"value_factor",path:["value_factor"],default:0},{name:"align_header",path:["align_header"],default:"default"},{name:"align_icon",path:["align_icon"],default:"right"},{name:"align_state",path:["align_state"],default:"left"},{name:"font_size",path:["font_size"],default:100},{name:"font_size_header",path:["font_size_header"]},{name:"color_name",path:["color_name"],default:!1},{name:"color_value",path:["color_value"],default:!1},{name:"trend_color_icon",path:["color_icon"],default:!1},{name:"group",path:["group"],default:!1},{name:"icon_image",path:["icon_image"]},{name:"trend_tooltip",path:["tooltip"],default:!0}],cA=(...e)=>({type:"grid",name:"",schema:e}),dA=e=>({name:e,selector:{boolean:{}}}),uA=(e,t,o,r="any")=>({name:e,selector:{number:{mode:"box",step:r,...void 0!==t?{min:t}:{},...void 0!==o?{max:o}:{}}}}),hA=e=>({name:e,selector:{text:{}}});function pA(e){const t={};for(const o of["y_min","y_max","y_min_secondary","y_max_secondary"])"number"==typeof e[o]&&(t[o]=String(e[o]));return t}const mA=[{name:"series_color",path:["color"]},{name:"curve",path:["curve"]},{name:"line_width",path:["line_width"]},{name:"entity_aggregate",path:["aggregate"]},{name:"y_axis_side",path:["y_axis"],default:"primary"},{name:"fixed_value",path:["fixed_value"],default:!1},{name:"show_graph",path:["show_graph"],default:!0},{name:"show_line",path:["show_line"],default:!0},{name:"show_fill",path:["show_fill"],default:!0},{name:"show_points",path:["show_points"]},{name:"show_legend_entity",path:["show_legend"],default:!0},{name:"show_legend_state",path:["show_legend_state"],default:!1},{name:"show_indicator",path:["show_indicator"],default:!1},{name:"show_state",path:["show_state"],default:!1}];const fA=["line","bar","none"],gA=["solid","fade","none"],yA=["hover","always","never"],vA=["default","left","right","center"],_A=["right","left","state"],bA=["left","right","center"],xA=["smooth","hard"];function wA(e,t){return void 0===e?t:!0===e?"always":!1===e?"never":e}function $A(e){return void 0===e||!0===e?"fade":!1===e?"none":e}const kA=e=>"number"==typeof e&&Number.isFinite(e)?e:void 0;function MA(e){return{graph:e.graph??"line",fill:$A(e.fill),points:wA(e.points,"hover"),labels:wA(e.labels,"hover"),pointsPerHour:kA(e.points_per_hour)??.5,height:kA(e.height)??150,lineWidth:kA(e.line_width)??2.5,barSpacing:kA(e.bar_spacing)??4,transition:e.color_transition??"smooth",extrema:!0===e.extrema,average:!0===e.average,legend:!1!==e.legend,factor:Math.pow(10,kA(e.value_factor)??0),alignHeader:e.align_header??"default",alignIcon:e.align_icon??"right",alignState:e.align_state??"left",fontSize:kA(e.font_size)??100,fontSizeHeader:kA(e.font_size_header),colorName:!0===e.color_name,colorValue:!0===e.color_value,colorIcon:!0===e.color_icon,group:!0===e.group,iconImage:"string"==typeof e.icon_image&&""!==e.icon_image?e.icon_image:void 0,primary:{min:nA(e.y_min,"y_min"),max:nA(e.y_max,"y_max"),minRange:kA(e.min_range)},secondary:{min:nA(e.y_min_secondary,"y_min_secondary"),max:nA(e.y_max_secondary,"y_max_secondary"),minRange:kA(e.min_range_secondary)}}}function zA(e,t,o){if(void 0!==e&&!t.includes(e))throw new Error(`"${o}" must be one of: ${t.join(", ")}`)}function EA(e,t,o,r=1/0,n=!1){if(void 0!==e&&("number"!=typeof e||!Number.isFinite(e)||e<o||e>r||n&&!Number.isInteger(e))){throw new Error(`"${t}" must be ${n?"a whole number":"a number"} ${r===1/0?`${o} or more`:`from ${o} to ${r}`}`)}}function SA(e,t){if(void 0!==e&&"boolean"!=typeof e)throw new Error(`"${t}" must be true or false`)}function AA(e,t,o){const r=Math.min(e.range.end,Date.now()),n="bar"===o.graph,a=n&&0===o.pointsPerHour?.5:o.pointsPerHour,i=e.group?[]:function(e,t,o=500){const r=e.end-e.start;if(r<=0||t<=0)return[];const n=Math.max(1,Math.min(o,Math.round(r/36e5*t))),a=r/n,i=[];for(let s=0;s<=n;s++)i.push(s===n?e.end:Math.round(e.start+s*a));return i}(e.range,a,n?96:500),s=t.raw.aggregate??"mean";return e.series.map(t=>{const n=t.entity.config;let a=t.points;n.fixed_value&&null!==t.entity.value?a=[{t:e.range.start,v:t.entity.value},{t:r,v:t.entity.value}]:e.group?a=iA(t.points,e.range,r):i.length&&(a=iA(function(e,t,o,r,n){if(t.length<2)return e;let a=e;const i=e[e.length-1],s=e[e.length-2];return"history"===r&&i&&s&&i.t===n&&i.v===s.v&&(a=e.slice(0,-1)),"statistics"===r?hn(a,t,o,n):un(a,t,o,n)}(t.points,i,n.aggregate??s,e.source,r),e.range,r)),1!==o.factor&&(a=a.map(e=>null===e.v?e:{...e,v:e.v*o.factor}));const l=void 0!==n.color?Le(n.color):void 0,c=!l&&(e=>e.config.severity!==Pt)(t.entity),d=null===t.entity.value?null:t.entity.value*o.factor,u=l??(c&&null!==d?Le(Pe(d,t.entity.bands).color):t.color);return{index:t.index,entity:t.entity,own:n,points:a,color:c?void 0:l??t.color,current:u,curve:t.curve,secondary:"secondary"===n.y_axis,graphed:!1!==n.show_graph}})}function jA(e){let t=1/0,o=-1/0;for(const r of e)for(const e of r.points)null!==e.v&&(e.v<t&&(t=e.v),e.v>o&&(o=e.v));return t===1/0?void 0:[t,o]}const CA=e=>Math.round(1e4*e)/100+"%";function NA(e,t,o){return e.filter(({series:e})=>void 0===e.color).map(({series:e})=>{const r=function(e,t,o){const[r,n]=t,a=e=>Math.min(1,Math.max(0,(e-r)/(n-r))),i=[];return e.forEach((t,r)=>{const n=Le(t.color),s=Number.isFinite(t.from)?a(t.from):0,l=r+1<e.length?a(e[r+1].from):1;"hard"===o?i.push({offset:s,color:n},{offset:l,color:n}):(0===r||r===e.length-1||s<l)&&(i.push({offset:s,color:n}),r===e.length-1&&i.push({offset:1,color:n}))}),i}(e.entity.bands,t.get(e.secondary),o.transition);return q`<linearGradient id="cd-trend-${e.index}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1=${hi} y2="0">
        ${r.map(e=>q`<stop offset=${e.offset} stop-color=${e.color}></stop>`)}
      </linearGradient>`})}const LA=e=>e.color??`url(#cd-trend-${e.index})`;function FA(e,t){return void 0!==e.start&&void 0!==e.end&&e.end>e.start?`${_l(e.start,t.hass)} – ${_l(e.end,t.hass)}`:_l(e.t,t.hass)}function TA(e,t,o,r){const n=o.colorIcon?`color:${r}`:"";return o.iconImage?R`<span class="trend-icon"><img src=${o.iconImage} alt="" /></span>`:R`<span class="trend-icon" style=${n}>
    <ha-state-icon .hass=${t.hass} .stateObj=${e.stateObj} .icon=${pp(e)}></ha-state-icon>
  </span>`}function OA(e,t,o,r){if(!t.extrema&&!t.average)return Z;const n=function(e,t){let o,r,n=0,a=0;for(let i=0;i<e.length;i++){const s=e[i];if(null!==s.v)if(s.carried||((!o||s.v<o.v)&&(o={t:s.t,v:s.v}),(!r||s.v>r.v)&&(r={t:s.t,v:s.v})),t){const t=e[i+1],o=t?t.t-s.t:0;n+=s.v*o,a+=o}else s.carried||(n+=s.v,a+=1)}if(o&&r)return{min:o,max:r,mean:a>0?n/a:(o.v+r.v)/2}}(e.points,r);if(!n)return Z;const a=(t,r,n)=>R`<span class="trend-chip ${t}"
      ><span class="trend-chip-type">${Ye(o.hass,t)}</span> ${(t=>Kt(Gt(t,e.entity.decimals,o.hass),e.entity.unit))(r)}${void 0!==n?R` · <span class="trend-chip-time">${_l(n,o.hass)}</span>`:Z}</span
    >`;return R`<div class="trend-info" style="--series:${e.current}">
    ${t.extrema?a("trend_min",n.min.v,n.min.t):Z}
    ${t.average?a("trend_avg",n.mean):Z}
    ${t.extrema?a("trend_max",n.max.v,n.max.t):Z}
  </div>`}const PA={layout:"chart",group:"history",height:170,gridOptions:{columns:6,min_columns:3,min_rows:2},styles:a`
    ${zi}
    ${_d}
    .content.style-trend {
      padding: 0;
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    .content.style-trend > .chart {
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    /* The graph sits on the card's bottom edge, its corners cut by the card's rounding. */
    ha-card:has(> .content.style-trend) {
      overflow: hidden;
      display: flex;
      flex-direction: column;
      height: 100%;
    }
    ha-card:has(> .content.style-trend .trend.group) {
      box-shadow: none;
      border: none;
      background: none;
    }
    .trend {
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    .trend-top {
      padding: 16px 16px 0;
    }
    .trend.group .trend-top {
      padding: 0 0 0;
    }
    .trend.no-graph .trend-top {
      padding-bottom: 16px;
    }
    .trend-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-width: 0;
      cursor: pointer;
      border-radius: 4px;
      font-size: 14px;
    }
    .trend-header.icon-left {
      flex-direction: row-reverse;
      justify-content: flex-end;
    }
    .trend-header.align-left {
      justify-content: flex-start;
    }
    .trend-header.align-right {
      justify-content: flex-end;
    }
    .trend-header.align-center {
      justify-content: center;
    }
    .trend-name {
      font-size: 1.15em;
      font-weight: 500;
      line-height: 1.4em;
      color: var(--primary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      min-width: 0;
    }
    .trend-icon {
      flex: none;
      display: inline-flex;
      color: var(--state-icon-color, #44739e);
    }
    .trend-icon ha-state-icon {
      --mdc-icon-size: 1.7em;
      width: 1.7em;
      height: 1.7em;
    }
    .trend-icon img {
      width: 1.7em;
      height: 1.7em;
      object-fit: contain;
    }
    .trend-states {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 0 16px;
      min-width: 0;
      padding-bottom: 4px;
    }
    .trend-states.align-right {
      flex-direction: row-reverse;
    }
    .trend-states.align-center {
      justify-content: space-evenly;
    }
    .trend-states .trend-icon {
      align-self: center;
      font-size: 1.15em;
    }
    .trend-state {
      position: relative;
      display: flex;
      align-items: baseline;
      gap: 4px;
      min-width: 0;
      cursor: pointer;
      border-radius: 4px;
    }
    .trend-state:not(.small) {
      margin-top: 4px;
    }
    .trend-value {
      font-size: 2.25em;
      font-weight: 400;
      line-height: 1.15;
      letter-spacing: -0.01em;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    .trend-unit {
      font-size: 1.15em;
      font-weight: 400;
      color: var(--secondary-text-color);
      white-space: nowrap;
    }
    /* While hovering, the reading's time sits after the value. */
    .trend-when {
      align-self: center;
      margin-left: 6px;
      font-size: 0.8125em;
      color: var(--secondary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      min-width: 0;
    }
    .trend-secondary {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 2px;
      min-width: 0;
      padding-top: 8px;
    }
    .trend-states.align-right .trend-secondary {
      align-items: flex-start;
    }
    .trend-state.small {
      align-items: center;
      gap: 6px;
    }
    .trend-state.small .trend-value {
      font-size: 1em;
      font-weight: 500;
      letter-spacing: 0;
    }
    .trend-state.small .trend-unit {
      font-size: 0.875em;
    }
    .trend-state .swatch {
      align-self: center;
    }
    /* Low, average and high, as the line chart's highs and lows. */
    .trend-info {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      padding: 2px 0 8px;
    }
    .trend-chip {
      height: 20px;
      box-sizing: border-box;
      padding: 0 8px;
      border-radius: 10px;
      font-size: 11px;
      line-height: 20px;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--series) 16%, var(--card-background-color, #fff));
    }
    .trend-chip.trend_avg {
      color: var(--secondary-text-color);
      background: color-mix(in srgb, var(--primary-text-color) 6%, var(--card-background-color, #fff));
    }
    .trend-chip-type {
      font-weight: 500;
    }
    .trend-chip-time {
      color: var(--secondary-text-color);
    }
    .trend-legend {
      padding: 0 0 6px;
    }
    .trend .entity:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    .trend-graph {
      position: relative;
      margin-top: auto;
      width: 100%;
      max-height: 400px;
    }
    .trend-graph.hoverable {
      touch-action: pan-y;
      cursor: crosshair;
    }
    .trend-graph.message {
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--secondary-text-color);
      font-size: 0.875em;
      min-height: 48px;
    }
    .trend-graph.message.error {
      color: var(--error-color, #db4437);
    }
    .trend-graph .plot {
      overflow: hidden;
    }
    .style-trend .line {
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .style-trend .dots {
      stroke-linecap: round;
    }
    .style-trend .fill.solid {
      fill-opacity: 0.2;
    }
    /* Columns as on the column chart: rounded at the outer end, growing in from the base. */
    .trend-cols {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .trend-col {
      position: absolute;
      box-sizing: border-box;
      border-radius: 4px 4px 0 0;
      transform-origin: 50% 100%;
      animation: cd-trend-grow var(--cd-duration) var(--cd-easing);
    }
    .trend-col.down {
      border-radius: 0 0 4px 4px;
      transform-origin: 50% 0;
    }
    :host([static]) .trend-col {
      animation: none;
    }
    @keyframes cd-trend-grow {
      from {
        transform: scaleY(0);
      }
    }
    .trend-labels-wrap {
      position: absolute;
      inset: 0;
      pointer-events: none;
      transition: opacity 0.2s ease;
      z-index: 1;
    }
    .trend-labels-wrap.labels-hover {
      opacity: 0;
    }
    .trend-graph:hover .trend-labels-wrap.labels-hover,
    .trend-graph:active .trend-labels-wrap.labels-hover {
      opacity: 1;
    }
    .trend-labels {
      position: absolute;
      top: 0;
      bottom: 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: flex-start;
      padding: 6px 8px;
      box-sizing: border-box;
    }
    .trend-labels.primary {
      left: 0;
    }
    .trend-labels.secondary {
      right: 0;
      align-items: flex-end;
    }
    /* Tinted with the series colour, as the line chart's high and low labels. */
    .trend-labels span {
      height: 18px;
      box-sizing: border-box;
      padding: 0 6px;
      border-radius: 9px;
      font-size: 11px;
      line-height: 18px;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--series) 16%, var(--card-background-color, #fff));
    }
    .trend-graph .crosshair {
      z-index: 1;
      pointer-events: none;
    }
    .trend-graph .hover-dot {
      z-index: 2;
      pointer-events: none;
    }
    .bar-hover {
      position: absolute;
      top: 0;
      bottom: 0;
      background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
      pointer-events: none;
    }
  `,thumbnail:()=>q`
    <rect x="6" y="6" width="18" height="3" rx="1.5" fill="var(--secondary-text-color, #727272)" />
    <circle cx="55" cy="8" r="3.5" fill="var(--state-icon-color, #44739e)" />
    <rect x="6" y="13" width="22" height="7" rx="2" fill="var(--primary-text-color, #212121)" />
    <path d="M0 33 C10 36 14 26 24 27 S38 29 44 25 S56 21 64 24 V40 H0 Z"
      fill="var(--primary-color, #03a9f4)" fill-opacity="0.2" />
    <path d="M0 33 C10 36 14 26 24 27 S38 29 44 25 S56 21 64 24" fill="none"
      stroke="var(--primary-color, #03a9f4)" stroke-width="2.5" stroke-linecap="round" />`,validate:function(e){fi(e),pd(e),zA(e.graph,fA,"graph"),zA(e.fill,[...gA,!0,!1],"fill"),zA(e.points,[...yA,!0,!1],"points"),zA(e.labels,[...yA,!0,!1],"labels"),zA(e.color_transition,xA,"color_transition"),zA(e.align_header,vA,"align_header"),zA(e.align_icon,_A,"align_icon"),zA(e.align_state,bA,"align_state"),EA(e.points_per_hour,"points_per_hour",0,60),EA(e.height,"height",20,1e3),EA(e.line_width,"line_width",Ui,Ii),EA(e.bar_spacing,"bar_spacing",0,50),EA(e.value_factor,"value_factor",-9,9,!0),EA(e.font_size,"font_size",25,400),EA(e.font_size_header,"font_size_header",6,60),EA(e.min_range,"min_range",0),EA(e.min_range_secondary,"min_range_secondary",0);for(const t of["extrema","average","legend","color_name","color_value","group"])SA(e[t],t);if(void 0!==e.icon_image&&"string"!=typeof e.icon_image)throw new Error('"icon_image" must be a URL');MA(e);for(const t of e.entities??[]){if("object"!=typeof t)continue;const e=t,o=t=>`"${t}" of ${e.entity}`;sA(e.aggregate,o("aggregate")),zA(e.y_axis,["primary","secondary"],`y_axis of ${e.entity}`),EA(e.line_width,`line_width of ${e.entity}`,Ui,Ii);for(const t of["fixed_value","show_state","show_indicator","show_graph","show_line","show_fill","show_points","show_legend","show_legend_state"])if(void 0!==e[t]&&"boolean"!=typeof e[t])throw new Error(`${o(t)} must be true or false`)}},editor:function(e){const t=rg(`trend|${Pf(e.config)}`,e.hass,()=>{return t=e.hass,o=e.config,[...Df(t,o),uA("points_per_hour",0,60),cA({name:"graph",selector:Ff(t,"graph",["line","bar","none"])},{name:"fill",selector:Ff(t,"fill",["fade","solid","none"])},{name:"curve",selector:Ff(t,"curve",ii)},{name:"line_width",selector:ns},{name:"points",selector:Ff(t,"points",["hover","always","never"])},{name:"labels",selector:Ff(t,"labels",["hover","always","never"])},uA("height",20,1e3,1),uA("bar_spacing",0,50,1)),{name:"color_transition",selector:Ff(t,"color_transition",["smooth","hard"])},cA(dA("extrema"),dA("average"),dA("legend"),dA("trend_tooltip")),cA(hA("trend_y_min"),hA("trend_y_max"),uA("min_range",0)),cA(hA("y_min_secondary"),hA("y_max_secondary"),uA("min_range_secondary",0)),cA({name:"align_header",selector:Ff(t,"align_header",["default","left","right","center"])},{name:"align_icon",selector:Ff(t,"align_icon",["right","left","state"])},{name:"align_state",selector:Ff(t,"align_state",["left","right","center"])},uA("font_size",25,400,1),uA("font_size_header",6,60,1),uA("value_factor",-9,9,1)),cA(dA("color_name"),dA("trend_color_icon"),dA("color_value"),dA("group")),{name:"icon_image",selector:{text:{}}}];var t,o}),o={...e,config:{...e.config,...pA(e.config)},commit:t=>e.commit(function(e){let t=e;for(const o of["y_min","y_max","y_min_secondary","y_max_secondary"]){const e=t[o];"string"==typeof e&&""!==e.trim()&&!e.trim().startsWith("~")&&Number.isFinite(Number(e))?t={...t,[o]:Number(e)}:""===e&&(t={...t},delete t[o])}return t}(t))};return ug(o,"chart",t,lA,{legend:"editor_trend_legend",labels:"editor_trend_labels",group:"editor_trend_group"})},entityFields:function(e){return{schema:rg("trend-entity",e,()=>function(e){return[cA({name:"series_color",selector:{text:{}}},{name:"curve",selector:Ff(e,"curve",ii)},{name:"line_width",selector:ns},{name:"entity_aggregate",selector:Ff(e,"aggregate",ln)},{name:"y_axis_side",selector:Ff(e,"y_axis_side",["primary","secondary"])}),cA(dA("show_state"),dA("show_indicator"),dA("show_graph"),dA("show_line"),dA("show_fill"),dA("show_points"),dA("show_legend_entity"),dA("show_legend_state"),dA("fixed_value"))]}(e)),fields:mA}},disconnect(e){wi(e),yc(e),ud(e)},render:function(e){const t=MA(e.raw),{show:o}=e.config,r=yi(e),n=AA(r,e,t),a=n[0],i=a.entity,s=n.filter(e=>e.graphed),l=function(e,t){if(void 0!==t)return e.map(e=>{const o=e.points.filter(e=>!e.carried),r=ad(o,t);return r<0?void 0:o[r]})}(n,hd(e.raw)&&"ready"===r.status?cd(e.host):void 0),c=t.colorName?`color:${a.current}`:"",d=o.icon&&"state"!==t.alignIcon?TA(i,e,t,a.current):Z,u=o.name||d!==Z?R`<div
          class="trend-header entity align-${t.alignHeader} icon-${t.alignIcon}"
          data-index="0"
          tabindex="0"
          aria-label=${i.label}
          style=${t.fontSizeHeader?`font-size:${t.fontSizeHeader}px`:""}
        >
          ${o.name?R`<span class="trend-name" style=${c}>${i.name}</span>`:Z} ${d}
        </div>`:Z,h=(o,r)=>{const n=l?.[r],a=n?n.v:o.entity.value,i=n?{number:null===n.v?"—":Gt(n.v,o.entity.decimals,e.hass),unit:o.entity.unit}:function(e,t,o,r){return null===e?{number:t.display,unit:""}:{number:Gt(e*o,t.decimals,r),unit:t.unit}}(a,o.entity,t.factor,e.hass);return{parts:i,color:n&&null!==n.v&&void 0===o.color?Le(Pe(n.v,o.entity.bands).color):o.current,when:n?FA(n,e):void 0}},p=h(a,0),m=o.value,f=n.slice(1).filter(e=>!0===e.own.show_state),g=m||f.length||"state"===t.alignIcon?R`<div class="trend-states align-${t.alignState}" style="font-size:${t.fontSize}%">
          ${o.icon&&"state"===t.alignIcon?TA(i,e,t,a.current):Z}
          ${m?R`<div class="trend-state entity" data-index="0" tabindex="0" aria-label=${i.label}>
                  ${a.own.show_indicator?R`<span class="swatch" style="background:${a.current}"></span>`:Z}
                  <span class="trend-value" style=${t.colorValue?`color:${p.color}`:""}
                    >${p.parts.number}</span
                  >${p.parts.unit?R`<span class="trend-unit">${p.parts.unit}</span>`:Z}
                  ${p.when?R`<span class="trend-when">${p.when}</span>`:Z}
                </div>`:Z}
          ${f.length?R`<div class="trend-secondary">
                  ${f.map(e=>{const o=h(e,e.index);return R`<div
                      class="trend-state small entity"
                      data-index=${e.index}
                      tabindex="0"
                      aria-label=${e.entity.label}
                    >
                      ${!1!==e.own.show_indicator?R`<span class="swatch" style="background:${e.current}"></span>`:Z}
                      <span class="trend-value" style=${t.colorValue?`color:${o.color}`:""}
                        >${o.parts.number}</span
                      >${o.parts.unit?R`<span class="trend-unit">${o.parts.unit}</span>`:Z}
                    </div>`})}
                </div>`:Z}
        </div>`:Z,y=s.filter(e=>!1!==e.own.show_legend),v=t.legend&&s.length>1&&y.length?R`<div class="series-header trend-legend">
          ${y.map(t=>R`<div class="entity series-item" data-index=${t.index} tabindex="0" aria-label=${t.entity.label}>
                <span class="swatch" style="background:${t.current}"></span>
                <span class="series-name">${function(e,t){const o=t.raw.name;return void 0===o||e.entity.name!==o?e.entity.name:e.entity.stateObj?.attributes.friendly_name??e.entity.entityId}(t,e)}</span>
                ${t.own.show_legend_state?R`<span class="series-value">${t.entity.display}</span>`:Z}
              </div>`)}
        </div>`:Z,_=bi(r,e),b="none"===t.graph?Z:function(e,t,o,r,n){const a=`aspect-ratio:500 / ${r.height}`;if("ready"!==t.status||o.every(e=>e.points.every(e=>null===e.v))){const o="loading"===t.status?"chart_loading":"error"===t.status?"chart_error":"chart_no_data";return R`<div class="trend-graph message ${"error"===t.status?"error":""}" style=${a}>
      <span>${Ye(e.hass,o,{error:t.error??""})}</span>
    </div>`}const i="bar"===r.graph,s=new Map;for(const _ of[!1,!0]){const e=o.filter(e=>e.secondary===_);e.length&&s.set(_,aA(jA(e),{..._?r.secondary:r.primary,fromZero:i}))}const l=Rs([t.range.start,t.range.end],[0,ui]),c=o.map(e=>({series:e,y:Rs(s.get(e.secondary),[hi,0])})),d=i?q``:q`${c.map(e=>function({series:e,y:t},o,r){const n=di(e.points).map(r=>{const n=r.map(e=>[o(e.t),t(e.v)]);return{pts:n,d:ci(n,e.curve)}}),a=!1!==e.own.show_line,i="none"!==r.fill&&!1!==e.own.show_fill,s=e.own.line_width??r.lineWidth,l=e.own.show_points??"always"===r.points,c=e.points.filter(e=>null!==e.v&&!e.carried);return q`<g class="series" data-series=${e.index}>
    ${i?q`<path
            class="fill ${r.fill}"
            d=${n.map(({pts:e,d:t})=>`${t}L${e[e.length-1][0]},200L${e[0][0]},200Z`).join("")}
            fill=${LA(e)}
            mask=${"fade"===r.fill?"url(#cd-trend-fade)":Z}
          ></path>`:Z}
    ${a?q`<path class="line" d=${n.map(e=>e.d).join("")} fill="none" stroke=${LA(e)}
            style="stroke-width:${s}px"></path>`:Z}
    ${l&&c.length<=200?q`<path class="dots" d=${Ri(c.map(e=>[o(e.t),t(e.v)]))} fill="none"
            stroke=${LA(e)} style="stroke-width:${qi(s)}px"></path>`:Z}
  </g>`}(e,l,r))}`,u=q`${NA(c,s,r)}
    <linearGradient id="cd-trend-fade-paint" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2=${hi}>
      <stop offset="0" stop-color="#fff" stop-opacity="0.42"></stop>
      <stop offset="1" stop-color="#fff" stop-opacity="0.05"></stop>
    </linearGradient>
    <mask id="cd-trend-fade" maskContentUnits="userSpaceOnUse">
      <rect x="0" y="0" width=${ui} height=${hi} fill="url(#cd-trend-fade-paint)"></rect>
    </mask>`,h=Ye(e.hass,"chart_aria",{style:Ye(e.hass,"editor_style_trend"),names:o.map(e=>e.entity.name).join(", ")}),p=t=>{const n=o.filter(e=>e.secondary===t),a=jA(n);if(!a)return Z;const i=t?r.secondary:r.primary,s=i.min&&!i.min.soft?i.min.value:a[0],l=i.max&&!i.max.soft?i.max.value:a[1],c=n[0].entity,d=t=>Kt(Gt(t,c.decimals,e.hass),c.unit);return R`<div class="trend-labels ${t?"secondary":"primary"}" style="--series:${n[0].current}">
      <span>${d(l)}</span><span>${d(s)}</span>
    </div>`},m="never"===r.labels?Z:R`<div class="trend-labels-wrap labels-${r.labels}">${p(!1)}${p(!0)}</div>`,f=n&&!i&&n[o[0].index]?R`<div class="crosshair" style="left:${CA(l(n[o[0].index].t)/ui)}"></div>`:Z,g=n&&!i?c.map(({series:e,y:t})=>{const o=n[e.index];if(!o||null===o.v||!1===e.own.show_points)return Z;const r=t(o.v)/hi;if(!(r>=0&&r<=1))return Z;const a=e.color??Le(Pe(o.v,e.entity.bands).color);return R`<span
            class="hover-dot"
            style="left:${CA(l(o.t)/ui)};top:${CA(r)};background:${a}"
          ></span>`}):Z,y=n&&i&&n[o[0].index]?(()=>{const e=n[o[0].index];return void 0===e.start||void 0===e.end?Z:R`<div
            class="bar-hover"
            style="left:${CA(l(e.start)/ui)};width:${CA((l(e.end)-l(e.start))/ui)}"
          ></div>`})():Z,v=hd(e.raw)?md(e,t.range,o.map(e=>e.points.filter(e=>!e.carried))):void 0;return R`<div
    class="trend-graph ${v?"hoverable":""}"
    style=${a}
    @pointerdown=${v?.move}
    @pointermove=${v?.move}
    @pointerleave=${v?.leave}
    @pointercancel=${v?.leave}
  >
    ${Mi(d,h,u)} ${i?function(e,t,o){const r=e.length,n=e.flatMap(({series:e,y:n},a)=>{const i=Math.min(hi,Math.max(0,n(0)));return e.points.filter(e=>null!==e.v&&!e.carried&&void 0!==e.start&&void 0!==e.end).map(s=>{const l=t(s.start)/ui,c=(t(s.end)-t(s.start))/ui,d=Math.min(hi,Math.max(0,n(s.v))),u=d>i,h=e.color??Le(Pe(s.v,e.entity.bands).color),p=`(${CA(c)} - ${o}px) / ${r}`;return R`<div
          class="trend-col ${u?"down":""}"
          style="left:calc(${CA(l)} + ${o/2}px + ${a} * ${p});width:max(1px, calc(${p}));
            top:${CA(Math.min(d,i)/hi)};height:${CA(Math.abs(i-d)/hi)};background:${h}"
        ></div>`})});return R`<div class="trend-cols">${n}</div>`}(c,l,r.barSpacing):Z} ${m} ${y}
    ${f} ${"never"===r.points?Z:g}
  </div>`}(e,r,s,t,l);return R`<div class="trend ${t.group?"group":""} ${"none"===t.graph?"no-graph":""}">
    <div class="trend-top">
      ${u} ${_===Z?Z:R`<div class="trend-nav">${_}</div>`} ${g}
      ${OA(a,t,e,"history"===r.source&&!r.group&&0===t.pointsPerHour)}
      ${v}
    </div>
    ${b}
  </div>`}};function DA(e,t,o=!1){const r=new Map;e.forEach((e,n)=>{const a=t[n];null!==e.v&&Number.isFinite(e.v)&&a>0&&(!o||0!==e.v)&&r.set(e.v,(r.get(e.v)??0)+a)});const n=[...r.values()].reduce((e,t)=>e+t,0);if(!(n>0))return[];const a=[];let i=0;for(const s of[...r.keys()].sort((e,t)=>t-e)){const e=Math.min(1,i+r.get(s)/n);a.push({v:s,from:i,to:e}),i=e}return a[a.length-1].to=1,a}function UA(e,t){if(0===e.length)return;let o=0,r=e.length-1;for(;o<r;){const n=o+r>>1;e[n].to<t?o=n+1:r=n}return e[o].v}function IA(e,t){let o=0;for(const r of e){if(r.v<=t)break;o=r.to}return o}function HA(e){if(null==e||""===e)return[];const t="number"==typeof e?[e]:Array.isArray(e)?e:"string"==typeof e?e.split(/[\s,;]+/):void 0;if(!t)return;const o=[];for(const r of t){if("string"==typeof r&&""===r.trim())continue;const e="number"==typeof r?r:"string"==typeof r?Number(r):NaN;if(!Number.isFinite(e))return;o.push(e)}return o}const WA=e=>Math.round(1e4*e)/100+"%";function RA(e,t){const o=100*e;return`${Gt(o,o>0&&o<1?1:0,t)}%`}const qA=(e,t,o)=>Kt(Gt(e,t.entity.decimals,o),t.entity.unit);function BA(e){const t=String(e);if(t.includes("e"))return 0;const o=t.indexOf(".");return o<0?0:Math.min(6,t.length-o-1)}function ZA(e,t,o,r){const n=Ye(o,"duration_marker",{value:Kt(Gt(e,BA(e),o),t.series.entity.unit),share:RA(IA(t.steps,e),o)});return r?`${t.series.entity.name}: ${n}`:n}const VA=Vf.map(e=>"x_axis"===e.name?{...e,name:"xy_x_axis"}:e),GA=[...Tf,{name:"duration_markers",path:["markers"]},{name:"duration_skip_zero",path:["skip_zero"],default:!1},...VA,...Bf];const YA=[{name:"series_color",path:["color"]}],XA=[{name:"series_color",selector:{text:{}}}],KA={layout:"chart",group:"distribution",height:240,styles:a`
    ${zi}
    ${kc}
    ${_d}
    ${jc}
    ${dy}
    .plot .curve {
      fill: none;
      stroke-width: 2px;
      stroke-linejoin: round;
    }
    .plot .curve-fill {
      fill-opacity: 0.15;
      stroke: none;
    }
    .plot .marker line {
      stroke: var(--primary-text-color);
      stroke-opacity: 0.55;
      stroke-dasharray: 3 3;
      stroke-width: 1px;
    }
    .marker-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .marker-dot {
      position: absolute;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      box-shadow: 0 0 0 2px var(--card-background-color, #fff);
      transform: translate(-50%, -50%);
    }
    .marker-label {
      position: absolute;
      left: 100%;
      bottom: 100%;
      margin-left: 4px;
      font-size: 12px;
      font-weight: 500;
      line-height: 1.2;
      white-space: nowrap;
      color: var(--primary-text-color);
      text-shadow: 0 0 3px var(--card-background-color, #fff);
    }
    .marker-label.end {
      left: auto;
      right: 100%;
      margin-left: 0;
      margin-right: 4px;
    }
    .marker-list {
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding-top: 6px;
      font-size: 0.8125em;
      color: var(--secondary-text-color);
    }
    .frame.compact .marker-list {
      padding-top: 2px;
    }
  `,thumbnail:()=>q`
    <path d="M6 6 C14 8 18 14 24 22 S36 34 58 35 V36 H6 Z" fill="var(--primary-color, #03a9f4)" fill-opacity="0.2" />
    <path d="M6 6 C14 8 18 14 24 22 S36 34 58 35" fill="none" stroke="var(--primary-color, #03a9f4)" stroke-width="2" />
    <path d="M6 22 H24 V36" fill="none" stroke="var(--secondary-text-color, #727272)" stroke-width="1" stroke-dasharray="2 2" />
    <path d="M4 37 H60" stroke="var(--secondary-text-color, #727272)" stroke-width="1" />`,validate(e){if(fi(e),Qs(e),pd(e),zc(e),void 0===HA(e.markers))throw new Error('"markers" must be a number or a list of numbers');if(void 0!==e.skip_zero&&"boolean"!=typeof e.skip_zero)throw new Error('"skip_zero" must be true or false')},editor:function(e){const t=e.hass,o=rg(`duration_curve|${Pf(e.config)}`,t,()=>[...Df(t,e.config),{name:"duration_markers",selector:{text:{}}},{name:"duration_skip_zero",selector:{boolean:{}}},...Gf(t).map(e=>"grid"===e.type?{...e,schema:e.schema.map(e=>"x_axis"===e.name?{...e,name:"xy_x_axis"}:e)}:e),...Zf(t)]);return ug(e,"chart",o,GA)},entityFields:()=>({schema:XA,fields:YA}),disconnect(e){wi(e),yc(e),iy(e)},render:function(e){const t=Date.now(),o={markers:HA((r=e.raw).markers)??[],skipZero:!0===r.skip_zero};var r;const n=yi(e,t),a=bi(n,e),i=$i(n,e),s=a===Z&&i===Z?Z:R`${a}${i}`,l=Ec(e.raw),c=Math.min(n.range.end,t),d=n.series.map(e=>({series:e,steps:DA(e.points,L_(e.points,{mode:"time",until:c,statistics:"statistics"===n.source}),o.skipZero)})),u=d.filter(e=>e.steps.length>0),h=ki(n,e)??(0===u.length?ki({...n,series:[]},e):void 0);if(h)return Sc("over"===l.header?{...l,header:"above"}:l,s,h);const p=u.flatMap(e=>e.steps.map(e=>e.v)),m=nn(p),f=an(p),g=oy(e,[0,100],[m,f],{x:{min:0,max:100},yFloor:m>=0?0:void 0}),{scales:y}=g,[v,_]=y.domain,b=y.y(Math.min(_,Math.max(v,0))),x=e=>e>=Math.min(v,_)&&e<=Math.max(v,_),w=q`${u.map(e=>{const t=function(e,t=400){if(0===e.length)return[];if(2*e.length<=t)return e.flatMap(e=>[[e.from,e.v],[e.to,e.v]]);const o=[];for(let r=0;r<t;r++){const n=r/(t-1);o.push([n,UA(e,n)])}return o}(e.steps).map(([e,t])=>[y.x(100*e),y.y(t)]),o=t.map(([e,t],o)=>`${o?"L":"M"}${Math.round(100*e)/100},${Math.round(100*t)/100}`).join(""),r=`${o}L1000,${b}L0,${b}Z`;return q`<g class="series" data-series=${e.series.index}>
      <path class="curve-fill" d=${r} fill=${e.series.color}></path>
      <path class="curve" d=${o} stroke=${e.series.color}></path>
    </g>`})}${o.markers.filter(x).map(e=>{const t=u.map(t=>IA(t.steps,e)),o=an(t),r=y.y(e);return q`<g class="marker">
      <line x1="0" x2=${y.x(100*o)} y1=${r} y2=${r}></line>
      ${t.map(e=>e>0?q`<line x1=${y.x(100*e)} x2=${y.x(100*e)} y1=${r} y2=${b}></line>`:Z)}
    </g>`})}`,$=1===u.length&&"over"!==l.header,k=o.markers.filter(x).flatMap(t=>u.map(o=>{const r=IA(o.steps,t),n=y.x(100*r)/ui,a=y.y(t)/hi;return R`<span class="marker-dot" style="left:${WA(n)};top:${WA(a)};background:${o.series.color}"
        >${$?R`<span class="marker-label ${function(e,t){const o=t>0?t:500;return e*o+190>o&&e>.5}(n,vc(e))?"end":""}"
                >${ZA(t,o,e.hass,!1)}</span
              >`:Z}</span
      >`})),M=$?o.markers.filter(e=>!x(e)):o.markers,z=u.length>1,E=M.length?R`<div class="marker-list">
        ${u.flatMap(t=>M.map(o=>R`<span>${ZA(o,t,e.hass,z)}</span>`))}
      </div>`:Z,S=hd(e.raw),A=S?ay(e.host):void 0;let j=Z;if(void 0!==A){const t=A/100,o=UA(u[0].steps,t);j=cy({x:t,y:y.y(o)/hi,plotWidth:vc(e),title:Ye(e.hass,"duration_tooltip",{share:RA(t,e.hass)}),dot:u[0].series.color,rows:u.map(o=>({color:o.series.color,name:o.series.entity.name,value:qA(UA(o.steps,t),o.series,e.hass)}))})}const C=[Ye(e.hass,"chart_aria",{style:Ye(e.hass,"editor_style_duration_curve"),names:n.series.map(e=>e.entity.name).join(", ")}),...u.flatMap(t=>o.markers.map(o=>ZA(o,t,e.hass,z)))].join(". ");return Sc(l,s,R`${$c({axes:g,ctx:e,content:w,label:C,xLabel:t=>`${Gt(t,0,e.hass)}%`,overlay:R`${"over"===l.header?Ac(s):Z}
        <div class="marker-layer" aria-hidden="true">${k}</div>
        ${j}`,hover:S?sy(e,e=>Math.round(100*e)):void 0})}
    ${E}`)}},JA=["none","value","difference"];function QA(e){const t=Math.max(0,...e.map(e=>e.length));return t?Math.ceil(6.6*t)+6:0}const ej={number:{mode:"box",step:"any"}},tj={entity:{domain:["sensor","input_number","number"]}};function oj(e){return null==e||""===e?"default":"number"==typeof e||""!==e.trim()&&Number.isFinite(Number(e))?"number":"entity"}class rj extends le{constructor(){super(...arguments),this.languageController=new sm(this)}willUpdate(e){e.has("value")&&"default"!==oj(this.value)&&(this._mode=void 0)}updated(){this.setAttribute("mode",this._currentMode)}_modeSelectorFor(){const e=(e,t)=>Ye(this.hass,e,t),t=[{value:"default",label:e("editor_limit_default",{value:this.defaultLabel??""})},{value:"number",label:e("editor_limit_number")},{value:"entity",label:e("editor_limit_entity")}],o=t.map(e=>e.label).join("|");return this._modeSelector?.key!==o&&(this._modeSelector={key:o,selector:{select:{mode:"dropdown",options:t}}}),this._modeSelector.selector}get _currentMode(){return this._mode??oj(this.value)}_emit(e){this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:e}}))}_modeChanged(e){e.stopPropagation();const t=e.detail?.value;t&&t!==this._currentMode&&(this._mode=t,void 0!==this.value&&this._emit(void 0))}_numberChanged(e){e.stopPropagation();const t=e.detail?.value,o="number"==typeof t?t:""===t||null==t?NaN:Number(t);this._mode="number",this._emit(Number.isFinite(o)?o:void 0)}_entityChanged(e){e.stopPropagation();const t=e.detail?.value;this._mode="entity",this._emit("string"==typeof t&&""!==t?t:void 0)}render(){const e=e=>Ye(this.hass,e),t=this._currentMode;return R`<ha-selector
        .required=${!0}
        data-role="mode"
        .hass=${this.hass}
        .label=${this.label}
        .selector=${this._modeSelectorFor()}
        .value=${t}
        @value-changed=${this._modeChanged}
      ></ha-selector>
      ${"number"===t?R`<ha-selector
              .required=${!1}
              data-role="number"
              .hass=${this.hass}
              .label=${e("editor_limit_number")}
              .selector=${ej}
              .value=${void 0===this.value?void 0:Number(this.value)}
              @value-changed=${this._numberChanged}
            ></ha-selector>`:"entity"===t?R`<ha-selector
                .required=${!1}
                data-role="entity"
                .hass=${this.hass}
                .label=${e("editor_limit_entity")}
                .selector=${tj}
                .value=${this.value}
                @value-changed=${this._entityChanged}
              ></ha-selector>`:Z}`}}rj.properties={hass:{attribute:!1},label:{attribute:!1},value:{attribute:!1},defaultLabel:{attribute:!1},_mode:{state:!0}},rj.styles=a`
    :host {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 8px;
      align-items: start;
    }
    /* With no number or entity to enter, the choice takes the whole line. */
    :host([mode='default']) {
      grid-template-columns: minmax(0, 1fr);
    }
  `,customElements.get("cd-limit-field")||customElements.define("cd-limit-field",rj);const nj=["diverging","pyramid"],aj=["difference","value","none"],ij=["value","none"],sj=["none","value"],lj=["direction","band"],cj=["alternate","left","right"];function dj(e){if("number"==typeof e)return e;if("string"==typeof e&&""!==e.trim()){const t=Number(e);return Number.isFinite(t)?t:e.trim()}return 0}function uj(e){const t=e.mode??"diverging",o="pyramid"===t,r=e.labels??(o?"value":"difference");return{mode:t,center:dj(e.center),centerName:"string"==typeof e.center_name?e.center_name:void 0,sortBy:e.sort_by??"none",labels:o&&"difference"===r?"value":r,colorBy:e.color_by??"direction",above:"string"==typeof e.above_color&&e.above_color?e.above_color:"red",below:"string"==typeof e.below_color&&e.below_color?e.below_color:"primary"}}const hj=(e,t,o)=>{const r=e[t];if(void 0!==r&&!o.includes(r))throw new Error(`"${t}" must be one of: ${o.join(", ")}`)};function pj(e,t,o){const r=Gt(Math.abs(e),t.decimals,o);return Kt(`${0===Number(r.replace(/[^\d]/g,""))?"":e<0?"−":"+"}${r}`,t.unit)}const mj=e=>`${(100*e).toFixed(3)}%`;function fj(e){return Ye(e.hass,"chart_aria",{style:Ye(e.hass,"editor_style_diverging_bars"),names:e.items.map(e=>e.name).join(", ")})}function gj(e){const t=Math.max(0,...e.map(e=>e.length));return`min(${Math.min(t,18)+1}ch, 38cqw)`}function yj(e,t){const o=function(e,t){if("number"==typeof e)return{value:e,name:""};const o=t.states[e],r=o?.state,n=void 0===r||""===r.trim()?NaN:Number(r),a=o?.attributes?.friendly_name;return{value:Number.isFinite(n)?n:null,name:"string"==typeof a&&a?a:e,entity:e}}(t.center,e.hass);if(null===o.value)return R`<div class="dv-message">${Ye(e.hass,"diverging_no_center",{name:o.name})}</div>`;const r=e.items.map(e=>e.available?e.value:null),n=function(e,t){const o=e.map(e=>null!==e&&Number.isFinite(e)?e-t:null),r=i$(o),[n,a]=r?s$(r):[0,0];if(a===n)return{zero:.5,bars:o.map(e=>({diff:e,from:.5,to:.5}))};const i=e=>(e-n)/(a-n),s=i(0);return{zero:s,bars:o.map(e=>{if(null===e)return{diff:e,from:s,to:s};const t=i(e);return{diff:e,from:Math.min(s,t),to:Math.max(s,t)}})}}(r,o.value),a=function(e,t,o){const r=e.map((e,t)=>t);if("none"===o)return r;const n=e=>null===e?-1/0:"value"===o?e:Math.abs(e-t);return r.sort((t,o)=>n(e[o])-n(e[t])||t-o)}(r,o.value,t.sortBy),{show:i}=e.config,s=e.items.map((o,r)=>(o=>{const r=e.items[o],a=n.bars[o].diff;return null===a?"–":"none"!==t.labels&&i.value?"value"===t.labels?r.display:pj(a,r,e.hass):""})(r)),l=s.filter((e,t)=>(n.bars[t].diff??0)<0),c=s.filter((e,t)=>(n.bars[t].diff??0)>=0),d=QA(l),u=QA(c),h=t.centerName??o.name,p=Kt(Gt(o.value,e.items[0]?.decimals??1,e.hass),function(e){const t=new Set(e.map(e=>e.unit));return 1===t.size?[...t][0]:""}(e.items)),m=t=>{const o=e.items[t],r=n.bars[t].diff;return null===r?o.label:Ye(e.hass,"diverging_row_aria",{name:o.name,value:o.display,difference:pj(r,o,e.hass),center:h||p})},f=(g=n.zero)<=.15?"start":g>=.85?"end":"middle";var g;return R`<div
    class="dv ${i.name?"":"no-names"}"
    style="--name-w:${gj(e.items.map(e=>e.name))};--l:${d}px;--r:${u}px;--z:${n.zero}"
    role="img"
    aria-label=${fj(e)}
  >
    <div class="dv-body">
      <span class="dv-center" aria-hidden="true"></span>
      ${a.map(o=>{const r=e.items[o],a=n.bars[o],l=a.diff,c=s[o],d=null!==l&&l<0?"below":"above";return R`<div
          class="entity dv-row ${r.available?"":"unavailable"}"
          data-index=${o}
          tabindex="0"
          role="img"
          aria-label=${m(o)}
          title=${m(o)}
        >
          ${i.name?R`<span class="dv-name">${r.name}</span>`:Z}
          <div class="dv-track">
            ${null!==l&&a.to>a.from?R`<span
                    class="dv-bar ${d}"
                    style="left:${mj(a.from)};width:${mj(a.to-a.from)};--c:${((e,o)=>"band"===t.colorBy?Le(e.band.color):Le(o<0?t.below:t.above))(r,l)}"
                  ></span>`:Z}
            ${c?R`<span
                    class="dv-label ${d} ${null===l?"none":""}"
                    style=${"below"===d?`right:${mj(1-a.from)}`:`left:${mj(a.to)}`}
                    >${c}</span
                  >`:Z}
          </div>
        </div>`})}
    </div>
    ${h?R`<div class="dv-caption-row" aria-hidden="true">
            <div class="dv-track">
              <span class="dv-caption ${f}" style="left:${mj(n.zero)}">${h}</span>
            </div>
          </div>`:Z}
  </div>`}function vj(e,t){const o=e.config[t];return"string"==typeof o||"number"==typeof o?String(o).trim():""}function _j(e,t,o){if(null===t)return e.length?"–":"";if(1===e.length)return o.items[e[0].index].display;const r=o.items[e.find(e=>null!==e.size).index];return Kt(Gt(t,r.decimals,o.hass),r.unit)}function bj(e,t){const o=e.items.map((e,t)=>({index:t,group:vj(e,"group"),side:vj(e,"side")||void 0,value:e.available?e.value:null})),r=function(e){const t=new Map,o=new Map;for(const a of e){let e=t.get(a.group);e||(e={group:a.group,left:[],right:[],leftTotal:null,rightTotal:null},t.set(a.group,e));const r=o.get(a.group)??0,n=a.side??(r%2==0?"left":"right");a.side||o.set(a.group,r+1);const i=null!==a.value&&Number.isFinite(a.value)?Math.abs(a.value):null;("left"===n?e.left:e.right).push({index:a.index,from:0,to:0,size:i}),null!==i&&("left"===n?e.leftTotal=(e.leftTotal??0)+i:e.rightTotal=(e.rightTotal??0)+i)}const r=[...t.values()],n=Math.max(0,...r.flatMap(e=>[e.leftTotal??0,e.rightTotal??0]));for(const a of r)for(const e of[a.left,a.right]){let t=0;for(const o of e)o.from=n>0?t/n:0,t+=o.size??0,o.to=n>0?t/n:0}return{rows:r,max:n}}(o),n=function(e,t){if("none"===t)return e;const o=e=>null===e.leftTotal&&null===e.rightTotal?-1/0:(e.leftTotal??0)+(e.rightTotal??0);return e.map((e,t)=>({row:e,i:t})).sort((e,t)=>o(t.row)-o(e.row)||e.i-t.i).map(({row:e})=>e)}(r.rows,t.sortBy),a=function(e,t,o){const r=[],n=new Map;for(const a of["left","right"])for(const o of e)for(const e of o[a]){n.set(e.index,a);const o=vj(t[e.index],"series");o&&!r.includes(o)&&r.push(o)}return t.map((e,t)=>{if("band"===o)return Le(e.band.color);const a=vj(e,"color");if(a)return Le(a);const i=vj(e,"series"),s=i?r.indexOf(i):"right"===n.get(t)?1:0;return Le(pi[s%pi.length])})}(r.rows,e.items,t.colorBy),{show:i}=e.config,s="none"!==t.labels&&i.value,l=n.map(t=>({left:s?_j(t.left,t.leftTotal,e):"",right:s?_j(t.right,t.rightTotal,e):""})),c=QA(l.flatMap(e=>[e.left,e.right])),d=i.name&&n.some(e=>e.group),u=(t,o)=>{const r=e.items[t.index];return R`<span
      class="entity dv-bar ${"left"===o?"below":"above"} ${r.available?"":"unavailable"}"
      data-index=${t.index}
      tabindex="0"
      role="img"
      aria-label=${r.label}
      title=${r.label}
      style="${"left"===o?"right":"left"}:calc(50% + 50% * ${t.from});width:calc(50% * ${t.to-t.from});--c:${a[t.index]}"
    ></span>`},h=(e,t,o)=>{if(!e)return Z;const r=t[o],n=r.length?r[r.length-1].to:0;return R`<span
      class="dv-label ${"left"===o?"below":"above"}"
      style="${"left"===o?"right":"left"}:calc(50% + 50% * ${n})"
      >${e}</span
    >`},p=!1!==e.raw.show?.legend&&"band"!==t.colorBy;return R`<div
    class="dv pyramid ${d?"":"no-names"}"
    style="--name-w:${gj(n.map(e=>e.group))};--l:${c}px;--r:${c}px;--z:0.5"
    role="img"
    aria-label=${fj(e)}
  >
    <div class="dv-body">
      <span class="dv-center" aria-hidden="true"></span>
      ${n.map((e,t)=>R`<div class="dv-row pyramid-row">
            ${d?R`<span class="dv-name">${e.group}</span>`:Z}
            <div class="dv-track">
              ${e.left.map(e=>u(e,"left"))} ${e.right.map(e=>u(e,"right"))}
              ${h(l[t].left,e,"left")} ${h(l[t].right,e,"right")}
            </div>
          </div>`)}
    </div>
    ${p?function(e,t,o){const r=[];for(const a of["left","right"])for(const n of e)for(const e of n[a]){const n=t.items[e.index],i=vj(n,"series")||n.name;r.some(e=>e.name===i)||r.push({side:a,name:i,color:o[e.index]})}const n=e=>R`<span class="dv-key"><span class="dv-swatch" style="background:${e.color}"></span>${e.name}</span>`;return R`<div class="dv-legend" aria-hidden="true">
    <span class="dv-legend-side">${r.filter(e=>"left"===e.side).map(n)}</span>
    <span class="dv-legend-side right">${r.filter(e=>"right"===e.side).map(n)}</span>
  </div>`}(r.rows,e,a):Z}
  </div>`}const xj=[{name:"diverging_mode",path:["mode"],default:"diverging"},{name:"diverging_sort_by",path:["sort_by"],default:"none"},{name:"diverging_labels",path:["labels"],default:"difference"},{name:"diverging_color_by",path:["color_by"],default:"direction"},{name:"diverging_above_color",path:["above_color"],default:""},{name:"diverging_below_color",path:["below_color"],default:""},{name:"diverging_center_name",path:["center_name"],default:""}],wj=[xj[0],{name:"diverging_pyramid_sort_by",path:["sort_by"],default:"none"},{name:"diverging_pyramid_labels",path:["labels"],default:"value"},{name:"diverging_pyramid_color_by",path:["color_by"],default:"direction"}],$j=(...e)=>({type:"grid",name:"",schema:e});const kj=[{name:"diverging_group",path:["group"]},{name:"diverging_side",path:["side"],default:"alternate"},{name:"diverging_series",path:["series"]},{name:"diverging_color",path:["color"]}];const Mj={layout:"chart",group:"compare",height:200,styles:a`
    .dv {
      --gap: 8px;
      --bar-h: 18px;
      container-type: inline-size;
      display: flex;
      flex-direction: column;
    }
    .dv-message {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 80px;
      padding: 8px;
      color: var(--secondary-text-color);
      font-size: 0.875em;
      text-align: center;
    }
    .dv-body {
      position: relative;
    }
    .dv-row,
    .dv-caption-row {
      display: grid;
      grid-template-columns: var(--name-w) minmax(0, 1fr);
      column-gap: var(--gap);
      align-items: center;
    }
    .dv.no-names .dv-row,
    .dv.no-names .dv-caption-row {
      grid-template-columns: minmax(0, 1fr);
    }
    .dv-row {
      height: 32px;
      border-radius: 6px;
      outline: none;
    }
    .dv-row.entity {
      cursor: pointer;
    }
    .dv-row.entity:focus-visible,
    .dv-bar.entity:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -2px;
    }
    .dv-name {
      text-align: right;
      color: var(--primary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 0.875em;
    }
    .dv.no-names .dv-name {
      display: none;
    }
    /* The plot: an inner box inset by the room the value labels need on each side. */
    .dv-track {
      position: relative;
      height: 100%;
      margin: 0 var(--r) 0 var(--l);
    }
    .dv-caption-row .dv-track {
      height: 18px;
    }
    .dv.no-names .dv-row > .dv-track,
    .dv.no-names .dv-caption-row > .dv-track {
      grid-column: 1;
    }
    .dv-row > .dv-track,
    .dv-caption-row > .dv-track {
      grid-column: -2;
    }
    /* One line down every row, where the centre sits. */
    .dv-center {
      position: absolute;
      top: 0;
      bottom: 0;
      left: calc(
        var(--name-w) + var(--gap) + var(--l) + (100% - var(--name-w) - var(--gap) - var(--l) - var(--r)) * var(--z)
      );
      width: 0;
      border-left: 1.5px solid var(--secondary-text-color);
      opacity: 0.6;
      z-index: 1;
      pointer-events: none;
    }
    .dv.no-names .dv-center {
      left: calc(var(--l) + (100% - var(--l) - var(--r)) * var(--z));
    }
    .dv-bar {
      position: absolute;
      top: 50%;
      height: var(--bar-h);
      transform: translateY(-50%);
      box-sizing: border-box;
    }
    .dv-bar::before {
      content: '';
      position: absolute;
      inset: 0;
      background: var(--c);
      transform: scaleX(0);
      transition: transform var(--cd-duration) var(--cd-easing);
    }
    .dv-bar.above::before {
      transform-origin: left;
      border-radius: 0 4px 4px 0;
    }
    .dv-bar.below::before {
      transform-origin: right;
      border-radius: 4px 0 0 4px;
    }
    :host([ready]) .dv-bar::before {
      transform: none;
    }
    :host([static]) .dv-bar::before {
      transition: none;
    }
    .dv-bar.entity {
      cursor: pointer;
      border-radius: 4px;
    }
    .dv-label,
    .dv-caption {
      position: absolute;
      top: 50%;
      font-size: 0.8125em;
      line-height: 1;
      white-space: nowrap;
      color: var(--secondary-text-color);
    }
    .dv-label.above {
      transform: translate(5px, -50%);
    }
    .dv-label.below {
      transform: translate(-5px, -50%);
    }
    .dv-label.none {
      opacity: 0.7;
    }
    .dv-caption {
      transform: translate(-50%, -50%);
      font-size: 0.75em;
    }
    .dv-caption.start {
      transform: translate(0, -50%);
    }
    .dv-caption.end {
      transform: translate(-100%, -50%);
    }
    .dv-row.unavailable .dv-name {
      color: var(--secondary-text-color);
    }

    /* Pyramid: two sides growing out from the middle. */
    .pyramid .dv-row {
      height: 30px;
    }
    .pyramid .dv-bar.below::before,
    .pyramid .dv-bar.above::before {
      border-radius: 0;
    }
    .dv-legend {
      display: flex;
      justify-content: space-between;
      gap: 4px 16px;
      padding-top: 8px;
      font-size: 0.8125em;
      color: var(--secondary-text-color);
    }
    .dv-legend-side {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 12px;
    }
    .dv-legend-side.right {
      justify-content: flex-end;
    }
    .dv-key {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .dv-swatch {
      width: 10px;
      height: 10px;
      border-radius: 2px;
    }
  `,thumbnail:()=>q`
    <line x1="32" y1="3" x2="32" y2="37" stroke="var(--secondary-text-color, #727272)" stroke-width="1" />
    <rect x="32" y="6" width="22" height="6" rx="1.5" fill="var(--error-color, #db4437)" />
    <rect x="18" y="14" width="14" height="6" rx="1.5" fill="var(--primary-color, #03a9f4)" />
    <rect x="32" y="22" width="12" height="6" rx="1.5" fill="var(--error-color, #db4437)" />
    <rect x="8" y="30" width="24" height="6" rx="1.5" fill="var(--primary-color, #03a9f4)" />`,validate:function(e){hj(e,"mode",nj),hj(e,"sort_by",JA),hj(e,"labels",aj),hj(e,"color_by",lj);const t=e.center;if(null!=t&&"string"!=typeof t&&("number"!=typeof t||!Number.isFinite(t)))throw new Error('"center" must be a number or an entity id, such as 20 or sensor.set_point');if(void 0!==e.center_name&&null!==e.center_name&&"string"!=typeof e.center_name)throw new Error('"center_name" must be text');(e.entities??[]).forEach((e,t)=>{if("object"!=typeof e||!e)return;const o=e;if(void 0!==o.side&&"left"!==o.side&&"right"!==o.side)throw new Error(`Entity ${t+1}: "side" must be one of: left, right`);for(const r of["group","series"]){const e=o[r];if(null!=e&&"string"!=typeof e&&"number"!=typeof e)throw new Error(`Entity ${t+1}: "${r}" must be text`)}})},editor:function(e){const{mode:t}=uj(e.config);if("pyramid"===t){const t=rg("diverging-pyramid",e.hass,()=>[$j({name:"diverging_mode",selector:Ff(e.hass,"diverging_mode",nj)},{name:"diverging_pyramid_sort_by",selector:Ff(e.hass,"diverging_pyramid_sort_by",sj)}),$j({name:"diverging_pyramid_labels",selector:Ff(e.hass,"diverging_pyramid_labels",ij)},{name:"diverging_pyramid_color_by",selector:Ff(e.hass,"diverging_pyramid_color_by",lj)})]);return ug(e,"chart",t,wj)}const o=rg("diverging",e.hass,()=>[$j({name:"diverging_mode",selector:Ff(e.hass,"diverging_mode",nj)},{name:"diverging_sort_by",selector:Ff(e.hass,"diverging_sort_by",JA)}),$j({name:"diverging_labels",selector:Ff(e.hass,"diverging_labels",aj)},{name:"diverging_color_by",selector:Ff(e.hass,"diverging_color_by",lj)}),$j({name:"diverging_above_color",selector:{text:{}}},{name:"diverging_below_color",selector:{text:{}}}),{name:"diverging_center_name",selector:{text:{}}}]);return R`${ug(e,"chart",o,xj)}
    <cd-limit-field
      data-limit="center"
      .hass=${e.hass}
      .label=${Ye(e.hass,"editor_diverging_center")}
      .value=${e.config.center}
      .defaultLabel=${"0"}
      @value-changed=${t=>{t.stopPropagation();const o=Ti(e.config,["center"],t.detail?.value);o!==e.config&&e.commit(o)}}
    ></cd-limit-field>`},entityFields:function(e,t){if("pyramid"===uj(t).mode)return{schema:rg("diverging-entity",e,()=>[$j({name:"diverging_group",selector:{text:{}}},{name:"diverging_side",selector:Ff(e,"diverging_side",cj)}),$j({name:"diverging_series",selector:{text:{}}},{name:"diverging_color",selector:{text:{}}})]),fields:kj}},watch(e){const t=dj(e.center);return"string"==typeof t&&"diverging"===(e.mode??"diverging")?[t]:[]},render(e){const t=uj(e.raw);return"pyramid"===t.mode?bj(e,t):yj(e,t)}},zj=["bars","gauges","history","totals","compare","distribution"];function Ej(e){return"chart"===e.layout}const Sj={bar:Vg,thin:ax,segmented:ex,tank:tx,battery:nx,ring:Bb,needle:cb,arc:Zb,line:zv,column:Og,area:Zg,combined:Tv,pie:Pb,rings:Kb,pictograph:jb,waffle:hx,histogram:R_,scatter:Jb,bubble:Xy,heatmap:a_,spiral:A_,box:xy,funnel:xx,radar:Xx,polar_area:tw,treemap:$w,marimekko:Uw,sunburst:r$,icicle:n$,grouped_bars:v$,bullet:$$,lollipop:S$,waterfall:P$,slope:G$,dumbbell:dk,range_area:gk,sparkline:Mk,streamgraph:Ik,candlestick:Xk,violin:UM,beeswarm:JM,strip_plot:iz,sankey:vz,chord:Az,timeline:Zz,state_duration:sE,climate:AE,wind_rose:eS,day_clock:NS,cycle_plot:rA,trend:PA,duration_curve:KA,diverging_bars:Mj};const Aj={text:{}},jj={number:{mode:"box",step:"any"}},Cj=["off","preheating","heating","cooling","drying","fan","idle","defrosting"];function Nj(e,t,o){const r=t?e?.states[t]:void 0;if(!r)return[];const n=[];"hvac_action"===o?n.push(...Cj):"preset_mode"===o?n.push(...r.attributes.preset_modes??[]):"fan_mode"===o?n.push(...r.attributes.fan_modes??[]):o||(n.push(...r.attributes.options??[]),n.push(...r.attributes.hvac_modes??[]));const a=[o?r.attributes[o]:r.state,...n].filter(e=>"string"==typeof e&&""!==e.trim()&&!Number.isFinite(Number(e)));return[...new Set(a)].filter(e=>"unavailable"!==e&&"unknown"!==e)}class Lj extends le{constructor(){super(),this.languageController=new sm(this),this._add=()=>{const e=new Set(this._rows.map(e=>e.state)),t=Nj(this.hass,this.entityId,this.attribute).find(t=>!e.has(t))??"",o=this._rows.map(e=>e.value).filter(e=>"number"==typeof e),r=o.length?Math.max(...o)+100:0;this._emit([...this._rows,{state:t,value:r}])},this._rows=[]}willUpdate(e){e.has("map")&&!$s(this.map??null,this._sent??null)&&(this._rows=Object.entries(this.map??{}).map(([e,t])=>({state:e,value:t})))}_t(e){return Ye(this.hass,e)}_emit(e){this._rows=e,this._sent=function(e){const t={};for(const o of e)""!==o.state.trim()&&(t[o.state]=o.value);return Object.keys(t).length?t:void 0}(e),this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:this._sent}}))}_change(e,t){this._emit(this._rows.map((o,r)=>r===e?{...o,...t}:o))}_stateSelector(){const e=Nj(this.hass,this.entityId,this.attribute);return e.length?{select:{options:e,custom_value:!0,mode:"dropdown"}}:Aj}render(){const e=this._stateSelector();return R`<p class="help">${this._t("editor_state_map_help")}</p>
      ${this._rows.map((t,o)=>R`<div class="row">
            <ha-selector
              data-role="state"
              .hass=${this.hass}
              .label=${this._t("editor_state_map_state")}
              .selector=${e}
              .value=${t.state}
              .required=${!1}
              @value-changed=${e=>{e.stopPropagation(),this._change(o,{state:String(e.detail?.value??"")})}}
            ></ha-selector>
            <ha-selector
              data-role="number"
              .hass=${this.hass}
              .label=${this._t("editor_state_map_number")}
              .selector=${jj}
              .value=${t.value}
              .required=${!1}
              @value-changed=${e=>{e.stopPropagation();const t=e.detail?.value;this._change(o,{value:"number"==typeof t&&Number.isFinite(t)?t:""})}}
            ></ha-selector>
            <ha-icon-button
              class="remove"
              .path=${Zl}
              .label=${this._t("editor_state_map_remove")}
              @click=${()=>this._emit(this._rows.filter((e,t)=>t!==o))}
            ></ha-icon-button>
          </div>`)}
      <button type="button" class="add-state" @click=${this._add}>${this._t("editor_state_map_add")}</button>`}}Lj.properties={hass:{attribute:!1},map:{attribute:!1},entityId:{attribute:!1},attribute:{attribute:!1},_rows:{state:!0}},Lj.styles=a`
    :host {
      display: block;
      container-type: inline-size;
    }
    .help {
      margin: 0 0 4px;
      color: var(--secondary-text-color);
    }
    .row {
      display: grid;
      grid-template-columns: minmax(0, 2fr) minmax(0, 1fr) auto;
      gap: 8px;
      align-items: center;
      margin-top: 8px;
    }
    @container (max-width: 300px) {
      .row {
        grid-template-columns: minmax(0, 1fr) auto;
      }
      [data-role='number'] {
        grid-column: 1;
      }
    }
    .add-state {
      margin-top: 8px;
      padding: 6px 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 8px;
      background: none;
      color: var(--primary-color);
      font: inherit;
      cursor: pointer;
    }
    .add-state:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
  `,customElements.get("cd-state-map-editor")||customElements.define("cd-state-map-editor",Lj);const Fj=/[A-Za-z_][A-Za-z0-9_]*/g,Tj=new Set(["min","max","abs","round"]);function Oj(e){if(!e)return[];try{return dt(ct(e))}catch{return[...new Set((e.match(Fj)??[]).filter(e=>!Tj.has(e)))]}}const Pj=new Map;function Dj(e,t,o,r){const n=Oj(t.formula),a={formula:t.formula??""};for(const s of n)a[`var_${s}`]=t.vars?.[s]??"";const i=t.formula?function(e){try{return void pt(e)}catch(t){return t.message}}(t):void 0;return R`<div role="group" aria-labelledby="formula-${o}">
    <div class="sub-heading" id="formula-${o}">${Ye(e,"editor_formula_heading")}</div>
    <ha-form
      data-section="entity-formula"
      .hass=${e}
      .data=${a}
      .schema=${function(e,t){const o=`${Ge(t)}|${e.join(",")}`;let r=Pj.get(o);return r||(r=[{name:"formula",selector:{text:{}}},...e.map(e=>({name:`var_${e}`,selector:{entity:{}}}))],Pj.size>100&&Pj.clear(),Pj.set(o,r)),r}(n,e)}
      .computeLabel=${t=>"formula"===t.name?Ye(e,"editor_formula"):Ye(e,"editor_formula_var",{name:t.name.slice(4)})}
      .computeHelper=${t=>"formula"===t.name?Bl(e,"editor_formula"):void 0}
      @value-changed=${e=>{e.stopPropagation();const o=function(e,t){const o={...e},r="string"==typeof t.formula?t.formula:"";if(""===r.trim())return delete o.formula,delete o.vars,o;o.formula=r;const n={};for(const a of Oj(r)){const e=t[`var_${a}`];"string"==typeof e&&e&&(n[a]=e)}return Object.keys(n).length?o.vars=n:delete o.vars,o}(t,e.detail?.value??{});o.formula===t.formula&&JSON.stringify(o.vars)===JSON.stringify(t.vars)||r(o)}}
    ></ha-form>
    ${i?R`<ha-alert class="warning" data-warning="formula" alert-type="warning">${i}</ha-alert>`:Z}
  </div>`}const Uj=["min","max","target"];function Ij(e,t,o){const r=t&&!o?e?.states[t]?.attributes?.unit_of_measurement:void 0;return"string"==typeof r&&r?r:void 0}class Hj extends le{constructor(){super(),this.languageController=new sm(this),this._computeLabel=e=>this._t(`editor_${e.name}`),this._computeHelper=e=>Bl(this.hass,`editor_${e.name}`),this._expanded=new Set}_t(e,t){return Ye(this.hass,e,t)}get _asConfig(){return{type:"",entities:this.entities??[]}}_emit(e){e.entities!==this.entities&&this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:e.entities??[]}}))}_set(e,t,o){this._emit(Pi(this._asConfig,e,t,o))}_replace(e,t){const o=[...this.entities??[]];if(void 0===o[e])return;const r=Object.keys(t);o[e]=1===r.length&&"entity"===r[0]?t.entity:t,this._emit({type:"",entities:o})}_move(e,t){const o=new Set;for(const r of this._expanded)o.add(r===e?t:r===t?e:r);this._expanded=o,this._emit(function(e,t,o){const r=[...e.entities??[]];if(t<0||t>=r.length||t===o)return e;const[n]=r.splice(t,1);return r.splice(Math.max(0,Math.min(o,r.length)),0,n),{...e,entities:r}}(this._asConfig,e,t))}_remove(e){const t=new Set;for(const o of this._expanded)o!==e&&t.add(o>e?o-1:o);this._expanded=t,this._emit(function(e,t){const o=[...e.entities??[]];return t<0||t>=o.length?e:(o.splice(t,1),{...e,entities:o})}(this._asConfig,e))}_toggle(e){const t=new Set(this._expanded);t.delete(e)||t.add(e),this._expanded=t}_add(e){e.stopPropagation();const t=e.detail?.value;"string"==typeof t&&""!==t&&(e.target.value="",this._emit(function(e,t){return{...e,entities:[...e.entities??[],t]}}(this._asConfig,t)))}_formChanged(e,t,o){o.stopPropagation();const r=this.entities?.[e];if(void 0===r)return;const n="string"==typeof r?{entity:r}:r,a=Ms(n,t,o.detail?.value??{});if(a===n)return;const i=[...this.entities??[]],s=Object.keys(a);i[e]=1===s.length&&"entity"===s[0]?a.entity:a,this._emit({type:"",entities:i})}_rowLabel(e){const t=this.hass?.states[e];return t?{text:t.attributes.friendly_name||e,missing:!1}:this.hass?{text:this._t("editor_not_found",{entity:e}),missing:!0}:{text:e,missing:!1}}_notNumber(e,t){if(!this.numeric||e.attribute||e.formula)return Z;const o=this.hass?.states[e.entity]?.state;return void 0===o||["unavailable","unknown",""].includes(o)||Number.isFinite(Number(o))||void 0!==Ft(o,e.state_map)?Z:R`<ha-alert class="warning" data-warning="not-number" alert-type="warning"
      >${this._t("editor_warn_not_number",{entity:t,state:o})}</ha-alert
    >`}_form(e,t,o,r,n){return R`<ha-form
      data-section=${e}
      .hass=${this.hass}
      .data=${ks(o,n)}
      .schema=${r}
      .computeLabel=${this._computeLabel}
      .computeHelper=${this._computeHelper}
      @value-changed=${e=>this._formChanged(t,n,e)}
    ></ha-form>`}_renderOverrides(e,t){const o=e=>t=>{t.stopPropagation(),e(t.detail?.value)};return R`<div class="overrides">
      ${this._form("entity-attribute",t,e,function(e){let t=us.get(e);return t||(t=[{name:"attribute",selector:{attribute:{entity_id:e}}}],us.set(e,t)),t}(e.entity),os)}
      ${Dj(this.hass,e,t,e=>this._replace(t,e))}
      <div role="group" aria-labelledby="map-${t}">
        <div class="sub-heading" id="map-${t}">${this._t("editor_state_map")}</div>
        <cd-state-map-editor
          .hass=${this.hass}
          .map=${e.state_map}
          .entityId=${e.entity}
          .attribute=${e.attribute}
          @value-changed=${o(e=>this._set(t,"state_map",e))}
        ></cd-state-map-editor>
      </div>
      ${this._form("entity-text",t,e,fs(Ij(this.hass,e.entity,e.attribute)),ts)}
      ${this.chartFields?this._form("entity-chart",t,e,this.chartFields.schema,this.chartFields.fields):Z}
      ${this.transformFields?this._form("entity-transform",t,e,this.transformFields.schema,this.transformFields.fields):Z}
      ${this.conditionFields?R`<div role="group" aria-labelledby="when-${t}">
              <div class="sub-heading" id="when-${t}">${this._t("editor_when_heading")}</div>
              ${this._form("entity-condition",t,e,this.conditionFields.schema,this.conditionFields.fields)}
            </div>`:Z}
      <ha-icon-picker
        .hass=${this.hass}
        .label=${this._t("editor_icon")}
        .value=${e.icon??""}
        @value-changed=${o(e=>this._set(t,"icon",e))}
      ></ha-icon-picker>
      ${Uj.map(r=>R`<cd-limit-field
            data-limit=${r}
            .hass=${this.hass}
            .label=${this._t(`editor_${r}`)}
            .value=${e[r]}
            .defaultLabel=${this._t("editor_card_setting")}
            @value-changed=${o(e=>this._set(t,r,e))}
          ></cd-limit-field>`)}
      <cd-bands-editor
        .hass=${this.hass}
        .bands=${e.severity}
        .unit=${e.unit??this.unit??Ij(this.hass,e.entity,e.attribute)}
        @value-changed=${o(e=>this._set(t,"severity",e))}
      ></cd-bands-editor>
      ${this._form("entity-actions",t,e,cs,ss)}
    </div>`}_renderRow(e,t,o){const r=Oi(e),n="string"==typeof e?{entity:e}:e,a=this._rowLabel(r),i=this._expanded.has(t),s=e=>this._t("editor_row_action",{action:this._t(e),entity:a.text});return R`<div class="entity">
      ${a.missing?R`<span class="label missing">${a.text}</span>`:Z}
      <div class="header">
        <ha-entity-picker
          .hass=${this.hass}
          .value=${Ci(r)}
          allow-custom-entity
          @value-changed=${e=>{e.stopPropagation(),this._set(t,"entity",e.detail?.value),this.requestUpdate()}}
        ></ha-entity-picker>
        <ha-icon-button
          class="up"
          .path=${"M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z"}
          .label=${s("editor_move_up")}
          .disabled=${0===t}
          @click=${()=>this._move(t,t-1)}
        ></ha-icon-button>
        <ha-icon-button
          class="down"
          .path=${"M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z"}
          .label=${s("editor_move_down")}
          .disabled=${t===o-1}
          @click=${()=>this._move(t,t+1)}
        ></ha-icon-button>
        <ha-icon-button
          class="remove"
          .path=${Zl}
          .label=${s("editor_remove_entity")}
          @click=${()=>this._remove(t)}
        ></ha-icon-button>
        <ha-icon-button
          class="expand"
          .path=${"M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z"}
          .label=${s(i?"editor_hide_options":"editor_show_options")}
          aria-expanded=${i?"true":"false"}
          @click=${()=>this._toggle(t)}
        ></ha-icon-button>
      </div>
      ${this._notNumber(n,a.text)} ${i?this._renderOverrides(n,t):Z}
    </div>`}render(){const e=this.entities??[];return R`${e.map((t,o)=>this._renderRow(t,o,e.length))}
      <ha-entity-picker
        class="add"
        .hass=${this.hass}
        .label=${this._t("editor_add_entity")}
        .value=${""}
        allow-custom-entity
        @value-changed=${this._add}
      ></ha-entity-picker>`}}Hj.properties={hass:{attribute:!1},entities:{attribute:!1},unit:{attribute:!1},chartFields:{attribute:!1},transformFields:{attribute:!1},conditionFields:{attribute:!1},numeric:{attribute:!1},_expanded:{state:!0}},Hj.styles=a`
    :host {
      display: block;
      /* Rows rearrange for the editor's own width (a phone, or a narrow dialog). */
      container-type: inline-size;
    }
    .entity {
      border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      padding: 8px 0;
    }
    .label {
      display: block;
      font-size: 0.875em;
      margin-bottom: 4px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      color: var(--error-color, #db4437);
    }
    .warning {
      display: block;
      margin-top: 8px;
    }
    .header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: flex-end;
      gap: 4px;
    }
    .header ha-entity-picker {
      flex: 1 1 200px;
      min-width: 0;
    }
    /* Narrow: the picker takes the whole line and the row's buttons go under it. */
    @container (max-width: 420px) {
      .header ha-entity-picker {
        flex-basis: 100%;
      }
    }
    .sub-heading {
      margin: 8px 0 4px;
      font-weight: 500;
    }
    .expand {
      transition: transform 0.2s ease;
    }
    .expand[aria-expanded='true'] {
      transform: rotate(180deg);
    }
    @media (prefers-reduced-motion: reduce) {
      .expand {
        transition: none;
      }
    }
    .overrides {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding-block: 8px;
      padding-inline-start: 12px;
      border-inline-start: 2px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      margin-top: 8px;
    }
    .add {
      display: block;
      margin-top: 8px;
    }
  `,customElements.get("cd-entities-editor")||customElements.define("cd-entities-editor",Hj);const Wj=[{name:"export",path:["export"],default:!1}];function Rj(e){return!!e&&"object"==typeof e&&Object.keys(e).length>0}const qj=["treemap","sunburst","icicle","radar","marimekko"],Bj=["ring","arc","needle"];async function Zj(){if(!customElements.get("ha-entity-picker")&&"function"==typeof window.loadCardHelpers)try{const e=await window.loadCardHelpers(),t=await e.createCardElement({type:"entities",entities:[]}),o=t?.constructor;await(o?.getConfigElement?.())}catch{}}class Vj extends le{constructor(){super(...arguments),this.languageController=new sm(this),this._label=e=>Ye(this.hass,e),this._computeLabel=e=>Ye(this.hass,`editor_${e.name}`),this._computeHelper=e=>Bl(this.hass,`editor_${e.name}`),this._computeRuleLabel=e=>Ye(this.hass,`editor_rule_${e.name.slice(e.name.indexOf("_")+1)}`)}setConfig(e){if(void 0===this._openEntities&&(this._openEntities=!e?.entities?.length),void 0===this._openGroups){const t=Sj[e?.style??"bar"];this._openGroups=new Set(["bars","gauges",...t?[t.group]:[]])}(Rj(e?.include)||Rj(e?.exclude))&&(this._rulesOpen=!0),Rj(e?.exclude)&&(this._excludeOpen=!0),this._config=e}connectedCallback(){super.connectedCallback(),Zj()}_commit(e){this._config=e,function(e,t){e.dispatchEvent(new CustomEvent("config-changed",{bubbles:!0,composed:!0,detail:{config:t}}))}(this,e)}_formChanged(e,t){if(t.stopPropagation(),!this._config)return;const o=t.detail?.value??{};this._commit(Ms(this._config,e,o))}_form(e,t,o){return R`<ha-form
      data-section=${e}
      .hass=${this.hass}
      .data=${ks(this._config,o)}
      .schema=${t}
      .computeLabel=${this._computeLabel}
      .computeHelper=${this._computeHelper}
      @value-changed=${e=>this._formChanged(o,e)}
    ></ha-form>`}_panel(e,t,o){return R`<ha-expansion-panel
      data-panel=${e}
      .header=${this._label(`editor_section_${e}`)}
      .secondary=${o??""}
      .expanded=${"entities"===e&&!0===this._openEntities}
      outlined
    >
      <div class="panel section-${e}">${t}</div>
    </ha-expansion-panel>`}_summary(e){const t=this._config;if(t)switch(e){case"entities":{const e=t.entities?.length??0,o=t.include?` · ${this._label("editor_summary_matching")}`:"";if(0===e&&!o)return this._label("editor_summary_no_entities");return`${1===e?this._label("editor_summary_entity_one"):Ye(this.hass,"editor_summary_entities",{count:e})}${o}`}case"style":return this._label(`editor_style_${t.style??"bar"}`);case"limits":{const e=(e,o)=>{const r=t[e];return"default"===oj(r)?o:String(r)},o=Ye(this.hass,"editor_summary_limits",{min:e("min","0"),max:e("max","100")}),r=e("target",""),n=r?`${o} · ${Ye(this.hass,"editor_summary_target",{target:r})}`:o;return this._limitsFromClass()?`${n} · ${this._label("editor_summary_from_class")}`:n}case"colours":{const e=t.severity,o=this._bandsFromClass();if(o)return`${this._label(`editor_preset_${o.deviceClass}`)} · ${this._label("editor_summary_from_class")}`;const r=fm(e);if("none"===r)return this._label("editor_summary_no_bands");if("custom"===r){const t=e?.length??0;return 1===t?this._label("editor_summary_band_one"):Ye(this.hass,"editor_summary_bands",{count:t})}return this._label(`editor_preset_${r}`)}}}_classDefaults(){const e=this._config;return e?sr(this.hass,e.entities,e.unit):void 0}_limitsFromClass(){const e=this._classDefaults();return e&&this._config?.min===e.min&&this._config?.max===e.max?e:void 0}_bandsFromClass(){const e=this._classDefaults();return e&&$s(this._config?.severity,e.severity)?e:void 0}_entitiesChanged(e){if(e.stopPropagation(),!this._config)return;const t=e=>(e??[]).map(e=>"string"==typeof e?e:e?.entity),o=new Set(t(this._config.entities));let r=Ti(this._config,["entities"],e.detail?.value);t(r.entities).some(e=>e&&!o.has(e))&&(r=cr(r,this.hass)),this._commit(r)}_subChanged(e,t){t.stopPropagation(),this._config&&this._commit(Ti(this._config,e,t.detail?.value))}_chartFields(){const e=Sj[this._config?.style??"bar"];return e&&Ej(e)&&this._config?e.entityFields?.(this.hass,this._config):void 0}_transformFields(){if(!this._config)return;const e=this._config.style??"bar";return nc(e,this.hass,this._config,function(e,t,o){const r=o?.fields.find(Sa);if(!o||!r)return o;const n=function(e){return(e.entities??[]).some(e=>"object"==typeof e&&"rolling"===e.transform)}(t),a=`${Ge(e)}|${n}`;let i=Aa.get(o.schema);i||(i=new WeakMap,Aa.set(o.schema,i));let s=i.get(o.fields);s||(s=new Map,i.set(o.fields,s));const l=s.get(a);if(l)return l;const c=t=>Ye(e,t),d={value:"rolling",label:c("editor_rolling_transform_rolling")};let u=o.schema.map(e=>{const t=e;return t.name!==r.name?e:{...t,selector:{select:{...t.selector.select,options:[...t.selector.select.options,d]}}}}),h=o.fields;n&&(u=[...u,{type:"grid",name:"",schema:[{name:"rolling_window",selector:{text:{}}},{name:"rolling_stat",selector:{select:{mode:"dropdown",options:$a.map(e=>({value:e,label:c(`editor_rolling_stat_${e}`)}))}}}]},{name:"rolling_raw",selector:{boolean:{}}}],h=[...h,{name:"rolling_window",path:["transform_window"]},{name:"rolling_stat",path:["transform_stat"],default:"mean"},{name:"rolling_raw",path:["transform_raw"],default:!1}]);const p={schema:u,fields:h};return s.set(a,p),p}(this.hass,this._config,function(e,t,o,r){if(!ha.includes(e))return r;const n=r??wa,a=function(e){return(e.entities??[]).some(e=>"object"==typeof e&&"derivative"===e.transform)}(o),i=`${Ge(t)}|${a}`;let s=xa.get(n.schema);s||(s=new WeakMap,xa.set(n.schema,s));let l=s.get(n.fields);l||(l=new Map,s.set(n.fields,l));const c=l.get(i);if(c)return c;const d=e=>Ye(t,e),u={value:"derivative",label:d("editor_derivative_transform_derivative")},h=n.fields.find(ba);let p,m=n.fields;if(h)p=n.schema.map(e=>{const t=e;return t.name!==h.name?e:{...t,selector:{select:{...t.selector.select,options:[...t.selector.select.options,u]}}}});else{const e={name:"derivative_transform",selector:{select:{mode:"dropdown",options:[{value:"none",label:d("editor_derivative_transform_none")},u]}}};p=[...n.schema,e],m=[...m,{name:"derivative_transform",path:["transform"],default:"none"}]}a&&(p=[...p,{type:"grid",name:"",schema:[{name:"derivative_unit_time",selector:{select:{mode:"dropdown",options:da.map(e=>({value:e,label:d(`editor_derivative_unit_time_${e}`)}))}}},{name:"derivative_smoothing",selector:{number:{min:1,max:100,step:1,mode:"box"}}}]},{name:"derivative_smoothing_time",selector:{text:{}}}],m=[...m,{name:"derivative_unit_time",path:["transform_unit_time"],default:"h"},{name:"derivative_smoothing",path:["transform_smoothing"],default:1},{name:"derivative_smoothing_time",path:["transform_smoothing_time"]}]);const f={schema:p,fields:m};return l.set(i,f),f}(e,this.hass,this._config,function(e,t,o,r){if(!Sn.includes(e))return r;const n=r??Tn,a=function(e){return(e.entities??[]).some(e=>"object"==typeof e&&"cumulative"===e.transform)}(o),i=a&&function(e){return(e.entities??[]).some(e=>"object"==typeof e&&"cumulative"===e.transform&&"billing"===e.transform_reset)}(o),s=`${Ge(t)}|${a}|${i}`;let l=Fn.get(n.schema);l||(l=new WeakMap,Fn.set(n.schema,l));let c=l.get(n.fields);c||(c=new Map,l.set(n.fields,c));const d=c.get(s);if(d)return d;const u=e=>Ye(t,e),h={value:"cumulative",label:u("editor_cumulative_transform_cumulative")},p=n.fields.find(Ln);let m,f=n.fields;if(p)m=n.schema.map(e=>{const t=e;return t.name!==p.name?e:{...t,selector:{select:{...t.selector.select,options:[...t.selector.select.options,h]}}}});else{const e={name:"cumulative_transform",selector:{select:{mode:"dropdown",options:[{value:"none",label:u("editor_cumulative_transform_none")},h]}}};m=[...n.schema,e],f=[...f,{name:"cumulative_transform",path:["transform"],default:"none"}]}a&&(m=[...m,{name:"cumulative_reset",selector:{select:{mode:"dropdown",options:En.map(e=>({value:e,label:u(`editor_cumulative_reset_${e}`)}))}}}],f=[...f,{name:"cumulative_reset",path:["transform_reset"],default:"none"}]),i&&(m=[...m,{name:"cumulative_billing_day",selector:{number:{min:1,max:28,step:1,mode:"box"}}}],f=[...f,{name:"cumulative_billing_day",path:["transform_reset_day"],default:1}]);const g={schema:m,fields:f};return c.set(s,g),g}(e,this.hass,this._config,void 0))))}renderEntities(){return R`<cd-entities-editor
        .hass=${this.hass}
        .entities=${this._config?.entities??[]}
        .unit=${this._config?.unit}
        .chartFields=${this._chartFields()}
        .transformFields=${this._transformFields()}
        .conditionFields=${e=this._config?.style,void 0!==e&&Ls.includes(e)?Os:void 0}
        .numeric=${!Ej(Sj[this._config?.style??"bar"]??Sj.bar)}
        @value-changed=${this._entitiesChanged}
      ></cd-entities-editor>
      ${this._rules()}`;var e}_rules(){return this._rulesOpen?R`${this._ruleForm("include")}
    ${this._excludeOpen?this._ruleForm("exclude"):R`<button
            type="button"
            class="rules-link"
            data-action="add-exclude"
            aria-expanded="false"
            @click=${()=>this._openRules(!0)}
          >
            <ha-svg-icon .path=${Vl}></ha-svg-icon>${this._label("editor_exclude_add")}
          </button>`}`:R`<button
          type="button"
          class="rules-add"
          data-action="add-rule"
          aria-expanded="false"
          aria-describedby="rules-add-help"
          @click=${()=>this._openRules(!1)}
        >
          <ha-svg-icon .path=${Vl}></ha-svg-icon>${this._label("editor_rules_add")}
        </button>
        <p class="rules-add-help" id="rules-add-help">${this._label("editor_rules_add_help")}</p>`}_openRules(e){this._rulesOpen=!0,e&&(this._excludeOpen=!0);const t=e?"exclude":"include";this.updateComplete.then(()=>this.shadowRoot?.querySelector(`[data-rules="${t}"]`)?.focus())}_ruleData(e){const t=this._config?.[e],o={};if(!t||"object"!=typeof t)return o;for(const[r,n]of Object.entries(t))o[`${e}_${r}`]=Array.isArray(n)?n:[n];return o}_ruleChanged(e,t){if(t.stopPropagation(),!this._config)return;const o=t.detail?.value??{},r=this._ruleData(e);let n=this._config;for(const a of ys[e]){const t=`${e}_${a}`,i=Array.isArray(o[t])?o[t]:[];$s(r[t]??[],i)||(n=Ti(n,[e,a],i.length?i:void 0))}n!==this._config&&this._commit(n)}_ruleForm(e){return R`<div
      role="group"
      data-rules=${e}
      tabindex="-1"
      aria-labelledby="rules-${e}"
      aria-describedby="rules-${e}-help"
    >
      <div class="rules-heading" id="rules-${e}">${this._label(`editor_${e}_heading`)}</div>
      <p class="rules-help" id="rules-${e}-help">${this._label(`editor_${e}_help`)}</p>
      <ha-form
        data-section=${e}
        .hass=${this.hass}
        .data=${this._ruleData(e)}
        .schema=${bs(e,this.hass)}
        .computeLabel=${this._computeRuleLabel}
        @value-changed=${t=>this._ruleChanged(e,t)}
      ></ha-form>
    </div>`}renderLimits(){const e=[["min","0"],["max","100"],["target",this._label("editor_none")]],t=this._limitsFromClass();return R`${this._limitsWarning()}
    ${t?R`<p class="class-hint" data-hint="class">${this._label(`editor_class_hint_${t.deviceClass}`)}</p>`:Z}
    ${e.map(([e,t])=>R`<cd-limit-field
          data-limit=${e}
          .hass=${this.hass}
          .label=${this._label(`editor_${e}`)}
          .value=${this._config?.[e]}
          .defaultLabel=${t}
          @value-changed=${t=>this._subChanged([e],t)}
        ></cd-limit-field>`)}`}_limitsWarning(){const e=(e,t)=>{const o=this._config?.[e],r=oj(o);return"default"===r?t:"number"===r?Number(o):void 0},t=e("min",0),o=e("max",100);return void 0===t||void 0===o||t<o?Z:R`<ha-alert class="warning" data-warning="limits" alert-type="warning"
      >${Ye(this.hass,"editor_warn_min_max",{min:t,max:o})}</ha-alert
    >`}renderColours(){return R`${this._toggles(Xi)}<cd-bands-editor
        .hass=${this.hass}
        .bands=${this._config?.severity}
        .unit=${this._config?.unit??this._firstEntityUnit()}
        @value-changed=${e=>this._subChanged(["severity"],e)}
      ></cd-bands-editor>`}_firstEntityUnit(){const e=this._config?.entities?.[0];return"string"==typeof e?Ij(this.hass,e):e?.unit??Ij(this.hass,e?.entity,e?.attribute)}_selectStyle(e){if(!this._config)return;if(e===(this._config.style??"bar"))return;let t=Ti(this._config,["style"],"bar"===e?void 0:e);const o=[],r=this._label(`editor_style_${e}`),n=[].concat(t.group_by??[]),a=n.length>0&&n.every(e=>wx.includes(e));if(n.length>0&&a!==qj.includes(e)){const e=n.map(e=>this._label(`editor_group_by_${String(e)}`)).join(", ");o.push(Ye(this.hass,"editor_notice_group_by",{by:e,style:r})),t=Ti(t,["group_by"],void 0)}"battery"===e&&void 0===t.sort&&(o.push(this._label("editor_notice_sorted")),t=Ti(t,["sort"],"ascending")),this._notice=o.length?o.join(" "):void 0,this._focusStyle=e;const i=Sj[e]?.group;i&&!this._groupsOpen().has(i)&&this._toggleGroup(i),this._commit(t)}_styleOrder(){return zj.flatMap(e=>Ot.filter(t=>Sj[t].group===e))}_matches(e){const t=(this._query??"").trim().toLocaleLowerCase();if(!t)return!0;return`${this._label(`editor_style_${e}`)} ${this._label(`editor_style_purpose_${e}`)}`.toLocaleLowerCase().includes(t)}_groupsOpen(){return this._openGroups??new Set(["bars","gauges"])}_toggleGroup(e){const t=new Set(this._groupsOpen());t.delete(e)||t.add(e),this._openGroups=t}_styleKey(e){const t=this._styleOrder().filter(e=>this._matches(e)),o=t.indexOf(e.target.dataset?.style);if(o<0)return;const r="rtl"===getComputedStyle(this).direction,n={ArrowDown:1,ArrowUp:-1,ArrowRight:r?-1:1,ArrowLeft:r?1:-1};let a;if(e.key in n)a=(o+n[e.key]+t.length)%t.length;else if("Home"===e.key)a=0;else{if("End"!==e.key)return;a=t.length-1}e.preventDefault();const i=Sj[t[a]].group;this._groupsOpen().has(i)||this._toggleGroup(i),this._focusStyle=t[a],this.updateComplete.then(()=>this.shadowRoot?.querySelector(`.style[data-style="${t[a]}"]`)?.focus())}_picture(e){const t=Sj[e];return Ej(t)?R`<svg class="thumbnail" viewBox="0 0 64 40" width="64" height="40" aria-hidden="true">
          ${t.thumbnail()}
        </svg>`:Ns(e)}_suggestions(){const e=this._config?.entities?.[0],t="string"==typeof e?{entity:e}:e;if(!t?.entity||t.attribute||t.formula)return;const o=function(e,t){const o=t?e?.states[t]:void 0;if(!o)return;const r=o.attributes??{},n=String(o.state??"").trim(),a=""!==n&&Number.isFinite(Number(n)),i="string"==typeof r.unit_of_measurement?r.unit_of_measurement:void 0,s="string"==typeof r.device_class?r.device_class:void 0,l=!a||"string"==typeof r.state_class;return{domain:o.entity_id.split(".")[0],numeric:a,unit:i,deviceClass:s,hasHistory:l}}(this.hass,t.entity),r=function(e){if(!e)return[];const t=[],o=(o,r,n=!1)=>{n&&!e.hasHistory||t.some(e=>e.style===o)||t.push({style:o,reason:r})},{domain:r,numeric:n,unit:a,deviceClass:i}=e;return"climate"===r?(o("climate","purpose"),o("state_duration","purpose",!0),o("timeline","purpose",!0)):n?"battery"===i?(o("battery","purpose"),o("bar",a?"unit":"purpose"),o("ring","purpose"),o("line","history",!0)):"temperature"===i||"humidity"===i?(o("arc",a?"unit":"purpose"),o("line","history",!0),o("histogram","purpose",!0),o("trend","purpose",!0)):"power"===i?(o("needle",a?"unit":"purpose"),o("line","history",!0),o("heatmap","purpose",!0),o("trend","purpose",!0)):"energy"===i||"water"===i||"gas"===i?(o("column","purpose",!0),o("line","history",!0),o("heatmap","purpose",!0)):"wind_speed"===i||"wind_direction"===i?(o("wind_rose","purpose",!0),o("needle",a?"unit":"purpose"),o("line","history",!0)):"%"===a?(o("bar","unit"),o("ring","purpose"),o("line","history",!0),o("trend","purpose",!0)):(o("arc","purpose"),o("line","history",!0),o("trend","purpose",!0)):(o("timeline","purpose",!0),o("state_duration","purpose",!0),o("day_clock","purpose",!0)),n&&(o("bar","purpose"),o("ring","purpose")),t.slice(0,4)}(o).filter(e=>Sj[e.style]);if(!r.length)return;const n=this.hass?.states[t.entity];return{name:t.name??String(n?.attributes?.friendly_name??t.entity),list:r,unit:t.unit??this._config?.unit??o?.unit}}_reason(e,t){return"unit"===e.reason&&t?Ye(this.hass,"editor_suggest_unit",{unit:t}):"history"===e.reason?this._label("editor_suggest_history"):this._label(`editor_style_purpose_${e.style}`)}_renderSuggestions(e){const t=this._suggestions();return t?R`<div class="suggest" role="group" aria-labelledby="suggest-heading">
        <div class="suggest-heading" id="suggest-heading">
          ${Ye(this.hass,"editor_suggested_for",{name:t.name})}
        </div>
        <div class="suggest-row">
          ${t.list.map(o=>{const r=this._reason(o,t.unit);return R`<button
              type="button"
              class="style suggestion"
              data-suggest=${o.style}
              title=${r}
              aria-pressed=${e===o.style?"true":"false"}
              @click=${()=>this._selectStyle(o.style)}
            >
              ${this._picture(o.style)}<span>${this._label(`editor_style_${o.style}`)}</span
              ><span class="reason">${r}</span>
            </button>`})}
        </div>
      </div>
      <div class="all-heading">${this._label("editor_all_styles")}</div>`:Z}renderStyle(){const e=this._config?.style??"bar",t=""!==(this._query??"").trim(),o=this._groupsOpen(),r=this._styleOrder().filter(e=>this._matches(e)&&(t||o.has(Sj[e].group))),n=this._focusStyle&&r.includes(this._focusStyle)?this._focusStyle:r.includes(e)?e:r[0],a=this._label("editor_style_search"),i=Ot.some(e=>this._matches(e));return R`<p class="style-purpose" aria-live="polite">
        <strong>${this._label(`editor_style_${e}`)}</strong> · ${this._label(`editor_style_purpose_${e}`)}
      </p>
      ${this._notice?R`<ha-alert class="notice" data-notice alert-type="info">${this._notice}</ha-alert>`:Z}
      <label class="style-search">
        <ha-svg-icon .path=${"M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z"}></ha-svg-icon>
        <input
          type="search"
          data-role="style-search"
          .value=${Ci(this._query??"")}
          placeholder=${a}
          aria-label=${a}
          @input=${e=>this._query=e.target.value}
        />
      </label>
      ${t?Z:this._renderSuggestions(e)}
      ${i?Z:R`<p class="no-match" role="status">
              ${Ye(this.hass,"editor_style_no_match",{query:this._query.trim()})}
            </p>`}
      <div
        class="style-groups"
        role="radiogroup"
        aria-label=${this._label("editor_section_style")}
        @keydown=${this._styleKey}
      >
        ${zj.map(r=>{const a=Ot.filter(e=>Sj[e].group===r);if(!a.length)return Z;const i=a.filter(e=>this._matches(e)),s=t||o.has(r),l=a.slice(0,3).map(e=>this._label(`editor_style_${e}`)).join(", ");return R`<div role="group" aria-labelledby="style-group-${r}" ?hidden=${!i.length}>
            <button
              type="button"
              class="group-toggle"
              data-toggle=${r}
              aria-expanded=${s?"true":"false"}
              aria-controls="styles-${r}"
              ?disabled=${t}
              @click=${()=>this._toggleGroup(r)}
            >
              <span class="style-group" id="style-group-${r}">${this._label(`editor_group_${r}`)}</span>
              <span class="group-preview" aria-hidden="true"
                >${s?"":`${l}${a.length>3?"…":""}`}</span
              >
              <span class="group-count">${i.length}</span>
              <ha-svg-icon .path=${"M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z"}></ha-svg-icon>
            </button>
            <div class="styles" id="styles-${r}" data-group=${r} ?hidden=${!s}>
              ${a.map(t=>{const o=this._label(`editor_style_purpose_${t}`);return R`<button
                  type="button"
                  class="style"
                  role="radio"
                  data-style=${t}
                  title=${o}
                  aria-description=${o}
                  aria-checked=${e===t?"true":"false"}
                  tabindex=${n===t?"0":"-1"}
                  ?hidden=${!this._matches(t)}
                  @click=${()=>this._selectStyle(t)}
                >
                  ${this._picture(t)}<span>${this._label(`editor_style_${t}`)}</span>
                </button>`})}
            </div>
          </div>`})}
      </div>
      ${Bj.includes(e)?R`<p class="gauge-help">${this._label("editor_gauge_help")}</p>
              ${this._form("gauge",function(e,t,o){const r="text"===o,n=`${Ge(e)}|${t}|${r}`;let a=es.get(n);if(!a){const o={number:{min:-360,max:360,step:1,mode:"box",unit_of_measurement:"°"}};a=[{type:"grid",name:"",schema:[{name:"start_angle",selector:o},{name:"end_angle",selector:o}]},{name:"center",selector:{select:{mode:"dropdown",options:["value","band","name","text","none"].map(t=>({value:t,label:Ye(e,`editor_center_mode_${t}`)}))}}},...r?[{name:"center_text",selector:{text:{}}}]:[],..."needle"===t?[{name:"tick_labels",selector:{boolean:{}}}]:[],{name:"ghost",selector:{select:{mode:"dropdown",options:wt.map(t=>({value:t,label:Ye(e,`editor_ghost_${t}`)}))}}}],es.set(n,a)}return a}(this.hass,e,this._config?.center),Qi)}`:Z}`}renderChart(){const e=Sj[this._config?.style??"bar"];if(!(e&&Ej(e)&&e.editor&&this._config))return Z;const t=function(e){if(void 0!==e&&Ls.includes(e))return Fs.includes(e)?Is:Us}(this._config.style);return this._panel("chart",R`${e.editor({hass:this.hass,config:this._config,commit:e=>this._commit(e)})}
      ${t?R`<div role="group" aria-labelledby="when-card" aria-describedby="when-card-help">
              <div class="rules-heading" id="when-card">${this._label("editor_when_card_heading")}</div>
              <p class="rules-help" id="when-card-help">${this._label("editor_when_card_help")}</p>
              ${this._form("card-condition",t.schema,t.fields)}
            </div>`:Z}`)}renderDisplay(){const e=Ej(Sj[this._config?.style??"bar"]??Sj.bar);return R`${this._toggles(e?[...Yi,...Wj]:Yi)}
    ${this._form("display",function(e){const t=Ge(e);return xs?.language!==t&&(xs={language:t,schema:gs(e)}),xs.schema}(this.hass),Ki)}`}_toggles(e){const t=ks(this._config,e);return R`<div class="toggles">
      ${e.map(({name:o})=>{const r=this._label(`editor_${o}`),n=!0===t[o];return R`<div class="toggle">
          <span @click=${()=>this._toggle(e,o,!n)}>${r}</span
          ><ha-switch
            data-name=${o}
            aria-label=${r}
            .checked=${Ci(n)}
            @change=${t=>this._toggle(e,o,t.target.checked)}
          ></ha-switch>
        </div>`})}
    </div>`}_toggle(e,t,o){if(!this._config)return;const r=ks(this._config,e);this._commit(Ms(this._config,e,{...r,[t]:o}))}renderActions(){return this._form("actions",cs,Ji)}render(){return this._config?R`<div class="title">${this._form("title",ls,Gi)}</div>
      ${this._panel("entities",this.renderEntities(),this._summary("entities"))}
      ${this._panel("style",this.renderStyle(),this._summary("style"))} ${this.renderChart()}
      ${this._panel("limits",this.renderLimits(),this._summary("limits"))}
      ${this._panel("colours",this.renderColours(),this._summary("colours"))}
      ${this._panel("display",this.renderDisplay())} ${this._panel("actions",this.renderActions())}`:Z}}Vj.properties={hass:{attribute:!1},_config:{state:!0},_notice:{state:!0},_focusStyle:{state:!0},_query:{state:!0},_openGroups:{state:!0},_rulesOpen:{state:!0},_excludeOpen:{state:!0}},Vj.styles=a`
    :host {
      display: block;
    }
    .title {
      display: block;
      margin-bottom: 16px;
    }
    ha-expansion-panel {
      display: block;
      margin-bottom: 8px;
    }
    .panel {
      padding: 8px 0;
    }
    .toggles {
      margin-bottom: 16px;
    }
    .toggle {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      min-height: 48px;
    }
    .toggle span {
      flex: 1;
      cursor: pointer;
    }
    .rules-add {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-top: 12px;
      padding: 6px 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 8px;
      background: none;
      color: var(--primary-color);
      font: inherit;
      cursor: pointer;
    }
    .rules-link {
      margin-top: 12px;
      padding: 4px 0;
      border: none;
      background: none;
      color: var(--primary-color);
      font: inherit;
      font-size: 0.875em;
      cursor: pointer;
    }
    .rules-add:focus-visible,
    .rules-link:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    .rules-link {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .rules-add ha-svg-icon,
    .rules-link ha-svg-icon {
      --mdc-icon-size: 18px;
    }
    [data-rules]:focus {
      outline: none;
    }
    .rules-add-help {
      margin: 4px 0 0;
      color: var(--secondary-text-color);
      font-size: 0.875em;
    }
    .rules-heading {
      margin: 16px 0 4px;
      font-weight: 500;
    }
    .rules-help,
    .gauge-help,
    .class-hint {
      margin: 0 0 8px;
      color: var(--secondary-text-color);
      font-size: 0.875em;
    }
    .section-limits {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .style-purpose {
      margin: 0 0 12px;
      color: var(--secondary-text-color);
      font-size: 0.875em;
    }
    .style-purpose strong {
      color: var(--primary-text-color);
      font-weight: 500;
    }
    .notice,
    .warning {
      display: block;
      margin: 0 0 12px;
    }
    [hidden] {
      display: none !important;
    }
    .style-search {
      position: relative;
      display: block;
      margin: 0 0 12px;
    }
    .style-search ha-svg-icon {
      position: absolute;
      inset-inline-start: 10px;
      top: 50%;
      transform: translateY(-50%);
      --mdc-icon-size: 20px;
      color: var(--secondary-text-color);
      pointer-events: none;
    }
    .style-search input {
      box-sizing: border-box;
      width: 100%;
      min-height: 40px;
      padding: 8px 12px;
      padding-inline-start: 38px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 8px;
      background: none;
      color: var(--primary-text-color);
      font: inherit;
    }
    .style-search input::placeholder {
      color: var(--secondary-text-color);
    }
    .style-search input:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: -1px;
    }
    .suggest {
      margin: 0 0 16px;
    }
    .suggest-heading,
    .all-heading {
      margin: 0 0 6px;
      font-size: 0.875em;
      font-weight: 500;
      color: var(--secondary-text-color);
    }
    .suggest-row {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
      gap: 8px;
    }
    .suggestion .reason {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      color: var(--secondary-text-color);
      font-size: 0.857em;
      line-height: 1.3;
      text-align: center;
    }
    .suggestion[aria-pressed='true'] {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: -1px;
      border-color: transparent;
    }
    .no-match {
      margin: 0 0 8px;
      color: var(--secondary-text-color);
      font-size: 0.875em;
    }
    .group-toggle {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      min-height: 40px;
      margin: 8px 0 6px;
      padding: 0 4px;
      border: none;
      border-radius: 8px;
      background: none;
      color: var(--secondary-text-color);
      font: inherit;
      font-size: 0.875em;
      text-align: start;
      cursor: pointer;
    }
    .group-toggle:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
    }
    .style-groups > [role='group']:first-child .group-toggle {
      margin-top: 0;
    }
    .style-group {
      font-weight: 500;
    }
    .group-preview {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
    .group-count {
      min-width: 20px;
      padding: 0 6px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      font-variant-numeric: tabular-nums;
      text-align: center;
    }
    .group-toggle ha-svg-icon {
      --mdc-icon-size: 20px;
      transition: transform 150ms ease-out;
    }
    .group-toggle[aria-expanded='true'] ha-svg-icon {
      transform: rotate(180deg);
    }
    @media (prefers-reduced-motion: reduce) {
      .group-toggle ha-svg-icon {
        transition: none;
      }
    }
    .styles {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(84px, 1fr));
      gap: 8px;
    }
    .style {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      padding: 8px 4px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 8px;
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 0.875em;
      cursor: pointer;
    }
    .style:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    .style[aria-checked='true'] {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: -1px;
      border-color: transparent;
    }
    .style[aria-checked='true']:focus-visible {
      outline-offset: 2px;
    }
  `,customElements.get("chartdeck-card-editor")||customElements.define("chartdeck-card-editor",Vj);const Gj=a`
  :host {
    display: block;
    --cd-duration: 900ms;
    --cd-easing: cubic-bezier(0.22, 1, 0.36, 1);
    --cd-track: color-mix(in srgb, var(--primary-text-color, #212121) 8%, transparent);
  }
  /* Engines without color-mix() (older wall-tablet WebViews): a theme divider track and solid fills. */
  @supports not (color: color-mix(in srgb, red 50%, white)) {
    :host {
      --cd-track: var(--divider-color, rgba(127, 127, 127, 0.2));
    }
    .entity {
      --c-end: var(--c-start) !important;
    }
  }
  :host(:not([ready])) .entity {
    --start: 0 !important;
    --end: 0 !important;
    --pos: 0 !important;
  }
  :host([static]) .entity,
  :host([static]) .entity *,
  :host([static]) .entity *::before,
  :host([static]) .entity *::after {
    transition: none !important;
    animation: none !important;
  }
  /* color_icon: the icon takes the current band's colour (every style's icon has the .icon class). */
  .entity.icon-band .icon {
    color: var(--c-start);
  }
  /* Unavailable: every style draws an empty mark and greys the value text; the name keeps its colour. */
  .entity.unavailable .value {
    color: var(--secondary-text-color);
  }
  .content {
    padding: 8px 16px;
    box-sizing: border-box;
    /* Styles adapt to the card's width (narrow sections columns) with @container rules. */
    container-type: inline-size;
  }
  /* Whole-card styles (charts) draw into this; each chart style sizes its own contents. */
  .chart {
    position: relative;
    width: 100%;
  }
  .layout-rows {
    display: grid;
    column-gap: 16px;
  }
  .layout-tiles {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0 8px;
  }
  .layout-tiles.has-columns {
    display: grid;
  }
  .entity {
    min-width: 0;
    box-sizing: border-box;
    outline: none;
    border-radius: 8px;
  }
  .entity:focus-visible {
    box-shadow: 0 0 0 2px var(--primary-color, #03a9f4);
  }
  .entity.interactive {
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    touch-action: manipulation;
    -webkit-touch-callout: none;
  }
  .hint {
    padding: 8px 0;
    color: var(--secondary-text-color);
  }
  .legend {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 4px 16px;
    min-height: 32px;
    padding: 0 16px 8px;
    box-sizing: border-box;
    font-size: 12px;
    color: var(--secondary-text-color);
  }
  .legend-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .legend .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    flex: none;
  }
`,Yj=["value","sparkline","ring","thin"],Xj=[{name:"entity",path:["entity"]},{name:"style",path:["style"],default:"value"},{name:"attribute",path:["attribute"]},{name:"name",path:["name"]},{name:"show_name",path:["show_name"],default:!0},{name:"show_icon",path:["show_icon"],default:!0},{name:"hours",path:["hours"],default:24},{name:"icon",path:["icon"]},{name:"unit",path:["unit"]},{name:"decimals",path:["decimals"]},{name:"color",path:["color"]}],Kj=[{name:"tap_action",path:["tap_action"],default:{action:"more-info"}},{name:"hold_action",path:["hold_action"],default:{action:"none"}},{name:"double_tap_action",path:["double_tap_action"],default:{action:"none"}}],Jj=new Map,Qj=[["min","0"],["max","100"]];const eC=["tap_action","hold_action","double_tap_action"].map(e=>({name:e,selector:{ui_action:{}}}));class tC extends le{constructor(){super(...arguments),this.languageController=new sm(this),this._label=e=>Ye(this.hass,`editor_badge_${e.name}`)}setConfig(e){this._config=e}connectedCallback(){super.connectedCallback(),Zj()}_commit(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{bubbles:!0,composed:!0,detail:{config:e}}))}_formChanged(e,t){t.stopPropagation(),this._config&&this._commit(Ms(this._config,e,t.detail.value))}_optionChanged(e,t){t.stopPropagation(),this._config&&this._commit(Ti(this._config,[e],t.detail.value))}_form(e,t,o){return R`<ha-form
      data-section=${e}
      .hass=${this.hass}
      .data=${ks(this._config,o)}
      .schema=${t}
      .computeLabel=${this._label}
      .computeHelper=${e=>Bl(this.hass,`editor_badge_${e.name}`)}
      @value-changed=${e=>this._formChanged(o,e)}
    ></ha-form>`}render(){if(!this._config)return Z;const e="string"==typeof this._config.entity?this._config.entity:void 0,t=this._config.unit??this.hass?.states[e??""]?.attributes?.unit_of_measurement;return R`${this._form("badge",function(e,t){const o=t.style??"value",r="string"==typeof t.entity?t.entity:"",n="value"===o&&!1!==t.show_icon,a=`${Ge(e)}|${o}|${r}|${n}`;let i=Jj.get(a);return i||(i=[{name:"entity",required:!0,selector:{entity:{}}},{name:"style",selector:{select:{mode:"dropdown",options:Yj.map(t=>({value:t,label:Ye(e,`editor_badge_style_${t}`)}))}}},...r?[{name:"attribute",selector:{attribute:{entity_id:r}}}]:[],{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},..."sparkline"===o?[{name:"hours",selector:{number:{min:1,max:168,mode:"box",unit_of_measurement:"h"}}}]:[]]},{type:"grid",name:"",schema:[{name:"show_name",selector:{boolean:{}}},..."value"===o?[{name:"show_icon",selector:{boolean:{}}}]:[]]},...n?[{name:"icon",selector:{icon:{}},context:{icon_entity:"entity"}}]:[],{type:"grid",name:"",schema:[{name:"unit",selector:{text:{}}},{name:"decimals",selector:{number:{min:0,max:20,mode:"box"}}}]},{name:"color",selector:{text:{}}}],Jj.set(a,i)),i}(this.hass,this._config),Xj)}
      <div class="limits">
        ${Qj.map(([e,t])=>R`<cd-limit-field
              data-limit=${e}
              .hass=${this.hass}
              .label=${Ye(this.hass,`editor_badge_${e}`)}
              .value=${this._config?.[e]}
              .defaultLabel=${t}
              @value-changed=${t=>this._optionChanged(e,t)}
            ></cd-limit-field>`)}
      </div>
      <div class="heading">${Ye(this.hass,"editor_badge_bands")}</div>
      <p class="help">${Ye(this.hass,"editor_badge_bands_help")}</p>
      <cd-bands-editor
        .hass=${this.hass}
        .bands=${this._config.severity}
        .unit=${t}
        @value-changed=${e=>this._optionChanged("severity",e)}
      ></cd-bands-editor>
      <div class="heading">${Ye(this.hass,"editor_badge_actions")}</div>
      ${this._form("actions",eC,Kj)}`}}tC.properties={hass:{attribute:!1},_config:{state:!0}},tC.styles=a`
    :host {
      display: block;
    }
    .limits {
      display: grid;
      gap: 8px;
      margin-top: 16px;
    }
    .heading {
      margin-top: 24px;
      font-weight: 500;
    }
    .help {
      margin: 4px 0 0;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
  `,customElements.get("chartdeck-badge-editor")||customElements.define("chartdeck-badge-editor",tC);const oC=["value","sparkline","ring","thin"];class rC extends le{constructor(){super(...arguments),this.languageController=new sm(this),this._style="value",this._hours=24,this._watched=new Set}static getConfigElement(){return document.createElement("chartdeck-badge-editor")}static getStubConfig(e){const t=Object.values(e?.states??{}).filter(e=>e.entity_id.startsWith("sensor.")&&""!==e.state.trim()&&Number.isFinite(Number(e.state)));t.sort((e,t)=>e.entity_id.localeCompare(t.entity_id));const o=t.find(e=>"battery"===e.attributes?.device_class);return{type:"custom:chartdeck-badge",entity:(o??t[0])?.entity_id??"sensor.example",style:"ring"}}setConfig(e){Ne(e);const{config:t,style:o,hours:r}=function(e){if(!e||"object"!=typeof e)throw new Error("Invalid configuration");if("string"!=typeof e.entity||!e.entity)throw new Error('"entity" is required');const t=e.style??"value";if(!oC.includes(t))throw new Error(`"style" must be one of: ${oC.join(", ")}`);const o=e.hours??24;if("number"!=typeof o||!Number.isFinite(o)||o<=0||o>168)throw new Error('"hours" must be a number of hours from 1 to 168');for(const u of["show_name","show_icon"])if(void 0!==e[u]&&"boolean"!=typeof e[u])throw new Error(`"${u}" must be true or false`);if(void 0!==e.color&&"string"!=typeof e.color)throw new Error('"color" must be a colour');const{type:r,entity:n,attribute:a,style:i,hours:s,show_name:l,show_icon:c,...d}=e;return{config:Zt({...d,type:"custom:chartdeck-card",entities:[a?{entity:n,attribute:a}:n],show:{name:!1!==l,icon:!1!==c,value:!0,target:!1,legend:!1}}),style:t,hours:o}}(e);this._config=t,this._style=o,this._hours=r,this._watched=$p(t),this._raw=e}shouldUpdate(e){if(0===e.size||!e.has("hass")||e.size>1)return!0;const t=e.get("hass"),o=this.hass;if(!t||!o)return!0;for(const r of this._watched)if(t.states[r]!==o.states[r])return!0;return t.themes?.darkMode!==o.themes?.darkMode||t.locale!==o.locale}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),Mn(this),this._detach?.(),this._detach=void 0}updated(){const e=this.shadowRoot?.querySelector(".badge");e&&!this._detach&&(this._detach=Se(e,()=>this._item.config))}_spark(e,t){const o=Date.now(),r={start:o-36e5*this._hours,end:o},n={entity:e.entityId,attribute:e.config.attribute,...Tt(e.config.state_map),...yt(e.config)};let a=kn(this,()=>this.requestUpdate()).get(this.hass,[n],r,"history").data.get(rn(n))??[];const i=a[a.length-1];i&&null!==i.v&&i.t<o&&(a=[...a,{t:o,v:i.v}]);const s=function(e,t,o=44,r=20){const n=ac(e,60),a=Hs([n]);if(!a||t.end<=t.start)return"";const i=Rs([t.start,t.end],[1,o-1]),s=Rs(Ws(a,.1),[r-2,2]);return di(n).map(e=>ci(e.map(e=>[i(e.t),s(e.v)]),"smooth")).join(" ")}(a,r);return R`<svg class="spark" viewBox="0 0 ${44} ${20}" aria-hidden="true">
      ${s?q`<path d=${s} stroke=${t}></path>`:q`<line class="spark-empty" x1="2" x2=${42} y1=${10} y2=${10}></line>`}
    </svg>`}_visual(e,t){const o=e.available?e.position:0;switch(this._style){case"sparkline":return this._spark(e,t);case"ring":return R`<svg class="ring" viewBox="0 0 24 24" aria-hidden="true">
          <circle class="track" cx="12" cy="12" r="9.5"></circle>
          ${o>0?q`<circle class="fill" cx="12" cy="12" r="9.5" pathLength="100" stroke=${t}
                  style="stroke-dasharray: ${Math.round(1e3*o)/10} 100"></circle>`:Z}
        </svg>`;case"thin":return R`<div class="thin" aria-hidden="true">
          <div class="thin-fill" style="width: ${Math.round(1e3*o)/10}%; background: ${t}"></div>
        </div>`;default:return R`<div class="icon-wrap" style="--badge-color: ${t}" aria-hidden="true">
          ${this._config.show.icon?R`<ha-state-icon
                  class="icon"
                  .hass=${this.hass}
                  .stateObj=${e.stateObj}
                  .icon=${pp(e)}
                ></ha-state-icon>`:R`<span class="dot"></span>`}
        </div>`}}render(){const e=this._config,t=this.hass;if(!e||!t||!this._raw)return Z;const o=wp(e,t)[0];this._item=o;const r=o.available?function(e,t){return Array.isArray(t.severity)&&t.severity.length?Le(e.band.color):Le(t.color??"primary")}(o,this._raw):"var(--disabled-text-color, var(--secondary-text-color))",n=Ee(o.config);return R`<div
      class="badge style-${this._style} ${n?"interactive":""} ${o.available?"":"unavailable"}"
      role=${n?"button":"img"}
      tabindex=${n?0:Z}
      aria-label=${o.label}
      title=${o.label}
    >
      ${this._visual(o,r)}
      <div class="info">
        <span class="value">${o.display}</span>
        ${e.show.name?R`<span class="name">${o.name}</span>`:Z}
      </div>
    </div>`}}rC.properties={hass:{attribute:!1},_raw:{state:!0}},rC.styles=a`
    :host {
      display: inline-block;
      --cd-badge-track: color-mix(in srgb, var(--primary-text-color, #212121) 12%, transparent);
    }
    @supports not (color: color-mix(in srgb, red 50%, white)) {
      :host {
        --cd-badge-track: var(--divider-color, rgba(127, 127, 127, 0.2));
      }
    }
    /* The look of Home Assistant's own badges: a 36 px pill on the card background. */
    .badge {
      display: flex;
      align-items: center;
      gap: 8px;
      box-sizing: border-box;
      height: var(--ha-badge-size, 36px);
      min-width: var(--ha-badge-size, 36px);
      padding: 0 12px 0 6px;
      border-radius: var(--ha-badge-border-radius, 18px);
      background: var(--ha-card-background, var(--card-background-color, #fff));
      border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
      box-shadow: var(--ha-card-box-shadow, none);
      color: var(--primary-text-color);
      -webkit-tap-highlight-color: transparent;
      user-select: none;
    }
    .badge.style-sparkline,
    .badge.style-thin {
      padding-left: 10px;
    }
    .badge.interactive {
      cursor: pointer;
    }
    .badge:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    .info {
      display: flex;
      flex-direction: column;
      justify-content: center;
      min-width: 0;
      line-height: 1.2;
    }
    .value {
      font-size: 12px;
      font-weight: 500;
      white-space: nowrap;
    }
    .name {
      font-size: 10px;
      color: var(--secondary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 120px;
    }
    .unavailable .value {
      color: var(--secondary-text-color);
      font-weight: 400;
    }
    .icon-wrap {
      display: flex;
      align-items: center;
      justify-content: center;
      flex: none;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: color-mix(in srgb, var(--badge-color) 20%, transparent);
      color: var(--badge-color);
    }
    .icon {
      --mdc-icon-size: 16px;
      display: flex;
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--badge-color);
    }
    .ring {
      flex: none;
      width: 24px;
      height: 24px;
      transform: rotate(-90deg);
    }
    .ring circle {
      fill: none;
      stroke-width: 3px;
    }
    .ring .track {
      stroke: var(--cd-badge-track);
    }
    .ring .fill {
      stroke-linecap: round;
    }
    .thin {
      flex: none;
      width: 32px;
      height: 4px;
      border-radius: 2px;
      overflow: hidden;
      background: var(--cd-badge-track);
    }
    .thin-fill {
      height: 100%;
      border-radius: 2px;
    }
    .spark {
      flex: none;
      width: 44px;
      height: 20px;
      overflow: visible;
    }
    .spark path {
      fill: none;
      stroke-width: 1.5px;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
    .spark-empty {
      stroke: var(--cd-badge-track);
      stroke-width: 1.5px;
      stroke-dasharray: 2 3;
    }
  `,customElements.get("chartdeck-badge")||customElements.define("chartdeck-badge",rC);const nC=window.customBadges??=[];nC.some(e=>"chartdeck-badge"===e.type)||nC.push({type:"chartdeck-badge",name:"Chartdeck badge",description:"A value, sparkline, ring or thin bar in the badge row, with the card’s colour bands.",preview:!0,documentationURL:"https://tempus2016.github.io/chartdeck/"});const aC=[{name:"area",selector:{area:{}}}];class iC extends le{constructor(){super(...arguments),this.languageController=new sm(this),this._label=e=>Ye(this.hass,`editor_section_${e.name}`)}setConfig(e){this._config=e}connectedCallback(){super.connectedCallback(),Zj()}_changed(e){if(e.stopPropagation(),!this._config)return;const t=e.detail.value.area,o={...this._config,area:t||void 0};o.area||delete o.area,this._config=o,this.dispatchEvent(new CustomEvent("config-changed",{bubbles:!0,composed:!0,detail:{config:o}}))}render(){return this._config?R`<ha-form
      .hass=${this.hass}
      .data=${this._config}
      .schema=${aC}
      .computeLabel=${this._label}
      @value-changed=${this._changed}
    ></ha-form>`:Z}}iC.properties={hass:{attribute:!1},_config:{state:!0}},customElements.get("chartdeck-section-editor")||customElements.define("chartdeck-section-editor",iC);const sC=["temperature","humidity","power","battery"],lC={battery:"battery",temperature:"line",humidity:"line",power:"sparkline"};function cC(e){const t=e.state.trim();return""!==t&&Number.isFinite(Number(t))||!!e.attributes?.unit_of_measurement||!!e.attributes?.state_class}function dC(e,t){const o=new Set,r=new Set;let n=!1;for(const l of nt({area:[e],domain:["sensor"]},void 0,t)){const e=t.states[l],a=e?.attributes?.device_class,i=!!e&&cC(e);"string"==typeof a&&a?(r.add(a),i&&o.add(a)):i&&(n=!0)}const a=e=>sC.includes(e)?sC.indexOf(e):sC.length,i=[...o].sort((e,t)=>a(e)-a(t)||e.localeCompare(t)),s=[...r].filter(e=>!o.has(e)).sort((e,t)=>e.localeCompare(t));return{classes:i,others:s,unclassified:n}}function uC(e){return e.replace(/[\\`*_~[\](){}<>#|!&%$=]/g,"").replace(/\s+/g," ").trim().slice(0,80)}class hC extends HTMLElement{static async generate(e,t){return function(e,t){const o=e.area,r=o?t.areas?.[o]:void 0;if(!o||!r)return{type:"grid",cards:[{type:"markdown",content:Ye(t,"section_no_area")}]};const n=r.name||o,a={type:"heading",heading:n},{classes:i,others:s,unclassified:l}=dC(o,t);if(!i.length&&!l)return{type:"grid",cards:[a,{type:"markdown",content:Ye(t,"section_empty",{area:uC(n)})}]};const c=i.map(e=>{return{type:"custom:chartdeck-card",style:(t=e,lC[t]??"bar"),include:{area:[o],domain:["sensor"],device_class:[e]}};var t});if(l){const e={type:"custom:chartdeck-card",style:"bar",include:{area:[o],domain:["sensor"]}},t=[...i,...s];t.length&&(e.exclude={device_class:t}),c.push(e)}return{type:"grid",cards:[a,...c]}}(e,t)}static getStubConfig(e){const t=function(e){const t=Object.values(e.areas??{}).sort((e,t)=>(e.name||e.area_id).localeCompare(t.name||t.area_id));return t.find(t=>{const{classes:o,unclassified:r}=dC(t.area_id,e);return o.length>0||r})?.area_id}(e);return t?{type:"custom:chartdeck-area",area:t}:{type:"custom:chartdeck-area"}}static getConfigElement(){return document.createElement("chartdeck-section-editor")}}customElements.get("ll-strategy-section-chartdeck-area")||customElements.define("ll-strategy-section-chartdeck-area",hC);const pC=window.customStrategies??=[];pC.some(e=>"chartdeck-area"===e.type&&"section"===e.strategyType)||pC.push({type:"chartdeck-area",strategyType:"section",name:"Chartdeck area",description:"Chartdeck cards for every sensor type in an area.",documentationURL:"https://tempus2016.github.io/chartdeck/"});const mC=["sparkline","column","bar"],fC=["auto","mean","sum","min","max","first","last","change"],gC=[{name:"style",path:["style"],default:"sparkline"},{name:"entity",path:["entity"]},{name:"attribute",path:["attribute"]},{name:"hours",path:["hours"],default:24},{name:"fill",path:["fill"],default:!0},{name:"aggregate",path:["aggregate"],default:"auto"},{name:"unit",path:["unit"]},{name:"decimals",path:["decimals"]},{name:"color",path:["color"]}],yC=[{name:"tap_action",path:["tap_action"],default:{action:"more-info"}},{name:"hold_action",path:["hold_action"],default:{action:"none"}},{name:"double_tap_action",path:["double_tap_action"],default:{action:"none"}}],vC={style:"editor_badge_style",attribute:"editor_badge_attribute",hours:"editor_badge_hours",color:"editor_badge_color",style_sparkline:"editor_badge_style_sparkline",unit:"editor_badge_unit",decimals:"editor_badge_decimals",min:"editor_badge_min",max:"editor_badge_max",target:"editor_target",aggregate:"editor_aggregate",bands:"editor_badge_bands",actions:"editor_badge_actions",tap_action:"editor_badge_tap_action",hold_action:"editor_badge_hold_action",double_tap_action:"editor_badge_double_tap_action"},_C=e=>vC[e]??`editor_feature_${e}`;const bC=new Map;const xC=["tap_action","hold_action","double_tap_action"].map(e=>({name:e,selector:{ui_action:{}}}));class wC extends le{constructor(){super(...arguments),this.languageController=new sm(this),this._label=e=>Ye(this.hass,_C(e.name))}setConfig(e){this._config=e}connectedCallback(){super.connectedCallback(),Zj()}_commit(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{bubbles:!0,composed:!0,detail:{config:e}}))}_formChanged(e,t){t.stopPropagation(),this._config&&this._commit(Ms(this._config,e,t.detail.value))}_optionChanged(e,t){t.stopPropagation(),this._config&&this._commit(Ti(this._config,[e],t.detail.value))}_form(e,t,o){return R`<ha-form
      data-section=${e}
      .hass=${this.hass}
      .data=${ks(this._config,o)}
      .schema=${t}
      .computeLabel=${this._label}
      .computeHelper=${e=>Bl(this.hass,_C(e.name))}
      @value-changed=${e=>this._formChanged(o,e)}
    ></ha-form>`}render(){if(!this._config)return Z;const e=this._config.style??"sparkline",t=this._config.entity||this.context?.entity_id,o=this._config.unit??this.hass?.states[t??""]?.attributes?.unit_of_measurement;return R`${this._form("feature",function(e,t,o){const r=t.style??"sparkline",n="string"==typeof t.entity&&t.entity||o||"",a=`${Ge(e)}|${r}|${n}`;let i=bC.get(a);if(!i){const t="bar"!==r;i=[{name:"style",selector:{select:{mode:"dropdown",options:mC.map(t=>({value:t,label:Ye(e,_C(`style_${t}`))}))}}},{name:"entity",selector:{entity:{}}},...n?[{name:"attribute",selector:{attribute:{entity_id:n}}}]:[],...t?[{type:"grid",name:"",schema:[{name:"hours",selector:{number:{min:1,max:168,mode:"box",unit_of_measurement:"h"}}},"column"===r?{name:"aggregate",selector:Ff(e,"aggregate",fC)}:{name:"fill",selector:{boolean:{}}}]}]:[],{type:"grid",name:"",schema:[{name:"unit",selector:{text:{}}},{name:"decimals",selector:{number:{min:0,max:20,mode:"box"}}}]},{name:"color",selector:{text:{}}}],bC.set(a,i)}return i}(this.hass,this._config,this.context?.entity_id),gC)}
      <div class="limits">
        ${function(e,t){return[["min","0"],["max","100"],..."bar"===t?[["target",Ye(e,"editor_none")]]:[]]}(this.hass,e).map(([e,t])=>R`<cd-limit-field
              data-limit=${e}
              .hass=${this.hass}
              .label=${Ye(this.hass,_C(e))}
              .value=${this._config?.[e]}
              .defaultLabel=${t}
              @value-changed=${t=>this._optionChanged(e,t)}
            ></cd-limit-field>`)}
      </div>
      <div class="heading">${Ye(this.hass,_C("bands"))}</div>
      <p class="help">${Ye(this.hass,"editor_feature_bands_help")}</p>
      <cd-bands-editor
        .hass=${this.hass}
        .bands=${this._config.severity}
        .unit=${o}
        @value-changed=${e=>this._optionChanged("severity",e)}
      ></cd-bands-editor>
      <div class="heading">${Ye(this.hass,_C("actions"))}</div>
      ${this._form("actions",xC,yC)}`}}wC.properties={hass:{attribute:!1},context:{attribute:!1},_config:{state:!0}},wC.styles=a`
    :host {
      display: block;
    }
    .limits {
      display: grid;
      gap: 8px;
      margin-top: 16px;
    }
    .heading {
      margin-top: 24px;
      font-weight: 500;
    }
    .help {
      margin: 4px 0 0;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
  `,customElements.get("chartdeck-feature-editor")||customElements.define("chartdeck-feature-editor",wC);const $C=["sparkline","column","bar"],kC=["auto",...ln],MC=["current_temperature","current_humidity","current_position","percentage","brightness","temperature","humidity","volume_level","battery_level"],zC=["switch","light","fan","input_boolean","binary_sensor"],EC=e=>"number"==typeof e?Number.isFinite(e):"string"==typeof e&&""!==e.trim()&&Number.isFinite(Number(e));function SC(e){return EC(e.state)||!!e.attributes?.unit_of_measurement||!!e.attributes?.state_class}function AC(e){return MC.find(t=>EC(e.attributes?.[t]))}function jC(e,t){const o=t?e?.states?.[t]:void 0;if(!o)return;if(SC(o))return{};const r=AC(o);if(r)return{attribute:r};const n=e?.entities?.[o.entity_id]?.device_id;if(!n)return;const a=Object.values(e.entities).filter(e=>e.device_id===n&&e.entity_id!==o.entity_id&&e.entity_id.startsWith("sensor.")).map(t=>e.states[t.entity_id]).filter(e=>!!e&&SC(e)).sort((e,t)=>e.entity_id.localeCompare(t.entity_id)),i=e=>{const t=["power","energy"].indexOf(String(e.attributes?.device_class??""));return t<0?2:t};return a.sort((e,t)=>i(e)-i(t)),a[0]?{entity:a[0].entity_id}:void 0}function CC(e,t){const{type:o,style:r,hours:n,fill:a,aggregate:i,entity:s,attribute:l,color:c,...d}=e;return Zt({...d,type:"custom:chartdeck-card",entities:[l?{entity:t,attribute:l}:t]})}function NC(e,t){if("auto"!==e)return e;const o=t?.attributes?.state_class;return"total_increasing"===o||"total"===o?"change":"mean"}const LC=e=>Math.round(1e3*e)/10;class FC extends le{constructor(){super(...arguments),this.languageController=new sm(this),this._options={style:"sparkline",hours:24,fill:!0,aggregate:"auto"}}static getConfigElement(){return document.createElement("chartdeck-feature-editor")}static getStubConfig(e,t){return{type:"custom:chartdeck-feature",style:"sparkline",...jC(e,t?.entity_id)}}setConfig(e){Ne(e);const t=function(e){if(!e||"object"!=typeof e)throw new Error("Invalid configuration");const t=e.style??"sparkline";if(!$C.includes(t))throw new Error(`"style" must be one of: ${$C.join(", ")}`);const o=e.hours??24;if("number"!=typeof o||!Number.isFinite(o)||o<=0||o>168)throw new Error('"hours" must be a number of hours from 1 to 168');if(void 0!==e.fill&&"boolean"!=typeof e.fill)throw new Error('"fill" must be true or false');const r=e.aggregate??"auto";if(!kC.includes(r))throw new Error(`"aggregate" must be one of: ${kC.join(", ")}`);if(void 0!==e.entity&&("string"!=typeof e.entity||!e.entity))throw new Error('"entity" must be an entity id');if(void 0!==e.color&&"string"!=typeof e.color)throw new Error('"color" must be a colour');return{style:t,hours:o,fill:!1!==e.fill,aggregate:r}}(e);CC(e,e.entity??"sensor.chartdeck_feature"),this._options=t,this._card=void 0,this._raw=e}get entityId(){return this._raw?.entity??this.context?.entity_id??this.stateObj?.entity_id}_config(e){return this._card?.id!==e&&(this._card={id:e,config:CC(this._raw,e)}),this._card.config}shouldUpdate(e){if(0===e.size||!e.has("hass")||e.size>1)return!0;const t=e.get("hass"),o=this.hass,r=this.entityId;if(!t||!o||!r)return!0;const n=[r];for(const a of[this._raw?.min,this._raw?.max,this._raw?.target])"string"==typeof a&&n.push(a);for(const a of this._raw?.severity??[])"string"==typeof a.from&&n.push(a.from);return!!n.some(e=>t.states[e]!==o.states[e])||(t.themes?.darkMode!==o.themes?.darkMode||t.locale!==o.locale)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),Mn(this),this._detach?.(),this._detach=void 0}updated(){const e=this.shadowRoot?.querySelector(".feature");e!==this._detachedFrom&&(this._detach?.(),this._detach=void 0),e&&!this._detach&&(this._detach=Se(e,()=>this._item.config),this._detachedFrom=e)}_history(e,t){const{style:o,hours:r,fill:n,aggregate:a}=this._options,i=Date.now(),s={start:i-36e5*r,end:i},l={entity:e.entityId,attribute:e.config.attribute},c=kn(this,()=>this.requestUpdate()).get(this.hass,[l],s,"history");let d=function(e,t){const o=e[e.length-1];return o&&null!==o.v&&o.t<t?[...e,{t:t,v:o.v}]:e}(c.data.get(rn(l))??[],i);if("column"===o){d=xk(d,{period:{last:r,unit:"hour"},aggregate:NC(a,e.stateObj)},s,this.hass)}const u={points:d,color:t,curve:"smooth"},h="ready"===c.status?wk(u,"column"===o?"column":n?"area":"line",s,2):Z,p="ready"!==c.status||!d.some(e=>null!==e.v);return R`<svg
      class="chart ${c.status}"
      viewBox="0 0 ${100} ${24}"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      ${p?q`<line class="empty" x1="0" x2=${100} y1=${12} y2=${12}></line>`:h}
    </svg>`}_bar(e,t){const o=Array.isArray(this._raw?.severity)&&this._raw.severity.length?Fe(e.band.color):null,r=o?.start??t,n=o?.end??t,[a,i]=e.available?e.span:[0,0];return R`<div class="track" aria-hidden="true">
      ${i>a?R`<div
              class="fill"
              style="left:${LC(a)}%;width:${LC(i-a)}%;background:${r};background-image:linear-gradient(90deg, ${r}, ${n})"
            ></div>`:Z}
      ${null!==e.targetPosition&&e.available?R`<div class="target" style="--target:${e.targetPosition}"></div>`:Z}
    </div>`}render(){const e=this.hass,t=this.entityId;if(!this._raw||!e||!t)return Z;const o=wp(this._config(t),e)[0];this._item=o;const r=function(e,t,o){return t.color?Le(t.color):Array.isArray(t.severity)&&t.severity.length?Le(e.band.color):"string"==typeof o&&o&&"state"!==o&&"none"!==o?o:"var(--tile-color, var(--primary-color, #03a9f4))"}(o,this._raw,this.color),n=Ee(o.config),{style:a,hours:i}=this._options,s="bar"===a?o.label:Ye(e,"feature_aria",{name:o.name,hours:i,value:o.display});return R`<div
      class="feature style-${a} ${n?"interactive":""} ${o.available?"":"unavailable"}"
      style="--cd-feature-color:${r}"
      role=${n?"button":"img"}
      tabindex=${n?0:Z}
      aria-label=${s}
      title=${s}
    >
      ${"bar"===a?this._bar(o,r):this._history(o,r)}
    </div>`}}FC.properties={hass:{attribute:!1},context:{attribute:!1},stateObj:{attribute:!1},color:{attribute:!1},_raw:{state:!0}},FC.styles=a`
    :host {
      display: block;
      width: 100%;
      height: var(--feature-height, 42px);
      --cd-feature-radius: var(--feature-border-radius, 12px);
    }
    .feature {
      box-sizing: border-box;
      height: 100%;
      width: 100%;
      border-radius: var(--cd-feature-radius);
      -webkit-tap-highlight-color: transparent;
      user-select: none;
      --cd-feature-track: color-mix(in srgb, var(--cd-feature-color) 20%, transparent);
    }
    .feature.interactive {
      cursor: pointer;
    }
    .feature:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    /* A line along the top or bottom keeps half its stroke inside the strip. */
    .style-sparkline,
    .style-column {
      padding: 2px 0;
    }
    .chart {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    /* The first column starts on the hour before the span: show only its part inside it. */
    .style-column .chart {
      overflow: hidden;
    }
    .chart path {
      vector-effect: non-scaling-stroke;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .chart .spark-fill {
      fill-opacity: 0.22;
    }
    .chart .empty {
      stroke: var(--cd-feature-track);
      stroke-width: 1.5px;
      stroke-dasharray: 3 4;
      vector-effect: non-scaling-stroke;
    }
    @supports not (color: color-mix(in srgb, red 50%, white)) {
      .feature {
        --cd-feature-track: var(--divider-color, rgba(127, 127, 127, 0.2));
      }
    }
    .unavailable .chart path {
      opacity: 0.5;
    }
    /* The bar fills the strip like HA's own slider features. */
    .track {
      position: relative;
      height: 100%;
      border-radius: var(--cd-feature-radius);
      overflow: hidden;
      background: var(--cd-feature-track);
    }
    .fill {
      position: absolute;
      top: 0;
      bottom: 0;
    }
    .target {
      position: absolute;
      top: 6px;
      bottom: 6px;
      width: 3px;
      border-radius: 2px;
      left: calc(var(--target) * (100% - 3px));
      background: var(--primary-text-color, #212121);
    }
  `,customElements.get("chartdeck-feature")||customElements.define("chartdeck-feature",FC);const TC=window.customCardFeatures??=[];TC.some(e=>"chartdeck-feature"===e.type)||TC.push({type:"chartdeck-feature",name:"Chartdeck chart",configurable:!0,supported:function(e){return!!e&&(SC(e)||!!AC(e)||zC.includes(e.entity_id.split(".")[0]))},isSupported:(e,t)=>void 0!==jC(e,t?.entity_id)}),console.info("%c CHARTDECK %c 2.6.0 ","color:#fff;background:#3b8bff;font-weight:700","color:#3b8bff");const OC={rows:16,tiles:8};function PC(e){const t=OC[e.layout];return Math.max(1,Math.floor((368+t)/((e.minColumnWidth??0)+t)))}class DC extends le{constructor(){super(...arguments),this.languageController=new sm(this),this._watched=new Set,this._matched=[],this._items=[],this._detachers=new Map,this._readyScheduled=!1,this._readyAt=-1/0,this._redraw=()=>this.requestUpdate()}static getStubConfig(e){const t=Object.values(e?.states??{}).filter(e=>e.entity_id.startsWith("sensor.")&&""!==e.state.trim()&&Number.isFinite(Number(e.state))),o=e=>"battery"===e.attributes?.device_class;return t.sort((e,t)=>o(e)!==o(t)?o(e)?-1:1:e.entity_id<t.entity_id?-1:e.entity_id>t.entity_id?1:0),cr({type:"custom:chartdeck-card",style:"bar",entities:t.slice(0,3).map(e=>e.entity_id)},e)}static getConfigElement(){return document.createElement("chartdeck-card-editor")}setConfig(e){const t=Zt(e);!function(e){if(void 0!==e.export&&"boolean"!=typeof e.export)throw new Error('"export" must be true or false')}(e),Fo(this);const o=Sj[t.style],r=co(e);if(Ej(o)&&o.validate?.(r),this._watched=$p(t),Ej(o))for(const n of o.watch?.(e)??[])this._watched.add(n);this._config&&this._config.style!==t.style&&this._disconnectStyle(),this._config=t}get _styleName(){return this._config?.style??"bar"}get _style(){return Sj[this._styleName]}_legend(e){const t=this._config;if(!t?.show.legend||0===this._count())return[];const o=e?.decimals??1;return De(vp(t.legendBands,this.hass,e?.unit),e=>Gt(e,o,this.hass),e?.unit??"")}_count(){return this.hasUpdated&&this.hass?this._items.length:this._config?.entities.length??0}_contentHeight(){const e=this._config;if(!e)return 0;const t=this._style,o=16+(e.title?73:0)+(this._legend().length>0?32:0);if(Ej(t))return o+t.height;const r=this._count(),n=void 0!==e.columns?Math.min(e.columns,PC(t)):"rows"===t.layout?1:Math.min(r,t.tilesPerRow??3,PC(t));return o+(0===r?0:Math.ceil(r/Math.max(1,n)))*t.height}getCardSize(){return Math.max(1,Math.ceil(this._contentHeight()/50))}getGridOptions(){const e=this._count();if(Ej(this._style))return{columns:12,min_columns:6,min_rows:2,...this._style.gridOptions,rows:"auto"};const t="rows"===this._style.layout;return{columns:t||e<=1?6:12,rows:"auto",min_columns:t?6:3,min_rows:1}}shouldUpdate(e){if(0===e.size)return!0;if([...e.keys()].some(e=>"hass"!==e))return!0;if(!e.has("hass"))return!1;const t=e.get("hass"),o=this.hass;if(!t||!o)return!0;for(const r of this._watched)if(t.states[r]!==o.states[r])return!0;if(this._config?.include){const e=xp(this._config,o);if(e.length!==this._matched.length||e.some((e,t)=>e!==this._matched[t]))return!0;for(const r of e)if(t.states[r]!==o.states[r])return!0}return t.themes?.darkMode!==o.themes?.darkMode||t.themes?.theme!==o.themes?.theme||t.locale!==o.locale}willUpdate(){const e=!1===this._config?.animate||"function"==typeof window.matchMedia&&!!window.matchMedia("(prefers-reduced-motion: reduce)")?.matches;this.toggleAttribute("static",e),(e||this.preview)&&this.setAttribute("ready","")}_scheduleReady(){if(this._readyScheduled||this.hasAttribute("ready")||0===this._items.length)return;this._readyScheduled=!0;const e=()=>{this.shadowRoot?.querySelector(".entity")?.getBoundingClientRect(),this.setAttribute("ready",""),this._readyAt=performance.now()};"function"==typeof requestAnimationFrame?requestAnimationFrame(e):setTimeout(e,16)}updated(){this._scheduleReady(),this._syncActions(),function(e){const t=e.shadowRoot?.querySelector(".export.titled"),o=e.shadowRoot?.querySelector("ha-card");if(!t||!o)return;const r=()=>{const e=o.shadowRoot?.querySelector(".card-header")??[...o.children].find(e=>e.classList.contains("card-header"));if(!e?.offsetHeight)return;const r=getComputedStyle(e),n=parseFloat(r.paddingTop)||0,a=e.offsetHeight-n-(parseFloat(r.paddingBottom)||0),i=t.offsetHeight||32,s=e.offsetTop+n+a/2-i/2,l=Math.max(4,Math.round(Math.min(s,e.offsetTop+e.offsetHeight-i)));t.style.top=`${l}px`};r(),o.updateComplete?.then(r)}(this)}connectedCallback(){if(super.connectedCallback(),!this.hasUpdated)return;const e=this._config?Sj[this._config.style]:void 0;e&&Ej(e)&&this.requestUpdate(),this._syncActions(),this.hasAttribute("ready")&&!this.hasAttribute("static")&&performance.now()-this._readyAt<1e3&&(this.removeAttribute("ready"),this._readyScheduled=!1,this._scheduleReady())}_disconnectStyle(){const e=this._config?Sj[this._config.style]:void 0;e&&Ej(e)&&e.disconnect?.(this),Mn(this)}disconnectedCallback(){super.disconnectedCallback(),this._disconnectStyle(),function(e){const t=Ko.get(e);t&&(t.outside&&window.removeEventListener("pointerdown",t.outside,!0),void 0!==t.statusTimer&&clearTimeout(t.statusTimer),Ko.delete(e))}(this);for(const e of this._detachers.values())e();this._detachers.clear()}_syncActions(){const e=this.shadowRoot;if(!e)return;const t=new Set(e.querySelectorAll(".entity"));for(const[o,r]of this._detachers)t.has(o)||(r(),this._detachers.delete(o));for(const o of t)this._detachers.has(o)||this._detachers.set(o,Se(o,()=>this._items[Number(o.dataset.index)].config))}_renderEntity(e,t,o,r){const n=this._config,a=Ee(e.config),i=Fe(e.band.color),s=`--start:${e.span[0]};--end:${e.span[1]};--pos:${e.position};--target:${e.targetPosition??0};--c-start:${i.start};--c-end:${i.end}`;return R`<div
      class="entity ${a?"interactive":""} ${e.available?"":"unavailable"} ${n.colorIcon&&e.available?"icon-band":""}"
      data-index=${t}
      role="meter"
      aria-valuenow=${e.available?String(e.value):Z}
      aria-valuemin=${e.min}
      aria-valuemax=${e.max}
      aria-label=${e.label}
      tabindex=${a?0:Z}
      style=${s}
    >
      ${o.render(e,{show:n.show,hass:r,requestUpdate:this._redraw})}
    </div>`}render(){if(!this._config)return Z;const e=this.hass,t=function(e,t,o){const r=e.cardOptions;if("energy"!==r.source||!t)return{config:e};const n=$o(t,o);if("loading"===n.status)return{config:e,message:Ye(t,"energy_loading")};if("error"===n.status)return{config:e,message:Ye(t,"energy_error",{error:n.error})};const a=Zt(mo(r,n.prefs,t,n.meta));return 0===a.entities.length?{config:e,message:Ye(t,"energy_none")}:to.includes(a.style)?{config:a,totals:!0}:{config:a}}(this._config,e,()=>this.requestUpdate()),o=t.config,r=this._style;let n,a,i;const s=e?wp(o,e):[];if(this._matched=e?xp(o,e):[],t.message)this._items=[],n=R`<div class="hint">${t.message}</div>`;else if(0!==o.entities.length||o.include)if(e)if(0===s.length)this._items=[],n=R`<div class="hint">${Ye(e,o.include?"no_matches":"none_available")}</div>`;else{a=s[0];const l=new Map,c=new Set;s.forEach((e,t)=>{l.set(e,c.has(e.entityId)?`${e.entityId}#${t}`:e.entityId),c.add(e.entityId)}),this._items=function(e,t){if("none"===t)return[...e];const o="ascending"===t?1:-1;return e.map((e,t)=>({item:e,index:t})).sort((e,t)=>{if(e.item.available!==t.item.available)return e.item.available?-1:1;if(e.item.available){const r=(e.item.position-t.item.position)*o;if(0!==r)return r}return e.index-t.index}).map(e=>e.item)}(s,o.sort).slice(0,o.limit);const d=this._items.filter(e=>e.available).map(e=>e.display.length);if(i=d.length?Math.max(...d):void 0,Ej(r)){const a={items:this._items,config:o,raw:o.cardOptions,hass:e,requestUpdate:()=>this.requestUpdate(),host:this},i=t.totals?ji(a):void 0;void 0!==i?.message?n=R`<div class="chart">
            <div class="chart-message ${i.error?"error":""}">${i.message}</div>
          </div>`:(i&&(this._items=i.items),n=R`<div class="chart">${r.render({...a,items:this._items})}</div>`)}else{const t="tiles"===r.layout,a=function(e,t){if(void 0===t)return"rows"===e.layout?"grid-template-columns: repeat(1, minmax(0, 1fr))":"";const o=(t-1)*OC[e.layout];return`grid-template-columns: repeat(auto-fill, minmax(max(min(${e.minColumnWidth??0}px, 100%), calc((100% - ${o}px) / ${t} - 0.5px)), 1fr))`}(r,o.columns);n=R`<div
          class="entities layout-${r.layout} ${t&&void 0!==o.columns?"has-columns":""}"
          style=${a}
        >
          ${Me(this._items,e=>l.get(e),(t,o)=>this._renderEntity(t,o,r,e))}
        </div>`}}else this._items=[],n=Z;else this._items=[],n=R`<div class="hint">${Ye(e,"no_entities")}</div>`;const l=this._legend(a),c=Ej(r)&&e?rr({host:this,hass:e,raw:o.cardOptions,items:this._items,content:()=>this.shadowRoot?.querySelector(".content")??null,requestUpdate:()=>this.requestUpdate()}):Z;return R`<ha-card .header=${o.title}>
      ${c}
      <div
        class="content style-${this._styleName}"
        style=${void 0===i?Z:`--cd-value-ch: ${i}`}
      >
        ${n}
      </div>
      ${l.length?R`<div class="legend">
              ${l.map(e=>R`<span class="legend-item"
                    ><span class="dot" style="background:${e.color}"></span>${e.text}</span
                  >`)}
            </div>`:Z}
    </ha-card>`}}DC.properties={hass:{attribute:!1},preview:{type:Boolean},_config:{state:!0}},DC.styles=[Gj,nr,...Object.values(Sj).map(e=>e.styles)],customElements.get("chartdeck-card")||customElements.define("chartdeck-card",DC);const UC=window.customCards??=[];UC.some(e=>"chartdeck-card"===e.type)||UC.push({type:"chartdeck-card",name:"Chartdeck",description:"Bars, gauges and charts, set up entirely from the visual editor.",preview:!0,documentationURL:"https://tempus2016.github.io/chartdeck/"});export{DC as ChartdeckCard};
//# sourceMappingURL=chartdeck-card.js.map
