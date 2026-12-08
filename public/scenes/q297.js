// Question 297: we stop at sign 2.5 and continue only after making sure no train is approaching (Rule 116).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', railway: -30, seed: 297 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '2.5', x: 5.2, z: -18, size: 1.2 }, { code: '1.3.1', x: 7.2, z: -23, size: 1.1 }],
  me: { path: [[1.4, 56], [1.4, -300]], intro: [[0, 0], [7, 66]], answer: [[0, 66], [2.5, 68.95], [5.2, 69], [6.5, 74], [9, 100]] },
  badges: [{ ok: true, pos: [1.4, 3.0, -34], from: 5.2, to: 8, size: 1.0 }]
});
