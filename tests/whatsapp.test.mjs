import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,statSync} from 'node:fs';
import {join} from 'node:path';
import {displayNumber,messages,validNumber,whatsappHref} from '../lib/whatsapp.mjs';
const good='60123456789';
test('build guard rejects a missing or malformed business number',()=>{
  for(const bad of [undefined,'','0123456789','+60123456789','60 12-345 6789','6012345678901','123456789012345','601234567','60123456789\n','601234567890 '])
    assert.throws(()=>whatsappHref(bad,'en','demo'),/NEXT_PUBLIC_TRONSALES_WHATSAPP/,String(bad));
  for(const ok of ['60123456789','601123456789'])assert.ok(validNumber(ok));
  assert.equal(displayNumber('601168167466'),'+60 11-6816 7466');
  assert.equal(displayNumber('60123456789'),'+60 12-345 6789');
  assert.throws(()=>displayNumber(''));
});
test('every plan and the privacy contact prefill their own editable message in each language',()=>{
  for(const intent of ['demo','diy','guided','enterprise','privacy'])for(const lang of ['en','zh','ms']){
    const u=new URL(whatsappHref(good,lang,intent));
    assert.equal(u.origin+u.pathname,'https://wa.me/'+good);
    assert.deepEqual([...u.searchParams.keys()],['text']);
    assert.equal(u.searchParams.get('text'),messages[intent][lang]);
    assert.match(u.searchParams.get('text'),/TronSales/);
  }
  assert.notEqual(messages.privacy.en,messages.demo.en);
  for(const intent of Object.keys(messages))assert.deepEqual(Object.keys(messages[intent]).sort(),['en','ms','zh'],intent);
  assert.equal(new Set(Object.values(messages).map(m=>m.ms)).size,Object.keys(messages).length,'one distinct Malay message per intent');
  for(const bad of ['__proto__','toString','lead','']) assert.throws(()=>whatsappHref(good,'en',bad),/Unknown WhatsApp message/);
  for(const lang of ['id','fr','','constructor'])assert.throws(()=>whatsappHref(good,lang,'demo'),/Unknown WhatsApp message/);
});
const root=process.env.EXPORT_DIR||'out';
const pages=dir=>readdirSync(dir).flatMap(f=>{const p=join(dir,f);return statSync(p).isDirectory()?(f==='_next'?[]:pages(p)):f.endsWith('.html')?[p]:[]});
test('exported pages use one number, known intents and cannot be overridden',()=>{
  const numbers=new Set();let count=0;const without=[];const langs=new Set();
  for(const file of pages(root)){
    const html=readFileSync(file,'utf8');
    if(!/(^|\/)(404|_not-found)\.html$/.test(file)&&!html.includes('href="https://wa.me/'))without.push(file);
    for(const m of html.matchAll(/<a\b[^>]*href="(https:\/\/wa\.me\/[^"]+)"[^>]*>/g)){
      count++;const tag=m[0];const u=new URL(m[1].replaceAll('&amp;','&'));
      numbers.add(u.pathname.slice(1));
      const intent=(tag.match(/data-wa-intent="([a-z]+)"/)||[])[1];
      assert.ok(intent&&Object.hasOwn(messages,intent),file+' missing intent');
      const htmlLang=html.slice(0,400).match(/<html lang="([^"]+)"/)?.[1];
      const lang={en:'en','zh-Hans':'zh',ms:'ms'}[htmlLang];
      assert.ok(lang,file+' unknown html lang '+htmlLang);langs.add(lang);
      assert.equal(u.searchParams.get('text'),messages[intent][lang],file+' '+intent);
      assert.match(tag,/target="_blank"/);assert.match(tag,/rel="noopener noreferrer"/);
      assert.equal((tag.match(/\shref=/g)||[]).length,1,'duplicate href');
    }
  }
  assert.deepEqual(without,[],'public page without a WhatsApp contact');
  assert.deepEqual([...langs].sort(),['en','ms','zh']);
  for(const file of pages(root))assert.ok(!/t\.me\/|telegram/i.test(readFileSync(file,'utf8')),file+' Telegram link');
  // Home pages: header, hero, three plans, final CTA, footer (7); each guide: 1. Three languages.
  assert.equal(count,3*(7+4),'unexpected number of WhatsApp links');
  assert.equal(numbers.size,1);assert.ok(validNumber([...numbers][0]));
});
