import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,10000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1200));
await p.mouse.click(636,404);
await new Promise(r=>setTimeout(r,12000));
const btns = await p.evaluate(()=>{
  const out=[];
  document.querySelectorAll('button,[role="button"],[data-unit-type]').forEach(e=>{
    const t=(e.getAttribute('title')||'')+' '+(e.getAttribute('aria-label')||'')+' '+(e.getAttribute('data-unit-type')||'')+' '+(e.textContent||'').slice(0,20);
    if(/مدين|city/i.test(t)){ const r=e.getBoundingClientRect(); out.push({t:t.trim().slice(0,40), x:Math.round(r.x+r.width/2), y:Math.round(r.y+r.height/2)}); }
  });
  return out.slice(0,6);
});
console.log('BTNS', JSON.stringify(btns));
if (btns.length) {
  await p.mouse.click(btns[0].x, btns[0].y); await new Promise(r=>setTimeout(r,800));
  await p.mouse.click(660,430); await new Promise(r=>setTimeout(r,6000));
}
const out = await p.evaluate(()=>{
  const g=window.__zahfGame; return {cities:g.units('City').length, nodes:(window.__zahfSettlements||{}).nodes};
});
console.log('AFTER', JSON.stringify(out));
await p.screenshot({path:'/downloads/zahf/settlements1.png'});
await b.close();
