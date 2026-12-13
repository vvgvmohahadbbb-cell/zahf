const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./PrestigeFlow-YNEglHJN.js","./index-CuZ8BhdZ.js","./rolldown-runtime-BpQH8Ho1.js","./vendor-D71FA9ib.js","./index-Caizp4Lb.css","./PlayerProfileModal-uOcF4U-V.js","./Format-Dhp90E0J.js","./GameStatsModal-aGLF40Bd.js","./ProgressionAccount-BnxZejib.js","./CopyButton-B6ZIu_pM.js","./LeaderboardModal-DemkZ16B.js","./LeaderboardTribeTable-GNF4ZOxa.js","./FfaSeason-Bi6C5tRv.js","./OfstatsCredit-BHzxT0s7.js","./RewardClaims-DAp0MfIH.js","./CapIcon-354vr310.js","./CosmeticPreview-H94uHtm-.js","./PlutoniumIcon-BJJarfwS.js","./ProfileShare-DZP7Yl9c.js","./PlayerCard-DgMi7sFU.js","./SignedOutNotice-BA2wrJZi.js","./MomentShare-Bi0jPL3l.js","./Ceremony-Y0LH-wgK.js"])))=>i.map(i=>d[i]);
import{$c as e,A as t,Ac as n,Al as r,B as i,Bl as a,Ci as o,Dl as s,Dn as c,Ds as l,Es as u,F as d,Fl as f,Gs as p,Hi as ee,Hl as m,I as te,Il as h,Ja as ne,Kc as g,L as re,Ll as _,M as v,Ms as y,N as b,Oo as ie,P as x,Qa as ae,Ra as oe,Rl as S,Ro as C,Sn as se,To as ce,Ua as le,Ul as w,Wo as ue,Xa as de,Xn as fe,Y as pe,Ya as me,Za as he,Zn as ge,_a as _e,ao as ve,eo as ye,gc as be,gi as T,ho as xe,io as E,j as Se,js as Ce,k as D,kn as we,oo as O,ot as k,rl as Te,ro as Ee,rr as De,st as Oe,xa as A,xc as ke,xl as j,ya as Ae,yr as M,za as je,zo as N}from"./index-CuZ8BhdZ.js";import{a as Me,i as Ne}from"./PlayerCard-DgMi7sFU.js";import"./CopyButton-B6ZIu_pM.js";import"./CosmeticPreview-H94uHtm-.js";import"./Difficulties-Dm5x8Rfd.js";import{n as Pe,t as Fe}from"./LinkResult-FCF1Bul5.js";import"./RewardsPanel-rqmOFLQj.js";import"./GameStatsModal-aGLF40Bd.js";import{c as Ie,l as P,n as F,s as I}from"./PlayerProfileModal-uOcF4U-V.js";var L=`https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js`,Le={"openfront.io":`io.openfront.web`,"openfront.dev":`io.openfront.web.staging`};function Re(){if(Ce())return null;let e=window.location.hostname,t=Le[e];return t===void 0||window.location.origin!==`https://${e}`||r.jwtAudience()!==e?null:t}var R=null;function ze(){return window.AppleID?Promise.resolve():(R??=new Promise((e,t)=>{let n=document.createElement(`script`);n.src=L,n.async=!0,n.onload=()=>e(),n.onerror=()=>{R=null,n.remove(),t(Error(`Failed to load Sign in with Apple`))},document.head.appendChild(n)}),R)}var Be=new Set([`popup_closed_by_user`,`user_cancelled_authorize`]);async function Ve(e){try{await ze();let t=window.AppleID;if(!t)return{status:`failed`};t.auth.init({clientId:e,scope:`email`,redirectURI:`https://${r.jwtAudience()}/`,usePopup:!0});let n=await t.auth.signIn();return{status:`ok`,code:n.authorization.code,hiddenEmail:z(n.authorization.id_token),firstTime:n.user!==void 0}}catch(e){let t=e?.error;return typeof t==`string`&&Be.has(t)?{status:`cancelled`}:(console.warn(`Sign in with Apple failed`,e),{status:`failed`})}}function z(e){try{let t=n(e).is_private_email;return t===!0||t===`true`}catch{return!1}}function B(){let e=u();if(e!==null)return{client:`ios`,signIn:async()=>{let t=await e();return t.status===`ok`?{status:`ok`,code:t.authorizationCode,hiddenEmail:t.idToken!==void 0&&z(t.idToken),firstTime:t.firstTime}:t.status===`cancelled`?{status:`cancelled`}:{status:`failed`}}};let t=Re();return t===null?null:{client:`web`,signIn:()=>Ve(t)}}function V(){return B()!==null}async function H(e){return(await e.json().catch(()=>null))?.reason}async function He(){let e=B();if(e===null)return;let t=await e.signIn();if(t.status!==`cancelled`){if(t.status===`failed`){E(s(`account_modal.apple_sign_in_failed`));return}try{let n=await fetch(`${p()}/auth/apple`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({code:t.code,client:e.client}),credentials:`include`});if(n.ok){t.hiddenEmail&&t.firstTime&&await E(s(`account_modal.apple_hidden_email_new_account`)),window.location.reload();return}console.error(`Apple sign-in failed`,n.status),E(s(n.status===409&&await H(n)===`email_exists`?`account_modal.login_email_exists`:`account_modal.apple_sign_in_failed`))}catch(e){console.warn(`Apple sign-in failed`,e),E(s(`account_modal.apple_sign_in_failed`))}}}async function Ue(){let e=B();if(e===null)return!1;let t=await je();if(t===``)return!1;let n=await e.signIn();if(n.status===`cancelled`)return!0;if(n.status===`failed`)return E(s(`account_modal.link_apple_error`)),!0;try{let r=await fetch(`${p()}/auth/apple/link`,{method:`POST`,headers:{Authorization:t,"Content-Type":`application/json`},body:JSON.stringify({code:n.code,client:e.client})});if(r.ok){let e=new URLSearchParams(window.location.hash.slice(1));return e.set(`link`,`apple`),history.replaceState(null,``,`#${e}`),window.location.reload(),!0}console.error(`Apple link failed`,r.status),E(s(r.status===409&&await H(r)===`already_linked`?`account_modal.link_apple_already_linked`:`account_modal.link_apple_error`))}catch(e){console.warn(`Apple link failed`,e),E(s(`account_modal.link_apple_error`))}return!0}var U=class extends S{constructor(...e){super(...e),this._data=null}createRenderRoot(){return this}get data(){return this._data}set data(e){this._data=e,this.requestUpdate()}get avatarUrl(){let e=this._data;return e?Te(e):null}get discordDisplayName(){return this._data?.username??``}render(){let e=`https://cdn.discordapp.com/embed/avatars/0.png`,t=this.avatarUrl??e;return w`
      <div class="flex items-center gap-2">
        ${this._data?w`
                <div class="p-[3px] rounded-full bg-gray-500">
                  <img
                    class="w-12 h-12 rounded-full block"
                    src="${t}"
                    alt="${s(`discord_user_header.avatar_alt`)}"
                    @error=${t=>{t.target.src=e}}
                  />
                </div>
              `:null}
        <span class="font-semibold text-white">${this.discordDisplayName}</span>
      </div>
    `}};g([f()],U.prototype,`_data`,void 0),g([h({attribute:!1})],U.prototype,`data`,null),U=g([_(`discord-user-header`)],U);var W=class extends S{constructor(...e){super(...e),this._data=null,this._avatarError=!1}createRenderRoot(){return this}get data(){return this._data}set data(e){this._data=e,this._avatarError=!1,this.requestUpdate()}render(){if(!this._data)return w``;let e=this._data.personaName?.trim()?this._data.personaName:s(`steam_user_header.default_name`),t=this._data.avatarUrl;return w`
      <div class="flex items-center gap-2">
        ${t&&!this._avatarError?w`
                <div class="p-[3px] rounded-full bg-gray-500">
                  <img
                    class="w-12 h-12 rounded-full block"
                    src="${t}"
                    alt="${s(`steam_user_header.avatar_alt`)}"
                    @error=${()=>{this._avatarError=!0}}
                  />
                </div>
              `:null}
        <span class="font-semibold text-white">${e}</span>
      </div>
    `}};g([f()],W.prototype,`_data`,void 0),g([f()],W.prototype,`_avatarError`,void 0),g([h({attribute:!1})],W.prototype,`data`,null),W=g([_(`steam-user-header`)],W);var G=class extends S{constructor(...e){super(...e),this.creator=void 0,this.draft=``,this.busy=!1,this.error=``,this.armed=null}createRenderRoot(){return this}willUpdate(e){if(e.has(`creator`)||e.has(`prefillCode`)){if(this.creator||this.prefillCode===void 0)this.draft=this.creator?``:this.prefillCode??``,this.error=``;else{let e=T(this.prefillCode);this.draft=e??this.prefillCode,this.error=e===null?s(`creator_code.errors.invalid`):``}this.armed=null}}cooldownEnd(){if(!this.creator)return null;let e=this.creator.canChangeAt;if(!e)return null;let t=new Date(e);return t.getTime()>Date.now()?t:null}daysUntil(e){return Math.max(1,Math.ceil((e.getTime()-Date.now())/864e5))}formatDate(e){return e.toLocaleDateString(void 0,{year:`numeric`,month:`short`,day:`numeric`})}handleInput(e){this.draft=e.target.value,this.armed=null;let t=this.draft.trim();if(t.length===0){this.error=``;return}this.error=T(t)===null?s(`creator_code.errors.invalid`):``}async handleSet(){if(this.busy||this.cooldownEnd()!==null)return;let e=T(this.draft);if(e===null){this.error=s(`creator_code.errors.invalid`);return}if(this.armed!==`set`){this.armed=`set`;return}this.armed=null,this.busy=!0;let t=await ue(e);if(t.ok){await this.refreshAfterChange(),this.busy=!1;return}this.busy=!1,this.error=this.errorMessage(t)}async handleUnsupport(){if(this.busy)return;if(this.armed!==`unsupport`){this.armed=`unsupport`;return}this.armed=null,this.busy=!0;let e=await xe();if(e.ok){await this.refreshAfterChange(),this.busy=!1;return}this.busy=!1,this.error=s(e.code===`rate_limited`?`creator_code.errors.rate_limited`:`creator_code.errors.failed`)}async refreshAfterChange(){let e=await C();e!==!1&&this.dispatchEvent(new CustomEvent(`creator-changed`,{detail:{creator:e.player.creator??null},bubbles:!0,composed:!0}))}errorMessage(e){switch(e.code){case`invalid`:return s(`creator_code.errors.invalid`);case`not_found`:return s(`creator_code.errors.not_found`);case`self_referral`:return s(`creator_code.errors.self_referral`);case`rate_limited`:return s(`creator_code.errors.rate_limited`);case`cooldown`:return e.retryAfterSeconds===null?s(`creator_code.errors.cooldown`):s(`creator_code.cooldown_days`,{days:Math.max(1,Math.ceil(e.retryAfterSeconds/86400))});default:return s(`creator_code.errors.failed`)}}renderStatus(e,t){return w`
      <div class="flex flex-col gap-1">
        <div class="text-xl font-bold text-white leading-tight break-all">
          ${s(`creator_code.supporting`,{name:e.displayName,code:e.code})}
        </div>
        <div class="text-xs text-white/50">
          ${s(`creator_code.since`,{date:this.formatDate(new Date(e.sinceAt))})}
        </div>
        ${t?w`<div class="text-xs text-amber-300">
                ${s(`creator_code.cooldown_days`,{days:this.daysUntil(this.cooldownEnd())})}
              </div>`:a}
      </div>
    `}render(){if(this.creator===void 0)return a;let e=this.cooldownEnd()!==null,t=T(this.draft),n=!e&&!this.busy&&t!==null,r=this.armed===`set`,i=this.armed===`unsupport`;return w`
      <div
        class="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 flex flex-col gap-4"
      >
        <div class="flex flex-col gap-1">
          <span
            class="text-[10px] uppercase tracking-widest text-white/40 font-bold"
          >
            ${s(`creator_code.title`)}
          </span>
          ${this.creator?this.renderStatus(this.creator,e):a}
        </div>

        <div
          class="${this.creator?`border-t border-white/10 pt-4`:``} flex flex-col gap-2"
        >
          <label
            for="creator-code-panel-input"
            class="text-[10px] uppercase tracking-widest text-white/40 font-bold"
          >
            ${s(`creator_code.input_label`)}
          </label>
          <div data-creator-code-row class="flex items-stretch gap-2">
            <input
              id="creator-code-panel-input"
              type="text"
              .value=${this.draft}
              @input=${this.handleInput}
              @keydown=${e=>{e.key===`Enter`&&n&&this.handleSet()}}
              placeholder=${s(`creator_code.input_placeholder`)}
              ?disabled=${e||this.busy}
              class="w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-white/20 focus:outline-none focus:ring-2 transition-all font-medium hover:bg-white/10 disabled:opacity-50 disabled:hover:bg-white/5 ${this.error?`border-red-500/50 focus:ring-red-500/40 focus:border-red-500/50`:`border-white/10 focus:ring-malibu-blue/50 focus:border-malibu-blue/50`}"
            />
            <o-button
              variant=${r?`warning`:`primary`}
              width="auto"
              size="md"
              translationKey=${r?`creator_code.confirm_lock`:this.creator?`creator_code.change`:`creator_code.support`}
              .disable=${!n}
              @click=${this.handleSet}
            ></o-button>
          </div>
          <div class="text-sm text-red-400 min-h-[1.25rem]">${this.error}</div>
        </div>

        ${this.creator?w`<o-button
                class="self-start"
                variant=${i?`warning`:`dangerLink`}
                width="auto"
                size="sm"
                translationKey=${i?`creator_code.confirm_unsupport`:`creator_code.unsupport`}
                .disable=${this.busy}
                @click=${this.handleUnsupport}
              ></o-button>`:a}
      </div>
    `}};g([h({attribute:!1})],G.prototype,`creator`,void 0),g([h({attribute:!1})],G.prototype,`prefillCode`,void 0),g([f()],G.prototype,`draft`,void 0),g([f()],G.prototype,`busy`,void 0),g([f()],G.prototype,`error`,void 0),g([f()],G.prototype,`armed`,void 0),G=g([_(`creator-code-panel`)],G);var K=20;function q(e){if(!/^https?:\/\//i.test(e))return e;let t;try{t=new URL(e)}catch{return e}let n=k(t.pathname);if(n!==null)return n;let r=new URLSearchParams(t.hash.replace(/^#/,``)).get(`publicID`);return r===null||r===``?e:r}var J=class extends S{constructor(...e){super(...e),this.myPublicId=``,this.loading=!0,this.actionPending=!1,this.friends=[],this.friendsTotal=0,this.friendsPage=0,this.incoming=[],this.outgoing=[],this.addInput=``,this.requestsSeq=0,this.handleRequestsUpdated=e=>{let t=e.detail;t.seq<=this.requestsSeq||(this.requestsSeq=t.seq,this.incoming=t.incoming,this.outgoing=t.outgoing)}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),document.addEventListener(D,this.handleRequestsUpdated),this.loadAll()}disconnectedCallback(){document.removeEventListener(D,this.handleRequestsUpdated),super.disconnectedCallback()}async loadAll(){this.loading=!0;try{let e=M(),t=x(),[n,r]=await Promise.all([v(),b(1,K)]);if(await this.resyncIfAccountChanged(e))return;n&&d(n,t),r&&(this.friends=r.results,this.friendsTotal=r.total,this.friendsPage=r.page)}finally{this.loading=!1}}async resyncIfAccountChanged(e){return e===M()?!1:(await this.loadAll(),!0)}async loadMore(){if(!this.actionPending){this.actionPending=!0;try{let e=await b(this.friendsPage+1,K);if(!e){j(s(`friends.load_failed`),`red`);return}this.friends=[...this.friends,...e.results],this.friendsPage=e.page,this.friendsTotal=e.total}finally{this.actionPending=!1}}}async refreshFriends(){let e=Math.max(1,this.friendsPage),t=[],n=this.friendsTotal,r=0;for(let i=1;i<=e;i++){let e=await b(i,K);if(!e)return;if(t.push(...e.results),n=e.total,r=e.page,e.results.length<K)break}this.friends=t,this.friendsTotal=n,this.friendsPage=r}async handleSend(){let e=q(this.addInput.trim()).trim().replace(/\s*#\s*/g,`.`);if(e){if(e===this.myPublicId){j(s(`friends.cannot_friend_self`),`red`);return}if(!this.actionPending){this.actionPending=!0;try{let t=await re(e);if(typeof t==`string`){j(s(this.errorKey(t)),`red`);return}if(this.addInput=``,t.status===`accepted`)j(s(`friends.request_auto_accepted`),`green`),await this.loadAll();else{j(s(`friends.request_sent`),`green`);let e=M(),t=x(),n=await v();if(await this.resyncIfAccountChanged(e))return;n&&d(n,t)}}finally{this.actionPending=!1}}}}async handleAccept(e){if(!this.actionPending){this.actionPending=!0;try{let n=M(),r=await t(e);if(await this.resyncIfAccountChanged(n))return;if(r!==!0){j(s(this.errorKey(r)),`red`);return}this.incoming=this.incoming.filter(t=>t.publicId!==e),d({incoming:this.incoming,outgoing:this.outgoing},x()),this.friends=[{publicId:e,createdAt:new Date().toISOString()},...this.friends],this.friendsTotal++,j(s(`friends.request_accepted`),`green`),await this.refreshFriends()}finally{this.actionPending=!1}}}async handleDenyOrWithdraw(e,t){if(!this.actionPending){this.actionPending=!0;try{let n=M(),r=await Se(e);if(await this.resyncIfAccountChanged(n))return;if(r!==!0){j(s(this.errorKey(r)),`red`);return}t===`incoming`?(this.incoming=this.incoming.filter(t=>t.publicId!==e),d({incoming:this.incoming,outgoing:this.outgoing},x()),j(s(`friends.request_denied`),`green`)):(this.outgoing=this.outgoing.filter(t=>t.publicId!==e),d({incoming:this.incoming,outgoing:this.outgoing},x()),j(s(`friends.request_withdrawn`),`green`))}finally{this.actionPending=!1}}}async handleRemove(e){if(!this.actionPending&&await ve(s(`friends.confirm_remove`,{publicId:e}))){this.actionPending=!0;try{let t=await te(e);if(t!==!0){j(s(this.errorKey(t)),`red`);return}this.friends=this.friends.filter(t=>t.publicId!==e),this.friendsTotal=Math.max(0,this.friendsTotal-1),j(s(`friends.friend_removed`),`green`),await this.refreshFriends()}finally{this.actionPending=!1}}}errorKey(e){switch(e){case`not_found`:return`friends.error_not_found`;case`conflict`:return`friends.error_conflict`;case`bad_request`:return`friends.error_bad_request`;default:return`common.error_generic`}}formatDate(e){return new Date(e).toLocaleDateString()}render(){return this.loading?w`
        <div class="flex items-center justify-center p-12">
          <div
            class="w-10 h-10 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"
          ></div>
        </div>
      `:w`
      <div class="flex flex-col gap-6">
        ${this.renderTeamInfo()} ${this.renderAddSection()}
        ${this.renderRequestsSection()} ${this.renderFriendsSection()}
      </div>
    `}renderTeamInfo(){return w`
      <div
        class="bg-blue-500/10 border border-blue-500/30 rounded-xl p-3 flex items-center gap-3"
      >
        <span class="text-blue-400 text-lg shrink-0">🛡️</span>
        <p class="text-sm text-white/80">
          ${s(`friends.team_info`)}
        </p>
      </div>
    `}renderAddSection(){return w`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <h3 class="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span class="text-blue-400">➕</span>
          ${s(`friends.add_friend`)}
        </h3>
        <div class="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            .value=${this.addInput}
            @input=${e=>this.addInput=q(e.target.value)}
            @keydown=${e=>{e.key===`Enter`&&this.handleSend()}}
            class="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-malibu-blue/50 focus:border-malibu-blue/50 transition-all font-mono text-sm"
            placeholder=${s(`friends.public_id_placeholder`)}
            maxlength="200"
            ?disabled=${this.actionPending}
          />
          <button
            @click=${()=>void this.handleSend()}
            ?disabled=${this.actionPending||this.addInput.trim().length===0}
            class="px-4 py-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors disabled:opacity-50 disabled:pointer-events-none"
          >
            ${s(`friends.send_request`)}
          </button>
        </div>
      </div>
    `}renderRequestsSection(){return this.incoming.length===0&&this.outgoing.length===0?``:w`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <h3 class="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span class="text-blue-400">✉️</span>
          ${s(`friends.pending_requests`)}
        </h3>
        ${this.incoming.length>0?w`
                <div
                  class="text-[10px] font-bold uppercase tracking-wider text-white/40 mb-2"
                >
                  ${s(`friends.incoming`)}
                </div>
                <div class="space-y-2 mb-4">
                  ${this.incoming.map(e=>this.renderRequestRow(e,`incoming`))}
                </div>
              `:``}
        ${this.outgoing.length>0?w`
                <div
                  class="text-[10px] font-bold uppercase tracking-wider text-white/40 mb-2"
                >
                  ${s(`friends.outgoing`)}
                </div>
                <div class="space-y-2">
                  ${this.outgoing.map(e=>this.renderRequestRow(e,`outgoing`))}
                </div>
              `:``}
      </div>
    `}renderRequestRow(e,t){return w`
      <div
        class="flex items-center gap-3 bg-white/5 rounded-lg border border-white/10 p-3"
      >
        <div class="flex-1 min-w-0">
          ${I(this,e.username,e.publicId)}
          <div class="text-white/30 text-[10px] mt-0.5">
            ${this.formatDate(e.createdAt)}
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          ${t===`incoming`?w`
                  <button
                    @click=${()=>void this.handleAccept(e.publicId)}
                    ?disabled=${this.actionPending}
                    class="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30 transition-all disabled:opacity-50 disabled:pointer-events-none"
                  >
                    ${s(`friends.accept`)}
                  </button>
                  <button
                    @click=${()=>void this.handleDenyOrWithdraw(e.publicId,`incoming`)}
                    ?disabled=${this.actionPending}
                    class="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 transition-all disabled:opacity-50 disabled:pointer-events-none"
                  >
                    ${s(`friends.deny`)}
                  </button>
                `:w`
                  <button
                    @click=${()=>void this.handleDenyOrWithdraw(e.publicId,`outgoing`)}
                    ?disabled=${this.actionPending}
                    class="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg bg-white/10 text-white/70 border border-white/10 hover:bg-white/20 transition-all disabled:opacity-50 disabled:pointer-events-none"
                  >
                    ${s(`friends.withdraw`)}
                  </button>
                `}
        </div>
      </div>
    `}renderFriendsSection(){if(this.friendsTotal===0)return w`
        <div
          class="bg-white/5 rounded-xl border border-white/10 p-12 flex flex-col items-center justify-center text-center"
        >
          <div class="text-4xl mb-3">👥</div>
          <p class="text-white/60 text-sm">
            ${s(`friends.no_friends`)}
          </p>
        </div>
      `;let e=this.friends.length<this.friendsTotal;return w`
      <div class="bg-white/5 rounded-xl border border-white/10 p-6">
        <h3 class="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span class="text-blue-400">👥</span>
          ${s(`friends.your_friends`)}
          <span class="text-xs text-white/40 font-medium">
            (${this.friendsTotal})
          </span>
        </h3>
        <div class="space-y-2">
          ${this.friends.map(e=>w`
              <div
                class="flex items-center gap-3 bg-white/5 rounded-lg border border-white/10 p-3"
              >
                <div class="flex-1 min-w-0">
                  ${I(this,e.username,e.publicId)}
                  <div class="text-white/30 text-[10px] mt-0.5">
                    ${s(`friends.friends_since`,{date:this.formatDate(e.createdAt)})}
                  </div>
                </div>
                <button
                  @click=${()=>void this.handleRemove(e.publicId)}
                  ?disabled=${this.actionPending}
                  class="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 transition-all disabled:opacity-50 disabled:pointer-events-none shrink-0"
                >
                  ${s(`friends.remove`)}
                </button>
              </div>
            `)}
        </div>
        ${e?w`
                <div class="flex justify-center mt-4">
                  <button
                    @click=${()=>void this.loadMore()}
                    ?disabled=${this.actionPending}
                    class="px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg bg-white/10 text-white/80 border border-white/10 hover:bg-white/20 transition-all disabled:opacity-50 disabled:pointer-events-none"
                  >
                    ${s(`friends.load_more`)}
                  </button>
                </div>
              `:``}
      </div>
    `}};g([h({type:String})],J.prototype,`myPublicId`,void 0),g([f()],J.prototype,`loading`,void 0),g([f()],J.prototype,`actionPending`,void 0),g([f()],J.prototype,`friends`,void 0),g([f()],J.prototype,`friendsTotal`,void 0),g([f()],J.prototype,`friendsPage`,void 0),g([f()],J.prototype,`incoming`,void 0),g([f()],J.prototype,`outgoing`,void 0),g([f()],J.prototype,`addInput`,void 0),J=g([_(`friends-list`)],J);var We=`M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z`,Y=e=>w`
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    class=${e}
    aria-hidden="true"
  >
    ${m`<path d=${We}></path>`}
  </svg>
`,X=(e,t,n=`small`)=>w`
  <button
    @click=${e}
    class="w-full px-6 ${n===`large`?`py-4`:`py-3`} text-white bg-black hover:bg-[#1a1a1a] border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white transition-colors duration-200 flex items-center justify-center gap-3 shadow-lg"
  >
    ${Y(n===`large`?`w-6 h-6 shrink-0`:`w-5 h-5 shrink-0`)}
    <span class="font-bold tracking-wide">${s(t)}</span>
  </button>
`,Z=e=>w`
  <svg
    class=${e}
    viewBox="0 0 91.05 91.21"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M45.45,0C21.49,0,1.87,18.47,0,41.95l24.44,10.11c2.07-1.42,4.57-2.24,7.27-2.24,.24,0,.48,0,.72,.02l10.87-15.76c0-.07,0-.15,0-.22,0-9.48,7.72-17.2,17.2-17.2s17.2,7.72,17.2,17.2-7.72,17.2-17.2,17.2c-.13,0-.26,0-.39,0l-15.5,11.06c0,.2,.01,.41,.01,.61,0,7.12-5.79,12.91-12.91,12.91-6.25,0-11.47-4.46-12.66-10.37L1.57,58.03c5.41,19.14,23,33.18,43.88,33.18,25.19,0,45.6-20.42,45.6-45.6S70.63,0,45.45,0Z"
    />
    <path
      d="M28.58,69.2l-5.6-2.31c.99,2.07,2.71,3.8,4.99,4.75,4.93,2.05,10.61-.29,12.67-5.22,.99-2.39,1-5.02,.01-7.41-.98-2.39-2.84-4.26-5.23-5.25-2.37-.99-4.91-.95-7.14-.11l5.79,2.39c3.64,1.52,5.36,5.69,3.84,9.33-1.51,3.64-5.69,5.36-9.33,3.84Z"
    />
    <path
      d="M71.96,33.85c0-6.32-5.14-11.46-11.46-11.46s-11.46,5.14-11.46,11.46,5.14,11.46,11.46,11.46,11.46-5.14,11.46-11.46Zm-20.05-.02c0-4.75,3.86-8.61,8.61-8.61s8.61,3.85,8.61,8.61-3.85,8.61-8.61,8.61-8.61-3.85-8.61-8.61Z"
    />
  </svg>
`,Ge=(e,t=`account_modal.link_steam`)=>w`
  <button
    @click=${e}
    class="w-full px-6 py-3 text-white bg-[#1b2838] hover:bg-[#2a475e] border border-[#66c0f4]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#66c0f4] transition-colors duration-200 flex items-center justify-center gap-3 shadow-lg"
  >
    ${Z(`w-5 h-5 shrink-0`)}
    <span class="font-bold tracking-wide">${s(t)}</span>
  </button>
`,Ke=[`email_exists`,`deleted`,`error`,`no_account`];function qe(e){let t=typeof e?.login==`string`?e.login:void 0;if(t===void 0)return;let n=new URLSearchParams(window.location.hash.slice(1));n.delete(`login`);let r=n.toString();return history.replaceState(null,``,r?`#${r}`:window.location.pathname+window.location.search),Ke.includes(t)?t:void 0}var Je={email_exists:`account_modal.login_email_exists`,deleted:`account_modal.login_deleted`,error:`account_modal.login_error`,no_account:`account_modal.login_no_account`},Q=null;function Ye(){return Q??=ee(()=>import(`./PrestigeFlow-YNEglHJN.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22]),import.meta.url).catch(e=>{throw Q=null,e}),Q}var Xe=0,$=class extends ge{constructor(){super(),this.routerName=`account`,this.email=``,this.isLoadingUser=!1,this.openCount=0,this.loadPrestigeFlow=Ye,this.progression=null,this.progressionFor=null,this.progressionLoad=0,this.requestedTab=null,this.portalUser=null,this.ffaGlobalPosition=null,this.userMeResponse=null,this.statsTree=null,this.displayClanTag=null,this.gameHistoryCache=null,this.gamesScrollTop=0,this.restoreGamesScrollAfterOpen=!1,this.cardCosmetics=null,this.cardCosmeticsRequested=!1,this.handleTrackRewardsChanged=e=>{this.handleRewardsChanged(e),this.refreshUserMe().then(()=>this.requestUpdate())},this.handleRewardsChanged=e=>{this.userMeResponse&&(this.userMeResponse.player.rewards=e.detail.rewards,e.detail.currency&&(this.userMeResponse.player.currency=e.detail.currency),this.requestUpdate())},this.handleCreatorChanged=e=>{this.userMeResponse&&(this.userMeResponse.player.creator=e.detail.creator,this.prefillCreatorCode=void 0,this.requestUpdate())},this.handlePrestigeRequest=async()=>{if(!this.userMeResponse?.player?.progress)return;try{await this.loadPrestigeFlow()}catch(e){console.warn(`AccountModal: prestige flow failed to load`,e),await E(s(`prestige.load_failed`));return}let e=this.userMeResponse?.player?.progress;e&&this.querySelector(`prestige-flow`)?.open(e)},this.handlePrestiged=e=>{if(!this.userMeResponse)return;let t=this.userMeResponse.player;t.progress=e.detail.progress;let n=new Set((t.rewards??[]).map(e=>e.id)),r=e.detail.rewards.filter(e=>!n.has(e.id));r.length>0&&(t.rewards=[...t.rewards??[],...r]),this.dropProgression(),this.requestUpdate(),this.refreshUserMe()},this.handlePrestigeStale=async()=>{await E(await this.refreshUserMe()===!1?s(`prestige.stale_failed`):s(`prestige.stale`))},this.handleLinkSteam=async()=>{await me()||await E(s(`account_modal.link_steam_failed`))},this.handleLinkApple=async()=>{await Ue()||await E(s(`account_modal.link_apple_error`))},this.handleLinkGoogle=async()=>{await ne()||await E(s(`account_modal.link_google_failed`))},document.addEventListener(se,e=>{we(e).length>0&&this.rereadProgression(),this.requestUpdate()}),document.addEventListener(`userMeResponse`,e=>{this.refreshPortalUser();let t=e;if(t.detail){let e=this.userMeResponse?.player?.publicId;this.userMeResponse=t.detail,this.prefetchPrestigeFlow(),this.userMeResponse?.player?.publicId!==e&&(this.resetPlayerData(),this.requestUpdate())}else this.resetPlayerData(),this.requestUpdate()})}refreshPortalUser(){O.isOnGamePortal()&&O.getUserProfile().then(e=>{this.portalUser=e,this.requestUpdate()})}hasAnyStats(){return this.statsTree?Object.keys(this.statsTree).length>0&&Object.values(this.statsTree).some(e=>e&&Object.keys(e).length>0):!1}renderHeaderSlot(){let e=!!this.userMeResponse?.user,t=this.userMeResponse?.player?.publicId??``;return fe({title:s(`account_modal.title`),onBack:()=>this.close(),ariaLabel:s(`common.back`),rightContent:e&&!this.isLoadingUser&&t&&O.name()!==`poki`?w`
              <copy-button
                class="shrink-0"
                .copyText=${Oe(t)}
                .displayText=${s(`player_profile.share`)}
                .showVisibilityToggle=${!1}
              ></copy-button>
            `:void 0})}isLinkedAccount(){return _e(this.userMeResponse?.user)||!!this.portalUser&&this.userMeResponse!==null}modalConfig(){return this.isLoadingUser||!this.isLinkedAccount()?{}:{tabs:[{key:`account`,label:s(`account_modal.tab_account`)},{key:`stats`,label:s(`account_modal.tab_stats`)},{key:`games`,label:s(`account_modal.tab_games`)},...this.hasProgress()?[{key:`progression`,label:s(`account_modal.tab_progression`)}]:[],{key:`friends`,label:s(`account_modal.tab_friends`)}]}}hasProgress(){let e=this.userMeResponse?.player;return!!e?.publicId&&!!e.progress}renderBody(e){return this.isLoadingUser?this.renderLoadingSpinner(s(`account_modal.fetching_account`)):this.isLinkedAccount()?w`
      <div class="custom-scrollbar mr-1">
        <div class="p-6">${this.renderTab(e)}</div>
      </div>
      <prestige-flow
        .publicId=${this.userMeResponse?.player?.publicId??``}
        @prestiged=${this.handlePrestiged}
        @prestige-stale=${this.handlePrestigeStale}
      ></prestige-flow>
    `:w`<div class="custom-scrollbar mr-1">
        ${O.isOnGamePortal()?this.renderPortalSignIn():this.renderLoginOptions()}
      </div>`}renderTab(e){switch(e){case`stats`:return this.renderStatsTab();case`games`:return this.renderGamesTab();case`progression`:return this.renderProgressionTab();case`friends`:return this.renderFriendsTab();default:return this.renderAccountTab()}}renderEmailField(){return w`
      <input
        type="email"
        .value=${this.email}
        @input=${this.handleEmailInput}
        placeholder=${s(`account_modal.email_placeholder`)}
        class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-malibu-blue/50 focus:border-malibu-blue/50 transition-all font-medium hover:bg-white/10"
      />
      <o-button
        variant="primary"
        width="block"
        size="md"
        translationKey="account_modal.get_magic_link"
        @click=${this.handleSubmit}
      ></o-button>
    `}renderFriendsTab(){return w`<friends-list
      .myPublicId=${this.userMeResponse?.player?.publicId??``}
      @view-profile=${e=>this.openPlayerProfile(e.detail.publicId)}
    ></friends-list>`}openPlayerProfile(e){document.querySelector(`player-profile-modal`)?.openFromAccount(e)}returnToFriends(){this.open({tab:`friends`})}editCard(){window.location.hash=De}renderAccountTab(){return this.portalUser?this.renderPortalAccount(this.portalUser):w`
      <div class="flex flex-col gap-6">
        ${this.renderAccountHeader()}
        <div
          data-account-panels
          class="grid gap-6 md:grid-cols-2 md:items-start"
        >
          <div class="flex flex-col gap-6">
            <div class="bg-white/5 rounded-xl border border-white/10 p-6">
              <div class="flex flex-col items-center gap-4">
                <div
                  class="text-xs text-white/40 uppercase tracking-widest font-bold border-b border-white/5 pb-2 px-8"
                >
                  ${s(`account_modal.connected_as`)}
                </div>
                <div class="flex items-center gap-8 justify-center flex-wrap">
                  <discord-user-header
                    .data=${this.userMeResponse?.user?.discord??null}
                  ></discord-user-header>
                  ${this.userMeResponse?.user?.steam?w`<steam-user-header
                          .data=${this.userMeResponse.user.steam}
                        ></steam-user-header>`:null}
                  ${this.renderLoggedInAs()}
                </div>
              </div>
            </div>
            ${this.renderRewardsPanel()} ${this.renderDesktopLinkGateAction()}
          </div>
          ${this.renderCreatorCodePanel()}
        </div>
      </div>
    `}headerCosmetics(){return this.cardCosmeticsRequested||(this.cardCosmeticsRequested=!0,o().then(e=>{this.cardCosmetics=e,this.requestUpdate()}).catch(()=>{})),this.cardCosmetics}renderAccountHeader(){let e=this.userMeResponse?.player;if(!e||!ke(e.flares??[]))return w`<div class="flex flex-col gap-1.5">
        ${this.renderProfileCard(`compact`)}
        <button
          type="button"
          data-account-get-card
          class="self-end text-xs font-bold text-sky-300 hover:underline"
          @click=${()=>this.editCard()}
        >
          ${s(`account_modal.get_card_background`)}
        </button>
      </div>`;let t=e.progress&&e.publicId?c(e.publicId,e.progress):null,n=t?.progress??e.progress,r=this.headerCosmetics(),o=e.card??{trackers:[]},l={...o,background:be(o.background,e.flares??[],e=>r?.cardBackgrounds?.[e]!==void 0)},u=Me({username:e.username??e.publicId??``,clanTag:this.displayClanTag,badge:n?{level:n.level,prestige:n.prestige,legend:n.legend}:null,card:l},r),d=(n?.canPrestige===!0&&!t?.provisional?w`<button
            type="button"
            data-account-prestige
            class="self-end rounded-xl border border-yellow-300/70 bg-gradient-to-b from-yellow-300 to-amber-500 px-6 py-2.5 text-sm font-black uppercase tracking-widest text-zinc-900 transition-transform hover:-translate-y-0.5"
            @click=${this.handlePrestigeRequest}
          >
            ${s(`prestige.button`)}
          </button>`:null)??(n?.xpInLevel!==void 0&&n.xpForNext!==void 0?w`<div class="flex items-center gap-3 text-xs font-bold">
            <span class="shrink-0 uppercase text-white/60"
              >${s(`progression.level`,{level:n.level})}</span
            >
            ${Ne(n.legend?1:pe(n.xpInLevel,n.xpForNext),!0)}
            <span class="shrink-0 tabular-nums text-white/60"
              >${i(n.xpInLevel,n.xpForNext)}</span
            >
          </div>`:a),f=t?.provisional?w`<div
          data-account-provisional
          class="text-xs font-semibold text-amber-200/80"
        >
          ${s(`progression.provisional_label`)}
        </div>`:a;return w`<div data-account-card-header class="flex flex-col gap-2">
      <button
        type="button"
        data-account-edit-card
        class="self-end text-xs font-bold text-sky-300 hover:underline"
        @click=${()=>this.editCard()}
      >
        ${s(`account_modal.edit_card`)}
      </button>
      <player-card size="account" animated .view=${u}></player-card>
      ${d} ${f}
    </div>`}renderDesktopLinkGateAction(){return l()===null?a:w`
      <o-button
        variant="secondary"
        width="block"
        size="md"
        translationKey="account_modal.link_existing_account"
        @click=${this.handleShowLinkGate}
      ></o-button>
    `}handleShowLinkGate(){l()?.showLinkGate().catch(e=>{console.error(`AccountModal: showLinkGate failed`,e)})}renderPortalAccount(e){return w`
      <div class="flex flex-col gap-6">
        ${this.renderProfileCard(`compact`)}
        <div class="bg-white/5 rounded-xl border border-white/10 p-6">
          <div class="flex flex-col items-center gap-4">
            <div
              class="text-xs text-white/40 uppercase tracking-widest font-bold border-b border-white/5 pb-2 px-8"
            >
              ${s(`account_modal.connected_as`)}
            </div>
            <div class="flex flex-col items-center gap-3">
              ${e.profilePictureUrl===null?a:w`<img
                      src=${e.profilePictureUrl}
                      alt=${e.username}
                      class="w-16 h-16 rounded-full object-cover"
                      referrerpolicy="no-referrer"
                    />`}
              <div class="text-white text-lg font-medium">${e.username}</div>
              ${this.renderCurrency()}
            </div>
          </div>
        </div>
        ${this.renderRewardsPanel()}
      </div>
    `}renderPortalSignIn(){return w`
      <div class="flex items-center justify-center p-6 min-h-full">
        <div
          class="w-full max-w-md bg-white/5 rounded-2xl border border-white/10 p-8 text-center"
        >
          <p class="text-white/50 text-sm font-medium mb-6">
            ${s(`account_modal.sign_in_desc`)}
          </p>
          <o-button
            variant="primary"
            width="block"
            size="md"
            translationKey=${O.name()===`viverse`?`account_modal.sign_in_viverse`:`main.sign_in`}
            @click=${this.handlePortalSignIn}
          ></o-button>
        </div>
      </div>
    `}renderStatsTab(){return w`
      ${this.renderProfileCard(`full`)}
      ${this.hasAnyStats()?w`<player-stats-tree-view
              .statsTree=${this.statsTree}
            ></player-stats-tree-view>`:this.renderEmptyState(`📊`,s(`account_modal.no_stats`))}
    `}renderGamesTab(){let e=this.userMeResponse?.player?.publicId??``;return e?w`
      <player-game-history-view
        .publicId=${e}
        .cachedState=${this.gameHistoryCache?.publicId===e?this.gameHistoryCache:null}
        @history-updated=${e=>{this.gameHistoryCache=e.detail}}
        @view-stats=${e=>this.openGameStats(e.detail.gameId)}
        @view-game=${e=>void this.viewGame(e.detail.gameId)}
      ></player-game-history-view>
    `:this.renderEmptyState(`🎮`,s(`account_modal.no_games`))}renderProgressionTab(){let e=this.userMeResponse?.player?.publicId;if(!e||!this.hasProgress())return this.renderAccountTab();if(this.progression===null)return this.renderLoadingSpinner(s(`common.loading`));let t=c(e,this.progression);return w`<profile-progression
      .progress=${t.progress}
      .confirmedLevel=${t.confirmedLevel}
      .provisional=${t.provisional}
      .publicId=${e}
      .popKey=${`account-${this.openCount}`}
      @rewards-changed=${this.handleTrackRewardsChanged}
    ></profile-progression>`}updated(e){super.updated(e),this.ensureProgression()}ensureProgression(){if(this.activeTab!==`progression`||this.isLoadingUser||!this.isOpen()||!this.hasProgress())return;let e=this.userMeResponse.player.publicId;if(this.progressionFor===e)return;this.progressionFor=e,this.progression=null;let t=++this.progressionLoad;F(e).then(e=>{t===this.progressionLoad&&(this.progression=e??this.userMeResponse?.player?.progress??null)})}dropProgression(){this.progressionLoad++,this.progressionFor=null,this.progression=null}rereadProgression(){let e=this.progressionFor;if(e===null||this.progression===null||!this.isConnected||!this.isOpen())return;let t=++this.progressionLoad;F(e).then(e=>{t!==this.progressionLoad||e===null||(this.progression=e)})}renderEmptyState(e,t){return w`
      <div
        class="bg-white/5 rounded-xl border border-white/10 p-12 flex flex-col items-center justify-center text-center"
      >
        <div class="text-4xl mb-3">${e}</div>
        <p class="text-white/60 text-sm">${t}</p>
      </div>
    `}renderRewardsPanel(){let e=this.userMeResponse?.player?.rewards??[];return e.length===0?``:w`<rewards-panel
      .rewards=${e}
      .signedIn=${Ae(this.userMeResponse??!1)||this.portalUser!==null}
      @rewards-changed=${this.handleRewardsChanged}
    ></rewards-panel>`}renderCreatorCodePanel(){return w`<creator-code-panel
      .creator=${this.userMeResponse?.player?.creator}
      .prefillCode=${this.prefillCreatorCode}
      @creator-changed=${this.handleCreatorChanged}
    ></creator-code-panel>`}renderProfileCard(e){let t=this.userMeResponse?.player,n=P(t?.leaderboard?.ffa),r=n?.kind===`rated`?{...n,globalPosition:this.ffaGlobalPosition}:n;if(t?.publicId&&!t.progress)return e===`full`?w`${r===null?a:w`<ffa-rating-summary
              class="mb-4 block"
              .rating=${r}
            ></ffa-rating-summary>`}
      ${Ie(t.seasonResults??[],`mb-4`)}`:a;if(!t?.publicId||!t.progress)return a;let i=c(t.publicId,t.progress);return w`<profile-card
      class=${e===`full`?`mb-4 block`:`block`}
      .variant=${e}
      .username=${t.username??t.publicId}
      .clanTag=${this.displayClanTag}
      .progress=${i.progress}
      .provisional=${i.provisional}
      .ffaRating=${r}
      .seasonResults=${t?.seasonResults??[]}
      .openKey=${`account-${this.openCount}`}
      prestigeable
      @prestige-request=${this.handlePrestigeRequest}
    ></profile-card>`}prefetchPrestigeFlow(){this.userMeResponse?.player?.progress?.canPrestige&&this.loadPrestigeFlow().catch(e=>console.warn(`AccountModal: prestige flow failed to load`,e))}async refreshUserMe(){N();let e=await C();return e===!1?!1:(document.dispatchEvent(new CustomEvent(`userMeResponse`,{detail:e,bubbles:!0,cancelable:!0})),e)}confirmBeforeClose(){return this.querySelector(`prestige-flow`)?.isOpen?!1:super.confirmBeforeClose()}renderCurrency(){let e=this.userMeResponse?.player?.currency;return e?w`
      <currency-display
        .hard=${e.hard}
        .soft=${e.soft}
      ></currency-display>
    `:w``}renderLoggedInAs(){let e=this.userMeResponse?.user;return e?.discord?w`
        <div class="flex flex-col items-center gap-3 w-full">
          ${this.renderCurrency()} ${this.renderGoogleLink()}
          ${this.renderAppleLink()} ${this.renderSteamLink()}
        </div>
      `:e?.google?w`
        <div class="flex flex-col items-center gap-3 w-full">
          <div class="text-white text-lg font-medium">
            ${s(`account_modal.linked_account`,{account_name:e.google.email})}
          </div>
          ${this.renderCurrency()} ${this.renderAppleLink()}
          ${this.renderSteamLink()}
        </div>
      `:e?.email?w`
        <div class="flex flex-col items-center gap-3 w-full">
          <div class="text-white text-lg font-medium">
            ${s(`account_modal.linked_account`,{account_name:e.email})}
          </div>
          ${this.renderCurrency()} ${this.renderGoogleLink()}
          ${this.renderAppleLink()} ${this.renderSteamLink()}
        </div>
      `:e?.apple?w`
        <div class="flex flex-col items-center gap-3 w-full">
          <div class="text-white text-lg font-medium">
            ${s(`account_modal.signed_in_with_apple`)}
          </div>
          ${this.renderCurrency()} ${this.renderGoogleLink()}
          ${this.renderSteamLink()}
        </div>
      `:e?.steam?w`
        <div class="flex flex-col items-center gap-3 w-full">
          ${this.renderCurrency()}
        </div>
      `:w``}renderGoogleLink(){let e=this.userMeResponse?.user?.google;if(e){let t=e.email?s(`account_modal.linked_to_google_email`,{email:e.email}):s(`account_modal.linked_to_google`);return w`
        <div class="flex items-center gap-2 text-white/70 text-sm">
          <img
            src=${A(`images/GoogleLogo.svg`)}
            alt=${s(`account_modal.google_alt`)}
            class="w-4 h-4"
          />
          <span>${t}</span>
        </div>
      `}return this.renderLinkGoogleButton()}renderLinkGoogleButton(){return this.userMeResponse?.user?.google?w``:Pe(this.handleLinkGoogle,y()?`account_modal.link_google_on_web`:`account_modal.link_google`)}renderAppleLink(){return this.userMeResponse?.user?.apple?w`
        <div class="flex items-center gap-2 text-white/70 text-sm">
          ${Y(`w-4 h-4`)}
          <span>${s(`account_modal.linked_to_apple`)}</span>
        </div>
      `:V()?X(this.handleLinkApple,`account_modal.link_apple`):w``}renderSteamLink(){return y()?w``:this.userMeResponse?.user?.steam?w`
        <div class="flex flex-col items-center gap-1">
          <div class="flex items-center gap-2 text-white/70 text-sm">
            ${Z(`w-4 h-4 shrink-0`)}
            <span>${s(`account_modal.linked_to_steam`)}</span>
          </div>
          <span class="text-white/40 text-xs text-center">
            ${s(`account_modal.link_steam_permanent`)}
          </span>
        </div>
      `:w`
      <div class="w-full flex flex-col gap-1">
        ${Ge(this.handleLinkSteam)}
        <span class="text-white/40 text-xs text-center">
          ${s(`account_modal.link_steam_permanent`)}
        </span>
      </div>
    `}async viewGame(t){this.close();let n=encodeURIComponent(t),i=e(r.gamePath(t));history.pushState({join:t},``,i),window.dispatchEvent(new CustomEvent(`join-changed`,{detail:{gameId:n}}))}openGameStats(e){this.gamesScrollTop=this.modalEl?.getScrollTop()??0,document.querySelector(`game-stats-modal`)?.openFromAccount(e)}returnToGames(){this.restoreGamesScrollAfterOpen=!0,this.open({tab:`games`})}async restoreGamesScroll(){await this.updateComplete,await this.modalEl?.updateComplete,await this.querySelector(`player-game-history-view`)?.updateComplete,this.modalEl?.setScrollTop(this.gamesScrollTop)}finishLoadingUser(e){if(e!==this.openCount)return;this.isLoadingUser=!1,this.requestUpdate();let t=this.requestedTab;this.requestedTab=null,t!==null&&this.isOpen()&&this.setActiveTab(t),this.restoreGamesScrollAfterOpen&&(this.restoreGamesScrollAfterOpen=!1,this.restoreGamesScroll())}resetPlayerData(){this.statsTree=null,this.displayClanTag=null,this.dropProgression(),this.gameHistoryCache=null,this.gamesScrollTop=0,this.restoreGamesScrollAfterOpen=!1}renderLoginError(){return this.loginError===void 0?w``:w`
      <div
        class="mb-6 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4"
      >
        <span class="text-red-400 text-lg leading-none" aria-hidden="true">
          &#9888;
        </span>
        <p class="flex-1 text-sm text-red-200">
          ${s(Je[this.loginError])}
        </p>
        <button
          class="text-red-200/60 hover:text-red-200 text-lg leading-none"
          aria-label=${s(`common.close`)}
          @click=${()=>this.loginError=void 0}
        >
          &times;
        </button>
      </div>
    `}renderLoginOptions(){let e=y();return w`
      <div class="flex items-center justify-center p-6 min-h-full">
        <div
          class="w-full max-w-md bg-white/5 rounded-2xl border border-white/10 p-8"
        >
          <div class="text-center mb-8">
            <div
              class="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/10 shadow-inner"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="w-8 h-8 text-blue-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                <polyline points="10 17 15 12 10 7"></polyline>
                <line x1="15" y1="12" x2="3" y2="12"></line>
              </svg>
            </div>
            <p class="text-white/50 text-sm font-medium">
              ${s(`account_modal.sign_in_desc`)}
            </p>
            ${e?w`<p class="text-white/40 text-xs">
                    ${s(`account_modal.desktop_sign_in_desc`)}
                  </p>`:a}
            ${this.renderCurrency()}
          </div>

          ${this.renderLoginError()}

          <div class="space-y-6">
            <!-- Discord Login Button -->
            <button
              @click="${this.handleDiscordLogin}"
              class="w-full px-6 py-4 text-white bg-[#5865F2] hover:bg-[#4752C4] border border-transparent rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#5865F2] transition-colors duration-200 flex items-center justify-center gap-3 group relative overflow-hidden shadow-lg hover:shadow-[#5865F2]/20"
            >
              <img
                src=${A(`images/DiscordLogo.svg`)}
                alt="Discord"
                class="w-6 h-6 relative z-10"
              />
              <span class="font-bold relative z-10 tracking-wide"
                >${e?s(`account_modal.desktop_login_discord`):s(`main.login_discord`)||s(`account_modal.link_discord`)}</span
              >
            </button>

            <!-- Google Login Button (Google brand guidelines: white surface,
                 dark text, the multicolor "G" mark) -->
            <button
              @click="${this.handleGoogleLogin}"
              class="w-full px-6 py-4 text-[#1f1f1f] bg-white hover:bg-[#f7f8f8] border border-[#dadce0] rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4285F4] transition-colors duration-200 flex items-center justify-center gap-3 group relative overflow-hidden shadow-lg"
            >
              <img
                src=${A(`images/GoogleLogo.svg`)}
                alt=${s(`account_modal.google_alt`)}
                class="w-6 h-6 relative z-10"
              />
              <span class="font-bold relative z-10 tracking-wide"
                >${s(e?`account_modal.desktop_login_google`:`main.login_google`)}</span
              >
            </button>

            <!-- Sign in with Apple: on the website and in the iOS app only
                 (appleSignInAvailable). -->
            ${V()?X(this.handleAppleLogin,`main.login_apple`,`large`):a}

            <!-- Sign in through Steam. Hidden inside the desktop shell: the
                 player is already signed in there through the native Steam
                 ticket, so the button would be a no-op that looks like an
                 option. -->
            ${e?a:w`<button
                    @click="${this.handleSteamLogin}"
                    class="w-full px-6 py-4 text-white bg-[#1b2838] hover:bg-[#2a475e] border border-[#66c0f4]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#66c0f4] transition-colors duration-200 flex items-center justify-center gap-3 shadow-lg"
                  >
                    ${Z(`w-6 h-6 shrink-0`)}
                    <span class="font-bold tracking-wide"
                      >${s(`main.login_steam`)}</span
                    >
                  </button>`}

            <!-- Divider -->
            <div class="flex items-center gap-4 py-2">
              <div class="h-px bg-white/10 flex-1"></div>
              <span
                class="text-[10px] uppercase tracking-widest text-white/30 font-bold"
              >
                ${s(`account_modal.or`)}
              </span>
              <div class="h-px bg-white/10 flex-1"></div>
            </div>

            <!-- Email Recovery -->
            <div class="space-y-3">${this.renderEmailField()}</div>
          </div>

          <!-- Not on Steam: the Steam ticket re-creates the session on reload. -->
          ${Ee.isOnSteam()?a:w`<div
                  class="mt-8 text-center border-t border-white/10 pt-6"
                >
                  <button
                    @click="${this.handleLogout}"
                    class="text-[10px] font-bold text-white/20 hover:text-red-400 transition-colors uppercase tracking-widest pb-0.5"
                  >
                    ${s(`account_modal.clear_session`)}
                  </button>
                </div>`}
        </div>
      </div>
    `}handleEmailInput(e){let t=e.target;this.email=t.value}async handleSubmit(){if(!this.email){await E(s(`account_modal.enter_email_address`));return}await E(await ae(this.email)?s(`account_modal.recovery_email_sent`,{email:this.email}):s(`account_modal.failed_to_send_recovery_email`))}async handlePortalSignIn(){await O.showAuthPrompt();let e=await O.getUserProfile();if(!e)return;N(),await he();let t=await C();t&&(this.userMeResponse=t,this.prefetchPrestigeFlow()),this.portalUser=e,this.requestUpdate()}handleDiscordLogin(){oe()}handleGoogleLogin(){le()}handleSteamLogin(){ye()}handleAppleLogin(){He()}consumeCreatorCodeArg(e){let t=typeof e?.creatorCode==`string`?e.creatorCode:void 0;if(!t)return;let n=new URLSearchParams(window.location.hash.slice(1));n.delete(`creatorCode`);let r=n.toString();return history.replaceState(null,``,r?`#${r}`:window.location.pathname+window.location.search),t}onOpen(e){let t=this.openCount=++Xe;this.dropProgression(),this.cardCosmetics===null&&(this.cardCosmeticsRequested=!1),this.isLoadingUser=!0,this.requestedTab=typeof e?.tab==`string`?e.tab:null,Fe(e),this.loginError=qe(e),this.prefillCreatorCode=this.consumeCreatorCodeArg(e),this.refreshPortalUser(),C().then(e=>{e&&(this.userMeResponse=e,this.prefetchPrestigeFlow(),this.userMeResponse?.player?.publicId&&(this.loadPlayerProfile(this.userMeResponse.player.publicId),this.loadFfaGlobalPosition(this.userMeResponse))),this.finishLoadingUser(t)}).catch(e=>{console.warn(`Failed to fetch user info in AccountModal.open():`,e),this.finishLoadingUser(t)}),this.requestUpdate()}async loadFfaGlobalPosition(e){if(this.ffaGlobalPosition=null,P(e.player.leaderboard?.ffa)?.kind!==`rated`)return;let t=await ce();this.userMeResponse?.player?.publicId===e.player.publicId&&(this.ffaGlobalPosition=t?.globalPosition??null)}onClose(){this.dispatchEvent(new CustomEvent(`close`,{bubbles:!0,composed:!0}))}async handleLogout(){await de(),this.close(),window.location.reload()}async loadPlayerProfile(e){try{let t=await ie(e);if(!t){this.requestUpdate();return}this.statsTree=t.stats,this.displayClanTag=t.displayClanTag??null,this.requestUpdate()}catch(e){console.warn(`Failed to load player data:`,e),this.requestUpdate()}}};g([f()],$.prototype,`email`,void 0),g([f()],$.prototype,`isLoadingUser`,void 0),g([f()],$.prototype,`progression`,void 0),g([f()],$.prototype,`portalUser`,void 0),g([f()],$.prototype,`loginError`,void 0),g([f()],$.prototype,`prefillCreatorCode`,void 0),g([f()],$.prototype,`ffaGlobalPosition`,void 0),g([f()],$.prototype,`userMeResponse`,void 0),$=g([_(`account-modal`)],$);export{$ as AccountModal};