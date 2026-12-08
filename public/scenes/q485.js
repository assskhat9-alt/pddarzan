// Question 485: less than 3 m would remain between the stopped car and the solid line — stopping is prohibited (Rule 87(4)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.2, center: 'solid', city: true, seed: 485 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '2.1', x: 5, z: -4, size: 1.2 }],
  labels: [{ text: '1,7 м', pos: [1.2, 1.4, -9], phase: 'both', size: 0.8 }],
  arrows: [{ path: [[0.15, -9], [2.2, -9]], color: 'blue', width: 0.2, hideAt: 99 }],
  me: { path: [[1.4, 70], [1.4, 8], [2.3, -4], [2.3, -14], [2.3, -18]], intro: [[0, 0], [7, 65.8]], answer: [[0, 65.8], [7, 96]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [0.8, null]] } },
  badges: [{ ok: false, pos: [2.3, 2.8, -13], from: 0.4, size: 1.0 }]
});
