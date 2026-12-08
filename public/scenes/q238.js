// Question 238: the officer's arms are down and we approach his side — we may go straight or turn right, giving way to pedestrians when turning right (Rules 33, 91).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 238 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'officer', x: -0.5, z: 0.4, rotY: -Math.PI / 2 - 0.7, pose: 'down' }],
  peds: [{ x: 7.5, z: -6, rotY: 0, walk: [0, 0.5], look: { top: 0x264653 } }, { x: 8.2, z: -7, rotY: 0, walk: [0, 0.5], look: { top: 0xe76f51, h: 1.62 } }, { x: -8, z: 8, rotY: 0, look: { top: 0xffffff } }],
  arrows: [{ path: [[1.6, 13], [1.7, -14]], color: 'green' }, { path: [[1.6, 13], [1.9, 7], [4.4, 3], [9, 1.7], [13, 1.7]], color: 'green' }],
  me: { path: [[1.6, 60], [1.6, -300]], intro: [[0, 0], [3.5, 28], [7, 45]], answer: [[0, 45], [3, 60], [8, 94]] },
  badges: [{ ok: true, pos: [1.7, 2.8, -15], from: 0.3, to: 4, size: 1.0 }, { ok: true, pos: [13, 2.4, 1.7], from: 0.3, to: 4, size: 1.0 }]
});
