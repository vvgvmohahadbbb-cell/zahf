import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1200,height:700});
p.on('console',m=>{const t=m.text(); if(t.includes('Shader')||t.includes('ERROR')||t.includes('error')) console.log('>>',t.slice(0,1500));});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,14000));
for (const [x,y] of [[700,350],[690,360]]) { await p.mouse.click(x,y); await new Promise(r=>setTimeout(r,1500)); }
await new Promise(r=>setTimeout(r,9000));
await b.close();
