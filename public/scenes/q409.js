// Question 409: we stand on the officer's side (straight and right allowed); the tram faces the officer's chest and may only turn, so we need not give way.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, crossTram: true, seed: 409 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'officer', x: 0.2, z: 0.2, rotY: Math.PI / 2 + 0.3, pose: 'down' }],
  me: { path: [[1.6, 55], [1.6, -300]], intro: [[0, 0], [3.5, 22], [7, 37]], answer: [[0, 37], [3, 56], [8, 92]] },
  actors: [{ kind: 'tram', color: 0xc0392b, path: [[-200, 1.55], [200, 1.55]], intro: [[0, 150], [7, 181]], answer: [[0, 181], [8, 181.2]] }],
  badges: [{ ok: false, pos: [-8, 4.4, 1.55], from: 0.4, to: 4, size: 1.0 }, { ok: true, pos: [1.6, 2.8, -12], from: 0.4, to: 4, size: 1.0 }]
});
