// Question 323: same officer signal, but we are in the right lane — we may go straight or turn right (a left turn or U-turn does not start from here).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, seed: 323 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'officer', x: -1.2, z: 0.4, rotY: Math.PI / 2 + 0.5, pose: 'forward' }],
  arrows: [{ path: [[5.25, 18], [5.25, -14]], color: 'green' }, { path: [[5.25, 18], [5.4, 12], [7, 8], [10, 5.4], [15, 5.25]], color: 'green' }],
  actors: [{ kind: 'bus', color: 0x2a9d8f, path: [[-150, 5.25], [150, 5.25]], intro: [[0, 141]], answer: [[0, 141]] }],
  me: { path: [[5.25, 62], [5.25, -300]], intro: [[0, 0], [3.5, 24], [7, 39]], answer: [[0, 39], [3, 56], [8, 90]] },
  badges: [{ ok: true, pos: [5.25, 2.8, -15], from: 0.3, to: 4, size: 1.0 }, { ok: true, pos: [15, 2.4, 5.25], from: 0.3, to: 4, size: 1.0 }]
});
