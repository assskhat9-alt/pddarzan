// Question 82: sign 1.34 "Traffic jam" — the queue beyond the junction would leave us stuck on it (Rule 92).
// Answer clip: we do not enter the junction straight on; we change direction and turn right.
import { driveScene } from './tpl-drive.js';

const Q = [0x2f6fd8, 0xd8dade, 0xc0392b, 0x2a9d8f, 0x5c6670, 0xe9c46a, 0x8d99ae];
export const build = driveScene({
  world: { type: 'junction', seed: 82 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '1.34', x: 4.6, z: 12, size: 0.8 }],
  me: {
    path: [[1.4, 60], [1.4, 15], [1.9, 9], [4.5, 4.5], [9, 1.5], [30, 1.4], [200, 1.4]],
    intro: [[0, 0], [3.5, 24], [7, 40]], answer: [[0, 40], [2, 47], [5, 60], [8, 80]], blink: { intro: [[4, 'right']], answer: 'right' }
  },
  actors: Q.map((c, i) => ({ kind: i === 3 ? 'truck' : (i % 2 ? 'hatch' : 'car'), color: c, path: [[1.75, -12 - i * 7.5], [1.75, -900]], intro: [[0, 0]], answer: [[0, 0]] }))
});
