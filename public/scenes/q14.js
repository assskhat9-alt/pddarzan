// Question 14: sign 2.6 "Priority of oncoming traffic" before a narrow stretch of road (as in the picture:
// no bridge, the road narrows ~10 m past the sign). The sign does not prohibit passing — it requires giving way:
// we stop, let the oncoming car through, then go.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', narrow: [-2, -70], width: 4.0, seed: 14 },
  duration: 7, answerDuration: 11,
  signs: [
    { code: '2.6', x: 4.4, z: 3 },
    { code: '2.7', x: -4.4, z: -76, rotY: Math.PI }
  ],
  me: {
    path: [[1.4, 80], [1.4, 2], [-0.3, -8], [-0.3, -64], [1.4, -76], [1.4, -400]],
    intro: [[0, 0], [3.5, 42], [7, 67]],
    answer: [[0, 67], [1.8, 69.5], [7.6, 69.6], [9.2, 76], [11, 93]]
  },
  actors: [
    { kind: 'car', color: 0x2c3e50, lights: true, path: [[-1.8, -300], [-1.8, -76], [0.3, -64], [0.3, -8], [-1.8, 4], [-1.8, 300]],
      intro: [[0, 150], [7, 228]], answer: [[0, 228], [7, 312], [11, 360]] }
  ]
});
