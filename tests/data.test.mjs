import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { projectsData as p } from '../src/data/projects.ts';
import { profileData } from '../src/data/profile.ts';

const by = (id) => p.find((x) => x.id === id);

test('projects', () => {
  assert.equal(p.length, 8);
  assert.deepEqual(p.filter((x) => x.featured).sort((a, b) => a.featured - b.featured).map((x) => x.id),
    ['drone-simulation', 'deanza-chatbot', 'linkedin-genai', 'rolex-finder']);
  assert.equal(by('titanic-kaggle').metric.value, 'Top 2%');
  assert.equal(by('watch-price-prediction').metric.value, '0.94');
  assert.equal(by('drone-simulation').metric.value, '0.16°');
  assert.equal(p.filter((x) => x.ridge).length, 5);
  for (const x of p) {
    assert.ok(x.summary && x.metric.caption && x.bullets.length);
    if (x.featured) assert.ok(existsSync('public' + x.image.src), x.id);
    for (const k of ['liveUrl', 'guideUrl', 'githubUrl', 'notebookUrl']) if (k in x) assert.match(x[k], /^https:\/\//);
  }
});

test('profile and text rules', () => {
  assert.match(profileData.intro, /4\.0 GPA/);
  assert.ok(!('phone' in profileData));
  const files = ['index.html', ...readdirSync('src', { recursive: true }).filter((f) => /\.(tsx?|css)$/.test(f)).map((f) => 'src/' + f)];
  for (const f of files) assert.doesNotMatch(readFileSync(f, 'utf8'), /[–—]|internship|786-0664/i, f);
});
