// Question 455: the officer faces us with the right arm forward, so only a right turn is allowed — we turn first, before the car making a U-turn (exam answer).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 455 },
  duration: 7, answerDuration: 10,
  props: [{ type: 'officer', x: -0.4, z: 0.2, rotY: Math.PI - 0.6, pose: 'forward' }],
  arrows: [{ path: [[1.6, 13], [1.9, 7], [4.4, 3], [9, 1.7], [13, 1.7]], color: 'blue' }],
  me: { path: [[1.5, 55], [1.5, 12], [1.9, 7], [4.5, 3], [9, 1.6], [30, 1.5], [200, 1.5]], intro: [[0, 0], [3.5, 22], [7, 36]], answer: [[0, 36], [3, 48], [5, 60], [10, 90]], blink: 'right' },
  actors: [{ kind: 'hatch', color: 0xe8681a, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 139]], answer: [[0, 139], [5, 139.4], [8, 147], [10, 156]], blink: 'left' }],
  badges: [{ ok: true, pos: [10, 2.6, 1.6], from: 0.8, to: 4, size: 1.0 }]
});
