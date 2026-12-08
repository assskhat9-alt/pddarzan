// Question 421: the arrow section is off — turning right is allowed only after the arrow lights up.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 421 },
  duration: 7, answerDuration: 10,
  lights: [{ x: 4.8, z: 5.4, arrow: true, intro: 'green', arrowIntro: false, answer: 'green', arrowAnswer: [[0, false], [4, true]] }, { x: -4.8, z: -6, intro: 'green' }],
  me: { path: [[1.5, 55], [1.5, 12], [1.9, 7], [4.5, 3], [9, 1.6], [30, 1.5], [200, 1.5]], intro: [[0, 0], [3.5, 24], [7, 40]], answer: [[0, 40], [2, 45], [4.5, 45.4], [6.5, 54], [10, 76]], blink: 'right' },
  badges: [{ ok: true, pos: [10, 2.6, 1.6], from: 5, size: 1.0 }]
});
