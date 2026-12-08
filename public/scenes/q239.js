// Question 239: outside town we may stop only on the right-hand side — place "B" (Rule 84).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 239 },
  duration: 7, answerDuration: 8,
  arrows: [
    { path: [[1.5, 12], [0.6, 2], [-2.0, -8], [-2.8, -14], [-2.9, -18]], label: 'A', labelAt: [-3.9, -17], color: 'yellow' },
    { path: [[1.5, 12], [2.0, 2], [3.4, -8], [4.0, -14], [4.0, -18]], label: 'B', labelAt: [5.2, -17], color: 'yellow' }
  ],
  me: { path: [[1.45, 70], [1.45, 12], [3.9, -8], [4.0, -22], [4.0, -26]], intro: [[0, 0], [7, 44]], answer: [[0, 44], [3, 68], [6, 86], [8, 88]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [6, 'hazard']] } },
  actors: [{ kind: 'bus', color: 0x2a9d8f, lights: true, path: [[-1.8, -400], [-1.8, 400]], intro: [[0, 330], [7, 372]], answer: [[0, 372], [8, 470]] }],
  badges: [{ ok: false, pos: [-2.9, 2.0, -18], from: 0.3, to: 3.5, size: 1.0 }, { ok: true, pos: [4.0, 2.8, -18], from: 0.8, size: 1.1 }]
});
