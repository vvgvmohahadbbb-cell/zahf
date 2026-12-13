import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,16000));
for (const [x,y] of [[880,420],[870,430]]) { await p.mouse.click(x,y); await new Promise(r=>setTimeout(r,1500)); }
await new Promise(r=>setTimeout(r,14000));
const collect = () => p.evaluate(() => {
  const out = new Set();
  const walk = (root) => {
    for (const el of root.querySelectorAll('*')) {
      if (el.shadowRoot) walk(el.shadowRoot);
      for (const n of el.childNodes) {
        if (n.nodeType === 3) {
          const t = (n.textContent || '').trim();
          if (t && /[A-Za-z]/.test(t)) {
            const cs = getComputedStyle(el);
            if (cs.display !== 'none' && cs.visibility !== 'hidden') out.add(t);
          }
        }
      }
      if (el.getAttribute) {
        for (const a of ['title','aria-label','placeholder','alt']) {
          const v = el.getAttribute(a);
          if (v && /[A-Za-z]/.test(v)) out.add(a + ': ' + v);
        }
      }
    }
  };
  walk(document);
  return [...out];
});
console.log('=== BASE ===');
console.log(JSON.stringify(await collect(), null, 0));
// hover every button in the bottom control panel
const boxes = await p.evaluate(() => [...document.querySelectorAll('*')].filter(e => e.tagName === 'BUTTON').map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.x+r.width/2), Math.round(r.y+r.height/2)]; }).filter(([x,y]) => x>0&&y>0));
const tips = new Set();
for (const [x,y] of boxes.slice(0, 60)) {
  await p.mouse.move(x,y); await new Promise(r=>setTimeout(r,350));
  for (const t of await collect()) tips.add(t);
}
console.log('=== WITH HOVERS ===');
console.log(JSON.stringify([...tips], null, 0));
await p.screenshot({path:'/downloads/zahf/hud1.png'});
await b.close();
