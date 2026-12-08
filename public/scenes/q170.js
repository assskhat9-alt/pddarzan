// Question 170: three lanes, but the yellow kerb line 1.4 forbids stopping there → prohibited.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'up', 'down', 'down', 'down'], laneW: 3.5, seed: 170 },
  duration: 7, answerDuration: 7,
  props: [{ type: 'guardrail', x: 10.8, z0: 200, z1: -400 }, { type: 'guardrail', x: -10.8, z0: 200, z1: -400 }, { type: 'yellowline', x: 10.2, z0: 200, z1: -400 }],
  peds: [{ x: 9.6, z: -14, rotY: -Math.PI / 2, look: { top: 0x111111, bottom: 0x2b2b30 } }],
  me: { path: [[8.4, 90], [8.4, -900]], intro: [[0, 0], [7, 84]], answer: [[0, 84], [7, 136]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [0.8, null]] } },
  badges: [{ ok: false, pos: [9.4, 1.8, -12], from: 0.3, to: 3, size: 1.2 }]
});
