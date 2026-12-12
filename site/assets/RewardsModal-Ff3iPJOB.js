import{Fl as e,Nl as t,Tl as n,Vl as r,Wc as i,Xn as a,Zn as o,tc as s}from"./index-Dbstx4N7.js";import"./RewardsPanel-DZqlsZi8.js";var c=class extends o{constructor(...e){super(...e),this.rewards=[],this.signedIn=!1,this.handleRewardsChanged=e=>{this.rewards=e.detail.rewards,this.hasClaimable()||this.close()}}modalConfig(){return{maxWidth:`620px`}}openWithRewards(e,t){this.rewards=e,this.signedIn=t,this.open()}hasClaimable(){return this.rewards.some(s)}open(e){this.hasClaimable()&&super.open(e)}renderHeaderSlot(){return a({title:n(`rewards_modal.title`),onBack:()=>this.close(),ariaLabel:n(`common.back`)})}renderBody(){return r`
      <div class="p-6">
        <rewards-panel
          .rewards=${this.rewards}
          .signedIn=${this.signedIn}
          @rewards-changed=${this.handleRewardsChanged}
        ></rewards-panel>
      </div>
    `}};i([t()],c.prototype,`rewards`,void 0),i([t()],c.prototype,`signedIn`,void 0),c=i([e(`rewards-modal`)],c);export{c as RewardsModal};