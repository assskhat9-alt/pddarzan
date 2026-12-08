// Question 230: the officer's arms are down and we approach his left side — we may go straight or right; his signals override sign 2.4 (Rules 33, 38).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 230 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '2.4', x: 4.6, z: 8, size: 0.9 }],
  props: [{ type: 'officer', x: -0.5, z: 0.4, rotY: Math.PI / 2 + 0.7, pose: 'down' }],
  peds: [{ x: -7, z: 8, rotY: 0, look: { top: 0xffffff } }, { x: -7.8, z: 8.6, rotY: 0, look: { top: 0xc1121f, h: 1.6 } }],
  arrows: [{ path: [[1.6, 13], [1.7, -14]], color: 'green' }, { path: [[1.6, 13], [1.9, 7], [4.4, 3], [9, 1.7], [13, 1.7]], color: 'green' }],
  me: { path: [[1.6, 60], [1.6, -300]], intro: [[0, 0], [3.5, 28], [7, 45]], answer: [[0, 45], [3, 60], [8, 94]] },
  badges: [{ ok: true, pos: [1.7, 2.8, -15], from: 0.3, to: 4, size: 1.0 }, { ok: true, pos: [13, 2.4, 1.7], from: 0.3, to: 4, size: 1.0 }]
});
