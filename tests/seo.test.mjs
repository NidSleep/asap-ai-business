// Run after `npm run build`: node --test tests/seo.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';
const base = process.env.EXPORT_DIR ?? 'out';
const read = file => readFileSync(join(base, file), 'utf8');
const origin = 'https://tronsales.ai';
const pages = [
  ['en', 'index.html', '/', 'Stop losing customers', 'AI sales'],
  ['zh-Hans', 'zh.html', '/zh', '别再因为回复慢', '销售'],
  ['ms', 'ms.html', '/ms', 'Jangan hilang pelanggan', 'Jualan'],
];
const site = {en:'website','zh-Hans':'官网',ms:'laman web'};
const attrs = (text,tag) => [...text.matchAll(new RegExp(`<${tag}\\b([^>]*)>`, 'gi'))].map(m =>
  Object.fromEntries([...m[1].matchAll(/([\w-]+)="([^"]*)"/g)].map(x => [x[1].toLowerCase(),x[2]])));
for (const [lang, file, path, headline, topic] of pages) {
  test(`${path} is a real localized HTML page with its own canonical and reciprocal links`, () => {
    assert.ok(existsSync(join(base,file)), `missing static ${file}`);
    const html = read(file).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    assert.equal(attrs(html,'html')[0].lang, lang);
    const links=attrs(html,'link');
    // Next emits a bare origin for root. Require absolute URLs and compare
    // browser-parsed destinations, retaining path, query and fragment checks.
    assert.deepEqual(links.filter(l=>l.rel==='canonical').map(l=>new URL(l.href).href),[origin+path]);
    const alternates=links.filter(l=>l.rel==='alternate' && l.hreflang);
    assert.equal(alternates.length,4);
    assert.deepEqual(Object.fromEntries(alternates.map(l=>[l.hreflang,new URL(l.href).href])),{en:origin+'/', 'zh-Hans':origin+'/zh', ms:origin+'/ms', 'x-default':origin+'/'});
    const title = html.match(/<title>(.*?)<\/title>/i)?.[1] ?? '';
    for (const keyword of ['TronSales','WhatsApp',topic]) assert.ok(title.toLowerCase().includes(keyword.toLowerCase()), title);
    const h1=[...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
    assert.equal(h1.length,1); assert.ok(h1[0][1].includes(headline));
    const anchors=attrs(html,'a');
    for(const [code,,target] of pages) assert.ok(anchors.some(a=>a.hreflang===code&&a.href===target),`missing ${code} language link`);
    const book = anchors.filter(a=>a.href?.startsWith('https://wa.me/'));
    assert.equal(book.length,7,'header, hero, three plans, final CTA and footer contact must all reach WhatsApp');
    assert.equal(new Set(book.map(a=>new URL(a.href).pathname)).size,1);
    for (const a of book) {
      const u=new URL(a.href);
      assert.ok(/^\/601\d{8,9}$/.test(u.pathname));
      if(process.env.NEXT_PUBLIC_TRONSALES_WHATSAPP) assert.ok(u.pathname==='/'+process.env.NEXT_PUBLIC_TRONSALES_WHATSAPP);
      assert.deepEqual([...u.searchParams.keys()], ['text']);
      const message=u.searchParams.get('text');
      assert.ok(message.includes('TronSales') && message.includes(site[lang]));
      assert.ok(!/https?:|@|\d{6}|fbclid|utm_/i.test(message));
      assert.ok(a.target==='_blank' && a.rel.includes('noreferrer'));
    }
    assert.ok(!/t\.me\/|presale_copyabc_bot|telegram/i.test(html));
    for (const price of ['RM 500','RM 6,000']) assert.ok(html.includes(price));
    assert.doesNotMatch(html, /wave-mind-landing\.vercel\.app|noindex|Wave AI/i);
    assert.ok(!html.includes('\u200b'),'invisible break characters in served text');
  });
}
