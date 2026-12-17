// Server-only relay: no API key, chat storage, client-provided origin or destination.
import {createHmac} from 'node:crypto';
import {isIP} from 'node:net';

const origin='https://tronsales.ai';
const cookieName='__Host-tronsales-web';
const headers={'cache-control':'no-store','x-robots-tag':'noindex, nofollow','x-content-type-options':'nosniff'};
const fail=status=>Response.json({error:({410:'expired',422:'private',429:'limit'})[status]||'unavailable'},{status,headers});
const token=/^[a-zA-Z0-9_-]{43}$/;

async function limited(message,max){
  if (!message.body || Number(message.headers.get('content-length'))>max) return null;
  const reader=message.body.getReader();
  let length=0; const chunks=[];
  try {
    for(;;){
      const {done,value}=await reader.read();
      if(done) return Buffer.concat(chunks,length);
      length+=value.length;
      if(length>max){await reader.cancel();return null;}
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
}

export async function forward(req,env,transport=fetch){
  try {
    const key=env.TRON_WEB_GATEWAY_KEY;
    if(env.TRON_WEB_GATE!=='on'||typeof key!=='string'||!/^[A-Za-z0-9_-]{40,128}$/.test(key))return fail(503);
    const dest=new URL(env.TRON_WEB_ENDPOINT);
    if(dest.protocol!=='https:'||dest.port||dest.username||dest.password||dest.search||dest.hash||dest.pathname!=='/tron-web') return fail(503);
    const url=new URL(req.url);
    const path=url.pathname.match(/^\/api\/tronsales-web\/(session|reset|message)$/);
    if(!path||url.search||url.hash) return fail(404);
    if(req.method!=='POST') return fail(405);
    if(url.origin!==origin||req.headers.get('origin')!==origin||!['same-origin',null].includes(req.headers.get('sec-fetch-site')))return fail(403);
    if(req.headers.get('content-type')?.split(';')[0].trim().toLowerCase()!=='application/json'||req.headers.has('content-encoding')) return fail(415);
    // Use only the platform-authenticated address. Never forward a raw IP or arbitrary headers.
    const ip=req.headers.get('x-vercel-forwarded-for');
    if(!ip||!isIP(ip)) return fail(403);
    const client=createHmac('sha256',key).update('rate:'+ip).digest('hex');
    const h=new Headers({'content-type':'application/json',origin,'X-Tron-Client':client,'X-Tron-Web-Key':key});
    const cookie=(req.headers.get('cookie')||'').split(/;\s*/).find(v=>v.startsWith(cookieName+'='));
    const csrf=req.headers.get('x-csrf-token');
    if(cookie&&token.test(cookie.slice(cookieName.length+1)))h.set('cookie',cookie);
    if(csrf&&token.test(csrf))h.set('x-csrf-token',csrf);
    if(path[1]!=='session'&&(!h.has('x-csrf-token')||!h.has('cookie')))return fail(410);
    const body=await limited(req,4096);
    if(!body)return fail(413);
    const response=await transport(dest.href+url.pathname,{method:'POST',headers:h,body,cache:'no-store',redirect:'error',signal:AbortSignal.timeout(48000)});
    if(response.status!==200)return fail([400,403,409,410,413,415,422,429].includes(response.status)?response.status:503);
    if(response.headers.get('content-type')?.split(';')[0]!=='application/json')return fail(503);
    const raw=await limited(response,65536);
    if(!raw)return fail(503);
    const value=JSON.parse(raw.toString('utf8'));
    if(!value||Object.keys(value).length!==1)return fail(503);
    const out=new Headers(headers);
    const nextCookie=response.headers.get('set-cookie');
    if(nextCookie){
      if(!/^__Host-tronsales-web=[A-Za-z0-9_-]{43}; Path=\/; Secure; HttpOnly; SameSite=Strict; Max-Age=1800$/.test(nextCookie)) return fail(503);
      out.set('set-cookie',nextCookie);
    }
    if(path[1]==='message'){
      if(!Array.isArray(value.parts)||value.parts.length<1||value.parts.length>8||!value.parts.every(p=>typeof p==='string'&&p.trim()&&p.length<=3000))return fail(503);
    }else if(!nextCookie||typeof value.csrf!=='string'||!token.test(value.csrf))return fail(503);
    return Response.json(value,{headers:out});
  }catch{return fail(503);}
}
