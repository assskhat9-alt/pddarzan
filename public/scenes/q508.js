// Question 508: at sign 2.5 we stop; turning right we need not give way to the oncoming bus — our paths do not cross.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 508 },
  duration: 7, answerDuration: 10,
  signs: [{ code: '2.5', x: 4.7, z: 6.5, size: 1.1 }],
  me: { path: [[1.5, 55], [1.5, 12], [1.9, 7], [4.5, 3], [9, 1.6], [30, 1.5], [200, 1.5]], intro: [[0, 0], [3.5, 22], [7, 40.2]], answer: [[0, 40.2], [2.5, 43.5], [4, 43.8], [6, 52], [10, 76]], blink: 'right' },
  actors: [{ kind: 'bus', color: 0xc0392b, lights: true, path: [[-1.75, -150], [-1.75, 150]], intro: [[0, 100], [7, 132]], answer: [[0, 132], [10, 205]] }],
  badges: [{ ok: true, pos: [10, 2.6, 1.6], from: 4.5, size: 1.0 }]
});
