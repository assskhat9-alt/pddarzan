// Question 543: no signs or markings limit the directions and every path starts from the correct position — all are allowed.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 543 },
  duration: 7, answerDuration: 8,
  arrows: [
    { path: [[1.4, 14], [1.3, 6], [0.4, 3.6], [-2, 3.4], [-2.4, 8]], label: 'A', labelAt: [-3.4, 9.6], color: 'yellow' },
    { path: [[1.4, 14], [1.2, 4], [0, 0.5], [-4, -1.6], [-10, -1.75]], label: 'B', labelAt: [-9, -4.2], color: 'yellow' },
    { path: [[1.9, 14], [1.9, -14]], label: 'C', labelAt: [3.0, -15], color: 'yellow' }
  ],
  me: { path: [[1.5, 55], [1.5, -300]], intro: [[0, 0], [3.5, 22], [7, 36]], answer: [[0, 36], [3, 52], [8, 90]] },
  badges: [{ ok: true, pos: [-2.4, 2.4, 8], from: 0.3, to: 4, size: 0.8 }, { ok: true, pos: [-10, 2.4, -1.75], from: 0.3, to: 4, size: 1.0 }, { ok: true, pos: [1.9, 2.8, -15], from: 0.3, to: 4, size: 1.0 }]
});
