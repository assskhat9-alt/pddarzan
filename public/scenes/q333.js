// Question 333: equal crossroads: the truck is on our left, so we are on its right and it must yield — turning right we need not give way.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 333 },
  duration: 7, answerDuration: 9,
  props: [{ type: 'roadworks', x0: -3.6, x1: 3.6, z: -9, len: 0 }],
  me: { path: [[1.5, 55], [1.5, 12], [1.9, 7], [4.5, 3], [9, 1.6], [30, 1.5], [200, 1.5]], intro: [[0, 0], [3.5, 22], [7, 36]], answer: [[0, 36], [2.5, 48], [5, 62], [9, 86]], blink: 'right' },
  actors: [{ kind: 'truck', color: 0x2f6fd8, cab: 0xf4f4f4, lights: true, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 100], [7, 139]], answer: [[0, 139], [5, 139.4], [9, 160]] }],
  badges: [{ ok: true, pos: [10, 2.6, 1.6], from: 0.8, to: 4, size: 1.0 }]
});
