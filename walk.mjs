import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,17000));
for (const [x,y] of [[880,420],[870,430]]) { await p.mouse.click(x,y); await new Promise(r=>setTimeout(r,2000)); }
await new Promise(r=>setTimeout(r,12000));
let ok = false;
for (let i=0;i<4 && !ok;i++){ await p.mouse.click(95,85); await new Promise(r=>setTimeout(r,2200));
  if (await p.evaluate(()=>!!document.querySelector('user-setting'))) { await p.mouse.click(772,311); await new Promise(r=>setTimeout(r,3000)); ok = true; } }
console.log('opened', ok);
const info = await p.evaluate(() => {
  const hits = [];
  const walk = (root) => { for (const el of root.querySelectorAll('*')) { if (el.shadowRoot) walk(el.shadowRoot); if ((el.textContent||'').trim() === 'تقليل الحركة') hits.push(el); } };
  walk(document);
  const chains = hits.map((el, i) => {
    const chain = [];
    let n = el;
    while (n && n !== document.body) {
      const cs = getComputedStyle(n); const r = n.getBoundingClientRect();
      chain.push({tag: n.tagName.toLowerCase(), cls: String(n.className).slice(0,70), w: Math.round(r.width), x: Math.round(r.x), pos: cs.position, right: cs.right, dir: cs.direction, oy: cs.overflowY});
      n = n.parentElement;
    }
    return {i, chain: chain.slice(0, 6)};
  });
  return {count: hits.length, chains};
});
console.log(JSON.stringify(info, null, 1).slice(0, 4000));
await p.screenshot({path:'/downloads/zahf/settings4.png'});
await b.close();
