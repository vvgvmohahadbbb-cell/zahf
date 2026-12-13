import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--window-size=1600,900']});
const p = await b.newPage(); await p.setViewport({width:1600,height:900});
p.on('pageerror', e => console.log('PAGEERROR', String(e).slice(0,160)));
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,17000));
// tap a country label before spawning (world view)
const tapped = await p.evaluate(() => {
  const layer = document.getElementById('zahf-labels');
  if (!layer) return 'no layer';
  const els = [...layer.children].filter(e => e.textContent && e.style.opacity !== '0');
  const pick = els.find(e => e.textContent === 'مصر') || els[0];
  if (!pick) return 'no labels';
  pick.click();
  return pick.textContent;
});
console.log('tapped', tapped);
await new Promise(r=>setTimeout(r,1500));
await p.screenshot({path:'/downloads/zahf/dossier1.png'});
const txt = await p.evaluate(() => { const d = document.getElementById('zahf-dossier'); return d ? d.innerText.replace(/\n+/g,' | ') : 'none'; });
console.log('PANEL:', txt);
await b.close();
