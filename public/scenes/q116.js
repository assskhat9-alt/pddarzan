// Question 116: the main road turns left (2.1 + 7.13) and we turn left along it. The taxi on the right is on a
// secondary road, the learner car from the left yields to us (we are on its right) → we give way to nobody.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 116 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '2.1', plates: ['7.13-left'], x: 4.6, z: 9 }],
  props: [{ type: 'roadworks', x0: -3.6, x1: 3.6, z: -12, len: 0 }],
  me: {
    path: [[1.4, 50], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]],
    intro: [[0, 0], [3.5, 18], [7, 32.6]], answer: [[0, 32.6], [2, 41], [4, 54], [8, 82]], blink: 'left'
  },
  actors: [
    { kind: 'taxi', color: 0xf4f4f4, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 118], [7, 140]], answer: [[0, 140], [5, 140.3], [8, 152]], blink: 'left' },
    { kind: 'learner', color: 0x2f6fd8, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 120], [7, 138]], answer: [[0, 138], [5.5, 138.4], [8, 150]] }
  ]
});
