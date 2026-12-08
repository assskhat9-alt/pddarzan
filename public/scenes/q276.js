// Question 276: equal crossroads, we turn right: the motorcycle on the left and the oncoming car turning left both give way to us — we pass first.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 276 },
  duration: 7, answerDuration: 9,
  peds: [{ x: 6.4, z: -8, rotY: 0, look: { top: 0xffffff } }, { x: 7.2, z: -8.6, rotY: 0, look: { top: 0x222222, h: 1.64 } }],
  me: { path: [[1.5, 55], [1.5, 12], [1.9, 7], [4.5, 3], [9, 1.6], [30, 1.5], [200, 1.5]], intro: [[0, 0], [3.5, 22], [7, 36]], answer: [[0, 36], [2.5, 48], [5, 62], [9, 86]], blink: 'right' },
  actors: [
    { kind: 'moto', color: 0x1d1f24, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 100], [7, 140]], answer: [[0, 140], [5, 140.4], [9, 160]] },
    { kind: 'suv', color: 0xa5502a, lights: true, path: [[-1.75, -150], [-1.75, -12], [-1.2, -4], [1.6, 0.9], [12, 1.75], [150, 1.75]], intro: [[0, 100], [7, 136]], answer: [[0, 136], [4, 136.5], [6, 146], [9, 168]], blink: 'left' }
  ],
  badges: [{ ok: true, pos: [10, 2.6, 1.6], from: 0.8, to: 4, size: 1.0 }]
});
