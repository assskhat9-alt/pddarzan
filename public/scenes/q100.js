// Question 100: sign 4.1.1 "Straight only" placed after the junction acts up to the next junction —
// a U-turn on this stretch is prohibited. Answer clip: ✕ over the U-turn, we drive straight on.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 100 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '4.1.1', x: 4.6, z: -9, size: 0.9 }],
  peds: [{ x: -6, z: 12, rotY: 2.6, look: { top: 0x3a86ff } }, { x: -7, z: 13, rotY: 2.6, look: { top: 0xff006e, h: 1.6 } }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 28], [7, 51.8]], answer: [[0, 51.8], [3, 62], [8, 92]] },
  badges: [{ ok: false, pos: [-0.5, 2.4, -30], from: 0.4, to: 5, size: 1.2 }]
});
