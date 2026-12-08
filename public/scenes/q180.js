// Question 180: when our light turns green, the learner car is still finishing its U-turn → let it finish first (Rule 96).
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 180 },
  duration: 7, answerDuration: 9,
  lights: [{ x: 4.8, z: 6.6, intro: 'red', answer: [[0, 'red'], [0.6, 'redyellow'], [1.4, 'green']] }],
  me: { path: [[1.4, 50], [1.4, -300]], intro: [[0, 0], [3.5, 30], [7, 41]], answer: [[0, 41], [5, 41.2], [7, 48], [9, 62]] },
  actors: [{ kind: 'learner', color: 0xc1121f, path: [[-1.75, -60], [-1.75, -8], [-1.2, -2], [0.6, 0.8], [1.9, -3], [1.75, -12], [1.75, -300]], intro: [[0, 20], [7, 54]], answer: [[0, 54], [2, 58], [5, 66], [9, 90]], blink: 'left' }]
});
