// Question 434: outside town we may stop only on the right-hand side — place "B".
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 434 },
  duration: 7, answerDuration: 8,
  signs: [{ code: 'townend', arg: 'АУЫЛ', x: 5.8, z: -4, size: 1.5 }],
  arrows: [
    { path: [[1.5, 16], [0.6, 6], [-2.0, -4], [-2.8, -10], [-2.9, -14]], label: 'A', labelAt: [-3.9, -13], color: 'blue' },
    { path: [[1.5, 16], [2.0, 6], [3.0, -4], [3.1, -10], [3.1, -14]], label: 'B', labelAt: [4.4, -13], color: 'blue' }
  ],
  me: { path: [[1.45, 70], [1.45, 14], [3.0, 0], [3.1, -12], [3.1, -16]], intro: [[0, 0], [7, 61.8]], answer: [[0, 61.8], [3, 68], [5, 78], [8, 79]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [5, 'hazard']] } },
  badges: [{ ok: false, pos: [-2.9, 2.0, -14], from: 0.4, to: 5, size: 1.0 }, { ok: true, pos: [3.1, 2.4, -14], from: 0.5, size: 1.0 }]
});
