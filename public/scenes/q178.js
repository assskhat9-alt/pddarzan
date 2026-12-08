// Question 178: on a bridge with fewer than three lanes our way, stopping to pick up a passenger is prohibited (Rule 87(3)).
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, city: true, seed: 178 },
  props: [{ type: 'guardrail', x: 7.4, z0: 200, z1: -400 }, { type: 'guardrail', x: -7.4, z0: 200, z1: -400 }],
  peds: [{ x: 6.4, z: -14, rotY: -Math.PI / 2, look: { top: 0x111111, bottom: 0x2b2b30 } }],
  duration: 7, answerDuration: 7,
  me: { path: [[4.9, 90], [4.9, -900]], intro: [[0, 0], [7, 84]], answer: [[0, 84], [7, 136]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [0.8, null]] } },
  badges: [{ ok: false, pos: [5.6, 1.8, -12], from: 0.3, to: 3, size: 1.2 }]
});
