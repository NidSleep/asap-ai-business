import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
const root=process.env.EXPORT_DIR ?? 'out';
const origin='https://tronsales.ai';
const topics=['', '/pricing', '/whatsapp-setup', '/whatsapp-automation', '/privacy'];
// One group per page: en, zh-Hans, ms (in sitemap order).
const pairs=topics.map(suffix=>[origin+(suffix||'/'),origin+'/zh'+suffix,origin+'/ms'+suffix]);
const targets=pairs.flat();
function read(file) {
  assert.ok(existsSync(join(root,file)), `missing ${file}`);
  return readFileSync(join(root,file),'utf8');
}

test('robots allows the public site and identifies the production sitemap',()=>{
  const txt=read('robots.txt');
  assert.match(txt,/^User-agent: \*$/mi);
  assert.match(txt,/^Allow: \/$/mi);
  assert.doesNotMatch(txt,/^Disallow: \//mi);
  assert.match(txt,/^Sitemap: https:\/\/tronsales\.ai\/sitemap\.xml$/mi);
});

test('sitemap contains only the published canonical pages with reciprocal alternates in every language',()=>{
  const xml=read('sitemap.xml');
  assert.match(xml,/xmlns:xhtml="http:\/\/www.w3.org\/1999\/xhtml"/);
  assert.deepEqual([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]),targets);
  const entries=[...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)];
  assert.equal(entries.length,targets.length);
  assert.equal(targets.length,15,'5 pages × 3 languages');
  for(const [,entry] of entries) {
    const links = Object.fromEntries([...entry.matchAll(/<xhtml:link[^>]*?hreflang="([^"]+)"[^>]*?href="([^"]+)"/gi)].map(m=>m.slice(1,3)));
    const url=entry.match(/<loc>(.*?)<\/loc>/)[1];
    const [en,zh,ms]=pairs.find(pair=>pair.includes(url));
    assert.deepEqual(links, {en, 'zh-Hans':zh, ms, 'x-default':en});
  }
});