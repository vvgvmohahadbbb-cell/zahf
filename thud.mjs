import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,11000));
const out = await p.evaluate(()=>{
  const res=[];
  document.querySelectorAll('body > *, body > * > *').forEach(e=>{
    const r=e.getBoundingClientRect();
    if (r.width>60 && r.height>20 && r.y<200) res.push({tag:e.tagName.toLowerCase(), id:e.id||'', cls:(e.className||'').toString().slice(0,40), y:Math.round(r.y), h:Math.round(r.height)});
  });
  const bars=[...document.querySelectorAll('[data-zahf-bar], [data-control-panel], unit-display, player-panel, control-panel')].map(e=>({tag:e.tagName.toLowerCase(), attr:e.getAttribute('data-zahf-bar')||'', y:Math.round(e.getBoundingClientRect().y)}));
  return {top:res.slice(0,12), bars};
});
console.log(JSON.stringify(out,null,1).slice(0,2200));
await b.close();
