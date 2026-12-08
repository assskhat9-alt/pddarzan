// Question 24: the car ahead signals a left turn → overtaking it is prohibited (Rule 77(3)).
// Answer clip: we stay behind until it has turned, then continue straight.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 24 },
  duration: 7, answerDuration: 8,
  me: { path: [[1.4, 70], [1.4, -300]], intro: [[0, 0], [3.5, 22], [7, 38]], answer: [[0, 38], [2.5, 44], [5, 48], [6.5, 54], [8, 66]], blink: { intro: [[2, 'left']], answer: [[0, 'left'], [1, null]] } },
  actors: [
    { kind: 'car', color: 0xd8dade, path: [[1.75, 40], [1.75, 12], [1.2, 5], [-2, 1.4], [-12, 1.75], [-300, 1.75]],
      intro: [[0, 0], [3.5, 14], [7, 22]], answer: [[0, 22], [2, 26], [5, 40], [8, 62]], blink: 'left' },
    { kind: 'car', color: 0x7fc4d8, path: [[9.5, -1.75], [-150, -1.75]], intro: [[0, 0]], answer: [[0, 0], [5, 0], [8, 14]], blink: { intro: 'left', answer: [[0, 'left']] } },
    { kind: 'car', color: 0xd62828, path: [[-2.5, 24], [-2.5, 300]], intro: [[0, 0]], answer: [[0, 0]] },
    { kind: 'car', color: 0x3d8bd9, path: [[-1.75, -200], [-1.75, 200]], intro: [[0, 0], [7, 60]], answer: [[0, 60], [8, 130]] }
  ]
});
