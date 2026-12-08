// Question 272: equal crossroads: nobody is on our right and the car on the left must give way to us — we have priority (Rule 103).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 272 },
  duration: 7, answerDuration: 8,
  peds: [{ x: 6.0, z: 6, rotY: 0, look: { top: 0xc1121f, bottom: 0xe0d4c3 } }, { x: -7, z: 7, rotY: 0, look: { top: 0x264653 } }],
  me: { path: [[1.5, 55], [1.5, -300]], intro: [[0, 0], [3.5, 22], [7, 37]], answer: [[0, 37], [3, 57], [8, 94]] },
  actors: [{ kind: 'suv', color: 0xf2f2f2, lights: true, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 100], [7, 140]], answer: [[0, 140], [5, 140.3], [8, 152]], blink: 'right' }],
  badges: [{ ok: true, pos: [1.5, 2.8, -12], from: 0.4, to: 3.5, size: 1.1 }]
});
