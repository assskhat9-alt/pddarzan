// Question 522: a train is passing — we stop at the boundary of the level crossing (no stop line, no sign 2.5).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', railway: -30, seed: 522 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '1.3.1', x: 5.4, z: -19, size: 1.3 }],
  props: [{ type: 'train', x: 6, z: -30 }],
  me: { path: [[1.4, 56], [1.4, -300]], intro: [[0, 0], [7, 67]], answer: [[0, 67], [2.5, 83], [4, 84.2], [8, 84.3]] },
  badges: [{ ok: true, pos: [1.4, 2.4, -18], from: 3.5, size: 1.0 }]
});
