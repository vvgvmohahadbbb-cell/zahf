import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,10000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1200));
await p.mouse.click(636,404);
await new Promise(r=>setTimeout(r,70000));
const out = await p.evaluate(()=>{
  const g=window.__zahfGame; const cities=g.units('City').length; const all=g.units().length;
  return {cities, all, nodes:(window.__zahfSettlements||{}).nodes};
});
console.log(JSON.stringify(out));
await p.screenshot({path:'/downloads/zahf/settlements1.png'});
await b.close();
