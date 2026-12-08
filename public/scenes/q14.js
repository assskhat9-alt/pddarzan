// Question 14: sign 2.6 "Priority of oncoming traffic" before a narrow bridge, a car is coming.
// The sign does not prohibit passing — it requires giving way: we stop, let it cross, then go.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', bridge: [-10, -40], width: 4.2, seed: 14 },
  duration: 7, answerDuration: 11,
  signs: [
    { code: '2.6', x: 4.6, z: 4 },
    { code: '2.7', x: -4.6, z: -46, rotY: Math.PI }
  ],
  me: {
    path: [[1.4, 80], [1.4, 4], [-0.35, -9], [-0.35, -41], [1.4, -54], [1.4, -400]],
    intro: [[0, 0], [3.5, 36], [7, 60]],
    answer: [[0, 60], [2.4, 68.5], [7.4, 68.6], [9, 75], [11, 92]]
  },
  actors: [
    { kind: 'car', color: 0x2c3e50, lights: true, path: [[-1.8, -300], [-1.8, -56], [0.35, -42], [0.35, -8], [-1.8, 5], [-1.8, 300]],
      intro: [[0, 150], [7, 215]], answer: [[0, 215], [7, 300], [11, 350]] }
  ]
});
