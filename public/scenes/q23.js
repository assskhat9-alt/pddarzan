// Question 23: U-turn on a rural road ahead of the warning signs for a level crossing.
// The U-turn is not on the crossing and visibility is good → allowed. Answer clip: we make the U-turn.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', railway: -160, seed: 23 },
  duration: 7, answerDuration: 8,
  signs: [
    { code: '1.2', plates: [], x: 4.6, z: -8, size: 1.1 },
    { code: '1.4', arg: '3', x: 4.6, z: -9.5, size: 1.2, y: -1.3 },
    { code: '1.3.1', x: 4.6, z: -150, size: 1.0 }
  ],
  arrows: [{ path: [[1.6, 16], [2.2, 6], [1.6, -1], [-0.6, -3.6], [-2.6, -1.5], [-2.6, 6]], color: 'green' }],
  me: {
    path: [[1.4, 70], [1.4, 14], [2.2, 6], [1.6, -1], [-0.6, -3.6], [-2.6, -1.5], [-2.6, 6], [-2.2, 30], [-2.2, 300]],
    intro: [[0, 0], [3.5, 32], [7, 60]],
    answer: [[0, 60], [2, 64.2], [5, 72], [8, 92]],
    blink: 'left'
  }
});
