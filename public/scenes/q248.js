// Question 248: sign 1.14 "steep ascent": the oncoming car is going downhill, so it must give way even though the rocks are on our side.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 248 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '1.14', x: 5.2, z: -2, size: 1.2 }],
  props: [{ type: 'rocks', x0: 0.9, x1: 3.9, z0: -14, z1: -26 }],
  me: { path: [[1.5, 80], [1.5, 2], [-1.3, -10], [-1.3, -30], [1.5, -44], [1.5, -400]], intro: [[0, 0], [7, 73.8]], answer: [[0, 73.8], [3, 85], [5.5, 112], [9, 150]], blink: { intro: [[5, 'left']], answer: [[0, 'left'], [4, 'right'], [6.5, null]] } },
  actors: [{ kind: 'car', color: 0xd62828, lights: true, path: [[-1.7, -400], [-1.7, 300]], intro: [[0, 335], [7, 354]], answer: [[0, 354], [2.5, 355], [5, 355.5], [9, 385]] }]
});
