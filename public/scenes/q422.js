// Question 422: the left arm held out by the driver of the parked car signals that he is about to pull away.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 422 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '1.11.2', x: 5.4, z: -2, size: 1.2 }],
  me: { path: [[1.45, 70], [1.45, -400]], intro: [[0, 0], [7, 64]], answer: [[0, 64], [2, 67.08], [4.5, 67.69], [9, 80]] },
  actors: [{ kind: 'car', color: 0xf4f4f4, handSide: true, hand: { intro: true, answer: [[0, true], [3.5, false]] }, path: [[3.3, 4], [3.2, -4], [1.7, -16], [1.7, -400]], intro: [[0, 0]], answer: [[0, 0], [3, 0.4], [6, 16], [9, 42]], blink: { answer: [[0, 'left']] } }]
});
