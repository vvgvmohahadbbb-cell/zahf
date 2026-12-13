import{Dl as e,Il as t,Kc as n,Ll as r,Pa as i,Ul as a,Xn as o,Zn as s,xa as c}from"./index-CuZ8BhdZ.js";async function l(e){let t=navigator.userAgentData,n=i.os,r={engine:t?.brands?t.brands.map(e=>e.brand).join(`, `):navigator.userAgent,platform:navigator.platform,os:n,dpr:window.devicePixelRatio},a=`Canvas2D`,o=e.getContext(`webgl2`,{antialias:!0})??e.getContext(`webgl`,{antialias:!0});o&&(a=typeof WebGL2RenderingContext<`u`&&o instanceof WebGL2RenderingContext?`WebGL2`:`WebGL1`);let s={type:a};if(o){s.antialias=o.getContextAttributes()?.antialias??!1,s.maxTextureSize=o.getParameter(o.MAX_TEXTURE_SIZE);let e=o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT);s.shaderHighp=e!==null&&e.precision>0;let t=o.getExtension(`WEBGL_debug_renderer_info`);if(t){let e=o.getParameter(t.UNMASKED_RENDERER_WEBGL);s.gpu={vendor:o.getParameter(t.UNMASKED_VENDOR_WEBGL),renderer:e,software:/swiftshader|llvmpipe|software/i.test(e)}}else s.gpu={unavailable:!0}}let c;if(`getBattery`in navigator)try{let e=await navigator.getBattery();c={charging:e.charging,level:Math.round(e.level*100)+`%`}}catch{c={unavailable:!0}}else c={unavailable:!0};return{browser:r,rendering:s,power:c}}var u=c(`images/InfoIcon.svg`),d=class extends s{constructor(...e){super(...e),this.routerName=`troubleshooting`,this.markdown=`Loading...`,this.loading=!0,this.initialized=!1}async loadDiagnostics(){let e=document.createElement(`canvas`);this.diagnostics=await l(e),this.loading=!1,this.initialized=!0}renderHeaderSlot(){return o({titleContent:a` <div
        class="w-full flex flex-col sm:flex-row justify-between gap-2"
      >
        <span
          class="text-white text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-widest break-words hyphens-auto"
        >
          <a
            class="hover:text-blue-200 text-blue-400 cursor-pointer"
            @click=${this.close}
            >${e(`main.help`)}</a
          >
          / ${e(`troubleshooting.title`)}
        </span>
        <o-button
          variant="primary"
          size="sm"
          translationKey="common.copy"
          @click=${this.copyDiagnostics}
        ></o-button>
      </div>`,onBack:()=>this.close(),ariaLabel:e(`common.back`)})}renderBody(){return this.loading?a``:a`
      <div class="px-1">
        ${this.section(``,a`${this.infoTip(e(`troubleshooting.hardware_acceleration_tip`),!0)}`)}
        ${this.section(e(`troubleshooting.environment`),a`
            ${this.row(e(`troubleshooting.browser`),this.diagnostics.browser.engine)}
            ${this.row(e(`troubleshooting.platform`),this.diagnostics.browser.platform)}
            ${this.row(e(`troubleshooting.os`),this.diagnostics.browser.os)}
            ${this.row(e(`troubleshooting.device_pixel_ratio`),this.diagnostics.browser.dpr)}
            ${this.infoTip(e(`troubleshooting.chromium_tip`))}
          `)}
        ${this.section(e(`troubleshooting.rendering`),a`
            ${this.row(e(`troubleshooting.renderer`),this.describeRenderer(this.diagnostics.rendering))}
            ${this.row(e(`troubleshooting.max_texture_size`),this.diagnostics.rendering.maxTextureSize??e(`troubleshooting.unknown`))}
            ${this.row(e(`troubleshooting.high_precision_shaders`),this.diagnostics.rendering.shaderHighp===!0?e(`troubleshooting.yes`):e(`troubleshooting.no`))}${this.row(e(`troubleshooting.gpu`),!this.diagnostics.rendering.gpu||this.diagnostics.rendering.gpu.unavailable?e(`troubleshooting.unavailable`):`${this.diagnostics.rendering.gpu.vendor} — ${this.diagnostics.rendering.gpu.renderer}`)}
            ${this.infoTip(e(`troubleshooting.gpu_tip`))}
          `)}
        ${this.section(e(`troubleshooting.power`),a`
            ${this.diagnostics.power.unavailable?this.row(e(`troubleshooting.battery`),e(`troubleshooting.unavailable`)):a`
                    ${this.row(e(`troubleshooting.charging`),this.diagnostics.power.charging?e(`troubleshooting.yes`):e(`troubleshooting.no`))}
                    ${this.row(e(`troubleshooting.battery_level`),this.diagnostics.power.level)}
                  `}
            ${this.infoTip(e(`troubleshooting.power_saving_tip`))}
          `)}
      </div>
    `}infoTip(e,t){return a`
      <div
        class="mt-2 ${t?`bg-orange-500/10`:`bg-white/10`} flex gap-2 text-white py-1 px-3 rounded-sm  border-1 ${t?`border-orange-400`:`border-white/40`}"
      >
        <img src="${u}" class="w-4" />
        ${e}
      </div>
    `}onOpen(){this.initialized||(this.initialized=!0,this.loadDiagnostics())}section(e,t){return a`
      <div class="px-4 py-3">
        <h4
          class="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400"
        >
          ${e}
        </h4>
        <div class="space-y-1">${t}</div>
      </div>
    `}row(e,t){return a`
      <div class="flex justify-between gap-4 text-sm">
        <span class="text-slate-400">${e}</span>
        <span class="text-right text-white max-w-100">${t}</span>
      </div>
    `}async copyDiagnostics(){if(!this.diagnostics)return;let t="```json\n"+JSON.stringify(this.diagnostics,null,2)+"\n```";await navigator.clipboard.writeText(t),window.dispatchEvent(new CustomEvent(`show-message`,{detail:{message:a`${e(`troubleshooting.copied_to_clipboard`)}`,type:`info`,duration:3e3}}))}describeRenderer(t){return t.gpu?.software?e(`troubleshooting.software_rendering`):t.type===`Canvas2D`?e(`troubleshooting.canvas_2d_no_gpu`):`${t.type}`}close(){let e=this.isOpen();this.unregisterEscapeHandler(),this.onClose(),this.inline?(this.style.pointerEvents=`none`,e&&window.showPage?.(`page-help`)):this.modalEl?.close()}};n([t({type:String})],d.prototype,`markdown`,void 0),n([t({type:Object})],d.prototype,`diagnostics`,void 0),n([t({type:Boolean})],d.prototype,`loading`,void 0),d=n([r(`troubleshooting-modal`)],d);export{d as TroubleshootingModal};