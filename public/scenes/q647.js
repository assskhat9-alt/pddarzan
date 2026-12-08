// Question 647: places just beyond the overpass outside town — only "A" is allowed.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 647 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.28', x: 5.2, z: 2, size: 1.5 }],
  props: [{ type: 'overpass', z: -14, half: 5.0 }],
  arrows: [{ path: [[1.6, 22], [1.8, 10], [2.9, -2], [3.0, -22]], label: 'A', labelAt: [3.0, -24], color: 'green' }, { path: [[1.2, 22], [0.4, 10], [-2.2, -2], [-2.6, -22]], label: 'B', labelAt: [-2.6, -24], color: 'green' }],
  me: { path: [[1.45, 80], [1.45, -500]], intro: [[0, 0], [7, 69.8]], answer: [[0, 69.8], [7, 120]] },
  badges: [{ ok: true, pos: [3.0, 2.4, -22], from: 0.3, to: 4, size: 1.0 }, { ok: false, pos: [-2.6, 2.4, -22], from: 0.3, to: 4, size: 1.0 }]
});
