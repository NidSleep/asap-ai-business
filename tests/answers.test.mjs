import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
const root=process.env.EXPORT_DIR || 'out';
const domain='https://tronsales.ai';
const guides=['pricing','whatsapp-setup','whatsapp-automation','privacy'];
const strip=s=>s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
const seen=new Set();
for(const prefix of ['', '/zh']) {
  const cn=!!prefix, lang=cn?'zh-Hans':'en';
  const home=strip(readFileSync(join(root,cn?'zh.html':'index.html'),'utf8'));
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
    assert.equal((html.match(/<h1\b/g)||[]).length,1);
    assert.ok((html.match(/<h2\b/g)||[]).length>=3);
    for(const [locale,base] of [['en',''],['zh-Hans','/zh'],['x-default','']]){
      assert.ok(html.includes(`hrefLang="${locale}" href="${domain+base+'/'+slug}"`)||html.includes(`hreflang="${locale}" href="${domain+base+'/'+slug}"`));
    }
    assert.ok(html.includes(`href="${prefix||'/'}"`));
    assert.ok(html.includes(`href="${cn?'':'/zh'}/${slug}"`));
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
      pricing: cn?['每月 RM 500','每年 RM 6,000','参考价']:['RM 500 per month','RM 6,000 per year','reference prices'],
      'whatsapp-setup': cn?['WhatsApp Business','验证码','人工']:['WhatsApp Business','verification codes','human'],
      'whatsapp-automation': cn?['AI 销售','跟进','真人','槟城','示例']:['AI sales agent','follow up','person','Penang','example'],
      privacy: cn?['Meta Pixel','撤回','WhatsApp']:['Meta Pixel','withdraw','WhatsApp'],
    }[slug];
    for(const fact of facts)assert.ok(visible.includes(fact),fact);
  });
}
