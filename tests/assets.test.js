import test from 'node:test';
import assert from 'node:assert/strict';
import { prepareAssets } from '../scripts/assets.mjs';

const fixture = () => new Map([
  ['index.html', '<link href="./styles.css"><script src="./src/app.js"></script><a href="https://example.com/">Source</a>'],
  ['styles.css', 'body { color: blue; }'],
  ['src/app.js', "import { chapters } from './content.js';"],
  ['src/content.js', "export const chapters = ['original'];"]
]);

test('content-only changes refresh the entry and all imported modules', () => {
  const files = fixture();
  const first = prepareAssets(files);
  files.set('src/content.js', "export const chapters = ['revised'];");
  const second = prepareAssets(files);
  assert.notEqual(first.get('index.html'), second.get('index.html'));
  assert.notEqual(first.get('src/app.js'), second.get('src/app.js'));
  const htmlVersion = second.get('index.html').match(/\?v=([a-f0-9]+)/)[1];
  assert.ok(second.get('src/app.js').includes(`./content.js?v=${htmlVersion}`));
  assert.ok(second.get('index.html').includes(`./src/app.js?v=${htmlVersion}`));
});

test('asset versions are stable across file ordering and leave external links alone', () => {
  const files = fixture();
  const first = prepareAssets(files);
  const reordered = prepareAssets(new Map([...files].reverse()));
  assert.equal(first.get('index.html'), reordered.get('index.html'));
  assert.ok(first.get('index.html').includes('href="https://example.com/"'));
});
