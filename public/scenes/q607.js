// Question 607 (tram driver's cab): the officer shows us his left side with his right arm forward: a tram may turn left only (Rule 33).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, tram: true, crossTram: true, seed: 607 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'railpath', pts: [[1.55, 14], [1.55, 8], [3.2, 3.0], [8, 1.55], [16, 1.55]] }, { type: 'railpath', pts: [[1.55, 14], [1.55, 6], [0.6, -0.6], [-4, -1.55], [-16, -1.55]] }, { type: 'officer', x: -0.6, z: -1.2, rotY: Math.PI / 2, pose: 'forward', scale: 1.9 }],
  me: { cab: 'tram', path: [[1.55, 60], [1.55, 6], [0.6, -0.6], [-4, -1.55], [-300, -1.55]], intro: [[0, 0], [4.5, 38], [7, 48.5]], answer: [[0, 48.5], [1.5, 49.5], [8, 82]] },
  actors: [{ kind: 'car', color: 0x3a6ea5, path: [[-9.5, -40], [-9.5, -40.1]], intro: [[0, 0]], answer: [[0, 0]] }],
  badges: [{ ok: true, pos: [-8, 2.6, -1.55], from: 0.3, to: 4, size: 1.0 }, { ok: false, pos: [1.55, 2.6, -11], from: 0.3, to: 4, size: 1.0 }, { ok: false, pos: [9, 2.6, 1.55], from: 0.3, to: 4, size: 1.0 }]
});
