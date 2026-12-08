// Question 106: sign 4.1.1 "Straight only" with plate 7.4 (car) — applies to cars, so we may only go straight.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 106 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '4.1.1', x: 4.6, z: 9 }],
  peds: [{ x: -6.5, z: 9, rotY: 2.6, look: { top: 0x264653 } }, { x: -7.2, z: 9.6, rotY: 2.6, look: { top: 0xe76f51, h: 1.6 } }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 24], [7, 42]], answer: [[0, 42], [3, 58], [8, 92]] },
  badges: [{ ok: false, pos: [-9, 2.4, -1.5], from: 0.3, to: 2.5, size: 1.0 }, { ok: false, pos: [9, 2.4, 1.5], from: 0.3, to: 2.5, size: 1.0 }]
});
