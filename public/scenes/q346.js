// Question 346: sign 5.8.1 allows only straight on from the middle lane.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 3, laneW: 3.5, center: 'double' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, zebra: false, seed: 346 },
  duration: 7, answerDuration: 8,
  gantries: [{ z: 14, x0: -0.5, x1: 11.6, items: [{ x: 5.25, code: '5.8.1.three', size: 3.0 }] }],
  me: { path: [[5.25, 70], [5.25, -300]], intro: [[0, 0], [7, 41.4]], answer: [[0, 41.4], [3, 58], [8, 92]] },
  actors: [
    { kind: 'car', color: 0x1f5fd1, path: [[1.75, 16], [1.75, -300]], intro: [[0, 0]], answer: [[0, 0], [1, 1], [8, 60]], blink: 'left' },
    { kind: 'van', color: 0xd7d9dc, path: [[8.75, 14], [8.75, -300]], intro: [[0, 0]], answer: [[0, 0]], blink: 'right' }
  ],
  badges: [{ ok: true, pos: [5.25, 3.0, -14], from: 0.4, to: 4, size: 1.1 }]
});
