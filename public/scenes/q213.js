// Question 213: reversing is prohibited wherever a U-turn is prohibited, including bridges (Rules 58-59). The car ahead must not back up.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, center: 'double', seed: 213 },
  duration: 7, answerDuration: 7,
  props: [{ type: 'guardrail', x: 7.4, z0: 200, z1: -400 }, { type: 'guardrail', x: -7.4, z0: 200, z1: -400 }],
  arrows: [{ path: [[5.25, 6], [5.25, 18], [5.25, 28]], width: 0.7, color: 'green' }],
  me: { path: [[4.9, 76], [4.9, -900]], intro: [[0, 0], [7, 38]], answer: [[0, 38], [3, 44], [7, 45]] },
  actors: [{ kind: 'suv', color: 0xd62828, path: [[5.25, 2], [5.25, -900]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' }],
  badges: [{ ok: false, pos: [5.25, 2.6, 14], from: 0.3, to: 5, size: 1.2 }]
});
