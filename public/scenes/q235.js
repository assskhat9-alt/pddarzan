// Question 235: sign 2.6 "priority for oncoming traffic": the oncoming car is already on the narrow bridge, so we give way.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', bridge: [-10, -40], width: 4.2, seed: 235 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '2.6', x: 4.6, z: 2, size: 1.0 }],
  me: { path: [[1.4, 80], [1.4, 8], [-0.35, -8], [-0.35, -41], [1.4, -54], [1.4, -400]], intro: [[0, 0], [3.5, 40], [7, 69.6]], answer: [[0, 69.6], [2, 71.07], [4.5, 71.25], [6, 74], [9, 100]] },
  actors: [{ kind: 'car', color: 0xd62828, lights: true, path: [[-1.8, -300], [-1.8, -56], [0.2, -42], [0.2, -6], [-1.8, 8], [-1.8, 300]], intro: [[0, 240], [7, 272]], answer: [[0, 272], [2.5, 292], [5, 312], [9, 350]] }]
});
