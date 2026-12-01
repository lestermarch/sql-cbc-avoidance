import test from 'node:test';
import assert from 'node:assert/strict';
import { chapters, sources } from '../src/content.js';
import { flattenScenes, resolvePosition, movePosition, firstInChapter } from '../src/navigation.js';
import { renderDiagram } from '../src/diagrams.js';

const items = flattenScenes(chapters);

test('forward and backward navigation crosses chapter boundaries in reading order', () => {
  const firstLayer = firstInChapter(items, 'layers');
  const previous = movePosition(firstLayer, -1, items.length);
  assert.equal(items[previous].chapter.id, 'answer');
  assert.equal(items[previous].scene.id, 'position');
  assert.equal(movePosition(previous, 1, items.length), firstLayer);
});

test('navigation clamps at the beginning and end', () => {
  assert.equal(movePosition(0, -1, items.length), 0);
  assert.equal(movePosition(items.length - 1, 1, items.length), items.length - 1);
});

test('every scene has a unique, round-trippable deep link', () => {
  assert.equal(new Set(items.map(item => item.hash)).size, items.length);
  for (const [index, item] of items.entries()) {
    assert.equal(resolvePosition(items, item.hash), index);
  }
});

test('unknown and malformed deep links fall back safely', () => {
  for (const hash of ['', '#', '#risk/unknown', '#%E0%A4%A', '#<script>']) {
    assert.equal(resolvePosition(items, hash), 0);
  }
  assert.equal(firstInChapter(items, 'missing'), 0);
});

test('every explanation resolves its evidence and diagram without missing content', () => {
  for (const { chapter, scene, sceneIndex } of items) {
    assert.ok(scene.detail.length > 100, scene.id);
    assert.ok(scene.sources.length > 0, scene.id);
    for (const id of scene.sources) {
      assert.ok(sources[id], `Missing source ${id} for ${scene.id}`);
      assert.equal(new URL(sources[id].url).protocol, 'https:');
    }
    const markup = renderDiagram(chapter.diagram, sceneIndex);
    assert.ok(!markup.includes('undefined'), `${chapter.id}/${scene.id}`);
    assert.ok(markup.includes('<'), `${chapter.id}/${scene.id}`);
  }
});
