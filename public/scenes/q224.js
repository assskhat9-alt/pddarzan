// Question 224: the crossing attendant faces us with both arms out to the sides — a forbidding signal for every driver (Rule 115(3)); we stop before the crossing.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', railway: -30, seed: 224 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'crossing', z: -30 }, { type: 'officer', x: -0.6, z: -24.5, rotY: Math.PI, pose: 'sides', flags: true }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [7, 64]], answer: [[0, 64], [2.5, 71.5], [4, 72.4], [8, 72.5]] },
  actors: [{ kind: 'car', color: 0x4a6fa5, lights: true, path: [[-1.8, -38], [-1.8, 300]], intro: [[0, 0]], answer: [[0, 0]] }],
  badges: [{ ok: false, pos: [-0.6, 3.0, -24.5], from: 0.5, to: 6, size: 1.1 }]
});
