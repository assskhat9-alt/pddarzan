// Question 393: the officer's arms are down and we face his side — straight or right (Rule 33); the lane sign also allows that from our lane.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 1, laneW: 3.5, center: 'dashed' }, zebra: false, seed: 393 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'officer', x: -0.6, z: 0.4, rotY: Math.PI / 2 + 0.7, pose: 'down' }, { type: 'lanearrow', x: 5.25, z: 14, dirs: 'SR' }],
  lights: [{ x: 8.4, z: 6.2, intro: 'yellow' }],
  arrows: [{ path: [[5.25, 11], [5.25, -14]], color: 'green' }, { path: [[5.25, 11], [5.4, 7], [7, 3], [10, 1.75], [14, 1.75]], color: 'green' }],
  me: { path: [[5.25, 58], [5.25, -300]], intro: [[0, 0], [3.5, 26], [7, 42]], answer: [[0, 42], [3, 58], [8, 92]] },
  badges: [{ ok: true, pos: [5.25, 2.8, -15], from: 0.3, to: 4, size: 1.0 }, { ok: true, pos: [14, 2.4, 1.75], from: 0.3, to: 4, size: 1.0 }]
});
