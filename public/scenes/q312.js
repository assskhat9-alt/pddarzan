// Question 312: the barrier is closed and the red signal is on — we stop at the signal and go only after the signal permits and the barrier opens (Rules 115, 116).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', railway: -30, seed: 312 },
  duration: 7, answerDuration: 7,
  props: [{ type: 'crossing', z: -30, closed: true, red: true }],
  me: { path: [[1.4, 56], [1.4, -300]], intro: [[0, 0], [7, 63]], answer: [[0, 63], [2.5, 68.4], [4, 69], [7, 69.1]] },
  badges: [{ ok: false, pos: [1.4, 3.4, -30], from: 0.5, to: 6, size: 1.1 }]
});
