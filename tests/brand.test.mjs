import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.env.EXPORT_DIR || 'out';
const read = file => readFileSync(join(root, file));
const sizes = [16, 32, 48, 96, 192];

test('favicon fallback includes the original TronSales mark and smaller sizes', () => {
  assert.ok(existsSync(join(root, 'favicon.ico')), 'missing /favicon.ico');
  const ico = read('favicon.ico');
  assert.equal(ico.readUInt32LE(0), 65536);
  assert.equal(ico.readUInt16LE(4), sizes.length);
  for (const [i, size] of sizes.entries()) {
    const entry = 6 + 16 * i;
    const offset = ico.readUInt32LE(entry + 12);
    const image = ico.subarray(offset, offset + ico.readUInt32LE(entry + 8));
    assert.equal(ico[entry], size);
    assert.equal(ico[entry+1], size);
    assert.equal(image.toString('ascii', 1, 4), 'PNG');
    assert.equal(image.readUInt32BE(16), size);
    assert.equal(image.readUInt32BE(20), size);
    if (size === 192) assert.deepEqual(image, read('icon.png'));
  }
});

for (const file of ['index.html', 'zh.html', 'ms.html']) {
  test(`${file}: stable icon URLs and consistent TronSales identity`, () => {
    const html = read(file).toString();
    const icons = [...html.matchAll(/<link rel="icon" href="([^"]+)"/g)].map(m => m[1]);
    assert.deepEqual(icons.sort(), ['/favicon.ico', '/icon.png']);
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])['@graph'];
    const sites = graph.filter(n => n['@type'] === 'WebSite');
    assert.equal(sites.length, 1);
    assert.equal(sites[0].name, 'TronSales');
    assert.equal(sites[0].alternateName, 'tronsales.ai');
    assert.match(html, /property="og:site_name" content="TronSales"/);
    assert.match(html, /<header\b[^>]*>[\s\S]*?<img [^>]*alt="TronSales"/);
  });
}
