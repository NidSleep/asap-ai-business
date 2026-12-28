import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const root=process.env.EXPORT_DIR || 'out';
for (const prefix of ['', 'zh/']) {
  const page=slug=>readFileSync(join(root,prefix+slug+'.html'),'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').split('<main')[1].split('</main>')[0];
  test(`${prefix}pricing gives a usable monthly break-even formula before JS and a path to automation`,()=>{
    const html=page('pricing');
    assert.ok(html.includes(prefix?'每单毛利':'gross profit per order'),'missing gross profit calculation');
    assert.ok(html.includes(prefix?'向上取整':'round up'));
    assert.ok(html.includes(`href="/${prefix}whatsapp-automation"`));
    assert.ok(html.includes(prefix?'实际方案和价格会在演示时根据您的需求确认':'confirmed during the demo'));
  });
  test(`${prefix}pricing rules out break-even on extra orders before dividing by a positive contribution`,()=>{
    const html=page('pricing');
    assert.ok(html.includes(prefix
      ? '如果每单剩下的金额为零或负数，多接订单也无法收回系统费用。只有金额为正时，才用系统每月总费用除以这个金额'
      : 'If the result is zero or negative, extra orders cannot cover the chatbot cost. If it’s positive, divide the total monthly chatbot cost by that amount'), 'missing contribution check before division');
  });
  test(`${prefix}pricing illustrates rounding up to five orders without forecasting sales`,()=>{
    const html=page('pricing');
    assert.ok(html.includes(prefix
      ? '每月总费用是 RM 500，每单剩下 RM 120，四单只有 RM 480，要多接五单才够。'
      : 'At RM 500 a month and RM 120 left per order, four extra orders cover RM 480. You’d need five.'));
    assert.ok(html.includes(prefix?'这只是预算示例，不代表实际销量。':'This is a budget example, not a sales forecast.'));
  });
  test(`${prefix}automation offers a concrete follow-up after a quote and links to pricing`,()=>{
    const html=page('whatsapp-automation');
    assert.ok(html.includes(prefix?'发了报价':'after sending a quote'),'missing post-quote example');
    assert.ok(html.includes(prefix?'运费':'delivery cost'));
    assert.ok(html.includes(`href="/${prefix}pricing"`));
  });
}
