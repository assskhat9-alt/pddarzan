// Question 375: the officer's arms are down and we face his side — straight or right; the road to the right is one-way (5.7.1).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 375 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '5.7.1', x: 5.2, z: -5.5, size: 1.2 }],
  props: [{ type: 'officer', x: -0.5, z: 0.4, rotY: Math.PI / 2 + 0.7, pose: 'down' }],
  peds: [{ x: -7, z: 8, rotY: 0, look: { top: 0xffffff } }],
  arrows: [{ path: [[1.6, 13], [1.7, -14]], color: 'green' }, { path: [[1.6, 13], [1.9, 7], [4.4, 3], [9, 1.7], [13, 1.7]], color: 'green' }],
  me: { path: [[1.6, 60], [1.6, -300]], intro: [[0, 0], [3.5, 28], [7, 51.8]], answer: [[0, 51.8], [3, 60], [8, 94]] },
  badges: [{ ok: true, pos: [1.7, 2.8, -15], from: 0.3, to: 4, size: 1.0 }, { ok: true, pos: [13, 2.4, 1.7], from: 0.3, to: 4, size: 1.0 }]
});
