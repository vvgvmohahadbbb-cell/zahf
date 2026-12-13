import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage();
await p.setViewport({width:844,height:390,deviceScaleFactor:2,isMobile:true,hasTouch:true});
const errs=[]; p.on('console',m=>{const t=m.text(); if(t.includes('Error')||t.includes('error')) errs.push(t.slice(0,160));});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,15000));
await p.mouse.click(430,190); await new Promise(r=>setTimeout(r,1500));
await p.mouse.click(425,196);
await new Promise(r=>setTimeout(r,9000));
await p.screenshot({path:'/downloads/zahf/panel_closed.png'});
const pos = await p.evaluate(()=>{ const b=document.querySelector('[data-zahf-bar="command"]'); if(!b) return null; const r=b.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2}; });
console.log('bar', JSON.stringify(pos), JSON.stringify([...new Set(errs)].slice(0,3)));
if (pos) { await p.mouse.click(pos.x,pos.y); await new Promise(r=>setTimeout(r,2000)); }
await p.screenshot({path:'/downloads/zahf/panel_open.png'});
await b.close();
