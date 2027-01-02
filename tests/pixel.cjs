// Browser contract. Run only with a dedicated, isolated feature test export.
// Test URL and SDK requests are served in memory; no outbound traffic is needed.
const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const out=process.env.EXPORT_DIR||'out';
const csp=JSON.parse(fs.readFileSync('vercel.json')).headers[0].headers.find(x=>x.key==='Content-Security-Policy').value;
async function run(){
 const browser=await chromium.launch({...(process.env.CHROME?{executablePath:process.env.CHROME}:{}),headless:true});
 try {for (const lang of ['en','zh','ms']){
 const ctx=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block',reducedMotion:'reduce'});
 const errors=[];let loads=0,pops=0;
 await ctx.route('**/*',async route=>{
  const u=new URL(route.request().url());
  if(u.href==='https://connect.facebook.net/en_US/fbevents.js'){
    loads++; return route.fulfill({contentType:'application/javascript',body:'window.sdkAttempt=true;'});
  }
  if(u.hostname==='wa.me'){pops++;return route.fulfill({contentType:'text/html',body:'Navigation intercepted'});}
  if(u.origin!=='https://tronsales.ai'){errors.push(u.hostname);return route.abort();}
  const f=u.pathname==='/'?'index.html':u.pathname.slice(1)+(/^\/(zh|ms|privacy|zh\/privacy|ms\/privacy)$/.test(u.pathname)?'.html':'');
  if(!fs.existsSync(path.join(out,f))){errors.push(f);return route.abort();}
  return route.fulfill({path:path.join(out,f),headers:{'Content-Security-Policy':csp}});
 });
 const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.name));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,32))});
 await ctx.addInitScript(()=>{for(const m of ['setItem','removeItem']){const f=Storage.prototype[m];Storage.prototype[m]=function(...a){if(window.__failWrites)throw new DOMException('quota','QuotaExceededError');return f.apply(this,a)}}});
 const base='https://tronsales.ai'+(lang==='en'?'':'/'+lang);
 const read=()=>p.evaluate(()=>window.fbq?.queue?.map(x=>Array.from(x))||[]);
 const load=async suffix=>{await p.goto(base+suffix,{waitUntil:'networkidle'});};
 const click=async()=>{const [popup]=await Promise.all([ctx.waitForEvent('page',{timeout:12000}),p.locator('a[data-wa-intent="demo"]').first().click({timeout:12000})]);await popup.waitForLoadState();await popup.close();};
 const choose=async option=>{await p.locator(`[data-measure="${option}"]`).click({timeout:12000})};
 await load('');assert.equal(loads,0);assert.equal(await p.locator('[data-measure="yes"]').count(),1,'missing opt-in banner in configured build');
 await click();assert.equal(loads,0);await choose('no');await load('');assert.equal(loads,0);await choose('settings');await choose('yes');await p.waitForFunction(()=>window.sdkAttempt,null,{timeout:12000});assert.equal(loads,1);
 await click();const queue=await read();assert.deepEqual(queue.map(x=>[x[0],x[2]]),[['set',false],['init',undefined],['trackSingle','PageView'],['trackSingleCustom','WhatsAppClick']]);assert.deepEqual(queue[3][3],{intent:'demo'});
 const other=await ctx.newPage();await other.goto(base+'/privacy',{waitUntil:'networkidle'});assert.equal(loads,1);await other.locator('[data-measure="settings"]').click({timeout:12000});await other.locator('[data-measure="no"]').click({timeout:12000});await other.close();await p.waitForFunction(()=>!window.fbq||window.fbq.queue.at(-1)[1]==='revoke',null,{timeout:12000});await click();assert.equal(pops,3);assert.equal(loads,1);
 await load('?email=synthetic%40example.test');await choose('settings');await choose('yes');await p.waitForTimeout(240);assert.equal(loads,1);assert.deepEqual(errors,[]);
 // Regression: a saved "yes", then a decline the browser cannot store. It must stay declined
 // through pageshow and storage restores, report no click, and allow a later successful retry.
 await load('');await p.waitForFunction(()=>window.fbq?.queue?.some(x=>x[2]==='PageView'),null,{timeout:12000});
 await p.evaluate(()=>{window.__failWrites=true;});
 await choose('settings');await choose('no');
 assert.match(await p.locator('[role="status"]').innerText(),/could not save|无法保存|tidak dapat menyimpan/,'unsaved decline not explained');
 const revoked=(await read()).length;assert.equal((await read()).at(-1)[1],'revoke');
 await p.evaluate(()=>{dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}));dispatchEvent(new StorageEvent('storage',{key:null}));});
 await p.waitForTimeout(200);await click();
 assert.equal((await read()).length,revoked,'stale yes resurfaced or click was measured after decline');
 await choose('settings');await choose('yes');assert.equal((await read()).length,revoked,'unsaved allow must not grant');
 await p.evaluate(()=>{window.__failWrites=false;});await choose('yes');
 await p.waitForFunction(()=>window.fbq.queue.at(-1)[1]==='grant',null,{timeout:12000});
 await click();assert.deepEqual((await read()).at(-1).slice(0,3)[2],'WhatsAppClick');
 assert.deepEqual(errors,[]);
 console.log(lang,'pass: opt in / decline / view / click / withdraw across tabs / unsafe URL / privacy / no real network');await ctx.close();
 }}finally{await browser.close()}
}
run().catch(e=>{const at=(e.stack||'').split('\n').find(l=>l.includes('pixel.cjs'))||'';console.error(e.message.replace(/\d{8,}/g,'[masked]').slice(0,400),at.trim());process.exitCode=1});