// Question 179: reversing on bridges is prohibited (Rule 59). The car ahead may not back onto the bridge to pick up the passenger.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, city: true, seed: 179 },
  props: [{ type: 'guardrail', x: 7.4, z0: 200, z1: -400 }, { type: 'guardrail', x: -7.4, z0: 200, z1: -400 }],
  peds: [{ x: 6.4, z: 8, rotY: -Math.PI / 2, look: { top: 0x111111, bottom: 0x2b2b30 } }],
  duration: 7, answerDuration: 7,
  arrows: [{ path: [[5.25, 8], [5.25, 18], [5.4, 22]], color: 'blue' }],
  me: { path: [[4.9, 70], [4.9, -900]], intro: [[0, 0], [7, 40]], answer: [[0, 40], [3, 46], [7, 48]] },
  actors: [{ kind: 'car', color: 0xd62828, path: [[5.25, 2], [5.25, -900]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' }],
  badges: [{ ok: false, pos: [5.25, 2.2, 14], from: 0.3, to: 4, size: 1.2 }]
});
