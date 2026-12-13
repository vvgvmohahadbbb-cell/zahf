import{B as e,Bl as t,Ci as n,Dl as r,Fl as i,G as a,Il as o,J as s,Kc as c,Li as l,Ll as u,R as d,Rl as f,Ro as p,Ul as m,Vi as h,W as g,Y as _,Z as v,_u as y,et as b,it as x,nt as S,q as C,rc as w,rt as T,tr as E,tt as D,wi as O,z as k}from"./index-CuZ8BhdZ.js";import"./CapIcon-354vr310.js";import"./PlutoniumIcon-BJJarfwS.js";import{c as ee,l as A}from"./CosmeticPreview-H94uHtm-.js";import{t as j}from"./RewardClaims-DAp0MfIH.js";import{s as M}from"./SettingsModal-YMdN2DmD.js";function N(e){return!e.claimed&&!w(e)}function P(e,t){return t.size===0?e:e.map(e=>{let n=t.get(e.id);return n===void 0||e.claimed?e:{...e,held:n}})}function F(e){let t=[];for(let n of[`soft`,`hard`]){let r=e.filter(e=>e.currencyType===n);if(r.length===0)continue;let i=r.map(e=>D(e.amount)),a=i.reduce((e,t)=>e+t,0n),o=i.length>1&&i.every(e=>e===i[0])?i[0]:null;t.push({currency:n,total:a,count:r.length,each:o})}return t}function te(e){if(e.length===0)return null;let t=[...new Set(e.map(e=>e.level))].sort((e,t)=>e-t),n,r;t.length>1?(n=`progression.rewards_levels`,r={from:t[0],to:t[t.length-1]}):(n=e.length>1?`progression.rewards_level_many`:`progression.rewards_level_one`,r={level:t[0]});let i=e.filter(e=>!N(e)),a=e.filter(N),o=a.filter(e=>e.held===`trust`),s=a.filter(e=>e.held!==`trust`),c=[...F(o).map(e=>({...e,labelKey:`account_modal.reward_held_trust`})),...F(s).map(e=>({...e,labelKey:`account_modal.reward_held_other_info`}))];return{headingKey:n,headingParams:r,lines:F(i),heldLines:c,claimable:i.length>0,allClaimed:i.every(e=>e.claimed)}}async function I(e,t=new Set){let n=await j(e.filter(e=>!e.claimed&&!t.has(e.id)&&!N(e)));if(n.failed)return{ok:!1,claimedIds:n.claimedIds,held:n.held};let r={soft:0,hard:0};for(let t of e)n.creditedIds.includes(t.id)&&(r[t.currencyType]+=Number(D(t.amount)));return{ok:!0,currency:n.currency,credited:r,claimedIds:n.claimedIds,held:n.held}}var L={pattern:`territory_patterns.pattern`,skin:`territory_patterns.pattern`,flag:`flags`,crown:`crowns`,effect:`effects`},R={pattern:`cosmetics.type_skin`,skin:`cosmetics.type_skin`,flag:`cosmetics.type_flag`,crown:`cosmetics.type_crown`};function z(e,t){let[n=``,i=``,a]=e.flareName.split(`:`),o=[`pattern`,`flag`,`skin`,`crown`,`effect`].includes(n)?O({type:n,name:i,colorPalette:a},t)??null:null;if(o!==null)return{flare:e,resolved:o,name:ee(o),typeLabel:A(o)};let s=L[n],c=R[n];return{flare:e,resolved:null,name:s!==void 0&&i!==``?h(s,i):e.flareName,typeLabel:r(c??`progression.unlocked_cosmetic`)}}var B={win_added:`progression.reconcile_win`,win_removed:`progression.reconcile_win_removed`,feats:`progression.reconcile_feats`,daily_cap:`progression.reconcile_daily_cap`,multiplier:`progression.reconcile_multiplier`,reconnect:`progression.reconcile_reconnect`,other:`progression.reconcile_other`},V=`progression.reconcile_team_win`,H=10,ne=300,re=250,U=450,ie=140,W=300,ae=1100,oe=1900,se=450,G=1e3,K=.4;function q(e,t){return t>1?e*(1-K)/(t-1):0}var ce=400,le=900,ue=700,de=300,fe=900,pe=360,J=500,Y=120,me=600,he=e=>1-(1-e)**3,X=-1;function ge(e,t,n){return e>=100?100:e+Math.min(.999999,_(t,n))}function Z(e){return ge(e.after.level,e.after.xpInLevel,e.after.xpForNext)}function Q(e){return a(x(e.breakdown).map(e=>e.amount),e.breakdown.total)}var $=class extends f{constructor(...e){super(...e),this.view={kind:`hidden`},this.onScreen=!0,this.gameType=null,this.reveal=null,this.barAnimate=!1,this.barDurationMs=U,this.revealedProvisional=null,this.animationToken=0,this.announcedLegend=null,this.timers=[],this.settledView=null,this.claim={status:`idle`,failed:!1},this.claimPressed=!1,this.balanceCount=1,this.claimedIds=new Set,this.refusedHolds=new Map,this.claimToken=0,this.claimTimers=[],this.catalog=[],this.catalogRequested=!1}createRenderRoot(){return this}disconnectedCallback(){this.skipReveal(),this.clearClaimTimers(),this.balanceCount=1,super.disconnectedCallback()}willUpdate(e){if(e.has(`view`)){this.resetClaim();let t=this.view;t.kind===`result`&&t.data.eligible&&(t.data.flares??[]).length>0&&this.loadCatalog();let n=e.get(`view`);if(t.kind===`provisional`&&n?.kind===`provisional`&&n.provisional===t.provisional)return;if(!this.onScreen)this.skipReveal();else if(t.kind===`result`&&t.data.eligible){let e=t.reconciled,n=e?.provisional.response;if(e!==void 0&&n?.eligible&&this.revealedProvisional===e.provisional){if(e.outcome.matched)return;if(t.data.breakdown.total>n.breakdown.total){let e=n.before.prestige===t.data.before.prestige,r=this.reveal;this.startReveal(t.data,{kind:`celebrate`,from:e?r?.position??Z(n):0,countFrom:r?.counted??n.breakdown.total,celebrated:e?r?.level??n.after.level:0,celebratedLegend:e&&(r?.legend??n.after.legend)})}else this.skipReveal()}else this.startReveal(t.data,{kind:`full`})}else t.kind===`provisional`&&t.provisional.response.eligible?(this.revealedProvisional=t.provisional,this.startReveal(t.provisional.response,{kind:`full`})):this.skipReveal()}else e.has(`onScreen`)&&!this.onScreen&&(this.reveal!==null&&this.view.kind===`provisional`&&(this.revealedProvisional=null),this.skipReveal())}clearTimers(){this.animationToken++;for(let e of this.timers)clearTimeout(e);this.timers=[]}later(e,t){this.timers.push(setTimeout(t,e))}startReveal(e,t){if(this.clearTimers(),E()){this.reveal=null;return}let n=this.animationToken,r=(e,t)=>this.later(e,()=>{n===this.animationToken&&this.reveal!==null&&t()}),i=e=>{this.reveal!==null&&(this.reveal={...this.reveal,...e})},o=0,s=(e,t)=>{let n=++o;r(e,()=>i({step:n,caption:t,levelUp:null}))},{breakdown:c}=e,l=x(c),u=l.map(e=>e.amount),d=T(c),f=ge(e.before.level,e.before.xpInLevel,e.before.xpForNext),p=Z(e),m=t.kind===`celebrate`,h=m?Math.min(p,Math.max(f,t.from)):f;if(m&&h>=p&&t.countFrom===e.breakdown.total){this.reveal=null;return}let g=c.total,_=Math.max(1,c.subtotal),y=g<_?g/_:1,S=e=>g<=0?f:f+(p-f)*e/g,C=v(e),w=C.length>0?C[C.length-1].level:null,D=this.view.kind===`result`,O=D?te(e.rewards??[]):null,k=D&&(e.flares??[]).length>0,ee=b(e)||this.milestoneOf(e)!==void 0,A=e=>{if(k&&r(e+ue,()=>i({unlockShown:!0})),O===null)return;let t=e+(k||ee?fe:de);r(t,()=>i({rewardsShown:!0}));let n=t+pe,a=Math.max(2,Math.round(J/40));for(let e=1;e<=a;e++)r(n+J*e/a,()=>i({rewardsCount:he(e/a)}))};this.barAnimate=!1,this.reveal={step:0,caption:m?{kind:`heading`}:null,position:h,level:Math.min(100,Math.floor(h)),levelUp:null,legend:e.after.legend&&(!b(e)||m&&t.celebratedLegend),counted:m?t.countFrom:0,xpText:m?`none`:`before`,linesShown:m?l.length:0,multipliersShown:m?d.length:0,lineValues:m?Q(e):[...u],applying:null,rewardsShown:!1,rewardsCount:0,unlockShown:!1,celebrated:m?t.celebrated:0,celebratedLegend:m&&t.celebratedLegend};let j=h,M=m?Math.max(e.before.level,t.celebrated):e.before.level,N=v(e).map(e=>e.level).filter(e=>e>M&&e<=100).sort((e,t)=>e-t);m&&w!==null&&w<=M&&A(ne);let P=(t,n,a,s,c=!1,l=U)=>{let u=j,d=(e,t,n,a)=>{let o=Math.max(2,Math.round(t/40));for(let c=1;c<=o;c++){let l=n+(a-n)*c/o;r(e+t*c/o,()=>i(s(l)))}};if(n<=u)return c?(d(t,l,0,1),t+l):t;j=n;let f=[];for(;N.length>0&&N[0]<=n;)f.push(N.shift());let p=n-u,m=(e,t)=>Math.max(ie,Math.round(l*(t-e)/p)),h=u;for(let n of f){let s=m(h,n);d(t,s,(h-u)/p,(n-u)/p),r(t,()=>{this.barDurationMs=s,this.barAnimate=!0,i({position:n-1e-6,xpText:`none`})}),t+=s;let c=n,l=c>=100&&e.after.legend;r(t,()=>{if(this.barAnimate=!1,l&&this.announceLegend(e)){this.skipReveal();return}i({level:Math.min(100,c),levelUp:c,legend:l})}),c===w&&A(t),t+=l?oe:ae;let f=o+1;o=f,r(t,()=>{this.barAnimate=!1,i({position:c,levelUp:null,step:f,caption:a})}),t+=60,h=n}if(n>h){let e=m(h,n);d(t,e,(h-u)/p,1),r(t,()=>{this.barDurationMs=e,this.barAnimate=!0,i({position:n})}),t+=e}return t},F=ne,I=0,L=m?t.countFrom:0;(m?[]:l).forEach((e,t)=>{let n={kind:`line`,key:e.key,amount:e.amount};s(F,n),F+=re,I=Math.min(g,I+e.amount*y);let a=L;L+=e.amount;let o=L;F=P(F,S(I),n,e=>({counted:Math.round(a+(o-a)*e)})),r(F,()=>i({counted:o,linesShown:t+1})),F+=W});let R=[...u],z=1;(m?[]:d).forEach((e,t)=>{let n={kind:`multiplier`,key:e.key,permille:e.permille};s(F,n),F+=se,z*=e.permille/1e3;let o=t===d.length-1?g:Math.round(_*z),c=R,l=a(u,o);R=l;let f=L;L=o;let p=e.permille>1e3?`boost`:`cut`;r(F,()=>i({applying:p})),I=Math.max(I,Math.min(g,o));let m=u.length,h=P(F,S(I),n,e=>({counted:Math.round(f+(o-f)*e),lineValues:c.map((t,n)=>{let r=Math.min(1,Math.max(0,(e-q(n,m))/K));return Math.round(t+(l[n]-t)*r)})}),!0,G);F=Math.max(h,F+G),r(F,()=>i({counted:o,lineValues:l,multipliersShown:t+1,applying:null})),F+=ce});let B=d.length>0&&!m?{kind:`multiplier`,key:d[d.length-1].key,permille:d[d.length-1].permille}:null,V=L;F=P(F,p,B??{kind:`heading`},e=>({counted:Math.round(V+(g-V)*e)}),m&&V!==g);let H=Q(e);r(F,()=>i({counted:g,lineValues:H,xpText:`after`})),F+=W;let Y=this.payoffCaption(e);Y!==null&&(r(F,()=>i({step:X,caption:Y,levelUp:null})),F+=le),r(F,()=>{this.barAnimate=!1,this.reveal=null})}announceSettled(){let e=this.view;e.kind!==`result`||this.reveal!==null||this.settledView!==e&&(this.settledView=e,this.dispatchEvent(new CustomEvent(`xp-reveal-settled`,{detail:e,bubbles:!0})))}announceLegend(e){if(this.announcedLegend===e)return!1;this.announcedLegend=e;let t=new CustomEvent(`xp-legend`,{detail:e,bubbles:!0,composed:!0,cancelable:!0});return!this.dispatchEvent(t)}updated(e){super.updated(e),this.announceSettled();let t=this.view;t.kind===`result`&&t.data.eligible&&this.reveal===null&&this.onScreen&&b(t.data)&&this.announceLegend(t.data)}skipReveal(){this.clearTimers(),this.barAnimate=!1,this.reveal=null}payoffCaption(e){let t=this.view;if(t.kind===`result`&&t.reconciled?.provisional===this.revealedProvisional&&this.adjustedLevel()!==null)return null;if(b(e))return{kind:`legend`};let n=v(e);return n.length===0?null:{kind:`level_up`,level:n[n.length-1].level}}accentOf(e){return e.key===`subscriber`?S(e.permille)?.colors??null:null}panelAccent(e){let t=T(e.breakdown),n=this.reveal,r=n!==null&&n.applying!==null?t[n.multipliersShown]:t.find(e=>this.accentOf(e)!==null),i=r===void 0?null:this.accentOf(r);return i===null?void 0:`--accent-a: ${i[0]}; --accent-b: ${i[1]}`}frame(e,n,i){let a=this.reveal!==null;return m`<section
      data-xp-panel
      data-xp-state=${n}
      data-xp-revealing=${a?`true`:t}
      style=${i??t}
      class="relative mb-4 rounded-lg bg-white/6 p-3 text-left text-white ${a?`cursor-pointer`:``}"
      aria-live="polite"
      aria-busy=${a?`true`:`false`}
      title=${a?r(`progression.tap_to_skip`):t}
      @click=${()=>this.skipReveal()}
    >
      ${a?m`<button
              type="button"
              data-xp-skip
              class="sr-only focus:not-sr-only focus:absolute focus:right-2 focus:top-2 focus:z-10 focus:rounded-sm focus:bg-black/80 focus:px-2 focus:py-1 focus:text-xs focus:font-bold focus:text-white"
              @click=${e=>{e.stopPropagation(),this.skipReveal()}}
            >
              ${r(`progression.skip_reveal`)}
            </button>`:t}
      ${e}
    </section>`}renderNote(e,t){return this.frame(m`<p class="m-0 text-sm text-white/80">${r(e)}</p>`,t)}renderIneligible(e,t){return this.frame(m`${this.renderStatus()}
        <p class="m-0 text-sm text-white/80">
          ${r(C(e,this.gameType))}
        </p>
        ${this.renderReconcileNotes()}`,t)}renderCalculating(){return this.frame(m`<div class="flex items-center gap-2 text-sm text-white/80">
        <span
          class="w-4 h-4 shrink-0 border-2 border-white/30 border-t-white/80 rounded-full animate-spin motion-reduce:animate-none"
          aria-hidden="true"
        ></span>
        <span>${r(`progression.calculating`)}</span>
      </div>`,`calculating`)}captionContent(e){switch(e.kind){case`line`:return m`${r(g[e.key])}
          <span class="text-yellow-300"
            >${r(`progression.xp_total`,{xp:d(e.amount)})}</span
          >`;case`multiplier`:return m`${k(e.key,e.permille)}`;case`heading`:return m`${r(`progression.xp_heading`)}`;case`level_up`:return m`<span class="text-yellow-300"
          >${r(`progression.level_reached`,{level:e.level})}</span
        >`;case`legend`:return m`<span class="text-yellow-300"
          >${r(`progression.legend_reached_title`)}</span
        >`}}renderCaption(e){let n=this.reveal,i=n?.levelUp??null,a=t,o;if(i!==null&&n?.legend)o=`legend`,a=m`<div
        class="xp-levelup-in xp-legend-text text-center text-2xl font-black uppercase italic tracking-wide sm:text-3xl"
        data-xp-caption-levelup=${i}
        data-xp-caption-legend
      >
        ${r(`progression.legend_reached_title`)}
      </div>`;else if(i!==null)o=`lvl-${i}`,a=m`<div
        class="xp-levelup-in text-center text-2xl font-black uppercase italic tracking-wide text-yellow-300 drop-shadow-[0_0_10px_rgba(250,204,21,0.8)] sm:text-3xl"
        data-xp-caption-levelup=${i}
      >
        ${r(`progression.level_reached`,{level:i})}
      </div>`;else{o=`s-${n?.step??X}`;let t=n===null?this.payoffCaption(e)??{kind:`heading`}:n.caption;t?.kind===`multiplier`?a=m`<div
          class="xp-levelup-in xp-bonus-text ${t.permille>1e3?``:`xp-bonus-text-cut`} text-center text-xl font-black uppercase italic tracking-wide sm:text-2xl"
          data-xp-caption-step=${n?.step??X}
        >
          ${this.captionContent(t)}
        </div>`:t!==null&&(a=m`<div
          class="xp-caption-in text-center text-lg font-black uppercase italic tracking-wide sm:text-xl"
          data-xp-caption-step=${n?.step??X}
        >
          ${this.captionContent(t)}
        </div>`)}return m`<div
      class="flex h-9 items-end justify-center overflow-visible"
      data-xp-caption
    >
      ${M(o,a)}
    </div>`}renderSegmentedBar(e,n,i){return m`<div
      data-xp-bar
      class="relative h-3 w-full overflow-hidden rounded-sm bg-white/15 ${n?`xp-bar-flash`:``}"
      role="progressbar"
      aria-label=${r(`progression.xp_bar_label`)}
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow=${Math.round(e)}
      aria-valuetext=${i===``?t:i}
    >
      <div
        data-xp-bar-fill
        class="h-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.7)] ${this.barAnimate?`xp-bar-filling transition-[width] ease-linear`:``}"
        style="width: ${e}%; transition-duration: ${this.barDurationMs}ms"
      ></div>
      ${Array.from({length:H-1},(e,t)=>m`<span
            aria-hidden="true"
            class="absolute top-0 h-full w-[3px] -translate-x-1/2 bg-zinc-900"
            style="left: ${(t+1)*100/H}%"
          ></span>`)}
    </div>`}renderFull(n){let{after:i}=n,a=this.reveal,o=this.view.kind===`provisional`,s=a?.position??Z(n),c=a?.level??Math.min(100,Math.floor(s)),l=a===null?i.legend:a.legend,u=s>=100?100:Math.max(0,(s-Math.floor(s))*100),f=a?.levelUp??null,p=a===null||a.xpText===`after`?e(i.xpInLevel,i.xpForNext):a.xpText===`before`?e(n.before.xpInLevel,n.before.xpForNext):``,h=a?.counted??n.breakdown.total,g=a?.applying??null,_=a===null?i.prestige:n.before.prestige,v=f===null?c:f-1,y=f??(c<100?c+1:null),b=(e,t)=>m`<level-badge
        .level=${e}
        .prestige=${_}
        .legend=${t}
        .size=${40}
      ></level-badge>`,x=a===null?``:`xp-badge-in`;return this.frame(m`
        ${this.renderStyles()} ${this.renderStatus()}
        ${this.renderCaption(n)}
        <!-- Every box here is a fixed size, so nothing moves while the
             numbers and the level change. -->
        <div class="mt-1 flex items-start gap-3">
          <!-- The level the player is on. The same width as the next level's
               badge on the right, so the bar, and the counter under it, are
               centred in the panel like the caption above. -->
          <div class="grid h-10 w-10 shrink-0 place-items-center">
            ${M(`${v}-${l&&v>=100}`,m`<span
                data-xp-current-badge
                data-level=${v}
                class="inline-block ${x}"
                >${b(v,l&&v>=100)}</span
              >`)}
          </div>
          <div class="@container min-w-0 flex-1 pt-3.5">
            ${this.renderSegmentedBar(u,f!==null,p)}
            <!-- The counter centred under the bar, the level's progress at
                 its right end. A bar too narrow for both side by side (a
                 phone) stacks them, centred, so they never run together.
                 Fixed heights either way: nothing moves during the reveal. -->
            <div
              data-xp-counter-row
              class="mt-1 flex h-9 flex-col items-center @min-[16rem]:grid @min-[16rem]:h-5 @min-[16rem]:grid-cols-[1fr_auto_1fr] @min-[16rem]:gap-x-2"
            >
              <span class="hidden @min-[16rem]:block"></span>
              <span
                data-xp-total
                class="text-sm font-bold tabular-nums transition-colors ${g===`boost`?`xp-accent-text`:g===`cut`?`text-sky-300`:`text-white/90`}"
              >
                ${r(`progression.xp_total`,{xp:d(h)})}
              </span>
              <span
                data-xp-header-level
                class="max-w-full truncate text-center text-[11px] tabular-nums text-white/60 @min-[16rem]:text-right"
              >
                ${p}
              </span>
            </div>
          </div>
          <div class="relative grid h-10 w-10 shrink-0 place-items-center">
            ${f===null?t:M(`${f}-${l}`,m`<span
                        aria-hidden="true"
                        class="xp-burst pointer-events-none absolute inset-0 rounded-full border-2 border-yellow-200 shadow-[0_0_12px_rgba(250,204,21,0.9)]"
                      ></span
                      ><span
                        aria-hidden="true"
                        class="xp-burst-late pointer-events-none absolute inset-0 rounded-full border border-white/80"
                      ></span>`)}
            ${y===null?t:M(`${y}-${f!==null}-${l}`,m`<span
                      data-xp-next-badge
                      data-level=${y}
                      class="relative inline-block ${f===null?`opacity-60 ${x}`:l?`xp-legend-pop`:`xp-badge-pop`}"
                      >${b(y,f!==null&&l&&y>=100)}</span
                    >`)}
          </div>
        </div>
        ${this.renderBonuses(n)}
        <div data-xp-recap>${this.renderRecap(n)}</div>
        ${this.renderReconcileNotes()}
      `,o?`provisional`:`result`,this.panelAccent(n))}renderStatus(){let e=this.view;return e.kind===`provisional`?m`<div
        data-xp-provisional
        class="mb-1 flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-wider text-amber-300"
      >
        ${e.confirming?m`<span
                data-xp-confirming
                class="h-3 w-3 shrink-0 animate-spin rounded-full border-2 border-amber-300/30 border-t-amber-300 motion-reduce:animate-none"
                aria-hidden="true"
              ></span>`:t}
        <span
          >${r(e.confirming?`progression.provisional_confirming`:`progression.provisional_label`)}</span
        >
      </div>`:e.kind===`result`&&e.reconciled?.outcome.matched?m`<div
        data-xp-confirmed
        class="mb-1 text-center text-[11px] font-bold uppercase tracking-wider text-green-400"
      >
        ${r(`progression.xp_confirmed`)}
      </div>`:t}adjustedLevel(){let e=this.view;if(e.kind!==`result`||e.reconciled===void 0)return null;let t=e.reconciled.provisional.response;return!t.eligible||v(t).length===0?null:e.data.eligible?e.data.after.prestige===t.after.prestige&&e.data.after.level<t.after.level?e.data.after.level:null:t.before.level}renderReconcileNotes(){let e=this.view,n=[];if(e.kind===`provisional`){if(!e.provisional.response.eligible)return t;e.provisional.teamWinPending&&n.push({key:`progression.provisional_team_win_pending`}),e.provisional.featsPending&&n.push({key:`progression.provisional_feats_pending`})}else if(e.kind===`result`&&e.reconciled!==void 0){let{outcome:r}=e.reconciled;if(r.matched)return t;r.provisionalTotal!==null&&n.push({key:`progression.provisional_was`,params:{xp:d(r.provisionalTotal)}});let i=e.reconciled.provisional.inputs.gameMode===y.Team;for(let t of r.differences){let r=t===`win_added`&&i?V:B[t];r===void 0||!e.data.eligible&&t===e.data.reason||n.push({key:r})}let a=this.adjustedLevel();a!==null&&n.push({key:`progression.reconcile_level_adjusted`,params:{level:String(a)}})}else return t;return n.length===0?t:m`<div data-xp-reconcile class="mt-3 space-y-0.5">
      ${n.map(e=>m`<p
            data-xp-note=${e.key}
            class="m-0 text-center text-xs text-white/60"
          >
            ${r(e.key,e.params)}
          </p>`)}
    </div>`}renderStyles(){return m`<style>
      @keyframes xp-caption-in {
        from {
          opacity: 0;
          transform: translateY(70%) skewX(-8deg);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }
      .xp-caption-in {
        animation: xp-caption-in 220ms ease-out;
      }
      @keyframes xp-levelup-in {
        0% {
          opacity: 0;
          transform: scale(2.2) skewX(-8deg);
        }
        55% {
          opacity: 1;
          transform: scale(0.92) skewX(-8deg);
        }
        100% {
          transform: scale(1) skewX(0);
        }
      }
      .xp-levelup-in {
        animation: xp-levelup-in 420ms cubic-bezier(0.2, 0.9, 0.3, 1.2);
      }
      @keyframes xp-bar-flash {
        0%,
        100% {
          filter: brightness(1);
          box-shadow: none;
        }
        50% {
          filter: brightness(1.9);
          box-shadow: 0 0 16px 2px rgba(255, 255, 255, 0.85);
        }
      }
      .xp-bar-flash {
        animation: xp-bar-flash 450ms ease-in-out 2;
      }
      /* While the bar fills, its leading edge glows white-hot and a sheen
         runs along the fill. Both are pseudo-elements clipped to the fill;
         the sheen moves by transform, one tile per loop. */
      [data-xp-panel] [data-xp-bar-fill] {
        position: relative;
        overflow: hidden;
      }
      [data-xp-panel] [data-xp-bar-fill]::after {
        content: "";
        position: absolute;
        top: 0;
        bottom: 0;
        right: 0;
        width: 42px;
        pointer-events: none;
        background: linear-gradient(
          90deg,
          rgba(255, 255, 255, 0),
          rgba(255, 250, 210, 0.95)
        );
        opacity: 0;
        transition: opacity 160ms ease-out;
      }
      [data-xp-panel] .xp-bar-filling::after {
        opacity: 1;
      }
      [data-xp-panel] .xp-bar-filling::before {
        content: "";
        position: absolute;
        top: 0;
        bottom: 0;
        left: -48px;
        right: 0;
        pointer-events: none;
        background-image: repeating-linear-gradient(
          115deg,
          rgba(255, 255, 255, 0) 0 10px,
          rgba(255, 255, 255, 0.28) 10px 14px,
          rgba(255, 255, 255, 0) 14px 24px
        );
        background-size: 48px 100%;
        animation: xp-bar-sheen 420ms linear infinite;
      }
      @keyframes xp-bar-sheen {
        to {
          transform: translateX(48px);
        }
      }
      @keyframes xp-badge-pop {
        0% {
          transform: scale(1);
        }
        30% {
          transform: scale(1.45);
        }
        60% {
          transform: scale(0.95);
        }
        100% {
          transform: scale(1);
        }
      }
      .xp-badge-pop {
        animation: xp-badge-pop 650ms ease-out;
      }
      /* A level badge moving on after a level-up. No end opacity, so the
         next level's badge settles at its own dimmed opacity. */
      @keyframes xp-badge-in {
        from {
          opacity: 0;
          transform: scale(0.6);
        }
        to {
          transform: none;
        }
      }
      .xp-badge-in {
        animation: xp-badge-in 280ms cubic-bezier(0.2, 0.9, 0.3, 1.2);
      }
      @keyframes xp-legend-pop {
        0% {
          transform: scale(1) rotate(0);
          filter: brightness(1);
        }
        25% {
          transform: scale(1.8) rotate(-8deg);
          filter: brightness(2);
        }
        50% {
          transform: scale(1.3) rotate(6deg);
        }
        100% {
          transform: scale(1.15) rotate(0);
          filter: brightness(1.2);
        }
      }
      .xp-legend-pop {
        animation: xp-legend-pop 1100ms cubic-bezier(0.2, 0.9, 0.3, 1.2)
          forwards;
      }
      @keyframes xp-burst {
        from {
          transform: scale(0.6);
          opacity: 1;
        }
        to {
          transform: scale(2.4);
          opacity: 0;
        }
      }
      .xp-burst {
        animation: xp-burst 700ms ease-out forwards;
      }
      .xp-burst-late {
        opacity: 0;
        animation: xp-burst 700ms ease-out 180ms forwards;
      }
      /* A multiplier's wipe: a bright band runs across the caption, then
         across each card in turn (each card's own delay comes from its
         --wipe-delay), and the card's value turns over as it passes. In the
         bonus's colours: --accent-a to --accent-b, set on the panel for a
         subscription tier (Sovereign gold, Warlord cyan, Vanguard green),
         lime otherwise; blue for a cut. */
      @keyframes xp-wipe {
        from {
          background-position: 100% 0;
        }
        to {
          background-position: 0 0;
        }
      }
      @keyframes xp-text-wipe {
        from {
          background-position:
            100% 0,
            0 0;
        }
        to {
          background-position:
            0 0,
            0 0;
        }
      }
      .xp-bonus-text {
        background:
          linear-gradient(
            100deg,
            transparent 42%,
            #ffffff 50%,
            transparent 58%
          ),
          linear-gradient(
            90deg,
            var(--accent-a, #bef264),
            var(--accent-b, #bef264)
          );
        background-size:
          300% 100%,
          100% 100%;
        background-position:
          100% 0,
          0 0;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        filter: drop-shadow(
          0 0 8px color-mix(in srgb, var(--accent-a, #a3e635) 55%, transparent)
        );
      }
      .xp-bonus-text-cut {
        --accent-a: #7dd3fc;
        --accent-b: #7dd3fc;
      }
      .xp-levelup-in.xp-bonus-text {
        animation:
          xp-levelup-in 420ms cubic-bezier(0.2, 0.9, 0.3, 1.2),
          xp-text-wipe 900ms ease-in-out 250ms both;
      }
      /* The bonus line under the counter, in the same colours. */
      .xp-bonus-line {
        background: linear-gradient(
          90deg,
          var(--accent-a, #bef264),
          var(--accent-b, #bef264)
        );
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }
      .xp-accent-text {
        color: var(--accent-b, #bef264);
      }
      .xp-card-wipe {
        --wipe-glow: color-mix(
          in srgb,
          var(--accent-a, #bef264) 60%,
          transparent
        );
      }
      .xp-card-wipe.xp-wipe-cut {
        --wipe-glow: rgba(125, 211, 252, 0.55);
      }
      .xp-card-wipe::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        background: linear-gradient(
          100deg,
          transparent 36%,
          var(--wipe-glow) 46%,
          rgba(255, 255, 255, 0.7) 50%,
          var(--wipe-glow) 54%,
          transparent 64%
        );
        background-size: 300% 100%;
        background-position: 100% 0;
        animation: xp-wipe var(--wipe-ms, 400ms) ease-in-out
          var(--wipe-delay, 0ms) both;
      }
      .xp-card-boosted {
        border-color: color-mix(
          in srgb,
          var(--accent-a, #a3e635) 40%,
          transparent
        ) !important;
      }
      .xp-card-boosted [data-xp-card-value] {
        color: var(--accent-b, #d9f99d);
        text-shadow: 0 0 8px
          color-mix(in srgb, var(--accent-a, #a3e635) 50%, transparent);
      }
      .xp-card-cut {
        border-color: rgba(125, 211, 252, 0.35) !important;
      }
      .xp-card-cut [data-xp-card-value] {
        color: #bae6fd;
      }
      /* A card phasing in: it rises out of a blur, flares, overshoots a
         touch and settles, and a shine sweeps across it. */
      @keyframes xp-card-in {
        0% {
          opacity: 0;
          transform: translateY(18px) scale(0.82);
          filter: blur(8px) brightness(2.2);
        }
        55% {
          opacity: 1;
          transform: translateY(-3px) scale(1.05);
          filter: blur(0) brightness(1.7);
        }
        100% {
          opacity: 1;
          transform: none;
          filter: none;
        }
      }
      .xp-card-in {
        animation: xp-card-in 560ms cubic-bezier(0.2, 0.8, 0.3, 1) both;
      }
      @keyframes xp-card-shine {
        from {
          background-position: 100% 0;
        }
        to {
          background-position: 0 0;
        }
      }
      .xp-shine {
        position: relative;
      }
      .xp-card-in.xp-shine::after,
      .xp-card-in .xp-shine::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        background: linear-gradient(
          100deg,
          transparent 40%,
          rgba(255, 255, 255, 0.4) 50%,
          transparent 60%
        );
        background-size: 300% 100%;
        animation: xp-card-shine 750ms ease-out 150ms both;
      }
      /* Inside a space that is sliding open: wait for it to open first. */
      .xp-card-in.xp-after-slide,
      .xp-after-slide .xp-badge-pop {
        animation-delay: 260ms;
      }
      .xp-card-in.xp-after-slide.xp-shine::after {
        animation-delay: 410ms;
      }
      /* A cosmetic unlocked: the divider draws, the half wipes in from it,
         its preview pops. The rewards row's claimed state rises in. */
      @keyframes xp-unlock-sep {
        from {
          transform: scaleY(0);
        }
      }
      .xp-unlock-sep {
        animation: xp-unlock-sep 220ms ease-out both;
      }
      @keyframes xp-unlock-in {
        from {
          clip-path: inset(0 100% 0 0);
        }
        to {
          clip-path: inset(0 0 0 0);
        }
      }
      .xp-unlock-in {
        animation: xp-unlock-in 480ms cubic-bezier(0.2, 0.8, 0.2, 1) 120ms both;
      }
      @keyframes xp-unlock-pop {
        from {
          transform: scale(0.4);
          opacity: 0;
        }
      }
      .xp-unlock-pop {
        animation: xp-unlock-pop 420ms cubic-bezier(0.2, 0.9, 0.3, 1.35) 300ms
          both;
      }
      @keyframes xp-claimed-in {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
      }
      .xp-claimed-in {
        animation: xp-claimed-in 280ms ease-out both;
      }
      @keyframes xp-check-in {
        from {
          transform: scale(0.3);
          opacity: 0;
        }
      }
      .xp-check-in {
        animation: xp-check-in 380ms cubic-bezier(0.2, 0.9, 0.3, 1.5) both;
      }
      .xp-legend-text {
        background: linear-gradient(90deg, #fde047, #f0abfc, #fde047);
        background-size: 200% 100%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        filter: drop-shadow(0 0 10px rgba(250, 204, 21, 0.8));
      }
      :where(:root.reduce-motion) [data-xp-panel] .xp-bar-filling::before,
      :where(:root.reduce-motion) [data-xp-panel] .xp-bar-filling::after {
        display: none;
      }
      :where(:root.reduce-motion) .xp-caption-in,
      :where(:root.reduce-motion) .xp-levelup-in,
      :where(:root.reduce-motion) .xp-bar-flash,
      :where(:root.reduce-motion) .xp-badge-pop,
      :where(:root.reduce-motion) .xp-badge-in,
      :where(:root.reduce-motion) .xp-legend-pop,
      :where(:root.reduce-motion) .xp-burst,
      :where(:root.reduce-motion) .xp-burst-late,
      :where(:root.reduce-motion) .xp-levelup-in.xp-bonus-text,
      :where(:root.reduce-motion) .xp-card-wipe::before,
      :where(:root.reduce-motion) .xp-card-in,
      :where(:root.reduce-motion) .xp-card-in.xp-shine::after,
      :where(:root.reduce-motion) .xp-card-in .xp-shine::after,
      :where(:root.reduce-motion) .xp-unlock-sep,
      :where(:root.reduce-motion) .xp-unlock-in,
      :where(:root.reduce-motion) .xp-unlock-pop,
      :where(:root.reduce-motion) .xp-claimed-in,
      :where(:root.reduce-motion) .xp-check-in {
        animation: none;
      }
    </style>`}renderRecap(e){let n=this.reveal;return m`
      ${this.renderLevelUp(e)} ${this.renderRewards(e)}
      ${this.renderBreakdown(e)}
      ${e.breakdown.leftEarly?this.collapsible(n===null,m`<p
                data-xp-left-early
                class="m-0 mt-3 text-xs text-amber-300"
              >
                ${r(`progression.left_early`)}
              </p>`):t}
    `}slotClass(e){return this.reveal===null?``:e?`xp-card-in`:`invisible`}slideSlotClass(e){return this.reveal===null?``:e?`xp-card-in xp-after-slide`:`invisible`}collapsible(e,t){return m`<div
      data-xp-collapsible=${e?`open`:`closed`}
      class="grid transition-[grid-template-rows] duration-300 ease-out ${e?`grid-rows-[1fr]`:`grid-rows-[0fr]`}"
    >
      <div class="min-h-0 ${e?``:`overflow-hidden`}">${t}</div>
    </div>`}renderLegendMoment(e){let n=this.reveal,i=n===null||n.legend,a=n?.celebratedLegend??!1;return this.collapsible(i,m`<div
        data-xp-legend
        data-xp-slot-hidden=${i?t:`true`}
        class="xp-shine mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-xl border border-yellow-300/50 bg-gradient-to-r from-transparent via-fuchsia-500/15 to-transparent px-3 py-2.5 ${a?``:this.slideSlotClass(i)}"
      >
        <level-badge
          .level=${100}
          .prestige=${e.after.prestige}
          .legend=${!0}
          .size=${48}
        ></level-badge>
        <div class="min-w-0">
          <div
            class="text-[10px] font-bold uppercase tracking-[0.18em] text-yellow-300"
          >
            ${r(`progression.legend`)}
          </div>
          <div class="text-sm text-white/80">
            ${r(`progression.legend_reached_body`,{xp:d(e.after.lifetimeXp)})}
          </div>
        </div>
        ${this.renderUnlocks(e,!0)}
      </div>`)}milestoneOf(e){return[...v(e)].reverse().find(e=>s(e.level))}renderLevelUp(e){if(b(e))return this.renderLegendMoment(e);let n=v(e).filter(e=>s(e.level));if(n.length===0)return this.renderUnlockCard(e);let i=this.reveal,a=n.filter(e=>i===null||i.level>=e.level),o=a.length>0?a[a.length-1]:n[n.length-1],c=a.length>0,l=i!==null&&o.level<=i.celebrated;return this.collapsible(c,m`<div
        data-xp-levelup
        data-xp-milestone=${o.level}
        data-xp-slot-hidden=${c?t:`true`}
        class="xp-shine mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-xl border border-yellow-400/30 bg-gradient-to-r from-transparent via-yellow-400/15 to-transparent px-3 py-2 ${l?``:this.slideSlotClass(c)}"
      >
        <span
          data-xp-level-reached=${o.level}
          class="grid h-11 w-11 shrink-0 place-items-center rounded-full shadow-[0_0_16px_rgba(250,204,21,0.55)] ${i!==null&&c&&!l?`xp-badge-pop`:``}"
        >
          <level-badge
            .level=${o.level}
            .prestige=${o.prestige}
            .size=${40}
          ></level-badge>
        </span>
        <div class="min-w-0">
          <div
            class="text-[10px] font-bold uppercase tracking-[0.18em] text-yellow-300"
          >
            ${r(`progression.new_milestone`)}
          </div>
          <div class="text-lg font-black leading-tight text-white">
            ${r(`progression.level`,{level:o.level})}
          </div>
        </div>
        ${this.renderUnlocks(e,!0)}
      </div>`)}unlocks(e){return this.view.kind===`result`?(e.flares??[]).map(e=>z(e,this.catalog)):[]}loadCatalog(){this.catalogRequested||(this.catalogRequested=!0,n().then(e=>{this.catalog=l(e,!1,null)}).catch(()=>{}))}renderUnlocks(e,n){let i=this.unlocks(e);if(i.length===0)return t;let a=this.reveal,o=a===null||a.unlockShown,s=a!==null&&o,c=o?``:`invisible`;return m`${i.map(e=>m`${n?m`<span
                  aria-hidden="true"
                  class="hidden w-px self-stretch bg-yellow-400/30 sm:block ${c} ${s?`xp-unlock-sep`:``}"
                ></span>`:t}
          <div
            data-xp-unlock=${e.flare.flareName}
            data-xp-slot-hidden=${o?t:`true`}
            class="flex min-w-0 basis-full items-center justify-center gap-2.5 sm:basis-auto ${c} ${s?`xp-unlock-in`:``}"
          >
            <span
              class="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-lg border border-purple-400/60 bg-white/5 p-0.5 shadow-[0_0_14px_rgba(192,132,252,0.45)] ${s?`xp-unlock-pop`:``}"
            >
              ${e.resolved===null?m`<span
                      aria-hidden="true"
                      class="text-xl text-purple-200"
                      >★</span
                    >`:m`<cosmetic-preview
                      class="block h-full w-full"
                      .resolved=${e.resolved}
                      size="card"
                    ></cosmetic-preview>`}
            </span>
            <div class="min-w-0 text-left">
              <div
                class="text-[10px] font-bold uppercase tracking-[0.18em] text-purple-300"
              >
                ${r(`progression.unlocked`)}
              </div>
              <div
                data-xp-unlock-name
                class="truncate text-base font-black leading-tight text-white"
              >
                ${e.name}
              </div>
              <div class="truncate text-[11px] text-white/55">
                ${r(`progression.unlock_in_locker`,{type:e.typeLabel})}
              </div>
            </div>
          </div>`)}`}renderUnlockCard(e){if((e.flares??[]).length===0)return t;let n=this.reveal,r=n===null||n.unlockShown;return this.collapsible(r,m`<div
        data-xp-unlock-card
        class="xp-shine mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-xl border border-purple-400/30 bg-gradient-to-r from-transparent via-purple-500/10 to-transparent px-3 py-2"
      >
        ${this.renderUnlocks(e,!1)}
      </div>`)}renderRewards(e){let n=te(this.rewardsOf(e));if(n===null)return t;let i=this.reveal,a=i===null||i.rewardsShown,o=i===null?1:i.rewardsCount;return this.collapsible(a,m`<div
        data-xp-rewards
        data-xp-slot-hidden=${a?t:`true`}
        class="xp-shine mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 ${this.slideSlotClass(a)}"
      >
        <div class="min-w-0 flex-[1_1_220px]">
          <div
            data-xp-rewards-heading
            class="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/50"
          >
            ${r(n.headingKey,n.headingParams)}
          </div>
          <div class="flex flex-wrap items-center gap-x-4 gap-y-1">
            ${n.lines.map(e=>this.renderRewardLine(e,o))}
            ${n.heldLines.map(e=>this.renderRewardLine(e,o,e.labelKey))}
          </div>
        </div>
        <div data-xp-claim-area class="ml-auto flex items-center gap-2">
          ${this.renderClaim(e,n)}
        </div>
      </div>`)}renderRewardLine(e,n,i){let a=e.currency===`soft`,o=n>=1?e.total.toLocaleString():Math.round(Number(e.total)*n).toLocaleString();return m`<div
      data-xp-reward=${e.currency}
      ?data-xp-reward-held-line=${i!==void 0}
      class="flex items-center gap-1.5"
    >
      ${a?m`<cap-icon .size=${24}></cap-icon>`:m`<plutonium-icon .size=${20}></plutonium-icon>`}
      <span
        data-xp-reward-amount
        class="text-xl font-black tabular-nums ${a?`text-amber-700`:`text-green-400`}"
        >+${o}</span
      >
      <span class="text-[13px] font-bold text-white/80"
        >${r(a?`cosmetics.soft`:`cosmetics.hard`)}</span
      >
      ${e.each===null?t:m`<span data-xp-reward-each class="text-xs text-white/45"
              >${r(`progression.rewards_each`,{count:e.count,amount:e.each.toLocaleString()})}</span
            >`}
      ${i===void 0?t:m`<span
              data-xp-reward-held
              class="text-xs font-bold text-white/60"
              >${r(i)}</span
            >`}
    </div>`}renderClaim(e,n){let i=this.claim;if(!n.claimable)return t;if(i.status===`claimed`||i.status===`idle`&&n.allClaimed){let e=i.status===`claimed`?i.to:null,t=i.status===`claimed`?i.from:null;return this.renderClaimed(n,t,e)}let a=i.status===`claiming`;return m`<div class="flex flex-col items-end gap-1">
      <span
        data-xp-claim
        class="inline-flex transition-transform duration-75 ${this.claimPressed&&!a?`scale-95`:``}"
        @pointerdown=${e=>{e.stopPropagation(),this.claimPressed=!0}}
        @pointerup=${()=>this.claimPressed=!1}
        @pointerleave=${()=>this.claimPressed=!1}
        @pointercancel=${()=>this.claimPressed=!1}
        @click=${t=>{t.stopPropagation(),this.claimRewards(e)}}
      >
        <o-button
          variant="primary"
          size="sm"
          translationKey=${a?`progression.rewards_claiming`:`account_modal.claim`}
          .disable=${a}
          .icon=${a?m`<span
                  data-xp-claim-spinner
                  aria-hidden="true"
                  class="h-3.5 w-3.5 shrink-0 animate-spin rounded-full border-2 border-white/35 border-t-white motion-reduce:animate-none"
                ></span>`:void 0}
        ></o-button>
      </span>
      ${i.status===`idle`&&i.failed?m`<span
              data-xp-claim-error
              role="alert"
              class="text-xs text-red-300"
              >${r(`account_modal.claim_failed`)}</span
            >`:t}
    </div>`}renderClaimed(e,n,i){let a=this.balanceCount,o=e=>i===null?``:Math.round((n?.[e]??i[e])+(i[e]-(n?.[e]??i[e]))*a).toLocaleString(),s=e.lines.some(e=>e.currency===`hard`);return m`<div
      data-xp-claimed
      class="xp-claimed-in flex flex-col items-end gap-0.5"
    >
      <span
        class="inline-flex items-center gap-1.5 text-sm font-extrabold text-emerald-400"
      >
        <svg
          class="xp-check-in h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="3.2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12.5l4.5 4.5L19 7.5"></path>
        </svg>
        ${r(`progression.rewards_claimed`)}
      </span>
      ${i===null?t:m`<span
              data-xp-balance
              class="text-[11px] tabular-nums text-white/50"
              >${s?r(`progression.rewards_balance`,{caps:o(`soft`),plutonium:o(`hard`)}):r(`progression.rewards_balance_caps`,{caps:o(`soft`)})}</span
            >`}
    </div>`}resetClaim(){this.claimToken++,this.clearClaimTimers(),this.claim={status:`idle`,failed:!1},this.claimPressed=!1,this.balanceCount=1,this.claimedIds=new Set,this.refusedHolds=new Map}rewardsOf(e){return this.view.kind===`result`?P(e.rewards??[],this.refusedHolds):[]}clearClaimTimers(){for(let e of this.claimTimers)clearTimeout(e);this.claimTimers=[]}async claimRewards(e){if(this.claim.status!==`idle`)return;let t=this.claimToken;this.claim={status:`claiming`};let n=await I(this.rewardsOf(e),this.claimedIds);if(t!==this.claimToken)return;for(let e of n.claimedIds)this.claimedIds.add(e);if(n.held.length>0){let e=new Map(this.refusedHolds);for(let{id:t,held:r}of n.held)e.set(t,r);this.refusedHolds=e}if(!n.ok){this.claim={status:`idle`,failed:!0};return}let r=await p();if(t!==this.claimToken)return;let i=n.currency??(r===!1?null:r.player.currency??null),a=i===null||n.currency===null?i:{soft:i.soft-n.credited.soft,hard:i.hard-n.credited.hard};this.claim={status:`claimed`,from:a,to:i},this.countBalance(),r!==!1&&this.dispatchEvent(new CustomEvent(`rewards-changed`,{detail:{currency:i,rewards:r.player.rewards??[]},bubbles:!0,composed:!0}))}countBalance(){if(this.clearClaimTimers(),E()){this.balanceCount=1;return}this.balanceCount=0;let e=Math.max(2,Math.round(me/30));for(let t=1;t<=e;t++)this.claimTimers.push(setTimeout(()=>this.balanceCount=he(t/e),Y+me*t/e))}renderXpCard(e,n,r,i){return m`<div
      class="w-[calc(50%-0.25rem)] min-w-0 sm:w-[calc(25%-0.375rem)] ${this.slotClass(i.shown)}"
      data-xp-slot-hidden=${i.shown?t:`true`}
    >
      <div
        data-xp-card
        title=${e}
        class="xp-shine h-full rounded-xl border bg-white/5 px-2 py-2.5 text-center ${r}"
        style=${i.style??t}
      >
        <div
          data-xp-line=${i.line??t}
          class="truncate text-[10px] font-bold uppercase tracking-wider text-blue-200/55"
        >
          ${e}
        </div>
        <div
          data-xp-card-value
          class="mt-1 truncate text-lg font-black leading-none tabular-nums"
        >
          ${n}
        </div>
      </div>
    </div>`}renderBonuses(e){let n=T(e.breakdown);if(n.length===0)return t;let r=this.reveal;return this.collapsible(r===null||r.multipliersShown>0,m`<div
        data-xp-bonuses
        class="mt-1 flex min-h-5 flex-wrap items-center justify-center gap-x-5"
      >
        ${n.map((e,n)=>{let i=r===null||n<r.multipliersShown,a=this.accentOf(e);return m`<span
            data-xp-multiplier=${e.key}
            data-xp-tier=${e.key===`subscriber`?S(e.permille)?.tier??t:t}
            data-xp-slot-hidden=${i?t:`true`}
            style=${a===null?t:`--accent-a: ${a[0]}; --accent-b: ${a[1]}`}
            class="inline-block text-sm font-bold uppercase italic tracking-wide ${e.permille>1e3?`xp-bonus-line`:`text-sky-300`} ${this.slideSlotClass(i)}"
            >${k(e.key,e.permille)}</span
          >`})}
      </div>`)}renderBreakdown(e){let t=x(e.breakdown);if(t.length===0)return m``;let n=this.reveal,i=n?.lineValues??Q(e),a=n?.applying??null;return m`<div
      data-xp-breakdown
      class="mt-3 flex flex-wrap justify-center gap-2"
    >
      ${t.map((e,o)=>{let s=n===null||o<n.linesShown,c=i[o]>e.amount?`xp-card-boosted`:i[o]<e.amount?`xp-card-cut`:``,l=a!==null&&s,u=l?`xp-card-wipe ${a===`cut`?`xp-wipe-cut`:``}`:``,f=l?`--wipe-delay: ${Math.round(q(o,t.length)*G)}ms; --wipe-ms: ${Math.round(K*G)}ms`:void 0;return this.renderXpCard(r(g[e.key]),r(`progression.xp_total`,{xp:d(i[o])}),`text-yellow-300 border-yellow-400/20 ${c} ${u}`,{line:e.key,shown:s,style:f})})}
    </div>`}render(){let e=this.view;switch(e.kind){case`hidden`:return t;case`signed_out`:return this.renderNote(`progression.sign_in_to_earn`,`signed_out`);case`awaiting_end`:return this.renderNote(`progression.awaiting_end`,`awaiting_end`);case`provisional`:return e.provisional.response.eligible?this.renderFull(e.provisional.response):this.renderIneligible(e.provisional.response.reason,`provisional_ineligible`);case`calculating`:return this.renderCalculating();case`result`:return e.data.eligible?this.renderFull(e.data):this.renderIneligible(e.data.reason,`ineligible`)}}};c([o({attribute:!1})],$.prototype,`view`,void 0),c([o({attribute:!1})],$.prototype,`onScreen`,void 0),c([o({attribute:!1})],$.prototype,`gameType`,void 0),c([i()],$.prototype,`reveal`,void 0),c([i()],$.prototype,`barAnimate`,void 0),c([i()],$.prototype,`barDurationMs`,void 0),c([i()],$.prototype,`claim`,void 0),c([i()],$.prototype,`claimPressed`,void 0),c([i()],$.prototype,`balanceCount`,void 0),c([i()],$.prototype,`catalog`,void 0),$=c([u(`game-xp-panel`)],$);export{$ as GameXpPanel};