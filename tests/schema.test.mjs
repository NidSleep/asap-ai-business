import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
const base=process.env.EXPORT_DIR ?? 'out';
const site='https://tronsales.ai/';
const question={en:'What does TronSales cost in Malaysia?','zh-Hans':'TronSales 在马来西亚怎么收费？',ms:'Berapa harga TronSales di Malaysia?'};
for(const [file,path,lang] of [['index.html','','en'],['zh.html','zh','zh-Hans'],['ms.html','ms','ms']]) {
  test(`${lang}: branded search graph, accurate preview cards and visible customer answers`,()=>{
    const html=readFileSync(join(base,file),'utf8');
    const raw=html.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)?.[1];
    assert.ok(raw,'missing structured data');
    const data=JSON.parse(raw);
    assert.equal(data['@context'],'https://schema.org');
    const nodes=Object.fromEntries(data['@graph'].map(n=>[n['@type'],n]));
    assert.equal(nodes.Organization.url,site);
    assert.equal(nodes.Organization.name,'TronSales');
    assert.equal(nodes.Organization.logo.url,site+'icon.png');
    assert.equal(nodes.WebSite.url,site);
    assert.equal(nodes.WebSite.publisher['@id'],nodes.Organization['@id']);
    assert.equal(nodes.WebPage.isPartOf['@id'],nodes.WebSite['@id']);
    assert.equal(nodes.WebPage.url,site+path);
    assert.equal(nodes.WebPage.inLanguage,lang);
    assert.equal(nodes.WebPage.mainEntity['@id'],nodes.Service['@id']);
    assert.equal(nodes.Service.provider['@id'],nodes.Organization['@id']);
    assert.ok(nodes.Organization.description?.includes('TronSales'),'entity needs a plain description');
    const cp=nodes.Organization.contactPoint;
    assert.equal(cp['@type'],'ContactPoint');assert.match(cp.telephone,/^\+601\d{8,9}$/);
    assert.equal(cp.url,'https://wa.me/'+cp.telephone.slice(1));
    assert.ok(html.includes('href="https://wa.me/'+cp.telephone.slice(1)+'?'),'contact number must match the visible WhatsApp links');
    assert.doesNotMatch(raw,/aggregateRating|reviewCount|"price"|vercel\.app|<|85%/);
    const meta=Object.fromEntries([...html.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]+)"/g)].map(m=>m.slice(1,3)));
    assert.equal(new URL(meta['og:url']).href,site+path);
    assert.equal(meta['og:title'],nodes.WebPage.name);
    assert.equal(meta['description'],nodes.WebPage.description);
    assert.equal(meta['og:image'],site+'tronsales-social.png');
    assert.equal(meta['twitter:image'],meta['og:image']);
    assert.equal(meta['twitter:card'],'summary_large_image');
    assert.ok(meta['og:image:alt'].includes('tronsales.ai')&&meta['og:image:alt']!=='TronSales','describe the preview image');
    assert.ok(meta.robots.includes('index, follow'));
    const visible=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
    assert.match(visible,/data-nosnippet/);
    assert.ok(visible.includes(question[lang]));
    // The one Malay-specific claim appears in the Malay FAQ only.
    // FAQ items are nested <section>s, so take everything from the FAQ to the end of <main>.
    const faqHtml=(visible.split('<section id="faq"')[1]||'').split('</main>')[0];
    assert.equal(faqHtml.includes('Boleh AI balas pelanggan dalam Bahasa Melayu?'),lang==='ms');
    if(lang==='ms')assert.ok(faqHtml.includes('Bahasa Melayu, Bahasa Inggeris dan Bahasa Cina'));
    assert.deepEqual(nodes.WebSite.inLanguage,['en','zh-Hans','ms']);
    assert.ok(!('sameAs' in nodes.Organization),'sameAs only for real profiles');
    assert.equal(meta['og:locale'],{en:'en_MY','zh-Hans':'zh_MY',ms:'ms_MY'}[lang]);
    const alt=[...html.matchAll(/<meta property="og:locale:alternate" content="([^"]+)"/g)].map(m=>m[1]).sort();
    assert.deepEqual(alt,['en_MY','ms_MY','zh_MY'].filter(l=>l!==meta['og:locale']));
    assert.ok(visible.includes('RM 6,000') && visible.includes('RM 500'));
  });
}
