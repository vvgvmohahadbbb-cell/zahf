import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,17000));
for (const [x,y] of [[880,420],[870,430]]) { await p.mouse.click(x,y); await new Promise(r=>setTimeout(r,2000)); }
await new Promise(r=>setTimeout(r,12000));
const info = await p.evaluate(() => {
  const out = [];
  const push = (n, label) => { if (!n) return; const cs = getComputedStyle(n); const r = n.getBoundingClientRect();
    out.push({label, tag: n.tagName.toLowerCase(), cls: String(n.className).slice(0,90), x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), bg: cs.backgroundColor, radius: cs.borderRadius, font: cs.fontFamily.slice(0,30)}); };
  // elements whose text matches known HUD bits
  const find = (txt) => [...document.querySelectorAll('*')].find(e => (e.textContent||'').trim() === txt && e.children.length === 0);
  for (const [label, txt] of [['leaderboard-hdr','الأرض'],['panel-unit','مدينة'],['trooprate', null]]) {
    const el = txt ? find(txt) : null;
    if (el) { push(el, label + '-el'); push(el.parentElement, label + '-parent'); push(el.parentElement?.parentElement, label + '-gp'); }
  }
  const custom = [...document.querySelectorAll('*')].filter(e => e.tagName.includes('-') && e.getBoundingClientRect().width > 100).map(e => ({tag: e.tagName.toLowerCase(), w: Math.round(e.getBoundingClientRect().width), h: Math.round(e.getBoundingClientRect().height)}));
  return {out, custom: custom.slice(0, 25)};
});
console.log(JSON.stringify(info, null, 1).slice(0, 3000));
await b.close();
