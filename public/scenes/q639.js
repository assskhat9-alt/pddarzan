// Question 639: nothing here forbids stopping at the marked place at the right edge — it is allowed.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'up', 'up'], laneW: 3.5, center: 'double', city: true, seed: 639 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '4.7', arg: '50', x: 8.8, z: -4, size: 1.3 }],
  arrows: [{ path: [[1.75, 18], [2.4, 11], [4.8, 4], [5.6, -4], [5.6, -10]], color: 'yellow' }],
  me: { path: [[1.75, 70], [1.75, 18], [5.4, 2], [5.6, -10], [5.6, -14]], intro: [[0, 0], [7, 54]], answer: [[0, 54], [3, 68], [5, 78], [8, 78.5]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [5, 'hazard']] } },
  badges: [{ ok: true, pos: [5.6, 2.8, -12], from: 4.8, size: 1.0 }]
});
