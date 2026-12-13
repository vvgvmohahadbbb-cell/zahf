import puppeteer from 'puppeteer-core';
import { readFileSync } from 'node:fs';
const src = readFileSync('src/client/render/gl/shaders/terrain/terrain.frag.glsl','utf8');
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new',
  args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p = await b.newPage();
await p.goto('about:blank');
const log = await p.evaluate((src)=>{
  const c=document.createElement('canvas');
  const gl=c.getContext('webgl2');
  if(!gl) return 'no webgl2';
  const sh=gl.createShader(gl.FRAGMENT_SHADER);
  gl.shaderSource(sh, '#version 300 es\n#define MAP_W 1000\n#define MAP_H 600\n'+src.replace('#version 300 es',''));
  gl.compileShader(sh);
  const ok=gl.getShaderParameter(sh,gl.COMPILE_STATUS);
  return (ok?'OK ':'FAIL ')+gl.getShaderInfoLog(sh);
}, src);
console.log(log);
await b.close();
