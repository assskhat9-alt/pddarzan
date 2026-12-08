// Question 361: sign 4.2.3 lets us pass the obstacle on either side — both paths "A" and "B" are allowed.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up'], laneW: 4.2, seed: 361 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '4.2.3', x: -0.9, z: -13, size: 1.3, poleH: 1.0 }],
  props: [{ type: 'roadworks', x0: -1.8, x1: 1.8, z: -16, len: 0 }],
  arrows: [
    { path: [[1.0, 16], [-1.4, 2], [-3.2, -12], [-2.8, -22], [-1.6, -28]], label: 'A', labelAt: [-4.6, -10], color: 'blue' },
    { path: [[1.6, 16], [2.8, 2], [3.4, -12], [2.8, -22], [1.6, -28]], label: 'B', labelAt: [4.8, -10], color: 'blue' }
  ],
  me: { path: [[2.0, 70], [2.0, 6], [3.0, -8], [3.0, -22], [2.0, -34], [2.0, -400]], intro: [[0, 0], [7, 71.8]], answer: [[0, 71.8], [4, 90], [8, 140]] },
  badges: [{ ok: true, pos: [-3.2, 2.4, -14], from: 0.2, to: 4, size: 1.0 }, { ok: true, pos: [3.4, 2.4, -14], from: 0.2, to: 4, size: 1.0 }]
});
