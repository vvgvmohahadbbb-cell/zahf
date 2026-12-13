import{B as e,J as t,Ll as n,Ol as r,Q as i,R as a,Rl as o,Ul as s,Vl as c,W as l,Wl as u,Z as d,et as f,it as p,nt as m,q as h,qc as g,z as _,zl as v}from"./index-Bug7sl4x.js";var y=[`#bef264`,`#bef264`],b=30,x=class extends v{constructor(...e){super(...e),this.view={kind:`hidden`},this.gameType=null}createRenderRoot(){return this}frame(e,t){return u`<section
      data-past-xp
      data-past-xp-state=${t}
      class="mt-4 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] px-4 py-3.5 text-left text-white sm:px-[18px]"
      aria-live="polite"
    >
      ${e}
    </section>`}heading(e=``){return u`<div
      class="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-200/55 ${e}"
    >
      ${r(`progression.xp_heading`)}
    </div>`}renderNote(e,t,n,r){return this.frame(u`<div class="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        ${this.heading(`flex-none`)}
        <div
          class="flex min-w-0 flex-[1_1_240px] items-center gap-2 text-sm ${r}"
        >
          ${e}
          <span data-past-xp-note>${t}</span>
        </div>
      </div>`,n)}renderCalculating(){return this.renderNote(u`<span
        class="size-4 flex-none animate-spin rounded-full border-2 border-white/30 border-t-white/85"
        aria-hidden="true"
      ></span>`,r(`progression.calculating`),`calculating`,`text-white/70`)}circledIcon(e){return u`<svg
      viewBox="0 0 18 18"
      class="size-[18px] flex-none ${e===`info`?`text-white/40`:`text-white/30`}"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <circle cx="9" cy="9" r="8" stroke-width="1.5" />
      ${e===`info`?s`<path d="M9 8v5" stroke-width="1.8" stroke-linecap="round" />
            <circle
              cx="9"
              cy="5.3"
              r="1.05"
              fill="currentColor"
              stroke="none"
            />`:s`<path d="M5.5 9h7" stroke-width="1.8" stroke-linecap="round" />`}
    </svg>`}signed(e){return r(e<0?`progression.xp_minus`:`progression.xp_plus`,{xp:a(Math.abs(e))})}badge(e,t,n=!1){return u`<level-badge
      class="inline-block align-middle"
      .level=${e}
      .prestige=${t}
      .legend=${n}
      .size=${b}
    ></level-badge>`}renderLevel(n){let{before:i,after:a}=n,o=d(n);if(o.length===0)return u`<div
        data-past-xp-level=${a.level}
        class="flex flex-none items-center gap-2"
      >
        ${this.badge(a.level,a.prestige,a.legend)}
        <div class="leading-tight">
          <div class="text-[15px] font-extrabold">
            ${a.legend?r(`progression.legend`):r(`progression.level`,{level:a.level})}
          </div>
          <div class="text-xs tabular-nums text-white/55">
            ${e(a.xpInLevel,a.xpForNext)}
          </div>
        </div>
      </div>`;let s=o[o.length-1],l=f(n),p=o.some(e=>t(e.level));return u`<div
      data-past-xp-levelup=${s.level}
      class="flex flex-none flex-wrap items-center gap-2"
    >
      ${this.badge(i.level,i.prestige)}
      <span class="text-base font-bold text-white/45" aria-hidden="true"
        >→</span
      >
      <span
        data-past-xp-new-badge
        class="inline-grid place-items-center rounded-full ${p?`shadow-[0_0_14px_rgba(250,204,21,0.55)]`:``}"
      >
        ${this.badge(s.level,s.prestige,l&&s.level>=100)}
      </span>
      <span class="ml-1 text-[15px] font-extrabold tabular-nums">
        ${r(`progression.level_change`,{from:i.level,to:s.level})}
      </span>
      ${p?u`<span
              data-past-xp-milestone
              class="ml-1 rounded-full border border-yellow-400/45 bg-yellow-400/10 px-2 py-[3px] text-[10px] font-extrabold uppercase tracking-[0.14em] text-yellow-300"
            >
              ${r(`progression.milestone_chip`)}
            </span>`:c}
    </div>`}renderMultipliers(e){return u`${i(e.breakdown).map(e=>{let t=e.permille<1e3,n=e.key===`subscriber`?m(e.permille)?.colors??y:y;return u`<div
        data-past-xp-multiplier=${e.key}
        data-xp-tier=${e.key===`subscriber`?m(e.permille)?.tier??c:c}
        class="mt-1.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[13px] leading-relaxed"
      >
        <span
          class="font-extrabold uppercase italic tracking-[0.04em] ${t?`text-sky-300`:`bg-clip-text text-transparent`}"
          style=${t?c:`background-image: linear-gradient(90deg, ${n[0]}, ${n[1]})`}
          >${_(e.key,e.permille)}</span
        >
        ${e.amount===null?c:u`<span
                data-past-xp-multiplier-amount
                class="font-extrabold tabular-nums ${t?`text-sky-300`:``}"
                style=${t?c:`color: ${n[1]}`}
                >${this.signed(e.amount)}</span
              >`}
      </div>`})}`}renderResult(e){let t=p(e.breakdown);return this.frame(u`
        <div class="flex flex-wrap items-center gap-x-5 gap-y-2.5">
          <div class="min-w-0 flex-auto">
            ${this.heading()}
            <div
              data-past-xp-total
              class="mt-0.5 text-2xl font-black leading-tight tabular-nums text-yellow-300 [text-shadow:0_0_10px_rgba(250,204,21,0.35)]"
            >
              ${r(`progression.xp_total`,{xp:a(e.breakdown.total)})}
            </div>
          </div>
          ${this.renderLevel(e)}
        </div>
        ${t.length>0?u`<div
                data-past-xp-lines
                class="mt-3 grid grid-cols-1 gap-x-7 gap-y-1 border-t border-white/[0.08] pt-2.5 sm:grid-cols-3"
              >
                ${t.map(e=>u`<div
                      data-past-xp-line=${e.key}
                      class="flex justify-between gap-3 text-[13px] leading-relaxed"
                    >
                      <span class="min-w-0 text-white/70"
                        >${r(l[e.key])}</span
                      >
                      <span class="font-bold tabular-nums text-yellow-300"
                        >${this.signed(e.amount)}</span
                      >
                    </div>`)}
              </div>`:c}
        ${this.renderMultipliers(e)}
        ${e.breakdown.leftEarly?u`<p
                data-past-xp-left-early
                class="m-0 mt-2 text-xs text-amber-300"
              >
                ${r(`progression.left_early`)}
              </p>`:c}
      `,`result`)}render(){let e=this.view;switch(e.kind){case`hidden`:return c;case`calculating`:return this.renderCalculating();case`result`:return e.data.eligible?this.renderResult(e.data):e.data.reason===`before_progression`?this.renderNote(this.circledIcon(`dash`),r(h(e.data.reason)),`before_levels`,`text-white/55`):this.renderNote(this.circledIcon(`info`),r(h(e.data.reason,this.gameType)),`ineligible`,`text-white/70`)}}};g([n({attribute:!1})],x.prototype,`view`,void 0),g([n({attribute:!1})],x.prototype,`gameType`,void 0),x=g([o(`past-game-xp-card`)],x);export{x as PastGameXpCard};