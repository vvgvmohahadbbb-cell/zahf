import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,11000));
await p.screenshot({path:'/downloads/zahf/crest_menu.png'});
const q = await p.evaluate(()=>{const e=document.getElementById('zahf-start-crest');if(!e)return null;const r=e.getBoundingClientRect();const i=e.querySelector('img');return {x:r.x,y:r.y,w:r.width,h:r.height,imgw:i.naturalWidth,imgh:i.naturalHeight,src:i.getAttribute('src')};});
console.log(JSON.stringify(q));
await b.close();
