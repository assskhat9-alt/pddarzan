// Question 540: sign 4.4 restricts no direction for a passenger car — we may go any way.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 540 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '4.4', plates: [{ code: 'text', arg: '↔' }], x: 4.8, z: 9, size: 1.0 }],
  arrows: [{ path: [[1.6, 13], [1.7, -14]], color: 'green' }, { path: [[1.6, 13], [1.9, 7], [4.4, 3], [9, 1.7], [13, 1.7]], color: 'green' }, { path: [[1.6, 13], [1.4, 5], [0.4, 0.6], [-4, -1.5], [-12, -1.75]], color: 'green' }],
  me: { path: [[1.5, 60], [1.5, -300]], intro: [[0, 0], [3.5, 24], [7, 41.8]], answer: [[0, 41.8], [3, 56], [8, 92]] },
  badges: [{ ok: true, pos: [1.7, 2.8, -15], from: 0.3, to: 4, size: 1.0 }, { ok: true, pos: [13, 2.4, 1.7], from: 0.3, to: 4, size: 1.0 }, { ok: true, pos: [-12, 2.4, -1.75], from: 0.3, to: 4, size: 1.0 }]
});
