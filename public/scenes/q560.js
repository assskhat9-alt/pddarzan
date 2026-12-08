// Question 560: sign 4.4 lets a light bus pass; the road to the right is one-way — straight, right or a U-turn are allowed.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 560 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '4.4', x: 4.8, z: 9, size: 1.0 }, { code: '5.7.1', x: 5.2, z: -5.5, size: 1.1 }],
  arrows: [{ path: [[1.6, 13], [1.7, -14]], color: 'green' }, { path: [[1.6, 13], [1.9, 7], [4.4, 3], [9, 1.7], [13, 1.7]], color: 'green' }],
  me: { path: [[1.5, 60], [1.5, -300]], intro: [[0, 0], [3.5, 24], [7, 42.6]], answer: [[0, 42.6], [3, 56], [8, 92]] },
  badges: [{ ok: true, pos: [1.7, 2.8, -15], from: 0.3, to: 4, size: 1.0 }, { ok: true, pos: [13, 2.4, 1.7], from: 0.3, to: 4, size: 1.0 }, { ok: false, pos: [-12, 2.4, -1.75], from: 0.3, to: 4, size: 1.0 }]
});
