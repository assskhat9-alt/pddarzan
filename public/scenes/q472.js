// Question 472: from the officer's left side with the right arm forward every direction is allowed, including a U-turn.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, main: { lanes: 2, laneW: 3.5, center: 'double' }, seed: 472 },
  duration: 7, answerDuration: 10,
  props: [{ type: 'officer', x: -1.6, z: -1.2, rotY: Math.PI / 2 + 0.5, pose: 'forward' }],
  me: { path: [[1.75, 55], [1.75, 14], [1.4, 9], [0, 6.6], [-1.4, 9], [-1.75, 14], [-1.75, 60], [-1.75, 300]], intro: [[0, 0], [3.5, 18], [7, 30]], answer: [[0, 30], [3, 40], [7, 56], [10, 80]], blink: 'left' },
  badges: [{ ok: true, pos: [-1.75, 2.8, 16], from: 1, to: 5, size: 1.0 }]
});
