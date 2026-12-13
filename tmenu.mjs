import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,12000));
await p.screenshot({path:'/downloads/zahf/menu0.png'});
const out = await p.evaluate(()=>{
  const ids=[...document.querySelectorAll('[id]')].map(e=>({id:e.id, tag:e.tagName, cls:(e.className||'').toString().slice(0,60)}));
  return ids.filter(x=>/menu|home|title|start|play|lobby/i.test(x.id+x.cls)).slice(0,20);
});
console.log(JSON.stringify(out));
await b.close();
