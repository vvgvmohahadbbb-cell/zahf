import{Fl as e,Il as t,Io as n,Lo as r,Nl as i,Pl as a,Tl as o,Vl as s,Wc as c,X as l,do as u,fo as d,io as f,no as p,tc as m}from"./index-Dbstx4N7.js";import"./CapIcon-pTV45vbS.js";import"./PlutoniumIcon-CzjvRaeJ.js";var h=class extends t{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.claiming=!1}createRenderRoot(){return this}emitChanged(e){this.dispatchEvent(new CustomEvent(`rewards-changed`,{detail:e,bubbles:!0,composed:!0}))}async handleClaim(e){if(!this.claiming){this.claiming=!0;try{let t=await d(e.id);if(t===!1){await p(o(`account_modal.claim_failed`));return}if(r(),t!==`not_found`&&`held`in t){let r=await n(),i=r===!1?this.rewards:r.player.rewards??[];this.emitChanged({currency:r===!1?null:r.player.currency??null,rewards:i.map(n=>n.id===e.id&&m(n)?{...n,held:t.held}:n)});return}if(t===`not_found`){let t=await n();this.emitChanged({currency:t===!1?null:t.player.currency??null,rewards:t===!1?this.rewards.filter(t=>t.id!==e.id):t.player.rewards??[]});return}this.emitChanged({currency:t.currency,rewards:this.rewards.filter(t=>t.id!==e.id)})}finally{this.claiming=!1}}}async handleClaimAll(){if(!this.claiming){this.claiming=!0;try{let e=await u();if(e===!1){await p(o(`account_modal.claim_failed`));return}r(),this.emitChanged({currency:e.currency,rewards:e.held})}finally{this.claiming=!1}}}formatAmount(e){try{return BigInt(e).toLocaleString()}catch{return e}}rewardLabel(e){let t=l(e.reason);return t===void 0?e.note?e.note:e.reason===`subscription_signup_bonus`?o(`account_modal.reward_signup_bonus`):e.reason===`subscription_monthly_bonus`?o(`account_modal.reward_monthly_bonus`):e.reason===`subscription_daily`?o(`account_modal.reward_daily`):e.reason:o(t)}renderReward(e){let t=e.currencyType===`hard`;return s`
      <div
        class="flex items-center justify-between gap-4 p-3 rounded-lg bg-white/5 border border-white/10"
      >
        <div class="flex items-center gap-3 min-w-0">
          ${t?s`<plutonium-icon .size=${20}></plutonium-icon>`:s`<cap-icon .size=${20}></cap-icon>`}
          <div class="flex flex-col min-w-0">
            <span
              class="text-sm font-bold ${t?`text-green-400`:`text-amber-700`}"
              >+${this.formatAmount(e.amount)}</span
            >
            <span class="text-xs text-white/60 truncate"
              >${this.rewardLabel(e)}</span
            >
          </div>
        </div>
        ${m(e)?s`<o-button
                variant="primary"
                size="xs"
                translationKey="account_modal.claim"
                .disable=${this.claiming}
                @click=${()=>this.handleClaim(e)}
              ></o-button>`:s`<span
                data-reward-held
                class="shrink-0 text-xs font-bold text-white/60 text-right"
                >${e.held===`trust`?o(`account_modal.reward_held_trust`):``}</span
              >`}
      </div>
    `}trustNoteKey(){let e=f.isOnGamePortal();return this.signedIn?e?`account_modal.reward_held_trust_info_crazygames`:`account_modal.reward_held_trust_info`:e?`account_modal.reward_held_trust_info_signed_out_crazygames`:`account_modal.reward_held_trust_info_signed_out`}otherHoldNoteKey(){return`account_modal.reward_held_other_info`}renderHeldNotes(){let e=this.rewards.filter(e=>!m(e)),t=new Set;return e.some(e=>e.held===`trust`)&&t.add(this.trustNoteKey()),e.some(e=>e.held!==`trust`)&&t.add(this.otherHoldNoteKey()),[...t].map(e=>s`<p data-reward-held-note class="mt-3 text-xs text-white/60">
          ${o(e)}
        </p>`)}render(){if(this.rewards.length===0)return s``;let e=this.rewards.filter(m);return s`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <div class="flex items-center justify-between gap-4 mb-4">
          <h3 class="text-lg font-bold text-white flex items-center gap-2">
            <span>🎁</span>
            ${o(`account_modal.unclaimed_rewards`)}
          </h3>
          ${e.length>1?s`<o-button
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
    `}};c([a({type:Array})],h.prototype,`rewards`,void 0),c([a({type:Boolean})],h.prototype,`signedIn`,void 0),c([i()],h.prototype,`claiming`,void 0),h=c([e(`rewards-panel`)],h);