// Question 247: sign 1.13 "steep descent": when passing is difficult on a slope, the driver going downhill gives way — that is us, so we wait.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 247 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '1.13', x: 5.2, z: -2, size: 1.2 }],
  props: [{ type: 'rocks', x0: -3.9, x1: -0.9, z0: -14, z1: -26 }],
  me: { path: [[1.5, 80], [1.5, -400]], intro: [[0, 0], [7, 73.8]], answer: [[0, 73.8], [2, 76.9], [5.5, 76.99], [7, 80], [9, 100]] },
  actors: [{ kind: 'car', color: 0xd62828, lights: true, path: [[-1.7, -400], [-1.7, -46], [1.2, -30], [1.2, -12], [-1.7, 4], [-1.7, 300]], intro: [[0, 320], [7, 345]], answer: [[0, 345], [3, 366], [6, 400], [9, 440]] }]
});
