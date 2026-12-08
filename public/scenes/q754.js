// Question 754: sign 3.21 ends the no-overtaking zone, so we may overtake the grey car.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 4.0, center: 'dashed', seed: 754 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.21', x: 5.6, z: -14, size: 1.3 }],
  me: { path: [[1.8, 90], [1.8, -14], [-2.0, -34], [-2.0, -70], [1.8, -90], [1.8, -900]], intro: [[0, 0], [7, 98]], answer: [[0, 98], [7, 230]], blink: { intro: [[5, 'left']], answer: [[0, 'left'], [1.6, null], [3, 'right'], [4.6, null]] } },
  actors: [{ kind: 'suv', color: 0xb0b4b9, path: [[2.0, 30], [2.0, -900]], intro: [[0, 0], [7, 56]], answer: [[0, 56], [7, 140]] }],
  badges: [{ ok: true, pos: [-2.0, 2.4, -50], from: 0.3, to: 3, size: 1.1 }]
});
