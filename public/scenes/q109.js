// Question 109: the motorcyclist's left arm bent up at the elbow is the hand signal for a right turn
// (Rule 48). Answer clip: the motorcycle turns right.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 109 },
  duration: 7, answerDuration: 8,
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 22], [7, 36]], answer: [[0, 36], [3, 44], [8, 64]] },
  actors: [
    { kind: 'moto', color: 0xa31d1d, path: [[1.6, 40], [1.6, 8], [2.4, 4], [5, 2], [10, 1.75], [200, 1.75]],
      intro: [[0, 0], [3.5, 16], [7, 26]], answer: [[0, 26], [2.5, 34], [5, 46], [8, 66]], hand: { intro: [[1.5, true]], answer: [[0, true], [2.5, false]] } },
    { kind: 'car', color: 0x111111, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 135]], answer: [[0, 135]] }
  ]
});
