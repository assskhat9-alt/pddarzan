// Question 740: sign 4.1.4 "straight or right": trajectories B (straight) and C (right) are allowed, A (left) is not.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 740 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '4.1.4', x: 4.6, z: 6, size: 1.3 }],
  arrows: [
    { path: [[1.6, 14], [1.4, 6], [0, 1.5], [-6, -1.6]], label: 'A', labelAt: [-7.4, -1.6], color: 'white' },
    { path: [[1.6, 14], [1.6, -8]], label: 'B', labelAt: [1.6, -9.6], color: 'white' },
    { path: [[1.6, 14], [2.0, 6], [4.5, 2.5], [7, 2]], label: 'C', labelAt: [8.4, 2], color: 'white' }
  ],
  me: { path: [[1.6, 70], [1.6, -400]], intro: [[0, 0], [5, 46], [7, 55.6]], answer: [[0, 55.6], [7, 110]] },
  badges: [{ ok: false, pos: [-7.4, 2.5, -1.6], from: 0.2, to: 3, size: 1.0 }, { ok: true, pos: [1.6, 2.5, -9.6], from: 0.2, to: 3, size: 1.0 }, { ok: true, pos: [8.4, 2.5, 2], from: 0.2, to: 3, size: 1.0 }]
});
