// Question 283: sign 3.20 "No overtaking" allows overtaking only single vehicles moving slower than 30 km/h.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 283 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '3.20', x: 5.2, z: -2, size: 1.3 }],
  me: { path: [[1.4, 90], [1.4, 22], [-1.7, 9], [-1.7, -52], [1.4, -68], [1.4, -500]], intro: [[0, 0], [7, 70.6]], answer: [[0, 70.6], [2, 82], [5, 122], [7, 148], [9, 172]], blink: { intro: [[4, 'left']], answer: [[0, 'left'], [4, 'right'], [7, null]] } },
  actors: [{ kind: 'dump', color: 0xe8681a, cab: 0xe8681a, path: [[1.7, 20], [1.7, -500]], intro: [[0, 0], [7, 20]], answer: [[0, 20], [9, 44]] }],
  labels: [{ text: '< 30 км/сағ болса', actor: 0, h: 4.4, from: 0.4, size: 1.3 }]
});
