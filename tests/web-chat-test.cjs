// node web-chat-test.cjs [http://127.0.0.1:3000] — mock routes only; no provider calls.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require('playwright');
const site = require('node:path').resolve(__dirname,'..');
const origin = new URL(process.argv[2] || 'http://127.0.0.1:3000').origin;
assert.match(origin, /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/);

// With no server argument use the real component and language provider, bundled in memory.
function fixture() {
  assert.ok(fs.existsSync(`${site}/components/site/web-chat.tsx`), 'WebChat component missing');
  const { outputFiles } = require('esbuild').buildSync({
    stdin: { resolveDir: __dirname, loader: 'tsx', contents: `
      import {createRoot} from 'react-dom/client'; import {LangProvider} from '@/lib/i18n';
      import {WebChat} from '@/components/site/web-chat'; createRoot(document.getElementById('root')).render(
        <LangProvider lang={location.pathname==='/zh'?'zh':'en'}><WebChat/></LangProvider>);` },
    alias: { '@': site }, nodePaths: [site + '/node_modules'], jsx: 'automatic',
    write: false, bundle: true, outfile: 'fixture.js', minify: true,
  });
  const asset = ext => outputFiles.find(file => file.path.endsWith(ext)).text;
  const tokens = fs.readFileSync(site + '/app/globals.css', 'utf8').match(/:root\s*\{[^}]+\}/)[0];
  return `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${tokens}*{box-sizing:border-box;margin:0}body{font:16px sans-serif}button,textarea{font:inherit;border:0;background:none;color:inherit}${asset('.css')}</style><div id="root"></div><script>${asset('.js').replaceAll('</script','<\\/script')}</script>`;
}

