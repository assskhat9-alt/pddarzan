// Question 344: at least 3 m remain to the opposite edge, so stopping to pick up a passenger is allowed (Rule 87(4)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', city: true, seed: 344 },
  duration: 7, answerDuration: 8,
  peds: [{ x: 4.6, z: -12, rotY: Math.PI / 2, look: { top: 0x111111, bottom: 0x2b2b30 } }],
  labels: [{ text: '≥ 3 м', pos: [-1.0, 1.4, -8], phase: 'both', size: 0.7 }],
  arrows: [{ path: [[1.4, 6], [1.5, 0], [2.4, -6], [2.6, -10]], color: 'blue' }, { path: [[-3.2, -8], [1.2, -8]], color: 'blue', width: 0.25, hideAt: 99 }],
  me: { path: [[1.4, 70], [1.4, 6], [2.6, -6], [2.6, -12], [2.6, -14]], intro: [[0, 0], [7, 54]], answer: [[0, 54], [3, 72], [5, 76], [8, 76.1]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [5, 'hazard']] } },
  badges: [{ ok: true, pos: [2.8, 2.8, -12], from: 4.8, size: 1.0 }]
});
