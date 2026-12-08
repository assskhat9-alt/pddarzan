// Question 70: sign 3.19 "No U-turn" forbids only the U-turn (trajectory A); the left turn (B) is allowed.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', seed: 70 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '3.19', x: 4.6, z: 11.5 }],
  arrows: [{ path: [[1.0, 19], [0.6, 6], [-0.4, 1.5], [-2.0, 2.5], [-2.2, 10]], label: 'A', labelAt: [-2.4, 11.5], color: 'green' }, { path: [[1.4, 19], [1.2, 6], [-0.5, 0.2], [-5, -1.5], [-10, -1.75]], label: 'B', labelAt: [-11.5, -1.75], color: 'green' }],
  me: {
    path: [[1.4, 55], [1.4, 14], [1.3, 6], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]],
    intro: [[0, 0], [3.5, 20], [7, 33]], answer: [[0, 33], [2, 40], [4, 50], [8, 78]], blink: 'left'
  },
  badges: [{ ok: true, pos: [-6, 2.6, -1.6], from: 0.6, to: 3.5, size: 1.1 }]
});
