// Question 412: sign 4.2.3 lets us pass the obstacle on either side.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up'], laneW: 4.2, city: true, seed: 412 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '4.2.3', x: 0, z: -13, size: 1.3, poleH: 1.0 }, { code: '1.23', x: 5.4, z: -6, size: 1.2 }],
  props: [{ type: 'roadworks', x0: -1.6, x1: 1.6, z: -16, len: 0 }],
  arrows: [
    { path: [[1.0, 16], [-1.2, 2], [-3.0, -10], [-2.8, -22]], color: 'blue' },
    { path: [[1.8, 16], [2.8, 2], [3.2, -10], [2.8, -22]], color: 'blue' }
  ],
  me: { path: [[2.0, 70], [2.0, 6], [3.0, -8], [3.0, -22], [2.0, -34], [2.0, -400]], intro: [[0, 0], [7, 67.6]], answer: [[0, 67.6], [4, 90], [8, 140]] },
  badges: [{ ok: true, pos: [-3.0, 2.4, -14], from: 0.2, to: 4, size: 1.0 }, { ok: true, pos: [3.2, 2.4, -14], from: 0.2, to: 4, size: 1.0 }]
});
