// Question 388: at a red light we stop before the stop line (Rule 36).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', seed: 388 },
  duration: 7, answerDuration: 7,
  lights: [{ x: 4.8, z: 10.1, intro: 'red' }, { x: -4.8, z: -6, intro: 'red' }],
  peds: [{ x: 6.4, z: 10, rotY: 0, look: { top: 0xffffff } }, { x: -6.2, z: 8, rotY: 0, look: { top: 0xc1121f } }],
  me: { path: [[1.5, 55], [1.5, -300]], intro: [[0, 0], [3.5, 22], [7, 34]], answer: [[0, 34], [2.8, 42], [7, 42.1]] },
  badges: [{ ok: true, pos: [1.5, 2.8, 9.4], from: 2.6, to: 6.8, size: 1.0 }]
});
