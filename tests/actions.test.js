import test from 'node:test';
import assert from 'node:assert/strict';
import { renderActions } from '../src/actions.js';
import { chapters } from '../src/content.js';

test('every customer step has an owner, actions and a result check', () => {
  for (const chapter of chapters) {
    for (const scene of chapter.scenes) {
      const markup = renderActions(scene);
      assert.ok(scene.owner, scene.id);
      assert.ok(scene.verify, scene.id);
      assert.ok(scene.actions.length >= 2, scene.id);
      assert.equal((markup.match(/<li>/g) || []).length, scene.actions.length);
      assert.ok(markup.includes(scene.verify), scene.id);
      assert.ok(!markup.includes('undefined'), scene.id);
    }
  }
});

test('action text and SQL remain text rather than executable markup', () => {
  const scene = {
    owner: 'DBA <team>',
    actions: ['Review <script>alert("no")</script>'],
    verify: 'Check A & B',
    sample: { title: 'Read <only>', code: 'SELECT 1 WHERE 1 < 2;', note: 'Do not <change> data.' }
  };
  const markup = renderActions(scene);
  assert.ok(!markup.includes('<script>'));
  assert.ok(markup.includes('DBA &lt;team&gt;'));
  assert.ok(markup.includes('Check A &amp; B'));
  assert.ok(markup.includes('SELECT 1 WHERE 1 &lt; 2;'));
});

test('full-text and print views expose SQL checks without extra interaction', () => {
  const scene = chapters.find(chapter => chapter.id === 'layers').scenes.find(scene => scene.id === 'transport');
  const live = renderActions(scene);
  const reading = renderActions(scene, { inGuide: true });
  assert.ok(!live.includes('class="sql-check" open'));
  assert.ok(reading.includes('class="sql-check" open'));
  assert.ok(reading.includes('<h5'));
  assert.ok(live.includes('<h3'));
});
