import{Dl as e,Fl as t,Kc as n,Ll as r,Ul as i,Xn as a,Zn as o,rc as s}from"./index-CuZ8BhdZ.js";import"./RewardsPanel-rqmOFLQj.js";var c=class extends o{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.handleRewardsChanged=e=>{this.rewards=e.detail.rewards,this.hasClaimable()||this.close()}}modalConfig(){return{maxWidth:`620px`}}openWithRewards(e,t){this.rewards=e,this.signedIn=t,this.open()}hasClaimable(){return this.rewards.some(s)}open(e){this.hasClaimable()&&super.open(e)}renderHeaderSlot(){return a({title:e(`rewards_modal.title`),onBack:()=>this.close(),ariaLabel:e(`common.back`)})}renderBody(){return i`
      <div class="p-6">
        <rewards-panel
          .rewards=${this.rewards}
          .signedIn=${this.signedIn}
          @rewards-changed=${this.handleRewardsChanged}
        ></rewards-panel>
      </div>
    `}};n([t()],c.prototype,`rewards`,void 0),n([t()],c.prototype,`signedIn`,void 0),c=n([r(`rewards-modal`)],c);export{c as RewardsModal};