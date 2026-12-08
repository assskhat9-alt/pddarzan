// Question 255: the places lie beyond the end of the town: outside town only the right-hand side may be used, so "B" and "C" are allowed and "A" is not.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 255 },
  duration: 7, answerDuration: 8,
  signs: [{ code: 'townend', arg: 'ҰЗЫНАҒАШ', x: 5.6, z: 0, size: 1.6 }],
  arrows: [
    { path: [[1.5, 20], [0.6, 12], [-2.0, 2], [-2.8, -8], [-2.9, -14]], label: 'A', labelAt: [-3.9, -13], color: 'blue' },
    { path: [[1.5, 20], [1.9, 8], [2.9, -8], [3.0, -22], [3.0, -28]], label: 'B', labelAt: [2.2, -30], color: 'blue' },
    { path: [[1.5, 20], [2.1, 14], [3.8, 8], [4.2, 3], [4.2, 1]], label: 'C', labelAt: [5.2, 5], color: 'blue' }
  ],
  me: { path: [[1.45, 70], [1.45, 20], [4.0, 4], [4.1, -8], [4.1, -12]], intro: [[0, 0], [7, 44]], answer: [[0, 44], [3, 66], [6, 78], [8, 80]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [6, 'hazard']] } },
  badges: [{ ok: false, pos: [-2.9, 2.0, -14], from: 0.3, to: 4, size: 1.0 }, { ok: true, pos: [3.0, 2.4, -28], from: 0.5, size: 1.0 }, { ok: true, pos: [4.2, 2.0, 1], from: 0.5, to: 4, size: 0.9 }]
});
