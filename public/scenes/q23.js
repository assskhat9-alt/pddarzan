// Question 23: U-turn on a narrow country road ahead of a level crossing without barrier.
// As in the exam picture: sign 1.2 (locomotive) with the one-stripe plate 1.4 below it and a St Andrew's cross
// beside it on the right, the railway crossing the road a little further on. The U-turn is made before the
// signs, not on the crossing, and visibility is good → allowed. Answer clip: we make the U-turn.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', railway: -26, narrow: [90, -400], width: 5.2, seed: 23 },
  duration: 7, answerDuration: 8,
  signs: [
    { code: '1.2', x: 3.5, z: -5.5, size: 1.1 },
    { code: '1.4', arg: '1', x: 3.5, z: -5.44, size: 1.0, y: -1.45 },
    { code: '1.3.1', x: 3.0, z: -10.5, size: 0.95 },
    { code: '1.3.1', x: -3.6, z: -23.5, size: 0.9, rotY: Math.PI }
  ],
  arrows: [{ path: [[1.3, 9], [1.3, 3], [1.8, -0.5], [1.3, -4], [-0.1, -5.4], [-1.4, -3.8], [-1.3, 1]], color: 'green' }],
  me: {
    path: [[1.3, 70], [1.3, 3], [1.8, -0.5], [1.3, -4], [-0.1, -5.4], [-1.4, -3.8], [-1.3, 1], [-1.3, 30], [-1.3, 300]],
    intro: [[0, 0], [3.5, 38], [7, 65]],
    answer: [[0, 65], [2, 69], [5, 76], [8, 94]],
    blink: 'left'
  }
});
