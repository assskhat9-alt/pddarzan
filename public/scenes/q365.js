// Question 365: sign 4.1.3 allows only a left turn — and with it a U-turn.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 365 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '4.1.3', x: 4.8, z: 9, size: 1.0 }],
  me: { path: [[1.4, 55], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]], intro: [[0, 0], [3.5, 24], [7, 40]], answer: [[0, 40], [2, 47], [4, 58], [8, 84]], blink: 'left' },
  badges: [{ ok: false, pos: [1.4, 2.8, -12], from: 0.3, to: 4, size: 1.0 }, { ok: false, pos: [10, 2.4, 1.6], from: 0.3, to: 4, size: 1.0 }, { ok: true, pos: [-9, 2.4, -1.6], from: 0.6, to: 4.5, size: 1.1 }]
});
