import{As as e,Ba as t,Eu as n,Hr as r,Il as i,Ir as a,Lr as o,Lu as s,Ms as c,Mu as ee,Ol as l,Rl as te,Rr as ne,Ss as u,Ur as re,Vl as d,Vr as ie,Wl as f,Xc as ae,Xn as oe,Zn as se,_l as ce,_r as p,al as le,br as m,gr as ue,gu as h,js as de,ll as fe,oo as g,qc as _,tr as pe,vr as me,vu as he,wr as ge,xr as _e,zr as ve}from"./index-DAMi61lW.js";import{t as ye}from"./StyledSelect-DYbm6pun.js";import{t as be}from"./repeat-BTJQ2mva.js";var xe=[`ffa`,`teams`,`hvn`],v=[`public`,`hosted`],y=[h,ee,n],b=[`2`,`3`,`4`,`5`,`6`,`7`,`8`],Se=[...y,...b],Ce=s.map(e=>e.type),x={modes:[],sources:[],maps:[],teamConfigs:[],hideEmpty:!1,minJoined:null,maxJoined:null,minCapacity:null,maxCapacity:null,minTeamSize:null,maxTeamSize:null},we={[h]:2,[ee]:3,[n]:4};function Te(e){let t=e.gameConfig,n=t?.maxPlayers??null,r=t?.playerTeams,i=e.publicGameType===`hosted`?`hosted`:`public`,a=e.numClients??0;if(t?.gameMode!==he.Team)return{mode:`ffa`,source:i,joined:a,capacity:n,teamConfig:null,teamCount:null,teamSize:null};if(r===`Humans Vs Nations`)return{mode:`hvn`,source:i,joined:a,capacity:n,teamConfig:null,teamCount:null,teamSize:null};let o=null,s=null,c=null;if(typeof r==`number`)o=String(r),s=r,c=n!==null&&r>0?Math.floor(n/r):null;else if(typeof r==`string`){let e=we[r];e!==void 0&&(o=r,c=e,s=n===null?null:Math.floor(n/e))}return{mode:`teams`,source:i,joined:a,capacity:n,teamConfig:o,teamCount:s,teamSize:c}}function S(e){return e?Object.values(e).flat().filter(e=>e!==void 0):[]}function C(e,t,n){return t===null&&n===null?!0:!(e===null||t!==null&&e<t||n!==null&&e>n)}function Ee(e,t){let n=Te(e);return!(t.modes.length>0&&!t.modes.includes(n.mode)||t.sources.length>0&&!t.sources.includes(n.source)||t.maps.length>0&&!t.maps.includes(e.gameConfig?.gameMap??``)||t.teamConfigs.length>0&&(n.teamConfig===null||!t.teamConfigs.includes(n.teamConfig))||t.hideEmpty&&n.joined===0||!C(n.joined,t.minJoined,t.maxJoined)||!C(n.capacity,t.minCapacity,t.maxCapacity)||!C(n.teamSize,t.minTeamSize,t.maxTeamSize))}function De(e,t){return e.startsAt===void 0&&t.startsAt===void 0?0:e.startsAt===void 0?1:t.startsAt===void 0?-1:e.startsAt-t.startsAt}function Oe(e,t){return e.filter(e=>Ee(e,t)).sort(De)}function w(e){let t=u.currentPlayerId();return t===null?e:`${e}:${t}`}function T(){if(u.currentPlayerId()===null)return;let e=w(E);if(localStorage.getItem(e)!==null)return;let t=localStorage.getItem(E);if(t===null)return;let n=localStorage.getItem(D),r=w(D);try{localStorage.setItem(e,t),n!==null&&localStorage.setItem(r,n)}catch(t){throw localStorage.removeItem(e),n!==null&&localStorage.removeItem(r),t}localStorage.removeItem(E),n!==null&&localStorage.removeItem(D)}var E=`detailed-view-filter-profiles`,D=`detailed-view-default-filter-profile`,ke=32;function O(e,t){return Array.isArray(e)?[...new Set(e.filter(e=>typeof e==`string`))].filter(e=>t.includes(e)).sort((e,n)=>t.indexOf(e)-t.indexOf(n)):[]}function k(e){if(typeof e!=`number`||!Number.isFinite(e))return null;let t=Math.floor(e);return t<0?null:t}function A(e){if(typeof e!=`object`||!e)return{...x};let t=e;return{modes:O(t.modes,xe),sources:O(t.sources,v),maps:O(t.maps,Ce),teamConfigs:O(t.teamConfigs,Se),hideEmpty:t.hideEmpty===!0,minJoined:k(t.minJoined),maxJoined:k(t.maxJoined),minCapacity:k(t.minCapacity),maxCapacity:k(t.maxCapacity),minTeamSize:k(t.minTeamSize),maxTeamSize:k(t.maxTeamSize)}}function j(){return Object.create(null)}function M(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function N(){let e;try{T();let t=localStorage.getItem(w(E));if(t===null)return j();e=JSON.parse(t)}catch(e){return console.warn(`Failed to read saved lobby filter profiles`,e),j()}if(typeof e!=`object`||!e||Array.isArray(e))return j();let t=j();for(let[n,r]of Object.entries(e))t[n]=A(r);return t}function P(e){try{localStorage.setItem(w(E),JSON.stringify(e))}catch(e){console.warn(`Failed to save lobby filter profiles`,e)}}function Ae(e,t){let n=e.trim().slice(0,ke),r=N();return n===``||!M(r,n)&&Object.keys(r).length>=20?r:(r[n]=A(t),P(r),r)}function je(e){let t=N();return M(t,e)?(delete t[e],P(t),F()===e&&L(``),t):t}function F(){try{return T(),localStorage.getItem(w(`detailed-view-default-filter-profile`))??``}catch(e){return console.warn(`Failed to read default lobby filter profile`,e),``}}function I(e){let t=F();return M(e,t)?t:``}function L(e){try{e===``?localStorage.removeItem(w(D)):localStorage.setItem(w(D),e)}catch(e){console.warn(`Failed to save default lobby filter profile`,e)}}var R=[`ffa`,`team`,`special`],z=12,B=`all`,V=`h-40`,Me=160,H=20,U=`px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider border transition-colors`,W=`bg-malibu-blue text-white border-malibu-blue`,G=`bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white`,K=`block text-sm font-bold uppercase tracking-widest text-white`,q=`block text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1.5`,J=`px-2 py-1.5 rounded-lg bg-black/30 border border-white/10 text-white text-xs focus:outline-none focus:border-malibu-blue`,Y=`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white transition-colors`,X=class extends se{constructor(){super(),this.routerName=`detailed-view`,this.lobbies=null,this.filters={...x},this.showFilters=!1,this.mapQuery=``,this.profiles={},this.selectedProfile=``,this.defaultProfile=``,this.profileName=``,this.desktopUpdateState=null,this.viewerTrusted=!1,this.viewerSignedIn=!1,this.showTrustRequired=!1,this.desktopSessionState=null,this.serverTimeOffset=0,this.countdownTimer=null,this.lobbySocket=new ge(e=>{this.lobbies=e,this.serverTimeOffset=ae(e.serverTime);for(let t of S(e.games))ve.ensure(t.gameConfig?.gameMap,()=>this.requestUpdate())}),this.appliedForAccount=void 0,this.onDesktopUpdateState=e=>{this.desktopUpdateState=e.detail},this.onUserMe=e=>{this.applyUserMe(e.detail)},this.onDesktopSessionState=e=>{this.desktopSessionState=e.detail},this.slotTops=new Map,this.id=`page-detailed-view`,this.activeTab=B}modalConfig(){return{tabs:[...R.map(e=>({key:e,label:l(`detailed_view.pane_${e}`)})),{key:B,label:l(`detailed_view.tab_all`)}]}}loadAccountProfiles(){this.profiles=N(),this.defaultProfile=I(this.profiles);let e=u.currentPlayerId();this.appliedForAccount!==e&&(this.appliedForAccount=e,this.filters={...x},this.selectedProfile=``,this.profileName=``,this.applyProfile(this.defaultProfile))}onOpen(){this.loadAccountProfiles(),this.lobbySocket.start(),this.countdownTimer??=window.setInterval(()=>this.requestUpdate(),1e3)}onClose(){this.lobbySocket.stop(),this.lobbies=null,this.countdownTimer!==null&&(clearInterval(this.countdownTimer),this.countdownTimer=null)}connectedCallback(){super.connectedCallback(),document.addEventListener(`desktop-update-state`,this.onDesktopUpdateState),document.addEventListener(`userMeResponse`,this.onUserMe);let n=me();n!==null&&this.applyUserMe(n.response),de()&&(this.desktopUpdateState=e()),c()&&(this.desktopSessionState=t()),document.addEventListener(`desktop-session-state`,this.onDesktopSessionState)}disconnectedCallback(){document.removeEventListener(`desktop-update-state`,this.onDesktopUpdateState),document.removeEventListener(`userMeResponse`,this.onUserMe),document.removeEventListener(`desktop-session-state`,this.onDesktopSessionState),this.onClose(),super.disconnectedCallback()}applyUserMe(e){this.viewerSignedIn=r(e),this.viewerTrusted=re(e),this.loadAccountProfiles(),g.isOnGamePortal()&&g.getUserProfile().then(e=>{e!==null&&(this.viewerSignedIn=!0)})}slotElements(){return Array.from(this.querySelectorAll(`[data-lobby-slot]`))}willUpdate(e){super.willUpdate(e),this.slotTops=new Map(this.slotElements().map(e=>[e.dataset.lobbySlot??``,e.getBoundingClientRect().top]))}updated(){if(!pe())for(let e of this.slotElements()){let t=this.slotTops.get(e.dataset.lobbySlot??``);if(t===void 0)continue;let n=t-e.getBoundingClientRect().top;Math.abs(n)<1||(e.style.transition=`none`,e.style.transform=`translateY(${n}px)`,requestAnimationFrame(()=>{e.style.transition=`transform ${Me}ms ease-out`,e.style.transform=``}))}}createRenderRoot(){return this}renderHeaderSlot(){let e=this.activeFilterCount();return oe({title:l(`detailed_view.title`),onBack:()=>this.close(),ariaLabel:l(`common.back`),rightContent:f`<o-button
        variant=${this.showFilters?`primary`:`secondary`}
        size="sm"
        title=${e>0?l(`detailed_view.filters_with_count`,{count:e}):l(`detailed_view.filters`)}
        @click=${()=>this.showFilters=!this.showFilters}
      ></o-button>`})}renderBody(e){if(this.lobbies===null)return this.renderLoadingSpinner();let t=S(this.lobbies.games),n=Oe(t,this.filters),r=(e,t)=>e.filter(e=>e.publicGameType===t);return f`
      <div class="custom-scrollbar p-4 lg:p-6 flex flex-col gap-4">
        ${this.showTrustRequired?ie(this.viewerSignedIn,()=>this.showTrustRequired=!1):d}
        ${this.showFilters?this.renderFilterPanel():d}
        ${n.length===0?f`<p class="py-12 text-center text-sm text-white/50">
                ${l(`detailed_view.no_lobbies`)}
              </p>`:e===B?f`
                  <!-- One pane per scheduled bucket, cards stacked within it. -->
                  <div
                    class="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start"
                  >
                    ${R.map(e=>this.renderPane(l(`detailed_view.pane_${e}`),r(n,e),r(t,e).length))}
                  </div>
                  ${this.renderHostedPane(r(n,`hosted`))}
                `:this.renderTypeTab(r(n,e),r(t,e).length)}
      </div>
    `}renderTypeTab(e,t){let n=Math.max(0,z-t);return e.length===0&&n===0?f`<p class="py-12 text-center text-sm text-white/50">
        ${l(`detailed_view.pane_empty`)}
      </p>`:f`
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        ${this.renderSlots(e,n)}
      </div>
    `}paneHeading(e,t){return l(`detailed_view.pane_heading`,{name:e,count:t})}renderPane(e,t,n){let r=Math.max(0,z-n);return f`
      <section class="flex flex-col gap-2 min-w-0">
        <h3 class="${K}">
          ${this.paneHeading(e,t.length)}
        </h3>
        <div class="flex flex-col gap-4">
          ${t.length===0&&r===0?f`<p
                  class="py-6 text-center text-xs text-white/30 rounded-xl border border-dashed border-white/10"
                >
                  ${l(`detailed_view.pane_empty`)}
                </p>`:d}
          ${this.renderSlots(t,r)}
        </div>
      </section>
    `}renderSlots(e,t){return f`
      ${be(e,e=>e.gameID,e=>f`<div class="${V}" data-lobby-slot=${e.gameID}>
            ${this.renderCard(e)}
          </div>`)}
      ${Array.from({length:t},()=>this.renderSpawningSlot())}
    `}renderSpawningSlot(){return f`
      <div
        class="${V} flex flex-col items-center justify-center gap-3 rounded-2xl bg-surface border border-white/10"
      >
        <span
          class="w-8 h-8 border-[3px] border-blue-500/30 border-t-blue-500 rounded-full animate-spin"
        ></span>
        <span class="text-xs uppercase tracking-widest text-white/50">
          ${l(`detailed_view.spawning`)}
        </span>
      </div>
    `}renderHostedPane(e){return e.length===0?d:f`
      <section class="flex flex-col gap-2">
        <h3 class="${K}">
          ${this.paneHeading(l(`detailed_view.pane_hosted`),e.length)}
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          ${this.renderSlots(e,0)}
        </div>
      </section>
    `}renderCard(e){let t=e.gameConfig;if(!t)return d;let n=e.startsAt??e.autoStartAt;return ne({lobby:e,subtitle:le(t),timeDisplay:this.timeDisplay(e,n),timeDisplayUppercase:n===void 0,heightClass:`h-full`,blocked:p(this.desktopUpdateState,this.desktopSessionState),viewerTrusted:this.viewerTrusted,onClick:()=>this.join(e),scenario:e.scenario&&{name:m(e.scenario.id,()=>this.requestUpdate())??l(`scenario_picker.lobby_label`),thumbnailUrl:_e(e.scenario.id,e.scenario.version)},customMap:e.gameConfig?.customMap&&{name:m(e.gameConfig.customMap.id,()=>this.requestUpdate())??l(`custom_maps.lobby_label`),thumbnailUrl:_e(e.gameConfig.customMap.id,e.gameConfig.customMap.version)}})}timeDisplay(e,t){if(t===void 0)return e.publicGameType===`hosted`?l(`public_lobby.waiting_for_players`):l(`detailed_view.queue_position`,{position:((this.lobbies?.games[e.publicGameType]?.filter(e=>e.startsAt===void 0))?.findIndex(t=>t.gameID===e.gameID)??-1)+1});let n=fe(t,this.serverTimeOffset);return n>0?ce(n):l(`public_lobby.starting_game`)}renderFilterPanel(){return f`
      <div
        class="flex flex-col gap-4 p-4 rounded-2xl bg-black/20 border border-white/10"
      >
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderChipGroup(l(`detailed_view.mode`),xe.map(e=>({value:e,label:l(`detailed_view.mode_${e}`),active:this.filters.modes.includes(e)})),e=>this.patchFilters({modes:Z(this.filters.modes,e)}))}
          ${this.renderChipGroup(l(`detailed_view.source`),v.map(e=>({value:e,label:l(`detailed_view.source_${e}`),active:this.filters.sources.includes(e)})),e=>this.patchFilters({sources:Z(this.filters.sources,e)}))}
        </div>

        ${this.renderMapFilter()}

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${this.renderChipGroup(l(`detailed_view.per_team`),y.map(e=>({value:e,label:l(`detailed_view.layout_${e.toLowerCase()}`),active:this.filters.teamConfigs.includes(e)})),e=>this.toggleTeamConfig(e))}
          ${this.renderChipGroup(l(`detailed_view.team_count`),b.map(e=>({value:e,label:e,active:this.filters.teamConfigs.includes(e)})),e=>this.toggleTeamConfig(e))}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          ${this.renderRange(l(`detailed_view.joined_players`),`minJoined`,`maxJoined`)}
          ${this.renderRange(l(`detailed_view.capacity`),`minCapacity`,`maxCapacity`)}
          ${this.renderRange(l(`detailed_view.team_size`),`minTeamSize`,`maxTeamSize`)}
        </div>

        <div class="flex items-center justify-between gap-3 flex-wrap">
          <label
            class="flex items-center gap-2 text-xs text-white/70 cursor-pointer"
          >
            <input
              type="checkbox"
              class="w-4 h-4 accent-malibu-blue"
              .checked=${this.filters.hideEmpty}
              @change=${e=>this.patchFilters({hideEmpty:e.target.checked})}
            />
            ${l(`detailed_view.hide_empty`)}
          </label>
          <button @click=${()=>this.resetFilters()} class="${Y}">
            ${l(`detailed_view.reset`)}
          </button>
        </div>

        ${this.renderProfiles()}
      </div>
    `}renderChipGroup(e,t,n){return f`
      <div>
        <span class="${q}">${e}</span>
        <div class="flex flex-wrap gap-1.5">
          ${t.map(e=>f`<button
                @click=${()=>n(e.value)}
                aria-pressed=${e.active?`true`:`false`}
                class="${U} ${e.active?W:G}"
              >
                ${e.label}
              </button>`)}
        </div>
      </div>
    `}renderMapFilter(){let e=this.filters.maps.map(e=>s.find(t=>t.type===e)).filter(e=>e!==void 0).sort((e,t)=>Q(e).localeCompare(Q(t))),t=this.mapQuery.trim().toLowerCase(),n=t===``?[]:Ne(t),r=l(`detailed_view.maps`);return f`
      <div>
        <span class="${q}">${r}</span>
        <div class="flex flex-col gap-2">
          ${e.length>0?f`<div class="flex flex-wrap gap-1.5">
                  ${e.map(e=>this.renderMapChip(e,!0))}
                </div>`:d}
          <input
            type="text"
            class="${J} w-full sm:w-64"
            placeholder=${l(`map_component.search_maps`)}
            aria-label=${r}
            .value=${this.mapQuery}
            @input=${e=>this.mapQuery=e.target.value}
          />
          ${t===``?d:n.length===0?f`<p class="text-xs text-white/40">
                    ${l(`map_component.no_results`)}
                  </p>`:f`<div class="flex flex-wrap items-center gap-1.5">
                    ${n.slice(0,H).map(e=>this.renderMapChip(e,!1))}
                    ${n.length>H?f`<span class="text-xs text-white/40">
                            ${l(`detailed_view.more_maps`,{count:n.length-H})}
                          </span>`:d}
                  </div>`}
        </div>
      </div>
    `}renderMapChip(e,t){let n=this.filters.maps.includes(e.type);return f`<button
      @click=${()=>this.patchFilters({maps:Z(this.filters.maps,e.type)})}
      aria-pressed=${n?`true`:`false`}
      class="${U} ${n?W:G}"
    >
      ${Q(e)}${t?f`<span class="ml-1.5" aria-hidden="true">×</span>`:d}
    </button>`}renderRange(e,t,n){return f`
      <div>
        <span class="${q}">${e}</span>
        <div class="flex items-center gap-2">
          <input
            type="number"
            min="0"
            class="${J} w-full min-w-0 text-center"
            aria-label="${e} ${l(`detailed_view.min`)}"
            placeholder=${l(`detailed_view.min`)}
            .value=${$(this.filters[t])}
            @change=${e=>this.setBound(t,e)}
          />
          <span class="text-xs text-white/30">–</span>
          <input
            type="number"
            min="0"
            class="${J} w-full min-w-0 text-center"
            aria-label="${e} ${l(`detailed_view.max`)}"
            placeholder=${l(`detailed_view.max`)}
            .value=${$(this.filters[n])}
            @change=${e=>this.setBound(n,e)}
          />
        </div>
      </div>
    `}renderProfiles(){let e=Object.keys(this.profiles).sort((e,t)=>e.localeCompare(t));return f`
      <div class="pt-3 border-t border-white/10">
        <span class="${q}"
          >${l(`detailed_view.profiles`)}</span
        >
        <div class="flex flex-wrap items-center gap-2">
          ${ye({options:[{value:``,label:l(`detailed_view.no_profile`)},...e.map(e=>({value:e,label:e}))],value:this.selectedProfile,onChange:e=>this.applyProfile(e),ariaLabel:l(`detailed_view.profiles`),className:`flex-1 min-w-[8rem]`})}
          <input
            type="text"
            maxlength="32"
            class="${J} flex-1 min-w-[8rem]"
            placeholder=${l(`detailed_view.profile_name`)}
            aria-label=${l(`detailed_view.profile_name`)}
            .value=${this.profileName}
            @input=${e=>this.profileName=e.target.value}
          />
          <button @click=${()=>this.saveProfile()} class="${Y}">
            ${l(`detailed_view.save_profile`)}
          </button>
          <button
            @click=${()=>this.deleteProfile()}
            ?disabled=${this.selectedProfile===``}
            class="${Y} ${this.selectedProfile===``?`opacity-40 cursor-not-allowed`:``}"
          >
            ${l(`detailed_view.delete_profile`)}
          </button>
        </div>
        <span class="${q} mt-3"
          >${l(`detailed_view.default_profile`)}</span
        >
        ${ye({options:[{value:``,label:l(`detailed_view.no_default_profile`)},...e.map(e=>({value:e,label:e}))],value:this.defaultProfile,onChange:e=>this.setDefaultProfile(e),ariaLabel:l(`detailed_view.default_profile`),className:`w-full sm:w-1/2`})}
      </div>
    `}activeFilterCount(){let e=this.filters,t=[e.minJoined,e.maxJoined,e.minCapacity,e.maxCapacity,e.minTeamSize,e.maxTeamSize];return+(e.modes.length>0)+ +(e.sources.length>0)+ +(e.maps.length>0)+ +(e.teamConfigs.length>0)+ +!!e.hideEmpty+t.filter(e=>e!==null).length}toggleTeamConfig(e){this.patchFilters({teamConfigs:Z(this.filters.teamConfigs,e)})}patchFilters(e){this.filters={...this.filters,...e}}setBound(e,t){let n=t.target.value.trim();if(n===``){this.patchFilters({[e]:null});return}let r=Number(n);this.patchFilters({[e]:Number.isFinite(r)&&r>=0?Math.floor(r):null})}resetFilters(){this.filters={...x},this.selectedProfile=``,this.mapQuery=``}applyProfile(e){if(this.selectedProfile=e,e===``)return;let t=M(this.profiles,e)?this.profiles[e]:void 0;t&&(this.filters={...t},this.profileName=e)}saveProfile(){let e=this.profileName.trim();e!==``&&(this.profiles=Ae(e,this.filters),this.selectedProfile=M(this.profiles,e)?e:this.selectedProfile)}deleteProfile(){this.selectedProfile!==``&&(this.profiles=je(this.selectedProfile),this.selectedProfile=``,this.defaultProfile=I(this.profiles))}setDefaultProfile(e){L(e),this.defaultProfile=I(this.profiles)}canPlay(){let e=document.querySelector(`username-input`);return e?e.canPlay():!0}blockedFromLobbyJoin(){return p(this.desktopUpdateState,this.desktopSessionState)?(ue(!1),!0):!1}join(e){if(this.canPlay()&&!this.blockedFromLobbyJoin()){if(!o(e,this.viewerTrusted)){this.showTrustRequired=!0;return}if(this.close(),e.publicGameType===`hosted`){a(`join-lobby-modal`,()=>document.querySelector(`join-lobby-modal`)?.open({lobbyId:e.gameID}));return}this.dispatchEvent(new CustomEvent(`join-lobby`,{detail:{gameID:e.gameID,source:`public`,publicLobbyInfo:e},bubbles:!0,composed:!0,cancelable:!0}))}}};_([i()],X.prototype,`lobbies`,void 0),_([i()],X.prototype,`filters`,void 0),_([i()],X.prototype,`showFilters`,void 0),_([i()],X.prototype,`mapQuery`,void 0),_([i()],X.prototype,`profiles`,void 0),_([i()],X.prototype,`selectedProfile`,void 0),_([i()],X.prototype,`defaultProfile`,void 0),_([i()],X.prototype,`profileName`,void 0),_([i()],X.prototype,`desktopUpdateState`,void 0),_([i()],X.prototype,`viewerTrusted`,void 0),_([i()],X.prototype,`viewerSignedIn`,void 0),_([i()],X.prototype,`showTrustRequired`,void 0),_([i()],X.prototype,`desktopSessionState`,void 0),X=_([te(`detailed-view-modal`)],X);function Z(e,t){return e.includes(t)?e.filter(e=>e!==t):[...e,t]}function Q(e){return l(e.translationKey)}function Ne(e){return s.map(e=>({map:e,name:Q(e)})).filter(({map:t,name:n})=>n.toLowerCase().includes(e)||t.id.toLowerCase().includes(e)).sort((t,n)=>Number(!t.name.toLowerCase().startsWith(e))-Number(!n.name.toLowerCase().startsWith(e))||t.name.localeCompare(n.name)).map(({map:e})=>e)}function $(e){return e===null?``:String(e)}export{X as DetailedGameViewModal};