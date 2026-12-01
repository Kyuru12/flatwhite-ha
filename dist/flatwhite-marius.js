class K extends HTMLElement{setConfig(e){}set hass(e){}}class Z extends K{}class X extends K{}class q extends K{}class J extends K{}class _ extends K{}class ee extends K{}var Ke=0;function Ge(){let e=navigator.userAgentData?.brands;return(e?e.some((n)=>/Chromium/.test(n.brand)):/\bChrome\/\d/.test(navigator.userAgent))&&!matchMedia("(prefers-reduced-transparency: reduce)").matches}function Ze(e,t,n,s){let r=document.createElement("canvas");r.width=e,r.height=t;let d=r.getContext("2d"),h=d.createImageData(e,t),c=e/2,m=t/2,a=Math.min(n,c,m);for(let o=0;o<t;o++)for(let l=0;l<e;l++){let p=l+0.5-c,g=o+0.5-m,u=Math.abs(p)-(c-a),v=Math.abs(g)-(m-a),x=Math.max(u,0),f=Math.max(v,0),b=Math.hypot(x,f),L=a-b-Math.min(Math.max(u,v),0),y,H;if(b>0)y=x/b,H=f/b;else if(u>v)y=1,H=0;else y=0,H=1;y*=Math.sign(p)||1,H*=Math.sign(g)||1;let T=Math.max(0,1-L/s),N=T*T*(3-2*T),w=(o*e+l)*4;h.data[w]=128-y*N*127,h.data[w+1]=128-H*N*127,h.data[w+2]=128,h.data[w+3]=255}return d.putImageData(h,0,0),r.toDataURL("image/png")}function ge(e,t,n={}){if(!Ge()||/[?&]nolens/.test(location.search))return()=>{};let{bezel:s=16,scale:r=34,blur:d=10,saturate:h=1.7}=n,c=`fw-lens-${++Ke}`,m=document.createElementNS("http://www.w3.org/2000/svg","svg");m.setAttribute("width","0"),m.setAttribute("height","0"),m.setAttribute("aria-hidden","true"),m.style.cssText="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";let a=document.createElementNS("http://www.w3.org/2000/svg","filter");a.id=c,a.setAttribute("filterUnits","userSpaceOnUse"),a.setAttribute("primitiveUnits","userSpaceOnUse"),a.setAttribute("color-interpolation-filters","sRGB"),a.setAttribute("x","0"),a.setAttribute("y","0");let o=document.createElementNS("http://www.w3.org/2000/svg","feGaussianBlur");o.setAttribute("in","SourceGraphic"),o.setAttribute("stdDeviation",String(d)),o.setAttribute("result","frost");let l=document.createElementNS("http://www.w3.org/2000/svg","feImage");l.setAttribute("x","0"),l.setAttribute("y","0"),l.setAttribute("preserveAspectRatio","none"),l.setAttribute("result","map");let p=document.createElementNS("http://www.w3.org/2000/svg","feDisplacementMap");p.setAttribute("in","frost"),p.setAttribute("in2","map"),p.setAttribute("scale",String(r)),p.setAttribute("xChannelSelector","R"),p.setAttribute("yChannelSelector","G"),p.setAttribute("result","bent");let g=document.createElementNS("http://www.w3.org/2000/svg","feColorMatrix");g.setAttribute("in","bent"),g.setAttribute("type","saturate"),g.setAttribute("values",String(h)),a.append(o,l,p,g),m.append(a),t.append(m);let u="",v=()=>{let f=Math.round(e.offsetWidth),b=Math.round(e.offsetHeight);if(!f||!b||`${f}x${b}`===u)return;u=`${f}x${b}`;let L=parseFloat(getComputedStyle(e).borderTopLeftRadius)||0;for(let y of[a,l])y.setAttribute("width",String(f)),y.setAttribute("height",String(b));l.setAttribute("href",Ze(f,b,L,s)),e.style.setProperty("backdrop-filter",`url(#${c})`),e.style.setProperty("-webkit-backdrop-filter",`url(#${c})`),e.classList.add("lensed")},x=new ResizeObserver(()=>requestAnimationFrame(v));return x.observe(e),v(),()=>{x.disconnect(),m.remove(),e.classList.remove("lensed"),e.style.removeProperty("backdrop-filter"),e.style.removeProperty("-webkit-backdrop-filter")}}function i(e,t="",n){let s=document.createElement(e);if(t)s.className=t;if(n!==void 0)s.textContent=n;return s}function k(e){let t=document.createElement("ha-icon");return t.setAttribute("icon",e),t}function P(e,t,n,s="icon-button"){let r=i("button",s);return r.type="button",r.setAttribute("aria-label",e),r.title=e,r.append(k(t)),r.addEventListener("click",n),r}function D(e,t){if(t)e.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}function j(e){return!e||e==="unknown"||e==="unavailable"?"Nicht erreichbar":e.replace(/_/g," ").replace(/^./,(t)=>t.toUpperCase())}function z(e){return!!e&&e.connection?.connected!==!1}function G(e,t){e.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}function Me(e){try{return JSON.parse(localStorage.getItem(e)||"{}")}catch{return{}}}function ue(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function te(e){let t=e;if(!t||t.tagName!=="INPUT"||t.type!=="range")return;let n=Number(t.min||0),s=Number(t.max||100);t.style.setProperty("--v",`${Math.max(0,Math.min(100,(Number(t.value)-n)/(s-n||1)*100))}%`)}function he(e){for(let t of e.querySelectorAll("input[type=range]"))te(t)}function ie(e,t=300){let n=0,s,r=0;return(d,h=!1)=>{if(r=d,s!==void 0)clearTimeout(s),s=void 0;let c=()=>{n=Date.now(),s=void 0,e(r)},m=t-(Date.now()-n);if(h||m<=0)c();else s=window.setTimeout(c,m)}}var Ee=`:host {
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
`;var I=`/*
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
`;var He="/local/flatwhite-home/photos";function Ne(e){if(e)He=e.replace(/\/$/,"")}function me(e){return`${He}/${e}`}var Te=new Map;function fe(e){let t=Te.get(e);if(!t)t=new Promise((n)=>{let s=new Image;s.onload=()=>n(!0),s.onerror=()=>n(!1),s.src=e}),Te.set(e,t);return t}function Se(e,t,n){if(e.dataset.photo===t)return;if(e.dataset.photo=t,e.hidden=!0,n)n.hidden=!1;fe(t).then((s)=>{if(e.dataset.photo!==t)return;if(e.hidden=!s,n)n.hidden=s;if(s)e.src=t})}var Je={left:0.833,top:1.689,width:98.333,height:90.203},_e=[["Netflix","Netflix"],["YouTube AdFree","YouTube"],["YouTube","YouTube"],["Prime Video","Prime"],["Disney+","Disney+"],["Apple TV","Apple TV"],["NOW","NOW"],["Live TV","Live TV"]],$e=new Set(["a","an","and","of","the","in","on","at","to","for","with","by","or"]);function et(e){return e.replace(/\.webp$/i,"").replace(/^\d+-/,"").split("-").map((t,n)=>n>0&&$e.has(t)?t:t.charAt(0).toUpperCase()+t.slice(1)).join(" ")}class ae extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};busy=!1;dailyDay="";setVolume=ie((e)=>void this.call("volume_set",{volume_level:e/100}));static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.entity?.startsWith("media_player."))throw Error("Select the TV media player.");this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}getCardSize(){return 6}getGridOptions(){return{columns:12,rows:5,min_columns:6,min_rows:4}}get tv(){return this.data?.states[this.config.entity]}get site(){return(this.config.daily||"").replace(/\/$/,"")}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.entity)return;let e=i("style");e.textContent=Ee+I;let t=i("article","tv light");this.nodes.card=t;let n=i("header"),s=i("div","titles");this.nodes.name=i("h2"),this.nodes.status=i("p","status"),s.append(this.nodes.name,this.nodes.status),this.nodes.power=i("button","power"),this.nodes.power.type="button",this.nodes.power.append(k("mdi:power")),this.nodes.power.addEventListener("click",()=>void this.togglePower()),n.append(s,this.nodes.power);let r=i("div","set"),d=i("div","frame drawn"),h=i("img","photo");h.alt="",h.hidden=!0;let c=i("div","screen"),m=me("tv.webp");fe(m).then((g)=>{if(!g)return;let u=this.config.screen??Je;h.src=m,h.hidden=!1,d.classList.remove("drawn"),c.style.left=`${u.left}%`,c.style.top=`${u.top}%`,c.style.width=`${u.width}%`,c.style.height=`${u.height}%`});let a=i("img","art");a.alt="",a.decoding="async",a.addEventListener("error",()=>{a.hidden=!0}),a.addEventListener("load",()=>{a.hidden=!1}),this.nodes.art=a,c.append(a),d.append(h,c),r.append(d),this.nodes.caption=i("a","caption"),this.nodes.caption.href=this.site,this.nodes.caption.target="_blank",this.nodes.caption.rel="noopener",r.append(this.nodes.caption);let o=i("div","controls");this.nodes.mute=i("button","round"),this.nodes.mute.type="button",this.nodes.mute.addEventListener("click",()=>void this.call("volume_mute",{is_volume_muted:!this.tv?.attributes.is_volume_muted}));let l=i("input","volume");l.type="range",l.min="0",l.max="100",l.setAttribute("aria-label","Lautstärke"),l.addEventListener("input",()=>{this.nodes.volumeLabel.textContent=`${l.value}%`,te(l),this.setVolume(Number(l.value))}),l.addEventListener("change",()=>this.setVolume(Number(l.value),!0)),this.nodes.volume=l,this.nodes.volumeLabel=i("span","volume-label"),this.nodes.play=i("button","round"),this.nodes.play.type="button",this.nodes.play.addEventListener("click",()=>void this.call("media_play_pause")),o.append(this.nodes.mute,l,this.nodes.volumeLabel,this.nodes.play);let p=i("select","source");p.setAttribute("aria-label","Quelle"),p.addEventListener("change",()=>{if(p.value)this.call("select_source",{source:p.value})}),this.nodes.source=p,this.nodes.apps=i("div","apps"),this.nodes.error=i("p","error"),this.nodes.error.setAttribute("role","alert"),this.nodes.error.hidden=!0,t.append(n,r,o,this.nodes.apps,p,this.nodes.error),this.root.replaceChildren(e,t),this.applyAppearance(),this.loadDaily()}async loadDaily(){let e=new Date().toISOString().slice(0,10);if(e===this.dailyDay)return;if(!this.site){this.nodes.caption.hidden=!0,this.nodes.art.hidden=!0,this.dailyDay=e;return}this.dailyDay=e,this.nodes.art.src=`${this.site}/latest.webp?d=${e}`,this.nodes.caption.textContent="Two of a Kind";try{let n=await(await fetch(`${this.site}/history.json?d=${e}`,{cache:"no-store"})).json(),s=n[n.length-1];if(s?.file)this.nodes.caption.textContent=`Two of a Kind · ${et(s.file)}`}catch{}}async call(e,t={}){if(this.busy||!this.data)return;this.busy=!0,this.setError(""),this.update();try{await this.data.callService("media_player",e,{entity_id:this.config.entity,...t})}catch(n){let s=`The TV didn't respond: ${n?.message||"try again"}`;this.setError(s),G(this,s)}finally{this.busy=!1,this.update()}}togglePower(){return this.call(this.tv?.state==="off"||this.tv?.state==="unavailable"?"turn_on":"turn_off")}setError(e){if(!this.nodes.error)return;this.nodes.error.textContent=e,this.nodes.error.hidden=!e}update(){if(!this.nodes.card||!this.data)return;this.loadDaily();let e=this.nodes,t=this.tv,n=t?.state??"unavailable",s=n!=="off"&&n!=="unavailable"&&n!=="standby",r=t?.attributes??{};e.name.textContent=this.config.name||"TV";let d=r.media_title||r.app_name||r.source;e.status.textContent=s?["An",d].filter(Boolean).join(" · "):n==="unavailable"?"Nicht erreichbar":"Aus",e.card.classList.toggle("on",s),e.power.classList.toggle("active",s),e.power.setAttribute("aria-label",s?"Fernseher aus":"Fernseher an"),e.power.setAttribute("aria-pressed",String(s)),e.power.disabled=this.busy||!z(this.data)||n==="unavailable";let h=Math.round(Number(r.volume_level??0)*100),c=e.volume,m=this.root.activeElement===c||c.matches(":active");if(!m)c.value=String(h);e.volumeLabel.textContent=`${m?c.value:h}%`,c.disabled=!s||!z(this.data);let a=!!r.is_volume_muted;e.mute.replaceChildren(k(a?"mdi:volume-off":"mdi:volume-high")),e.mute.setAttribute("aria-label",a?"Ton an":"Stumm"),e.mute.disabled=!s||this.busy;let o=n==="playing";e.play.replaceChildren(k(o?"mdi:pause":"mdi:play")),e.play.setAttribute("aria-label",o?"Pause":"Abspielen"),e.play.disabled=!s||this.busy;let l=r.source_list??[],p=e.source,g=l.join("|");if(p.dataset.sig!==g){p.dataset.sig=g;let b=i("option","","Weitere Quellen");b.value="",b.disabled=!0,p.replaceChildren(b,...l.map((L)=>{let y=i("option","",L);return y.value=L,y}))}p.hidden=!l.length;let u=_e.filter(([b])=>l.includes(b)),v=new Set,x=u.filter(([,b])=>v.has(b)?!1:(v.add(b),!0)),f=x.map(([b])=>b).join("|");if(e.apps.dataset.sig!==f)e.apps.dataset.sig=f,e.apps.replaceChildren(...x.map(([b,L])=>{let y=i("button","app",L);return y.type="button",y.dataset.source=b,y.addEventListener("click",()=>void this.call("select_source",{source:b})),y}));for(let b of e.apps.querySelectorAll(".app"))b.classList.toggle("selected",b.dataset.source===r.source),b.disabled=!s||this.busy;e.apps.hidden=!x.length,he(this.root),p.value=r.source&&l.includes(r.source)&&!x.some(([b])=>b===r.source)?r.source:"",p.disabled=!s||this.busy}}var ze=`:host { display: block; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Segoe UI", sans-serif; -webkit-font-smoothing: antialiased; }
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
`;class be{host;panels=[];rects=new Map;light={x:0,y:0};target={x:0,y:0};raf=0;dirty=!0;pointerInside=!1;release;canHover=matchMedia("(hover: hover) and (pointer: fine)").matches;still=matchMedia("(prefers-reduced-motion: reduce)").matches;constructor(e){this.host=e;let t=this.restPoint();this.light={...t},this.target={...t},e.addEventListener("pointermove",this.onMove,{passive:!0}),e.addEventListener("pointerleave",this.onLeave,{passive:!0}),e.addEventListener("pointerdown",this.onDown,{passive:!0}),document.addEventListener("scroll",this.invalidate,{passive:!0,capture:!0}),window.addEventListener("resize",this.invalidate,{passive:!0})}destroy(){cancelAnimationFrame(this.raf),this.host.removeEventListener("pointermove",this.onMove),this.host.removeEventListener("pointerleave",this.onLeave),this.host.removeEventListener("pointerdown",this.onDown),document.removeEventListener("scroll",this.invalidate,{capture:!0}),window.removeEventListener("resize",this.invalidate)}setPanels(e){this.panels=e,this.invalidate()}rest(){if(this.release)return;if(this.canHover&&this.pointerInside)return;this.target=this.restPoint(),this.kick()}restPoint(){let e=new Date,t=Math.max(0,Math.min(1,(e.getHours()+e.getMinutes()/60-7)/13));return{x:innerWidth*(0.08+0.84*t),y:-innerHeight*(0.12+0.3*Math.sin(Math.PI*t))}}invalidate=()=>{this.dirty=!0,this.kick(!0)};onMove=(e)=>{if(e.pointerType==="mouse"&&this.canHover)this.pointerInside=!0,this.target={x:e.clientX,y:e.clientY-120},this.kick()};onLeave=()=>{this.pointerInside=!1,this.target=this.restPoint(),this.kick()};onDown=(e)=>{if(e.pointerType==="mouse")return;if(this.target={x:e.clientX,y:e.clientY-60},this.release)clearTimeout(this.release);this.release=setTimeout(()=>{this.release=void 0,this.target=this.restPoint(),this.kick()},1400),this.kick()};rect(e){let t=this.rects.get(e);if(!t||this.dirty){if(this.dirty)this.rects.clear(),this.dirty=!1;t=e.getBoundingClientRect(),this.rects.set(e,t)}return t}kick(e=!1){if(this.raf)return;this.raf=requestAnimationFrame(()=>this.frame(e))}frame(e){this.raf=0;let t=this.still?1:0.16;this.light.x+=(this.target.x-this.light.x)*t,this.light.y+=(this.target.y-this.light.y)*t;for(let s of this.panels){if(!s.isConnected)continue;let r=this.rect(s);if(r.bottom<-200||r.top>innerHeight+200)continue;let d=r.left+r.width/2,h=r.top+r.height/2,c=d-this.light.x,m=h-this.light.y,a=Math.hypot(c,m)||1,o=s.style;o.setProperty("--px",`${(this.light.x-r.left).toFixed(1)}px`),o.setProperty("--py",`${(this.light.y-r.top).toFixed(1)}px`),o.setProperty("--ang",`${(Math.atan2(-m,-c)*180/Math.PI+90).toFixed(1)}deg`),o.setProperty("--sx",(c/a).toFixed(3)),o.setProperty("--sy",(m/a).toFixed(3))}if(Math.abs(this.target.x-this.light.x)+Math.abs(this.target.y-this.light.y)>0.6&&!e)this.kick()}}var Fe=`:host { display: block; height: 100%; container-type: inline-size; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Segoe UI", sans-serif; -webkit-font-smoothing: antialiased; }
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
`;var at={sunny:["mdi:weather-sunny","mdi:weather-night","#ffb340"],"clear-night":["mdi:weather-night","mdi:weather-night","#b7c4ff"],partlycloudy:["mdi:weather-partly-cloudy","mdi:weather-night-partly-cloudy","#ffb340"],cloudy:["mdi:weather-cloudy","mdi:weather-cloudy","#9aa7b9"],fog:["mdi:weather-fog","mdi:weather-fog","#9aa7b9"],rainy:["mdi:weather-rainy","mdi:weather-rainy","#3d9bff"],pouring:["mdi:weather-pouring","mdi:weather-pouring","#2f7fe0"],lightning:["mdi:weather-lightning","mdi:weather-lightning","#ffcc00"],"lightning-rainy":["mdi:weather-lightning-rainy","mdi:weather-lightning-rainy","#ffcc00"],snowy:["mdi:weather-snowy","mdi:weather-snowy","#9fd4ff"],"snowy-rainy":["mdi:weather-snowy-rainy","mdi:weather-snowy-rainy","#9fd4ff"],hail:["mdi:weather-hail","mdi:weather-hail","#9fd4ff"],windy:["mdi:weather-windy","mdi:weather-windy","#7fd1c7"],"windy-variant":["mdi:weather-windy-variant","mdi:weather-windy-variant","#7fd1c7"],exceptional:["mdi:alert-circle-outline","mdi:alert-circle-outline","#ff6b5a"]},nt={sunny:"Sonnig","clear-night":"Klar",partlycloudy:"Teils bewölkt",cloudy:"Bewölkt",fog:"Nebel",rainy:"Regen",pouring:"Starkregen",lightning:"Gewitter","lightning-rainy":"Gewitter",snowy:"Schnee","snowy-rainy":"Schneeregen",hail:"Hagel",windy:"Windig","windy-variant":"Windig",exceptional:"Unwetter"};function Pe(e){let t=[[-5,[94,92,230]],[3,[90,200,250]],[10,[52,199,89]],[16,[255,214,10]],[22,[255,159,10]],[30,[255,69,58]]];if(e<=t[0][0])return`rgb(${t[0][1]})`;for(let n=1;n<t.length;n++){let[s,r]=t[n],[d,h]=t[n-1];if(e<=s){let c=(e-d)/(s-d);return`rgb(${h.map((m,a)=>Math.round(m+(r[a]-m)*c)).join(",")})`}}return`rgb(${t[t.length-1][1]})`}function rt(e){let t=e.getHours();return t<7||t>=19}class ne extends HTMLElement{root=this.attachShadow({mode:"open"});config={entity:""};data;nodes={};daily=[];hourly=[];fetchedFor="";fetchedAt=0;timer;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.entity?.startsWith("weather."))throw Error("Select a weather entity.");this.config={...e},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){if(this.build(),this.update(),!this.timer)this.timer=setInterval(()=>{this.fetchedAt=0,this.update()},1800000)}disconnectedCallback(){if(this.timer)clearInterval(this.timer);this.timer=void 0}getCardSize(){return 5}get entity(){return this.data?.states[this.config.entity]}get locale(){return this.data?.locale?.language||navigator.language}applyAppearance(){let e=this.nodes.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.nodes.card||!this.config.entity)return;let e=i("style");e.textContent=Fe+I;let t=i("article","weather light");this.nodes.card=t;let n=i("button","now");n.type="button",n.setAttribute("aria-label","Wetterdetails öffnen"),n.addEventListener("click",()=>D(this,this.config.entity)),this.nodes.glyph=i("span","glyph");let s=i("div","reading");this.nodes.temp=i("span","temp"),this.nodes.cond=i("span","cond"),this.nodes.range=i("span","range"),s.append(this.nodes.temp,this.nodes.cond,this.nodes.range),n.append(this.nodes.glyph,s),this.nodes.facts=i("div","facts"),this.nodes.hours=i("div","hours"),this.nodes.hours.setAttribute("aria-label","Nächste Stunden");let r=i("div","left");r.append(n,this.nodes.facts,this.nodes.hours),this.nodes.days=i("div","days"),this.nodes.days.setAttribute("aria-label","Nächste Tage"),t.append(r,this.nodes.days),this.root.replaceChildren(e,t),this.applyAppearance()}async fetchForecasts(){let e=this.entity;if(!e||!this.data?.callWS)return;let t=`${this.config.entity}|${e.last_changed??""}`;if(this.fetchedFor===t&&Date.now()-this.fetchedAt<1800000)return;this.fetchedFor=t,this.fetchedAt=Date.now();let n=async(s)=>{try{return(await this.data.callWS({type:"call_service",domain:"weather",service:"get_forecasts",service_data:{type:s},target:{entity_id:this.config.entity},return_response:!0}))?.response?.[this.config.entity]?.forecast??[]}catch{return[]}};[this.daily,this.hourly]=await Promise.all([n("daily"),n("hourly")]),this.render()}update(){if(!this.nodes.card||!this.data)return;this.fetchForecasts(),this.render()}look(e="",t=new Date){let[n,s,r]=at[e]??["mdi:weather-cloudy","mdi:weather-cloudy","#9aa7b9"];return{glyph:rt(t)?s:n,tint:r}}render(){let e=this.nodes,t=this.entity;if(!e.card||!t)return;let n=t.attributes,s=n.temperature_unit||"°C",r=new Date,d=t.state,h=this.look(d,r);e.glyph.replaceChildren(k(h.glyph)),e.glyph.style.setProperty("--tint",h.tint),e.temp.textContent=Number.isFinite(Number(n.temperature))?`${Math.round(Number(n.temperature))}°`:"–",e.cond.textContent=nt[d]??d.replace(/-/g," ");let c=this.daily[0];e.range.textContent=c?`H ${Math.round(c.temperature??0)}°  L ${Math.round(c.templow??0)}°`:"";let m=[];if(Number.isFinite(Number(n.wind_speed))){let f=i("span","fact"),b=k("mdi:navigation");b.style.transform=`rotate(${(Number(n.wind_bearing)||0)+180}deg)`,f.append(b,i("span","",`${Math.round(Number(n.wind_speed))} ${n.wind_speed_unit||"km/h"}`)),f.title="Wind",m.push(f)}if(Number.isFinite(Number(n.humidity))){let f=i("span","fact");f.append(k("mdi:water-percent"),i("span","",`${Math.round(Number(n.humidity))}%`)),f.title="Luftfeuchte",m.push(f)}if(Number.isFinite(Number(n.uv_index))){let f=i("span","fact");f.append(k("mdi:sun-wireless-outline"),i("span","",`UV ${Math.round(Number(n.uv_index))}`)),f.title="UV-Index",m.push(f)}e.facts.replaceChildren(...m);let a=new Intl.DateTimeFormat(this.locale,{hour:"2-digit"}),o=this.hourly.filter((f)=>new Date(f.datetime).getTime()>r.getTime()-1800000).slice(0,10);e.hours.replaceChildren(...o.map((f,b)=>{let L=new Date(f.datetime),y=i("div","hour"),H=this.look(f.condition,L),T=i("span","hglyph");T.style.setProperty("--tint",H.tint),T.append(k(H.glyph));let N=(f.precipitation??0)>=0.2?i("span","rain",`${(f.precipitation??0).toFixed(1)}`):i("span","rain","");return y.append(i("span","htime",b===0?"Jetzt":a.format(L)),T,N,i("span","htemp",`${Math.round(f.temperature??0)}°`)),y})),e.hours.hidden=!o.length;let l=this.daily.slice(0,6),p=Math.min(...l.map((f)=>f.templow??f.temperature??0)),g=Math.max(...l.map((f)=>f.temperature??0)),u=Math.max(1,g-p),v=new Intl.DateTimeFormat(this.locale,{weekday:"short"}),x=Number(n.temperature);e.days.replaceChildren(...l.map((f,b)=>{let L=new Date(f.datetime),y=i("div","day"),H=this.look(f.condition,new Date(L.setHours(12))),T=i("span","dglyph");T.style.setProperty("--tint",H.tint),T.append(k(H.glyph));let N=f.templow??f.temperature??0,w=f.temperature??0,M=i("span","bar"),A=i("span","fill");if(A.style.left=`${(N-p)/u*100}%`,A.style.right=`${100-(w-p)/u*100}%`,A.style.background=`linear-gradient(90deg, ${Pe(N)}, ${Pe(w)})`,M.append(A),b===0&&Number.isFinite(x)){let E=i("span","dot");E.style.left=`${Math.max(0,Math.min(100,(x-p)/u*100))}%`,E.title=`Now ${Math.round(x)}°`,M.append(E)}let C=(f.precipitation??0)>=0.5?`${Math.round(f.precipitation??0)} mm`:"";return y.append(i("span","dname",b===0?"Heute":v.format(new Date(f.datetime))),T,i("span","drain",C),i("span","dlow",`${Math.round(N)}°`),M,i("span","dhigh",`${Math.round(w)}°`)),y})),e.days.hidden=!l.length,e.card.setAttribute("aria-label",`Weather: ${e.temp.textContent}${s.replace("°","")}, ${e.cond.textContent}`)}}var De=`:host {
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
`;class O extends HTMLElement{root=this.attachShadow({mode:"open"});config;data;card;busy=!1;static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){this.config={...e},this.card=void 0,this.mount(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.mount(),this.update()}getCardSize(){return 5}mount(){if(this.card||!this.config)return;let e=i("style");e.textContent=De+this.styles+I;let t=i("article",`fw ${this.kind} light`);this.card=t,this.build(t),this.root.replaceChildren(e,t),this.applyAppearance()}update(){if(this.card&&this.data)this.render()}applyAppearance(){if(!this.card)return;let e=this.getAttribute("appearance")==="dark";this.card.classList.toggle("dark",e),this.card.classList.toggle("light",!e)}st(e){return e?this.data?.states[e]:void 0}num(e){let t=Number.parseFloat(this.st(e)?.state??"");return Number.isFinite(t)?t:NaN}ok(e){let t=this.st(e)?.state;return!!t&&t!=="unavailable"&&t!=="unknown"}async call(e,t,n){if(!this.data)return;try{await this.data.callService(e,t,n)}catch(s){G(this,`Das hat nicht geklappt: ${s?.message||"bitte nochmal versuchen"}`)}}}var ot=()=>new Intl.NumberFormat("de-DE",{maximumFractionDigits:1,minimumFractionDigits:0});function V(e,t=1){return new Intl.NumberFormat("de-DE",{maximumFractionDigits:t,minimumFractionDigits:0}).format(e)}function B(e){if(!Number.isFinite(e))return"–";let t=Math.abs(e);return t<1?`${Math.round(t*1000)} W`:`${ot().format(t)} kW`}function dt(e){let t=new Date(e??"");if(Number.isNaN(t.getTime()))return"";return new Intl.DateTimeFormat("de-DE",{hour:"2-digit",minute:"2-digit"}).format(t)}function ve(e){let t=new Date(e??"");if(Number.isNaN(t.getTime()))return"";let n=Math.round((Date.now()-t.getTime())/60000);if(n<1)return"gerade eben";if(n<60)return`vor ${n} Min.`;let s=Math.round(n/60);if(s<24)return`vor ${s} Std.`;let r=Math.round(s/24);return r===1?"gestern":`vor ${r} Tagen`}function xe(e){let t=new Date(e??"");if(Number.isNaN(t.getTime()))return"";let n=dt(e),s=new Date,r=new Date;if(r.setDate(s.getDate()+1),t.toDateString()===s.toDateString())return`${n} Uhr`;if(t.toDateString()===r.toDateString())return`morgen ${n}`;return`${new Intl.DateTimeFormat("de-DE",{weekday:"short"}).format(t)} ${n}`}var Be=`.energy { min-height: 380px; }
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
`;var we={pv:[50,16],grid:[14,56],battery:[86,56],home:[50,84]};class re extends O{get kind(){return"energy"}get styles(){return Be}n={};lines={};build(e){let t=this.config,n=i("header"),s=i("div","titles");this.n.title=i("h2","",t.name||"Energie"),this.n.status=i("p","status"),s.append(this.n.title,this.n.status),this.n.autarky=i("span","chip"),n.append(s,this.n.autarky);let r=i("div","flow"),d=document.createElementNS("http://www.w3.org/2000/svg","svg");d.setAttribute("viewBox","0 0 100 100"),d.setAttribute("preserveAspectRatio","none"),d.classList.add("wires");for(let o of["pv","grid","battery"]){let[l,p]=we[o],[g,u]=we.home,v=document.createElementNS("http://www.w3.org/2000/svg","path"),x=o==="pv"?`M${l} ${p} L${g} ${u}`:`M${l} ${p} Q${l} ${u} ${g} ${u}`;v.setAttribute("d",x),v.classList.add("wire");let f=document.createElementNS("http://www.w3.org/2000/svg","path");f.setAttribute("d",x),f.classList.add("pulse",`pulse-${o}`),d.append(v,f),this.lines[o]=f}r.append(d);let h=(o,l,p,g)=>{let u=i("button",`node node-${o}`);u.type="button";let[v,x]=we[o];u.style.left=`${v}%`,u.style.top=`${x}%`;let f=i("span","bubble");f.append(k(l));let b=i("span","node-value"),L=i("span","node-label",p);u.append(f,b,L),u.addEventListener("click",()=>D(this,g)),this.n[`${o}Value`]=b,this.n[`${o}Label`]=L,this.n[o]=u,r.append(u)};h("pv","mdi:solar-power-variant","Sonne",t.pv),h("grid","mdi:transmission-tower","Netz",t.grid_import),h("battery","mdi:home-battery-outline","Akku",t.soc),h("home","mdi:home-outline","Haus",t.load);let c=i("span","soc-ring");this.n.battery.querySelector(".bubble").append(c),this.n.ring=c;let m=i("div","stats"),a=(o,l,p)=>{if(!p)return;let g=i("button","stat well");g.type="button",g.append(i("span","label",l),this.n[o]=i("span","value")),g.addEventListener("click",()=>D(this,p)),m.append(g)};a("pvToday","PV heute",t.pv_today),a("loadToday","Verbrauch",t.load_today),a("importToday","Bezug",t.import_today),a("exportToday","Einspeisung",t.export_today),e.append(n,r,m)}render(){let e=this.config,t=Math.max(0,this.num(e.pv)||0),n=Math.max(0,this.num(e.load)||0),s=Math.max(0,this.num(e.grid_import)||0),r=Math.max(0,this.num(e.grid_export)||0),d=this.num(e.battery)||0;if(e.battery_invert)d=-d;let h=this.num(e.soc);this.n.pvValue.textContent=B(t),this.n.homeValue.textContent=B(n),this.n.gridValue.textContent=s>0.01?B(s):r>0.01?B(r):"0 W",this.n.gridLabel.textContent=s>0.01?"Bezug":r>0.01?"Einspeisung":"Netz",this.n.batteryValue.textContent=Number.isFinite(h)?`${Math.round(h)} %`:"–",this.n.batteryLabel.textContent=d>0.01?`lädt ${B(d)}`:d<-0.01?`liefert ${B(d)}`:"Akku",this.n.ring.style.setProperty("--soc",`${Number.isFinite(h)?h:0}`);let c=[["pv",t,!1],["grid",s>0.01?s:r,r>0.01&&s<=0.01],["battery",Math.abs(d),d>0.01]];for(let[l,p,g]of c){let u=this.lines[l],v=p>0.01;u.classList.toggle("on",v),u.classList.toggle("reverse",g),u.style.setProperty("--dur",`${Math.max(0.6,3.2-Math.min(p,6)*0.45)}s`),this.n[l].classList.toggle("active",v)}this.n.home.classList.toggle("active",n>0.01),this.n.status.textContent=t>0.05?r>0.05?`Sonne liefert ${B(t)} · ${B(r)} gehen ins Netz`:`Sonne liefert ${B(t)}`:s>0.05?`Haus braucht ${B(n)}, ${B(s)} aus dem Netz`:d<-0.05?"Akku versorgt das Haus":"Gerade ruhig";let m=this.num(e.load_today),a=this.num(e.import_today);if(Number.isFinite(m)&&Number.isFinite(a)&&m>0.1){let l=Math.max(0,Math.min(100,Math.round((1-a/m)*100)));this.n.autarky.textContent=`${l} % autark heute`,this.n.autarky.hidden=!1}else this.n.autarky.hidden=!0;let o=(l)=>{let p=this.num(l);return Number.isFinite(p)?`${V(p,p<10?1:0)} kWh`:"–"};if(this.n.pvToday)this.n.pvToday.textContent=o(e.pv_today);if(this.n.loadToday)this.n.loadToday.textContent=o(e.load_today);if(this.n.importToday)this.n.importToday.textContent=o(e.import_today);if(this.n.exportToday)this.n.exportToday.textContent=o(e.export_today)}}var Re=`.pets-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; flex: 1; }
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
`;class se extends O{get kind(){return"pets"}get styles(){return Re}nodes=[];summary;build(e){let t=i("header"),n=i("div","titles");this.summary=i("p","status"),n.append(i("h2","",this.config.name||"Katzen"),this.summary),t.append(n);let s=i("div","pets-grid");this.nodes=[];for(let r of this.config.pets||[]){let d=r.prefix,h=i("div","pet well"),c=i("button","pet-top");c.type="button",c.addEventListener("click",()=>D(this,`sensor.${d}_nachste_futterungszeit`));let m=i("span","avatar"),a=i("img");a.alt="";let o=i("span","avatar-glyph");o.append(k("mdi:cat")),a.addEventListener("error",()=>{a.hidden=!0,o.hidden=!1}),a.addEventListener("load",()=>{a.hidden=!1,o.hidden=!0}),m.append(a,o);let l=i("span","pet-text");l.append(i("span","pet-name",r.name));let p=i("span","pet-today");l.append(p),c.append(m,l);let g=i("div","pet-rows"),u=i("div","row"),v=i("div","row");g.append(u,v);let x=i("div","pet-warn"),f=i("button","secondary feed");f.type="button";let b={root:h,img:a,glyph:o,today:p,next:u,last:v,warn:x,feed:f,armed:0,fed:0};f.addEventListener("click",()=>this.feed(r,b)),h.append(c,g,x,f),s.append(h),this.nodes.push(b)}e.append(t,s)}feed(e,t){let n=e.feed||`button.${e.prefix}_manuell_futtern`;if(Date.now()-t.armed>4000){t.armed=Date.now(),this.render(),setTimeout(()=>this.render(),4100);return}t.armed=0,t.fed=Date.now(),this.call("button","press",{entity_id:n}),this.render(),setTimeout(()=>this.render(),3100)}render(){let e=0;(this.config.pets||[]).forEach((n,s)=>{let r=this.nodes[s];if(!r)return;let d=n.prefix,h=this.st(n.avatar||`image.${d}_avatar`)?.attributes.entity_picture;if(h&&r.img.getAttribute("src")!==h)r.img.src=h;if(!h)r.img.hidden=!0,r.glyph.hidden=!1;let c=this.num(`sensor.${d}_heutige_futtermenge_gewicht`),m=this.num(`sensor.${d}_futterzeiten_heute`);if(c>0)e++;r.today.textContent=Number.isFinite(c)?c>0?`heute ${V(c,0)} g${m>0?` · ${m}×`:""}`:"heute noch nichts":"–";let a=this.st(`sensor.${d}_nachste_futterungszeit`)?.state,o=this.num(`sensor.${d}_nachste_futtermenge_gewicht`);r.next.replaceChildren(k("mdi:clock-outline"),i("span","",a&&xe(a)?`Nächste: ${xe(a)}${Number.isFinite(o)?` · ${V(o,0)} g`:""}`:"Kein Plan aktiv"));let l=this.st(`sensor.${d}_last_feed_time`)?.state,p=this.num(`sensor.${d}_letzte_futtermenge_gewicht`);r.last.replaceChildren(k("mdi:history"),i("span","",l&&ve(l)?`Zuletzt ${ve(l)}${Number.isFinite(p)?` · ${V(p,0)} g`:""}`:"–"));let g=[],u=this.st(`sensor.${d}_batterielevel`)?.state,v=this.num(`sensor.${d}_batterie`);if(u==="low"||Number.isFinite(v)&&v>0&&v<20)g.push("Batterie schwach");let x=this.num(`sensor.${d}_verbleibende_tage_trockenmittel`);if(Number.isFinite(x)&&x<=0)g.push("Trockenmittel wechseln");r.warn.replaceChildren(...g.length?[k("mdi:alert-circle-outline"),i("span","",g.join(" · "))]:[]),r.warn.hidden=!g.length;let f=Date.now()-r.armed<4000,b=Date.now()-r.fed<3000;r.feed.replaceChildren(k(b||f?"mdi:check":"mdi:food-drumstick-outline"),i("span","",b?"Futter kommt":f?"Nochmal tippen zum Füttern":"Jetzt füttern")),r.feed.classList.toggle("armed",f),r.feed.disabled=this.st(n.feed||`button.${d}_manuell_futtern`)?.state==="unavailable"});let t=(this.config.pets||[]).length;if(this.summary)this.summary.textContent=e===t&&t?"Alle haben heute schon gefressen":e?`${e} von ${t} heute gefüttert`:"Heute noch keine Mahlzeit"}}var ye=`header .round { width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; padding: 0; }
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
`;class oe extends O{get kind(){return"covers"}get styles(){return ye}rows=[];n={};build(e){let t=this.config,n=i("header"),s=i("div","titles");this.n.status=i("p","status"),s.append(i("h2","",t.name||"Rollläden"),this.n.status);let r=t.covers.map((c)=>c.entity).join(","),d=t.covers.map((c)=>c.entity);this.n.allUp=P("Alle hoch","mdi:arrow-up",()=>void this.call("cover","open_cover",{entity_id:d}),"round icon-button"),this.n.allDown=P("Alle runter","mdi:arrow-down",()=>void this.call("cover","close_cover",{entity_id:d}),"round icon-button"),n.append(s,this.n.allUp,this.n.allDown);let h=i("div","list");this.rows=[];for(let c of t.covers){let m=i("div","item well"),a=i("button","item-name");a.type="button",a.addEventListener("click",()=>D(this,c.entity));let o=i("span","item-state"),l=i("span","item-text");l.append(i("span","item-title",c.name),o);let p=i("span","item-icon");p.append(k("mdi:window-shutter")),a.append(p,l);let g=i("span","bar"),u=i("span","bar-fill");g.append(u);let v=i("div","ctl"),x=P(`${c.name} hoch`,"mdi:chevron-up",()=>void this.call("cover","open_cover",{entity_id:c.entity}),"mini"),f=P(`${c.name} stopp`,"mdi:stop",()=>void this.call("cover","stop_cover",{entity_id:c.entity}),"mini"),b=P(`${c.name} runter`,"mdi:chevron-down",()=>void this.call("cover","close_cover",{entity_id:c.entity}),"mini");v.append(x,f,b),m.append(a,g,v),h.append(m),this.rows.push({id:c.entity,state:o,fill:u,up:x,stop:f,down:b})}e.append(n,h)}render(){let e=0,t=0;for(let s of this.rows){let r=this.st(s.id),d=r?.state??"unavailable",h=Number(r?.attributes.current_position),c=d==="closed"?0:d==="open"?Number.isFinite(h)&&h>0?h:100:Number.isFinite(h)?h:50;if(d==="open")e++;if(d==="opening"||d==="closing")t++;s.state.textContent={open:c>=99?"Offen":`${Math.round(c)} % offen`,closed:"Geschlossen",opening:"Fährt hoch …",closing:"Fährt runter …",unavailable:"Nicht erreichbar"}[d]??d,s.fill.style.width=`${Math.max(0,Math.min(100,c))}%`;let m=d==="unavailable";s.up.disabled=m||d==="opening"||d==="open"&&c>=99,s.down.disabled=m||d==="closing"||d==="closed",s.stop.disabled=m||!(d==="opening"||d==="closing")}let n=this.rows.length;this.n.status.textContent=t?`${t} ${t===1?"fährt":"fahren"} gerade`:e===0?"Alle geschlossen":e===n?"Alle offen":`${e} von ${n} offen`}}class de extends O{get kind(){return"climate"}get styles(){return ye}rows=[];pending=new Map;status;build(e){let t=this.config,n=i("header"),s=i("div","titles");this.status=i("p","status"),s.append(i("h2","",t.name||"Heizung"),this.status),n.append(s);let r=i("div","list");this.rows=[];for(let d of t.rooms){let h=i("div","item well climate-row"),c=i("button","item-name");c.type="button",c.addEventListener("click",()=>D(this,d.entity));let m=i("span","item-icon");m.append(k("mdi:radiator"));let a=i("span","item-text"),o=i("span","item-state");a.append(i("span","item-title",d.name),o),c.append(m,a);let l=i("div","ctl"),p=P(`${d.name} kälter`,"mdi:minus",()=>this.step(d.entity,-1),"mini"),g=i("span","target"),u=P(`${d.name} wärmer`,"mdi:plus",()=>this.step(d.entity,1),"mini");l.append(p,g,u),h.append(c,l),r.append(h),this.rows.push({id:d.entity,root:h,current:o,target:g,minus:p,plus:u,flame:m})}e.append(n,r)}step(e,t){let n=this.st(e);if(!n)return;let s=Number(n.attributes.target_temp_step)>=0.5?Number(n.attributes.target_temp_step):0.5,r=Number(n.attributes.min_temp??5),d=Number(n.attributes.max_temp??25),h=this.pending.get(e),c=h?h.value:Number(n.attributes.temperature),m=Number.isFinite(c)?c:20,a=Math.max(r,Math.min(d,Math.round((m+t*s)/s)*s));if(h)clearTimeout(h.timer);let o=window.setTimeout(()=>{this.pending.delete(e);let l={entity_id:e,temperature:a};if(n.state==="off")l.hvac_mode="heat";this.call("climate","set_temperature",l)},900);this.pending.set(e,{value:a,timer:o}),this.render()}render(){let e=0;for(let t of this.rows){let n=this.st(t.id),s=Number(n?.attributes.current_temperature),r=this.pending.get(t.id),d=r?r.value:Number(n?.attributes.temperature),h=n?.state==="off",c=n?.attributes.hvac_action==="heating";if(c)e++;t.current.textContent=`${Number.isFinite(s)?`${V(s)} °C`:"–"}${h?" · aus":c?" · heizt":""}`,t.target.textContent=h&&!r?"Aus":Number.isFinite(d)?`${V(d)}°`:"–",t.root.classList.toggle("heating",c),t.root.classList.toggle("off",h&&!r),t.flame.replaceChildren(k(c?"mdi:fire":h?"mdi:radiator-off":"mdi:radiator"));let m=!n||n.state==="unavailable";t.minus.disabled=m||h,t.plus.disabled=m}if(this.status)this.status.textContent=e?`${e} ${e===1?"Raum heizt":"Räume heizen"} gerade`:"Alle Räume auf Temperatur"}}var Ie=`:host {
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
`;var Ve=`.roborock { grid-template-rows: auto minmax(240px, 1fr) auto auto auto auto auto auto; }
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

/* Szene oben rechts */
.scene { position: relative; height: 112px; width: 170px; flex: none; margin: -6px -4px -10px 0; }
@container (min-width: 640px) { .scene { height: 132px; width: 210px; margin: -10px 0 -14px 0; } .scene-robot { height: 44px !important; } }
.scene img { position: absolute; display: block; pointer-events: none; filter: drop-shadow(0 8px 10px rgba(0, 0, 0, .18)); }
.scene-station { height: 100%; right: 0; bottom: 0; transition: opacity .3s ease; }
.scene-robot { height: 38px; left: 0; bottom: 0; opacity: 0; transform: translateX(40px) scale(.9); transition: opacity .4s ease, transform .9s cubic-bezier(.3, 1.2, .4, 1); }
.scene[data-state="cleaning"] .scene-robot, .scene[data-state="out"] .scene-robot, .scene[data-state="returning"] .scene-robot { opacity: 1; transform: none; }
.scene[data-state="cleaning"] .scene-robot { animation: staubi 7s ease-in-out infinite; }
.scene[data-state="returning"] .scene-robot { animation: heim 2.4s ease-in-out infinite; }
@keyframes staubi {
  0% { transform: translate(0, 0) rotate(0deg); }
  25% { transform: translate(18px, -3px) rotate(6deg); }
  50% { transform: translate(4px, -6px) rotate(-4deg); }
  75% { transform: translate(-6px, -2px) rotate(3deg); }
  100% { transform: translate(0, 0) rotate(0deg); }
}
@keyframes heim { 0% { transform: translateX(0); } 70% { transform: translateX(26px); } 100% { transform: translateX(26px); opacity: .3; } }
@media (prefers-reduced-motion: reduce) { .scene .scene-robot { animation: none !important; } }
@container (max-width: 420px) { .scene { height: 78px; width: 116px; } .scene-robot { height: 26px; } }
`;var ke="data:image/webp;base64,UklGRrYyAABXRUJQVlA4WAoAAAAQAAAAWQEAtwEAQUxQSMsRAAAB76embQOmKX/k64+IFEHzbgYTjtw2ciTLVTOb///gqZ5Qm28R/Z8ALYOjs5YUcRyjaAFFdIo20Atc9vDw7+Kv59Gq/JRSkq0mLpYfkj+C2+BMA99uld3B/nHxHNcWqFIPV35Z5xYeJZBH3VU5QZlxSGhkkASQuZc2SSBt0FYG47aNHEn9l727F3TxGRETwNmy2+AGkwurgyXDrTakTFEyxUvg+bgtU4x/APNvwm2ZYmOAB7C4gQCfxqukLa5sLrgd7laws/QYj1riom1bddxaY619JJcchhYzhJmZOfFlvvcxMzMzMzNjmBPHYWYy1Xvh5DouO0ymKktnr/UhlaRz9i6rPiNiAnzbtm3atrVtqdTWusYYc661bR/Ztm3f0Q77CvbZsm3btqZta7iVsnED6TAiJoA0lSpF6btDPoNaZNB9lppS9+K7xlzoHbXxTy+vVqO3+G5fUio0WXP7rxEi2Q4ImFUysFQmfsa8tyZOcelD/DML/sX6Mv3/l9Ucml/75q1Xfn3NwlMuOMIU8UMOZEZVOfG8I8h2iJHuhRWoLb3YZRpx+druLhXBUtiyJxVPvQMr31z0qcUAb+y1FynHAbr0/kI1WMkhnimNcNYx57vse6HL0KBB/cuCcgDBBynoHcELKKWXaAppK4hmSeCzf/z31LDTX6iDiCMDDNEdzEUVcBdh5hZsq+ZHOOwnzyDiIFqJMNoaD0+I5UWMo04jSmDkF7aT1yAcOQeU2UDH81J8LrIhdONTPeuBhpKRZPwDGiY6nodWfDjwUYmFamrJ199G5wM2RsckpCSc37GGkMoFv3/qYqKFdJj+mggjEA75sVV/dwkuyWiHl6Wzz6d+9gIshQiqUNNN9LwVILWLdeYKPaM359WvY/Szj9L0QDs4Visd+OTvZygqgjQKr5Hxw+8yhCJgjHekNsKCT0+LQFLXbevwmgh7XM56Q9TGnEBdRYjAVHc3vAYBQeCroJUVQ6KsQFkVP2lIY2eqVrTh/YQ0PmfcpALhNGtY653JLaDDch441vBWGgodHRI22WGuI99wBMhQVCl1EGlefgGlDJRU4W/J/KX7MnBUYXAoWaFIX9H2dzgsjjvehw/nbqccAsGn1KdR3laI7Ny5XbwXB/wMlYSrhW7n+IDLMdywTrtYtpjmElL+Nv9frGFzWfzPt0M8RYROzsSZrT23qyuMPjmW74hCaJM/zX9XKRXDFXVJP+DU3799V19KmT73Lbz+W6VVeTbQ+tc0q9oHCaeK1wqpk8fCKpjD6xSryqtmWCW8uZNySvnvu0mn8DCH1VIsS+VseudCOqWMtRsXsboprazKamHViE3PkEY517J4lDIK9hIbcdpH1DNSyRjup4Ry/eBZmGG065Yd0CkFGuDgSpRR4vDYgU6pNtB1CB25yhpUGQVT0Oc1DEYpBCdQugCYCuVFeQMGxyt0IuoAPnDtWl86UWOANkLocQCxeoSyKXnquHp2R+4lbSo2L6oDHUJP6NmMGv6vuJLm0+z/4GBhs3A33jUfQj0DULH9QJRMMLcrY9fOSJs8dkGch87S7BH1AOWSycTLYl08icwumzaJ8/9vtwmC0J08fLaVTGPeo9i82JB5HOmC6QyXnZW9qlu8h0ElaNG7DdsomcI0MMJlie/h08xc8vDhKqxH8TjNJBCld/JYdTLR50Lgcsf7WDqrUskNkw3vkd2ORxlEgkln1lrpdyRT0dfVlEgF12J97MFkYTPex0wlvEm/y4NKIn0MPLCrT42cLZMyHayv47HxyNfV+mAmEij9dtxBimR9Nd6kRJrbF8zw2LlnABMJnuorcsNSXx61+nK2jgOPtS905yZKIgsbH8L6cN3yOCkRMvkR3gcwxmMVBpyK5N6fcxehUZNBXyyLjBsoBtgQSOxsRPpyOX46yiEo6N/krVcjLRobAKLhcIXOQ9gANZMI7awbRHjCIqTFgMJDlERmg8BGLG7pYMfXQyHjyS3q/UXuPNKVQc76HcqgMUbiOQwcdYByyvvVmxkMEtYPBHQoLKzEB5s5hLcYuHieppDIYMkD1Qnk7NiGDwIbAoFN1/6f2iDVjmwi/QFh8GonXrEKYgGF20OpwwY5/40OVlxG+AOTDLWhsA6ncygMI+OpHS3tqe7Y3dhgxakzgb6x+jY+GMQCBjcYZtRzlD8jH0rjAdKe4rDLMGCGvgM3tQsfSu8PKEMt9g7hT2s4yR3n+pJHWY0PA8aBvYF7seEUAs9lqNWduo3BHo/DIfIE+koYEmy0x3jjY/WhOPe62vPUu0N7VsQdaAjDdfl4grLHh6UTz0vK8yZDl31wV7gCH5L4A5Q6eMHwH3LclUYF+4o6Lh+8jg/J2XB+K3N00wtiQ4KJT6oDhTBsURXciT40Gp3IoE6LKsvsxHHWIkNzxltX3hh3oUMjTD5LegNzqTBMXlNlTqzCeTrCnEY1J05EWePFjpXY8Eze2NG0QcrN+PAgOsSVJpVWb457JcJBcxpSiXIdaY1x55bgFcDigLXO5lKoMHLrSl/SQEG1bflVvGlV4/3Ks6Q0yr14FSS7K6QRf6qyW6JJg+xOxTGcoJRxtm6VarJtfyVSGZNnX1KrhOARShkQqn8ca1s12KjNU5UVR1dCGedupKKBh/d0aQzsQQ2nONvZUl2wkxLGio/uJFbVcwcpjLM6KlUXpyuEiTzmhVc1cP1yX7p4uzyDQPX9FF/b8XoKKq/uxGOkLcYzB6hURyxtpmQx1uyHUsOKi5abLNGPoKCOQzzxRhtUKfmZZoN6Ni6gTIncP/a3UpMhLtjRUpRSvm0FtS34vlaeeBHvlbI2orvt7FIT2GZOfQP/ojSJ3P5O4fWBi/d2aQkYtZaVXZQnrXo14jrSEuH5mtUUTYWb8ToV7MuwBFrUOnLbYl+aWL1gMkVT95rF8k7KEmnUy7vT95OOuLy1UbxOwAhJTV7fIFazzhJoCHU/4Yl7zYrLaZYota/CUedKtG6jkATeoeYVR49GSdKoW8b21yMlsbpBjLF0Tv1qRRKdeh6vWeNSyhDXjx/DagaLSCpj1L9ZMkaCnSORe3cGr1ly39EuBXGej0rNi8NLgaItEhzN42iZQBteoBSZW7/qhkdIQQJ3Y3UDphiqrMETmCgCc6l/ckd1ingCxaZqhpQxAZhv+Bm57/Vgtas4vZ/SA9pG/as7/CiDIEKaEwxNZU2RThLFJYQg/50EnMXQ7YlMDHFJojixFH5IM4mM57a2lMNlywY8AUVdJ9Zhacz0gEJIMniB0sM8jca9pB5jpDrFzuIFNJGJHslKQhLJ/UtduQEt0iy2rDbsjInAJNBzTjJlR/Urq4hJVH/mZgY1iLWv40kQeRI7x1ok2+RwXtwhyUzlMJ7cGjyN5BaaGuITpFpsqnBDbsYTgbnAzGhvbRZLpOL4IUqLKIE/eyd4Km33JtIKD2z8r3/USKqBX/ztqQCqPpj+95UP7CRlm7t+ObOSpo9/BxTR03F8/ldE/fivZtnAX0tzZ0nS4nT/aksZoO2R1CVAKI+u0EHIY4hnBVKrH3gkyinU3oqUCpmio2TDF2WwsPkeYh6USykVkPbHZHMFGyXkY6IDngtn/2rIIOTSuO94Vy60swGjQMXI1dbwXBQ2TpFLL1avZ3BBsoHUScqFsXxAQ0W1cTwfExU8xHuxXDjbCBGAFtk0bqNXwS0fMClUbEhOWpiQ3PdOsFxUO/IW6UFxuC3k48TrJsCInMYIFTMrNXFhnBXeMiG4Ds9HcRNhwnayOkPFaV7W0gQrczLEo1u7tMB0/BmN+YC1NUTsdMjrxAQhq8F+ygPLS+Na0oO5eYERGjoPIXkpEx7JTfNA+S4sL0sewP5kteJThAelZCXr5zQL1I45xUI+Wn3+XRkWQLNBRoO3n18eGN+A5OT7VYi4P1n9euChctb+UXKhw0e/SeeBsKTl2aCGDYQH0G6TTeFTlXgoZePzaC6Un8UgAi4LkVzAEjJ2yGizoZy1Eubh+Vh0QfmilpIHif03aCZASTbNB5FsUIvIaDEfrbkgtv/xaC6W0oY9jkTyIHx+Q6oAvpNMKl9ZyHBBYi5gCRmFb8Rz0WyAhWQzfOhINlaF8Gy83wb1YxebZMHkH4QLwoK9PQ/4Mjr67mRRfO+3V8gQ5ZsIOVBf/qlqMsCYkMdLqpAx8Lk9OpIB4ZjQAcYCObTmYYQN0pl7GSE9tSNPr2YDqt+ApVfIRb4eOghHFZ5e6WdKQ0eNy07ykJrY/AtdCGgcRfLKCfvGEML5hkJSg0sQhCy4YF6pqelJzE6Wjc8R0tK45DSCEs7R6omxohVRMvApKyUpb36ZWUqxPY8iKYnhFHS2Yq8TRFNSOWcsyuwEwgr3lPAvN5mtVL94oUk6Yntf6jpbgekZhHTUD1/mMmtRht+mSEc4251ZS9Px3VSS8eaXhdlLl3IeyUhcfho6e0FHv1UaqTTkc3RkFiOGm9FU8C+JMovpvLsYSUPYY5nLbAYxrpCQRsFP3jU0N/wSJ83APyJQ0+Qz+7gkobt9AjngkP0sCeWwL1aTo/RPoikEvotCTpdjRFJo8rekHQWfbnUkgdBcRdgBMkWCwt47aHaI7XEGWj+oJfy01jFICjRBYJIkC0U1jd6RJDv+sGEtnIK5QOsBr0daGbdv78spZ3MZWN1EUUmDMUO8nYKHHQ+Tdnjx/m3E+qHt5yk7QNqk2S783IakELkyOjtKbpwqPAEI+yg5YIo0dcvmSDkaXElMInAfJQc+SZpiNy22UiPy5MZgScBbr7dUA65uk2gRN6QctpZk6+bWlxgWJp4iptLteLzSDL9jsiBVjeedbWH2QriEdIBzwWcrYvMRVZIWCmQo5uiIB79FkZIIvpOyGMw8ADbSxcbDU0rSDjdv3d9cpR93D7ywih8GH+Fcf5OQVrf9waUQu1TcIMD4X10xycXPEEa3cuxOlOQdLv7J0/ft6r357b/53w5Bynv/+EPzEc0b7e9XSw93Z8kRwuWHX9ycuqf9Pw9/AMEcDey/j45mUSe/iRAzAMGN7mVF5w1AgtDtgWLHSLYzxh+hIJcqXRGCuDG9G3dvxEcujS9/WhpkVsEYuLO7+Whl8C+7I8yAwrmLFB+hTFkNgRnRmbuBItpI4OagIlVYYFNJQ5ghnev+6usUvstXSaBn9CBDMhN/4i6cmfTjf/v7CbRju07uIv1VJT20n7mis/c3LDoAoqkgMo27Au4FK//4dZyZ1Aq2/Ms/I3i0XaFKL6AUlS43hx5YfeCO+54HmHfW11bsQXeJdHmBRygYv3UNwZhhpYCTf/srh4JHAsgujMcCPti2FDADVYC3d97x8vUbQBWiw7wVS08/xpYxbe79MLD4zzmgzMCiUJy14rIT6e6Ig4pO424urr4LYFaw5dmH/+HDky8/5+Q9ATa/dNNmvXtrBBU3AFEpgcJOXRo/u8Thzvte/e7bs726mcAMrUUJcuK3jH16z92U3pEAuNAz2AxnJoEd//rnG+i5bME3B1/1xHt0BzGjTwlSOoM3YQYPRGD3Yvk5pmonn3w0GGJh24bbNod4tqMdn7kiAV65869eIWAeINIzIEScwQUVvEdVC8hkZhdRSqY/7ZOXnAl8dPkzdP/RdUgjzlBRha8/eMWDHQozeqoIuDm70oJol5vD537ioO3fvDog4Kz+8z/ZRGEzj5soq+78r48huDEaqpgzp2NqdHvgyT/4B3CbWSw2YNUfPwgBc0bIEEGN3uYFH961jmA2Y5gT+ODvb1iDhOiMmoLTb/RMvmM8xnYnxvx5DAJPXLcQNDAKNxj7/vEY2x3Nm7kX8OJr/3UNFMqIHAW0vmttjBGVXLmJwptX37B6BxTCCC0BGt/z/GHgZR+q4o5IeoZbA15845qb34dAZMSWAlqn/fBnG/RdFkA5jQAqlURw6eUgPRwkAH7FPz3ZgcLcGcGlABYee4ppD/Uzztx7y0csZdDYSwWIPQJuBCqcsPVPrnoOVKMzqou60ffCU5/dxBnzXLrkm3eHU/ahyie22i2fbHbZ/26f881NcFn5hsa7djoEzBntVbSPaAy+bG//hnkuiF+4zHTHdYb4fp9h093vXQFrGb6GaMzwAFZQOCDEIAAA8LEAnQEqWgG4AT5VKpFGI6KiIyYzifhwColpbpbtvL38srOTvD16hz/2f9Wp37fl/qDanTtusZnTUZFOpd/CgNMg3jTyZtVl7AfjJ+rnmp/meor+JbYmHvsqwt/5PDz83NQv8r/sHn0QQern1/oNe2H27/q/4b1rPmf+v6MfwH+q9gL9av9z/WOUC/C/9X2AP49/U/+h/lfZs+sPRt+j/6z/3/6/4Cv5X/ZP+31+f3g9jD9if+6TRr3U2XPZZlnX4yFq2ypVb98NTdRFdFam649PIpZ4Ow61jdEbh4DNetMT8k06rR90wn7SBfGls8CCmuC8FzbDZqxfApl33fxy2Xb3XKHOnRw5HAsP2kXjey8KdMaPJPMelSmDURPm+MFbHFlZ7QiE8rQhFr5X0r17nB89yTtQVoomBZTAmaXOfPD6MRwCBpJcIBHmeah85ES64zYWdQQ8S6clOYWExZNxUdkw8S6ghV2VCc7gdJh0KyZuGzJ7LLX1wIKLLwNmfGHgfVXRj03arZCxICDICHiXqvhwdhcSPBvJGpk8qK5wcfAxL8xzM04JU33R1IYsKYKDOprpQ8PfBTKuCOX/aiQbbs7ua/JMLRnsGhZmZIxsAUXCDWPd5MCTc8HGx8NrDq0i2YdYm50RYJsSMyRCs/nzYTfVxEHwcNPKKOilEUI2jqEpovQoX1L5L/pvd3/DmgQ535oQK4eXzu2WiA9U3daE1uGNaPjcZYlhBzMe+BDB84nY/FGxPyNswMOOHYa8PEX1aPs71vDemH4vOKFYcD/qlQN/tSAgjyMlAR7NZYHDNQIeNibyHAaDLdolJO8m8/OrJTmWbZr05pGGUrNj8/Rs9nxOzs8pIDAOOC1+gz2L0odtwhRzVw4ZxDrvRHIJ6QD2Eza34VuFbasQUpGrAas+wl1Va1n7rLd0wSA7AxlixwrY5H5OXdX327ftqhPSf3HQm1EDer6WNDB7wM/SRydoRUODqXUXAWrN2yJKWZeqvhtQu4//H7T6ev5R9pF6n7ndOoGjLEDIFaXU1ELoQcq6ZR6fRDf2roc6tRwyXhPVM8GOlLDTCSSdSx238/yk+Z5EwTij3T3PaeLePszn7myaBlwixRITYV/x+KSVhhhGfV6kCzDgOR4HsYU6G07TjQ0UjE7ueqslKswZO6r218LzJk74/xUUkAr1t0/y4qq05Tjd6mV1VtruvCVActKiOBdy7Ocq8ZbjNjLkqhs7tsh5UvOlTF+yfr5Lx513Uj7/sY1WK7sO9gON6AKpLpXGXPtFGx57/B0q5FECtvq61ukqGg1ukXfOz2zcE5Fv51jvm6yG/ug/wVJWsDYYotLRtlQdoWTNsSVdOs+4gj4kwSaDUyd7THR56oOfE8/CrfCrEMhyhZ7FtPGxLElpFidAbUhJvUrFJju0DbYO0O2iZbvrcKIlULjGcjv2NCkMR0lN4LYcQjF5d845A0MgfTiMO3pXdrecntVHt4ZPsWqRyYhMu6yl0Udhch8W5K0j7F6A8fTt0oOFP8s/chwy8DRh/PKzDoK/CannpG7RNInnzy5I6hQYCss5+peNLg8JQc63yW+CEJM+jvvOjqNi2WXADuvLdud3bf/+9Xtf/aEY3c3UecsTNhM2YMNK3yQCkpH0svOaf4UBtrJOqJoivz0dpeDtxdJtcQ8UyiMHr8NA4b2OzjAd0xULvtMa1Q/LepdMpW19OAgSMLu3bg+LN+DBmmNpQkmLUId9T/Aaha92+e0XTa0zM3vLx6n0cCqJBuXo/2LHKzdUtPgOXFkjKoFTSf7Ox9f629FxRzRRiqZZ0Y/+52KTsf8hu9gqhfL3n68wK7ZzfvJryHY1DCi4lSk3w7rxIS5ICpIg3ytV5PVBd9g6W4/+Nkfi12sAICbzvhyXlzn4gPez6BuAgAD+/W5qPXPHlKrkeBRUCYChLHvGeDeLb0LhsTidlncvat5oxNIWk4h+irP2hwqM8QWD6FrkkTRut89x+r5bkv5NpYdoTwTc1ATH8qkuUUUvTRMbXhXjXuM7hxHLjPMsWCJ1TUdJ3EQLGKeCp5bXZJ35TJyPiZc+l0/7Aj0dHMvN1h7gxohIf0XWhhgRIz3ZE97x7wgIMhfDCC+MGK5VhTSYoqVJ7O6SsXJP1Sf9kDXDeYrjOw0V89VZWHR1zAgiRi5o4DUrsN7uQz8r+njSBvVQEgIbZwCTnCdLObQEjSX4sMQ91n+niQq8weGy+7Y6weUSgYl/QIV8HURyLSfXLHavrbZcrVlZO19DyAaO0wwSA+qgqztgStMdOVA18hQYHCdqAXd7zNERI8uRLUrn08mYXMI4gR1FrDfIVJwPS4uGb8CNYL+uIbiE73g31RLzKsMWW/F5RFHI+xz9/UJ7nCrrMy0j3yh3K8L0+7mEBCRaFfeC1nqpUcRu8T9P+Nzun377ZR7wksywzwM/O7TW8mEpcqL/wUBg12FLS5QS2y4Wu1o9kkKydv6iG1FjdCWFTaoD4uyLd97nxvXG+DQQcJczOdq6b2yONuJgr0Hdh24wpp4wCkle8sAulNSPlOKMOmgdZsxlZ8G7xhL5Ptq9H6/eQtNzUrJE1AXDzcBoqoL+p8cT8GmNlH9M76H56kjD5lE7gWN2gd3Si/bFkfjioVp0Cjenfc/o9I62NiaaQ65xnTgxzS5Jmnpg8N980YnkcG5BEp5kQuXHNoia70fb3Htd5xW+cwVEauCZkdr58hXpq5x3fuuDATLQ+HLPhOiLLQeSp2WH6djzi4pVtmRzvscR5mnWMq09ViRsN5ObrZXtMgm0fMYKi8+F1i330SfUVh3DTYnPls4iD6+vpFGRIL9Kt6oJL6YKp/7/o/N+SKVxEUyxFQ2btBCgS5cRwUhIHvLHBOYSt1eBYOifX7SjB5ZDM+JHw9CiT4pf7U8Con9/EdPN+DWMABsCgFqpbpUJ3+EIeFdE8yybUQbSYG8YS7k+1YkurMYZhqCD2ub339vy2JqFxRd2l0R8/2GQ/iEfOBUuqTlnjwo9vP5PCE9UQj1X+Yb6+q7NHbaBL5L1zHrijivHUVLPJrmP4ehwNhkNRycf4pvZQIOvOC1BEKj9BywTw3qPcQNXfCAADkwengHYvIBHLXlNLYnTaMykYEFmyDhmQiHoDu2jyulD4ndNS4IfDweibLLpTAk1FIisJ8urW2QKKvwAXwAClt8cH/Frh3jAOrNYZHAv+DMQm9IT8jmd0+b999vtLcmtMJkzmLbUdtUoIXpHalNqZ998ZU8lqXNQ/9SNBGOF3YGb1FAFxYdAnj4OsbJ5mj/E+gxme9npvf+vTPdETjIB+NSqKRg1JUXQSUWRmCKX62IbVR7tXMBVICoNRRRoTMAGwwiveal489aW0KkS8ORK+9kPyIjNmLTnskVZXQPSACej5afxUn5vxguRBfL/4FdPtb3Nc2b141ZX/uTbz6aEi4SJAT5HLVI5/ZxMVJDPeHJNMy5flR9F2aMrJe299cMIne4fGXLZPsIRLj+268VN2O6EXEWCI7F2FjEQzIhng4tnJRFcwCr9oVygDICp1+KoVh2Omj+hxkeu03/eki3um16xBStJAKONTeFRedjiOJ07sXa84KD0e3fObE+cfyH7RYMBeccWuS5Zyqaz3NJsBjN1OsHstDbkmHAhD2jreCbRke2hjpq6SZXSeEMxK2Mnbxi8I6SOviDAOTJkYK5JTtT5WLS4i8v34YNjJ/ugkxS3ymhbYRu7bnXmb38fYT1IW2YblcY2LxgPfALxt0C2d6toXCCeRBf+E9WG19CpUBTc4X31HdbxreGHjyvImGm2XPBfndjJUX0fKr9DVelfQXEGM6Obbc2v5zqJZaEMW/X2Ni1mBlAVX7kNvcIucTwXA73S8l3LMl0fXmdC01SyQQPrRosBo2IOPX3bUAWt83Yg0rXIP1TYIU7UWZ22713laFAyY3KvW10nU/9eSU0mnBvzeKsbpzf9/g95IxTLonq4LY0Z3cSFPNi36wZ37Hnxjx7VcZSHHmi07eiVpc6i+DIEauruzv/jBiOh6gt/FIlnpM+3yDh6AVWP3Lr8onF1643Gfjdsyx+OgzPZVzGqXopJmNbSI/xsqa1LVpD/qOqOih/zIMpCKejdR7nkJA/sQVn6z1XSpPQY6pl4SIDfh626fKPj8dkv98EO+W4fRMvMz9lxb+4kVZJk1AAhNDHBn5O99VqJOaelQVG3TDFe5InLBD+5jRb4IXGpQFsUb34bPwGsOtgxBzukJbgrPN+VCudwHlzw1HK3+sQWXBvZ8S/iJzv066E9Vcq0J9u1rEqa6gmwMpKEhZq+t7W7ciQAXu5cmaZngdvG8uerliY9bQGz8V+MFUzjj12bSNQ1AkiQ//nvmhmLs5zqVwA/EtCz3bji5Ld3XSNASMrDKeyhXT553kaqNuJAQO4jFrFyS7aWWF7O29gs2yXfVc2Oi+2FewUet7apaJI71tV2vLtMpna/sw3eBv0kYQv2YYYreCUi9WcepoOw5LLtbECA9rwPnItSWYs8CGrcTsR7iMVP9G0jV8pCeZusSXhFEfDijShId+FjMxEQFzALvdrKi6cQQ4g8crupaTvWPzDId0jb22mX6xbifaemi+JcD9zye+gCiFlEjBtsRmDCVRmgX0GQVfUt+xWk4Y3gJd8Llh1Q4S1SEcYhYwy+eE0z9W+YQpl0njNejmELNGzx5NZ8+kHhADkl8Uz28hKdt6JF4lEiZ4qn/lXyq6r+Khr0qV5KtzJNDs7GKVJYNwwrWpB6UHsXAXwJ1aGAel7G1m28fpEC2ol9qUcETyVchvbrTeumEUuHCgdPefkQno5MeLq0cfjSO6bK9ZulYMr7ZjrsYDxYZiNzvJuclF/7Yd48pBtcDOSc3Jy78b+yhuHHBaI8yTnOp6xqi/ugIlDsln8RU8TE6X2saTpAgsVOOiMP119XfCdIOwaoBTMKqPdOJocEyppasucTe8Em37RqtQASva/cFkJy+Rcov4ecUUTWu9/fWAf6/hQIoSs1KeveuUTDZplxN3h+LQu1SuxP5+n031hCIwGhOt4eUxIYpBI9HxFCdbdlO9sKXEabtv7z+uuNIBIvOLHRIdkdfyeTCkwOZXl4ApIRW5UfgH7bEzoOt5QOE8MTY2vhEs9nKMJUMtsFq5zBey8I0UuufM9864qZ7f+8u6Vnah9vlaLyxnjuUDX5QLQaeMM7y4bHXZfIL6iRQNXGrI2p8kCECR+9zQoU1DO0/+Si1rnmq1x1sZhYn9JeKEQ6qkHC0d14+UHYGr7I4wTELbNhAEoWtOLPM7vX7VkyyAfYJ/pRuWejvsEoT/pjuMawQfNFeeMVWzywC1uuO6fJtwrgjDIVl81q6R00z4fqJ7Ww6eZ7Aep+/s0IGEic1L2AYlxIvFCYDfDrWISrk4MkPOS8XOIi6PLffobQ62LHow86GXb1ZiGvYfYlNCH9CoOOSmbcol8k2COEZYkC8qCfVocDBHBXHkxwy2jlH81ltFOazmPOjpNqxPqNAC73tBX3fXsw71BKozDgIZZFDakRjl/1vNlQyf0EY8LCZwiOF/+fUn3kSHswpelg3aT51KeIQ7ljBEh97KZ31/sJAbeCUomQzgxiWrFklzPPwdVedG2TxCMVMKR6IJuO4B1ezI/e/prmeQQDVqxizIYA9Dr5YrkFnaMqTXioJZ0X4NcFg7UynvvBKIT7iXzLTASdwmm9QgfrlZYxcgA3jT9AhOo/Q2/UsffPcsUcyF0CHOjPxQ79jd6DyNfLVAX0pWTlEcJYs1K8teZRv9ZHWNmifjisaxC+x+lHFI9NPE2N5kDSVxUfi7+8ZWJFt+XUun1BvIi7b2zfmUCubyP4eRIrktH9wZFgWXkOdiVMc6RNbH5FIJoCjaACBSuMnn41U6JtcQ7BWyknOj7ysHJwyiw+msFhFYryPbRvvMPRlyLVOiSa4Xcz/CxmeE3/Nx0pB3OD4ZLcCyyZfh4IZ+wvZPDDNqDIrZRZAX6bdSxlozV0iHA4WyHkbIZmDgdiwxv30TmeKLybz0GMYr+r+tV27QZ6Ct19G1KHOfKCe3Yoz0eLIT+yXnDyzRhjpveMC8926a2ISKKqA5juOxJGH0pfRYGPSEJQZpbzOHnruX+QRG9nWxnWGyrQbz51PFPc9dAiJthKItCz20O5OLMiukokhT+oeIsyh4mz8Q505q6aC37P7eDw3lnUI5P7CBfUcNlVmH68qweTyteqNo+kZ406vIqCJ7CVmmZIdVS4iBo3+mtjIjMLFEV5p1BRxB0yFty/8ZxJySOEfByy8U7BBzKjlkaBljx3hGBom27U3PkPB8IaMG590/P/ZZZL/aaTGUSpRj2OdEGkZcV97BH1Okwc1uLmYi9l5h/OkAAApwQ4w+iDqWStQFGryqKqprEaaqyAsA5A3ABFN91SaPEAbv432si784ewOlUgOAbR3P08OkFSgSNTyV7STecxm/oIdDvBUewwmamg8YImFK6GkG/N2uT52Kst3SCZSAwCxoAf0Znuxkh3MG76cY8hktVrbTkBGpUGr0kAL5953WoIe99elWmX4tV9oIFb/ebuB6u3U2RozsZdfKtZLq/nlrbBIFcirHuQRVuLvro7tw1VSJ/hqFRfGg7/9tQQVZYjnVMeZyqKxRUU/qXH3Kl+f8emw3YMRT0+CTdnxt00hxqbGB4nFgq7oA3pP7fz6EHBecbb+fp9bAB3Gu+B854muIqO9Sl/TgJPLP9Kqfj2j+vBLZy5vQ17lpJC/ZU1akV3cUJ33gYefek8FWLPsL8EaUnqg54wXnoV+twIkj03bLpSIO9nH/xx0+/3Ug81VrO0GR7MAcYOr4uzG1qc4EE8QTRAvQ59ZLvswH0ICOfyKoiu/gjHytuv/4dH1PBw14xqjSAjhZJL4Mv1DISpzop8U0LSBhWSj5F/qJaCR1RnVWN6wF05eynj4KxSu+B42D8bKLCs3VBq9Pr8FrINzjeNH3VUakapH9BQMebiHNX5r0fwCr8k/w6++9o5xzESOORBGvFg7s+0//ozixsGZBvNcuUqfQQtAvAd81/YvUv20U9Dj6m9MqCOsjo3ssHXA7nQ++urJZ1/2MfIZZVnn2zv+e4kCiIO2wJonxzU667cV4sDa4lP7BmC/7PHtN1sOaJ/gtNDGcz34NrvGlgs6I9mAPt0LEnI9MqaAjhLuWPV8nfW8FqopAr2FJr8P+og/0HTwgg8gVnRccQCOnFj1f5WQTjZf6yST1XD4lcoDRxsD3ELTm6kI4womazeBBMLrZNMJEyrp+ysKNH8W9G34xgrQRUIfqTA1qcACC7RSLS+rvuh2HwOEak/cXgV22NqSm7sDMg8cSP1xxJQ3QgIbbyRyxuyCeAcN+t2dSOiLlsRkPEwG2CqkhT7hK8i4EjSdBrnZrSggwRcB7nWPAoDPq9Q4EArQtbAkz1KESETJDNuLoYTUemxqb2zm1mXMKO2xqmbZbjOPAJmnAl+cAYDSvWVr+0LXCpdx05Pi+bIXVtlDXnb81L1s4TrcfL36gTAzfMoo9prJxb1QCp3jwPfQH+T5tyUyRz5veg1HF6jzhxBPkDmbePhAfiWEbFFV19pTTXbqmol2yO1aLfb90rt6EygB889c5kxe7XCLydiL5EkkNeW8A/3NoDiZdDyFr5eCIX7QZMOSiTO6LunZoCWQNaDTaeA2EZDTWFM1RQr/SpgjTOypPsVrCwX3yV1BX/VkYpLytm+x/Kk4a4ps9JzB7mtwFb0YFvWmHEEdRkf9PBBzw7jI/OX/w5+jPQRhRVqjC8DXpkLcDOB324N6MWTRcOWBfwt8g33kGgQ2rf8hRu88yovKrf3FdUfY7xg1HNDotXwBhqXM4efQSOR6JX004TDJyyr8vqeGw6eFkKcHmCt+dxu4+a5+XlAxIVSOnLLV1k7tvshnhOAoD7Lxw5fr4UBx+Q6KzZNcPF4s9FqWIRwmQedf58JnwB4OQs6D/6reCnZl5aLXcQvXWln08HEi7W6d22d7OEUI8uiA0IfaoNECzg2PWbrCO5dFj5+8sF71uwX76AtTwNE1gk3yl/kfO+zxa8H7O4M8o8+GhwjzwHkWnzAqlDRicIoEXrHyQ2XFWXdxlJ8h9mk8225QIBTyWmI8e4gGInF1RMmZzG3DcZd6wxHwGa/0xod4DO6qDPJksH+3jm5snXKeqsTqdo52oD2D2NJ5HtdtRHvwx9wziYKFmECRXoCPDeZVRjC2yHe/mdoV7ZxgAdkKiBR9fgShEjOgaHwqaBN3iNLNRNEq62S5oItabH+XFGP/2FLBLpHpIUHovTxxCtnHzZ+Z+Z8jg2HqGrwKtedrPoQoO5w7P122oyo84g08G5fkB27SrJ8Qk4+EXR2n+ivTkY0HB48S0RKnRSrYWmd6A/aEbj4oTu1/+fAZe6dP0idrPSSNuYtjrHyyr6tphXfDUH6/7rSX8xfwIdQHkS5zsfRQWmTHNWWtfx+eITp/izUvqoWmRdrHyglOF9CfcRQ4TH3CRw0YCYVOAgkSS5cRaYYDAfQCbCrRqeiti62G+y7/NOUTiA4jkPkazIyOgsE/BPxgix5EuL5/BOqt6msyzIMmaCTqsTQZNrdXbyNfiXt0drCSSVp4IZXa9DiTCHQLPrpV0Iph+ExLZ1V7RMgVLggGnlLZpxlAVgdja/BpuLUg7xy3D0m/mRlttJttooGaMtwpuAKd3dWvi6sHmN3WQaaLeP0JO3waop3ZU3UfwvLyit1eat9uom8/4aMZBlUDy/gpqglch7DdGAM4zVdTb7pLnPvH8SEJdqfznB0itHvkLm/WJE/LVqRXkSO/3vss8du/6QnjBHOxWa+4JvMIq+QEYZSljfSaaHsJMSkWxwJMoiF8yxbS+PJKQxo/uMssVcUcfzr/yC1Nw4WjAWOaPNU/PXvy7mEFwNutZmPhnNqo/+NF5Fe28S5lkCb83/zjDFbyu8eK2FZxYOy2/aoI9rgST+c+tUWdQe8ziC5ZcyHkbcXvsiKweqyeuPDkkgVWmAl8TxUloQnFv/bZuFcf+lagW1kT4NAbxfCDGC6dvd0rXNJ5JcuCHufd/C07LQJpBcmHDJ3Uaf0lsGE6za1KiXnaBWntSe7dZLxtUnwOU973ksFJUO0wBYzeL0PFR09E52vVvj2a6zWvmWo3C57NYxoLEEUAHA6Lu1glTxILA5TuV+//ZbWStoX2HVfTIUt3MBN99RIVfJ+I+HUCMcZYbS/SS3VOph38AZdaveBDIf7WyFEPfYGxBgHL5Nt9xEnkVjaThAyt54AcUqIxo0dgF4tGoj3huewQ3V28d2fTu/Z/xI+ULRoCDo/+0oDRBciGTt6qZnUMEI1IPPVEH09wwMgaFH6VA3jbhpr/uwUyDZFjtzijDFSNTl7159dHFPvzlO7ZPJYxgaDO26svdr1QuqB17wCFCe0cpzWgO1mKJGWuy0ZT10MOIJ5W3CVo3oT/854khg+pW4LbFyABQi0JEmyUK2iTQ1BL0TultrwN8a4hNeu2RRDy1ovfdx88IPpENwKuv+j1/DbsLlOboLy7Fs6hhsb3K0Prd3oJUbDZ8QKMT3Xt5m1RnTNTfUBRbJfGV+CTt/+hTUsZ781HVLLz0Vd8E24aFOplAJdBXo0N4z22adcaxDMSzI69oH3CR0AD3A5Hpke5wVUOUZqK+2IW3fU7WMDwoNSdM5VJVvu5Ffk7GzD3z5t+Od9FoyC6VMlHj87k4zrC6A9GGxpw71IPpQBVprRNYYy9fAsSQz2/exRxuZG2fg4RjmCOYHgmrL0auTvAH1++TDVR3IATpE2Hv2+n0vMXhrmjAGHPu10rK2m/vTiux4aZyE2hiRKr/Q+8Ep+uMv6n0+dFoK37iMFXMPBYVCpUmUp74FAYcjBggzSAHPt/50q9qussX20wyaiYvujuTGxvRWaHzSSOxo+4MfwSuSrZyuEYR2ee0R3bu4fW7jOup1PV+VtJGvdVUZQPCHLE7oy4S/uOvNhN+hXW9Sv+1+caHYLdfmwUGWDlNcyhRimoKU/xa98u7BGeNHmeC9QPFoYUmXQ34iDpqjLx/Wpk00R3ze6CXrD0hDtReP4Ztg5LcDJFg0q7oJKQeItQY3vAktmWedTY8P3JvOOhg+ZKDE23F/K9zOZMMVbp1b6Yt71MDaDoOjIRfNBoaM5PU9TzHPZugIgb4wkqTgBY27evPKrHdx49sFGztQj4uWaT/kn02KuulOf6wroWwyYDEGVuyR0wADWA7aq7UjTqQcAL1fBGVMo8+VFIjP11fvTvGRLEzyALkeqGCyL5MQ6oh9FMrhIjVPL2Q1XvBXcknz1kR4os18Fd2TRCTQTi26Ns4zH7gPko+ZUTjK+pUoBZqXnAXI1Wq65u0UV3zCP3CY+2Dv8nnxJmacp8JLSvOMqyGwf7Laiy0hFWmoWbjAviSUoYm4YPThmgtd1EVhDM3XoL/VQLglnoC2kzc9Fj9fkam58/cqhhFNWaI/hxk7uWXyLF14DW8nD8EbxYgFhLA5OGxbpgogwipoHMJ0csWf8SGxsIr9Yv84VC/ye/U+LKx71/1kC7AcgSw5AR3tqbSlfGVhKXY429O0C6XDlqXWlsS+k2aai0pcM92zOPyIFFk4CuftHAjd4VbmNCNYqTSLftTZ/mT7U3d1CHTZY1Rfo/8/YADjRreICN3UIackRuKn1KQvc4clNh8LbgwG1DG3G2T+xtsMTX0DDWj7TFBo/r6UEqdiWNa05hYYLt+RlujJkfngebNq0sFG+9mEdBO512T7A715C9QNHbfBc6W8ftiNQBZaN4oNjsPMQtjhYISAjBEfnAN6NZXF3uMtpF9HZxaeNPwRS7Bjk2jzlMR8urI4ds9YyAb6k8E4m7f6ATiAAA4md/WhS5NbsipATalDtDtliiJkIGzv6KH/YK/jjKWPrvifI7MlTdlwGJbxJSvvt0BTZOVQXyC/OnH94qZX+L9wclY+fMkYd/1f8bZKspg1MRr1DRpgzMdhPbuKIWllv+uiBTHVhKrUqSD7G5mryfrexboOOiYmc/vL2PdBXlIfGF8GpRiDGoNvcJZ9OoevN0bGIndI2HeDgyA1mXf1dxVQfZT8fNS/gSoqwkev5GlJLz0fDNYbsJeq2RPUvNQwiaQVQFe6D41V/+7tGsuamuPIKjGfFcbaY1EgLsBIBj/UfrMkKqUVxx2iiwZQTKwAAAAAA",Ue="data:image/webp;base64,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",je="data:image/webp;base64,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";var gt=[{value:"vacuum",label:"Saugen",glyph:"mdi:broom"},{value:"vac_and_mop",label:"Beides",glyph:"mdi:broom"},{value:"mop",label:"Wischen",glyph:"mdi:water"},{value:"smart_mode",label:"Smart",glyph:"mdi:creation"}],Oe={quiet:"Leise",balanced:"Normal",turbo:"Turbo",max:"Max",max_plus:"Max+",smart_mode:"Smart",custom:"Eigene",off:"Aus",mild:"Leicht",standard:"Standard",intense:"Stark",extreme:"Extrem",deep:"Gründlich",deep_plus:"Gründlich+",fast:"Schnell",moderate:"Mittel"},ut={docked:"In der Basis",cleaning:"Saugt gerade",paused:"Pausiert",returning:"Fährt zurück zur Basis",idle:"Bereit",error:"Braucht Hilfe",unavailable:"Nicht erreichbar"},Qe={charging:"lädt",charging_complete:"voll geladen",washing_the_mop:"wäscht den Mopp",emptying_the_bin:"leert den Behälter",drying:"trocknet den Mopp",mapping:"erstellt Karte",segment_cleaning:"reinigt Räume",zoned_cleaning:"reinigt Zone",going_to_wash_the_mop:"fährt zum Moppwaschen"},We=[{key:"fan",label:"Saugkraft",glyph:"mdi:fan"},{key:"wisch_intensitat",label:"Wasser",glyph:"mdi:water-outline"},{key:"wisch_modus",label:"Route",glyph:"mdi:vector-polyline"}];class le extends HTMLElement{root=this.attachShadow({mode:"open"});config;data;n={};modeButtons=new Map;settingButtons=new Map;roomButtons=new Map;selected=new Set;busy=!1;mapSrc="";static get observedAttributes(){return["appearance"]}attributeChangedCallback(){this.applyAppearance()}setConfig(e){if(!e.entity?.startsWith("vacuum."))throw Error("Bitte eine vacuum-Entität angeben.");this.config={...e},this.n={},this.build(),this.update()}set hass(e){this.data=e,this.update()}get hass(){return this.data}connectedCallback(){this.build(),this.update()}getCardSize(){return 6}get obj(){return this.config.entity.split(".")[1]??""}e(e,t=""){return this.data?.states[t?`${e}.${this.obj}_${t}`:this.config.entity]}applyAppearance(){let e=this.n.card;if(!e)return;let t=this.getAttribute("appearance")==="dark";e.classList.toggle("dark",t),e.classList.toggle("light",!t)}build(){if(this.n.card||!this.config?.entity)return;let e=i("style");e.textContent=Ie+Ve+I;let t=i("article","vacuum roborock light");this.n.card=t;let n=i("header"),s=i("div","titles");this.n.name=i("h2"),this.n.status=i("p","status"),s.append(this.n.name,this.n.status),this.n.battery=i("span","chip");let r=i("div","scene"),d=i("img","scene-station");d.alt="",d.src=ke;let h=i("img","scene-robot");h.alt="",h.src=je,r.append(d,h),this.n.scene=r,this.n.station=d,n.append(s,this.n.battery,r);let c=i("div","map rr-map"),m=i("img");m.alt="Reinigungskarte",m.decoding="async",this.n.map=m,this.n.mapEmpty=i("div","map-empty"),this.n.mapEmpty.append(k("mdi:map-outline"),i("span","","Noch keine Karte")),this.n.live=i("span","live"),this.n.live.append(i("i"),i("span","","Live")),this.n.progress=i("div","progress"),c.append(m,this.n.mapEmpty,this.n.live,this.n.progress),c.addEventListener("click",()=>this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:this.config.map||this.config.entity},bubbles:!0,composed:!0})));let a=i("div","rooms-head");this.n.hint=i("span","hint"),this.n.clear=i("button","clear","Zurücksetzen"),this.n.clear.type="button",this.n.clear.addEventListener("click",()=>{this.selected.clear(),this.update()}),a.append(this.n.hint,this.n.clear);let o=i("div","rooms");for(let u of this.config.rooms||[]){let v=i("button","room");v.type="button",v.append(k(u.icon||"mdi:floor-plan"),i("span","",u.name)),v.addEventListener("click",()=>{if(this.selected.has(u.id))this.selected.delete(u.id);else this.selected.add(u.id);this.update()}),o.append(v),this.roomButtons.set(u.id,v)}this.n.rooms=o;let l=i("div","modes");for(let u of gt){let v=i("button","mode");v.type="button",v.append(k(u.glyph),i("span","",u.label)),v.addEventListener("click",()=>void this.call("select","select_option",{entity_id:`select.${this.obj}_reinigungsmodus`,option:u.value})),l.append(v),this.modeButtons.set(u.value,v)}this.n.modes=l;let p=i("div","settings");for(let u of We){let v=i("button","setting");v.type="button";let x=i("span","setting-top");x.append(k(u.glyph),i("span","setting-label",u.label));let f=i("span","bars");v.append(x,i("span","setting-value"),f),v.addEventListener("click",()=>void this.stepSetting(u.key)),p.append(v),this.settingButtons.set(u.key,v)}this.n.settings=p;let g=i("div","actions");this.n.primary=i("button","primary"),this.n.primary.type="button",this.n.primary.addEventListener("click",()=>void this.primary()),this.n.dock=i("button","secondary"),this.n.dock.type="button",this.n.dock.append(k("mdi:home-import-outline"),i("span","","Basis")),this.n.dock.addEventListener("click",()=>void this.call("vacuum","return_to_base",{entity_id:this.config.entity})),g.append(this.n.primary,this.n.dock),this.n.error=i("p","error"),this.n.error.hidden=!0,t.append(n,c,a,o,l,p,g,this.n.error),this.root.replaceChildren(e,t),this.applyAppearance()}options(e){if(e==="fan"){let s=this.e("vacuum");return{opts:(s?.attributes.fan_speed_list??[]).filter((d)=>d!=="off"&&d!=="custom"),value:s?.attributes.fan_speed??"",set:(d)=>this.call("vacuum","set_fan_speed",{entity_id:this.config.entity,fan_speed:d})}}let t=this.e("select",e);return{opts:(t?.attributes.options??[]).filter((s)=>s!=="custom"&&s!=="off"),value:t?.state??"",set:(s)=>this.call("select","select_option",{entity_id:`select.${this.obj}_${e}`,option:s})}}async stepSetting(e){let{opts:t,value:n,set:s}=this.options(e);if(!t.length)return;await s(t[(t.indexOf(n)+1)%t.length])}async primary(){let e=this.e("vacuum")?.state;if(e==="cleaning")return this.call("vacuum","pause",{entity_id:this.config.entity});if(e==="paused")return this.call("vacuum","start",{entity_id:this.config.entity});if(this.selected.size){let t=[...this.selected];await this.call("vacuum","send_command",{entity_id:this.config.entity,command:"app_segment_clean",params:[{segments:t,repeat:1}]}),this.selected.clear();return}return this.call("vacuum","start",{entity_id:this.config.entity})}async call(e,t,n){if(this.busy||!this.data)return;this.busy=!0,this.n.error.hidden=!0,this.update();try{await this.data.callService(e,t,n)}catch(s){let r=`Der Roborock hat nicht reagiert: ${s?.message||"bitte nochmal versuchen"}`;this.n.error.textContent=r,this.n.error.hidden=!1,G(this,r)}finally{this.busy=!1,this.update()}}update(){let e=this.n;if(!e.card||!this.data)return;let n=this.e("vacuum")?.state??"unavailable",s=this.e("sensor","status")?.state??"",r=Number.parseFloat(this.e("sensor","batterie")?.state??""),d=this.e("binary_sensor","ladestatus")?.state==="on",h=this.e("sensor","aktueller_raum")?.state??"",c=n==="cleaning"||n==="returning",m=n==="paused";e.name.textContent=this.config.name||"Staubi";let a=n==="cleaning"&&h&&h!=="unknown"&&h!=="unavailable"?` · ${h}`:"",o=Qe[s]&&!a?` · ${Qe[s]}`:"";e.status.textContent=(ut[n]??j(n))+a+o,e.battery.textContent=Number.isFinite(r)?`${Math.round(r)} %${d?" ⚡":""}`:"",e.battery.hidden=!Number.isFinite(r);let l=this.config.map?this.data.states[this.config.map]:void 0,p=l?.attributes.entity_picture??"",g=p?`${p}${p.includes("?")?"&":"?"}t=${encodeURIComponent(l.state)}`:"";if(g!==this.mapSrc){if(this.mapSrc=g,g){let C=new Image;C.onload=()=>{e.map.src=g},C.src=g}}e.map.hidden=!g,e.mapEmpty.hidden=!!g,e.live.hidden=!c,e.card.classList.toggle("running",c);let u=n==="cleaning"||n==="returning"||n==="paused"||n==="error"||n==="idle",v=u?Ue:ke;if(e.station.src!==v)e.station.src=v;e.scene.dataset.state=u?n==="returning"?"returning":n==="cleaning"?"cleaning":"out":"home";let x=this.e("sensor","reinigungsbereich")?.state,f=Number.parseFloat(this.e("sensor","reinigungszeit")?.state??""),b=Number.parseFloat(this.e("sensor","reinigungsfortschritt")?.state??""),L=c||m?[Number.isFinite(b)&&b>0?`${Math.round(b)} %`:"",x&&x!=="unknown"?`${x.replace(".",",")} m²`:"",Number.isFinite(f)?`${Math.round(f)} Min.`:""].filter(Boolean):[];e.progress.textContent=L.join(" · "),e.progress.hidden=!L.length;for(let[C,E]of this.roomButtons){let R=(this.config.rooms||[]).find((W)=>W.id===C);E.classList.toggle("selected",this.selected.has(C)),E.classList.toggle("here",c&&R.name===h),E.disabled=c||this.busy||!z(this.data)}let y=(this.config.rooms||[]).filter((C)=>this.selected.has(C.id)).map((C)=>C.name);e.hint.textContent=y.length?y.join(", "):(this.config.rooms||[]).length?"Räume antippen, um nur diese zu reinigen":"",e.clear.hidden=!y.length,e.rooms.hidden=!(this.config.rooms||[]).length;let H=this.e("select","reinigungsmodus")?.state??"";for(let[C,E]of this.modeButtons)E.classList.toggle("selected",H===C),E.disabled=c||this.busy||!z(this.data);e.modes.hidden=!this.e("select","reinigungsmodus");let T=H!=="mop",N=H!=="vacuum";for(let C of We){let E=this.settingButtons.get(C.key),{opts:R,value:W}=this.options(C.key),U=R.indexOf(W),ce=C.key==="fan"?T:N;E.hidden=!R.length||!ce,E.querySelector(".setting-value").textContent=U>=0?Oe[R[U]]??R[U]:Oe[W]??"–";let S=E.querySelector(".bars");if(S.childElementCount!==R.length)S.replaceChildren(...R.map(()=>i("i")));[...S.children].forEach((Y,pe)=>Y.classList.toggle("on",pe<=U)),E.disabled=this.busy||!z(this.data)}let w=e.primary,M=n==="cleaning"?"Pause":m?"Weiter":this.selected.size?`${this.selected.size} ${this.selected.size>1?"Räume":"Raum"} reinigen`:"Alles reinigen";w.replaceChildren(k(n==="cleaning"?"mdi:pause":"mdi:play"),i("span","",M)),w.disabled=this.busy||!z(this.data)||n==="unavailable"||n==="returning",e.dock.disabled=this.busy||!z(this.data)||n==="docked"||n==="returning";let A=this.e("sensor","staubsauger_fehler")?.state;if(!this.busy&&A&&A!=="none"&&A!=="unknown"&&A!=="unavailable")e.error.textContent=j(A),e.error.hidden=!1}}function ft(e){let t=(e.entity+" "+e.name).toLowerCase();return t.includes("homepod")?{file:"homepod-mini.webp",glyph:"mdi:speaker"}:t.includes("sonos")?{file:"sonos-one.webp",glyph:"mdi:speaker"}:/(^|[^a-z])tv([^a-z]|$)/.test(t)?{file:"tv.webp",glyph:"mdi:television"}:{file:"speaker.webp",glyph:"mdi:speaker"}}var Ye=["#ff9f0a","#30d158","#bf5af2","#0a84ff","#64d2ff","#ff6482","#5e5ce6","#8e8e93"],Ce=[["stone","Stein"],["coffee","Kaffee"],["sky","Tageszeit"]];function bt(e){if(e>=21||e<5)return["#0c1030","#3a2a7a","#14407a","#5a2a6e","#07091c"];if(e<8)return["#ffb49a","#c8a6ff","#8fc6ff","#ffd8a8","#e9b8c8"];if(e<17)return["#5fb0ff","#a6ecff","#b7a0ff","#ffd2e2","#8fbff5"];return["#6a45ff","#d04fd8","#ff7d98","#2f6df2","#7b4fe0"]}class Ae extends HTMLElement{root=this.attachShadow({mode:"open"});config={};data;room="home";prefs=Me("flatwhite-home");nodes={};lightTiles=[];navs=[];coffee;tesla;vacuumCard;printerCard;networkCard;tvCard;dishCard;selectedMedia="";mediaSelect;pending=new Set;mediaNodes={};glanceNodes=[];swatches=[];lighting;weatherCard;roomRows=[];speakerButtons=[];actSig="";armedAll=0;shownRoom="";pillFrom;litBefore=new Map;clock;revision="";setConfig(e){Ne(e.photos),this.config={...e},this.selectedMedia=e.media?.[0]?.entity||"",this.revision="",this.build(),this.update()}set hass(e){this.data=e,this.build(),this.update()}connectedCallback(){if(this.build(),this.update(),!this.clock)this.clock=setInterval(()=>{this.update(),this.lighting?.rest()},15000)}disconnectedCallback(){if(this.clock)clearInterval(this.clock);this.clock=void 0,this.lighting?.destroy(),this.lighting=void 0}getCardSize(){return 16}getGridOptions(){return{columns:36,rows:14}}dark(){return this.prefs.appearance==="dark"||this.prefs.appearance!=="light"&&(this.data?.themes?.darkMode??matchMedia("(prefers-color-scheme:dark)").matches)}pillState;springPill(e,t,n,s){let r=this.pillState,d=(u,v,x=1)=>{e.style.left=u+"px",e.style.width=Math.max(8,v-u)+"px",e.style.transform=x===1?"":`scaleY(${x})`};if(r?.raf)cancelAnimationFrame(r.raf);if(!r||s||Math.abs(r.l-t)<0.5&&Math.abs(r.r-n)<0.5&&!r.vl&&!r.vr){this.pillState={l:t,r:n,vl:0,vr:0},d(t,n);return}d(r.l,r.r);let h=(u,v)=>({k:(2*Math.PI/u)**2,c:4*Math.PI*v/u}),c=h(0.3,0.8),m=h(0.46,0.9),a=t>r.l,o=a?m:c,l=a?c:m,p=performance.now(),g=(u)=>{let v=Math.min(0.25,(u-p)/1000);p=u;while(v>0){let f=Math.min(0.004166666666666667,v);v-=f,r.vl+=(-o.k*(r.l-t)-o.c*r.vl)*f,r.l+=r.vl*f,r.vr+=(-l.k*(r.r-n)-l.c*r.vr)*f,r.r+=r.vr*f}let x=Math.abs(r.vl+r.vr)/2;if(Math.abs(r.l-t)<0.3&&Math.abs(r.r-n)<0.3&&Math.abs(r.vl)<6&&Math.abs(r.vr)<6){r.l=t,r.r=n,r.vl=r.vr=0,r.raf=void 0,d(t,n);return}d(r.l,r.r,1-Math.min(0.12,x/8000)),r.raf=requestAnimationFrame(g)};r.raf=requestAnimationFrame(g)}lenses=[];extras=[];build(){if(!this.config.type)return;let e=JSON.stringify(this.config)+this.room;if(this.revision===e)return;this.revision=e;{let w=this.root.querySelector(".dock-pill");if(w)this.pillFrom={left:w.offsetLeft,width:w.offsetWidth}}this.lighting?.destroy();for(let w of this.lenses)w();this.lenses=[],this.root.replaceChildren(),this.nodes={},this.lightTiles=[],this.navs=[],this.mediaNodes={},this.glanceNodes=[],this.swatches=[];let t=i("style");t.textContent=ze+I,this.root.append(t);let n=i("div","home");this.nodes.page=n,this.root.append(n),n.addEventListener("touchstart",()=>{},{passive:!0}),n.addEventListener("input",(w)=>te(w.composedPath()[0]));let s=i("div","backdrop"),r=i("div","bd-sky-layer");this.nodes.sky=r;let d=i("div","backdrop-view");d.append(r,i("div","bd-stone-layer"),i("div","bd-coffee-layer"),i("div","scrim")),s.append(d),n.append(s);let h=i("aside","rail");h.setAttribute("aria-label","Darstellung");let c=P("Darstellung ändern","mdi:theme-light-dark",()=>{let w=this.prefs.appearance==="dark"?"light":this.dark()?"light":"dark",M=()=>{this.prefs.appearance=w,ue("flatwhite-home",this.prefs),this.update()},A=document;if(A.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches)A.startViewTransition(M);else M()},"theme-button");this.nodes.theme=c,h.append(c,i("span","rail-divider"));for(let[w,M]of Ce){let A=i("button",`swatch swatch-${w}`);A.type="button",A.title=M,A.setAttribute("aria-label",`Hintergrund: ${M}`),A.addEventListener("click",()=>{this.prefs.backdrop=w,ue("flatwhite-home",this.prefs),this.update()}),this.swatches.push({id:w,button:A}),h.append(A)}n.append(h);let m=i("main");n.append(m);let a=i("header","page-header"),o=i("div");this.nodes.date=i("div","date"),this.nodes.greeting=i("h1"),this.nodes.summary=i("div","summary"),o.append(this.nodes.date,this.nodes.greeting,this.nodes.summary);let l=i("div","header-right");this.nodes.clock=i("div","clock"),this.nodes.clock.setAttribute("aria-hidden","true"),this.nodes.weather=i("button","weather-compact"),this.nodes.weather.setAttribute("aria-label","Wetter öffnen"),this.nodes.weather.addEventListener("click",()=>D(this,this.config.weather||"")),l.append(this.nodes.clock,this.nodes.weather),a.append(o,l),m.append(a),this.nodes.connection=i("span"),this.nodes.activities=i("section","activities"),this.nodes.activities.setAttribute("aria-label","Gerade los"),this.actSig="",m.append(this.nodes.activities);let p=i("div","bento");m.append(p);let g=this.room==="home";if(this.weatherCard=void 0,g&&this.config.weather?.startsWith("weather.")){if(this.weatherCard=new ne,this.weatherCard.setConfig({entity:this.config.weather}),this.data)this.weatherCard.hass=this.data;p.append(this.weatherCard)}if(this.nodes.weather.hidden=!!this.weatherCard,this.roomRows=[],g&&(this.config.rooms||[]).length)p.append(this.buildRooms());let u=!!this.config.coffee?.entity&&(g||this.room===this.place("coffee")),v=(this.config.media||[]).some((w)=>g||w.room===this.room);if(u){if(this.coffee=new J,this.coffee.setConfig({...this.config.coffee,style:"glass"}),this.data)this.coffee.hass=this.data;p.append(this.coffee)}else this.coffee=void 0;if(v)this.selectedMedia=(this.config.media||[]).find((w)=>w.entity===this.selectedMedia&&(g||w.room===this.room))?.entity||(this.config.media||[]).find((w)=>g||w.room===this.room)?.entity||"",p.append(this.buildMedia());let x=(this.config.lights||[]).filter((w)=>g||w.room===this.room);if(x.length){let w=i("section","lights-section"),M=i("div","section-heading");M.append(i("h2","",g?"Lichter":"Lichter im Raum")),this.nodes.lightCount=i("span"),M.append(this.nodes.lightCount),w.append(M);let A=i("div","lights-grid");{let C=Math.ceil(x.length/6);A.style.setProperty("--cols",String(Math.ceil(x.length/C)))}for(let C of x){let E=i("article","light-tile"),R=i("div","tile-top"),W=P(`${C.name} einschalten`,C.icon||"mdi:lightbulb-outline",()=>void this.toggleLight(C),"power-toggle"),U=i("div","device-state");R.append(W,U);let ce=i("button","device-name",C.name);ce.addEventListener("click",()=>D(this,C.entity)),E.append(R,ce);let S,Y;if(C.entity.startsWith("light.")){let pe=i("div","brightness");S=i("input"),S.type="range",S.min="1",S.max="100",S.step="1",S.setAttribute("aria-label",`${C.name} Helligkeit`),S.addEventListener("input",()=>{if(U.textContent=S.value+"%",Y)Y.textContent=S.value+"%";this.dim(C.entity,Number(S.value))}),S.addEventListener("change",()=>this.dim(C.entity,Number(S.value),!0)),Y=i("span","level"),pe.append(S,Y),E.append(pe)}else E.append(i("div","plug-caption","Steckdose"));A.append(E),this.lightTiles.push({element:E,config:C,state:U,toggle:W,range:S,level:Y})}w.append(A),p.append(w)}this.tesla=void 0,this.vacuumCard=void 0,this.printerCard=void 0,this.networkCard=void 0,this.tvCard=void 0,this.dishCard=void 0;let f=this.tvEntity();if((g||this.room===this.place("tv"))&&f){if(this.tvCard=new ae,this.tvCard.setConfig({entity:f,name:"TV",daily:this.config.daily,screen:this.config.tv_screen}),this.data)this.tvCard.hass=this.data;p.append(this.tvCard)}let b=this.dishPrefix();if((g||this.room===this.place("dishwasher"))&&b){if(this.dishCard=new _,this.dishCard.setConfig({prefix:b,name:"Dishwasher"}),this.data)this.dishCard.hass=this.data;p.append(this.dishCard)}if((g||this.room===this.place("tesla"))&&this.config.tesla?.prefix){if(this.tesla=new Z,this.tesla.setConfig(this.config.tesla),this.data)this.tesla.hass=this.data;p.append(this.tesla)}if((g||this.room===this.place("vacuum"))&&this.config.vacuum?.startsWith("vacuum.")){if(this.vacuumCard=new ee,this.vacuumCard.setConfig({entity:this.config.vacuum,name:"Robot vacuum"}),this.data)this.vacuumCard.hass=this.data;p.append(this.vacuumCard)}{let w=this.config.printer?.prefix;if((g||this.room===this.place("printer"))&&w){if(this.printerCard=new X,this.printerCard.setConfig({prefix:w,name:this.config.printer?.name}),this.data)this.printerCard.hass=this.data;p.append(this.printerCard)}if(this.config.network&&(g||this.room===this.place("network"))){if(this.networkCard=new q,this.networkCard.setConfig(this.config.network),this.data)this.networkCard.hass=this.data;p.append(this.networkCard)}}this.extras=[];{let w=(M,A,C)=>{if(!C||!(g||this.room===this.place(M)))return;let E=A();if(E.setConfig(C),this.data)E.hass=this.data;p.append(E),this.extras.push(E)};w("energy",()=>new re,this.config.energy),w("roborock",()=>new le,this.config.roborock),w("climate",()=>new de,this.config.climate),w("covers",()=>new oe,this.config.covers),w("pets",()=>new se,this.config.pets)}let L=i("section","glances");if((g||this.room===this.place("dishwasher"))&&this.config.dishwasher&&!this.dishPrefix())this.glance(L,"Dishwasher","mdi:dishwasher",this.config.dishwasher,"dishwasher");if((g||this.room===this.place("vacuum"))&&this.config.vacuum&&!this.config.vacuum.startsWith("vacuum."))this.glance(L,"Robot vacuum","mdi:robot-vacuum",this.config.vacuum,"vacuum");if((g||this.room===this.place("tesla"))&&this.config.car_battery&&!this.config.tesla?.prefix)this.glance(L,"Tesla","mdi:car-electric-outline",this.config.car_battery,"car");if(L.childElementCount)p.append(L);if(!p.childElementCount){let w=i("div","empty-room");w.append(k("mdi:home-outline"),i("h2","","Hier gibt es noch nichts zu steuern"),i("p","","Geräte in diesem Raum erscheinen hier, sobald sie zugeordnet sind.")),p.append(w)}p.classList.toggle("room-page",!g);let y=i("div","service-error");y.hidden=!0,y.setAttribute("role","alert"),this.nodes.error=y,m.append(y);let H=i("nav","dock");H.setAttribute("aria-label","Räume");let T=[{id:"home",name:"Übersicht",icon:""},...this.config.rooms||[]];for(let w of T){let M=i("button","nav-item");M.type="button",M.append(i("span","nav-name",w.name));let A=i("span","room-count");A.setAttribute("aria-label","Lichter an"),M.append(A),M.classList.toggle("active",this.room===w.id),M.setAttribute("aria-current",this.room===w.id?"page":"false"),M.addEventListener("click",()=>{this.room=w.id,this.build(),this.update(),this.navs.find((C)=>C.id===w.id)?.button.focus()}),this.navs.push({button:M,id:w.id,count:A}),H.append(M)}let N=i("span","dock-pill");N.setAttribute("aria-hidden","true"),H.prepend(N),m.append(H),this.finishBuild(n,p,H,N)}finishBuild(e,t,n,s){let r=[...e.querySelectorAll(".rail,.dock,.weather-compact,.light-tile,.glance,.media-card,.rooms-card"),...t.querySelectorAll(":scope>flatwhite-weather-card,:scope>flatwhite-coffee-card,:scope>flatwhite-tv-card,:scope>flatwhite-dishwasher-card,:scope>flatwhite-tesla-card,:scope>flatwhite-vacuum-card,:scope>flatwhite-printer-card,:scope>flatwhite-network-card,:scope>flatwhite-energy-card,:scope>flatwhite-pets-card,:scope>flatwhite-covers-card,:scope>flatwhite-climate-card,:scope>flatwhite-roborock-card")];for(let m of r)if(!m.matches(".rail,.dock"))m.classList.add("tiltable");e.addEventListener("pointerdown",(m)=>{let a=m.composedPath().find((l)=>l instanceof HTMLElement&&l.classList?.contains("tiltable"));if(!a)return;a.classList.add("pressed");let o=()=>{a.classList.remove("pressed"),removeEventListener("pointerup",o),removeEventListener("pointercancel",o)};addEventListener("pointerup",o),addEventListener("pointercancel",o)}),this.lighting=new be(e),this.lighting.setPanels(r);let d=matchMedia("(prefers-reduced-motion: reduce)").matches,h=this.pillFrom,c=this.shownRoom!==this.room;this.shownRoom=this.room,requestAnimationFrame(()=>{let m=n.querySelector(".nav-item.active");if(!m)return;let a=()=>{m.scrollIntoView({block:"nearest",inline:"center"}),this.springPill(s,m.offsetLeft,m.offsetLeft+m.offsetWidth,d)};if(m.offsetWidth)a();else{let l=new ResizeObserver(()=>{if(m.offsetWidth&&m.isConnected)l.disconnect(),a()});l.observe(m)}let o=e.querySelector(".rail");if(this.lenses.push(ge(n,this.root,{bezel:11,scale:44,blur:22})),o)this.lenses.push(ge(o,this.root,{bezel:12,scale:44,blur:18}));if(c&&!d)[...e.querySelector(".page-header").children,...t.children].forEach((p,g)=>p.animate([{opacity:0,transform:"translate3d(0,22px,0) scale(.965)",filter:"blur(10px)"},{opacity:1,transform:"none",filter:"blur(0)"}],{duration:760,delay:Math.min(g,9)*55,easing:"cubic-bezier(.16,1,.3,1)",fill:"backwards"}))})}activities(){let e=[],t=(a)=>a?this.entity(a)?.state:void 0,n=(this.config.lights||[]).filter((a)=>t(a.entity)==="on");if(n.length){let a=Date.now()-this.armedAll<4000;e.push({key:"lights",tone:"amber",icon:"mdi:lightbulb-on",title:`${n.length} ${n.length===1?"Licht":"Lichter"} an`,detail:a?"Nochmal tippen: alle aus":n.map((o)=>o.name).slice(0,2).join(", ")+(n.length>2?` +${n.length-2}`:""),control:{glyph:a?"mdi:check":"mdi:power",label:a?"Bestätigen: alle Lichter aus":"Alle Lichter aus",run:()=>{if(Date.now()-this.armedAll>4000){this.armedAll=Date.now(),this.actSig="",this.update(),setTimeout(()=>{this.actSig="",this.update()},4100);return}this.armedAll=0;for(let o of n)this.run(o.entity,()=>this.data.callService(o.entity.split(".")[0],"turn_off",{entity_id:o.entity}))}}})}for(let a of this.config.media||[]){let o=this.entity(a.entity);if(o?.state!=="playing"||/tv/i.test(a.entity))continue;e.push({key:"media-"+a.entity,tone:"media",image:o.attributes.entity_picture,icon:"mdi:music",title:o.attributes.media_title||"Läuft",detail:[o.attributes.media_artist,a.name].filter(Boolean).join(" · "),target:".media-card",control:{glyph:"mdi:pause",label:`${a.name} pausieren`,run:()=>void this.run(a.entity,()=>this.data.callService("media_player","media_pause",{entity_id:a.entity}))}});break}let s=this.tvEntity(),r=this.entity(s);if(r&&!["off","unavailable","unknown","standby"].includes(r.state))e.push({key:"tv",tone:"indigo",icon:"mdi:television",title:"Fernseher an",detail:r.attributes.media_title||r.attributes.source||"",target:"flatwhite-tv-card"});let d=this.dishPrefix();if(d){let a=t(`sensor.${d}_operation_state`),o=new Date(t(`sensor.${d}_program_finish_time`)||""),l=Number(t(`sensor.${d}_program_progress`));if(a==="run"||a==="pause"||a==="delayedstart"){let p=Number.isNaN(o.getTime())?NaN:Math.max(0,Math.round((o.getTime()-Date.now())/60000));e.push({key:"dish",tone:"blue",icon:"mdi:dishwasher",title:a==="pause"?"Dishwasher paused":a==="delayedstart"?"Dishwasher starts later":Number.isNaN(p)?"Dishwasher running":`${p>=60?`${Math.floor(p/60)}h ${p%60}m`:`${p} min`} left`,detail:["Dishwasher",Number.isFinite(l)?`${Math.round(l)}%`:""].filter(Boolean).join(" · "),target:"flatwhite-dishwasher-card"})}else if(a==="finished")e.push({key:"dish",tone:"blue",icon:"mdi:dishwasher",title:"Dishwasher finished",detail:"Ready to unload",target:"flatwhite-dishwasher-card"})}{let a=this.config.printer?.prefix,o=a?t(`sensor.${a}_print_status`):void 0;if(a&&(o==="running"||o==="pause"||o==="prepare")){let l=Number(t(`sensor.${a}_print_progress`)),p=Number(t(`sensor.${a}_remaining_time`)),g=Number.isFinite(p)?Math.round(p*60):NaN;e.push({key:"print",tone:"teal",icon:"mdi:printer-3d-nozzle",title:o==="pause"?"Print paused":o==="prepare"?"Print starting":Number.isFinite(g)&&g>0?`${g>=60?`${Math.floor(g/60)}h ${g%60}m`:`${g} min`} left`:"Printing",detail:["3D printer",Number.isFinite(l)?`${Math.round(l)}%`:""].filter(Boolean).join(" · "),target:"flatwhite-printer-card"})}}let h=this.entity(this.config.vacuum);if(h&&["cleaning","returning","paused","error"].includes(h.state)){let a=this.config.vacuum.split(".")[1],o=t(`sensor.${a}_current_room`);e.push({key:"vac",tone:h.state==="error"?"red":"teal",icon:"mdi:robot-vacuum",title:h.state==="cleaning"?"Vacuum cleaning":h.state==="returning"?"Vacuum heading home":h.state==="paused"?"Vacuum paused":"Vacuum needs help",detail:Q(o)?o:"Robot vacuum",target:"flatwhite-vacuum-card"})}if(this.entity(this.config.coffee?.entity)?.state==="on")e.push({key:"coffee",tone:"crema",icon:"mdi:coffee",title:"Linea Micra on",detail:"Coffee machine",target:"flatwhite-coffee-card"});let m=this.config.tesla?.prefix;if(m){let a=(t(`sensor.${m}_charging`)||"").toLowerCase(),o=Number(t(`sensor.${m}_battery_level`));if(a==="charging"||a==="starting")e.push({key:"tesla",tone:"green",icon:"mdi:ev-station",title:`Charging${Number.isFinite(o)?` · ${Math.round(o)}%`:""}`,detail:this.config.tesla?.name||"Tesla",target:"flatwhite-tesla-card"});else if(Number.isFinite(o)&&o<=20)e.push({key:"tesla",tone:"red",icon:"mdi:battery-alert-variant-outline",title:`Battery ${Math.round(o)}%`,detail:this.config.tesla?.name||"Tesla",target:"flatwhite-tesla-card"})}{let a=this.config.roborock,o=a?this.entity(a.entity):void 0;if(a&&o&&["cleaning","returning","paused","error"].includes(o.state)){let l=a.entity.split(".")[1],p=t(`sensor.${l}_aktueller_raum`),g=Number(t(`sensor.${l}_reinigungsfortschritt`));e.push({key:"vac",tone:o.state==="error"?"red":"teal",icon:"mdi:robot-vacuum",title:o.state==="cleaning"?`${a.name||"Staubi"} saugt`:o.state==="returning"?`${a.name||"Staubi"} fährt heim`:o.state==="paused"?`${a.name||"Staubi"} pausiert`:`${a.name||"Staubi"} braucht Hilfe`,detail:[Q(p)?p:"",Number.isFinite(g)&&g>0?`${Math.round(g)} %`:""].filter(Boolean).join(" · ")||"Saugroboter",target:"flatwhite-roborock-card"})}}{let a=this.config.energy;if(a){let o=Number(t(a.pv)),l=Number(t(a.soc)),p=Number(t(a.grid_export));if(Number.isFinite(o)&&o>0.05)e.push({key:"pv",tone:"amber",icon:"mdi:solar-power-variant",title:`Sonne · ${B(o)}`,detail:[Number.isFinite(l)?`Akku ${Math.round(l)} %`:"",Number.isFinite(p)&&p>0.05?`${B(p)} Einspeisung`:""].filter(Boolean).join(" · ")||"PV-Anlage",target:"flatwhite-energy-card"})}}{let a=this.entity(this.config.lock);if(a&&(a.state==="unlocked"||a.state==="open"||a.state==="jammed")){let o=this.config.lock;e.push({key:"lock",tone:a.state==="jammed"?"red":"indigo",icon:"mdi:lock-open-variant-outline",title:a.state==="jammed"?"Schloss klemmt":"Haustür aufgeschlossen",detail:"Türschloss",control:a.state==="jammed"?void 0:{glyph:"mdi:lock-outline",label:"Abschließen",run:()=>void this.run(o,()=>this.data.callService("lock","lock",{entity_id:o}))}})}}for(let a of this.config.people||[]){let o=this.entity(a.entity);if(!o)continue;let l=(this.data?.user?.name||"").toLowerCase().split(" ")[0];if(l&&a.name.toLowerCase().startsWith(l))continue;let p=o.state==="home"?"zuhause":o.state==="not_home"?"unterwegs":o.state;e.push({key:"p-"+a.entity,tone:"media",image:o.attributes.entity_picture,icon:"mdi:account",title:a.name,detail:p})}return e}renderActivities(){let e=this.nodes.activities;if(!e)return;let t=this.room==="home"?this.activities():[],n=JSON.stringify(t.map((r)=>[r.key,r.title,r.detail,r.image,r.control?.glyph]));if(n===this.actSig)return;this.actSig=n;let s=new Set([...e.children].map((r)=>r.dataset.key));e.replaceChildren(...t.map((r)=>{let d=i("div",`activity tone-${r.tone}`);d.dataset.key=r.key;let h=i("button","activity-main");h.type="button";let c=i("span","activity-icon");if(r.image){let a=i("img");a.alt="",a.src=r.image,c.append(a),c.classList.add("art")}else c.append(k(r.icon||"mdi:circle"));let m=i("span","activity-text");if(m.append(i("span","activity-title",r.title),i("span","activity-detail",r.detail)),h.append(c,m),h.addEventListener("click",()=>{if(r.target)this.root.querySelector(r.target)?.scrollIntoView({behavior:"smooth",block:"center"})}),d.append(h),r.control){let a=P(r.control.label,r.control.glyph,r.control.run,"activity-control");d.append(a)}if(!s.has(r.key)&&s.size+t.length>0&&!matchMedia("(prefers-reduced-motion: reduce)").matches)d.animate([{opacity:0,transform:"scale(.82)",filter:"blur(6px)"},{opacity:1,transform:"none",filter:"blur(0)"}],{duration:520,easing:"cubic-bezier(.3,1.35,.5,1)"});return d})),e.hidden=!t.length}buildRooms(){let e=i("article","rooms-card"),t=i("div","rooms-head");t.append(i("h2","","Räume")),this.nodes.roomsSummary=i("span","rooms-summary"),t.append(this.nodes.roomsSummary),e.append(t);let n=i("div","rooms-list");return(this.config.rooms||[]).forEach((s,r)=>{let d=i("div","room-row");d.style.setProperty("--room",Ye[r%Ye.length]);let h=i("button","room-open");h.type="button",h.setAttribute("aria-label",`${s.name} öffnen`);let c=i("span","room-icon");c.append(k(s.icon));let m=i("span","room-text"),a=i("span","room-detail");m.append(i("span","room-name",s.name),a),h.append(c,m),h.addEventListener("click",()=>{this.room=s.id,this.build(),this.update(),window.scrollTo({top:0,behavior:"smooth"})});let o=i("span","room-lights"),l=P(`Lichter in ${s.name} schalten`,"mdi:lightbulb-group-outline",()=>void this.toggleRoom(s.id),"room-toggle");d.append(h,o,l),n.append(d),this.roomRows.push({id:s.id,row:d,detail:a,count:o,toggle:l})}),e.append(n),e}roomActivity(e){let t=[],n=(s)=>s?this.entity(s)?.state:void 0;for(let s of this.config.media||[]){if(s.room!==e)continue;let r=n(s.entity);if(r==="playing")t.push(`${s.name.replace(/^Living room /,"")} spielt`);else if(/tv/i.test(s.entity)&&r&&!["off","unavailable","unknown","standby"].includes(r))t.push("Fernseher an")}if(e===this.place("coffee")||e===this.place("dishwasher")){if(e===this.place("coffee")&&n(this.config.coffee?.entity)==="on")t.push("Coffee on");let s=e===this.place("dishwasher")?this.dishPrefix():void 0,r=s?n(`sensor.${s}_operation_state`):void 0;if(r==="run")t.push("Dishwasher running");else if(r==="finished")t.push("Dishwasher finished")}{let s=this.config.printer?.prefix;if(s&&e===this.place("printer")){let r=n(`sensor.${s}_print_status`),d=Number(n(`sensor.${s}_print_progress`));if(r==="running")t.push(Number.isFinite(d)?`Printing ${Math.round(d)}%`:"Printing");else if(r==="pause")t.push("Print paused")}}if(e===this.place("vacuum")){let s=n(this.config.vacuum);if(s&&["cleaning","returning","paused","error"].includes(s))t.push(s==="cleaning"?"Vacuum cleaning":s==="returning"?"Vacuum heading home":s==="paused"?"Vacuum paused":"Vacuum needs help")}{let s=this.config.roborock;if(s&&e===this.place("roborock")){let r=n(s.entity);if(r==="cleaning")t.push(`${s.name||"Staubi"} saugt`);else if(r==="returning")t.push(`${s.name||"Staubi"} fährt heim`)}}if(e===this.place("tesla")&&this.config.tesla?.prefix){let s=(n(`sensor.${this.config.tesla.prefix}_charging`)||"").toLowerCase();if(s==="charging"||s==="starting")t.push(`${this.config.tesla.name||"Car"} charging`)}return t}async toggleRoom(e){let t=(this.config.lights||[]).filter((r)=>r.room===e&&Q(this.entity(r.entity)?.state));if(!t.length||!z(this.data))return;let n=t.some((r)=>this.entity(r.entity)?.state==="on"),s=t.filter((r)=>this.entity(r.entity)?.state==="on"===n);this.nodes.error.hidden=!0;for(let r of s)this.intend(r.entity,n?"off":"on");this.update(),await Promise.all(s.map((r)=>this.send(r.entity,n?"turn_off":"turn_on")))}renderRooms(){if(!this.roomRows.length)return;let e=0;for(let t of this.roomRows){let n=(this.config.lights||[]).filter((h)=>h.room===t.id),s=n.filter((h)=>this.entity(h.entity)?.state==="on"),r=this.roomActivity(t.id);if(s.length||r.length)e++;t.row.classList.toggle("lit",s.length>0),t.row.classList.toggle("busy",r.length>0),t.count.textContent=s.length?String(s.length):"",t.count.setAttribute("aria-label",`${s.length} von ${n.length} Lichtern an`),t.count.hidden=!s.length;let d=[...r];if(s.length)d.unshift(s.length===n.length&&n.length>1?"Alle Lichter an":`${s.length} ${s.length===1?"Licht":"Lichter"} an`);{let h=(this.config.rooms||[]).find((m)=>m.id===t.id),c=h?.temp?Number(this.entity(h.temp)?.state):NaN;if(Number.isFinite(c))d.push(`${c.toLocaleString("de-DE",{maximumFractionDigits:1})} °C`)}t.detail.textContent=d.join(" · ")||(n.length?`${n.length} ${n.length===1?"Licht":"Lichter"}, alle aus`:"Ruhig"),t.toggle.hidden=!n.length,t.toggle.classList.toggle("on",s.length>0),t.toggle.setAttribute("aria-pressed",String(s.length>0)),t.toggle.setAttribute("aria-label",s.length?"Lichter aus":"Lichter an"),t.toggle.title=t.toggle.getAttribute("aria-label"),t.toggle.disabled=!z(this.data)}if(this.nodes.roomsSummary)this.nodes.roomsSummary.textContent=e?`${e} aktiv`:"Alles ruhig"}buildMedia(){let e=i("article","media-card"),t=i("div","media-head");t.append(i("h2","","Musik")),e.append(t);let n=i("div","speakers");n.setAttribute("role","radiogroup"),n.setAttribute("aria-label","Lautsprecher"),this.speakerButtons=[];for(let g of this.config.media||[]){if(this.room!=="home"&&g.room!==this.room)continue;let u=i("button","speaker");u.type="button",u.setAttribute("role","radio");let v=i("img","speaker-photo");v.alt="";let x=ft(g),f=i("span","speaker-glyph");f.append(k(x.glyph)),Se(v,me(x.file),f),u.append(v,f,i("span","speaker-name",g.name.replace(/^Living room /,""))),u.addEventListener("click",()=>{this.selectedMedia=g.entity,this.update()}),this.speakerButtons.push({entity:g.entity,button:u}),n.append(u)}n.hidden=this.speakerButtons.length<2,e.append(n);let s=i("div","media-display"),r=i("div","album"),d=i("img");d.alt="Albumcover",d.hidden=!0;let h=i("span","album-fallback");h.append(k("mdi:music")),r.append(d,h);let c=i("div","track");this.mediaNodes.title=i("div","track-title"),this.mediaNodes.artist=i("div","track-artist"),c.append(this.mediaNodes.title,this.mediaNodes.artist),s.append(r,c),e.append(s);{let g=i("div","spotify-devices");g.setAttribute("aria-label","Wiedergabegerät"),this.mediaNodes.devices=g,e.append(g)}this.mediaNodes.art=d,this.mediaNodes.fallback=h;let m=i("div","transport");this.mediaNodes.previous=P("Vorheriger Titel","mdi:skip-previous",()=>void this.media("media_previous_track")),this.mediaNodes.play=P("Wiedergabe / Pause","mdi:play",()=>void this.media("media_play_pause"),"play-button"),this.mediaNodes.next=P("Nächster Titel","mdi:skip-next",()=>void this.media("media_next_track")),m.append(this.mediaNodes.previous,this.mediaNodes.play,this.mediaNodes.next),e.append(m);let a=i("div","volume");a.append(k("mdi:volume-low"));let o=i("input");o.type="range",o.min="0",o.max="100",o.step="1",o.setAttribute("aria-label","Lautstärke");let l=ie((g)=>void this.data?.callService("media_player","volume_set",{entity_id:this.selectedMedia,volume_level:g/100}).catch(()=>{}));o.addEventListener("input",()=>{this.mediaNodes.volumeText.textContent=o.value+"%",l(Number(o.value))}),o.addEventListener("change",()=>l(Number(o.value),!0)),this.mediaNodes.volume=o,this.mediaNodes.volumeText=i("span","volume-value"),a.append(o,this.mediaNodes.volumeText),e.append(a);let p=i("button","open-player","Player öffnen");return p.addEventListener("click",()=>D(this,this.selectedMedia)),e.append(p),e}glance(e,t,n,s,r){let d=i("button","glance");d.type="button",d.addEventListener("click",()=>D(this,s));let h=i("span","glance-icon");h.append(k(n));let c=i("div"),m=i("div","glance-state");c.append(i("span","glance-name",t),m);let a=i("span","glance-detail");d.append(h,c,a),e.append(d),this.glanceNodes.push({id:s,state:m,detail:a,kind:r})}optimistic=new Map;entity(e){let t=e?this.data?.states[e]:void 0,n=e?this.optimistic.get(e):void 0;if(!n||!t)return t;let s=n.brightness;if(t.state===n.state&&(s===void 0||n.state!=="on"||Math.abs(Number(t.attributes.brightness||0)-s)<=3)||Date.now()>n.until)return this.optimistic.delete(e),t;return{...t,state:n.state,attributes:{...t.attributes,...s!==void 0?{brightness:s}:{}}}}intend(e,t,n){this.optimistic.set(e,{state:t,brightness:n,until:Date.now()+4000})}async send(e,t,n={}){try{await this.data.callService(e.split(".")[0],t,{entity_id:e,...n})}catch{this.optimistic.delete(e),this.nodes.error.textContent="Das Licht hat nicht reagiert. Bitte nochmal versuchen.",this.nodes.error.hidden=!1,this.update()}}dimmers=new Map;dim(e,t,n=!1){let s=this.entity(e)?.state==="on";if(this.intend(e,"on",Math.round(t*2.55)),!s)this.update();let r=this.dimmers.get(e);if(!r)r=ie((d)=>void this.send(e,"turn_on",{brightness_pct:d})),this.dimmers.set(e,r);if(r(t,n),n)this.update()}place(e){return this.config.placement?.[e]??{tv:"living_room",coffee:"kitchen",dishwasher:"kitchen",vacuum:"studio",tesla:"garage",printer:"studio",network:"hallway",energy:"",pets:"living_room",covers:"living_room",climate:"",roborock:"living_room"}[e]}tvEntity(){if(this.config.tv)return this.config.tv;return(this.config.media||[]).find((e)=>/(^|[._ ])tv($|[._ ])/i.test(e.entity)||/\bTV\b/.test(e.name))?.entity}dishPrefix(){return this.config.dishwasher?.match(/^sensor\.(.+)_operation_state$/)?.[1]}update(){if(!this.nodes.page)return;let e=this.dark();this.nodes.page.classList.toggle("dark",e),this.nodes.page.classList.toggle("light",!e),this.nodes.page.style.colorScheme=e?"dark":"light";let t=Ce.some(([a])=>a===this.prefs.backdrop)?this.prefs.backdrop:"stone";for(let[a]of Ce)this.nodes.page.classList.toggle(`bd-${a}`,a===t);for(let a of this.swatches)a.button.classList.toggle("selected",a.id===t),a.button.setAttribute("aria-pressed",String(a.id===t));{let a=bt(new Date().getHours()),o=this.nodes.sky;a.forEach((l,p)=>o.style.setProperty(`--c${(p+1)%5}`,l))}if(this.nodes.theme.setAttribute("aria-label",e?"Heller Modus":"Dunkler Modus"),this.nodes.theme.title=e?"Heller Modus":"Dunkler Modus",this.coffee){if(this.coffee.setAttribute("appearance",e?"dark":"light"),this.data)this.coffee.hass=this.data}if(this.tesla){if(this.tesla.setAttribute("appearance",e?"dark":"light"),this.data)this.tesla.hass=this.data}if(this.vacuumCard){if(this.vacuumCard.setAttribute("appearance",e?"dark":"light"),this.data)this.vacuumCard.hass=this.data}if(this.printerCard){if(this.printerCard.setAttribute("appearance",e?"dark":"light"),this.data)this.printerCard.hass=this.data}if(this.networkCard){if(this.networkCard.setAttribute("appearance",e?"dark":"light"),this.data)this.networkCard.hass=this.data}for(let a of[this.tvCard,this.dishCard,this.weatherCard,...this.extras]){if(!a)continue;if(a.setAttribute("appearance",e?"dark":"light"),this.data)a.hass=this.data}let n=new Date,s=this.data?.locale?.language||navigator.language;this.nodes.date.textContent=new Intl.DateTimeFormat(s,{weekday:"long",day:"numeric",month:"long"}).format(n);let r=n.getHours(),d=this.room==="home"?`${r<5?"Gute Nacht":r<11?"Guten Morgen":r<14?"Mahlzeit":r<18?"Guten Tag":r<22?"Guten Abend":"Gute Nacht"}${((a)=>a?`, ${a}`:"")(this.config.name||this.data?.user?.name?.split(" ")[0]||"")}.`:(this.config.rooms||[]).find((a)=>a.id===this.room)?.name||"Home";this.nodes.greeting.textContent=d,this.nodes.clock.textContent=new Intl.DateTimeFormat(s,{hour:"2-digit",minute:"2-digit"}).format(n);let h=(this.config.lights||[]).filter((a)=>this.entity(a.entity)?.state==="on").length;this.nodes.summary.textContent=!z(this.data)?"Keine Verbindung zu Home Assistant.":this.room==="home"?`${h?`${h} ${h===1?"Licht ist":"Lichter sind"} an`:"Alle Lichter sind aus"}`:(()=>{let a=(this.config.lights||[]).filter((p)=>p.room===this.room),o=a.filter((p)=>this.entity(p.entity)?.state==="on").length,l=(this.config.media||[]).filter((p)=>p.room===this.room).length;return[a.length?`${o?`${o} an`:"Kein Licht an"} · ${a.length} ${a.length===1?"Licht":"Lichter"}`:"",l?`${l} ${l===1?"Lautsprecher":"Lautsprecher & Bildschirme"}`:""].filter(Boolean).join(" · ")||"Noch nichts verbunden"})(),this.nodes.connection.textContent=z(this.data)?"Home Assistant":"Getrennt";for(let a of this.navs)a.count.textContent=a.id==="home"?"":String((this.config.lights||[]).filter((o)=>o.room===a.id&&this.entity(o.entity)?.state==="on").length||"");let c=this.entity(this.config.weather),m=c?.state==="sunny"?"mdi:weather-sunny":c?.state==="rainy"||c?.state==="pouring"?"mdi:weather-rainy":c?.state==="clear-night"?"mdi:weather-night":"mdi:weather-partly-cloudy";this.nodes.weather.replaceChildren(k(m),i("span","weather-temperature",Le(c?.attributes.temperature)?`${Math.round(Number(c?.attributes.temperature))}${c?.attributes.temperature_unit||"°C"}`:"—"),i("span","weather-description",{sunny:"Sonnig",cloudy:"Bewölkt",partlycloudy:"Teils bewölkt","clear-night":"Klare Nacht",lightning:"Gewitter","lightning-rainy":"Gewitter",snowy:"Schnee",rainy:"Regen",pouring:"Starkregen","snowy-rainy":"Schneeregen",windy:"Windig",fog:"Nebel"}[c?.state||""]||j(c?.state))),this.nodes.weather.disabled=!c;for(let a of this.lightTiles){let o=this.entity(a.config.entity),l=z(this.data)&&Q(o?.state),p=o?.state==="on",g=this.litBefore.get(a.config.entity);if(this.litBefore.set(a.config.entity,p),g===!1&&p&&!matchMedia("(prefers-reduced-motion: reduce)").matches)a.toggle.animate([{boxShadow:"0 0 0 0 rgba(255,182,72,.75)"},{boxShadow:"0 0 0 34px rgba(255,182,72,0)"}],{duration:900,easing:"cubic-bezier(.16,1,.3,1)"}),a.element.animate([{filter:"brightness(1.25)"},{filter:"brightness(1)"}],{duration:900,easing:"cubic-bezier(.16,1,.3,1)"});if(a.element.classList.toggle("on",p),a.state.textContent=l?p?a.range&&typeof o?.attributes.brightness==="number"&&o.attributes.brightness>0?Math.round(o.attributes.brightness/255*100)+"%":"An":"Aus":"Offline",a.toggle.disabled=!l,a.toggle.setAttribute("aria-label",`${a.config.name} ${p?"ausschalten":"einschalten"}`),a.toggle.setAttribute("aria-pressed",String(p)),a.range){let u=o?.attributes.supported_color_modes,v=Array.isArray(u)?u.some((f)=>f!=="onoff"):typeof o?.attributes.brightness==="number",x=Math.round(Number(o?.attributes.brightness||0)/255*100);if(a.range.disabled=!l||!v,!a.range.matches(":active"))a.range.value=String(Math.max(1,x));if(a.range.parentElement.hidden=!v,a.level&&!a.range.matches(":active"))a.level.textContent=p?x>0?x+"%":"An":"Aus"}}if(this.nodes.lightCount)this.nodes.lightCount.textContent=`${this.lightTiles.filter((a)=>this.entity(a.config.entity)?.state==="on").length} an`;if(this.mediaNodes.title){let a=this.entity(this.selectedMedia),o=z(this.data)&&Q(a?.state),l=a?.state==="playing",p=!!a?.attributes.media_title;this.mediaNodes.title.textContent=a?.attributes.media_title||(!o?"Nicht erreichbar":a?.state==="off"?"Player ist aus":"Gerade läuft nichts"),this.mediaNodes.artist.textContent=a?.attributes.media_artist||a?.attributes.media_album_name||(this.config.media||[]).find((b)=>b.entity===this.selectedMedia)?.name||"";{let b=this.mediaNodes.devices,L=Array.isArray(a?.attributes.source_list)?a.attributes.source_list:[],y=a?.attributes.source,H=JSON.stringify([this.selectedMedia,L,y,o]);if(b&&b.dataset.sig!==H)b.dataset.sig=H,b.hidden=L.length<1,b.replaceChildren(...L.map((T)=>{let N=i("button","device"+(T===y?" selected":""));return N.type="button",N.append(k(/büro|desktop|pc/i.test(T)?"mdi:monitor-speaker":/echo|dot|alexa/i.test(T)?"mdi:speaker-message":"mdi:speaker"),i("span","",T)),N.disabled=!o,N.title=T===y?`Läuft auf ${T}`:`Auf ${T} abspielen`,N.addEventListener("click",()=>{if(T!==y)this.run(this.selectedMedia,()=>this.data.callService("media_player","select_source",{entity_id:this.selectedMedia,source:T}))}),N}));if(y&&this.mediaNodes.artist.textContent&&!this.mediaNodes.artist.textContent.includes(y)&&a?.state!=="idle")this.mediaNodes.artist.textContent+=` · ${y}`}for(let b of this.speakerButtons){let L=b.entity===this.selectedMedia;b.button.classList.toggle("selected",L),b.button.setAttribute("aria-checked",String(L));let y=this.entity(b.entity)?.state;b.button.classList.toggle("playing",y==="playing")}let g=a?.attributes.entity_picture,u=this.mediaNodes.art;if(u.hidden=!g,g&&u.getAttribute("src")!==g)u.src=g;this.mediaNodes.fallback.hidden=!!g;let v=Number(a?.attributes.supported_features||0);for(let[b,L]of[["previous",16],["next",32],["play",l?1:16384]]){let y=this.mediaNodes[b];y.disabled=!o||this.pending.has(this.selectedMedia)||!(v&L)||!l&&!p&&a?.state!=="paused"}this.mediaNodes.play.replaceChildren(k(l?"mdi:pause":"mdi:play")),this.mediaNodes.play.setAttribute("aria-label",l?"Pausieren":"Fortsetzen");let x=this.mediaNodes.volume,f=Math.round(Number(a?.attributes.volume_level||0)*100);if(x.disabled=!o||!(v&4),this.root.activeElement!==x&&!x.matches(":active"))x.value=String(f),this.mediaNodes.volumeText.textContent=o?f+"%":"—"}for(let a of this.glanceNodes){let o=this.entity(a.id);if(a.state.textContent=j(o?.state),a.detail.textContent="",a.kind==="dishwasher"){let l=this.entity(this.config.dishwasher_progress);if(o?.state?.toLowerCase().includes("run")&&Q(l?.state))a.detail.textContent=l.state+"%"}if(a.kind==="vacuum"){let l=o?.attributes.battery_level;a.state.textContent=j(o?.state),a.detail.textContent=Le(l)?l+"%":""}if(a.kind==="car")a.state.textContent=Le(o?.state)?o.state+"% battery":"Unavailable",a.detail.textContent=j(this.entity(this.config.car_charging)?.state)}this.renderActivities(),this.renderRooms(),he(this.root)}async run(e,t){if(this.pending.has(e)||!z(this.data))return;this.pending.add(e),this.nodes.error.hidden=!0,this.update();try{await t()}catch{this.nodes.error.textContent="Das hat nicht reagiert. Bitte nochmal versuchen.",this.nodes.error.hidden=!1}finally{this.pending.delete(e),this.update()}}async toggleLight(e){let t=this.entity(e.entity);if(!Q(t?.state)||!z(this.data))return;let n=t.state!=="on";this.nodes.error.hidden=!0,this.intend(e.entity,n?"on":"off"),this.update(),await this.send(e.entity,n?"turn_on":"turn_off")}async media(e){if(!Q(this.entity(this.selectedMedia)?.state))return;await this.run(this.selectedMedia,()=>this.data.callService("media_player",e,{entity_id:this.selectedMedia}))}}function Q(e){return!!e&&e!=="unknown"&&e!=="unavailable"}function Le(e){return e!==null&&e!==void 0&&e!==""&&Number.isFinite(Number(e))}for(let[e,t]of[["flatwhite-energy-card",re],["flatwhite-pets-card",se],["flatwhite-covers-card",oe],["flatwhite-climate-card",de],["flatwhite-roborock-card",le]])if(!customElements.get(e))customElements.define(e,t);if(!customElements.get("flatwhite-coffee-card"))customElements.define("flatwhite-coffee-card",J);if(!customElements.get("flatwhite-tesla-card"))customElements.define("flatwhite-tesla-card",Z);if(!customElements.get("flatwhite-vacuum-card"))customElements.define("flatwhite-vacuum-card",ee);if(!customElements.get("flatwhite-tv-card"))customElements.define("flatwhite-tv-card",ae);if(!customElements.get("flatwhite-dishwasher-card"))customElements.define("flatwhite-dishwasher-card",_);if(!customElements.get("flatwhite-printer-card"))customElements.define("flatwhite-printer-card",X);if(!customElements.get("flatwhite-network-card"))customElements.define("flatwhite-network-card",q);if(!customElements.get("flatwhite-weather-card"))customElements.define("flatwhite-weather-card",ne);if(!customElements.get("flatwhite-home-card"))customElements.define("flatwhite-home-card",Ae);var F=window.customCards||(window.customCards=[]);if(!F.some((e)=>e.type==="flatwhite-coffee-card"))F.push({type:"flatwhite-coffee-card",name:"La Marzocco",description:"Micra, original Mini and Mini R. Real finishes and machine controls.",preview:!0});if(!F.some((e)=>e.type==="flatwhite-tesla-card"))F.push({type:"flatwhite-tesla-card",name:"Tesla",description:"Battery, range, charging, lock, sentry, climate and quick actions for a Tesla Fleet car.",preview:!1});if(!F.some((e)=>e.type==="flatwhite-vacuum-card"))F.push({type:"flatwhite-vacuum-card",name:"Robot vacuum",description:"Live map, rooms, start / pause / dock and cleaning mode for Dreame and Mova vacuums.",preview:!1});if(!F.some((e)=>e.type==="flatwhite-tv-card"))F.push({type:"flatwhite-tv-card",name:"TV",description:"Your TV showing today's Two of a Kind illustration, with power, volume, apps and sources.",preview:!1});if(!F.some((e)=>e.type==="flatwhite-dishwasher-card"))F.push({type:"flatwhite-dishwasher-card",name:"Dishwasher",description:"Progress, finish time, programs, options, start and stop for Home Connect dishwashers.",preview:!1});if(!F.some((e)=>e.type==="flatwhite-printer-card"))F.push({type:"flatwhite-printer-card",name:"3D printer",description:"Progress, camera, temperatures and AMS filament for Bambu Lab printers.",preview:!1});if(!F.some((e)=>e.type==="flatwhite-network-card"))F.push({type:"flatwhite-network-card",name:"Network",description:"Internet status, speed test and Tailscale devices.",preview:!1});if(!F.some((e)=>e.type==="flatwhite-weather-card"))F.push({type:"flatwhite-weather-card",name:"Weather",description:"Now, the next hours and the week as temperature-range bars.",preview:!1});if(!F.some((e)=>e.type==="flatwhite-home-card"))F.push({type:"flatwhite-home-card",name:"Flatwhite Home",description:"A personal Home Assistant dashboard with rooms, lights, listening and coffee.",preview:!1});
