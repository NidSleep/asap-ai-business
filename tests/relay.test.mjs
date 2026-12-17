import test from 'node:test';
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {forward} from '../lib/relay.mjs';

const key=randomBytes(36).toString('base64url');
const env={TRON_WEB_GATE:'on', TRON_WEB_GATEWAY_KEY:key, TRON_WEB_ENDPOINT:'https://chat.example.invalid/tron-web'};
const req=(route='session',opts={})=>new Request(`https://tronsales.ai/api/tronsales-web/${route}`,{method:'POST',headers:{'Content-Type':'application/json',origin:'https://tronsales.ai','x-vercel-forwarded-for':'192.0.2.40',...opts},body:JSON.stringify({consent:true,lang:'en'})});

test('off by default; rejects invalid origin, addresses and paths without contacting upstream',async()=>{
 let called=false;const transport=async()=>{called=true;throw Error()};
 for(const [request,config,status] of [[req(),{},503],[req(),{...env,TRON_WEB_ENDPOINT:'http://example.invalid/tron-web'},503],[req('reset',{origin:'null'}),env,403],[req('other'),env,404],[req('session',{'x-vercel-forwarded-for':''}),env,403],[req('session',{'content-type':'text/plain'}),env,415]]){
  const r=await forward(request,config,transport);assert.equal(r.status,status);assert.equal(r.headers.get('cache-control'),'no-store');
  if(status===403)assert.deepEqual(await r.json(),{error:'unavailable'});
 }
 assert.equal(called,false);
});

test('upstream access denials are unavailable, not expired sessions',async()=>{
 const token=randomBytes(32).toString('base64url');
 const auth={cookie:`__Host-tronsales-web=${token}`,'x-csrf-token':token};
 for(const action of ['session','message','reset']){
  for(const error of ['access','relay','invalid_origin']){
   const r=await forward(req(action,auth),env,async()=>Response.json({error},{status:403}));
   assert.equal(r.status,403);assert.deepEqual(await r.json(),{error:'unavailable'});
  }
 }
 const expired=await forward(req('message',auth),env,async()=>Response.json({error:'expired'},{status:410}));
 assert.equal(expired.status,410);assert.deepEqual(await expired.json(),{error:'expired'});
});

test('only forwards an isolated cookie, CSRF and pseudonymous limit key to a fixed path',async()=>{
 const value=randomBytes(32).toString('base64url');
 const r=await forward(req('session',{'X-Tron-Client':'visitor','X-Tron-Web-Key':'visitor','Authorization':'client','cookie':`other=xx; __Host-tronsales-web=${value}`}),env,async (url,init)=>{
  assert.equal(String(url),'https://chat.example.invalid/tron-web/api/tronsales-web/session');
  const h=new Headers(init.headers);assert.equal(h.get('X-Tron-Web-Key')===key,true);assert.match(h.get('X-Tron-Client'),/^[a-f0-9]{64}$/);
  assert.equal(h.get('cookie')===`__Host-tronsales-web=${value}`,true);assert(!h.has('authorization'));assert(!h.has('x-vercel-forwarded-for'));assert.equal(init.redirect,'error');
  return Response.json({csrf:value},{headers:{'set-cookie':`__Host-tronsales-web=${value}; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=1800`}});
 });
 assert.equal(r.status,200);assert.equal((await r.json()).csrf===value,true);assert(r.headers.get('set-cookie').includes('HttpOnly'));assert(!r.headers.has('X-Tron-Web-Key'));
});

test('malformed responses, redirects, excess bytes and upstream errors fail closed',async()=>{
 for(const res of [new Response('<html>'),Response.json({parts:['not an expected session result']}),Response.json({csrf:'xx',extra:'bad'}),new Response(null,{status:302}),Response.json({},{status:500})]){
  const r=await forward(req(),env,async()=>res);assert.equal(r.status,503);assert.equal(JSON.stringify(await r.json()).includes('bad'),false);
 }
 const a=req();const large=new Request(a.url,{method:'POST',headers:a.headers,body:'0'.repeat(10000)});assert.equal((await forward(large,env,()=>{throw Error()})).status,413);
});
