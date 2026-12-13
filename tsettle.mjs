import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,10000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1500));
await p.mouse.click(636,404); await new Promise(r=>setTimeout(r,4000));
const btn = await p.evaluate(()=>{
  let hit=null;
  document.querySelectorAll('button,[role="button"],[data-unit-type]').forEach(e=>{
    const t=(e.getAttribute('title')||'')+' '+(e.getAttribute('aria-label')||'')+' '+(e.getAttribute('data-unit-type')||'')+' '+(e.textContent||'').slice(0,20);
    if(!hit && /مدين|city/i.test(t)){ const r=e.getBoundingClientRect(); hit={x:Math.round(r.x+r.width/2),y:Math.round(r.y+r.height/2),t:t.trim().slice(0,30)}; }
  });
  return hit;
});
console.log('BTN', JSON.stringify(btn));
if (btn) { await p.mouse.click(btn.x,btn.y); await new Promise(r=>setTimeout(r,700)); await p.mouse.click(660,430); }
await new Promise(r=>setTimeout(r,25000));
const st = await p.evaluate(()=>{const g=window.__zahfGame; return {cities:g.units('City').length, nodes:(window.__zahfSettlements||{}).nodes};});
console.log('STATE', JSON.stringify(st));
await p.screenshot({path:'/downloads/zahf/settle_play.png'});
for (let i=0;i<5;i++){ await p.mouse.wheel({deltaY:-350}); await new Promise(r=>setTimeout(r,150)); }
await new Promise(r=>setTimeout(r,2500));
await p.screenshot({path:'/downloads/zahf/settle_zoom.png'});
await b.close();
