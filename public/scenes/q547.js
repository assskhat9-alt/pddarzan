// Question 547: sign 3.27 acts only on its own side of the road, starting from the sign.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.8, center: 'dashed', city: true, seed: 547 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.27', x: 5.4, z: -2, size: 1.3 }],
  arrows: [{ path: [[3.2, -2], [3.2, -36]], color: 'yellow', width: 0.5 }],
  labels: [{ text: 'белгіден бастап, оң жақта', pos: [2.4, 3.0, -20], from: 0.3, size: 1.0 }],
  me: { path: [[1.45, 80], [1.45, -400]], intro: [[0, 0], [7, 74]], answer: [[0, 74], [7, 106]] },
  badges: [{ ok: false, pos: [3.2, 2.2, -12], from: 0.3, to: 5, size: 1.1 }]
});
