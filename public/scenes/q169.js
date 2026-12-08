// Question 169: three lanes in our direction on the bridge — stopping to pick up a passenger is allowed.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'up', 'down', 'down', 'down'], laneW: 3.5, seed: 169 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'guardrail', x: 10.8, z0: 200, z1: -400 }, { type: 'guardrail', x: -10.8, z0: 200, z1: -400 }],
  peds: [{ x: 9.6, z: -14, rotY: -Math.PI / 2, look: { top: 0x111111, bottom: 0x2b2b30 } }],
  me: { path: [[8.4, 90], [8.4, 0], [9.0, -10], [9.0, -12]], intro: [[0, 0], [7, 80]], answer: [[0, 80], [3, 87.5], [5, 89.6], [8, 89.7]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [5, 'hazard']] } },
  badges: [{ ok: true, pos: [9.0, 2.6, -16], from: 4.6, size: 1.1 }]
});
