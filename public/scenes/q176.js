// Question 176: parking on bridges is prohibited regardless of the number of lanes (Rule 88(2)). ✕, we drive on.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, seed: 176 },
  duration: 7, answerDuration: 7,
  props: [{ type: 'yellowline', x: 6.6, z0: 200, z1: -400 }],
  arrows: [{ path: [[4.9, 14], [5.2, 6], [6.0, 0], [6.0, -6]], color: 'green' }],
  me: { path: [[4.9, 90], [4.9, -900]], intro: [[0, 0], [7, 70]], answer: [[0, 70], [7, 125]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [0.8, null]] } },
  badges: [{ ok: false, pos: [6.0, 1.8, -4], from: 0.3, to: 3, size: 1.2 }]
});
