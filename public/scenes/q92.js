// Question 92: overtaking is banned on a level crossing and within 100 m before it (Rule 81(4)).
// Here it is allowed if we finish more than 100 m before the crossing. Answer clip: a short overtake, done early.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', railway: -260, seed: 92 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '1.2', x: 6.0, z: 10, size: 1.2 }, { code: '1.4', arg: '3', x: 6.0, z: 8.5, size: 1.3, y: -1.3 }],
  me: {
    path: [[1.4, 90], [1.4, 40], [-1.6, 25], [-1.6, -15], [1.4, -35], [1.4, -400]],
    intro: [[0, 0], [7, 54.4]], answer: [[0, 54.4], [2, 74], [4, 102], [6, 130], [8, 158]],
    blink: { intro: [[5, 'left']], answer: [[0, 'left'], [1.2, null], [4.4, 'right'], [6.4, null]] }
  },
  actors: [{ kind: 'dump', path: [[1.8, 66], [1.8, -400]], intro: [[0, 0], [7, 42]], answer: [[0, 42], [8, 90]] }]
});
