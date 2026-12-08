// Question 138: we are inside the zone of sign 3.27 "No stopping" (plate 7.2.4) — stopping is prohibited.
// Answer clip: ✕ at the kerb, we drive on.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, center: 'double', city: true, seed: 138 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.27', plates: ['arrowdown'], x: 8.2, z: -16, size: 1.1 }],
  arrows: [{ path: [[4.9, 6], [5.2, -2], [6.1, -8], [6.3, -12]], color: 'blue' }],
  me: { path: [[4.9, 90], [4.9, -900]], intro: [[0, 0], [7, 96.8]], answer: [[0, 96.8], [7, 136]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [0.8, null]] } },
  actors: [{ kind: 'car', color: 0xd62828, lights: true, path: [[-5.25, -300], [-5.25, 300]], intro: [[0, 210], [7, 290]], answer: [[0, 290], [7, 380]] }],
  badges: [{ ok: false, pos: [6.0, 1.8, 4], from: 0.3, to: 3, size: 1.2 }]
});
