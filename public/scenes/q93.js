// Question 93: sign 2.5 "STOP" before the level crossing — stop at the sign (Rule 116), then cross.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', railway: -22, seed: 93 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '2.5', x: 4.6, z: -10, size: 0.9 }, { code: '1.3.1', x: 6.0, z: -14, size: 1.0 }],
  me: { path: [[1.4, 70], [1.4, -400]], intro: [[0, 0], [3.5, 36], [7, 71.6]], answer: [[0, 71.6], [2.2, 74.18], [5, 74.24], [7, 78.96], [9, 90]] },
  actors: [{ kind: 'car', color: 0xd62828, lights: true, path: [[-1.8, -200], [-1.8, 200]], intro: [[0, 120], [7, 165]], answer: [[0, 165], [5, 205], [9, 240]] }]
});
