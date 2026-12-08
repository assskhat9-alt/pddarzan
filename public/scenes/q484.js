// Question 484: we see the officer's back or right side — all movement is forbidden (Rule 33).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 484 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'officer', x: 0, z: 0.4, rotY: 0, pose: 'forward' }],
  me: { path: [[1.6, 55], [1.6, -300]], intro: [[0, 0], [3.5, 22], [7, 36]], answer: [[0, 36], [2.5, 43], [8, 43.2]] },
  badges: [{ ok: false, pos: [1.6, 2.8, -6], from: 0.8, to: 8, size: 1.2 }]
});
