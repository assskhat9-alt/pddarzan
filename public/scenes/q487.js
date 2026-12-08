// Question 487: at least 3 m remain between our car and the solid line — stopping is allowed (Rule 87(4)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 4.8, center: 'solid', city: true, seed: 487 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '2.1', x: 6.6, z: -4, size: 1.2 }],
  labels: [{ text: '≥ 3 м', pos: [1.2, 1.4, -9], phase: 'both', size: 0.8 }],
  arrows: [{ path: [[0.15, -9], [3, -9]], color: 'blue', width: 0.2, hideAt: 99 }],
  me: { path: [[1.4, 70], [1.4, 8], [3.6, -4], [3.6, -14], [3.6, -18]], intro: [[0, 0], [7, 63.8]], answer: [[0, 63.8], [3, 72], [5, 80], [8, 80.1]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [5, 'hazard']] } },
  badges: [{ ok: true, pos: [3.6, 2.8, -13], from: 4.8, size: 1.0 }]
});
