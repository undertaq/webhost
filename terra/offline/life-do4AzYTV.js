terraDefine("life-do4AzYTV.js", function(module,exports,require){
"use strict";
const e=require("./driving-Dfp4GBD1.js"),t=require("./main-4FcnX25P.js");function n(e){let t=e=>Math.max(-192,Math.min(192,Math.round(e/32)*32)),n=t(e.x),r=t(e.z),i=Math.abs(e.x-n)<Math.abs(e.z-r);return{foot:i?{x:n,z:e.z}:{x:e.x,z:r},nodes:[{x:n,z:r},i?{x:n,z:r+Math.sign(e.z-r)*32}:{x:n+Math.sign(e.x-n)*32,z:r}].filter(e=>Math.max(Math.abs(e.x),Math.abs(e.z))<=192&&(e.x||e.z))}}function r(e,t){return e.x===0&&t.x===0&&e.z*t.z<=0||e.z===0&&t.z===0&&e.x*t.x<=0}function i(t,i){if(e.n(t,i)<12)return[t,i];let a=n(t),o=n(i),s=a.foot,c=o.foot;if((s.x===c.x||s.z===c.z)&&!r(s,c))return[t,s,c,i];let l=1/0,u=[t,i];function d(n){let a=0,o=0;for(let t=1;t<n.length;t++){if(r(n[t-1],n[t]))return;let i=e.n(n[t-1],n[t]);if(!i)continue;let s=n[t].x===n[t-1].x?1:2;o&&o!==s&&(a+=3),o=s,a+=i}a>=l||(l=a,u=[t,...n,i])}for(let e of a.nodes)for(let t of o.nodes){d([s,e,{x:t.x,z:e.z},t,c]),d([s,e,{x:e.x,z:t.z},t,c]);for(let n of[-32,32])!e.x&&!t.x&&d([s,e,{x:n,z:e.z},{x:n,z:t.z},t,c]),!e.z&&!t.z&&d([s,e,{x:e.x,z:n},{x:t.x,z:n},t,c])}return u}var a=e=>document.getElementById(e),o=Array.from({length:13},(e,t)=>(t-6)*32).map(e=>`M`+e+` -196v392 M-196 `+e+`h392`).join(` `),s=`<section id="streets" hidden>
  <button id="wallet" class="glass" title="生活手帳 (M)">
    <strong>台北市 <small>信義區</small></strong><b id="cash"></b>
    <span>飽足 <i id="satiety"></i></span><span>精神 <i id="energy"></i></span>
  </button>
  <button id="radar" class="glass" aria-label="街區地圖">
    <svg viewBox="-88 -76 176 152" aria-hidden="true">
      <g id="cityGrid">
        <rect x="-196" y="-196" width="392" height="392" fill="#38515a"/>
        <path d="${o}" stroke="#132933" stroke-width="8" />
        <path d="${o}" stroke="#87a8a9" stroke-width=".6" opacity=".65" stroke-dasharray="3 2"/>
        <rect x="-28" y="-28" width="56" height="56" fill="#577879"/>
        <rect x="-17" y="-17" width="34" height="34" fill="#182f3a"/>
        <text y="3">101</text>
        <circle cx="16" cy="48" r="10" fill="#659a7a"/>
        <g class="pins"><text x="80" y="52">餐</text><text x="80" y="84">書</text><text x="16" y="84">藝</text><text x="16" y="151">家</text></g>
        <path id="mapRoute" stroke="#ffd082" stroke-width="2" stroke-dasharray="3 2" fill="none"/>
        <rect id="parked" x="-2.6" y="-4.4" width="5.2" height="8.8" rx="1.4" stroke="#2a3943" stroke-width="1" fill="#ffaf43"/>
      </g>
      <circle id="waypoint" r="4" fill="#ffc571" stroke="#fff" stroke-width="1.25"/>
      <path id="myDirection" fill="#86ffdb" stroke="#0f2530" stroke-width="1.35" d="M0 -9L6 7L0 4L-6 7Z"/>
      <text x="-76" y="-61">N</text>
    </svg>
    <span><kbd>M</kbd><b id="destination"></b></span>
  </button>
  <div id="contact" hidden></div>
  <div id="commands">
    <div id="notice" class="glass" role="status" hidden></div>
    <span id="driveKeys">W / S　前進與倒車　 ·　 A / D　轉向</span>
    <div id="actions">
      <button id="interact" class="glass"><kbd>E</kbd><span id="actionText"></span></button>
      <button id="service" class="glass"></button>
      <button id="rideCar" class="glass"><kbd>F</kbd><span id="carText"></span></button>
      <button id="brake" class="glass"><kbd>Space</kbd>煞車</button>
    </div>
  </div>
  <div id="speed" class="glass"></div>
  <dialog class="glass" id="lifeDialog" aria-label="城市生活">
    <header><span id="topic"></span><button id="bye" aria-label="關閉">×</button></header>
    <div id="speech"></div><div id="choices"></div>
  </dialog>
</section>`,c=e=>Math.round(e)+` m`,l=new t.Wt;function u(e,t){let n=a(e);n.textContent!==t&&(n.textContent=t)}var d=class{player;sky;dialog;current;subject=null;constructor(e,t){this.player=e,this.sky=t,a(`ui`).insertAdjacentHTML(`beforeend`,s),this.dialog=a(`lifeDialog`),a(`radar`).onclick=a(`wallet`).onclick=()=>this.key(`KeyM`),a(`rideCar`).onclick=()=>this.key(`KeyF`),a(`interact`).onclick=()=>this.key(`KeyE`),a(`service`).onclick=()=>{this.current&&this.venue(this.current)},a(`brake`).onpointerdown=e=>{this.current&&(a(`brake`).setPointerCapture(e.pointerId),this.current.brake=!0)},a(`brake`).onlostpointercapture=()=>{this.current&&(this.current.brake=!1)},a(`bye`).onclick=()=>this.dialog.close(),this.dialog.onclick=e=>{e.target===this.dialog&&this.dialog.close()},this.dialog.onclose=()=>{this.current?.residents.talk(null),this.subject=null,this.current&&(this.current.brake=!1)}}key(e){let t=this.player.life;if(!t)return!1;if(e===`KeyF`)this.player.useCar();else if(e===`KeyM`)this.map(t);else if(e===`KeyE`&&!t.driving&&!this.player.lift){let e=t.nearby;e?this.conversation(t,e):t.place?this.venue(t):t.notify(`請靠近行人，或進入地圖上的商店`)}else if(e!==`Space`||!t.driving)return!1;return!0}show(e,t){this.player.stopInput(),u(`topic`,e),a(`speech`).innerHTML=t,a(`choices`).replaceChildren(),this.dialog.open||this.dialog.showModal()}action(e,t,n,r=!0){let i=document.createElement(`button`);i.id=e,i.textContent=t,i.onclick=()=>{n(),r&&this.dialog.close()},a(`choices`).append(i)}conversation(e,t,n=e.line(t)){this.subject=t,e.residents.talk(t);let r=e.profile;this.show(t.name,`<small>`+t.job+`　·　`+t.activity+`　·　好感 `+(r.friends.get(t.id)??0)+` / 5</small>`+n),this.action(`chat`,`聊聊近況`,()=>this.conversation(e,t,e.chat(t)),!1),r.delivery||this.action(`accept`,`接下送件委託　＋ $280`,()=>e.accept(t)),r.books&&this.action(`gift`,`贈送旅行隨筆`,()=>this.conversation(e,t,e.chat(t,!0)),!1),e.place&&this.action(`shopHere`,e.service,()=>this.venue(e),!1)}venue(e){let n=e.place;n&&(this.show(e.venue||e.places[n].name,`<small>餘額　NT$ `+e.profile.cash+`</small>`+(e.open?``:`目前已打烊　`)+{home:`休息後可恢復精神。`,coffee:`06:00 – 22:00`,books:`09:00 – 22:00`,gallery:`09:00 – 18:00`}[n]),e.open&&(n===`home`&&!e.venue&&this.action(`enter-home`,`走進住處　0`,()=>this.player.travel(t.P,`first`)),e.profile.delivery?.shop===n&&this.action(`deliver`,`交付包裹　＋ $280`,()=>e.deliver()),n===`coffee`||n===`books`?this.action(`buy`,n===`coffee`?`咖啡與三明治　$120`:`旅行隨筆　$200`,()=>e.buy()):this.action(`skip`,n===`home`?`睡覺　8 小時`:`協助佈展　2 小時　＋ $360`,()=>{let t=e.skip();t!==void 0&&this.sky.setHour(t)})))}map(t){t.brake=!0;let n=t.profile,r=n.delivery?`送件至`+t.places[n.delivery.shop].name+`，進店後交付包裹。`:`靠近居民按 E 交談，在橘色車旁按 F 上車。`,i=[...t.residents.counts].map(([e,t])=>e+` `+t).join(`　`);this.show(`生活手帳`,`<small>書籍 `+n.books+`　·　認識 `+n.friends.size+` 人　·　送件 `+n.completed+` 次</small>`+r+`<details><summary>居民動態</summary>`+i+`<hr>`+t.residents.locals.map(e=>e.name+`　`+e.location+` · `+e.activity).join(`<br>`)+`</details>`);for(let r of[`home`,`car`,`coffee`,`books`,`gallery`]){let i=r===`car`?{...t.car,name:`我的車`}:t.places[r],a=e=>{n.target=n.target===e?null:e};this.action(`pin-`+r,(n.target===r?`取消標記　`:``)+i.name+`　`+c(e.n(t.at,i)),()=>a(r))}}draw(t){let{car:n,at:r,target:o}=t,s=r.x,l=r.z;if(a(`cityGrid`).setAttribute(`transform`,`translate(`+-s+` `+-l+`)`),a(`parked`).setAttribute(`transform`,`translate(`+n.x+` `+n.z+`) rotate(`+-n.yaw*180/Math.PI+`)`),a(`myDirection`).setAttribute(`transform`,`rotate(`+this.player.azimuth+`)`),a(`waypoint`).style.display=o?``:`none`,o){let e=o.x-s,t=o.z-l,n=Math.max(1,Math.abs(e)/80,Math.abs(t)/68);a(`waypoint`).setAttribute(`transform`,`translate(`+e/n+` `+t/n+`)`);let c=i(r,o);a(`mapRoute`).setAttribute(`d`,`M`+c.map(e=>e.x+` `+e.z).join(`L`))}else a(`mapRoute`).setAttribute(`d`,``);u(`destination`,o?o.name+` · `+c(e.n(r,o)):this.player.venue||`街區地圖`)}marker(e){let n=a(`contact`);if(n.hidden=!0,!e)return;let r=e.body;l.copy(t.j.up).multiplyScalar(t.K+t.j.height+r.y+(r.pose===`sit`?1.65:2.03)).addScaledVector(t.j.east,r.x).addScaledVector(t.j.south,r.z).sub(this.player.eye).project(this.player.camera),Math.abs(l.x)>.85||Math.abs(l.y)>.82||l.z>1||l.z<0||(n.hidden=!1,n.style.left=(l.x+1)*50+`%`,n.style.top=(1-l.y)*50+`%`,u(`contact`,e.name+` · `+e.activity))}update(){let e=this.player.life;if(this.current!==e&&(this.dialog.open&&this.dialog.close(),this.current?.residents.talk(null),this.current=e),a(`streets`).hidden=!e,a(`ui`).classList.toggle(`playing`,!!e),a(`ui`).classList.toggle(`driving`,!!e?.driving),!e)return;this.draw(e);let t=e.profile;u(`cash`,`NT$ `+t.cash),a(`satiety`).style.setProperty(`--fill`,t.hunger+`%`),a(`energy`).style.setProperty(`--fill`,t.energy+`%`);let n=e.driving,r=n||this.player.lift?null:this.subject??e.nearby;this.marker(r),u(`speed`,(e.car.speed<0?`R`:`D`)+`　`+Math.round(Math.abs(e.car.speed)*3.6)+` km/h`);let i=e.message||(e.tired?`需要進食或休息，暫時無法奔跑`:``);a(`notice`).hidden=!i,u(`notice`,i);let o=r?`交談`:e.service;a(`interact`).hidden=n||!o,u(`actionText`,o),a(`service`).hidden=n||!r||!e.place,u(`service`,e.service),a(`rideCar`).hidden=!n&&!e.nearCar,u(`carText`,n?`下車`:`上車`)}};exports.LifeHUD=d;
});