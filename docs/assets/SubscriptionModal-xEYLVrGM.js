import{Bi as e,Bl as t,Bo as n,Ci as r,Dl as i,Fl as a,Il as o,Kc as s,Ll as c,Ms as l,Qi as u,Rl as d,Ul as f,Vi as p,ao as m,cc as h,fo as g,ic as _,io as v,js as y,nc as b,sc as x,tc as S,zo as C}from"./index-CuZ8BhdZ.js";import"./PlutoniumIcon-BJJarfwS.js";import{t as w}from"./ProfileMenuModal-Cbr9K01Q.js";var T=[`free_play.full_game`,`free_play.ranked`,`free_play.custom_lobbies`,`free_play.account`];function E(e,t=!1){let n=[...T,...t?[`free_play.licence_public_lobbies`,`free_play.licence_verified_name`]:[],...l()?[`free_play.ad_free_steam`]:[]];return f`
    <div class="flex flex-col gap-1.5">
      <div class="text-[10px] uppercase tracking-wider text-white/50">
        ${i(e)}
      </div>
      <ul class="flex flex-col gap-1 text-sm text-white/70">
        ${n.map(e=>f`
            <li class="flex gap-2 leading-snug">
              <span class="text-emerald-400 shrink-0" aria-hidden="true"
                >✓</span
              >
              <span>${i(e)}</span>
            </li>
          `)}
      </ul>
    </div>
  `}var D=new Set([`canceled`,`expired`,`incomplete`,`incomplete_expired`,`past_due`,`paused`,`unpaid`]),O=class extends d{constructor(...e){super(...e),this.cosmetic=null,this.steamLicence=!1,this.stacked=null,this.handleManage=async()=>{let e=await n();if(e===!1){await v(i(`account_modal.subscription_portal_failed`));return}window.open(e,`_blank`,`noopener,noreferrer`)},this.handleChangeTier=()=>{this.dispatchEvent(new CustomEvent(`request-close`,{bubbles:!0,composed:!0})),window.location.hash=`modal=store&tab=subscriptions&from=subscription`},this.handleCancel=async()=>{if(await m(this.isSteam()?this.steamText(`account_modal.cancel_subscription_confirm_steam`,`account_modal.cancel_subscription_confirm_steam_no_date`):i(`account_modal.cancel_subscription_confirm`),{heading:i(`account_modal.cancel_subscription`)})){if(!await g()){await v(i(`account_modal.cancel_subscription_failed`));return}await v(this.isSteam()?this.steamText(`account_modal.cancel_subscription_success_steam`,`account_modal.cancel_subscription_success_steam_no_date`):i(`account_modal.cancel_subscription_success`)),C(),this.reloadPage()}},this.reloadPage=()=>{window.location.reload()}}createRenderRoot(){return this}steamText(e,t){let n=this.periodEnd();return n?i(e,{date:n}):i(t)}periodEnd(){return this.sub.currentPeriodEnd?this.sub.currentPeriodEnd.toLocaleDateString(void 0,{year:`numeric`,month:`short`,day:`numeric`}):null}isGranted(){return b(this.sub)}isSteam(){return this.sub.provider===`steam`}renderStatusPill(){let e=`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider border`;if(this.sub.cancelAtPeriodEnd)return f`<span
        class="${e} bg-amber-500/10 border-amber-500/30 text-amber-300"
      >
        <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
        ${i(`account_modal.sub_status_canceling`)}
      </span>`;let t=!D.has(this.sub.status),n=i(`account_modal.sub_status_${this.sub.status}`),r=n.startsWith(`account_modal.sub_status_`)?this.sub.status:n;return f`<span
      class="${e} ${t?`bg-green-500/10 border-green-500/30 text-green-300`:`bg-white/5 border-white/15 text-white/60`}"
    >
      <span
        class="w-1.5 h-1.5 rounded-full ${t?`bg-green-400`:`bg-white/40`}"
      ></span>
      ${r}
    </span>`}renderPeriodLine(e){let n=this.periodEnd();if(!n)return t;if(this.isGranted())return this.renderDateLine(i(`account_modal.sub_granted_perks_end_on`,{tier:e,date:n}),!1);if(!this.sub.cancelAtPeriodEnd){let e=this.pushedLine(n);if(e!==null)return this.renderDateLine(e,!1)}let r=this.sub.cancelAtPeriodEnd?`account_modal.sub_status_canceling_on`:`account_modal.sub_renews_on`;return this.renderDateLine(i(r,{date:n}),this.sub.cancelAtPeriodEnd)}pushedLine(e){switch(h(this.sub)){case`dlc`:return i(`account_modal.sub_next_payment_pushed_dlc`,{date:e});case`base`:return i(`account_modal.sub_next_payment_pushed_base`,{date:e});case`gift`:return i(`account_modal.sub_next_payment_pushed_gift`,{date:e});case null:return null}}renderDateLine(e,t){return f`<div
      class="flex items-center gap-2 text-sm ${t?`text-amber-200/80`:`text-white/50`}"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="w-4 h-4 shrink-0"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <line x1="8" y1="3" x2="8" y2="7" />
        <line x1="16" y1="3" x2="16" y2="7" />
      </svg>
      <span>${e}</span>
    </div>`}renderPerk(e,t){return f`
      <div
        class="flex items-center gap-3 rounded-lg bg-white/5 border border-white/10 px-3 py-2.5"
      >
        <plutonium-icon .size=${24}></plutonium-icon>
        <div class="flex flex-col min-w-0">
          <span class="text-sm font-bold text-white leading-tight"
            >${e.toLocaleString()}</span
          >
          <span
            class="text-[10px] uppercase tracking-wider text-white/50 leading-tight"
            >${i(t)}</span
          >
        </div>
      </div>
    `}renderManageOnWeb(){return f`
      <p class="text-[11px] text-center text-white/40 leading-snug">
        ${i(`account_modal.manage_subscription_on_web`)}
      </p>
    `}renderGrantedNote(e){return _(this.sub)?f`
      <div class="flex flex-col gap-3">
        <p class="text-[11px] text-center text-white/40 leading-snug">
          ${i(`account_modal.sub_granted_from_purchase`,{tier:e})}
        </p>
        ${E(`free_play.after_grant_heading`,this.steamLicence)}
      </div>
    `:f`
        <p class="text-[11px] text-center text-white/40 leading-snug">
          ${i(`account_modal.sub_granted_indefinite`)}
        </p>
      `}renderSteamActions(){let e=f`<o-button
      class="flex-1 min-w-[8rem]"
      variant="secondary"
      width="block"
      size="md"
      translationKey="account_modal.manage_subscription"
      @click=${this.handleManage}
    ></o-button>`;return this.sub.cancelAtPeriodEnd?f`<div class="flex flex-col gap-2">
        ${e}
        <p class="text-[11px] text-center text-white/40 leading-snug">
          ${this.steamText(`account_modal.manage_subscription_on_steam_ending`,`account_modal.manage_subscription_on_steam_ending_no_date`)}
        </p>
      </div>`:f`
      <div class="flex flex-col gap-2">
        <div class="flex flex-wrap gap-2">
          ${t}
          ${e}
        </div>
        ${f`<p
      class="text-[11px] text-center text-white/40 leading-snug"
    >
      ${i(`account_modal.manage_subscription_on_steam_no_tier_change`)}
    </p>`}
        <button
          @click=${this.handleCancel}
          class="self-center text-[11px] font-bold uppercase tracking-widest text-white/30 hover:text-red-400 transition-colors py-1 cursor-pointer"
        >
          ${i(`account_modal.cancel_subscription`)}
        </button>
      </div>
    `}billingHidden(){return!this.isGranted()&&u()}renderActions(e){if(this.isGranted())return this.renderGrantedNote(e);if(this.isSteam())return this.renderSteamActions();let n=y();return this.sub.status===`past_due`?f`
        <div class="flex flex-col gap-2">
          <p class="text-sm text-amber-200/80 leading-snug">
            ${i(`account_modal.sub_past_due_note`,{tier:e})}
          </p>
          ${n?this.renderManageOnWeb():f`<o-button
                  variant="primary"
                  width="block"
                  size="md"
                  translationKey="store.manage_billing"
                  @click=${this.handleManage}
                ></o-button>`}
        </div>
      `:this.sub.cancelAtPeriodEnd?n?this.renderManageOnWeb():f`
        <o-button
          variant="primary"
          width="block"
          size="md"
          translationKey="account_modal.reactivate_subscription"
          @click=${this.handleManage}
        ></o-button>
      `:f`
      <div class="flex flex-col gap-2">
        <div class="flex flex-wrap gap-2">
          <o-button
            class="flex-1 min-w-[8rem]"
            variant="primary"
            width="block"
            size="md"
            translationKey="account_modal.change_tier"
            @click=${this.handleChangeTier}
          ></o-button>
          ${n?t:f`<o-button
                  class="flex-1 min-w-[8rem]"
                  variant="secondary"
                  width="block"
                  size="md"
                  translationKey="account_modal.manage_subscription"
                  @click=${this.handleManage}
                ></o-button>`}
        </div>
        ${n?this.renderManageOnWeb():t}
        <button
          @click=${this.handleCancel}
          class="self-center text-[11px] font-bold uppercase tracking-widest text-white/30 hover:text-red-400 transition-colors py-1 cursor-pointer"
        >
          ${i(`account_modal.cancel_subscription`)}
        </button>
      </div>
    `}paidSummary(e){let t=this.periodEnd();if(t===null||this.sub.cancelAtPeriodEnd||D.has(this.sub.status)||h(this.sub)!==null)return null;let n=u()?void 0:this.cosmetic?.product?.price;return[e,i(`account_modal.sub_next_payment`,{date:t}),...n?[i(`account_modal.sub_price_monthly`,{price:n})]:[]].join(` · `)}giftSummary(e){let t=this.periodEnd(),n=this.cosmetic?.dailyHardCurrency??0;return[_(this.sub)?i(`account_modal.sub_gift_from_steam`,{tier:e}):i(`account_modal.sub_gift_free`,{tier:e}),...t?[i(`account_modal.sub_gift_ends`,{date:t})]:[],...n>0?[i(`account_modal.sub_gift_daily`,{amount:n.toLocaleString()})]:[]].join(` · `)}renderStacked(e){let n=this.stacked===`paid`?this.paidSummary(e):this.giftSummary(e);return f`
      <div
        class="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 flex flex-col gap-4"
      >
        <div class="flex items-start justify-between gap-3 flex-wrap">
          <div class="text-base font-bold text-white leading-snug min-w-0">
            ${n??e}
          </div>
          ${this.renderStatusPill()}
        </div>
        ${n===null?this.renderPeriodLine(e):t}
        ${this.stacked===`paid`&&!this.billingHidden()?f`<div class="border-t border-white/10 pt-4">
                ${this.renderActions(e)}
              </div>`:t}
      </div>
    `}render(){let{sub:e,cosmetic:n}=this,r=p(`subscriptions`,n?.name??e.tier);return this.stacked===null?f`
      <div class="flex flex-col gap-4">
        <div
          class="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 flex flex-col gap-4"
        >
          <div class="flex items-start justify-between gap-3 flex-wrap">
            <div class="flex flex-col gap-1 min-w-0">
              <div class="text-xl font-bold text-white leading-tight">
                ${r}
              </div>
              ${n?.product?.price&&!u()?f`<div class="text-sm text-white/50">
                      ${i(`account_modal.sub_price_monthly`,{price:n.product.price})}
                    </div>`:``}
            </div>
            ${this.renderStatusPill()}
          </div>

          ${n?.description?f`<p class="text-sm text-white/70 leading-relaxed">
                  ${n.description}
                </p>`:``}
          ${n?f`<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  ${this.renderPerk(n.hardCurrencySignupBonus,`cosmetics.per_month`)}
                  ${this.renderPerk(n.dailyHardCurrency,`cosmetics.per_day`)}
                </div>`:``}
          ${this.renderPeriodLine(r)}
          ${this.billingHidden()?t:f`<div class="border-t border-white/10 pt-4">
                  ${this.renderActions(r)}
                </div>`}
        </div>
      </div>
    `:this.renderStacked(r)}};s([o({type:Object})],O.prototype,`sub`,void 0),s([o({type:Object})],O.prototype,`cosmetic`,void 0),s([o({type:Boolean})],O.prototype,`steamLicence`,void 0),s([o({type:String})],O.prototype,`stacked`,void 0),O=s([c(`subscription-panel`)],O);var k=class extends w{constructor(...e){super(...e),this.routerName=`subscription`,this.titleKey=`subscription_modal.title`,this.cosmetics=null}renderSignedIn(n){let r=n.player.pastDueSubscription,a=x(n.player)??(r?{tier:r.tier,status:`past_due`,currentPeriodEnd:null,cancelAtPeriodEnd:!1,provider:`stripe`}:null),o=S(n.player);if(!a&&!o)return f`
        <div class="p-6">
          <div
            class="bg-white/5 rounded-xl border border-white/10 p-8 text-center flex flex-col items-center gap-4"
          >
            <p class="text-white/60 text-sm">
              ${i(`subscription_modal.none`)}
            </p>
            <div class="w-full text-left rounded-lg bg-white/5 px-4 py-3">
              ${n.steamLicence?E(`free_play.licence_heading`,!0):E(`free_play.free_heading`)}
            </div>
            ${u()?t:f`<o-button
                    variant="primary"
                    size="md"
                    translationKey="subscription_modal.browse"
                    @click=${()=>{this.close(),window.location.hash=`modal=store&tab=subscriptions&from=subscription`}}
                  ></o-button>`}
          </div>
        </div>
      `;let s=a!==null&&o!==null,c=(t,r)=>f`
      <subscription-panel
        .sub=${t}
        .cosmetic=${e(this.cosmetics,t.tier)}
        .steamLicence=${n.steamLicence}
        .stacked=${s?r:null}
        @request-close=${()=>this.close()}
      ></subscription-panel>
    `;return f`
      <div class="custom-scrollbar mr-1">
        <div class="p-6 flex flex-col gap-4">
          ${a?c(a,`paid`):``} ${o?c(o,`gift`):``}
        </div>
      </div>
    `}onOpenExtra(){r().then(e=>{this.cosmetics=e})}};s([a()],k.prototype,`cosmetics`,void 0),k=s([c(`subscription-modal`)],k);export{k as SubscriptionModal};