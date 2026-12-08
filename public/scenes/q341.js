// Question 341: outside town, after passing the truck we return to the rightmost lane (Rule 63).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'up', 'up'], laneW: 3.6, center: 'double', seed: 341 },
  duration: 7, answerDuration: 9,
  arrows: [{ path: [[1.8, 16], [1.8, -8], [2.8, -16], [5.4, -26], [5.4, -34]], color: 'green' }],
  me: { path: [[1.8, 100], [1.8, -30], [5.4, -46], [5.4, -900]], intro: [[0, 0], [7, 78]], answer: [[0, 78], [4, 140], [9, 204]], blink: { answer: [[1.5, 'right'], [5, null]] } },
  actors: [{ kind: 'semi', color: 0x6c757d, cab: 0x2e8b57, load: { len: 6, over: 0, y: 3.0 }, path: [[5.4, 8], [5.4, -900]], intro: [[0, 0], [7, 22]], answer: [[0, 22], [9, 52]] }]
});
