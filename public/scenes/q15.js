// Question 15: sign 2.7 "Priority over oncoming traffic" before a narrow bridge, a tractor is coming.
// We may enter first; the tractor waits on its side.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', bridge: [-10, -40], width: 4.2, seed: 15 },
  duration: 7, answerDuration: 9,
  signs: [
    { code: '2.7', x: 4.6, z: 4 },
    { code: '2.6', x: -4.6, z: -46, rotY: Math.PI }
  ],
  me: {
    path: [[1.4, 80], [1.4, 4], [-0.35, -9], [-0.35, -41], [1.4, -54], [1.4, -400]],
    intro: [[0, 0], [3.5, 36], [7, 67.6]],
    answer: [[0, 67.6], [3, 82], [6, 106], [9, 132]]
  },
  actors: [
    { kind: 'tractor', color: 0xc0281e, path: [[-1.8, -300], [-1.8, -56], [0.35, -42], [0.35, -8], [-1.8, 5], [-1.8, 300]],
      intro: [[0, 215], [4, 234], [7, 242]], answer: [[0, 242], [8, 242.2], [9, 243.5]] }
  ]
});
