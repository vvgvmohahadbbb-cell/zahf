import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
const errs=[]; p.on('pageerror', e=>errs.push(String(e).slice(0,200)));
p.on('console', m=>{ if(m.type()==='error') errs.push(m.text().slice(0,160)); });
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,11000));
await p.mouse.click(640,420);
await new Promise(r=>setTimeout(r,30000));
const info = await p.evaluate(()=>{
  const l=document.getElementById('zahf-settlements');
  return {layer: !!l, imgs: l? l.querySelectorAll('img').length : -1, kids: l? l.children.length : -1};
});
console.log(JSON.stringify(info), 'ERRS', JSON.stringify(errs.slice(0,4)));
await b.close();
