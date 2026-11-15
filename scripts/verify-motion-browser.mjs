import {chromium} from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const dir=path.resolve('.tmp/landing-export/out');
const evidence=path.resolve('evidence/motion');fs.mkdirSync(evidence,{recursive:true});
const server=http.createServer((req,res)=>{let p=decodeURIComponent(req.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.resolve(dir,'.'+p);if(!f.startsWith(dir+'/')||!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404);return res.end('Not found')}res.setHeader('Content-Type',({'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.woff2':'font/woff2','.txt':'text/plain'})[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f));});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});const results=[];
try {
for(const width of [320,390,1440]){
 const context=await browser.newContext({viewport:{width,height:900}});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await page.goto(origin,{waitUntil:'networkidle'});await page.screenshot({path:`${evidence}/top-${width}.png`});
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await page.locator('.preview-link').scrollIntoViewIfNeeded();
 assert.ok(await page.locator('.preview-link').evaluate(e=>{const r=e.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('a')===e}), 'Preview link must not be clipped');
 await page.locator('.preview-link').click();await page.waitForTimeout(1000);
 assert.ok(await page.locator('#conversation-title').isVisible());
 await page.screenshot({path:`${evidence}/story-${width}.png`});
 const steps=page.locator('.story-transcript');
 await steps.nth(1).scrollIntoViewIfNeeded();await page.waitForTimeout(600);await page.screenshot({path:`${evidence}/mid-${width}.png`});
 const summary=page.locator('.story-context summary').nth(2);await summary.focus();await page.keyboard.press('Enter');assert.ok(await page.locator('.story-context').nth(2).getAttribute('open')!==null);await page.keyboard.press('Enter');
 const targets=await page.locator('.story-context summary,.preview-link,.story-jump').evaluateAll(es=>es.map(e=>({w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height})));assert.ok(targets.every(t=>t.w>=44&&t.h>=44));
 await page.locator('footer').scrollIntoViewIfNeeded();await page.waitForTimeout(400);await page.screenshot({path:`${evidence}/end-${width}.png`});
 await page.evaluate(async()=>Promise.all([...document.images].map(i=>i.decode())));
 const ctas=[];for(const href of ['https://t.me/ASEP_Demobot','https://asep-radxa.tail435239.ts.net/asep-demo/']){const a=page.locator(`a[href="${href}"]:visible`).first();await a.scrollIntoViewIfNeeded();await a.focus();const popup=context.waitForEvent('page');await page.keyboard.press('Enter');const target=await popup;await target.waitForLoadState('domcontentloaded').catch(()=>{});assert.equal(await a.getAttribute('target'),'_blank');assert.equal(target.url(),href,'Keyboard CTA must navigate to its real destination');ctas.push({href,url:target.url()});await target.close();}
 assert.deepEqual(errors,[]);results.push({width,errors,targets,ctas});await context.close();
}
const page=await browser.newPage({viewport:{width:1440,height:900}});await page.goto(origin,{waitUntil:'networkidle'});const bounds=await page.locator('#conversation').evaluate(e=>({top:e.offsetTop,height:e.offsetHeight}));const samples=[];
for(const fraction of [0,.5,1,.5]){await page.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),bounds.top-585+(bounds.height-180)*fraction);await page.waitForTimeout(350);samples.push(await page.locator('.story-track span').evaluate(e=>getComputedStyle(e).transform));}assert.notEqual(samples[0],samples[1]);assert.equal(samples[1],samples[3]);
await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(200);assert.equal(await page.locator('.story-track span').evaluate(e=>getComputedStyle(e).transform),'none');await page.setViewportSize({width:390,height:900});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:900}});const p=await nojs.newPage();await p.goto(origin);assert.equal(await p.locator('.story-transcript').count(),3);assert.ok(await p.locator('.preview-question').isVisible());for(const e of await p.locator('.story-reply').all())assert.equal(await e.evaluate(n=>getComputedStyle(n).opacity),'1');
const probes={};for(const route of ['/internal','/api/brands','/server/brands.mjs','/brands/asep/config.json','/.env','/brands/wave-mind/config.json']){probes[route]=(await page.request.get(origin+route)).status();assert.equal(probes[route],404);}
fs.writeFileSync(evidence+'/results.json',JSON.stringify({passed:true,results,scrollTransforms:samples,reducedMotion:true,noJS:true,probes},null,2));console.log(JSON.stringify({passed:true,widths:results.map(r=>r.width),samples,probes}));
}finally{await browser.close();await new Promise(r=>server.close(r));}
