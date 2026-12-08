// Question 381: on this one-way road in town stopping is allowed in places "A" and "C" (exam answer).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down'], laneW: 3.8, seed: 381 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '5.5', x: 5.4, z: -2, size: 1.3 }, { code: 'townstart', arg: 'ЖЕЗДЫ', x: 8.2, z: -6, size: 1.4 }],
  arrows: [
    { path: [[0.6, 22], [-0.8, 12], [-2.6, 6], [-2.9, 2], [-2.9, 0]], label: 'A', labelAt: [-4.2, 1], color: 'blue' },
    { path: [[1.2, 22], [0.4, 8], [-1.6, -10], [-2.8, -22], [-2.9, -28]], label: 'B', labelAt: [-4.2, -27], color: 'blue' },
    { path: [[1.8, 22], [2.2, 12], [3.0, 5], [3.1, 1]], label: 'C', labelAt: [4.4, 2], color: 'blue' }
  ],
  me: { path: [[1.45, 70], [1.45, 20], [3.0, 6], [3.1, -2], [3.1, -6]], intro: [[0, 0], [7, 57.8]], answer: [[0, 57.8], [3, 66], [6, 74], [8, 74.5]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [6, 'hazard']] } },
  badges: [{ ok: true, pos: [-2.9, 2.0, 1], from: 0.4, to: 5, size: 0.9 }, { ok: false, pos: [-2.9, 2.2, -28], from: 0.4, to: 5, size: 1.0 }, { ok: true, pos: [3.1, 2.0, 1], from: 0.4, to: 5, size: 0.9 }]
});
