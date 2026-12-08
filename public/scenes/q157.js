// Question 157: sign 3.28 "No parking" with the plate showing the END of its zone — the stretch before the
// sign is inside the zone, so parking there is prohibited. Answer clip: ✕ before the sign, we drive on.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, center: 'dashed', city: true, seed: 157 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.28', plates: ['arrowdown'], x: 8.2, z: -26, size: 1.2 }],
  peds: [{ x: 7.8, z: -23.5, rotY: -Math.PI / 2, look: { top: 0x111111, bottom: 0x2b2b30 } }],
  me: { path: [[4.9, 80], [4.9, -400]], intro: [[0, 0], [7, 96.2]], answer: [[0, 96.2], [7, 124]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [0.8, null]] } },
  badges: [{ ok: false, pos: [6.0, 1.8, -14], from: 0.3, to: 3, size: 1.2 }]
});
