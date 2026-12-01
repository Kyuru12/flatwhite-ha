class O extends HTMLElement{setConfig(t){}set hass(t){}}class Y extends O{}class J extends O{}class Z extends O{}class Q extends O{}class X extends O{}class tt extends O{}var Wt=0;function Gt(){let t=navigator.userAgentData?.brands;return(t?t.some((n)=>/Chromium/.test(n.brand)):/\bChrome\/\d/.test(navigator.userAgent))&&!matchMedia("(prefers-reduced-transparency: reduce)").matches}function Ot(t,e,n,s){let r=document.createElement("canvas");r.width=t,r.height=e;let d=r.getContext("2d"),h=d.createImageData(t,e),p=t/2,m=e/2,a=Math.min(n,p,m);for(let o=0;o<e;o++)for(let c=0;c<t;c++){let l=c+0.5-p,g=o+0.5-m,f=Math.abs(l)-(p-a),x=Math.abs(g)-(m-a),w=Math.max(f,0),u=Math.max(x,0),b=Math.hypot(w,u),M=a-b-Math.min(Math.max(f,x),0),k,_;if(b>0)k=w/b,_=u/b;else if(f>x)k=1,_=0;else k=0,_=1;k*=Math.sign(l)||1,_*=Math.sign(g)||1;let T=Math.max(0,1-M/s),N=T*T*(3-2*T),v=(o*t+c)*4;h.data[v]=128-k*N*127,h.data[v+1]=128-_*N*127,h.data[v+2]=128,h.data[v+3]=255}return d.putImageData(h,0,0),r.toDataURL("image/png")}function mt(t,e,n={}){if(!Gt()||/[?&]nolens/.test(location.search))return()=>{};let{bezel:s=16,scale:r=34,blur:d=10,saturate:h=1.7}=n,p=`fw-lens-${++Wt}`,m=document.createElementNS("http://www.w3.org/2000/svg","svg");m.setAttribute("width","0"),m.setAttribute("height","0"),m.setAttribute("aria-hidden","true"),m.style.cssText="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";let a=document.createElementNS("http://www.w3.org/2000/svg","filter");a.id=p,a.setAttribute("filterUnits","userSpaceOnUse"),a.setAttribute("primitiveUnits","userSpaceOnUse"),a.setAttribute("color-interpolation-filters","sRGB"),a.setAttribute("x","0"),a.setAttribute("y","0");let o=document.createElementNS("http://www.w3.org/2000/svg","feGaussianBlur");o.setAttribute("in","SourceGraphic"),o.setAttribute("stdDeviation",String(d)),o.setAttribute("result","frost");let c=document.createElementNS("http://www.w3.org/2000/svg","feImage");c.setAttribute("x","0"),c.setAttribute("y","0"),c.setAttribute("preserveAspectRatio","none"),c.setAttribute("result","map");let l=document.createElementNS("http://www.w3.org/2000/svg","feDisplacementMap");l.setAttribute("in","frost"),l.setAttribute("in2","map"),l.setAttribute("scale",String(r)),l.setAttribute("xChannelSelector","R"),l.setAttribute("yChannelSelector","G"),l.setAttribute("result","bent");let g=document.createElementNS("http://www.w3.org/2000/svg","feColorMatrix");g.setAttribute("in","bent"),g.setAttribute("type","saturate"),g.setAttribute("values",String(h)),a.append(o,c,l,g),m.append(a),e.append(m);let f="",x=()=>{let u=Math.round(t.offsetWidth),b=Math.round(t.offsetHeight);if(!u||!b||`${u}x${b}`===f)return;f=`${u}x${b}`;let M=parseFloat(getComputedStyle(t).borderTopLeftRadius)||0;for(let k of[a,c])k.setAttribute("width",String(u)),k.setAttribute("height",String(b));c.setAttribute("href",Ot(u,b,M,s)),t.style.setProperty("backdrop-filter",`url(#${p})`),t.style.setProperty("-webkit-backdrop-filter",`url(#${p})`),t.classList.add("lensed")},w=new ResizeObserver(()=>requestAnimationFrame(x));return w.observe(t),x(),()=>{w.disconnect(),m.remove(),t.classList.remove("lensed"),t.style.removeProperty("backdrop-filter"),t.style.removeProperty("-webkit-backdrop-filter")}}function i(t,e="",n){let s=document.createElement(t);if(e)s.className=e;if(n!==void 0)s.textContent=n;return s}function y(t){let e=document.createElement("ha-icon");return e.setAttribute("icon",t),e}function F(t,e,n,s="icon-button"){let r=i("button",s);return r.type="button",r.setAttribute("aria-label",t),r.title=t,r.append(y(e)),r.addEventListener("click",n),r}function P(t,e){if(e)t.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}function I(t){return!t||t==="unknown"||t==="unavailable"?"Nicht erreichbar":t.replace(/_/g," ").replace(/^./,(e)=>e.toUpperCase())}function S(t){return!!t&&t.connection?.connected!==!1}function U(t,e){t.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:e},bubbles:!0,composed:!0}))}function Et(t){try{return JSON.parse(localStorage.getItem(t)||"{}")}catch{return{}}}function ut(t,e){try{localStorage.setItem(t,JSON.stringify(e))}catch{}}function et(t){let e=t;if(!e||e.tagName!=="INPUT"||e.type!=="range")return;let n=Number(e.min||0),s=Number(e.max||100);e.style.setProperty("--v",`${Math.max(0,Math.min(100,(Number(e.value)-n)/(s-n||1)*100))}%`)}function ht(t){for(let e of t.querySelectorAll("input[type=range]"))et(e)}function it(t,e=300){let n=0,s,r=0;return(d,h=!1)=>{if(r=d,s!==void 0)clearTimeout(s),s=void 0;let p=()=>{n=Date.now(),s=void 0,t(r)},m=e-(Date.now()-n);if(h||m<=0)p();else s=window.setTimeout(p,m)}}var Tt=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
}
* { box-sizing: border-box; }
button, select { font: inherit; cursor: pointer; }
button:disabled, select:disabled, input:disabled { cursor: default; opacity: .45; }
button:focus-visible, select:focus-visible, input:focus-visible, a:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }

.tv.dark {
  --fg: #f3f6fc; --muted: #b0bdd0; --panel: #263951a8; --raised: #3c4c63b3; --well: #ffffff10;
  --border: #ffffff15; --active: #d8b674; --active-fg: #302717; --focus: #b7d3ff; --warn: #ffb5a3;
}

.tv {
  height: 100%;
  display: grid;
  grid-template-rows: auto 1fr;
  gap: 12px;
  padding: 22px;
  color: var(--fg);
  background: var(--panel);
  backdrop-filter: blur(24px);
  border: 1px solid var(--border);
  border-radius: 28px;
  min-width: 0;
}

