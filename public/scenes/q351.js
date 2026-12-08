// Question 351: the crossing road is one-way to the left with a contraflow bus lane; from our right lane we may only go straight on.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 2, laneW: 3.5, center: 'solid' }, seed: 351 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '5.13.bus', x: 8.4, z: 10.5, size: 1.2 }],
  me: { path: [[5.25, 62], [5.25, -300]], intro: [[0, 0], [3.5, 24], [7, 43.2]], answer: [[0, 43.2], [3, 56], [8, 90]] },
  actors: [
    { kind: 'coach', color: 0x5fa8c9, lights: true, path: [[-150, 5.25], [150, 5.25]], intro: [[0, 140]], answer: [[0, 140]] },
    { kind: 'dump', color: 0xf2c230, cab: 0xf2c230, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 140.5]], answer: [[0, 140.5]] }
  ],
  badges: [{ ok: true, pos: [5.25, 2.8, -15], from: 0.3, to: 4, size: 1.0 }, { ok: false, pos: [13, 2.4, 5.25], from: 0.3, to: 4, size: 1.0 }]
});
