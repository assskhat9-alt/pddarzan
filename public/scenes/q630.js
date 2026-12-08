// Question 630: sign 2.6: the oncoming car has priority on the narrow bridge — we give way.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', bridge: [-10, -40], width: 4.2, seed: 630 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '2.6', x: 4.6, z: 2, size: 1.2 }],
  me: { path: [[1.4, 80], [1.4, 8], [-0.35, -8], [-0.35, -41], [1.4, -54], [1.4, -400]], intro: [[0, 0], [3.5, 40], [7, 62]], answer: [[0, 62], [2, 66], [4.5, 66.5], [6, 74], [9, 100]] },
  actors: [{ kind: 'taxi', color: 0xf2c230, lights: true, path: [[-1.8, -300], [-1.8, -56], [0.2, -42], [0.2, -6], [-1.8, 8], [-1.8, 300]], intro: [[0, 240], [7, 262]], answer: [[0, 262], [2.5, 288], [5, 312], [9, 350]] }]
});
