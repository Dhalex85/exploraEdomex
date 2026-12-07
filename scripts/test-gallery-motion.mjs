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
      assert.deepEqual(photoGeometry(width, height, ratio, true, focal), { scale: 1, x: 0 }, 'Complete view must preserve the whole photograph');
      checks += 3;
    }
  }
}
assert.deepEqual(photoGeometry(0, 0, 4 / 3, false), { scale: 1, x: 0 });
console.log(`${checks + 1} gallery geometry checks passed.`);
