// Question 295: the officer's right arm is forward and we are on the officer's right side — all movement is forbidden (Rule 33).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 295 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'officer', x: -0.6, z: 0.4, rotY: -Math.PI / 2 - 0.45, pose: 'forward' }],
  lights: [{ x: 4.9, z: 5.4, intro: 'red' }, { x: -4.9, z: -6, intro: 'red' }],
  me: { path: [[1.6, 60], [1.6, -300]], intro: [[0, 0], [3.5, 28], [7, 45]], answer: [[0, 45], [2.5, 50.8], [8, 51]] },
  badges: [{ ok: false, pos: [1.6, 2.8, -6], from: 0.8, to: 8, size: 1.1 }]
});
