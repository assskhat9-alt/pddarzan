// Question 87: green light, but a queue beyond the junction would leave us stuck on it (Rule 92):
// entering is allowed only to turn right, left or make a U-turn. Answer clip: we turn right.
import { driveScene } from './tpl-drive.js';

const Q = [0xd8dade, 0xc0392b, 0x2f6fd8, 0x5c6670, 0xe9c46a, 0x2a9d8f];
export const build = driveScene({
  world: { type: 'junction', seed: 87 },
  duration: 7, answerDuration: 8,
  lights: [{ x: 4.8, z: 10.1, intro: 'green' }, { x: -4.8, z: -6, intro: 'green' }],
  me: {
    path: [[1.4, 60], [1.4, 15], [1.9, 9], [4.5, 4.5], [9, 1.5], [30, 1.4], [200, 1.4]],
    intro: [[0, 0], [3.5, 24], [7, 40]], answer: [[0, 40], [2, 47], [5, 60], [8, 80]], blink: { intro: [[4, 'right']], answer: 'right' }
  },
  actors: [
    { kind: 'truck', color: 0xd04a7a, cab: 0xd04a7a, path: [[1.75, -16], [1.75, -900]], intro: [[0, 0]], answer: [[0, 0]] },
    ...Q.map((c, i) => ({ kind: i % 2 ? 'hatch' : 'car', color: c, path: [[1.75, -27 - i * 7], [1.75, -900]], intro: [[0, 0]], answer: [[0, 0]] }))
  ]
});
