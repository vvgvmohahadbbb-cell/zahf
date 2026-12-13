import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,16000));
for (const [x,y] of [[880,420],[870,430]]) { await p.mouse.click(x,y); await new Promise(r=>setTimeout(r,1500)); }
await new Promise(r=>setTimeout(r,14000));
const btns = await p.evaluate(() => [...document.querySelectorAll('*')].filter(e=>e.tagName==='BUTTON' && /build|unit/i.test(e.outerHTML.slice(0,400))).map(e=>{const r=e.getBoundingClientRect();return [Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)];}).filter(([x,y])=>y>700&&x>400));
console.log('build buttons', JSON.stringify(btns.slice(0,8)));
if (btns.length) { await p.mouse.move(btns[0][0], btns[0][1]); await new Promise(r=>setTimeout(r,900)); }
await p.screenshot({path:'/downloads/zahf/hud2.png'});
if (btns.length>2) { await p.mouse.move(btns[2][0], btns[2][1]); await new Promise(r=>setTimeout(r,900)); await p.screenshot({path:'/downloads/zahf/hud3.png'}); }
await b.close();