header { display: flex; align-items: center; gap: 12px; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
.status { margin: 4px 0 0; font-size: 13px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.power {
  width: 42px; height: 42px; border-radius: 50%; border: 0;
  display: grid; place-items: center; background: var(--well); color: var(--fg);
  transition: background-color .2s ease, color .2s ease;
}
.power.active { background: var(--active); color: var(--active-fg); }

.set { display: grid; justify-items: center; align-content: center; gap: 8px; min-height: 0; }
.frame { position: relative; width: min(100%, 440px); }
.photo { display: block; width: 100%; height: auto; filter: drop-shadow(0 14px 12px rgba(0, 0, 0, .22)); }
.screen { position: absolute; overflow: hidden; border-radius: 2px; background: #050506; }
.art {
  width: 100%; height: 100%; object-fit: cover; display: block;
  opacity: .35; filter: saturate(.6) brightness(.7);
  transition: opacity .5s ease, filter .5s ease;
}
.art[hidden] { display: none; }
.tv.on .art { opacity: 1; filter: none; }
.caption {
  font-size: 12px; font-weight: 600; color: var(--muted); text-decoration: none;
  max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
@media (hover: hover) { .caption:hover { color: var(--fg); } }

.controls { display: flex; align-items: center; gap: 10px; }
.round {
  width: 38px; height: 38px; flex: none; border-radius: 50%; border: 0;
  display: grid; place-items: center; background: var(--well); color: var(--fg);
}
.volume { flex: 1; min-width: 0; --h: 10px; }
.volume-label { width: 38px; font-size: 12px; font-weight: 600; color: var(--muted); text-align: right; font-variant-numeric: tabular-nums; }

.source {
  width: 100%; border: 0; border-radius: 14px; padding: 10px 12px;
  background: var(--well); color: var(--fg); font-size: 13px; font-weight: 600;
}
.source[hidden] { display: none; }

.error { margin: 0; font-size: 13px; color: var(--warn); }
.error[hidden] { display: none; }

.apps { display: flex; flex-wrap: wrap; gap: 7px; }
.app {
  border: 0; border-radius: 999px; padding: 8px 13px;
  font-size: 12.5px; font-weight: 600; color: var(--fg); background: var(--well);
  transition: background-color .2s ease, color .2s ease;
}
.app.selected { background: var(--active); color: var(--active-fg); }
.apps[hidden] { display: none; }

/* No TV photo: a drawn panel on a slim stand. */
.frame.drawn { aspect-ratio: 16 / 9.4; padding: 1.2%; border-radius: 10px; background: linear-gradient(160deg, #2a2d33, #0d0e10); box-shadow: 0 18px 26px -16px rgba(0, 0, 0, .45), inset 0 0 0 1px rgba(255, 255, 255, .08); margin-bottom: 14px; }
.frame.drawn::after { content: ''; position: absolute; left: 38%; right: 38%; bottom: -12px; height: 8px; border-radius: 0 0 6px 6px; background: linear-gradient(#3a3d44, #1c1e22); }
.frame.drawn .screen { inset: 1.2%; border-radius: 4px; }
.photo[hidden] { display: none; }
`;var R=`/*
 * Flatwhite Liquid Glass: the shared material, appended after every card's own CSS.
 * Glass is a lens over the backdrop: blur + saturation, a faint body tint,
 * and a specular rim that is brightest where the light comes from (top-left).
 */

.light, .glass.light, .signature.light {
  --fg: #12161d;
  --muted: #434b58;
  --glass: rgba(255, 255, 255, .46);
  --glass-strong: rgba(255, 255, 255, .7);
  --well: rgba(255, 255, 255, .42);
  --well-hover: rgba(255, 255, 255, .62);
  --raised: rgba(255, 255, 255, .86);
  --rim: rgba(255, 255, 255, .95);
  --rim-soft: rgba(255, 255, 255, .5);
  --rim-low: rgba(255, 255, 255, .2);
  --drop: rgba(70, 20, 10, .32);
  --contact: rgba(60, 20, 10, .16);
  --thick: rgba(255, 255, 255, .16);
  --spec: rgba(255, 255, 255, .42);
  --sheen: rgba(255, 255, 255, .18);
  --bevel-hi: rgba(255, 255, 255, .95);
  --bevel-lo: rgba(40, 30, 20, .1);
  --reflect: rgba(255, 255, 255, .22);
  --border: rgba(255, 255, 255, .55);
  --panel: var(--glass);
  --track: rgba(20, 26, 36, .1);
  --slider: #ffffff;
  --active: #ffb648;
  --active-fg: #2b1a02;
  --glow: rgba(255, 170, 60, .55);
  --primary: #12161d;
  --primary-fg: #ffffff;
  --focus: #0a6cdf;
  --ok: #1f7a3d;
  --warn: #a3321f;
  --water: #2f7fe0;
  --map: rgba(255, 255, 255, .3);
  --face: var(--glass);
  --line: var(--rim-low);
  --success: #1f7a3d;
  --warning: #8a5d05;
  --danger: #a3321f;
  --wheel: #23272d;
  --shadow: rgba(0, 0, 0, .18);
}

.dark, .glass.dark, .signature.dark {
  --fg: #faf3ec;
  --muted: rgba(240, 226, 212, .72);
  --glass: rgba(40, 29, 23, .5);
  --glass-strong: rgba(66, 50, 41, .66);
  --well: rgba(255, 238, 220, .09);
  --well-hover: rgba(255, 238, 220, .16);
  --raised: rgba(255, 236, 216, .2);
  --rim: rgba(255, 255, 255, .42);
  --rim-soft: rgba(255, 255, 255, .2);
  --rim-low: rgba(255, 255, 255, .09);
  --drop: rgba(0, 0, 0, .55);
  --contact: rgba(0, 0, 0, .4);
  --thick: rgba(255, 255, 255, .05);
  --spec: rgba(255, 255, 255, .13);
  --sheen: rgba(255, 255, 255, .05);
  --bevel-hi: rgba(255, 255, 255, .38);
  --bevel-lo: rgba(0, 0, 0, .35);
  --reflect: rgba(255, 255, 255, .1);
  --border: rgba(255, 255, 255, .14);
  --panel: var(--glass);
  --track: rgba(255, 236, 216, .13);
  --slider: rgba(255, 255, 255, .92);
  --active: #ffbf5e;
  --active-fg: #2b1a02;
  --glow: rgba(255, 176, 70, .45);
  --primary: #faf3ec;
  --primary-fg: #24170f;
  --focus: #7cb6ff;
  --ok: #7fd39a;
  --warn: #ffab98;
  --water: #7ab6ff;
  --map: rgba(255, 255, 255, .06);
  --face: var(--glass);
  --line: var(--rim-low);
  --success: #7fd39a;
  --warning: #f1c56f;
  --danger: #ffab98;
  --wheel: #0f1216;
  --shadow: rgba(0, 0, 0, .45);
}

/* The panel material: a slab of glass lit by one light (see light.ts).
 * Layers, back to front: tinted lens (blur + saturation) → edge thickness glow → specular
 * hotspot where the light falls (::after) → rim brightest on the side facing the light (::before).
 * Shadows fall away from the light: a tight contact shadow and a wide, soft ambient one. */
.tv, .vacuum, .dishwasher, .printer, .network, .tesla, .weather, ha-card.coffee, .fw {
  position: relative;
  isolation: isolate;
  color: var(--fg);
  background: var(--glass);
  -webkit-backdrop-filter: blur(26px) saturate(190%) brightness(1.04);
  backdrop-filter: blur(26px) saturate(190%) brightness(1.04);
  border: 0;
  border-radius: 34px;
  box-shadow:
    inset 0 0 0 1px var(--rim-low),
    inset calc(var(--sx, 0) * 2.5px) calc(var(--sy, 1) * 2.5px) 2px -1px var(--bevel-hi),
    inset calc(var(--sx, 0) * -3px) calc(var(--sy, 1) * -3px) 6px -2px var(--bevel-lo),
    inset 0 0 26px var(--thick),
    calc(var(--sx, 0) * 4px) calc(var(--sy, 1) * 4px + 3px) 8px -2px var(--contact),
    calc(var(--sx, 0) * 16px) calc(var(--sy, 1) * 16px + 12px) 26px -10px var(--contact),
    calc(var(--sx, 0) * 34px) calc(var(--sy, 1) * 34px + 30px) 70px -20px var(--drop);
}
.tv::before, .vacuum::before, .dishwasher::before, .printer::before, .network::before, .tesla::before, .weather::before, ha-card.coffee::before, .fw::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1.6px;
  background: conic-gradient(from calc(var(--ang, 315deg) - 90deg),
    var(--rim-low) 0deg, var(--rim) 62deg, var(--rim) 118deg, var(--rim-low) 175deg,
    transparent 215deg, var(--rim-low) 290deg, var(--rim-soft) 330deg, var(--rim-low) 360deg);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
  z-index: 3;
}
.tv::after, .vacuum::after, .dishwasher::after, .printer::after, .network::after, .tesla::after, .weather::after, ha-card.coffee::after, .fw::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 0;
  background:
    radial-gradient(440px circle at var(--px, 20%) var(--py, -30%), var(--spec) 0%, transparent 60%),
    linear-gradient(180deg, var(--sheen) 0%, transparent 34%);
  mix-blend-mode: normal;
}
.tv > *, .vacuum > *, .dishwasher > *, .printer > *, .network > *, .tesla > *, .weather > *, ha-card.coffee > *, .fw > * { position: relative; z-index: 1; }
.tv > .error, .vacuum > .error, .dishwasher > .error, .printer > .error, .tesla > .error { position: relative; }

/* Product photos stand on a faint glossy floor. They never move. */
.car img, .dishwasher .product {
  -webkit-box-reflect: below 2px linear-gradient(transparent 80%, var(--reflect));
}

/* Wells, chips and segmented groups: glass on glass, lighter and flatter. */
.chip, .program, .app, .modes, .options, .source, .secondary, .segmented {
  box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 1px 0 var(--rim-low);
}
.chip, .program, .app, .source, .secondary { background: var(--well); }
.program, .app, .chip { border-radius: 999px; }
@media (hover: hover) { .program:hover:not(:disabled), .app:hover:not(:disabled), .secondary:hover:not(:disabled) { background: var(--well-hover); } }
.program.selected, .app.selected {
  background: var(--active); color: var(--active-fg);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .55), 0 6px 18px -8px var(--glow);
}
.modes, .options { background: var(--well); border-radius: 999px; }
.options { border-radius: 24px; }
.mode, .option { border-radius: 999px; }
.mode.selected, .option.selected { background: var(--raised); color: var(--fg); box-shadow: inset 0 1px 0 var(--rim-soft), 0 4px 12px -6px var(--drop); }
.source { border-radius: 999px; }

/* Round glass buttons. */
.round, .power, .icon-button {
  border: 0;
  background: var(--well);
  color: var(--fg);
  box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low);
}
@media (hover: hover) { .round:hover:not(:disabled), .power:hover:not(:disabled), .icon-button:hover:not(:disabled) { background: var(--well-hover); } }
.power.active, .power.on {
  background: var(--active); color: var(--active-fg);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .6), 0 8px 22px -8px var(--glow);
}

/* Capsule buttons. */
.primary, .secondary { border-radius: 999px; }
.primary { box-shadow: inset 0 1px 0 rgba(255, 255, 255, .22), 0 10px 22px -12px var(--drop); }

/* Pill sliders: a thick capsule that fills, no thumb. --v is kept in sync by fillRanges(). */
input[type=range] {
  -webkit-appearance: none;
  appearance: none;
  height: var(--h, 30px);
  border-radius: 999px;
  margin: 0;
  cursor: pointer;
  background: linear-gradient(90deg, var(--fill, var(--slider)) 0 var(--v, 0%), var(--track) var(--v, 0%) 100%);
  box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 1px 2px rgba(0, 0, 0, .06);
  accent-color: var(--fg);
}
input[type=range]::-webkit-slider-runnable-track { height: var(--h, 30px); background: transparent; border: 0; }
input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 2px; height: var(--h, 30px); background: transparent; border: 0; box-shadow: none; }
input[type=range]::-moz-range-track { height: var(--h, 30px); background: transparent; border: 0; }
input[type=range]::-moz-range-thumb { width: 0; height: 0; border: 0; background: transparent; }

h2 { letter-spacing: -.022em; }
::selection { background: var(--active); color: var(--active-fg); }

@media (prefers-reduced-motion: no-preference) {
  .round, .power, .icon-button, .chip, .program, .app, .option, .mode, .primary, .secondary {
    transition: background-color .25s cubic-bezier(.2, .8, .2, 1), color .25s, box-shadow .35s cubic-bezier(.2, .8, .2, 1), transform .2s;
  }
  button:active:not(:disabled) { transform: scale(.96); }
}

/* Accessibility settings (System Settings → Accessibility → Display).
 * Reduce transparency: the glass turns frosted-solid, so text never sits on a busy backdrop.
 * Increase contrast: near-solid panels, darker secondary text and a defined edge. */
@media (prefers-reduced-transparency: reduce) {
  .light, .glass.light, .signature.light { --glass: rgba(246, 242, 237, .97); --glass-strong: rgba(250, 247, 243, .98); --well: rgba(20, 26, 36, .05); }
  .dark, .glass.dark, .signature.dark { --glass: rgba(41, 30, 24, .97); --glass-strong: rgba(48, 36, 29, .98); --well: rgba(255, 255, 255, .06); }
  .tv, .vacuum, .dishwasher, .printer, .network, .tesla, .weather, ha-card.coffee { -webkit-backdrop-filter: none; backdrop-filter: none; }
}
@media (prefers-contrast: more) {
  .light, .glass.light, .signature.light { --glass: rgba(255, 255, 255, .95); --glass-strong: #fff; --muted: #2a313b; --rim-low: rgba(18, 22, 29, .38); }
  .dark, .glass.dark, .signature.dark { --glass: rgba(30, 22, 18, .96); --glass-strong: rgba(38, 28, 23, .98); --muted: #ece2d8; --rim-low: rgba(255, 255, 255, .5); }
}
`;var $t="/local/flatwhite-home/photos";function Nt(t){if(t)$t=t.replace(/\/$/,"")}function q(t){return`${$t}/${t}`}var _t=new Map;function ft(t){let e=_t.get(t);if(!e)e=new Promise((n)=>{let s=new Image;s.onload=()=>n(!0),s.onerror=()=>n(!1),s.src=t}),_t.set(t,e);return e}function gt(t,e,n){if(t.dataset.photo===e)return;if(t.dataset.photo=e,t.hidden=!0,n)n.hidden=!1;ft(e).then((s)=>{if(t.dataset.photo!==e)return;if(t.hidden=!s,n)n.hidden=s;if(s)t.src=e})}var Kt={left:0.833,top:1.689,width:98.333,height:90.203},Yt=[["Netflix","Netflix"],["YouTube AdFree","YouTube"],["YouTube","YouTube"],["Prime Video","Prime"],["Disney+","Disney+"],["Apple TV","Apple TV"],["NOW","NOW"],["Live TV","Live TV"]],Jt=new Set(["a","an","and","of","the","in","on","at","to","for","with","by","or"]);function Zt(t){return t.replace(/\.webp$/i,"").replace(/^\d+-/,"").split("-").map((e,n)=>n>0&&Jt.has(e)?e:e.charAt(0).toUpperCase()+e.slice(1)).join(" ")}class at extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};busy=!1;dailyDay="";setVolume=it((t)=>void this.call("volume_set",{volume_level:t/100}));static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(t){if(!t.entity?.startsWith("media_player."))throw Error("Select the TV media player.");this.config={...t},this.build(),this.update()}set hass(t){this.data=t,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}get tv(){return this.data?.states[this.config.entity]}get site(){return(this.config.daily||"").replace(/\/$/,"")}applyAppearance(){let t=this.nodes.card;if(!t)return;let e=this.getAttribute("appearance")==="dark";t.classList.toggle("dark",e),t.classList.toggle("light",!e)}build(){if(this.nodes.card||!this.config.entity)return;let t=i("style");t.textContent=Tt+R;let e=i("article","tv light");this.nodes.card=e;let n=i("header"),s=i("div","titles");this.nodes.name=i("h2"),this.nodes.status=i("p","status"),s.append(this.nodes.name,this.nodes.status),this.nodes.power=i("button","power"),this.nodes.power.type="button",this.nodes.power.append(y("mdi:power")),this.nodes.power.addEventListener("click",()=>void this.togglePower()),n.append(s,this.nodes.power);let r=i("div","set"),d=i("div","frame drawn"),h=i("img","photo");h.alt="",h.hidden=!0;let p=i("div","screen"),m=q("tv.webp");ft(m).then((g)=>{if(!g)return;let f=this.config.screen??Kt;h.src=m,h.hidden=!1,d.classList.remove("drawn"),p.style.left=`${f.left}%`,p.style.top=`${f.top}%`,p.style.width=`${f.width}%`,p.style.height=`${f.height}%`});let a=i("img","art");a.alt="",a.decoding="async",a.addEventListener("error",()=>{a.hidden=!0}),a.addEventListener("load",()=>{a.hidden=!1}),this.nodes.art=a,p.append(a),d.append(h,p),r.append(d),this.nodes.caption=i("a","caption"),this.nodes.caption.href=this.site,this.nodes.caption.target="_blank",this.nodes.caption.rel="noopener",r.append(this.nodes.caption);let o=i("div","controls");this.nodes.mute=i("button","round"),this.nodes.mute.type="button",this.nodes.mute.addEventListener("click",()=>void this.call("volume_mute",{is_volume_muted:!this.tv?.attributes.is_volume_muted}));let c=i("input","volume");c.type="range",c.min="0",c.max="100",c.setAttribute("aria-label","Lautstärke"),c.addEventListener("input",()=>{this.nodes.volumeLabel.textContent=`${c.value}%`,et(c),this.setVolume(Number(c.value))}),c.addEventListener("change",()=>this.setVolume(Number(c.value),!0)),this.nodes.volume=c,this.nodes.volumeLabel=i("span","volume-label"),this.nodes.play=i("button","round"),this.nodes.play.type="button",this.nodes.play.addEventListener("click",()=>void this.call("media_play_pause")),o.append(this.nodes.mute,c,this.nodes.volumeLabel,this.nodes.play);let l=i("select","source");l.setAttribute("aria-label","Quelle"),l.addEventListener("change",()=>{if(l.value)this.call("select_source",{source:l.value})}),this.nodes.source=l,this.nodes.apps=i("div","apps"),this.nodes.error=i("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,e.append(n,r,o,this.nodes.apps,l,this.nodes.error),this.root.replaceChildren(t,e),this.applyAppearance(),this.loadDaily()}async loadDaily(){let t=new Date().toISOString().slice(0,10);if(t===this.dailyDay)return;if(!this.site){this.nodes.caption.hidden=!0,this.nodes.art.hidden=!0,this.dailyDay=t;return}this.dailyDay=t,this.nodes.art.src=`${this.site}/latest.webp?d=${t}`,this.nodes.caption.textContent="Two of a Kind";try{let n=await(await fetch(`${this.site}/history.json?d=${t}`,{cache:"no-store"})).json(),s=n[n.length-1];if(s?.file)this.nodes.caption.textContent=`Two of a Kind · ${Zt(s.file)}`}catch{}}async call(t,e={}){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{await this.data.callService("media_player",t,{entity_id:this.config.entity,...e})}catch(n){let s=`The TV didn't respond: ${n?.message||"try again"}`;this.setError(s),U(this,s)}finally{this.busy=!1,this.update()}}togglePower(){return this.call(this.tv?.state==="off"||this.tv?.state==="unavailable"?"turn_on":"turn_off")}setError(t){if(!this.nodes.error)return;this.nodes.error.textContent=t,this.nodes.error.hidden=!t}update(){if(!this.nodes.card||!this.data)return;this.loadDaily();let t=this.nodes,e=this.tv,n=e?.state??"unavailable",s=n!=="off"&&n!=="unavailable"&&n!=="standby",r=e?.attributes??{};t.name.textContent=this.config.name||"TV";let d=r.media_title||r.app_name||r.source;t.status.textContent=s?["An",d].filter(Boolean).join(" · "):n==="unavailable"?"Nicht erreichbar":"Aus",t.card.classList.toggle("on",s),t.power.classList.toggle("active",s),t.power.setAttribute("aria-label",s?"Fernseher aus":"Fernseher an"),t.power.setAttribute("aria-pressed",String(s)),t.power.disabled=this.busy||!S(this.data)||n==="unavailable";let h=Math.round(Number(r.volume_level??0)*100),p=t.volume,m=this.root.activeElement===p||p.matches(":active");if(!m)p.value=String(h);t.volumeLabel.textContent=`${m?p.value:h}%`,p.disabled=!s||!S(this.data);let a=!!r.is_volume_muted;t.mute.replaceChildren(y(a?"mdi:volume-off":"mdi:volume-high")),t.mute.setAttribute("aria-label",a?"Ton an":"Stumm"),t.mute.disabled=!s||this.busy;let o=n==="playing";t.play.replaceChildren(y(o?"mdi:pause":"mdi:play")),t.play.setAttribute("aria-label",o?"Pause":"Abspielen"),t.play.disabled=!s||this.busy;let c=r.source_list??[],l=t.source,g=c.join("|");if(l.dataset.sig!==g){l.dataset.sig=g;let b=i("option","","Weitere Quellen");b.value="",b.disabled=!0,l.replaceChildren(b,...c.map((M)=>{let k=i("option","",M);return k.value=M,k}))}l.hidden=!c.length;let f=Yt.filter(([b])=>c.includes(b)),x=new Set,w=f.filter(([,b])=>x.has(b)?!1:(x.add(b),!0)),u=w.map(([b])=>b).join("|");if(t.apps.dataset.sig!==u)t.apps.dataset.sig=u,t.apps.replaceChildren(...w.map(([b,M])=>{let k=i("button","app",M);return k.type="button",k.dataset.source=b,k.addEventListener("click",()=>void this.call("select_source",{source:b})),k}));for(let b of t.apps.querySelectorAll(".app"))b.classList.toggle("selected",b.dataset.source===r.source),b.disabled=!s||this.busy;t.apps.hidden=!w.length,ht(this.root),l.value=r.source&&c.includes(r.source)&&!w.some(([b])=>b===r.source)?r.source:"",l.disabled=!s||this.busy}}var zt=`:host { display: block; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Segoe UI", sans-serif; -webkit-font-smoothing: antialiased; }
* { box-sizing: border-box; }
button, input, select { font: inherit; color: inherit; }
button { cursor: pointer; }
button:disabled, input:disabled { cursor: default; opacity: .42; }
ha-icon { --mdc-icon-size: 22px; }
button:focus-visible, input:focus-visible, select:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
[hidden] { display: none !important; }

/* ---------- Page and backdrop ---------- */
.home {
  position: relative;
  isolation: isolate;
  min-height: calc(100dvh - 56px);
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 28px;
  padding: 28px 32px 28px 22px;
  color: var(--fg);
  --ha-card-border-width: 0;
}
.backdrop { position: absolute; inset: 0; z-index: -1; background: #8d8a86; }
.backdrop-view { position: sticky; top: 0; height: min(100dvh, 100%); overflow: hidden; }
.backdrop-view > * { position: absolute; inset: 0; opacity: 0; }
.home.bd-sky .bd-sky-layer, .home.bd-stone .bd-stone-layer, .home.bd-coffee .bd-coffee-layer { opacity: 1; }
.bd-sky-layer {
  background:
    radial-gradient(58% 64% at 12% 14%, var(--c1) 0%, transparent 70%),
    radial-gradient(52% 60% at 88% 10%, var(--c2) 0%, transparent 70%),
    radial-gradient(64% 70% at 84% 92%, var(--c3) 0%, transparent 72%),
    radial-gradient(56% 60% at 8% 96%, var(--c4) 0%, transparent 70%),
    var(--c0);
}
.bd-stone-layer { background: radial-gradient(90% 70% at 30% 0%, #f4f1ec 0%, transparent 60%), radial-gradient(80% 80% at 100% 100%, #a39d94 0%, transparent 70%), linear-gradient(160deg, #dcd7cf, #b9b3aa); }
.dark .bd-stone-layer { background: radial-gradient(90% 70% at 30% 0%, #4d443d 0%, transparent 60%), radial-gradient(80% 80% at 100% 100%, #110d0b 0%, transparent 70%), linear-gradient(160deg, #2e2824, #191512); }
/* Coffee: latte by day, espresso with a crema glow by night. */
.bd-coffee-layer { background: radial-gradient(75% 60% at 18% 0%, #fbf1e4 0%, transparent 62%), radial-gradient(60% 55% at 92% 100%, #b98a62 0%, transparent 70%), linear-gradient(165deg, #e6d3bc, #c9a585); }
.dark .bd-coffee-layer { background: radial-gradient(70% 55% at 20% 0%, rgba(201, 142, 84, .42) 0%, transparent 62%), radial-gradient(65% 60% at 95% 100%, #4a2a1b 0%, transparent 70%), radial-gradient(50% 45% at 70% 35%, rgba(120, 70, 40, .35) 0%, transparent 70%), linear-gradient(165deg, #2d1e16, #130c08); }
.scrim { opacity: 1 !important; background: linear-gradient(180deg, rgba(250, 248, 244, .34) 0%, rgba(250, 248, 244, .08) 34%, rgba(250, 248, 244, 0) 100%); }
.dark .scrim { background: linear-gradient(180deg, rgba(14, 9, 6, .5) 0%, rgba(14, 9, 6, .28) 40%, rgba(14, 9, 6, .38) 100%); }

/* ---------- Shared glass for shell elements (same recipe as glass.css) ---------- */
.rail, .dock, .media-card, .rooms-card, .light-tile, .glance, .empty-room, .weather-compact {
  position: relative;
  isolation: isolate;
  background: var(--glass);
  -webkit-backdrop-filter: blur(26px) saturate(190%) brightness(1.04);
  backdrop-filter: blur(26px) saturate(190%) brightness(1.04);
  border: 0;
  box-shadow:
    inset 0 0 0 1px var(--rim-low),
    inset calc(var(--sx, 0) * 2.5px) calc(var(--sy, 1) * 2.5px) 2px -1px var(--bevel-hi),
    inset calc(var(--sx, 0) * -3px) calc(var(--sy, 1) * -3px) 6px -2px var(--bevel-lo),
    inset 0 0 26px var(--thick),
    calc(var(--sx, 0) * 4px) calc(var(--sy, 1) * 4px + 3px) 8px -2px var(--contact),
    calc(var(--sx, 0) * 16px) calc(var(--sy, 1) * 16px + 12px) 26px -10px var(--contact),
    calc(var(--sx, 0) * 34px) calc(var(--sy, 1) * 34px + 30px) 70px -20px var(--drop);
}
.rail::before, .dock::before, .media-card::before, .rooms-card::before, .light-tile::before, .glance::before, .empty-room::before, .weather-compact::before {
  content: ''; position: absolute; inset: 0; border-radius: inherit; padding: 1.6px; pointer-events: none; z-index: 3;
  background: conic-gradient(from calc(var(--ang, 315deg) - 90deg),
    var(--rim-low) 0deg, var(--rim) 62deg, var(--rim) 118deg, var(--rim-low) 175deg,
    transparent 215deg, var(--rim-low) 290deg, var(--rim-soft) 330deg, var(--rim-low) 360deg);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude;
}
.rail::after, .dock::after, .media-card::after, .rooms-card::after, .light-tile::after, .glance::after, .empty-room::after, .weather-compact::after {
  content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 0;
  background: radial-gradient(360px circle at var(--px, 20%) var(--py, -30%), var(--spec) 0%, transparent 60%), linear-gradient(180deg, var(--sheen) 0%, transparent 34%);
  mix-blend-mode: normal;
}
.rail > *, .dock > *, .media-card > *, .rooms-card > *, .light-tile > *, .glance > *, .empty-room > *, .weather-compact > * { position: relative; z-index: 1; }

/* Depth: panels are slabs that lean toward the pointer and sink when pressed. */
.tiltable { transform: translateZ(0) scale(var(--press, 1)); }
.tiltable.pressed { --press: .978; }
.dock, .rail { box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 0 22px var(--thick), calc(var(--sx, 0) * 4px) calc(var(--sy, 1) * 4px + 3px) 8px -2px var(--contact), calc(var(--sx, 0) * 30px) calc(var(--sy, 1) * 30px + 26px) 60px -16px var(--drop); }

/* ---------- Rail (appearance + backdrop) ---------- */
.rail { position: sticky; top: 24px; align-self: start; display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 9px; border-radius: 999px; }
.rail-divider { width: 22px; height: 1px; background: var(--rim-low); margin: 2px 0; }
.theme-button {
  width: 44px; height: 44px; border-radius: 50%; border: 0; display: grid; place-items: center;
  background: var(--well); box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low);
}
@media (hover: hover) { .theme-button:hover { background: var(--well-hover); } }
.swatch {
  width: 34px; height: 34px; border-radius: 50%; border: 0; padding: 0; background-size: cover; background-position: center;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .45), 0 2px 6px rgba(0, 0, 0, .18);
}
.swatch.selected { box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .5), 0 0 0 2.5px var(--glass-strong), 0 0 0 4.5px var(--fg); }
.swatch-sky { background: radial-gradient(70% 70% at 20% 20%, #9be7ff, transparent 70%), radial-gradient(70% 70% at 90% 90%, #ff8fb1, transparent 70%), #7b5cff; }
.swatch-stone { background: linear-gradient(160deg, #e7e3dc, #a8a299); }
.dark .swatch-stone { background: linear-gradient(160deg, #5a514a, #1f1a16); }
.swatch-coffee { background: radial-gradient(70% 70% at 30% 20%, #fbf1e4, transparent 70%), linear-gradient(160deg, #d8bfa2, #a87d58); }
.dark .swatch-coffee { background: radial-gradient(70% 70% at 30% 20%, rgba(214, 156, 96, .8), transparent 70%), linear-gradient(160deg, #4a2f20, #160d09); }

/* ---------- Main and header ---------- */
main { min-width: 0; width: 100%; max-width: 1480px; display: flex; flex-direction: column; container-type: inline-size; }
.page-header { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin: 4px 4px 26px; }
.date { font-size: 15px; font-weight: 600; color: var(--muted); margin-bottom: 6px; }
h1 { font-size: 40px; font-weight: 700; letter-spacing: -.035em; line-height: 1.05; margin: 0; text-wrap: balance; }
.summary { color: var(--muted); font-size: 15px; margin-top: 8px; }
.header-right { display: flex; align-items: flex-end; gap: 14px; }
.clock { font-size: 64px; line-height: .9; font-weight: 300; letter-spacing: -.045em; font-variant-numeric: tabular-nums; margin-right: 4px; }
.weather-compact {
  display: grid; grid-template-columns: auto auto; align-items: center; gap: 0 8px; text-align: left;
  padding: 10px 16px 10px 12px; border-radius: 22px; color: var(--fg);
}
@media (hover: hover) { .weather-compact:hover:not(:disabled) { background: var(--glass-strong); } }
.weather-compact ha-icon { --mdc-icon-size: 26px; color: var(--active); filter: drop-shadow(0 2px 6px var(--glow)); }
.weather-temperature { font-size: 22px; font-weight: 600; letter-spacing: -.03em; white-space: nowrap; font-variant-numeric: tabular-nums; }
.weather-description { grid-column: 1 / -1; color: var(--muted); font-size: 12px; margin-top: 2px; white-space: nowrap; }

/* ---------- Bento ---------- */
.bento { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 20px; align-items: stretch; }
.bento > * { grid-column: span 4; min-width: 0; }
.bento > .lights-section, .bento > .glances, .bento > .empty-room { grid-column: 1 / -1; }
flatwhite-coffee-card, .media-card { min-height: 380px; }
/* Overview composition: weather wide beside the rooms; listening, coffee and TV; lights; dishwasher, car, vacuum. */
.bento > flatwhite-weather-card { order: 1; grid-column: span 8; }
.bento > .rooms-card { order: 2; }
.bento > .media-card { order: 3; } .bento > flatwhite-coffee-card { order: 4; } .bento > flatwhite-tv-card { order: 5; }
.bento > .lights-section { order: 6; }
.bento > flatwhite-dishwasher-card { order: 7; } .bento > flatwhite-tesla-card { order: 8; } .bento > flatwhite-vacuum-card { order: 9; }
.bento > .glances { order: 10; }
/* Eigene Karten: [Musik | Energie] · Lichter · [Roborock | Katzen] · [TV | Heizung | Rollläden] */
.bento > .media-card { order: 3; } .bento > flatwhite-energy-card { order: 3; }
.bento > flatwhite-roborock-card { order: 7; } .bento > flatwhite-pets-card { order: 7; }
.bento > flatwhite-tv-card, .bento > flatwhite-climate-card, .bento > flatwhite-covers-card { order: 9; }
@container (min-width: 1061px) {
  .bento:not(.room-page) > flatwhite-energy-card, .bento:not(.room-page) > flatwhite-roborock-card { grid-column: span 8; }
}
/* The printer is a fourth appliance. With four, the appliance row is four across on a wide screen and
 * two-by-two otherwise (dishwasher + car, vacuum + printer), so no card is ever left alone on a row. */
.bento > flatwhite-printer-card { order: 9; }
.bento:not(.room-page):has(> flatwhite-printer-card) > :is(flatwhite-dishwasher-card, flatwhite-tesla-card, flatwhite-vacuum-card, flatwhite-printer-card) { grid-column: span 6; }
@container (min-width: 1360px) { .bento:not(.room-page):has(> flatwhite-printer-card) > :is(flatwhite-dishwasher-card, flatwhite-tesla-card, flatwhite-vacuum-card, flatwhite-printer-card) { grid-column: span 3; } }
.bento.room-page > flatwhite-printer-card { grid-column: span 6; }
/* Network: beside the lights on the overview, spanning from the Lights heading to the bottom of the tiles
 * (the tiles stretch to meet it); a full-width strip when the overview drops to two columns. */
.bento > flatwhite-network-card { order: 6; }
.bento:not(.room-page):has(> flatwhite-network-card) > .lights-section { grid-column: span 8; display: flex; flex-direction: column; }
.bento:not(.room-page):has(> flatwhite-network-card) > .lights-section > .lights-grid { flex: 1; grid-auto-rows: 1fr; }
@container (max-width: 1060px) {
  .bento:not(.room-page):has(> flatwhite-network-card) > .lights-section { grid-column: 1 / -1; }
  .bento:not(.room-page) > flatwhite-network-card { grid-column: 1 / -1; }
}
.bento.room-page > * { grid-column: span 6; }
.bento.room-page > .lights-section, .bento.room-page > .glances, .bento.room-page > .empty-room, .bento.room-page > :only-child { grid-column: 1 / -1; }
.bento.room-page > .lights-section { order: 9; }

/* ---------- Listening ---------- */
.media-card { border-radius: 34px; padding: 24px; display: flex; flex-direction: column; min-width: 0; }
.media-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
h2 { font-size: 20px; letter-spacing: -.022em; font-weight: 650; margin: 0; }
/* legacy select kept for reference */
.media-selector {
  max-width: 170px; border: 0; color: var(--fg); background: var(--well); font-size: 13px; font-weight: 600;
  padding: 8px 12px; border-radius: 999px; text-overflow: ellipsis; box-shadow: inset 0 0 0 1px var(--rim-low);
}
.media-selector option { background: #fff; color: #12161d; }
.media-display { display: flex; align-items: center; gap: 18px; margin: 26px 0 20px; min-width: 0; }
.album { flex: 0 0 96px; height: 96px; display: grid; place-items: center; background: var(--well); border-radius: 22px; overflow: hidden; box-shadow: 0 14px 28px -14px var(--drop), inset 0 0 0 1px var(--rim-low); }
.album img { width: 100%; height: 100%; object-fit: cover; }
.album-fallback { color: var(--muted); display: grid; place-items: center; }
.album-fallback ha-icon { --mdc-icon-size: 38px; }
.track { min-width: 0; }
.track-title { font-size: 21px; letter-spacing: -.025em; font-weight: 650; line-height: 1.22; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.track-artist { color: var(--muted); font-size: 14px; margin-top: 6px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.transport { display: flex; align-items: center; justify-content: center; gap: 22px; margin: auto 0 18px; }
.transport .icon-button { width: 48px; height: 48px; border-radius: 50%; border: 0; background: transparent; display: grid; place-items: center; }
@media (hover: hover) { .transport .icon-button:hover:not(:disabled) { background: var(--well); } }
.transport ha-icon { --mdc-icon-size: 28px; }
.play-button {
  width: 64px; height: 64px; border-radius: 50%; border: 0; display: grid; place-items: center;
  background: var(--raised); color: var(--fg);
  box-shadow: inset 0 1px 0 var(--rim), inset 0 0 0 1px var(--rim-low), 0 12px 26px -12px var(--drop);
}
.play-button ha-icon { --mdc-icon-size: 30px; }
.volume { display: flex; align-items: center; gap: 12px; color: var(--muted); }
.volume input { flex: 1; min-width: 0; --h: 10px; }
.volume-value { font-size: 12px; font-weight: 600; min-width: 34px; text-align: right; font-variant-numeric: tabular-nums; }
.open-player { align-self: center; margin-top: 14px; font-size: 12px; font-weight: 600; border: 0; background: none; color: var(--muted); padding: 6px 10px; border-radius: 999px; }
@media (hover: hover) { .open-player:hover { background: var(--well); color: var(--fg); } }

/* ---------- Lights ---------- */
.lights-section { margin-top: 6px; }
.section-heading { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; margin: 0 6px 14px; }
.section-heading h2 { font-size: 22px; }
.section-heading > span { font-size: 14px; font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; }
.lights-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(176px, 1fr)); gap: 16px; }
.light-tile { border-radius: 30px; padding: 16px; min-height: 172px; display: flex; flex-direction: column; overflow: hidden; }
.tile-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; margin-bottom: 14px; }
.power-toggle {
  width: 50px; height: 50px; border-radius: 50%; border: 0; display: grid; place-items: center; color: var(--fg);
  background: var(--well); box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low);
}
.power-toggle ha-icon { --mdc-icon-size: 24px; }
@media (hover: hover) { .power-toggle:hover:not(:disabled) { background: var(--well-hover); } }
.device-state { font-size: 13px; font-weight: 600; color: var(--muted); padding-top: 6px; font-variant-numeric: tabular-nums; }
.device-name { color: var(--fg); font-size: 16px; line-height: 1.22; font-weight: 650; letter-spacing: -.018em; text-align: left; border: 0; background: transparent; padding: 0; }
@media (hover: hover) { .device-name:hover { text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; } }
.brightness { display: flex; align-items: center; margin-top: auto; padding-top: 14px; min-width: 0; }
.brightness input { width: 100%; min-width: 0; --fill: var(--track); }
.level { display: none; }
.plug-caption { font-size: 12px; color: var(--muted); padding-top: 14px; margin-top: auto; }
.light-tile.on { background: linear-gradient(165deg, rgba(255, 200, 120, .5) 0%, rgba(255, 200, 120, .12) 58%, transparent 100%), var(--glass-strong); }
.dark .light-tile.on { background: linear-gradient(165deg, rgba(255, 178, 80, .34) 0%, rgba(255, 178, 80, .08) 58%, transparent 100%), var(--glass-strong); }
.light-tile.on .power-toggle { background: var(--active); color: var(--active-fg); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .6), 0 0 0 1px rgba(255, 255, 255, .2), 0 10px 26px -6px var(--glow); }
.light-tile.on .brightness input { --fill: var(--active); }
.light-tile.on {
  box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 0 22px var(--thick),
    calc(var(--sx, 0) * 3px) calc(var(--sy, 1) * 3px + 2px) 6px -2px var(--contact),
    0 22px 60px -16px var(--glow), 0 6px 22px -10px var(--glow);
}
.light-tile.on::after {
  background: radial-gradient(160px circle at 41px 41px, rgba(255, 196, 110, .9), transparent 70%), radial-gradient(360px circle at var(--px, 20%) var(--py, -30%), var(--spec) 0%, transparent 60%);
}
.light-tile.on .device-state { color: var(--fg); }

/* ---------- Glances, empty, errors ---------- */
.glances { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; }
.glance { display: flex; align-items: center; gap: 12px; text-align: left; color: var(--fg); padding: 16px 18px; border-radius: 26px; min-width: 0; }
.glance-icon { color: var(--muted); }
.glance-name { font-size: 12px; color: var(--muted); display: block; }
.glance-state { font-size: 15px; font-weight: 650; margin-top: 3px; }
.glance-detail { margin-left: auto; font-size: 12px; color: var(--muted); max-width: 35%; overflow-wrap: anywhere; }
.empty-room { padding: 72px 20px; text-align: center; color: var(--muted); border-radius: 34px; }
.empty-room ha-icon { --mdc-icon-size: 44px; margin-bottom: 16px; }
.empty-room h2 { color: var(--fg); }
.empty-room p { font-size: 15px; }
.service-error { margin-top: 18px; padding: 14px 18px; border-radius: 20px; background: #a3321f; color: #fff; font-size: 14px; font-weight: 600; }

/* ---------- Room dock ---------- */
.dock {
  position: sticky; bottom: 28px; z-index: 5; align-self: center; margin-top: 30px;
  display: flex; gap: 4px; padding: 6px; border-radius: 999px; max-width: 100%; overflow-x: auto; scrollbar-width: none;
}
/* Short pages (a room with one or two cards): the page column fills the screen and the dock sits at its foot,
 * so it stays at the bottom everywhere instead of riding up under the last card. */
main { align-self: stretch; }
main > .dock { margin-top: auto; }
main > :has(+ .dock) { margin-bottom: 30px; }
/* The dock floats over scrolling content: denser frost so cards passing underneath don't show as dark patches behind the names. */
.dock { background: var(--glass-strong); -webkit-backdrop-filter: blur(40px) saturate(160%); backdrop-filter: blur(40px) saturate(160%); }
.dock::-webkit-scrollbar { display: none; }
.nav-item {
  -webkit-appearance: none; appearance: none; box-shadow: none; -webkit-tap-highlight-color: transparent;
  flex-shrink: 0; border: 0; background: transparent; color: var(--fg); min-height: 44px; padding: 0 18px;
  border-radius: 999px; display: inline-flex; align-items: center; gap: 7px; font-size: 14px; font-weight: 600; letter-spacing: -.01em; white-space: nowrap;
}
@media (hover: hover) { .nav-item:hover:not(.active) { background: var(--well); } }
.nav-item.active { background: transparent; }
.dock > .dock-pill {
  position: absolute; z-index: 0; top: 6px; height: 44px; left: 0; width: 0; border-radius: 999px; pointer-events: none;
  background: var(--raised);
  box-shadow: inset 0 1px 0 var(--rim), inset 0 0 0 1px var(--rim-low), inset 0 -6px 12px -8px rgba(255, 255, 255, .5), 0 8px 18px -8px var(--drop), 0 1px 3px var(--contact);
}
.dock > .nav-item { z-index: 1; }
.room-count {
  min-width: 18px; height: 18px; border-radius: 999px; padding: 0 5px; display: inline-grid; place-items: center;
  font-size: 11px; font-weight: 700; background: var(--active); color: var(--active-fg); font-variant-numeric: tabular-nums;
}
.room-count:empty { display: none; }

/* ---------- Responsive (by available width, not device) ---------- */
@container (max-width: 1060px) {
  .bento > * { grid-column: span 6; }
  .bento > flatwhite-weather-card { grid-column: 1 / -1; }
  .clock { font-size: 52px; }
}
@container (max-width: 680px) {
  .bento.bento > *, .bento.room-page > * { grid-column: 1 / -1; }
  h1 { font-size: 30px; }
  .clock { display: none; }
  .page-header { flex-wrap: wrap; align-items: flex-start; }
}
@media (max-width: 760px) {
  .home { grid-template-columns: minmax(0, 1fr); padding: 16px 14px; gap: 12px; }
  .rail { position: static; flex-direction: row; justify-self: end; padding: 6px; }
  .rail-divider { width: 1px; height: 22px; margin: 0 2px; }
  .theme-button { width: 38px; height: 38px; }
  .swatch { width: 30px; height: 30px; }
  .lights-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .dock { bottom: 16px; }
}

@media (prefers-reduced-motion: no-preference) {
  .backdrop-view > * { transition: opacity .9s cubic-bezier(.2, .8, .2, 1); }
  .tiltable { transition: transform .65s cubic-bezier(.16, 1, .3, 1), background .45s cubic-bezier(.2, .8, .2, 1), box-shadow .6s cubic-bezier(.16, 1, .3, 1); }
  .tiltable.pressed { transition-duration: .12s; }
  .power-toggle, .nav-item, .theme-button, .swatch, .weather-compact, .open-player, .transport .icon-button, .play-button {
    transition: background-color .25s cubic-bezier(.2, .8, .2, 1), color .25s, box-shadow .35s cubic-bezier(.2, .8, .2, 1), transform .2s;
  }
  button:active:not(:disabled) { transform: scale(.95); }
}

/* ---------- Speaker picker and now-playing glow ---------- */
.media-card { overflow: hidden; }
.media-card > .media-glow {
  position: absolute; inset: -20%; width: 140%; height: 140%; object-fit: cover; z-index: 0; pointer-events: none;
  /* A tint from the cover, never a wash: brightened, and fading out down the card so the glass keeps its colour. */
  filter: blur(54px) saturate(1.8) brightness(1.45); opacity: .32;
  -webkit-mask-image: linear-gradient(180deg, #000 0%, rgba(0, 0, 0, .5) 40%, transparent 72%); mask-image: linear-gradient(180deg, #000 0%, rgba(0, 0, 0, .5) 40%, transparent 72%);
}
.dark .media-card > .media-glow { filter: blur(54px) saturate(1.6) brightness(1); opacity: .3; }
@media (prefers-reduced-motion: no-preference) { .media-card > .media-glow { transition: opacity .6s ease; } }
.speakers { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 4px; padding: 4px; margin-top: 16px; border-radius: 22px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.speaker {
  -webkit-appearance: none; appearance: none; border: 0; background: transparent; color: var(--muted);
  display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 10px 6px 8px; border-radius: 18px; min-width: 0; font-size: 12px; font-weight: 600;
}
.speaker-photo { height: 40px; width: 56px; object-fit: contain; flex: none; filter: drop-shadow(0 4px 5px rgba(0, 0, 0, .24)); }
.speaker-name { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
@media (hover: hover) { .speaker:hover:not(.selected) { background: var(--well-hover); } }
.speaker.selected { background: var(--raised); color: var(--fg); box-shadow: inset 0 1px 0 var(--rim), 0 6px 16px -8px var(--drop); }
.speaker.playing .speaker-name::after { content: ''; display: inline-block; width: 6px; height: 6px; margin-left: 6px; border-radius: 50%; background: var(--active); vertical-align: middle; box-shadow: 0 0 8px var(--glow); }
.media-display { margin: 20px 0 18px; }

/* ---------- Live activities ---------- */
.activities { display: flex; gap: 10px; margin: -8px 0 24px; overflow-x: auto; padding: 4px 4px 12px; scrollbar-width: none; }
.activities::-webkit-scrollbar { display: none; }
.activity {
  position: relative; isolation: isolate; flex: none; display: flex; align-items: center; gap: 4px; padding: 6px; border-radius: 999px;
  background: var(--glass); -webkit-backdrop-filter: blur(26px) saturate(190%); backdrop-filter: blur(26px) saturate(190%);
  box-shadow: inset 0 0 0 1px var(--rim-low), inset 0 1px 0 var(--rim-soft), 0 2px 4px -1px var(--contact), 0 14px 30px -14px var(--drop);
}
.activity-main { -webkit-appearance: none; appearance: none; border: 0; background: none; display: flex; align-items: center; gap: 12px; padding: 0 12px 0 0; text-align: left; max-width: 280px; }
.activity-icon { width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; flex: none; color: #fff; background: var(--tone); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .45), 0 6px 16px -6px var(--tone); }
.activity-icon ha-icon { --mdc-icon-size: 24px; }
.activity-icon.art { background: var(--well); overflow: hidden; }
.activity-icon.art img { width: 100%; height: 100%; object-fit: cover; }
.activity-text { display: grid; min-width: 0; }
.activity-title { font-size: 15px; font-weight: 650; letter-spacing: -.015em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums; }
.activity-detail { font-size: 12.5px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.activity-control { -webkit-appearance: none; appearance: none; width: 42px; height: 42px; border-radius: 50%; border: 0; display: grid; place-items: center; background: var(--well); color: var(--fg); box-shadow: inset 0 0 0 1px var(--rim-low); margin-right: 2px; }
@media (hover: hover) { .activity-control:hover { background: var(--well-hover); } }
.tone-amber { --tone: #ff9f0a; } .tone-blue { --tone: #0a84ff; } .tone-teal { --tone: #30b0c7; } .tone-green { --tone: #30d158; }
.tone-red { --tone: #ff453a; } .tone-indigo { --tone: #5e5ce6; } .tone-crema { --tone: #b9814a; } .tone-media { --tone: rgba(0, 0, 0, .3); }

/* ---------- Rooms overview ---------- */
.rooms-card { border-radius: 34px; padding: 22px 16px 14px 22px; display: flex; flex-direction: column; min-width: 0; }
.rooms-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; padding-right: 8px; margin-bottom: 8px; }
.rooms-summary { font-size: 13px; font-weight: 600; color: var(--muted); }
.rooms-list { display: grid; align-content: start; flex: 1; overflow-y: auto; scrollbar-width: none; margin-right: -6px; padding-right: 6px; }
.rooms-list::-webkit-scrollbar { display: none; }
.room-row { display: flex; align-items: center; gap: 8px; padding: 5px 0; }
.room-row + .room-row { border-top: 1px solid var(--rim-low); }
.room-open { -webkit-appearance: none; appearance: none; flex: 1; min-width: 0; border: 0; background: none; display: flex; align-items: center; gap: 12px; padding: 4px 6px 4px 0; text-align: left; border-radius: 14px; }
@media (hover: hover) { .room-open:hover .room-name { text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; } }
.room-icon {
  width: 34px; height: 34px; flex: none; border-radius: 11px; display: grid; place-items: center; color: #fff;
  background: linear-gradient(160deg, color-mix(in srgb, var(--room) 82%, #fff), var(--room));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .45), 0 4px 10px -4px var(--room);
}
.room-icon ha-icon { --mdc-icon-size: 19px; }
.room-row:not(.lit):not(.busy) .room-icon { filter: saturate(.35) brightness(1.05); opacity: .8; }
.room-text { display: grid; min-width: 0; }
.room-name { font-size: 15px; font-weight: 650; letter-spacing: -.015em; }
.room-detail { font-size: 12.5px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.room-lights {
  min-width: 26px; height: 22px; padding: 0 7px; border-radius: 999px; display: inline-grid; place-items: center; flex: none;
  font-size: 12px; font-weight: 700; color: var(--active-fg); background: var(--active); box-shadow: 0 4px 12px -4px var(--glow); font-variant-numeric: tabular-nums;
}
.room-toggle {
  -webkit-appearance: none; appearance: none; width: 36px; height: 36px; flex: none; border-radius: 50%; border: 0; display: grid; place-items: center;
  color: var(--muted); background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low);
}
.room-toggle ha-icon { --mdc-icon-size: 19px; }
@media (hover: hover) { .room-toggle:hover:not(:disabled) { background: var(--well-hover); color: var(--fg); } }
.room-toggle.on { color: var(--active-fg); background: var(--active); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .55), 0 6px 16px -6px var(--glow); }

.speaker-glyph { height: 40px; display: grid; place-items: center; color: var(--muted); }
.speaker-glyph ha-icon { --mdc-icon-size: 30px; }
.speaker-photo[hidden], .speaker-glyph[hidden] { display: none; }

/* Rooms sits beside the weather: let the weather set the row's height and scroll the room list inside it. */
.bento > .rooms-card { height: 0; min-height: 100%; }
.rooms-list { min-height: 0; }
@container (max-width: 680px) { .bento > .rooms-card { height: auto; min-height: 0; } }

@media (prefers-reduced-transparency: reduce) {
  .rail, .dock, .media-card, .rooms-card, .light-tile, .glance, .empty-room, .weather-compact, .activity { -webkit-backdrop-filter: none; backdrop-filter: none; }
}

/* Lensed glass (Chromium; see lens.ts): the backdrop is bent at the rim, so the material can be
 * clearer than the frosted fallback and still read as a solid slab. */
/* Same density as the frosted fallback: cards scrolling underneath must never read as shapes behind the names. */
.dock.lensed { background: var(--glass-strong); }

/* ---------- Polish pass ---------- */
/* Lights fill whole rows (8 lights → 4 + 4, never 6 + an orphan 2). Narrow screens keep their own columns. */
@container (min-width: 900px) { .lights-grid { grid-template-columns: repeat(var(--cols, 6), minmax(0, 1fr)); } }
/* An off light's empty track reads as a disabled bar; keep it, but quieter. */
.light-tile:not(.on) .brightness { opacity: .5; }
/* Every card title the same size as the appliance cards. */
.media-card h2 { font-size: 22px; letter-spacing: -.02em; }
/* Listening: the track sits in the middle of the space instead of leaving a hole above the controls. */
.media-display { margin: auto 0; }
.album { flex-basis: 112px; height: 112px; border-radius: 24px; }
.transport { margin: 0 0 18px; }
/* The live strip fades out at the edge instead of chopping a capsule in half. */
.activities { -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 56px), transparent); mask-image: linear-gradient(90deg, #000 calc(100% - 56px), transparent); padding-right: 56px; }
.room-count { font-size: 12px; }

.spotify-devices { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
.spotify-devices[hidden] { display: none; }
.spotify-devices .device { -webkit-appearance: none; appearance: none; border: 0; display: inline-flex; align-items: center; gap: 5px; padding: 6px 11px 6px 8px; border-radius: 999px; font-size: 12px; font-weight: 600; color: var(--fg); background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); cursor: pointer; }
.spotify-devices .device ha-icon { --mdc-icon-size: 15px; }
.spotify-devices .device.selected { background: var(--active); color: var(--active-fg); box-shadow: inset 0 1px 0 rgba(255,255,255,.55), 0 6px 16px -8px var(--glow); }
`;class bt{host;panels=[];rects=new Map;light={x:0,y:0};target={x:0,y:0};raf=0;dirty=!0;pointerInside=!1;release;canHover=matchMedia("(hover: hover) and (pointer: fine)").matches;still=matchMedia("(prefers-reduced-motion: reduce)").matches;constructor(t){this.host=t;let e=this.restPoint();this.light={...e},this.target={...e},t.addEventListener("pointermove",this.onMove,{passive:!0}),t.addEventListener("pointerleave",this.onLeave,{passive:!0}),t.addEventListener("pointerdown",this.onDown,{passive:!0}),document.addEventListener("scroll",this.invalidate,{passive:!0,capture:!0}),window.addEventListener("resize",this.invalidate,{passive:!0})}destroy(){cancelAnimationFrame(this.raf),this.host.removeEventListener("pointermove",this.onMove),this.host.removeEventListener("pointerleave",this.onLeave),this.host.removeEventListener("pointerdown",this.onDown),document.removeEventListener("scroll",this.invalidate,{capture:!0}),window.removeEventListener("resize",this.invalidate)}setPanels(t){this.panels=t,this.invalidate()}rest(){if(this.release)return;if(this.canHover&&this.pointerInside)return;this.target=this.restPoint(),this.kick()}restPoint(){let t=new Date,e=Math.max(0,Math.min(1,(t.getHours()+t.getMinutes()/60-7)/13));return{x:innerWidth*(0.08+0.84*e),y:-innerHeight*(0.12+0.3*Math.sin(Math.PI*e))}}invalidate=()=>{this.dirty=!0,this.kick(!0)};onMove=(t)=>{if(t.pointerType==="mouse"&&this.canHover)this.pointerInside=!0,this.target={x:t.clientX,y:t.clientY-120},this.kick()};onLeave=()=>{this.pointerInside=!1,this.target=this.restPoint(),this.kick()};onDown=(t)=>{if(t.pointerType==="mouse")return;if(this.target={x:t.clientX,y:t.clientY-60},this.release)clearTimeout(this.release);this.release=setTimeout(()=>{this.release=void 0,this.target=this.restPoint(),this.kick()},1400),this.kick()};rect(t){let e=this.rects.get(t);if(!e||this.dirty){if(this.dirty)this.rects.clear(),this.dirty=!1;e=t.getBoundingClientRect(),this.rects.set(t,e)}return e}kick(t=!1){if(this.raf)return;this.raf=requestAnimationFrame(()=>this.frame(t))}frame(t){this.raf=0;let e=this.still?1:0.16;this.light.x+=(this.target.x-this.light.x)*e,this.light.y+=(this.target.y-this.light.y)*e;for(let s of this.panels){if(!s.isConnected)continue;let r=this.rect(s);if(r.bottom<-200||r.top>innerHeight+200)continue;let d=r.left+r.width/2,h=r.top+r.height/2,p=d-this.light.x,m=h-this.light.y,a=Math.hypot(p,m)||1,o=s.style;o.setProperty("--px",`${(this.light.x-r.left).toFixed(1)}px`),o.setProperty("--py",`${(this.light.y-r.top).toFixed(1)}px`),o.setProperty("--ang",`${(Math.atan2(-m,-p)*180/Math.PI+90).toFixed(1)}deg`),o.setProperty("--sx",(p/a).toFixed(3)),o.setProperty("--sy",(m/a).toFixed(3))}if(Math.abs(this.target.x-this.light.x)+Math.abs(this.target.y-this.light.y)>0.6&&!t)this.kick()}}var St=`:host { display: block; height: 100%; container-type: inline-size; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Segoe UI", sans-serif; -webkit-font-smoothing: antialiased; }
* { box-sizing: border-box; }
button { font: inherit; color: inherit; cursor: pointer; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
[hidden] { display: none !important; }

.weather {
  height: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: 22px 28px;
  padding: 24px 26px;
  min-width: 0;
}
.left { display: flex; flex-direction: column; gap: 16px; min-width: 0; }

/* Now */
.now { -webkit-appearance: none; appearance: none; border: 0; background: none; padding: 0; text-align: left; display: flex; align-items: center; gap: 18px; border-radius: 22px; }
.glyph { width: 84px; height: 84px; flex: none; display: grid; place-items: center; color: var(--tint); filter: drop-shadow(0 8px 18px color-mix(in srgb, var(--tint) 55%, transparent)); }
.glyph ha-icon { --mdc-icon-size: 76px; }
.reading { display: grid; min-width: 0; }
.temp { font-size: 64px; line-height: .95; font-weight: 300; letter-spacing: -.05em; font-variant-numeric: tabular-nums; }
.cond { font-size: 18px; font-weight: 650; letter-spacing: -.02em; margin-top: 6px; }
.range { font-size: 14px; font-weight: 600; color: var(--muted); margin-top: 2px; white-space: pre; font-variant-numeric: tabular-nums; }

.facts { display: flex; flex-wrap: wrap; gap: 8px; }
.fact { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; padding: 7px 12px 7px 9px; border-radius: 999px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); font-variant-numeric: tabular-nums; }
.fact ha-icon { --mdc-icon-size: 17px; color: var(--muted); transition: transform .6s cubic-bezier(.16, 1, .3, 1); }

/* Hours */
.hours { margin-top: auto; display: grid; grid-auto-flow: column; grid-auto-columns: minmax(46px, 1fr); gap: 2px; overflow-x: auto; scrollbar-width: none; padding: 12px 6px; border-radius: 22px; background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low); }
.hours::-webkit-scrollbar { display: none; }
.hour { display: grid; justify-items: center; gap: 4px; font-variant-numeric: tabular-nums; }
.htime { font-size: 12px; font-weight: 600; color: var(--muted); }
.hour:first-child .htime { color: var(--fg); }
.hglyph { color: var(--tint); }
.hglyph ha-icon { --mdc-icon-size: 24px; }
.rain { font-size: 11.5px; font-weight: 700; color: var(--water); min-height: 13px; }
.htemp { font-size: 15px; font-weight: 650; }

/* Days */
.days { display: grid; align-content: center; gap: 4px; min-width: 0; }
.day { display: grid; grid-template-columns: 52px 30px 44px 30px minmax(60px, 1fr) 30px; align-items: center; gap: 8px; padding: 8px 4px; font-variant-numeric: tabular-nums; }
.day + .day { border-top: 1px solid var(--rim-low); }
.dname { font-size: 15px; font-weight: 650; }
.dglyph { color: var(--tint); display: grid; place-items: center; }
.dglyph ha-icon { --mdc-icon-size: 24px; }
.drain { font-size: 12px; font-weight: 700; color: var(--water); }
.dlow { font-size: 15px; font-weight: 600; color: var(--muted); text-align: right; }
.dhigh { font-size: 15px; font-weight: 650; }
.bar { position: relative; height: 6px; border-radius: 999px; background: var(--track); }
.fill { position: absolute; top: 0; bottom: 0; border-radius: 999px; box-shadow: 0 0 10px -2px rgba(255, 255, 255, .5); }
.dot { position: absolute; top: 50%; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; background: #fff; box-shadow: 0 0 0 2px var(--glass-strong), 0 1px 4px rgba(0, 0, 0, .3); }

@container (max-width: 640px) {
  .weather { grid-template-columns: 1fr; }
  .hours { margin-top: 0; }
}
@container (max-width: 380px) {
  .temp { font-size: 52px; }
  .glyph { width: 64px; height: 64px; }
  .glyph ha-icon { --mdc-icon-size: 58px; }
  .day { grid-template-columns: 44px 26px 36px 26px minmax(40px, 1fr) 26px; gap: 6px; }
}
`;var te={sunny:["mdi:weather-sunny","mdi:weather-night","#ffb340"],"clear-night":["mdi:weather-night","mdi:weather-night","#b7c4ff"],partlycloudy:["mdi:weather-partly-cloudy","mdi:weather-night-partly-cloudy","#ffb340"],cloudy:["mdi:weather-cloudy","mdi:weather-cloudy","#9aa7b9"],fog:["mdi:weather-fog","mdi:weather-fog","#9aa7b9"],rainy:["mdi:weather-rainy","mdi:weather-rainy","#3d9bff"],pouring:["mdi:weather-pouring","mdi:weather-pouring","#2f7fe0"],lightning:["mdi:weather-lightning","mdi:weather-lightning","#ffcc00"],"lightning-rainy":["mdi:weather-lightning-rainy","mdi:weather-lightning-rainy","#ffcc00"],snowy:["mdi:weather-snowy","mdi:weather-snowy","#9fd4ff"],"snowy-rainy":["mdi:weather-snowy-rainy","mdi:weather-snowy-rainy","#9fd4ff"],hail:["mdi:weather-hail","mdi:weather-hail","#9fd4ff"],windy:["mdi:weather-windy","mdi:weather-windy","#7fd1c7"],"windy-variant":["mdi:weather-windy-variant","mdi:weather-windy-variant","#7fd1c7"],exceptional:["mdi:alert-circle-outline","mdi:alert-circle-outline","#ff6b5a"]},ee={sunny:"Sonnig","clear-night":"Klar",partlycloudy:"Teils bewölkt",cloudy:"Bewölkt",fog:"Nebel",rainy:"Regen",pouring:"Starkregen",lightning:"Gewitter","lightning-rainy":"Gewitter",snowy:"Schnee","snowy-rainy":"Schneeregen",hail:"Hagel",windy:"Windig","windy-variant":"Windig",exceptional:"Unwetter"};function Ht(t){let e=[[-5,[94,92,230]],[3,[90,200,250]],[10,[52,199,89]],[16,[255,214,10]],[22,[255,159,10]],[30,[255,69,58]]];if(t<=e[0][0])return`rgb(${e[0][1]})`;for(let n=1;n<e.length;n++){let[s,r]=e[n],[d,h]=e[n-1];if(t<=s){let p=(t-d)/(s-d);return`rgb(${h.map((m,a)=>Math.round(m+(r[a]-m)*p)).join(",")})`}}return`rgb(${e[e.length-1][1]})`}function ie(t){let e=t.getHours();return e<7||e>=19}class rt extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};daily=[];hourly=[];fetchedFor="";fetchedAt=0;timer;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(t){if(!t.entity?.startsWith("weather."))throw Error("Select a weather entity.");this.config={...t},this.build(),this.update()}set hass(t){this.data=t,this.update()}get hass(){return this.data}connectedCallback(){if(this.build(),this.update(),!this.timer)this.timer=setInterval(()=>{this.fetchedAt=0,this.update()},1800000)}disconnectedCallback(){if(this.timer)clearInterval(this.timer);this.timer=void 0}getCardSize(){return 5}get entity(){return this.data?.states[this.config.entity]}get locale(){return this.data?.locale?.language||navigator.language}applyAppearance(){let t=this.nodes.card;if(!t)return;let e=this.getAttribute("appearance")==="dark";t.classList.toggle("dark",e),t.classList.toggle("light",!e)}build(){if(this.nodes.card||!this.config.entity)return;let t=i("style");t.textContent=St+R;let e=i("article","weather light");this.nodes.card=e;let n=i("button","now");n.type="button",n.setAttribute("aria-label","Wetterdetails öffnen"),n.addEventListener("click",()=>P(this,this.config.entity)),this.nodes.glyph=i("span","glyph");let s=i("div","reading");this.nodes.temp=i("span","temp"),this.nodes.cond=i("span","cond"),this.nodes.range=i("span","range"),s.append(this.nodes.temp,this.nodes.cond,this.nodes.range),n.append(this.nodes.glyph,s),this.nodes.facts=i("div","facts"),this.nodes.hours=i("div","hours"),this.nodes.hours.setAttribute("aria-label","Nächste Stunden");let r=i("div","left");r.append(n,this.nodes.facts,this.nodes.hours),this.nodes.days=i("div","days"),this.nodes.days.setAttribute("aria-label","Nächste Tage"),e.append(r,this.nodes.days),this.root.replaceChildren(t,e),this.applyAppearance()}async fetchForecasts(){let t=this.entity;if(!t||!this.data?.callWS)return;let e=`${this.config.entity}|${t.last_changed??""}`;if(this.fetchedFor===e&&Date.now()-this.fetchedAt<1800000)return;this.fetchedFor=e,this.fetchedAt=Date.now();let n=async(s)=>{try{return(await this.data.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:s},target:{entity_id:this.config.entity},return_response:!0}))?.response?.[this.config.entity]?.forecast??[]}catch{return[]}};[this.daily,this.hourly]=await Promise.all([n("daily"),n("hourly")]),this.render()}update(){if(!this.nodes.card||!this.data)return;this.fetchForecasts(),this.render()}look(t="",e=new Date){let[n,s,r]=te[t]??["mdi:weather-cloudy","mdi:weather-cloudy","#9aa7b9"];return{glyph:ie(e)?s:n,tint:r}}render(){let t=this.nodes,e=this.entity;if(!t.card||!e)return;let n=e.attributes,s=n.temperature_unit||"°C",r=new Date,d=e.state,h=this.look(d,r);t.glyph.replaceChildren(y(h.glyph)),t.glyph.style.setProperty("--tint",h.tint),t.temp.textContent=Number.isFinite(Number(n.temperature))?`${Math.round(Number(n.temperature))}°`:"–",t.cond.textContent=ee[d]??d.replace(/-/g," ");let p=this.daily[0];t.range.textContent=p?`H ${Math.round(p.temperature??0)}°  L ${Math.round(p.templow??0)}°`:"";let m=[];if(Number.isFinite(Number(n.wind_speed))){let u=i("span","fact"),b=y("mdi:navigation");b.style.transform=`rotate(${(Number(n.wind_bearing)||0)+180}deg)`,u.append(b,i("span","",`${Math.round(Number(n.wind_speed))} ${n.wind_speed_unit||"km/h"}`)),u.title="Wind",m.push(u)}if(Number.isFinite(Number(n.humidity))){let u=i("span","fact");u.append(y("mdi:water-percent"),i("span","",`${Math.round(Number(n.humidity))}%`)),u.title="Luftfeuchte",m.push(u)}if(Number.isFinite(Number(n.uv_index))){let u=i("span","fact");u.append(y("mdi:sun-wireless-outline"),i("span","",`UV ${Math.round(Number(n.uv_index))}`)),u.title="UV-Index",m.push(u)}t.facts.replaceChildren(...m);let a=new Intl.DateTimeFormat(this.locale,{hour:"2-digit"}),o=this.hourly.filter((u)=>new Date(u.datetime).getTime()>r.getTime()-1800000).slice(0,10);t.hours.replaceChildren(...o.map((u,b)=>{let M=new Date(u.datetime),k=i("div","hour"),_=this.look(u.condition,M),T=i("span","hglyph");T.style.setProperty("--tint",_.tint),T.append(y(_.glyph));let N=(u.precipitation??0)>=0.2?i("span","rain",`${(u.precipitation??0).toFixed(1)}`):i("span","rain","");return k.append(i("span","htime",b===0?"Jetzt":a.format(M)),T,N,i("span","htemp",`${Math.round(u.temperature??0)}°`)),k})),t.hours.hidden=!o.length;let c=this.daily.slice(0,6),l=Math.min(...c.map((u)=>u.templow??u.temperature??0)),g=Math.max(...c.map((u)=>u.temperature??0)),f=Math.max(1,g-l),x=new Intl.DateTimeFormat(this.locale,{weekday:"short"}),w=Number(n.temperature);t.days.replaceChildren(...c.map((u,b)=>{let M=new Date(u.datetime),k=i("div","day"),_=this.look(u.condition,new Date(M.setHours(12))),T=i("span","dglyph");T.style.setProperty("--tint",_.tint),T.append(y(_.glyph));let N=u.templow??u.temperature??0,v=u.temperature??0,C=i("span","bar"),L=i("span","fill");if(L.style.left=`${(N-l)/f*100}%`,L.style.right=`${100-(v-l)/f*100}%`,L.style.background=`linear-gradient(90deg, ${Ht(N)}, ${Ht(v)})`,C.append(L),b===0&&Number.isFinite(w)){let z=i("span","dot");z.style.left=`${Math.max(0,Math.min(100,(w-l)/f*100))}%`,z.title=`Now ${Math.round(w)}°`,C.append(z)}let E=(u.precipitation??0)>=0.5?`${Math.round(u.precipitation??0)} mm`:"";return k.append(i("span","dname",b===0?"Heute":x.format(new Date(u.datetime))),T,i("span","drain",E),i("span","dlow",`${Math.round(N)}°`),C,i("span","dhigh",`${Math.round(v)}°`)),k})),t.days.hidden=!c.length,t.card.setAttribute("aria-label",`Weather: ${t.temp.textContent}${s.replace("°","")}, ${t.cond.textContent}`)}}var At=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Inter, sans-serif;
}
* { box-sizing: border-box; }
button { font: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
button:disabled { cursor: default; opacity: .45; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }
[hidden] { display: none !important; }

.fw {
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 22px;
  min-width: 0;
}
.fw header { display: flex; align-items: center; gap: 12px; }
.fw .titles { flex: 1; min-width: 0; }
.fw h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.022em; }
.fw .status { margin: 4px 0 0; font-size: 13px; color: var(--muted); }
.fw .chip { font-size: 12px; font-weight: 600; color: var(--muted); padding: 6px 11px; white-space: nowrap; }
.fw .chip.warn { color: var(--warn); }

.fw .primary, .fw .secondary {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  border: 0; padding: 12px; font-weight: 650; font-size: 14px;
}
.fw .primary { background: var(--primary); color: var(--primary-fg); }
.fw .secondary { background: var(--well); color: var(--fg); }
.fw .actions { display: grid; grid-template-columns: 2fr 1fr; gap: 8px; }

.fw .round {
  width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; padding: 0; flex: none;
}
.fw .round.on { background: var(--active); color: var(--active-fg); box-shadow: inset 0 1px 0 rgba(255,255,255,.6), 0 8px 22px -8px var(--glow); }
.fw .well { background: var(--well); border-radius: 20px; box-shadow: inset 0 0 0 1px var(--rim-low); }
.fw .muted { color: var(--muted); }
.fw .big { font-size: 40px; font-weight: 300; letter-spacing: -.04em; line-height: 1; font-variant-numeric: tabular-nums; }
.fw .big small { font-size: 18px; font-weight: 500; margin-left: 2px; letter-spacing: 0; }
.fw .label { font-size: 12px; font-weight: 600; color: var(--muted); }
.fw .value { font-size: 15px; font-weight: 650; letter-spacing: -.01em; font-variant-numeric: tabular-nums; }
.fw .error { margin: 0; font-size: 13px; color: var(--warn); }
`;class V extends HTMLElement{root=this.attachShadow({mode:"open"});config;data;card;busy=!1;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(t){this.config={...t},this.card=void 0,this.mount(),this.update()}set hass(t){this.data=t,this.update()}get hass(){return this.data}connectedCallback(){this.mount(),this.update()}getCardSize(){return 5}mount(){if(this.card||!this.config)return;let t=i("style");t.textContent=At+this.styles+R;let e=i("article",`fw ${this.kind} light`);this.card=e,this.build(e),this.root.replaceChildren(t,e),this.applyAppearance()}update(){if(this.card&&this.data)this.render()}applyAppearance(){if(!this.card)return;let t=this.getAttribute("appearance")==="dark";this.card.classList.toggle("dark",t),this.card.classList.toggle("light",!t)}st(t){return t?this.data?.states[t]:void 0}num(t){let e=Number.parseFloat(this.st(t)?.state??"");return Number.isFinite(e)?e:NaN}ok(t){let e=this.st(t)?.state;return!!e&&e!=="unavailable"&&e!=="unknown"}async call(t,e,n){if(!this.data)return;try{await this.data.callService(t,e,n)}catch(s){U(this,`Das hat nicht geklappt: ${s?.message||"bitte nochmal versuchen"}`)}}}var re=()=>new Intl.NumberFormat("de-DE",{maximumFractionDigits:1,minimumFractionDigits:0});function B(t,e=1){return new Intl.NumberFormat("de-DE",{maximumFractionDigits:e,minimumFractionDigits:0}).format(t)}function D(t){if(!Number.isFinite(t))return"–";let e=Math.abs(t);return e<1?`${Math.round(e*1000)} W`:`${re().format(e)} kW`}function ne(t){let e=new Date(t??"");if(Number.isNaN(e.getTime()))return"";return new Intl.DateTimeFormat("de-DE",{hour:"2-digit",minute:"2-digit"}).format(e)}function vt(t){let e=new Date(t??"");if(Number.isNaN(e.getTime()))return"";let n=Math.round((Date.now()-e.getTime())/60000);if(n<1)return"gerade eben";if(n<60)return`vor ${n} Min.`;let s=Math.round(n/60);if(s<24)return`vor ${s} Std.`;let r=Math.round(s/24);return r===1?"gestern":`vor ${r} Tagen`}function xt(t){let e=new Date(t??"");if(Number.isNaN(e.getTime()))return"";let n=ne(t),s=new Date,r=new Date;if(r.setDate(s.getDate()+1),e.toDateString()===s.toDateString())return`${n} Uhr`;if(e.toDateString()===r.toDateString())return`morgen ${n}`;return`${new Intl.DateTimeFormat("de-DE",{weekday:"short"}).format(e)} ${n}`}var Ft=`.energy { min-height: 380px; }
.flow { position: relative; flex: 1; min-height: 230px; }
.wires { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.wire { fill: none; stroke: var(--track); stroke-width: 3; vector-effect: non-scaling-stroke; stroke-linecap: round; }
.pulse { fill: none; stroke-width: 3; vector-effect: non-scaling-stroke; stroke-linecap: round; stroke-dasharray: 2 14; opacity: 0; transition: opacity .4s ease; }
.pulse.on { opacity: 1; animation: flow var(--dur, 2s) linear infinite; }
.pulse.reverse.on { animation-direction: reverse; }
.pulse-pv { stroke: #ffb648; }
.pulse-grid { stroke: #8e8ea0; }
.pulse-battery { stroke: #30d158; }
.dark .pulse-grid { stroke: #c9c3d6; }
@keyframes flow { from { stroke-dashoffset: 32; } to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .pulse.on { animation: none; stroke-dasharray: none; opacity: .7; } }

.node {
  -webkit-appearance: none; appearance: none; border: 0; background: none; padding: 0; color: var(--fg);
  position: absolute; transform: translate(-50%, -50%); display: grid; justify-items: center; gap: 3px; text-align: center;
}
.bubble {
  position: relative; width: 54px; height: 54px; border-radius: 50%; display: grid; place-items: center;
  background: var(--raised); color: var(--muted);
  box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low), 0 8px 20px -10px var(--drop);
  transition: background-color .3s ease, color .3s ease, box-shadow .3s ease;
}
.bubble ha-icon { --mdc-icon-size: 24px; }
.node-pv.active .bubble { background: #ffb648; color: #2b1a02; box-shadow: 0 0 0 6px color-mix(in srgb, #ffb648 22%, transparent), 0 10px 26px -8px rgba(255, 170, 60, .7); }
.node-battery.active .bubble { color: #1f7a3d; }
.dark .node-battery.active .bubble { color: #7fd39a; }
.node-grid.active .bubble { color: var(--fg); }
.node-home .bubble { width: 62px; height: 62px; background: var(--primary); color: var(--primary-fg); }
.node-value { font-size: 15px; font-weight: 650; letter-spacing: -.01em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.node-label { font-size: 11.5px; font-weight: 600; color: var(--muted); white-space: nowrap; }
.soc-ring {
  position: absolute; inset: -5px; border-radius: 50%; pointer-events: none;
  background: conic-gradient(#30d158 calc(var(--soc, 0) * 1%), transparent 0);
  -webkit-mask: radial-gradient(circle, transparent 29px, #000 30px); mask: radial-gradient(circle, transparent 29px, #000 30px);
  opacity: .9;
}
.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(90px, 1fr)); gap: 8px; }
.stat { border: 0; color: var(--fg); text-align: left; padding: 10px 12px; display: grid; gap: 2px; }
@media (hover: hover) { .stat:hover { background: var(--well-hover); } }
`;var wt={pv:[50,16],grid:[14,56],battery:[86,56],home:[50,84]};class nt extends V{get kind(){return"energy"}get styles(){return Ft}n={};lines={};build(t){let e=this.config,n=i("header"),s=i("div","titles");this.n.title=i("h2","",e.name||"Energie"),this.n.status=i("p","status"),s.append(this.n.title,this.n.status),this.n.autarky=i("span","chip"),n.append(s,this.n.autarky);let r=i("div","flow"),d=document.createElementNS("http://www.w3.org/2000/svg","svg");d.setAttribute("viewBox","0 0 100 100"),d.setAttribute("preserveAspectRatio","none"),d.classList.add("wires");for(let o of["pv","grid","battery"]){let[c,l]=wt[o],[g,f]=wt.home,x=document.createElementNS("http://www.w3.org/2000/svg","path"),w=o==="pv"?`M${c} ${l} L${g} ${f}`:`M${c} ${l} Q${c} ${f} ${g} ${f}`;x.setAttribute("d",w),x.classList.add("wire");let u=document.createElementNS("http://www.w3.org/2000/svg","path");u.setAttribute("d",w),u.classList.add("pulse",`pulse-${o}`),d.append(x,u),this.lines[o]=u}r.append(d);let h=(o,c,l,g)=>{let f=i("button",`node node-${o}`);f.type="button";let[x,w]=wt[o];f.style.left=`${x}%`,f.style.top=`${w}%`;let u=i("span","bubble");u.append(y(c));let b=i("span","node-value"),M=i("span","node-label",l);f.append(u,b,M),f.addEventListener("click",()=>P(this,g)),this.n[`${o}Value`]=b,this.n[`${o}Label`]=M,this.n[o]=f,r.append(f)};h("pv","mdi:solar-power-variant","Sonne",e.pv),h("grid","mdi:transmission-tower","Netz",e.grid_import),h("battery","mdi:home-battery-outline","Akku",e.soc),h("home","mdi:home-outline","Haus",e.load);let p=i("span","soc-ring");this.n.battery.querySelector(".bubble").append(p),this.n.ring=p;let m=i("div","stats"),a=(o,c,l)=>{if(!l)return;let g=i("button","stat well");g.type="button",g.append(i("span","label",c),this.n[o]=i("span","value")),g.addEventListener("click",()=>P(this,l)),m.append(g)};a("pvToday","PV heute",e.pv_today),a("loadToday","Verbrauch",e.load_today),a("importToday","Bezug",e.import_today),a("exportToday","Einspeisung",e.export_today),t.append(n,r,m)}render(){let t=this.config,e=Math.max(0,this.num(t.pv)||0),n=Math.max(0,this.num(t.load)||0),s=Math.max(0,this.num(t.grid_import)||0),r=Math.max(0,this.num(t.grid_export)||0),d=this.num(t.battery)||0;if(t.battery_invert)d=-d;let h=this.num(t.soc);this.n.pvValue.textContent=D(e),this.n.homeValue.textContent=D(n),this.n.gridValue.textContent=s>0.01?D(s):r>0.01?D(r):"0 W",this.n.gridLabel.textContent=s>0.01?"Bezug":r>0.01?"Einspeisung":"Netz",this.n.batteryValue.textContent=Number.isFinite(h)?`${Math.round(h)} %`:"–",this.n.batteryLabel.textContent=d>0.01?`lädt ${D(d)}`:d<-0.01?`liefert ${D(d)}`:"Akku",this.n.ring.style.setProperty("--soc",`${Number.isFinite(h)?h:0}`);let p=[["pv",e,!1],["grid",s>0.01?s:r,r>0.01&&s<=0.01],["battery",Math.abs(d),d>0.01]];for(let[c,l,g]of p){let f=this.lines[c],x=l>0.01;f.classList.toggle("on",x),f.classList.toggle("reverse",g),f.style.setProperty("--dur",`${Math.max(0.6,3.2-Math.min(l,6)*0.45)}s`),this.n[c].classList.toggle("active",x)}this.n.home.classList.toggle("active",n>0.01),this.n.status.textContent=e>0.05?r>0.05?`Sonne liefert ${D(e)} · ${D(r)} gehen ins Netz`:`Sonne liefert ${D(e)}`:s>0.05?`Haus braucht ${D(n)}, ${D(s)} aus dem Netz`:d<-0.05?"Akku versorgt das Haus":"Gerade ruhig";let m=this.num(t.load_today),a=this.num(t.import_today);if(Number.isFinite(m)&&Number.isFinite(a)&&m>0.1){let c=Math.max(0,Math.min(100,Math.round((1-a/m)*100)));this.n.autarky.textContent=`${c} % autark heute`,this.n.autarky.hidden=!1}else this.n.autarky.hidden=!0;let o=(c)=>{let l=this.num(c);return Number.isFinite(l)?`${B(l,l<10?1:0)} kWh`:"–"};if(this.n.pvToday)this.n.pvToday.textContent=o(t.pv_today);if(this.n.loadToday)this.n.loadToday.textContent=o(t.load_today);if(this.n.importToday)this.n.importToday.textContent=o(t.import_today);if(this.n.exportToday)this.n.exportToday.textContent=o(t.export_today)}}var Pt=`.pets-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; flex: 1; }
.pet { padding: 14px; display: flex; flex-direction: column; gap: 10px; }
.pet-top { -webkit-appearance: none; appearance: none; border: 0; background: none; color: var(--fg); padding: 0; display: flex; align-items: center; gap: 12px; text-align: left; }
.avatar { width: 58px; height: 58px; border-radius: 50%; overflow: hidden; flex: none; display: grid; place-items: center; background: var(--raised); box-shadow: inset 0 0 0 1px var(--rim-low), 0 8px 18px -10px var(--drop); }
.avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }
.avatar-glyph ha-icon { --mdc-icon-size: 28px; color: var(--muted); }
.pet-text { display: grid; gap: 2px; min-width: 0; }
.pet-name { font-size: 18px; font-weight: 650; letter-spacing: -.02em; }
.pet-today { font-size: 13px; color: var(--muted); font-weight: 600; }
.pet-rows { display: grid; gap: 6px; }
.row { display: flex; align-items: center; gap: 7px; font-size: 13px; color: var(--fg); }
.row ha-icon { --mdc-icon-size: 15px; color: var(--muted); }
.pet-warn { display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600; color: var(--warning); }
.pet-warn ha-icon { --mdc-icon-size: 15px; }
.feed { margin-top: auto; border-radius: 999px; padding: 10px; font-size: 13px; }
.feed.armed { background: var(--active); color: var(--active-fg); }
`;class st extends V{get kind(){return"pets"}get styles(){return Pt}nodes=[];summary;build(t){let e=i("header"),n=i("div","titles");this.summary=i("p","status"),n.append(i("h2","",this.config.name||"Katzen"),this.summary),e.append(n);let s=i("div","pets-grid");this.nodes=[];for(let r of this.config.pets||[]){let d=r.prefix,h=i("div","pet well"),p=i("button","pet-top");p.type="button",p.addEventListener("click",()=>P(this,`sensor.${d}_nachste_futterungszeit`));let m=i("span","avatar"),a=i("img");a.alt="";let o=i("span","avatar-glyph");o.append(y("mdi:cat")),a.addEventListener("error",()=>{a.hidden=!0,o.hidden=!1}),a.addEventListener("load",()=>{a.hidden=!1,o.hidden=!0}),m.append(a,o);let c=i("span","pet-text");c.append(i("span","pet-name",r.name));let l=i("span","pet-today");c.append(l),p.append(m,c);let g=i("div","pet-rows"),f=i("div","row"),x=i("div","row");g.append(f,x);let w=i("div","pet-warn"),u=i("button","secondary feed");u.type="button";let b={root:h,img:a,glyph:o,today:l,next:f,last:x,warn:w,feed:u,armed:0,fed:0};u.addEventListener("click",()=>this.feed(r,b)),h.append(p,g,w,u),s.append(h),this.nodes.push(b)}t.append(e,s)}feed(t,e){let n=t.feed||`button.${t.prefix}_manuell_futtern`;if(Date.now()-e.armed>4000){e.armed=Date.now(),this.render(),setTimeout(()=>this.render(),4100);return}e.armed=0,e.fed=Date.now(),this.call("button","press",{entity_id:n}),this.render(),setTimeout(()=>this.render(),3100)}render(){let t=0;(this.config.pets||[]).forEach((n,s)=>{let r=this.nodes[s];if(!r)return;let d=n.prefix,h=this.st(n.avatar||`image.${d}_avatar`)?.attributes.entity_picture;if(h&&r.img.getAttribute("src")!==h)r.img.src=h;if(!h)r.img.hidden=!0,r.glyph.hidden=!1;let p=this.num(`sensor.${d}_heutige_futtermenge_gewicht`),m=this.num(`sensor.${d}_futterzeiten_heute`);if(p>0)t++;r.today.textContent=Number.isFinite(p)?p>0?`heute ${B(p,0)} g${m>0?` · ${m}×`:""}`:"heute noch nichts":"–";let a=this.st(`sensor.${d}_nachste_futterungszeit`)?.state,o=this.num(`sensor.${d}_nachste_futtermenge_gewicht`);r.next.replaceChildren(y("mdi:clock-outline"),i("span","",a&&xt(a)?`Nächste: ${xt(a)}${Number.isFinite(o)?` · ${B(o,0)} g`:""}`:"Kein Plan aktiv"));let c=this.st(`sensor.${d}_last_feed_time`)?.state,l=this.num(`sensor.${d}_letzte_futtermenge_gewicht`);r.last.replaceChildren(y("mdi:history"),i("span","",c&&vt(c)?`Zuletzt ${vt(c)}${Number.isFinite(l)?` · ${B(l,0)} g`:""}`:"–"));let g=[],f=this.st(`sensor.${d}_batterielevel`)?.state,x=this.num(`sensor.${d}_batterie`);if(f==="low"||Number.isFinite(x)&&x>0&&x<20)g.push("Batterie schwach");let w=this.num(`sensor.${d}_verbleibende_tage_trockenmittel`);if(Number.isFinite(w)&&w<=0)g.push("Trockenmittel wechseln");r.warn.replaceChildren(...g.length?[y("mdi:alert-circle-outline"),i("span","",g.join(" · "))]:[]),r.warn.hidden=!g.length;let u=Date.now()-r.armed<4000,b=Date.now()-r.fed<3000;r.feed.replaceChildren(y(b||u?"mdi:check":"mdi:food-drumstick-outline"),i("span","",b?"Futter kommt":u?"Nochmal tippen zum Füttern":"Jetzt füttern")),r.feed.classList.toggle("armed",u),r.feed.disabled=this.st(n.feed||`button.${d}_manuell_futtern`)?.state==="unavailable"});let e=(this.config.pets||[]).length;if(this.summary)this.summary.textContent=t===e&&e?"Alle haben heute schon gefressen":t?`${t} von ${e} heute gefüttert`:"Heute noch keine Mahlzeit"}}var yt=`header .round { width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; padding: 0; }
.list { display: grid; gap: 8px; }
.item { display: flex; align-items: center; gap: 10px; padding: 8px 8px 8px 10px; border-radius: 22px; }
.item-name { -webkit-appearance: none; appearance: none; border: 0; background: none; color: var(--fg); padding: 0; display: flex; align-items: center; gap: 10px; text-align: left; flex: 1; min-width: 0; }
.item-icon { width: 36px; height: 36px; border-radius: 12px; display: grid; place-items: center; flex: none; background: var(--raised); color: var(--muted); box-shadow: inset 0 1px 0 var(--rim-soft); transition: background-color .3s, color .3s; }
.item-text { display: grid; gap: 1px; min-width: 0; }
.item-title { font-size: 14.5px; font-weight: 650; letter-spacing: -.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.item-state { font-size: 12.5px; color: var(--muted); font-weight: 600; white-space: nowrap; font-variant-numeric: tabular-nums; }
.bar { width: 64px; height: 6px; border-radius: 999px; background: var(--track); overflow: hidden; flex: none; }
.bar-fill { display: block; height: 100%; background: var(--active); border-radius: inherit; transition: width .5s ease; box-shadow: 0 0 6px -1px var(--glow); }
.ctl { display: flex; align-items: center; gap: 4px; flex: none; }
.mini { width: 34px; height: 34px; border-radius: 50%; border: 0; display: grid; place-items: center; padding: 0; background: var(--raised); color: var(--fg); box-shadow: inset 0 1px 0 var(--rim-soft), inset 0 0 0 1px var(--rim-low); }
@media (hover: hover) { .mini:hover:not(:disabled) { background: var(--well-hover); } }
.mini:active:not(:disabled) { transform: scale(.94); }
.target { min-width: 48px; text-align: center; font-size: 17px; font-weight: 650; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.climate-row.heating .item-icon { background: #ff9f0a; color: #2b1a02; box-shadow: 0 6px 16px -6px rgba(255, 159, 10, .7); }
.climate-row.off .target { color: var(--muted); font-size: 14px; }
@container (max-width: 380px) { .bar { display: none; } }
`;class ot extends V{get kind(){return"covers"}get styles(){return yt}rows=[];n={};build(t){let e=this.config,n=i("header"),s=i("div","titles");this.n.status=i("p","status"),s.append(i("h2","",e.name||"Rollläden"),this.n.status);let r=e.covers.map((p)=>p.entity).join(","),d=e.covers.map((p)=>p.entity);this.n.allUp=F("Alle hoch","mdi:arrow-up",()=>void this.call("cover","open_cover",{entity_id:d}),"round icon-button"),this.n.allDown=F("Alle runter","mdi:arrow-down",()=>void this.call("cover","close_cover",{entity_id:d}),"round icon-button"),n.append(s,this.n.allUp,this.n.allDown);let h=i("div","list");this.rows=[];for(let p of e.covers){let m=i("div","item well"),a=i("button","item-name");a.type="button",a.addEventListener("click",()=>P(this,p.entity));let o=i("span","item-state"),c=i("span","item-text");c.append(i("span","item-title",p.name),o);let l=i("span","item-icon");l.append(y("mdi:window-shutter")),a.append(l,c);let g=i("span","bar"),f=i("span","bar-fill");g.append(f);let x=i("div","ctl"),w=F(`${p.name} hoch`,"mdi:chevron-up",()=>void this.call("cover","open_cover",{entity_id:p.entity}),"mini"),u=F(`${p.name} stopp`,"mdi:stop",()=>void this.call("cover","stop_cover",{entity_id:p.entity}),"mini"),b=F(`${p.name} runter`,"mdi:chevron-down",()=>void this.call("cover","close_cover",{entity_id:p.entity}),"mini");x.append(w,u,b),m.append(a,g,x),h.append(m),this.rows.push({id:p.entity,state:o,fill:f,up:w,stop:u,down:b})}t.append(n,h)}render(){let t=0,e=0;for(let s of this.rows){let r=this.st(s.id),d=r?.state??"unavailable",h=Number(r?.attributes.current_position),p=d==="closed"?0:d==="open"?Number.isFinite(h)&&h>0?h:100:Number.isFinite(h)?h:50;if(d==="open")t++;if(d==="opening"||d==="closing")e++;s.state.textContent={open:p>=99?"Offen":`${Math.round(p)} % offen`,closed:"Geschlossen",opening:"Fährt hoch …",closing:"Fährt runter …",unavailable:"Nicht erreichbar"}[d]??d,s.fill.style.width=`${Math.max(0,Math.min(100,p))}%`;let m=d==="unavailable";s.up.disabled=m||d==="opening"||d==="open"&&p>=99,s.down.disabled=m||d==="closing"||d==="closed",s.stop.disabled=m||!(d==="opening"||d==="closing")}let n=this.rows.length;this.n.status.textContent=e?`${e} ${e===1?"fährt":"fahren"} gerade`:t===0?"Alle geschlossen":t===n?"Alle offen":`${t} von ${n} offen`}}class dt extends V{get kind(){return"climate"}get styles(){return yt}rows=[];pending=new Map;status;build(t){let e=this.config,n=i("header"),s=i("div","titles");this.status=i("p","status"),s.append(i("h2","",e.name||"Heizung"),this.status),n.append(s);let r=i("div","list");this.rows=[];for(let d of e.rooms){let h=i("div","item well climate-row"),p=i("button","item-name");p.type="button",p.addEventListener("click",()=>P(this,d.entity));let m=i("span","item-icon");m.append(y("mdi:radiator"));let a=i("span","item-text"),o=i("span","item-state");a.append(i("span","item-title",d.name),o),p.append(m,a);let c=i("div","ctl"),l=F(`${d.name} kälter`,"mdi:minus",()=>this.step(d.entity,-1),"mini"),g=i("span","target"),f=F(`${d.name} wärmer`,"mdi:plus",()=>this.step(d.entity,1),"mini");c.append(l,g,f),h.append(p,c),r.append(h),this.rows.push({id:d.entity,root:h,current:o,target:g,minus:l,plus:f,flame:m})}t.append(n,r)}step(t,e){let n=this.st(t);if(!n)return;let s=Number(n.attributes.target_temp_step)>=0.5?Number(n.attributes.target_temp_step):0.5,r=Number(n.attributes.min_temp??5),d=Number(n.attributes.max_temp??25),h=this.pending.get(t),p=h?h.value:Number(n.attributes.temperature),m=Number.isFinite(p)?p:20,a=Math.max(r,Math.min(d,Math.round((m+e*s)/s)*s));if(h)clearTimeout(h.timer);let o=window.setTimeout(()=>{this.pending.delete(t);let c={entity_id:t,temperature:a};if(n.state==="off")c.hvac_mode="heat";this.call("climate","set_temperature",c)},900);this.pending.set(t,{value:a,timer:o}),this.render()}render(){let t=0;for(let e of this.rows){let n=this.st(e.id),s=Number(n?.attributes.current_temperature),r=this.pending.get(e.id),d=r?r.value:Number(n?.attributes.temperature),h=n?.state==="off",p=n?.attributes.hvac_action==="heating";if(p)t++;e.current.textContent=`${Number.isFinite(s)?`${B(s)} °C`:"–"}${h?" · aus":p?" · heizt":""}`,e.target.textContent=h&&!r?"Aus":Number.isFinite(d)?`${B(d)}°`:"–",e.root.classList.toggle("heating",p),e.root.classList.toggle("off",h&&!r),e.flame.replaceChildren(y(p?"mdi:fire":h?"mdi:radiator-off":"mdi:radiator"));let m=!n||n.state==="unavailable";e.minus.disabled=m||h,e.plus.disabled=m}if(this.status)this.status.textContent=t?`${t} ${t===1?"Raum heizt":"Räume heizen"} gerade`:"Alle Räume auf Temperatur"}}var Dt=`:host {
  display: block;
  height: 100%;
  container-type: inline-size;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif;
}
* { box-sizing: border-box; }
button { font: inherit; cursor: pointer; }
button:disabled { cursor: default; opacity: .45; }
button:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }
ha-icon { --mdc-icon-size: 18px; }

.vacuum.dark {
  --fg: #f3f6fc; --muted: #b0bdd0; --panel: #263951a8; --raised: #3c4c63b3; --well: #ffffff10;
  --border: #ffffff15; --active: #d8b674; --active-fg: #302717; --focus: #b7d3ff;
  --primary: #f3f6fc; --primary-fg: #192536; --warn: #ffb5a3; --map: #ffffff0d;
}

.vacuum {
  height: 100%;
  min-height: 356px;
  display: grid;
  grid-template-rows: auto minmax(280px, 1fr) auto auto auto auto auto;
  gap: 12px;
  padding: 22px;
  color: var(--fg);
  background: var(--panel);
  backdrop-filter: blur(24px);
  border: 1px solid var(--border);
  border-radius: 28px;
  min-width: 0;
}

header { display: flex; align-items: center; gap: 12px; }
.titles { flex: 1; min-width: 0; }
h2 { margin: 0; font-size: 22px; font-weight: 650; letter-spacing: -.02em; }
h3 { margin: 0; font-size: 14px; font-weight: 650; }
.status { margin: 4px 0 0; font-size: 13px; color: var(--muted); }
.chip {
  font-size: 12px; font-weight: 600; color: var(--muted);
  background: var(--well); border-radius: 999px; padding: 6px 11px; white-space: nowrap;
}
.product { height: 84px; margin: -8px 0; width: auto; display: block; filter: drop-shadow(0 6px 8px rgba(0, 0, 0, .18)); }
.product[hidden] { display: none; }

.map {
  position: relative; min-height: 300px; height: 100%; max-height: 420px; border-radius: 22px; overflow: hidden;
  background: var(--map); display: grid; place-items: center; cursor: pointer;
  box-shadow: inset 0 0 0 1px var(--rim-low);
}
.map img { position: absolute; display: block; max-width: none; }
.pins { position: absolute; inset: 0; pointer-events: none; }
.pin {
  -webkit-appearance: none; appearance: none; position: absolute; transform: translate(-50%, -50%); pointer-events: auto;
  border: 0; background: none; padding: 0; width: 40px; height: 40px; display: grid; place-items: center; cursor: pointer;
}
.pin-dot {
  width: 16px; height: 16px; border-radius: 50%; display: grid; place-items: center; color: transparent;
  background: rgba(255, 255, 255, .35); box-shadow: 0 0 0 1.5px rgba(255, 255, 255, .9), 0 2px 6px rgba(0, 0, 0, .25);
  -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
  transition: transform .35s cubic-bezier(.3, 1.4, .5, 1), background-color .2s ease;
}
.pin-dot svg { width: 11px; height: 11px; display: block; }
@media (hover: hover) { .pin:hover .pin-dot { transform: scale(1.15); } }
.pin.selected .pin-dot { background: var(--active); color: var(--active-fg); transform: scale(1.45); box-shadow: 0 0 0 2px #fff, 0 0 0 6px color-mix(in srgb, var(--active) 35%, transparent), 0 4px 12px var(--glow); }
.pin-label {
  position: absolute; bottom: calc(100% - 4px); left: 50%; transform: translateX(-50%); white-space: nowrap;
  font-size: 11.5px; font-weight: 700; color: var(--active-fg); background: var(--active); padding: 3px 8px; border-radius: 999px;
  box-shadow: 0 4px 10px -4px var(--glow); opacity: 0; pointer-events: none; transition: opacity .2s ease;
}
.pin.selected .pin-label, .pin:focus-visible .pin-label { opacity: 1; }
@media (hover: hover) { .pin:hover .pin-label { opacity: 1; } }
@media (hover: hover) { .pin:not(.selected):hover .pin-label { color: var(--fg); background: var(--raised); } }
.pin:disabled { cursor: default; opacity: .5; }
.clear { -webkit-appearance: none; appearance: none; border: 0; background: var(--well); color: var(--fg); font-size: 12px; font-weight: 650; padding: 5px 11px; border-radius: 999px; cursor: pointer; }
.map img[hidden] { display: none; }
.map-empty { display: grid; justify-items: center; gap: 6px; color: var(--muted); font-size: 13px; }
.map-empty[hidden] { display: none; }
.map-empty ha-icon { --mdc-icon-size: 26px; }
.progress {
  position: absolute; left: 10px; bottom: 10px; font-size: 12px; font-weight: 600;
  background: var(--raised); border-radius: 999px; padding: 5px 10px;
}
.progress[hidden] { display: none; }

.rooms-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 26px; }
.hint { font-size: 13px; font-weight: 600; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rooms { display: flex; flex-wrap: wrap; gap: 7px; }
.room {
  display: inline-flex; align-items: center; gap: 6px;
  border: 1px solid transparent; border-radius: 999px; padding: 7px 12px 7px 9px;
  font-size: 12.5px; font-weight: 600; color: var(--fg); background: var(--well);
  transition: background-color .2s ease, color .2s ease;
}
.room.selected { background: var(--active); color: var(--active-fg); }
.room.here { border-color: var(--active); }
.room ha-icon { --mdc-icon-size: 16px; }

.modes { display: flex; gap: 6px; background: var(--well); border-radius: 14px; padding: 4px; }
.mode {
  flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: 5px;
  border: 0; border-radius: 10px; padding: 7px 6px; font-size: 12px; font-weight: 600;
  color: var(--muted); background: transparent; white-space: nowrap; min-width: 0;
}
.mode span { overflow: hidden; text-overflow: ellipsis; }
.mode.selected { background: var(--raised); color: var(--fg); }
.mode[hidden] { display: none; }

.actions { display: grid; grid-template-columns: 2fr 1fr; gap: 8px; }
.primary, .secondary {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  border: 0; border-radius: 16px; padding: 12px; font-weight: 650; font-size: 14px;
}
.primary { background: var(--primary); color: var(--primary-fg); }
.secondary { background: var(--well); color: var(--fg); }

.error { margin: 0; font-size: 13px; color: var(--warn); }

@container (max-width: 420px) {
  .mode span { display: none; }
}

/* Intensity: suction, water, route. */
.settings { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 6px; }
.setting {
  -webkit-appearance: none; appearance: none; border: 0; cursor: pointer; text-align: left; min-width: 0;
  display: grid; gap: 2px; padding: 9px 12px 10px; border-radius: 18px; color: var(--fg);
  background: var(--well); box-shadow: inset 0 0 0 1px var(--rim-low);
  transition: background-color .2s ease, transform .2s;
}
@media (hover: hover) { .setting:hover:not(:disabled) { background: var(--well-hover); } }
.setting:active:not(:disabled) { transform: scale(.97); }
.setting-top { display: flex; align-items: center; gap: 5px; font-size: 11.5px; font-weight: 600; color: var(--muted); }
.setting-top ha-icon { --mdc-icon-size: 14px; }
.setting-value { font-size: 14px; font-weight: 650; letter-spacing: -.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.bars { display: flex; gap: 3px; margin-top: 4px; }
.bars i { flex: 1; height: 4px; border-radius: 999px; background: var(--track); transition: background-color .25s ease; }
.bars i.on { background: var(--active); box-shadow: 0 0 6px -1px var(--glow); }
.settings[hidden], .setting[hidden] { display: none; }
`;var Rt=`.roborock { grid-template-rows: auto minmax(240px, 1fr) auto auto auto auto auto auto; }
.rr-map img { position: static; width: 100%; height: 100%; object-fit: contain; padding: 10px; transition: opacity .4s ease; }
.rr-map { cursor: zoom-in; }
.live {
  position: absolute; top: 10px; right: 10px; display: inline-flex; align-items: center; gap: 6px;
  font-size: 11.5px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase;
  background: var(--raised); color: var(--fg); border-radius: 999px; padding: 5px 10px 5px 8px;
  box-shadow: inset 0 0 0 1px var(--rim-low), 0 6px 14px -8px var(--drop);
}
.live i { width: 8px; height: 8px; border-radius: 50%; background: #30d158; box-shadow: 0 0 0 0 rgba(48, 209, 88, .6); animation: livepulse 1.6s ease-out infinite; }
@keyframes livepulse { 0% { box-shadow: 0 0 0 0 rgba(48, 209, 88, .55); } 100% { box-shadow: 0 0 0 9px rgba(48, 209, 88, 0); } }
.roborock.running .rr-map { box-shadow: inset 0 0 0 2px color-mix(in srgb, #30d158 55%, transparent); }
.rooms[hidden], .modes[hidden] { display: none; }
.room:disabled { opacity: .5; cursor: default; }
@container (min-width: 640px) {
  .roborock {
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
    grid-template-rows: auto auto auto auto auto 1fr auto;
    grid-template-areas: "head head" "map hint" "map rooms" "map modes" "map settings" "map ." "map actions";
    column-gap: 18px;
  }
  .roborock > header { grid-area: head; }
  .roborock > .map { grid-area: map; min-height: 340px; max-height: none; }
  .roborock > .rooms-head { grid-area: hint; }
  .roborock > .rooms { grid-area: rooms; align-content: start; }
  .roborock > .modes { grid-area: modes; }
  .roborock > .settings { grid-area: settings; }
  .roborock > .actions { grid-area: actions; }
  .roborock > .error { grid-column: 1 / -1; }
}
.live[hidden], .progress[hidden] { display: none; }
`;var pe=[{value:"vacuum",label:"Saugen",glyph:"mdi:broom"},{value:"vac_and_mop",label:"Beides",glyph:"mdi:broom"},{value:"mop",label:"Wischen",glyph:"mdi:water"},{value:"smart_mode",label:"Smart",glyph:"mdi:creation"}],Bt={quiet:"Leise",balanced:"Normal",turbo:"Turbo",max:"Max",max_plus:"Max+",smart_mode:"Smart",custom:"Eigene",off:"Aus",mild:"Leicht",standard:"Standard",intense:"Stark",extreme:"Extrem",deep:"Gründlich",deep_plus:"Gründlich+",fast:"Schnell",moderate:"Mittel"},he={docked:"In der Basis",cleaning:"Saugt gerade",paused:"Pausiert",returning:"Fährt zurück zur Basis",idle:"Bereit",error:"Braucht Hilfe",unavailable:"Nicht erreichbar"},It={charging:"lädt",charging_complete:"voll geladen",washing_the_mop:"wäscht den Mopp",emptying_the_bin:"leert den Behälter",drying:"trocknet den Mopp",mapping:"erstellt Karte",segment_cleaning:"reinigt Räume",zoned_cleaning:"reinigt Zone",going_to_wash_the_mop:"fährt zum Moppwaschen"},Vt=[{key:"fan",label:"Saugkraft",glyph:"mdi:fan"},{key:"wisch_intensitat",label:"Wasser",glyph:"mdi:water-outline"},{key:"wisch_modus",label:"Route",glyph:"mdi:vector-polyline"}];class lt extends HTMLElement{root=this.attachShadow({mode:"open"});config;data;n={};modeButtons=new Map;settingButtons=new Map;roomButtons=new Map;selected=new Set;busy=!1;mapSrc="";static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(t){if(!t.entity?.startsWith("vacuum."))throw Error("Bitte eine vacuum-Entität angeben.");this.config={...t},this.n={},this.build(),this.update()}set hass(t){this.data=t,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}getCardSize(){return 6}get obj(){return this.config.entity.split(".")[1]??""}e(t,e=""){return this.data?.states[e?`${t}.${this.obj}_${e}`:this.config.entity]}applyAppearance(){let t=this.n.card;if(!t)return;let e=this.getAttribute("appearance")==="dark";t.classList.toggle("dark",e),t.classList.toggle("light",!e)}build(){if(this.n.card||!this.config?.entity)return;let t=i("style");t.textContent=Dt+Rt+R;let e=i("article","vacuum roborock light");this.n.card=e;let n=i("header"),s=i("div","titles");this.n.name=i("h2"),this.n.status=i("p","status"),s.append(this.n.name,this.n.status),this.n.battery=i("span","chip");let r=i("img","product");r.alt="",gt(r,q("vacuum.webp")),n.append(s,this.n.battery,r);let d=i("div","map rr-map"),h=i("img");h.alt="Reinigungskarte",h.decoding="async",this.n.map=h,this.n.mapEmpty=i("div","map-empty"),this.n.mapEmpty.append(y("mdi:map-outline"),i("span","","Noch keine Karte")),this.n.live=i("span","live"),this.n.live.append(i("i"),i("span","","Live")),this.n.progress=i("div","progress"),d.append(h,this.n.mapEmpty,this.n.live,this.n.progress),d.addEventListener("click",()=>this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:this.config.map||this.config.entity},bubbles:!0,composed:!0})));let p=i("div","rooms-head");this.n.hint=i("span","hint"),this.n.clear=i("button","clear","Zurücksetzen"),this.n.clear.type="button",this.n.clear.addEventListener("click",()=>{this.selected.clear(),this.update()}),p.append(this.n.hint,this.n.clear);let m=i("div","rooms");for(let l of this.config.rooms||[]){let g=i("button","room");g.type="button",g.append(y(l.icon||"mdi:floor-plan"),i("span","",l.name)),g.addEventListener("click",()=>{if(this.selected.has(l.id))this.selected.delete(l.id);else this.selected.add(l.id);this.update()}),m.append(g),this.roomButtons.set(l.id,g)}this.n.rooms=m;let a=i("div","modes");for(let l of pe){let g=i("button","mode");g.type="button",g.append(y(l.glyph),i("span","",l.label)),g.addEventListener("click",()=>void this.call("select","select_option",{entity_id:`select.${this.obj}_reinigungsmodus`,option:l.value})),a.append(g),this.modeButtons.set(l.value,g)}this.n.modes=a;let o=i("div","settings");for(let l of Vt){let g=i("button","setting");g.type="button";let f=i("span","setting-top");f.append(y(l.glyph),i("span","setting-label",l.label));let x=i("span","bars");g.append(f,i("span","setting-value"),x),g.addEventListener("click",()=>void this.stepSetting(l.key)),o.append(g),this.settingButtons.set(l.key,g)}this.n.settings=o;let c=i("div","actions");this.n.primary=i("button","primary"),this.n.primary.type="button",this.n.primary.addEventListener("click",()=>void this.primary()),this.n.dock=i("button","secondary"),this.n.dock.type="button",this.n.dock.append(y("mdi:home-import-outline"),i("span","","Basis")),this.n.dock.addEventListener("click",()=>void this.call("vacuum","return_to_base",{entity_id:this.config.entity})),c.append(this.n.primary,this.n.dock),this.n.error=i("p","error"),this.n.error.hidden=!0,e.append(n,d,p,m,a,o,c,this.n.error),this.root.replaceChildren(t,e),this.applyAppearance()}options(t){if(t==="fan"){let s=this.e("vacuum");return{opts:(s?.attributes.fan_speed_list??[]).filter((d)=>d!=="off"&&d!=="custom"),value:s?.attributes.fan_speed??"",set:(d)=>this.call("vacuum","set_fan_speed",{entity_id:this.config.entity,fan_speed:d})}}let e=this.e("select",t);return{opts:(e?.attributes.options??[]).filter((s)=>s!=="custom"&&s!=="off"),value:e?.state??"",set:(s)=>this.call("select","select_option",{entity_id:`select.${this.obj}_${t}`,option:s})}}async stepSetting(t){let{opts:e,value:n,set:s}=this.options(t);if(!e.length)return;await s(e[(e.indexOf(n)+1)%e.length])}async primary(){let t=this.e("vacuum")?.state;if(t==="cleaning")return this.call("vacuum","pause",{entity_id:this.config.entity});if(t==="paused")return this.call("vacuum","start",{entity_id:this.config.entity});if(this.selected.size){let e=[...this.selected];await this.call("vacuum","send_command",{entity_id:this.config.entity,command:"app_segment_clean",params:[{segments:e,repeat:1}]}),this.selected.clear();return}return this.call("vacuum","start",{entity_id:this.config.entity})}async call(t,e,n){if(this.busy||!this.data)return;this.busy=!0,this.n.error.hidden=!0,this.update();try{await this.data.callService(t,e,n)}catch(s){let r=`Der Roborock hat nicht reagiert: ${s?.message||"bitte nochmal versuchen"}`;this.n.error.textContent=r,this.n.error.hidden=!1,U(this,r)}finally{this.busy=!1,this.update()}}update(){let t=this.n;if(!t.card||!this.data)return;let n=this.e("vacuum")?.state??"unavailable",s=this.e("sensor","status")?.state??"",r=Number.parseFloat(this.e("sensor","batterie")?.state??""),d=this.e("binary_sensor","ladestatus")?.state==="on",h=this.e("sensor","aktueller_raum")?.state??"",p=n==="cleaning"||n==="returning",m=n==="paused";t.name.textContent=this.config.name||"Staubi";let a=n==="cleaning"&&h&&h!=="unknown"&&h!=="unavailable"?` · ${h}`:"",o=It[s]&&!a?` · ${It[s]}`:"";t.status.textContent=(he[n]??I(n))+a+o,t.battery.textContent=Number.isFinite(r)?`${Math.round(r)} %${d?" ⚡":""}`:"",t.battery.hidden=!Number.isFinite(r);let c=this.config.map?this.data.states[this.config.map]:void 0,l=c?.attributes.entity_picture??"",g=l?`${l}${l.includes("?")?"&":"?"}t=${encodeURIComponent(c.state)}`:"";if(g!==this.mapSrc){if(this.mapSrc=g,g){let C=new Image;C.onload=()=>{t.map.src=g},C.src=g}}t.map.hidden=!g,t.mapEmpty.hidden=!!g,t.live.hidden=!p,t.card.classList.toggle("running",p);let f=this.e("sensor","reinigungsbereich")?.state,x=Number.parseFloat(this.e("sensor","reinigungszeit")?.state??""),w=Number.parseFloat(this.e("sensor","reinigungsfortschritt")?.state??""),u=p||m?[Number.isFinite(w)&&w>0?`${Math.round(w)} %`:"",f&&f!=="unknown"?`${f.replace(".",",")} m²`:"",Number.isFinite(x)?`${Math.round(x)} Min.`:""].filter(Boolean):[];t.progress.textContent=u.join(" · "),t.progress.hidden=!u.length;for(let[C,L]of this.roomButtons){let E=(this.config.rooms||[]).find((z)=>z.id===C);L.classList.toggle("selected",this.selected.has(C)),L.classList.toggle("here",p&&E.name===h),L.disabled=p||this.busy||!S(this.data)}let b=(this.config.rooms||[]).filter((C)=>this.selected.has(C.id)).map((C)=>C.name);t.hint.textContent=b.length?b.join(", "):(this.config.rooms||[]).length?"Räume antippen, um nur diese zu reinigen":"",t.clear.hidden=!b.length,t.rooms.hidden=!(this.config.rooms||[]).length;let M=this.e("select","reinigungsmodus")?.state??"";for(let[C,L]of this.modeButtons)L.classList.toggle("selected",M===C),L.disabled=p||this.busy||!S(this.data);t.modes.hidden=!this.e("select","reinigungsmodus");let k=M!=="mop",_=M!=="vacuum";for(let C of Vt){let L=this.settingButtons.get(C.key),{opts:E,value:z}=this.options(C.key),W=E.indexOf(z),ct=C.key==="fan"?k:_;L.hidden=!E.length||!ct,L.querySelector(".setting-value").textContent=W>=0?Bt[E[W]]??E[W]:Bt[z]??"–";let G=L.querySelector(".bars");if(G.childElementCount!==E.length)G.replaceChildren(...E.map(()=>i("i")));[...G.children].forEach((pt,A)=>pt.classList.toggle("on",A<=W)),L.disabled=this.busy||!S(this.data)}let T=t.primary,N=n==="cleaning"?"Pause":m?"Weiter":this.selected.size?`${this.selected.size} ${this.selected.size>1?"Räume":"Raum"} reinigen`:"Alles reinigen";T.replaceChildren(y(n==="cleaning"?"mdi:pause":"mdi:play"),i("span","",N)),T.disabled=this.busy||!S(this.data)||n==="unavailable"||n==="returning",t.dock.disabled=this.busy||!S(this.data)||n==="docked"||n==="returning";let v=this.e("sensor","staubsauger_fehler")?.state;if(!this.busy&&v&&v!=="none"&&v!=="unknown"&&v!=="unavailable")t.error.textContent=I(v),t.error.hidden=!1}}function ge(t){let e=(t.entity+" "+t.name).toLowerCase();return e.includes("homepod")?{file:"homepod-mini.webp",glyph:"mdi:speaker"}:e.includes("sonos")?{file:"sonos-one.webp",glyph:"mdi:speaker"}:/(^|[^a-z])tv([^a-z]|$)/.test(e)?{file:"tv.webp",glyph:"mdi:television"}:{file:"speaker.webp",glyph:"mdi:speaker"}}var jt=["#ff9f0a","#30d158","#bf5af2","#0a84ff","#64d2ff","#ff6482","#5e5ce6","#8e8e93"],kt=[["stone","Stein"],["coffee","Kaffee"],["sky","Tageszeit"]];function me(t){if(t>=21||t<5)return["#0c1030","#3a2a7a","#14407a","#5a2a6e","#07091c"];if(t<8)return["#ffb49a","#c8a6ff","#8fc6ff","#ffd8a8","#e9b8c8"];if(t<17)return["#5fb0ff","#a6ecff","#b7a0ff","#ffd2e2","#8fbff5"];return["#6a45ff","#d04fd8","#ff7d98","#2f6df2","#7b4fe0"]}class Lt extends HTMLElement{root=this.attachShadow({mode:"open"});config={};data;room="home";prefs=Et("flatwhite-home");nodes={};lightTiles=[];navs=[];coffee;tesla;vacuumCard;printerCard;networkCard;tvCard;dishCard;selectedMedia="";mediaSelect;pending=new Set;mediaNodes={};glanceNodes=[];swatches=[];lighting;weatherCard;roomRows=[];speakerButtons=[];actSig="";armedAll=0;shownRoom="";pillFrom;litBefore=new Map;clock;revision="";setConfig(t){Nt(t.photos),this.config={...t},this.selectedMedia=t.media?.[0]?.entity||"",this.revision="",this.build(),this.update()}set hass(t){this.data=t,this.build(),this.update()}connectedCallback(){if(this.build(),this.update(),!this.clock)this.clock=setInterval(()=>{this.update(),this.lighting?.rest()},15000)}disconnectedCallback(){if(this.clock)clearInterval(this.clock);this.clock=void 0,this.lighting?.destroy(),this.lighting=void 0}getCardSize(){return 16}getGridOptions(){return{columns:36,rows:14}}dark(){return this.prefs.appearance==="dark"||this.prefs.appearance!=="light"&&(this.data?.themes?.darkMode??matchMedia("(prefers-color-scheme:dark)").matches)}pillState;springPill(t,e,n,s){let r=this.pillState,d=(f,x,w=1)=>{t.style.left=f+"px",t.style.width=Math.max(8,x-f)+"px",t.style.transform=w===1?"":`scaleY(${w})`};if(r?.raf)cancelAnimationFrame(r.raf);if(!r||s||Math.abs(r.l-e)<0.5&&Math.abs(r.r-n)<0.5&&!r.vl&&!r.vr){this.pillState={l:e,r:n,vl:0,vr:0},d(e,n);return}d(r.l,r.r);let h=(f,x)=>({k:(2*Math.PI/f)**2,c:4*Math.PI*x/f}),p=h(0.3,0.8),m=h(0.46,0.9),a=e>r.l,o=a?m:p,c=a?p:m,l=performance.now(),g=(f)=>{let x=Math.min(0.25,(f-l)/1000);l=f;while(x>0){let u=Math.min(0.004166666666666667,x);x-=u,r.vl+=(-o.k*(r.l-e)-o.c*r.vl)*u,r.l+=r.vl*u,r.vr+=(-c.k*(r.r-n)-c.c*r.vr)*u,r.r+=r.vr*u}let w=Math.abs(r.vl+r.vr)/2;if(Math.abs(r.l-e)<0.3&&Math.abs(r.r-n)<0.3&&Math.abs(r.vl)<6&&Math.abs(r.vr)<6){r.l=e,r.r=n,r.vl=r.vr=0,r.raf=void 0,d(e,n);return}d(r.l,r.r,1-Math.min(0.12,w/8000)),r.raf=requestAnimationFrame(g)};r.raf=requestAnimationFrame(g)}lenses=[];extras=[];build(){if(!this.config.type)return;let t=JSON.stringify(this.config)+this.room;if(this.revision===t)return;this.revision=t;{let v=this.root.querySelector(".dock-pill");if(v)this.pillFrom={left:v.offsetLeft,width:v.offsetWidth}}this.lighting?.destroy();for(let v of this.lenses)v();this.lenses=[],this.root.replaceChildren(),this.nodes={},this.lightTiles=[],this.navs=[],this.mediaNodes={},this.glanceNodes=[],this.swatches=[];let e=i("style");e.textContent=zt+R,this.root.append(e);let n=i("div","home");this.nodes.page=n,this.root.append(n),n.addEventListener("touchstart",()=>{},{passive:!0}),n.addEventListener("input",(v)=>et(v.composedPath()[0]));let s=i("div","backdrop"),r=i("div","bd-sky-layer");this.nodes.sky=r;let d=i("div","backdrop-view");d.append(r,i("div","bd-stone-layer"),i("div","bd-coffee-layer"),i("div","scrim")),s.append(d),n.append(s);let h=i("aside","rail");h.setAttribute("aria-label","Darstellung");let p=F("Darstellung ändern","mdi:theme-light-dark",()=>{let v=this.prefs.appearance==="dark"?"light":this.dark()?"light":"dark",C=()=>{this.prefs.appearance=v,ut("flatwhite-home",this.prefs),this.update()},L=document;if(L.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches)L.startViewTransition(C);else C()},"theme-button");this.nodes.theme=p,h.append(p,i("span","rail-divider"));for(let[v,C]of kt){let L=i("button",`swatch swatch-${v}`);L.type="button",L.title=C,L.setAttribute("aria-label",`Hintergrund: ${C}`),L.addEventListener("click",()=>{this.prefs.backdrop=v,ut("flatwhite-home",this.prefs),this.update()}),this.swatches.push({id:v,button:L}),h.append(L)}n.append(h);let m=i("main");n.append(m);let a=i("header","page-header"),o=i("div");this.nodes.date=i("div","date"),this.nodes.greeting=i("h1"),this.nodes.summary=i("div","summary"),o.append(this.nodes.date,this.nodes.greeting,this.nodes.summary);let c=i("div","header-right");this.nodes.clock=i("div","clock"),this.nodes.clock.setAttribute("aria-hidden","true"),this.nodes.weather=i("button","weather-compact"),this.nodes.weather.setAttribute("aria-label","Wetter öffnen"),this.nodes.weather.addEventListener("click",()=>P(this,this.config.weather||"")),c.append(this.nodes.clock,this.nodes.weather),a.append(o,c),m.append(a),this.nodes.connection=i("span"),this.nodes.activities=i("section","activities"),this.nodes.activities.setAttribute("aria-label","Gerade los"),this.actSig="",m.append(this.nodes.activities);let l=i("div","bento");m.append(l);let g=this.room==="home";if(this.weatherCard=void 0,g&&this.config.weather?.startsWith("weather.")){if(this.weatherCard=new rt,this.weatherCard.setConfig({entity:this.config.weather}),this.data)this.weatherCard.hass=this.data;l.append(this.weatherCard)}if(this.nodes.weather.hidden=!!this.weatherCard,this.roomRows=[],g&&(this.config.rooms||[]).length)l.append(this.buildRooms());let f=!!this.config.coffee?.entity&&(g||this.room===this.place("coffee")),x=(this.config.media||[]).some((v)=>g||v.room===this.room);if(f){if(this.coffee=new Q,this.coffee.setConfig({...this.config.coffee,style:"glass"}),this.data)this.coffee.hass=this.data;l.append(this.coffee)}else this.coffee=void 0;if(x)this.selectedMedia=(this.config.media||[]).find((v)=>v.entity===this.selectedMedia&&(g||v.room===this.room))?.entity||(this.config.media||[]).find((v)=>g||v.room===this.room)?.entity||"",l.append(this.buildMedia());let w=(this.config.lights||[]).filter((v)=>g||v.room===this.room);if(w.length){let v=i("section","lights-section"),C=i("div","section-heading");C.append(i("h2","",g?"Lichter":"Lichter im Raum")),this.nodes.lightCount=i("span"),C.append(this.nodes.lightCount),v.append(C);let L=i("div","lights-grid");{let E=Math.ceil(w.length/6);L.style.setProperty("--cols",String(Math.ceil(w.length/E)))}for(let E of w){let z=i("article","light-tile"),W=i("div","tile-top"),ct=F(`${E.name} einschalten`,E.icon||"mdi:lightbulb-outline",()=>void this.toggleLight(E),"power-toggle"),G=i("div","device-state");W.append(ct,G);let pt=i("button","device-name",E.name);pt.addEventListener("click",()=>P(this,E.entity)),z.append(W,pt);let A,K;if(E.entity.startsWith("light.")){let Mt=i("div","brightness");A=i("input"),A.type="range",A.min="1",A.max="100",A.step="1",A.setAttribute("aria-label",`${E.name} Helligkeit`),A.addEventListener("input",()=>{if(G.textContent=A.value+"%",K)K.textContent=A.value+"%";this.dim(E.entity,Number(A.value))}),A.addEventListener("change",()=>this.dim(E.entity,Number(A.value),!0)),K=i("span","level"),Mt.append(A,K),z.append(Mt)}else z.append(i("div","plug-caption","Steckdose"));L.append(z),this.lightTiles.push({element:z,config:E,state:G,toggle:ct,range:A,level:K})}v.append(L),l.append(v)}this.tesla=void 0,this.vacuumCard=void 0,this.printerCard=void 0,this.networkCard=void 0,this.tvCard=void 0,this.dishCard=void 0;let u=this.tvEntity();if((g||this.room===this.place("tv"))&&u){if(this.tvCard=new at,this.tvCard.setConfig({entity:u,name:"TV",daily:this.config.daily,screen:this.config.tv_screen}),this.data)this.tvCard.hass=this.data;l.append(this.tvCard)}let b=this.dishPrefix();if((g||this.room===this.place("dishwasher"))&&b){if(this.dishCard=new X,this.dishCard.setConfig({prefix:b,name:"Dishwasher"}),this.data)this.dishCard.hass=this.data;l.append(this.dishCard)}if((g||this.room===this.place("tesla"))&&this.config.tesla?.prefix){if(this.tesla=new Y,this.tesla.setConfig(this.config.tesla),this.data)this.tesla.hass=this.data;l.append(this.tesla)}if((g||this.room===this.place("vacuum"))&&this.config.vacuum?.startsWith("vacuum.")){if(this.vacuumCard=new tt,this.vacuumCard.setConfig({entity:this.config.vacuum,name:"Robot vacuum"}),this.data)this.vacuumCard.hass=this.data;l.append(this.vacuumCard)}{let v=this.config.printer?.prefix;if((g||this.room===this.place("printer"))&&v){if(this.printerCard=new J,this.printerCard.setConfig({prefix:v,name:this.config.printer?.name}),this.data)this.printerCard.hass=this.data;l.append(this.printerCard)}if(this.config.network&&(g||this.room===this.place("network"))){if(this.networkCard=new Z,this.networkCard.setConfig(this.config.network),this.data)this.networkCard.hass=this.data;l.append(this.networkCard)}}this.extras=[];{let v=(C,L,E)=>{if(!E||!(g||this.room===this.place(C)))return;let z=L();if(z.setConfig(E),this.data)z.hass=this.data;l.append(z),this.extras.push(z)};v("energy",()=>new nt,this.config.energy),v("roborock",()=>new lt,this.config.roborock),v("climate",()=>new dt,this.config.climate),v("covers",()=>new ot,this.config.covers),v("pets",()=>new st,this.config.pets)}let M=i("section","glances");if((g||this.room===this.place("dishwasher"))&&this.config.dishwasher&&!this.dishPrefix())this.glance(M,"Dishwasher","mdi:dishwasher",this.config.dishwasher,"dishwasher");if((g||this.room===this.place("vacuum"))&&this.config.vacuum&&!this.config.vacuum.startsWith("vacuum."))this.glance(M,"Robot vacuum","mdi:robot-vacuum",this.config.vacuum,"vacuum");if((g||this.room===this.place("tesla"))&&this.config.car_battery&&!this.config.tesla?.prefix)this.glance(M,"Tesla","mdi:car-electric-outline",this.config.car_battery,"car");if(M.childElementCount)l.append(M);if(!l.childElementCount){let v=i("div","empty-room");v.append(y("mdi:home-outline"),i("h2","","Hier gibt es noch nichts zu steuern"),i("p","","Geräte in diesem Raum erscheinen hier, sobald sie zugeordnet sind.")),l.append(v)}l.classList.toggle("room-page",!g);let k=i("div","service-error");k.hidden=!0,k.setAttribute("role","alert"),this.nodes.error=k,m.append(k);let _=i("nav","dock");_.setAttribute("aria-label","Räume");let T=[{id:"home",name:"Übersicht",icon:""},...this.config.rooms||[]];for(let v of T){let C=i("button","nav-item");C.type="button",C.append(i("span","nav-name",v.name));let L=i("span","room-count");L.setAttribute("aria-label","Lichter an"),C.append(L),C.classList.toggle("active",this.room===v.id),C.setAttribute("aria-current",this.room===v.id?"page":"false"),C.addEventListener("click",()=>{this.room=v.id,this.build(),this.update(),this.navs.find((E)=>E.id===v.id)?.button.focus()}),this.navs.push({button:C,id:v.id,count:L}),_.append(C)}let N=i("span","dock-pill");N.setAttribute("aria-hidden","true"),_.prepend(N),m.append(_),this.finishBuild(n,l,_,N)}finishBuild(t,e,n,s){let r=[...t.querySelectorAll(".rail,.dock,.weather-compact,.light-tile,.glance,.media-card,.rooms-card"),...e.querySelectorAll(":scope>flatwhite-weather-card,:scope>flatwhite-coffee-card,:scope>flatwhite-tv-card,:scope>flatwhite-dishwasher-card,:scope>flatwhite-tesla-card,:scope>flatwhite-vacuum-card,:scope>flatwhite-printer-card,:scope>flatwhite-network-card,:scope>flatwhite-energy-card,:scope>flatwhite-pets-card,:scope>flatwhite-covers-card,:scope>flatwhite-climate-card,:scope>flatwhite-roborock-card")];for(let m of r)if(!m.matches(".rail,.dock"))m.classList.add("tiltable");t.addEventListener("pointerdown",(m)=>{let a=m.composedPath().find((c)=>c instanceof HTMLElement&&c.classList?.contains("tiltable"));if(!a)return;a.classList.add("pressed");let o=()=>{a.classList.remove("pressed"),removeEventListener("pointerup",o),removeEventListener("pointercancel",o)};addEventListener("pointerup",o),addEventListener("pointercancel",o)}),this.lighting=new bt(t),this.lighting.setPanels(r);let d=matchMedia("(prefers-reduced-motion: reduce)").matches,h=this.pillFrom,p=this.shownRoom!==this.room;this.shownRoom=this.room,requestAnimationFrame(()=>{let m=n.querySelector(".nav-item.active");if(!m)return;let a=()=>{m.scrollIntoView({block:"nearest",inline:"center"}),this.springPill(s,m.offsetLeft,m.offsetLeft+m.offsetWidth,d)};if(m.offsetWidth)a();else{let c=new ResizeObserver(()=>{if(m.offsetWidth&&m.isConnected)c.disconnect(),a()});c.observe(m)}let o=t.querySelector(".rail");if(this.lenses.push(mt(n,this.root,{bezel:11,scale:44,blur:22})),o)this.lenses.push(mt(o,this.root,{bezel:12,scale:44,blur:18}));if(p&&!d)[...t.querySelector(".page-header").children,...e.children].forEach((l,g)=>l.animate([{opacity:0,transform:"translate3d(0,22px,0) scale(.965)",filter:"blur(10px)"},{opacity:1,transform:"none",filter:"blur(0)"}],{duration:760,delay:Math.min(g,9)*55,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"}))})}activities(){let t=[],e=(a)=>a?this.entity(a)?.state:void 0,n=(this.config.lights||[]).filter((a)=>e(a.entity)==="on");if(n.length){let a=Date.now()-this.armedAll<4000;t.push({key:"lights",tone:"amber",icon:"mdi:lightbulb-on",title:`${n.length} ${n.length===1?"Licht":"Lichter"} an`,detail:a?"Nochmal tippen: alle aus":n.map((o)=>o.name).slice(0,2).join(", ")+(n.length>2?` +${n.length-2}`:""),control:{glyph:a?"mdi:check":"mdi:power",label:a?"Bestätigen: alle Lichter aus":"Alle Lichter aus",run:()=>{if(Date.now()-this.armedAll>4000){this.armedAll=Date.now(),this.actSig="",this.update(),setTimeout(()=>{this.actSig="",this.update()},4100);return}this.armedAll=0;for(let o of n)this.run(o.entity,()=>this.data.callService(o.entity.split(".")[0],"turn_off",{entity_id:o.entity}))}}})}for(let a of this.config.media||[]){let o=this.entity(a.entity);if(o?.state!=="playing"||/tv/i.test(a.entity))continue;t.push({key:"media-"+a.entity,tone:"media",image:o.attributes.entity_picture,icon:"mdi:music",title:o.attributes.media_title||"Läuft",detail:[o.attributes.media_artist,a.name].filter(Boolean).join(" · "),target:".media-card",control:{glyph:"mdi:pause",label:`${a.name} pausieren`,run:()=>void this.run(a.entity,()=>this.data.callService("media_player","media_pause",{entity_id:a.entity}))}});break}let s=this.tvEntity(),r=this.entity(s);if(r&&!["off","unavailable","unknown","standby"].includes(r.state))t.push({key:"tv",tone:"indigo",icon:"mdi:television",title:"Fernseher an",detail:r.attributes.media_title||r.attributes.source||"",target:"flatwhite-tv-card"});let d=this.dishPrefix();if(d){let a=e(`sensor.${d}_operation_state`),o=new Date(e(`sensor.${d}_program_finish_time`)||""),c=Number(e(`sensor.${d}_program_progress`));if(a==="run"||a==="pause"||a==="delayedstart"){let l=Number.isNaN(o.getTime())?NaN:Math.max(0,Math.round((o.getTime()-Date.now())/60000));t.push({key:"dish",tone:"blue",icon:"mdi:dishwasher",title:a==="pause"?"Dishwasher paused":a==="delayedstart"?"Dishwasher starts later":Number.isNaN(l)?"Dishwasher running":`${l>=60?`${Math.floor(l/60)}h ${l%60}m`:`${l} min`} left`,detail:["Dishwasher",Number.isFinite(c)?`${Math.round(c)}%`:""].filter(Boolean).join(" · "),target:"flatwhite-dishwasher-card"})}else if(a==="finished")t.push({key:"dish",tone:"blue",icon:"mdi:dishwasher",title:"Dishwasher finished",detail:"Ready to unload",target:"flatwhite-dishwasher-card"})}{let a=this.config.printer?.prefix,o=a?e(`sensor.${a}_print_status`):void 0;if(a&&(o==="running"||o==="pause"||o==="prepare")){let c=Number(e(`sensor.${a}_print_progress`)),l=Number(e(`sensor.${a}_remaining_time`)),g=Number.isFinite(l)?Math.round(l*60):NaN;t.push({key:"print",tone:"teal",icon:"mdi:printer-3d-nozzle",title:o==="pause"?"Print paused":o==="prepare"?"Print starting":Number.isFinite(g)&&g>0?`${g>=60?`${Math.floor(g/60)}h ${g%60}m`:`${g} min`} left`:"Printing",detail:["3D printer",Number.isFinite(c)?`${Math.round(c)}%`:""].filter(Boolean).join(" · "),target:"flatwhite-printer-card"})}}let h=this.entity(this.config.vacuum);if(h&&["cleaning","returning","paused","error"].includes(h.state)){let a=this.config.vacuum.split(".")[1],o=e(`sensor.${a}_current_room`);t.push({key:"vac",tone:h.state==="error"?"red":"teal",icon:"mdi:robot-vacuum",title:h.state==="cleaning"?"Vacuum cleaning":h.state==="returning"?"Vacuum heading home":h.state==="paused"?"Vacuum paused":"Vacuum needs help",detail:j(o)?o:"Robot vacuum",target:"flatwhite-vacuum-card"})}if(this.entity(this.config.coffee?.entity)?.state==="on")t.push({key:"coffee",tone:"crema",icon:"mdi:coffee",title:"Linea Micra on",detail:"Coffee machine",target:"flatwhite-coffee-card"});let m=this.config.tesla?.prefix;if(m){let a=(e(`sensor.${m}_charging`)||"").toLowerCase(),o=Number(e(`sensor.${m}_battery_level`));if(a==="charging"||a==="starting")t.push({key:"tesla",tone:"green",icon:"mdi:ev-station",title:`Charging${Number.isFinite(o)?` · ${Math.round(o)}%`:""}`,detail:this.config.tesla?.name||"Tesla",target:"flatwhite-tesla-card"});else if(Number.isFinite(o)&&o<=20)t.push({key:"tesla",tone:"red",icon:"mdi:battery-alert-variant-outline",title:`Battery ${Math.round(o)}%`,detail:this.config.tesla?.name||"Tesla",target:"flatwhite-tesla-card"})}{let a=this.config.roborock,o=a?this.entity(a.entity):void 0;if(a&&o&&["cleaning","returning","paused","error"].includes(o.state)){let c=a.entity.split(".")[1],l=e(`sensor.${c}_aktueller_raum`),g=Number(e(`sensor.${c}_reinigungsfortschritt`));t.push({key:"vac",tone:o.state==="error"?"red":"teal",icon:"mdi:robot-vacuum",title:o.state==="cleaning"?`${a.name||"Staubi"} saugt`:o.state==="returning"?`${a.name||"Staubi"} fährt heim`:o.state==="paused"?`${a.name||"Staubi"} pausiert`:`${a.name||"Staubi"} braucht Hilfe`,detail:[j(l)?l:"",Number.isFinite(g)&&g>0?`${Math.round(g)} %`:""].filter(Boolean).join(" · ")||"Saugroboter",target:"flatwhite-roborock-card"})}}{let a=this.config.energy;if(a){let o=Number(e(a.pv)),c=Number(e(a.soc)),l=Number(e(a.grid_export));if(Number.isFinite(o)&&o>0.05)t.push({key:"pv",tone:"amber",icon:"mdi:solar-power-variant",title:`Sonne · ${D(o)}`,detail:[Number.isFinite(c)?`Akku ${Math.round(c)} %`:"",Number.isFinite(l)&&l>0.05?`${D(l)} Einspeisung`:""].filter(Boolean).join(" · ")||"PV-Anlage",target:"flatwhite-energy-card"})}}{let a=this.entity(this.config.lock);if(a&&(a.state==="unlocked"||a.state==="open"||a.state==="jammed")){let o=this.config.lock;t.push({key:"lock",tone:a.state==="jammed"?"red":"indigo",icon:"mdi:lock-open-variant-outline",title:a.state==="jammed"?"Schloss klemmt":"Haustür aufgeschlossen",detail:"Türschloss",control:a.state==="jammed"?void 0:{glyph:"mdi:lock-outline",label:"Abschließen",run:()=>void this.run(o,()=>this.data.callService("lock","lock",{entity_id:o}))}})}}for(let a of this.config.people||[]){let o=this.entity(a.entity);if(!o)continue;let c=(this.data?.user?.name||"").toLowerCase().split(" ")[0];if(c&&a.name.toLowerCase().startsWith(c))continue;let l=o.state==="home"?"zuhause":o.state==="not_home"?"unterwegs":o.state;t.push({key:"p-"+a.entity,tone:"media",image:o.attributes.entity_picture,icon:"mdi:account",title:a.name,detail:l})}return t}renderActivities(){let t=this.nodes.activities;if(!t)return;let e=this.room==="home"?this.activities():[],n=JSON.stringify(e.map((r)=>[r.key,r.title,r.detail,r.image,r.control?.glyph]));if(n===this.actSig)return;this.actSig=n;let s=new Set([...t.children].map((r)=>r.dataset.key));t.replaceChildren(...e.map((r)=>{let d=i("div",`activity tone-${r.tone}`);d.dataset.key=r.key;let h=i("button","activity-main");h.type="button";let p=i("span","activity-icon");if(r.image){let a=i("img");a.alt="",a.src=r.image,p.append(a),p.classList.add("art")}else p.append(y(r.icon||"mdi:circle"));let m=i("span","activity-text");if(m.append(i("span","activity-title",r.title),i("span","activity-detail",r.detail)),h.append(p,m),h.addEventListener("click",()=>{if(r.target)this.root.querySelector(r.target)?.scrollIntoView({behavior:"smooth",block:"center"})}),d.append(h),r.control){let a=F(r.control.label,r.control.glyph,r.control.run,"activity-control");d.append(a)}if(!s.has(r.key)&&s.size+e.length>0&&!matchMedia("(prefers-reduced-motion: reduce)").matches)d.animate([{opacity:0,transform:"scale(.82)",filter:"blur(6px)"},{opacity:1,transform:"none",filter:"blur(0)"}],{duration:520,easing:"cubic-bezier(.3,1.35,.5,1)"});return d})),t.hidden=!e.length}buildRooms(){let t=i("article","rooms-card"),e=i("div","rooms-head");e.append(i("h2","","Räume")),this.nodes.roomsSummary=i("span","rooms-summary"),e.append(this.nodes.roomsSummary),t.append(e);let n=i("div","rooms-list");return(this.config.rooms||[]).forEach((s,r)=>{let d=i("div","room-row");d.style.setProperty("--room",jt[r%jt.length]);let h=i("button","room-open");h.type="button",h.setAttribute("aria-label",`${s.name} öffnen`);let p=i("span","room-icon");p.append(y(s.icon));let m=i("span","room-text"),a=i("span","room-detail");m.append(i("span","room-name",s.name),a),h.append(p,m),h.addEventListener("click",()=>{this.room=s.id,this.build(),this.update(),window.scrollTo({top:0,behavior:"smooth"})});let o=i("span","room-lights"),c=F(`Lichter in ${s.name} schalten`,"mdi:lightbulb-group-outline",()=>void this.toggleRoom(s.id),"room-toggle");d.append(h,o,c),n.append(d),this.roomRows.push({id:s.id,row:d,detail:a,count:o,toggle:c})}),t.append(n),t}roomActivity(t){let e=[],n=(s)=>s?this.entity(s)?.state:void 0;for(let s of this.config.media||[]){if(s.room!==t)continue;let r=n(s.entity);if(r==="playing")e.push(`${s.name.replace(/^Living room /,"")} spielt`);else if(/tv/i.test(s.entity)&&r&&!["off","unavailable","unknown","standby"].includes(r))e.push("Fernseher an")}if(t===this.place("coffee")||t===this.place("dishwasher")){if(t===this.place("coffee")&&n(this.config.coffee?.entity)==="on")e.push("Coffee on");let s=t===this.place("dishwasher")?this.dishPrefix():void 0,r=s?n(`sensor.${s}_operation_state`):void 0;if(r==="run")e.push("Dishwasher running");else if(r==="finished")e.push("Dishwasher finished")}{let s=this.config.printer?.prefix;if(s&&t===this.place("printer")){let r=n(`sensor.${s}_print_status`),d=Number(n(`sensor.${s}_print_progress`));if(r==="running")e.push(Number.isFinite(d)?`Printing ${Math.round(d)}%`:"Printing");else if(r==="pause")e.push("Print paused")}}if(t===this.place("vacuum")){let s=n(this.config.vacuum);if(s&&["cleaning","returning","paused","error"].includes(s))e.push(s==="cleaning"?"Vacuum cleaning":s==="returning"?"Vacuum heading home":s==="paused"?"Vacuum paused":"Vacuum needs help")}{let s=this.config.roborock;if(s&&t===this.place("roborock")){let r=n(s.entity);if(r==="cleaning")e.push(`${s.name||"Staubi"} saugt`);else if(r==="returning")e.push(`${s.name||"Staubi"} fährt heim`)}}if(t===this.place("tesla")&&this.config.tesla?.prefix){let s=(n(`sensor.${this.config.tesla.prefix}_charging`)||"").toLowerCase();if(s==="charging"||s==="starting")e.push(`${this.config.tesla.name||"Car"} charging`)}return e}async toggleRoom(t){let e=(this.config.lights||[]).filter((r)=>r.room===t&&j(this.entity(r.entity)?.state));if(!e.length||!S(this.data))return;let n=e.some((r)=>this.entity(r.entity)?.state==="on"),s=e.filter((r)=>this.entity(r.entity)?.state==="on"===n);this.nodes.error.hidden=!0;for(let r of s)this.intend(r.entity,n?"off":"on");this.update(),await Promise.all(s.map((r)=>this.send(r.entity,n?"turn_off":"turn_on")))}renderRooms(){if(!this.roomRows.length)return;let t=0;for(let e of this.roomRows){let n=(this.config.lights||[]).filter((h)=>h.room===e.id),s=n.filter((h)=>this.entity(h.entity)?.state==="on"),r=this.roomActivity(e.id);if(s.length||r.length)t++;e.row.classList.toggle("lit",s.length>0),e.row.classList.toggle("busy",r.length>0),e.count.textContent=s.length?String(s.length):"",e.count.setAttribute("aria-label",`${s.length} von ${n.length} Lichtern an`),e.count.hidden=!s.length;let d=[...r];if(s.length)d.unshift(s.length===n.length&&n.length>1?"Alle Lichter an":`${s.length} ${s.length===1?"Licht":"Lichter"} an`);{let h=(this.config.rooms||[]).find((m)=>m.id===e.id),p=h?.temp?Number(this.entity(h.temp)?.state):NaN;if(Number.isFinite(p))d.push(`${p.toLocaleString("de-DE",{maximumFractionDigits:1})} °C`)}e.detail.textContent=d.join(" · ")||(n.length?`${n.length} ${n.length===1?"Licht":"Lichter"}, alle aus`:"Ruhig"),e.toggle.hidden=!n.length,e.toggle.classList.toggle("on",s.length>0),e.toggle.setAttribute("aria-pressed",String(s.length>0)),e.toggle.setAttribute("aria-label",s.length?"Lichter aus":"Lichter an"),e.toggle.title=e.toggle.getAttribute("aria-label"),e.toggle.disabled=!S(this.data)}if(this.nodes.roomsSummary)this.nodes.roomsSummary.textContent=t?`${t} aktiv`:"Alles ruhig"}buildMedia(){let t=i("article","media-card"),e=i("div","media-head");e.append(i("h2","","Musik")),t.append(e);let n=i("div","speakers");n.setAttribute("role","radiogroup"),n.setAttribute("aria-label","Lautsprecher"),this.speakerButtons=[];for(let g of this.config.media||[]){if(this.room!=="home"&&g.room!==this.room)continue;let f=i("button","speaker");f.type="button",f.setAttribute("role","radio");let x=i("img","speaker-photo");x.alt="";let w=ge(g),u=i("span","speaker-glyph");u.append(y(w.glyph)),gt(x,q(w.file),u),f.append(x,u,i("span","speaker-name",g.name.replace(/^Living room /,""))),f.addEventListener("click",()=>{this.selectedMedia=g.entity,this.update()}),this.speakerButtons.push({entity:g.entity,button:f}),n.append(f)}n.hidden=this.speakerButtons.length<2,t.append(n);let s=i("div","media-display"),r=i("div","album"),d=i("img");d.alt="Albumcover",d.hidden=!0;let h=i("span","album-fallback");h.append(y("mdi:music")),r.append(d,h);let p=i("div","track");this.mediaNodes.title=i("div","track-title"),this.mediaNodes.artist=i("div","track-artist"),p.append(this.mediaNodes.title,this.mediaNodes.artist),s.append(r,p),t.append(s);{let g=i("div","spotify-devices");g.setAttribute("aria-label","Wiedergabegerät"),this.mediaNodes.devices=g,t.append(g)}this.mediaNodes.art=d,this.mediaNodes.fallback=h;let m=i("div","transport");this.mediaNodes.previous=F("Vorheriger Titel","mdi:skip-previous",()=>void this.media("media_previous_track")),this.mediaNodes.play=F("Wiedergabe / Pause","mdi:play",()=>void this.media("media_play_pause"),"play-button"),this.mediaNodes.next=F("Nächster Titel","mdi:skip-next",()=>void this.media("media_next_track")),m.append(this.mediaNodes.previous,this.mediaNodes.play,this.mediaNodes.next),t.append(m);let a=i("div","volume");a.append(y("mdi:volume-low"));let o=i("input");o.type="range",o.min="0",o.max="100",o.step="1",o.setAttribute("aria-label","Lautstärke");let c=it((g)=>void this.data?.callService("media_player","volume_set",{entity_id:this.selectedMedia,volume_level:g/100}).catch(()=>{}));o.addEventListener("input",()=>{this.mediaNodes.volumeText.textContent=o.value+"%",c(Number(o.value))}),o.addEventListener("change",()=>c(Number(o.value),!0)),this.mediaNodes.volume=o,this.mediaNodes.volumeText=i("span","volume-value"),a.append(o,this.mediaNodes.volumeText),t.append(a);let l=i("button","open-player","Player öffnen");return l.addEventListener("click",()=>P(this,this.selectedMedia)),t.append(l),t}glance(t,e,n,s,r){let d=i("button","glance");d.type="button",d.addEventListener("click",()=>P(this,s));let h=i("span","glance-icon");h.append(y(n));let p=i("div"),m=i("div","glance-state");p.append(i("span","glance-name",e),m);let a=i("span","glance-detail");d.append(h,p,a),t.append(d),this.glanceNodes.push({id:s,state:m,detail:a,kind:r})}optimistic=new Map;entity(t){let e=t?this.data?.states[t]:void 0,n=t?this.optimistic.get(t):void 0;if(!n||!e)return e;let s=n.brightness;if(e.state===n.state&&(s===void 0||n.state!=="on"||Math.abs(Number(e.attributes.brightness||0)-s)<=3)||Date.now()>n.until)return this.optimistic.delete(t),e;return{...e,state:n.state,attributes:{...e.attributes,...s!==void 0?{brightness:s}:{}}}}intend(t,e,n){this.optimistic.set(t,{state:e,brightness:n,until:Date.now()+4000})}async send(t,e,n={}){try{await this.data.callService(t.split(".")[0],e,{entity_id:t,...n})}catch{this.optimistic.delete(t),this.nodes.error.textContent="Das Licht hat nicht reagiert. Bitte nochmal versuchen.",this.nodes.error.hidden=!1,this.update()}}dimmers=new Map;dim(t,e,n=!1){let s=this.entity(t)?.state==="on";if(this.intend(t,"on",Math.round(e*2.55)),!s)this.update();let r=this.dimmers.get(t);if(!r)r=it((d)=>void this.send(t,"turn_on",{brightness_pct:d})),this.dimmers.set(t,r);if(r(e,n),n)this.update()}place(t){return this.config.placement?.[t]??{tv:"living_room",coffee:"kitchen",dishwasher:"kitchen",vacuum:"studio",tesla:"garage",printer:"studio",network:"hallway",energy:"",pets:"living_room",covers:"living_room",climate:"",roborock:"living_room"}[t]}tvEntity(){if(this.config.tv)return this.config.tv;return(this.config.media||[]).find((t)=>/(^|[._ ])tv($|[._ ])/i.test(t.entity)||/\bTV\b/.test(t.name))?.entity}dishPrefix(){return this.config.dishwasher?.match(/^sensor\.(.+)_operation_state$/)?.[1]}update(){if(!this.nodes.page)return;let t=this.dark();this.nodes.page.classList.toggle("dark",t),this.nodes.page.classList.toggle("light",!t),this.nodes.page.style.colorScheme=t?"dark":"light";let e=kt.some(([a])=>a===this.prefs.backdrop)?this.prefs.backdrop:"stone";for(let[a]of kt)this.nodes.page.classList.toggle(`bd-${a}`,a===e);for(let a of this.swatches)a.button.classList.toggle("selected",a.id===e),a.button.setAttribute("aria-pressed",String(a.id===e));{let a=me(new Date().getHours()),o=this.nodes.sky;a.forEach((c,l)=>o.style.setProperty(`--c${(l+1)%5}`,c))}if(this.nodes.theme.setAttribute("aria-label",t?"Heller Modus":"Dunkler Modus"),this.nodes.theme.title=t?"Heller Modus":"Dunkler Modus",this.coffee){if(this.coffee.setAttribute("appearance",t?"dark":"light"),this.data)this.coffee.hass=this.data}if(this.tesla){if(this.tesla.setAttribute("appearance",t?"dark":"light"),this.data)this.tesla.hass=this.data}if(this.vacuumCard){if(this.vacuumCard.setAttribute("appearance",t?"dark":"light"),this.data)this.vacuumCard.hass=this.data}if(this.printerCard){if(this.printerCard.setAttribute("appearance",t?"dark":"light"),this.data)this.printerCard.hass=this.data}if(this.networkCard){if(this.networkCard.setAttribute("appearance",t?"dark":"light"),this.data)this.networkCard.hass=this.data}for(let a of[this.tvCard,this.dishCard,this.weatherCard,...this.extras]){if(!a)continue;if(a.setAttribute("appearance",t?"dark":"light"),this.data)a.hass=this.data}let n=new Date,s=this.data?.locale?.language||navigator.language;this.nodes.date.textContent=new Intl.DateTimeFormat(s,{weekday:"long",day:"numeric",month:"long"}).format(n);let r=n.getHours(),d=this.room==="home"?`${r<5?"Gute Nacht":r<11?"Guten Morgen":r<14?"Mahlzeit":r<18?"Guten Tag":r<22?"Guten Abend":"Gute Nacht"}${((a)=>a?`, ${a}`:"")(this.config.name||this.data?.user?.name?.split(" ")[0]||"")}.`:(this.config.rooms||[]).find((a)=>a.id===this.room)?.name||"Home";this.nodes.greeting.textContent=d,this.nodes.clock.textContent=new Intl.DateTimeFormat(s,{hour:"2-digit",minute:"2-digit"}).format(n);let h=(this.config.lights||[]).filter((a)=>this.entity(a.entity)?.state==="on").length;this.nodes.summary.textContent=!S(this.data)?"Keine Verbindung zu Home Assistant.":this.room==="home"?`${h?`${h} ${h===1?"Licht ist":"Lichter sind"} an`:"Alle Lichter sind aus"}`:(()=>{let a=(this.config.lights||[]).filter((l)=>l.room===this.room),o=a.filter((l)=>this.entity(l.entity)?.state==="on").length,c=(this.config.media||[]).filter((l)=>l.room===this.room).length;return[a.length?`${o?`${o} an`:"Kein Licht an"} · ${a.length} ${a.length===1?"Licht":"Lichter"}`:"",c?`${c} ${c===1?"Lautsprecher":"Lautsprecher & Bildschirme"}`:""].filter(Boolean).join(" · ")||"Noch nichts verbunden"})(),this.nodes.connection.textContent=S(this.data)?"Home Assistant":"Getrennt";for(let a of this.navs)a.count.textContent=a.id==="home"?"":String((this.config.lights||[]).filter((o)=>o.room===a.id&&this.entity(o.entity)?.state==="on").length||"");let p=this.entity(this.config.weather),m=p?.state==="sunny"?"mdi:weather-sunny":p?.state==="rainy"||p?.state==="pouring"?"mdi:weather-rainy":p?.state==="clear-night"?"mdi:weather-night":"mdi:weather-partly-cloudy";this.nodes.weather.replaceChildren(y(m),i("span","weather-temperature",Ct(p?.attributes.temperature)?`${Math.round(Number(p?.attributes.temperature))}${p?.attributes.temperature_unit||"°C"}`:"—"),i("span","weather-description",{sunny:"Sonnig",cloudy:"Bewölkt",partlycloudy:"Teils bewölkt","clear-night":"Klare Nacht",lightning:"Gewitter","lightning-rainy":"Gewitter",snowy:"Schnee",rainy:"Regen",pouring:"Starkregen","snowy-rainy":"Schneeregen",windy:"Windig",fog:"Nebel"}[p?.state||""]||I(p?.state))),this.nodes.weather.disabled=!p;for(let a of this.lightTiles){let o=this.entity(a.config.entity),c=S(this.data)&&j(o?.state),l=o?.state==="on",g=this.litBefore.get(a.config.entity);if(this.litBefore.set(a.config.entity,l),g===!1&&l&&!matchMedia("(prefers-reduced-motion: reduce)").matches)a.toggle.animate([{boxShadow:"0 0 0 0 rgba(255,182,72,.75)"},{boxShadow:"0 0 0 34px rgba(255,182,72,0)"}],{duration:900,easing:"cubic-bezier(.16,1,.3,1)"}),a.element.animate([{filter:"brightness(1.25)"},{filter:"brightness(1)"}],{duration:900,easing:"cubic-bezier(.16,1,.3,1)"});if(a.element.classList.toggle("on",l),a.state.textContent=c?l?a.range&&typeof o?.attributes.brightness==="number"&&o.attributes.brightness>0?Math.round(o.attributes.brightness/255*100)+"%":"An":"Aus":"Offline",a.toggle.disabled=!c,a.toggle.setAttribute("aria-label",`${a.config.name} ${l?"ausschalten":"einschalten"}`),a.toggle.setAttribute("aria-pressed",String(l)),a.range){let f=o?.attributes.supported_color_modes,x=Array.isArray(f)?f.some((u)=>u!=="onoff"):typeof o?.attributes.brightness==="number",w=Math.round(Number(o?.attributes.brightness||0)/255*100);if(a.range.disabled=!c||!x,!a.range.matches(":active"))a.range.value=String(Math.max(1,w));if(a.range.parentElement.hidden=!x,a.level&&!a.range.matches(":active"))a.level.textContent=l?w>0?w+"%":"An":"Aus"}}if(this.nodes.lightCount)this.nodes.lightCount.textContent=`${this.lightTiles.filter((a)=>this.entity(a.config.entity)?.state==="on").length} an`;if(this.mediaNodes.title){let a=this.entity(this.selectedMedia),o=S(this.data)&&j(a?.state),c=a?.state==="playing",l=!!a?.attributes.media_title;this.mediaNodes.title.textContent=a?.attributes.media_title||(!o?"Nicht erreichbar":a?.state==="off"?"Player ist aus":"Gerade läuft nichts"),this.mediaNodes.artist.textContent=a?.attributes.media_artist||a?.attributes.media_album_name||(this.config.media||[]).find((b)=>b.entity===this.selectedMedia)?.name||"";{let b=this.mediaNodes.devices,M=Array.isArray(a?.attributes.source_list)?a.attributes.source_list:[],k=a?.attributes.source,_=JSON.stringify([this.selectedMedia,M,k,o]);if(b&&b.dataset.sig!==_)b.dataset.sig=_,b.hidden=M.length<1,b.replaceChildren(...M.map((T)=>{let N=i("button","device"+(T===k?" selected":""));return N.type="button",N.append(y(/büro|desktop|pc/i.test(T)?"mdi:monitor-speaker":/echo|dot|alexa/i.test(T)?"mdi:speaker-message":"mdi:speaker"),i("span","",T)),N.disabled=!o,N.title=T===k?`Läuft auf ${T}`:`Auf ${T} abspielen`,N.addEventListener("click",()=>{if(T!==k)this.run(this.selectedMedia,()=>this.data.callService("media_player","select_source",{entity_id:this.selectedMedia,source:T}))}),N}));if(k&&this.mediaNodes.artist.textContent&&!this.mediaNodes.artist.textContent.includes(k)&&a?.state!=="idle")this.mediaNodes.artist.textContent+=` · ${k}`}for(let b of this.speakerButtons){let M=b.entity===this.selectedMedia;b.button.classList.toggle("selected",M),b.button.setAttribute("aria-checked",String(M));let k=this.entity(b.entity)?.state;b.button.classList.toggle("playing",k==="playing")}let g=a?.attributes.entity_picture,f=this.mediaNodes.art;if(f.hidden=!g,g&&f.getAttribute("src")!==g)f.src=g;this.mediaNodes.fallback.hidden=!!g;let x=Number(a?.attributes.supported_features||0);for(let[b,M]of[["previous",16],["next",32],["play",c?1:16384]]){let k=this.mediaNodes[b];k.disabled=!o||this.pending.has(this.selectedMedia)||!(x&M)||!c&&!l&&a?.state!=="paused"}this.mediaNodes.play.replaceChildren(y(c?"mdi:pause":"mdi:play")),this.mediaNodes.play.setAttribute("aria-label",c?"Pausieren":"Fortsetzen");let w=this.mediaNodes.volume,u=Math.round(Number(a?.attributes.volume_level||0)*100);if(w.disabled=!o||!(x&4),this.root.activeElement!==w&&!w.matches(":active"))w.value=String(u),this.mediaNodes.volumeText.textContent=o?u+"%":"—"}for(let a of this.glanceNodes){let o=this.entity(a.id);if(a.state.textContent=I(o?.state),a.detail.textContent="",a.kind==="dishwasher"){let c=this.entity(this.config.dishwasher_progress);if(o?.state?.toLowerCase().includes("run")&&j(c?.state))a.detail.textContent=c.state+"%"}if(a.kind==="vacuum"){let c=o?.attributes.battery_level;a.state.textContent=I(o?.state),a.detail.textContent=Ct(c)?c+"%":""}if(a.kind==="car")a.state.textContent=Ct(o?.state)?o.state+"% battery":"Unavailable",a.detail.textContent=I(this.entity(this.config.car_charging)?.state)}this.renderActivities(),this.renderRooms(),ht(this.root)}async run(t,e){if(this.pending.has(t)||!S(this.data))return;this.pending.add(t),this.nodes.error.hidden=!0,this.update();try{await e()}catch{this.nodes.error.textContent="Das hat nicht reagiert. Bitte nochmal versuchen.",this.nodes.error.hidden=!1}finally{this.pending.delete(t),this.update()}}async toggleLight(t){let e=this.entity(t.entity);if(!j(e?.state)||!S(this.data))return;let n=e.state!=="on";this.nodes.error.hidden=!0,this.intend(t.entity,n?"on":"off"),this.update(),await this.send(t.entity,n?"turn_on":"turn_off")}async media(t){if(!j(this.entity(this.selectedMedia)?.state))return;await this.run(this.selectedMedia,()=>this.data.callService("media_player",t,{entity_id:this.selectedMedia}))}}function j(t){return!!t&&t!=="unknown"&&t!=="unavailable"}function Ct(t){return t!==null&&t!==void 0&&t!==""&&Number.isFinite(Number(t))}for(let[t,e]of[["flatwhite-energy-card",nt],["flatwhite-pets-card",st],["flatwhite-covers-card",ot],["flatwhite-climate-card",dt],["flatwhite-roborock-card",lt]])if(!customElements.get(t))customElements.define(t,e);if(!customElements.get("flatwhite-coffee-card"))customElements.define("flatwhite-coffee-card",Q);if(!customElements.get("flatwhite-tesla-card"))customElements.define("flatwhite-tesla-card",Y);if(!customElements.get("flatwhite-vacuum-card"))customElements.define("flatwhite-vacuum-card",tt);if(!customElements.get("flatwhite-tv-card"))customElements.define("flatwhite-tv-card",at);if(!customElements.get("flatwhite-dishwasher-card"))customElements.define("flatwhite-dishwasher-card",X);if(!customElements.get("flatwhite-printer-card"))customElements.define("flatwhite-printer-card",J);if(!customElements.get("flatwhite-network-card"))customElements.define("flatwhite-network-card",Z);if(!customElements.get("flatwhite-weather-card"))customElements.define("flatwhite-weather-card",rt);if(!customElements.get("flatwhite-home-card"))customElements.define("flatwhite-home-card",Lt);var H=window.customCards||(window.customCards=[]);if(!H.some((t)=>t.type==="flatwhite-coffee-card"))H.push({type:"flatwhite-coffee-card",name:"La Marzocco",description:"Micra, original Mini and Mini R. Real finishes and machine controls.",preview:!0});if(!H.some((t)=>t.type==="flatwhite-tesla-card"))H.push({type:"flatwhite-tesla-card",name:"Tesla",description:"Battery, range, charging, lock, sentry, climate and quick actions for a Tesla Fleet car.",preview:!1});if(!H.some((t)=>t.type==="flatwhite-vacuum-card"))H.push({type:"flatwhite-vacuum-card",name:"Robot vacuum",description:"Live map, rooms, start / pause / dock and cleaning mode for Dreame and Mova vacuums.",preview:!1});if(!H.some((t)=>t.type==="flatwhite-tv-card"))H.push({type:"flatwhite-tv-card",name:"TV",description:"Your TV showing today's Two of a Kind illustration, with power, volume, apps and sources.",preview:!1});if(!H.some((t)=>t.type==="flatwhite-dishwasher-card"))H.push({type:"flatwhite-dishwasher-card",name:"Dishwasher",description:"Progress, finish time, programs, options, start and stop for Home Connect dishwashers.",preview:!1});if(!H.some((t)=>t.type==="flatwhite-printer-card"))H.push({type:"flatwhite-printer-card",name:"3D printer",description:"Progress, camera, temperatures and AMS filament for Bambu Lab printers.",preview:!1});if(!H.some((t)=>t.type==="flatwhite-network-card"))H.push({type:"flatwhite-network-card",name:"Network",description:"Internet status, speed test and Tailscale devices.",preview:!1});if(!H.some((t)=>t.type==="flatwhite-weather-card"))H.push({type:"flatwhite-weather-card",name:"Weather",description:"Now, the next hours and the week as temperature-range bars.",preview:!1});if(!H.some((t)=>t.type==="flatwhite-home-card"))H.push({type:"flatwhite-home-card",name:"Flatwhite Home",description:"A personal Home Assistant dashboard with rooms, lights, listening and coffee.",preview:!1});
