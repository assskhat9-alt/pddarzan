// Question 380: sign 3.22 does not bind a car, but the solid centre line 1.1 may not be crossed — overtaking is prohibited.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', solid: [200, -200], seed: 380 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.22', x: 5.2, z: -4, size: 1.4 }],
  arrows: [{ path: [[1.4, 24], [0.6, 17], [-1.6, 10], [-1.8, 2], [-1.8, -4]], color: 'yellow' }],
  me: { path: [[1.45, 90], [1.45, -500]], intro: [[0, 0], [7, 85.8]], answer: [[0, 85.8], [7, 90]] },
  actors: [{ kind: 'tractor', color: 0xc0281e, path: [[1.7, 8], [1.7, -500]], intro: [[0, 0], [7, 14]], answer: [[0, 14], [7, 30]] }],
  badges: [{ ok: false, pos: [-1.8, 2.8, -4], from: 0.3, to: 4.5, size: 1.1 }]
});
