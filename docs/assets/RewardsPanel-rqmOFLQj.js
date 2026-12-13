import{Dl as e,Fl as t,Il as n,Kc as r,Ll as i,Rl as a,Ro as o,Ul as s,X as c,io as l,mo as u,oo as d,po as f,rc as p,zo as m}from"./index-CuZ8BhdZ.js";import"./CapIcon-354vr310.js";import"./PlutoniumIcon-BJJarfwS.js";var h=class extends a{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.claiming=!1}createRenderRoot(){return this}emitChanged(e){this.dispatchEvent(new CustomEvent(`rewards-changed`,{detail:e,bubbles:!0,composed:!0}))}async handleClaim(t){if(!this.claiming){this.claiming=!0;try{let n=await u(t.id);if(n===!1){await l(e(`account_modal.claim_failed`));return}if(m(),n!==`not_found`&&`held`in n){let e=await o(),r=e===!1?this.rewards:e.player.rewards??[];this.emitChanged({currency:e===!1?null:e.player.currency??null,rewards:r.map(e=>e.id===t.id&&p(e)?{...e,held:n.held}:e)});return}if(n===`not_found`){let e=await o();this.emitChanged({currency:e===!1?null:e.player.currency??null,rewards:e===!1?this.rewards.filter(e=>e.id!==t.id):e.player.rewards??[]});return}this.emitChanged({currency:n.currency,rewards:this.rewards.filter(e=>e.id!==t.id)})}finally{this.claiming=!1}}}async handleClaimAll(){if(!this.claiming){this.claiming=!0;try{let t=await f();if(t===!1){await l(e(`account_modal.claim_failed`));return}m(),this.emitChanged({currency:t.currency,rewards:t.held})}finally{this.claiming=!1}}}formatAmount(e){try{return BigInt(e).toLocaleString()}catch{return e}}rewardLabel(t){let n=c(t.reason);return n===void 0?t.note?t.note:t.reason===`subscription_signup_bonus`?e(`account_modal.reward_signup_bonus`):t.reason===`subscription_monthly_bonus`?e(`account_modal.reward_monthly_bonus`):t.reason===`subscription_daily`?e(`account_modal.reward_daily`):t.reason:e(n)}renderReward(t){let n=t.currencyType===`hard`;return s`
      <div
        class="flex items-center justify-between gap-4 p-3 rounded-lg bg-white/5 border border-white/10"
      >
        <div class="flex items-center gap-3 min-w-0">
          ${n?s`<plutonium-icon .size=${20}></plutonium-icon>`:s`<cap-icon .size=${20}></cap-icon>`}
          <div class="flex flex-col min-w-0">
            <span
              class="text-sm font-bold ${n?`text-green-400`:`text-amber-700`}"
              >+${this.formatAmount(t.amount)}</span
            >
            <span class="text-xs text-white/60 truncate"
              >${this.rewardLabel(t)}</span
            >
          </div>
        </div>
        ${p(t)?s`<o-button
                variant="primary"
                size="xs"
                translationKey="account_modal.claim"
                .disable=${this.claiming}
                @click=${()=>this.handleClaim(t)}
              ></o-button>`:s`<span
                data-reward-held
                class="shrink-0 text-xs font-bold text-white/60 text-right"
                >${t.held===`trust`?e(`account_modal.reward_held_trust`):``}</span
              >`}
      </div>
    `}trustNoteKey(){let e=d.isOnGamePortal();return this.signedIn?e?`account_modal.reward_held_trust_info_crazygames`:`account_modal.reward_held_trust_info`:e?`account_modal.reward_held_trust_info_signed_out_crazygames`:`account_modal.reward_held_trust_info_signed_out`}otherHoldNoteKey(){return`account_modal.reward_held_other_info`}renderHeldNotes(){let t=this.rewards.filter(e=>!p(e)),n=new Set;return t.some(e=>e.held===`trust`)&&n.add(this.trustNoteKey()),t.some(e=>e.held!==`trust`)&&n.add(this.otherHoldNoteKey()),[...n].map(t=>s`<p data-reward-held-note class="mt-3 text-xs text-white/60">
          ${e(t)}
        </p>`)}render(){if(this.rewards.length===0)return s``;let t=this.rewards.filter(p);return s`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <div class="flex items-center justify-between gap-4 mb-4">
          <h3 class="text-lg font-bold text-white flex items-center gap-2">
            <span>🎁</span>
            ${e(`account_modal.unclaimed_rewards`)}
          </h3>
          ${t.length>1?s`<o-button
                  variant="primary"
                  size="xs"
                  translationKey="account_modal.claim_all"
                  .disable=${this.claiming}
                  @click=${this.handleClaimAll}
                ></o-button>`:``}
        </div>
        <div class="flex flex-col gap-2">
          ${this.rewards.map(e=>this.renderReward(e))}
        </div>
        ${this.renderHeldNotes()}
      </div>
    `}};r([n({type:Array})],h.prototype,`rewards`,void 0),r([n({type:Boolean})],h.prototype,`signedIn`,void 0),r([t()],h.prototype,`claiming`,void 0),h=r([i(`rewards-panel`)],h);