// Question 342: sign 3.27 applies to the carriageway; pocket "B" is outside it, so stopping is allowed only at "B".
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 342 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '3.27', x: 5.4, z: 2, size: 1.5 }],
  props: [{ type: 'lot', x0: 4.0, x1: 10, z0: 8, z1: -12 }],
  arrows: [
    { path: [[1.5, 26], [1.7, 14], [2.6, -6], [2.8, -16], [2.8, -22]], label: 'A', labelAt: [1.6, -24], color: 'blue' },
    { path: [[2.0, 26], [3.4, 16], [5.8, 8], [7.2, 0], [7.2, -4]], label: 'B', labelAt: [8.8, -2], color: 'blue' }
  ],
  me: { path: [[1.45, 80], [1.45, 24], [3.4, 14], [6.6, 4], [7.0, -4], [7.0, -8]], intro: [[0, 0], [7, 58.6]], answer: [[0, 58.6], [3, 70], [6, 84], [8, 85]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [6, 'hazard']] } },
  badges: [{ ok: false, pos: [2.8, 2.2, -16], from: 0.3, to: 4, size: 1.0 }, { ok: true, pos: [7.2, 2.6, -4], from: 0.8, size: 1.0 }]
});
