import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
const load=async()=>{
  assert.ok(existsSync('lib/measurement.mjs'),'missing consent-gated measurement');
  return import('../lib/measurement.mjs');
};
const id='123456789012345';
const url='https://tronsales.ai/';
test('only a configured production URL with an affirmative choice can load Meta',async()=>{
  const {canMeasure}=await load();
  for(const choice of ['no',null,'yesplease',undefined])assert.equal(canMeasure(id,choice,url,''),false);
  for(const invalid of ['',undefined,'123a',id+' '])assert.equal(canMeasure(invalid,'yes',url,''),false);
  for(const unsafe of ['https://preview.vercel.app/',url+'privacy',url+'zh/privacy',url+'ms/privacy',url+'ms/whatsapp-automation',url+'msx',url+'?email=person',url+'?utm_source=person%40example.org',url+'#secret',url+'staff'])assert.equal(canMeasure(id,'yes',unsafe,''),false);
  assert.equal(canMeasure(id,'yes',url,'https://another.test/?name=private'),false);
  for(const safe of [url,url+'zh',url+'zh/pricing',url+'ms',url+'ms/pricing',url+'ms/whatsapp-setup',url+'whatsapp-setup',url+'?utm_source=facebook&fbclid=ABC_123#faq'])assert.equal(canMeasure(id,'yes',safe,''),true);
});
test('consented manual events only: one view and a custom outbound click, never a lead',async()=>{
  const {createMeter}=await load();
  const events=[];let loads=0;
  const meter=createMeter(id,()=>{loads++;return (...args)=>events.push(args)});
  meter.sync('no',url,'');meter.click('no',url,'','demo');assert.equal(loads,0);
  meter.sync('yes',url,'');meter.sync('yes',url,'');assert.equal(loads,1);
  meter.click('yes',url,'','enterprise');meter.click('yes',url,'','not-an-intent');
  meter.click('yes',url+'?private=true','','demo');meter.click('no',url,'','demo');
  meter.sync('no',url,'');meter.click('no',url,'','demo');
  assert.deepEqual(events,[['set','autoConfig',false,id],['init',id],['trackSingle',id,'PageView'],
    ['trackSingleCustom',id,'WhatsAppClick',{intent:'enterprise'}],['consent','revoke']]);
});
test('an unsaved decline beats an older stored yes until a later write succeeds',async()=>{
  const {createChoice}=await load();
  const data=new Map([['k','yes']]);let fail=true;
  const storage={getItem:k=>data.has(k)?data.get(k):null,setItem:(k,v)=>{if(fail)throw new Error('quota');data.set(k,v)},removeItem:k=>{if(fail)throw new Error('quota');data.delete(k)}};
  const choice=createChoice(()=>storage,'k');
  assert.equal(choice.read(),'yes');
  assert.equal(choice.write('no'),false);
  for(let i=0;i<3;i++)assert.equal(choice.read(),'no','pageshow/storage restore must not resurrect the stale yes');
  assert.equal(choice.write('yes'),false);assert.equal(choice.read(),'no','an unsaved allow is not consent');
  fail=false;
  assert.equal(choice.write('yes'),true);assert.equal(choice.read(),'yes','retry can re-authorise once saved');
  assert.equal(choice.write('no'),true);assert.equal(choice.read(),'no');
  data.set('k','yes');assert.equal(choice.read(),'yes','a saved choice from another tab is honoured when nothing is pending');
  const kept=new Map([['k','no']]);let off=false;
  const s2={getItem:k=>kept.get(k)??null,setItem:(k,v)=>{if(off)throw new Error('quota');kept.set(k,v)},removeItem:k=>{if(off)throw new Error('quota');kept.delete(k)}};
  const c2=createChoice(()=>s2,'k');off=true;
  assert.equal(c2.write('yes'),false);assert.equal(kept.get('k'),'no','a failed allow must not erase a saved decline');
  const broken=createChoice(()=>{throw new Error('blocked')},'k');
  assert.equal(broken.read(),'no');assert.equal(broken.write('yes'),false);assert.equal(broken.read(),'no');
});
test('meter revokes and never reports a click after an unsaved decline',async()=>{
  const {createMeter,createChoice}=await load();
  const events=[];const data=new Map([['k','yes']]);let fail=false;
  const storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>{if(fail)throw new Error('quota');data.set(k,v)},removeItem:()=>{if(fail)throw new Error('quota')}};
  const choice=createChoice(()=>storage,'k');
  const meter=createMeter(id,()=>(...a)=>events.push(a));
  meter.sync(choice.read(),url,'');
  fail=true;choice.write('no');meter.sync(choice.read(),url,'');
  meter.sync(choice.read(),url,''); // pageshow
  meter.sync(choice.read(),url,''); // storage event
  meter.click(choice.read(),url,'','demo');
  assert.deepEqual(events.map(e=>e.slice(0,2)),[['set','autoConfig'],['init',id],['trackSingle',id],['consent','revoke']]);
});
test('SDK restricted to the Meta host and collector, no unconditional noscript beacon',()=>{
  const h=JSON.parse(readFileSync('vercel.json','utf8')).headers[0].headers;
  const policy=h.find(x=>x.key==='Content-Security-Policy').value;
  assert.ok(policy.split(';').find(d=>d.includes('script-src')).includes('https://connect.facebook.net'));
  for (const kind of ['connect-src','img-src']) assert.ok(policy.split(';').find(d=>d.includes(kind)).includes('https://www.facebook.com/tr'));
  assert.ok(!policy.includes('*.facebook'));
  for(const file of ['index.html','zh.html','ms.html','privacy.html','zh/privacy.html','ms/privacy.html']){
    const html=readFileSync((process.env.EXPORT_DIR || 'out')+'/'+file,'utf8');
    assert.ok(!/<(?:img|script|link)[^>]+(?:src|href)="https:\/\/(?:www\.facebook\.com|connect\.facebook\.net)/i.test(html));
  }
});
