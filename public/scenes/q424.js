// Question 424: a "road works" warning does not forbid stopping — stopping at the right edge here is allowed.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 424 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '1.23', x: 5.4, z: -2, size: 1.3 }],
  arrows: [{ path: [[1.5, 18], [1.8, 10], [3.0, 0], [3.2, -8]], color: 'blue' }],
  me: { path: [[1.45, 70], [1.45, 14], [3.0, 0], [3.2, -10], [3.2, -14]], intro: [[0, 0], [7, 62.6]], answer: [[0, 62.6], [3, 70], [5, 78], [8, 78.5]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [5, 'hazard']] } },
  badges: [{ ok: true, pos: [3.2, 2.8, -12], from: 4.8, size: 1.0 }]
});
