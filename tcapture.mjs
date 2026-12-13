import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage(); await p.setViewport({width:1280,height:800});
await p.goto('http://127.0.0.1:8097/zahf/', {waitUntil:'domcontentloaded'});
await new Promise(r=>setTimeout(r,10000));
await p.mouse.click(640,400); await new Promise(r=>setTimeout(r,1200));
await p.mouse.click(636,404);
await new Promise(r=>setTimeout(r,40000));
const info = await p.evaluate(()=>{
  const g=window.__zahfGame, t=window.__zahfTransform;
  const me=g.myPlayer(); const myId=me.id();
  const cities=g.units('City');
  const mine=cities.filter(c=>c.owner().id()===myId);
  const foes=cities.filter(c=>c.owner().id()!==myId);
  const W=g.width();
  const pt=(u)=>{const r=u.tile(); const s=t.worldToScreenCoordinates({x:r%W, y:(r/W)|0}); return {x:Math.round(s.x),y:Math.round(s.y)};};
  return {myId, mine:mine.map(pt), foes:foes.map(pt), troops: me.troops()};
});
console.log('INFO', JSON.stringify(info).slice(0,300));
if (info.foes && info.foes.length && info.mine && info.mine.length) {
  const src = info.mine[0], dst = info.foes[0];
  await p.mouse.move(src.x, src.y);
  await p.mouse.down();
  await p.mouse.move(dst.x, dst.y, {steps: 20});
  await new Promise(r=>setTimeout(r,400));
  await p.mouse.up();
  await new Promise(r=>setTimeout(r,35000));
  const after = await p.evaluate(()=>{
    const g=window.__zahfGame; const nodes=document.querySelectorAll('#zahf-settlements img');
    const srcs=[...nodes].map(n=>n.src.split('/').pop().slice(0,10));
    return {ruins: srcs.filter(s=>s.startsWith('ruin')).length, total: nodes.length};
  });
  console.log('AFTER', JSON.stringify(after));
}
await p.screenshot({path:'/downloads/zahf/capture_try.png'});
await b.close();
