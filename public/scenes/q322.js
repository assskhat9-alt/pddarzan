// Question 322: from the officer's left side every direction is allowed, but we are in the left lane, so no right turn: straight, left or U-turn.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, seed: 322 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'officer', x: -1.2, z: 0.4, rotY: Math.PI / 2 + 0.5, pose: 'forward' }],
  arrows: [{ path: [[1.75, 18], [1.75, -14]], color: 'green' }, { path: [[1.75, 18], [1.6, 11], [0.2, 6.4], [-4, 3], [-5, -1.75], [-13, -1.75]], color: 'green' }, { path: [[1.75, 18], [1.4, 13], [0, 10.6], [-1.6, 13], [-1.75, 20]], color: 'green' }],
  actors: [{ kind: 'bus', color: 0x2a9d8f, path: [[-150, 5.25], [150, 5.25]], intro: [[0, 139]], answer: [[0, 139]] }],
  me: { path: [[1.75, 62], [1.75, -300]], intro: [[0, 0], [3.5, 24], [7, 39]], answer: [[0, 39], [3, 56], [8, 90]] },
  badges: [{ ok: true, pos: [1.75, 2.8, -15], from: 0.3, to: 4, size: 1.0 }, { ok: true, pos: [-13, 2.4, -1.75], from: 0.3, to: 4, size: 1.0 }, { ok: true, pos: [-1.75, 2.4, 20], from: 0.3, to: 4, size: 0.9 }]
});
