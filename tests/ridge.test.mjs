import test from 'node:test';
import assert from 'node:assert/strict';
import { CREST, buildLayers } from '../src/lib/ridge.ts';
import { projectsData } from '../src/data/projects.ts';

test('ridge', () => {
  const a = buildLayers();
  assert.deepEqual(a, buildLayers());
  assert.equal(a.length, 7);
  assert.equal(a[0].fill, '#7d9086');
  assert.equal(a[6].fill, '#222d2a');
  for (const { ridge } of projectsData.filter((p) => p.ridge))
    assert.ok(CREST.some(([x, y]) => x === ridge.x && y === ridge.y), ridge.label);
});
