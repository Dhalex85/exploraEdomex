import assert from 'node:assert/strict';
import { build } from 'esbuild';

const result = await build({ entryPoints: ['src/lib/photoGeometry.ts'], bundle: true, write: false, format: 'esm', platform: 'node' });
const { photoGeometry } = await import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`);
let checks = 0;
for (const [width, height] of [[320, 520], [390, 684], [768, 848], [1440, 724], [1920, 904], [844, 262]]) {
  for (const ratio of [4 / 3, 3 / 4, 16 / 9, 3]) {
    for (const focal of [0, .43, .5, 1]) {
      const { scale, x } = photoGeometry(width, height, ratio, false, focal);
      const actualWidth = Math.min(width, height * ratio) * scale;
      const actualHeight = Math.min(height, width / ratio) * scale;
      assert.ok(actualWidth + .001 >= width && actualHeight + .001 >= height, 'Cover must fill both axes');
      assert.ok(Math.abs(x) <= (actualWidth - width) / 2 + .001, 'Focal alignment must never reveal an edge');
      assert.deepEqual(photoGeometry(width, height, ratio, true, focal), { scale: 1, x: 0, y: 0 }, 'Complete view must preserve the whole photograph');
      checks += 3;
    }
  }
}
for (const [width, height] of [[320, 740], [390, 844], [768, 1024], [1024, 768], [1440, 1000], [844, 390]]) {
  for (const ratio of [4 / 3, 3 / 4, 16 / 9, 3]) {
    const top = height <= 480 ? 64 : 88, bottom = height <= 480 ? 82 : 164;
    const { scale, y } = photoGeometry(width, height, ratio, true, .5, { top, bottom });
    const visibleHeight = Math.min(height, width / ratio) * scale;
    const visibleWidth = Math.min(width, height * ratio) * scale;
    assert.ok(height / 2 + y - visibleHeight / 2 >= top - .001, 'Full photo must clear the header');
    assert.ok(height / 2 + y + visibleHeight / 2 <= height - bottom + .001, 'Full photo must clear the controls');
    assert.ok(visibleWidth <= width + .001, 'Full photo must fit horizontally');
    checks += 3;
  }
}
assert.deepEqual(photoGeometry(0, 0, 4 / 3, false), { scale: 1, x: 0, y: 0 });
console.log(`${checks + 1} gallery geometry checks passed.`);

const shuffledBundle = await build({ entryPoints: ['src/lib/shufflePhotographs.ts'], bundle: true, write: false, format: 'esm', platform: 'node' });
const { shufflePhotographs } = await import(`data:text/javascript;base64,${Buffer.from(shuffledBundle.outputFiles[0].text).toString('base64')}`);
const originals = Object.freeze(['a', 'b', 'c', 'd', 'e', 'f', 'g']);
const sequences = new Set();
for (let seed = 1; seed <= 100; seed++) {
  let value = seed;
  const random = () => { value = (Math.imul(1664525, value) + 1013904223) >>> 0; return value / 4294967296; };
  const shuffled = shufflePhotographs(originals, random);
  assert.deepEqual([...shuffled].sort(), [...originals], 'Each pass must include every photograph exactly once');
  assert.notStrictEqual(shuffled, originals, 'Shuffling must not modify the catalog');
  sequences.add(shuffled.join(','));
}
assert.ok(sequences.size > 90, 'Independent random seeds must produce varied sequences');
assert.deepEqual(shufflePhotographs([]), []);
assert.deepEqual(shufflePhotographs(['a']), ['a']);
console.log('100 shuffled sequences verified: no duplicates, no missing photos, catalog unchanged. Empty/single-photo cases passed.');
