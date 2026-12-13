import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,17000));
for (const [x,y] of [[880,420],[870,430]]) { await p.mouse.click(x,y); await new Promise(r=>setTimeout(r,2000)); }
await new Promise(r=>setTimeout(r,12000));
for (let i=0;i<4;i++){ await p.mouse.click(95,85); await new Promise(r=>setTimeout(r,2200));
  if (await p.evaluate(()=>!!document.querySelector('user-setting'))) { await p.mouse.click(772,311); break; } }
await new Promise(r=>setTimeout(r,3500));
const info = await p.evaluate(() => {
  const el = document.querySelector('graphics-settings-modal');
  if (!el) return 'no el';
  const out = [];
  const push = (n, tag) => { if(!n) return; const cs = getComputedStyle(n); const r = n.getBoundingClientRect();
    out.push({tag: tag || n.tagName, cls: String(n.className).slice(0,110), pos: cs.position, right: cs.right, left: cs.left, pad: cs.padding, w: Math.round(r.width), x: Math.round(r.x), dir: cs.direction, oy: cs.overflowY}); };
  push(el, 'modal');
  const aside = el.querySelector('aside'); push(aside, 'aside');
  if (aside) { for (const c of [...aside.children].slice(0,3)) { push(c, 'aside-child'); for (const g of [...c.children].slice(0,3)) push(g, 'grandchild'); } }
  out.push({styleTags: [...document.querySelectorAll('style')].map(s => (s.textContent||'').slice(0,40)).filter(t=>t.includes('graphics-settings-modal'))});
  return out;
});
console.log(JSON.stringify(info, null, 1).slice(0, 2600));
await b.close();
