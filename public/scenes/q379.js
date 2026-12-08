// Question 379: for a truck over 3.5 t sign 3.22 allows overtaking only single vehicles slower than 30 km/h.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 379 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '3.22', x: 5.2, z: -4, size: 1.4 }],
  me: { path: [[1.4, 90], [1.4, 18], [-1.7, 5], [-1.7, -40], [1.4, -56], [1.4, -500]], intro: [[0, 0], [7, 73.6]], answer: [[0, 73.6], [2, 84], [5, 124], [7, 150], [9, 174]], blink: { intro: [[4, 'left']], answer: [[0, 'left'], [4, 'right'], [7, null]] } },
  actors: [{ kind: 'tractor', color: 0xc0281e, path: [[1.7, 6], [1.7, -500]], intro: [[0, 0], [7, 20]], answer: [[0, 20], [9, 42]] }],
  labels: [{ text: '< 30 км/сағ болса', actor: 0, h: 4.2, from: 0.4, size: 1.3 }]
});
