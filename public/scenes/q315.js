// Question 315: stop at sign 2.5 and continue only after making sure no train is approaching (a train is passing now).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', railway: -30, seed: 315 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '2.5', x: 5.2, z: -18, size: 1.2 }, { code: '1.3.1', x: 7.4, z: -23, size: 1.1 }],
  props: [{ type: 'train', x: 16, z: -30 }],
  me: { path: [[1.4, 56], [1.4, -300]], intro: [[0, 0], [7, 66]], answer: [[0, 66], [2.5, 68.95], [8, 69]] },
  badges: [{ ok: true, pos: [1.4, 3.0, -20], from: 2.8, size: 1.0 }]
});
