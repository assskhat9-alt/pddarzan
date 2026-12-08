// Question 494: at sign 2.5 we stop before the stop line.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 494 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '2.5', x: 4.7, z: 6.5, size: 1.1 }],
  props: [{ type: 'roadworks', x0: -3.6, x1: 3.6, z: -9, len: 0 }],
  me: { path: [[1.5, 55], [1.5, -300]], intro: [[0, 0], [3.5, 28], [7, 42]], answer: [[0, 42], [2.8, 51], [8, 51.1]] },
  badges: [{ ok: true, pos: [1.5, 2.6, 5.2], from: 2.8, size: 1.0 }]
});
