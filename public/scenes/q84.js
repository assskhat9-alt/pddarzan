// Question 84: sign 5.19 "Dead end" only informs that the road to the right has no through way —
// turning right is allowed. Answer clip: we turn right.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 84 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '5.19', x: 7.4, z: 4.6, rotY: 0, size: 0.8 }],
  me: {
    path: [[1.4, 50], [1.4, 12], [1.9, 6], [4.5, 2.2], [9, 1.4], [30, 1.4], [200, 1.4]],
    intro: [[0, 0], [3.5, 22], [7, 37.2]], answer: [[0, 37.2], [2, 41], [4, 52], [8, 76]], blink: 'right'
  }
});
