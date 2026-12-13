import{C as e,Gi as t,Ia as n,Ii as r,Il as i,Ll as a,Ma as o,Ol as s,Rl as c,Vi as l,Vo as u,Wl as d,bi as f,da as p,io as m,pa as h,qc as g,xo as _,zl as v}from"./index-C1W66xhe.js";import"./CapIcon-CG0_Cw_P.js";import"./PlutoniumIcon-CE_1hQfg.js";var y=class extends v{constructor(...e){super(...e),this.palettes={},this.selected=new Set,this.busy=!1,this.quoted=null,this.shownAmount=0,this.onDone=()=>{},this.inFlight=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.selected=new Set(this.offer.remaining)}get currency(){return this.offer.currencyType}selectionKey(){return[...this.selected].sort().join(`,`)}price(){let e=t(this.pattern,this.currency),n=e?.price??0,r=e?.listPrice??n,i=this.offer.remaining.every(e=>this.selected.has(e)),a=p(r,n,this.selected.size,i);return this.quoted!==null&&this.quoted.key===this.selectionKey()?{...a,amount:this.quoted.amount}:a}toggle(e){if(this.busy)return;let t=new Set(this.selected);t.has(e)?t.delete(e):t.add(e),this.selected=t}finish(e){this.remove(),this.onDone(e)}dismiss(){this.busy||this.finish(`closed`)}async buy(){this.busy||this.selected.size===0||(this.busy=!0,this.inFlight=this.purchase().finally(()=>{this.busy=!1,this.inFlight=null}),await this.inFlight)}async repriceFromCatalog(){let e=(await r())?.patterns[this.pattern.name];e!==void 0&&(this.pattern=e)}async purchase(){let e=this.offer.remaining.filter(e=>this.selected.has(e)),t=this.selectionKey(),r=this.boughtAs,i=await u(this.pattern.name,e,this.currency,{expectedAmount:this.shownAmount,platform:o()},()=>n()===r);if(i.ok){await m(s(`store.colour_set.success`,{count:e.length,name:l(`territory_patterns.pattern`,this.pattern.name)})),this.finish(`bought`);return}switch(i.code){case`price_changed`:{this.quoted=i.amount===void 0?null:{key:t,amount:i.amount};let e=this.repriceFromCatalog();await m(s(`store.price_changed`)),await e;return}case`offer_unavailable`:await m(s(`store.colour_set.expired`)),this.finish(`closed`);return;case`insufficient_balance`:await m(s(`store.colour_set.insufficient`)),this.finish(`closed`);return;case`debt`:await m(s(`store.pack_debt`,{debt:i.debt})),this.finish(`closed`);return;case`cancelled`:{let e=await f(r);await m(s(e)),e===`store.account_changed`?this.finish(`bought`):e===`store.login_required`&&this.finish(`closed`);return}case`unconfirmed`:await m(s(`store.colour_set.unconfirmed`)),this.finish(`bought`);return;case`already_owned`:await m(s(`store.already_owned`)),this.finish(`bought`);return;default:await m(s(`store.purchase_failed`));return}}render(){let{amount:t,listAmount:n,percentOff:r}=this.price();this.shownAmount=t;let i=this.selected.size,a=this.offer.remaining.every(e=>this.selected.has(e)),o=l(`territory_patterns.pattern`,this.pattern.name),c=this.currency===`hard`?d`<plutonium-icon .size=${20}></plutonium-icon>`:d`<cap-icon .size=${20}></cap-icon>`;return d`
      <div
        class="fixed inset-0 z-[10020] flex items-center justify-center bg-black/80"
        @click=${e=>{e.target===e.currentTarget&&this.dismiss()}}
      >
        <div
          role="dialog"
          aria-modal="true"
          class="relative mx-4 max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-amber-500/50 bg-surface p-6 shadow-2xl"
        >
          <h2 class="mb-1 text-lg font-bold text-white">
            ${s(`store.colour_set.title`,{name:o})}
          </h2>
          <p class="mb-4 text-sm text-white/70">
            ${s(`store.colour_set.subtitle`)}
          </p>
          <div class="mb-4 grid grid-cols-3 gap-2">
            ${this.offer.remaining.map(t=>d`<label
                  class="flex cursor-pointer flex-col items-center gap-1 rounded-xl border p-2 ${this.selected.has(t)?`border-amber-400 bg-amber-400/10`:`border-white/10 bg-white/5`}"
                >
                  ${e({name:this.pattern.name,patternData:this.pattern.pattern,colorPalette:this.palettes[t]},64,64)}
                  <span class="flex items-center gap-1 text-xs text-white">
                    <input
                      type="checkbox"
                      data-offer-colour=${t}
                      .checked=${this.selected.has(t)}
                      ?disabled=${this.busy}
                      @change=${()=>this.toggle(t)}
                    />
                    ${l(`territory_patterns.color_palette`,t)}
                  </span>
                </label>`)}
          </div>
          <p data-offer-label class="mb-1 text-sm font-bold text-amber-300">
            ${a?s(`store.colour_set.all_off`,{count:i,percent:r}):s(`store.colour_set.each_off`,{percent:r})}
          </p>
          <p
            data-offer-price
            class="mb-5 flex items-center gap-2 text-lg font-black text-white"
          >
            ${c}<span>${t.toLocaleString()}</span>
            ${i>0&&n>t?d`<s
                    class="text-sm font-semibold text-white/55 decoration-aquarius decoration-2"
                    ><span class="sr-only"
                      >${s(`store.sale_was`)} </span
                    >${n.toLocaleString()}</s
                  >`:``}
          </p>
          <div class="flex gap-3">
            <button
              data-offer-dismiss
              ?disabled=${this.busy}
              @click=${()=>this.dismiss()}
              class="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white/60 transition-all hover:bg-white/10 hover:text-white/80 disabled:pointer-events-none disabled:opacity-50"
            >
              ${s(`store.colour_set.no_thanks`)}
            </button>
            <button
              data-offer-buy
              ?disabled=${i===0||this.busy}
              @click=${()=>void this.buy()}
              class="flex-1 rounded-xl border-0 bg-amber-600 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-amber-700 disabled:pointer-events-none disabled:opacity-50"
            >
              ${s(`store.colour_set.buy`,{count:i})}
            </button>
          </div>
        </div>
      </div>
    `}};g([a({attribute:!1})],y.prototype,`offer`,void 0),g([a({attribute:!1})],y.prototype,`pattern`,void 0),g([a({attribute:!1})],y.prototype,`palettes`,void 0),g([a({attribute:!1})],y.prototype,`boughtAs`,void 0),g([i()],y.prototype,`selected`,void 0),g([i()],y.prototype,`busy`,void 0),g([i()],y.prototype,`quoted`,void 0),y=g([c(`colour-set-offer-dialog`)],y);var b=()=>document.querySelector(`colour-set-offer-dialog`);async function x(){for(let e=b();e?.inFlight;e=b())await e.inFlight}async function S(){return await x(),`closed`}async function C(e,t,n,r){await x(),b()?.dismiss();let i=document.createElement(`colour-set-offer-dialog`);return i.offer=e,i.pattern=t,i.palettes=n,i.boughtAs=r,new Promise(e=>{i.onDone=e,document.body.appendChild(i)})}async function w(e,t,n,r,i){let a=await _();if(a===!1)return S();let o=h(a,e.name,r);return o===null||o.currencyType!==t?S():C(o,e,n,i)}export{y as ColourSetOfferDialog,w as offerColourSetAfterPurchase,C as showColourSetOffer};