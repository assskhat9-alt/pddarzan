// Question 165: on a one-way road (sign 5.5) stopping on the left side is allowed. Answer clip: we stop at the left kerb.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down'], laneW: 3.5, city: true, seed: 165 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '5.5', x: 5.0, z: 6, size: 1.1 }],
  arrows: [{ path: [[1.4, 38], [1.4, 30], [-1.2, 10], [-2.6, 0], [-2.6, -3]], color: 'green' }],
  me: {
    path: [[1.4, 80], [1.4, 30], [-1.2, 10], [-2.6, 0], [-2.6, -4]],
    intro: [[0, 0], [7, 63.4]], answer: [[0, 63.4], [3, 69.46], [5.5, 74], [8, 74.1]], blink: { intro: [[3, 'left']], answer: [[0, 'left'], [5.5, null]] }
  },
  badges: [{ ok: true, pos: [-2.6, 2.6, -8], from: 5, size: 1.0 }]
});
