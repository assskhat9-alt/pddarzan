// Question 23: U-turn on a narrow country road ahead of a level crossing without barrier.
// As in the exam picture: sign 1.2 (locomotive) with the one-stripe plate 1.4 below it and a St Andrew's cross
// beside it on the right, the railway crossing the road a little further on. The U-turn is made before the
// signs, not on the crossing, and visibility is good → allowed. Answer clip: we make the U-turn.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', railway: -26, narrow: [90, -400], width: 5.2, seed: 23 },
  duration: 7, answerDuration: 8,
  signs: [
    { code: '1.2', x: 3.5, z: -4, size: 1.1 },
    { code: '1.4', arg: '1', x: 3.5, z: -3.94, size: 1.0, y: -1.45 },
    { code: '1.3.1', x: 3.0, z: -9, size: 0.95 },
    { code: '1.3.1', x: -3.6, z: -23.5, size: 0.9, rotY: Math.PI }
  ],
  arrows: [{ path: [[1.3, 16], [1.9, 7], [1.5, 1], [-0.2, -1.6], [-1.5, 0.4], [-1.3, 7]], color: 'green' }],
  me: {
    path: [[1.3, 70], [1.3, 14], [1.9, 7], [1.5, 1], [-0.2, -1.6], [-1.5, 0.4], [-1.3, 6], [-1.3, 30], [-1.3, 300]],
    intro: [[0, 0], [3.5, 34], [7, 61]],
    answer: [[0, 61], [2, 65], [5, 72], [8, 90]],
    blink: 'left'
  }
});