async function run(browser, html, lang) {
  const zh = lang === 'zh', calls = [], errors = [];
  const page = await browser.newPage({ serviceWorkers: 'block', viewport: zh ? {width:320,height:560} : {width:1200,height:800} });
  page.setDefaultTimeout(15000);
  await page.clock.install();
  page.on('pageerror', e => errors.push(e.message));
  const reply = ['<img src=x onerror=alert(1)>', 'Second mock part'];
  let status = 200, gate, release;
  const hold = () => { gate = new Promise(resolve => {release = () => {gate = null;resolve()}}) };
  await page.addInitScript(() => {
    const native = window.fetch;
    window.fetch = (url, opts) => {
      if (String(url).includes('/api/tronsales-web/') && (opts?.credentials !== 'same-origin' || opts?.cache !== 'no-store')) throw Error('Unsafe fetch');
      return native(url,opts);
    };
  });
  await page.route('**/*', async route => {
    const req = route.request(), url = new URL(req.url());
    if (url.origin !== origin) return route.abort();
    if (!url.pathname.startsWith('/api/')) {
      if (!html && req.method() === 'GET') return route.continue();
      return html && req.isNavigationRequest() ? route.fulfill({contentType:'text/html', body:html}) : route.abort();
    }
    calls.push([url.pathname,req.method(),req.postDataJSON(),req.headers()['x-csrf-token']]);
    const action = url.pathname.split('/').pop();
    const json = action === 'message' ? {parts:status === 299 ? [] : reply} : {csrf:'test-'+action};
    if (gate) await gate;
    return route.fulfill({status:status===299?200:status,json});
  });
  await page.goto(origin + (zh ? '/zh' : '/'));
  const launch = page.locator('[aria-controls="tron-chat"]'), dialog = page.locator('#tron-chat');
  const consent = dialog.getByRole('button',{name:zh?'同意并开始对话':'Agree and start chat'});
  const field = dialog.getByRole('textbox');
  await launch.click(); await consent.waitFor();
  assert.ok(await dialog.evaluate(el => {
    const r = el.getBoundingClientRect();
    return r.width <= 390 && r.x > 0 && r.right < innerWidth && r.bottom < innerHeight &&
      getComputedStyle(el).getPropertyValue('--gutter').trim() !== '';
  }), 'Actual production CSS must style and position the chat dialog');
  const text = await dialog.innerText();
  for (const term of zh ? ['OpenAI','30 天','30 分钟','密码','预约'] : ['OpenAI','30 days','30 minutes','passwords','appointment']) assert.ok(text.includes(term),term);
  assert.equal(await field.count(),0);
  await page.keyboard.press('Escape'); await dialog.waitFor({state:'hidden'});
  await page.waitForSelector('[aria-controls="tron-chat"]:focus');
  await launch.click(); assert.deepEqual(calls,[]);
  const log = dialog.getByRole('log'), alert = dialog.getByRole('alert');
  status=403; await consent.click(); await alert.waitFor();
  assert.match(await alert.innerText(),/unavailable|暂时/);
  assert.equal(await field.count(),0);
  assert.deepEqual(calls.splice(0),[['/api/tronsales-web/session','POST',{consent:true,lang},undefined]]);
  status=200;
  await consent.evaluate(b => {b.click(); b.click()}); await field.waitFor();
  assert.deepEqual(calls,[['/api/tronsales-web/session','POST',{consent:true,lang},undefined]]);
  const send = dialog.getByRole('button',{name:zh?'发送':'Send',exact:true});
  const clear = dialog.getByRole('button',{name:zh?'清空对话':'Clear chat'});
  const checkTargets = async () => assert.ok(await dialog.locator('a,button,textarea').evaluateAll(els => els.every(el => {
    const r=el.getBoundingClientRect(); return r.width>=44 && r.height>=44 && r.x>=0 && r.right<=innerWidth && r.bottom<=innerHeight;
  })));
  assert.match(await dialog.getByRole('link').getAttribute('href'),/^https:\/\/t\.me\//);
  await checkTargets(); assert.equal(await field.getAttribute('maxlength'),'600');
  if (zh) { await page.setViewportSize({width:320,height:238}); await checkTargets(); }
  await field.fill('  '); assert.ok(await send.isDisabled());
  const question = zh?'如何接入？':'How does setup work?';
  await field.fill(question); await field.dispatchEvent('keydown',{key:'Enter',isComposing:true});
  assert.equal(calls.length,1); hold();
  await field.evaluate(el=>{el.form.requestSubmit();el.form.requestSubmit()});
  await dialog.getByRole('status').waitFor(); assert.ok(await clear.isDisabled());
  await page.clock.fastForward(47000); // Still inside the relay's 48s window.
  assert.ok(await clear.isDisabled(), 'browser aborted before relay deadline'); release();
  await log.getByText(reply[1]).waitFor(); assert.ok((await log.innerText()).includes(reply[0]));
  assert.equal(await log.locator('img,a').count(),0); assert.equal(calls.length,2);
  const [, , {requestId}] = calls[1]; assert.match(requestId,/^[a-f\d-]{36}$/);
  assert.deepEqual(calls[1],['/api/tronsales-web/message','POST',{text:question,requestId},'test-session']);
  await field.fill('draft'); status=503; await clear.click(); await alert.waitFor();
  assert.ok((await log.innerText()).includes(reply[1])); assert.equal(await field.inputValue(),'draft');
  status=200; hold(); await clear.evaluate(b=>{b.click();b.click()}); await dialog.getByRole('status').waitFor();
  assert.ok(await send.isDisabled()); await field.press('Enter'); await page.keyboard.press('Escape');
  await launch.click(); assert.ok(await clear.isDisabled()); release(); await dialog.getByRole('status').waitFor({state:'hidden'});
  assert.equal(calls.length,4); assert.deepEqual(calls[3],['/api/tronsales-web/reset','POST',{},'test-session']);
  assert.equal(await field.inputValue(),''); assert.ok(!(await log.innerText()).includes(reply[1]));
  for (const [code,hint] of [[422,/sensitive|敏感/],[429,/limit|上限/],[503,/unavailable|暂时/],[299,/unavailable|暂时/],[403,/unavailable|暂时/],[410,/expired|过期/]]) {
    status=code; await field.fill(`retry ${code}`); await field.press('Enter');
    await alert.filter({hasText:hint}).waitFor(); assert.equal(calls.at(-1)[3],'test-reset');
    if (code===410) { await consent.waitFor(); status=200; await consent.click(); await field.waitFor(); }
    assert.equal(await field.inputValue(),`retry ${code}`);
  }
  assert.equal(calls.length,11);
  const expiredId = calls.at(-2)[2].requestId;
  const failedSend = async (code, text) => {
    status=code; await field.fill(text); await field.press('Enter');
    await alert.filter({hasText:/unavailable|暂时/}).waitFor();
    assert.equal(await field.inputValue(),text);
    return calls.at(-1)[2].requestId;
  };
  const retryId = await failedSend(503,'retry 410');
  assert.notEqual(retryId,expiredId,'expired session must drop the pending ID');
  assert.equal(await failedSend(299,' retry 410 '),retryId,'retry after 503');
  status=200; hold();
  const pending = page.waitForRequest('**/api/tronsales-web/message');
  await send.click(); await pending; await dialog.getByRole('status').waitFor();
  await page.clock.fastForward(56000);
  assert.ok(await send.isDisabled(),'browser should outlast the 55s host deadline');
  await page.clock.fastForward(5000); await alert.waitFor(); release();
  assert.equal(calls.at(-1)[2].requestId,retryId,'retry after malformed success');
  assert.equal(calls.length,14,'no automatic retries');
  await send.click(); await log.getByText(reply[1]).waitFor();
  assert.equal(calls.at(-1)[2].requestId,retryId,'retry after timeout');
  assert.equal(await field.inputValue(),'');
  const nextId = await failedSend(503,'retry 410');
  assert.notEqual(nextId,retryId,'successful message must drop the pending ID');
  status=200; await clear.click(); await log.getByText(reply[1]).waitFor({state:'hidden'});
  const resetId = await failedSend(503,'retry 410');
  assert.notEqual(resetId,nextId,'reset must drop the pending ID');
  assert.notEqual(await failedSend(503,'different question'),resetId,'different message needs a distinct ID');
  assert.equal(calls.length,19); assert.deepEqual(errors,[]); await page.close();
  console.log(lang,'mock consent, delayed reply, reset, errors, re-consent, manual retries OK');
}
(async () => {
  const html = process.argv[2] ? null : fixture();
  const local = `${require('node:os').homedir()}/.cache/ms-playwright/chromium_headless_shell-1187/chrome-linux/headless_shell`;
  const executablePath = process.env.CHROMIUM_PATH || (!fs.existsSync(chromium.executablePath()) && fs.existsSync(local) ? local : undefined);
  const browser = await chromium.launch({executablePath,args:['--disable-background-networking']});
  try { for (const lang of ['en','zh']) await run(browser,html,lang); } finally { await browser.close(); }
})().catch(e => {console.error(e);process.exitCode=1});
