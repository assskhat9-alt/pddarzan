// Question 236: the sign shows an exit onto a one-way road going left with a contraflow bus lane: only route vehicles may turn right — we may go straight, left or make a U-turn.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, cross: { lanes: 2, laneW: 3.5, center: 'solid' }, seed: 236 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '5.13.bus', x: 4.8, z: 10.5, size: 1.1 }],
  peds: [{ x: -6.5, z: -9.5, rotY: 0, look: { top: 0x222222 } }],
  me: { path: [[1.6, 60], [1.6, -300]], intro: [[0, 0], [3.5, 24], [7, 40]], answer: [[0, 40], [3, 56], [8, 92]] },
  badges: [{ ok: false, pos: [11, 2.4, 3.5], from: 0.3, to: 4, size: 1.0 }, { ok: true, pos: [-10, 2.4, -1.75], from: 0.3, to: 4, size: 1.0 }, { ok: true, pos: [1.6, 2.8, -16], from: 0.3, to: 3, size: 1.0 }]
});
