import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
const root=process.env.EXPORT_DIR || 'out';
const domain='https://tronsales.ai';
const guides=['pricing','whatsapp-setup','whatsapp-automation','privacy'];
const strip=s=>s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
const seen=new Set();
// Every public language: URL prefix, html lang / hreflang code and static home file.
const locales=[['en','','en','index.html'],['zh','/zh','zh-Hans','zh.html'],['ms','/ms','ms','ms.html']];
for(const [code,prefix,lang,homeFile] of locales) {
  const home=strip(readFileSync(join(root,homeFile),'utf8'));
  test(`${lang} homepage FAQ links directly to all sales guides`,()=>{
    const faq=home.match(/<section id="faq"[^>]*>([\s\S]*?)<\/section>/)?.[1] || '';
    for (const slug of guides.filter(s=>s!=='privacy')) {
      assert.ok(faq.includes(`href="${prefix}/${slug}"`), `FAQ is missing ${slug}`);
    }
  });
  for(const slug of guides) test(`${lang} ${slug} accessible, linked, specific and self canonical`,()=>{
    const path=prefix+'/'+slug, file=join(root,path+'.html');
    assert.ok(home.includes(`href="${path}"`),'guide not linked from homepage');
    assert.ok(existsSync(file),'no standalone page');
    const raw=readFileSync(file,'utf8'), html=strip(raw);
    assert.ok(html.includes(`<html lang="${lang}"`));
    assert.ok(html.includes(`rel="canonical" href="${domain+path}"`));
    assert.ok(html.includes(`property="og:url" content="${domain+path}"`));
    assert.ok(!/noindex|Telegram|t\.me\/|vercel\.app|presale_copyabc_bot/i.test(html));
    assert.ok(!raw.includes('\u200b'),'invisible break characters in served text');
    assert.equal((html.match(/<h1\b/g)||[]).length,1);
    assert.ok((html.match(/<h2\b/g)||[]).length>=3);
    const alternates=[...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)].map(m=>[m[1],m[2]]);
    assert.deepEqual(Object.fromEntries(alternates),{...Object.fromEntries(locales.map(([,base,locale])=>[locale,domain+base+'/'+slug])),'x-default':domain+'/'+slug});
    assert.equal(alternates.length,locales.length+1,'duplicate hreflang');
    assert.ok(html.includes(`href="${prefix||'/'}"`));
    for(const [other,base,locale] of locales) assert.ok(new RegExp(`<a [^>]*href="${base}/${slug}" hreflang="${locale}"`,'i').test(html),`${code} ${slug} must link to the ${other} version of the same topic`);
    assert.equal((html.match(/href="https:\/\/wa.me\//g)||[]).length,1);
    const graphs=[...raw.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    assert.equal(graphs.length,1);
    const nodes=JSON.parse(graphs[0][1])['@graph'];
    const web=nodes.find(n=>n['@type']==='WebPage');
    assert.equal(web.url,domain+path);assert.equal(web.inLanguage,lang);
    assert.ok(!seen.has(web.name)&&!seen.has(web.description));seen.add(web.name);seen.add(web.description);
    assert.ok(html.includes('<title>'+web.name+'</title>'));
    assert.ok(html.includes(`name="description" content="${web.description}"`));
    const crumbs=nodes.find(n=>n['@type']==='BreadcrumbList');
    assert.deepEqual(crumbs.itemListElement.map(n=>n.item), [domain+(prefix||'/'),domain+path]);
    for(const c of crumbs.itemListElement)assert.ok(html.includes('>'+c.name+'<'));
    const visible=html.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ');
    const facts={
      en:{pricing:['RM 500 per month','RM 6,000 per year','reference prices'],'whatsapp-setup':['WhatsApp Business','verification codes','human'],'whatsapp-automation':['AI sales agent','follow up','person','Penang','example'],privacy:['Meta Pixel','withdraw','WhatsApp']},
      zh:{pricing:['每月 RM 500','每年 RM 6,000','参考价'],'whatsapp-setup':['WhatsApp Business','验证码','人工'],'whatsapp-automation':['AI 销售','跟进','真人','槟城','示例'],privacy:['Meta Pixel','撤回','WhatsApp']},
      ms:{pricing:['RM 500 sebulan','RM 6,000 setahun','Ini harga rujukan. Pelan dan harga sebenar akan disahkan semasa demo mengikut keperluan anda.'],'whatsapp-setup':['WhatsApp Business','kod pengesahan','staf'],'whatsapp-automation':['ejen jualan AI','susulan','Staf','Pulau Pinang','contoh'],privacy:['Meta Pixel','menarik balik','WhatsApp']},
    }[code][slug];
    for(const fact of facts)assert.ok(visible.includes(fact),fact);
  });
}
