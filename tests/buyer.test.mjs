import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=process.env.EXPORT_DIR || 'out';
const copy={
  '':{profit:'gross profit per order',round:'round up',demo:'confirmed during the demo',
    check:'If the result is zero or negative, extra orders cannot cover the chatbot cost. If it’s positive, divide the total monthly chatbot cost by that amount',
    example:'At RM 500 a month and RM 120 left per order, four extra orders cover RM 480. You’d need five.',caveat:'This is a budget example, not a sales forecast.',
    quote:'after sending a quote',delivery:'delivery cost'},
  'zh/':{profit:'每单毛利',round:'向上取整',demo:'实际方案和价格会在演示时根据您的需求确认',
    check:'如果每单剩下的金额为零或负数，多接订单也无法收回系统费用。只有金额为正时，才用系统每月总费用除以这个金额',
    example:'每月总费用是 RM 500，每单剩下 RM 120，四单只有 RM 480，要多接五单才够。',caveat:'这只是预算示例，不代表实际销量。',
    quote:'发了报价',delivery:'运费'},
  'ms/':{profit:'untung kasar setiap pesanan',round:'bundarkan ke atas',demo:'Pelan dan harga sebenar akan disahkan semasa demo mengikut keperluan anda.',
    check:'Jika bakinya sifar atau negatif, pesanan tambahan tidak dapat menampung kos chatbot. Jika positif, bahagikan jumlah kos chatbot bulanan dengan baki itu',
    example:'Pada RM 500 sebulan dan baki RM 120 setiap pesanan, empat pesanan tambahan hanya menampung RM 480. Anda perlukan lima.',caveat:'Ini contoh bajet, bukan ramalan jualan.',
    quote:'selepas hantar sebut harga',delivery:'kos penghantaran'},
};
for (const [prefix,c] of Object.entries(copy)) {
  const page=slug=>readFileSync(join(root,prefix+slug+'.html'),'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').split('<main')[1].split('</main>')[0];
  test(`${prefix}pricing gives a usable monthly break-even formula before JS and a path to automation`,()=>{
    const html=page('pricing');
    assert.ok(html.includes(c.profit),'missing gross profit calculation');
    assert.ok(html.includes(c.round));
    assert.ok(html.includes(`href="/${prefix}whatsapp-automation"`));
    assert.ok(html.includes(c.demo));
  });
  test(`${prefix}pricing rules out break-even on extra orders before dividing by a positive contribution`,()=>{
    const html=page('pricing');
    assert.ok(html.includes(c.check), 'missing contribution check before division');
  });
  test(`${prefix}pricing illustrates rounding up to five orders without forecasting sales`,()=>{
    const html=page('pricing');
    assert.ok(html.includes(c.example));
    assert.ok(html.includes(c.caveat));
  });
  test(`${prefix}automation offers a concrete follow-up after a quote and links to pricing`,()=>{
    const html=page('whatsapp-automation');
    assert.ok(html.includes(c.quote),'missing post-quote example');
    assert.ok(html.includes(c.delivery));
    assert.ok(html.includes(`href="/${prefix}pricing"`));
  });
}
