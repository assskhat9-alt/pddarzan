// Question 181: one-way street (5.5); the white car stopped at the left kerb inside the zone of sign 3.27
// "No stopping" placed on that side → violation.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'down'], laneW: 3.5, city: true, seed: 181 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.27', x: -6.6, z: 8, size: 0.9 }, { code: '5.5', x: 6.6, z: 10, size: 0.9 }],
  peds: [{ x: -7.0, z: -21, rotY: Math.PI / 2, look: { top: 0x2b2d42 } }],
  me: { path: [[0, 90], [0, -900]], intro: [[0, 0], [7, 88]], answer: [[0, 88], [7, 122]] },
  actors: [{ kind: 'car', color: 0xe9ecef, path: [[-4.0, -18], [-4.0, -900]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' }],
  badges: [{ ok: false, actor: 0, h: 2.6, from: 0.3, size: 1.1 }]
});
