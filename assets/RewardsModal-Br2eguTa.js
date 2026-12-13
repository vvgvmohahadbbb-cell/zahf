import{Il as e,Ol as t,Rl as n,Wl as r,Xn as i,Zn as a,qc as o,rc as s}from"./index-H_j11a4l.js";import"./RewardsPanel-D-M2TmZQ.js";var c=class extends a{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.handleRewardsChanged=e=>{this.rewards=e.detail.rewards,this.hasClaimable()||this.close()}}modalConfig(){return{maxWidth:`620px`}}openWithRewards(e,t){this.rewards=e,this.signedIn=t,this.open()}hasClaimable(){return this.rewards.some(s)}open(e){this.hasClaimable()&&super.open(e)}renderHeaderSlot(){return i({title:t(`rewards_modal.title`),onBack:()=>this.close(),ariaLabel:t(`common.back`)})}renderBody(){return r`
      <div class="p-6">
        <rewards-panel
          .rewards=${this.rewards}
          .signedIn=${this.signedIn}
          @rewards-changed=${this.handleRewardsChanged}
        ></rewards-panel>
      </div>
    `}};o([e()],c.prototype,`rewards`,void 0),o([e()],c.prototype,`signedIn`,void 0),c=o([n(`rewards-modal`)],c);export{c as RewardsModal};