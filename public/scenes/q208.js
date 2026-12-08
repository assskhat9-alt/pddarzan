// Question 208: outside town stopping is allowed at the right edge (place "A"), but not on the hatched island 1.16 (place "B").
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 208 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'hatch', x0: 3.7, x1: 8.6, z0: 6, z1: -14 }],
  arrows: [{ path: [[1.6, 16], [1.8, 4], [2.3, -8], [2.8, -17], [2.9, -22]], label: 'A', labelAt: [1.9, -22], color: 'green' }, { path: [[1.6, 16], [2.2, 6], [3.6, 0], [5.9, -3], [6.2, -6]], label: 'B', labelAt: [7.4, -5], color: 'green' }],
  me: { path: [[1.45, 70], [1.45, 22], [2.7, -6], [2.9, -22], [2.9, -26]], intro: [[0, 0], [7, 55]], answer: [[0, 55], [3, 74], [6, 90], [8, 93]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [6, 'hazard']] } },
  actors: [{ kind: 'car', color: 0xd62828, lights: true, path: [[-1.8, -400], [-1.8, 400]], intro: [[0, 300], [7, 345]], answer: [[0, 345], [8, 470]] }],
  badges: [{ ok: false, pos: [6.2, 1.8, -6], from: 0.3, to: 3.5, size: 1.1 }, { ok: true, pos: [2.9, 2.8, -22], from: 0.8, size: 1.1 }]
});
