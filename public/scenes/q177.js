// Question 177: parking on bridges is prohibited (Rule 88(2)), even where stopping is allowed.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'up', 'down', 'down', 'down'], laneW: 3.5, seed: 177 },
  duration: 7, answerDuration: 7,
  props: [{ type: 'guardrail', x: 10.8, z0: 200, z1: -400 }, { type: 'guardrail', x: -10.8, z0: 200, z1: -400 }],
  arrows: [{ path: [[8.4, 14], [8.8, 6], [9.4, 0], [9.4, -6]], color: 'green' }],
  me: { path: [[8.4, 90], [8.4, -900]], intro: [[0, 0], [7, 70]], answer: [[0, 70], [7, 125]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [0.8, null]] } },
  badges: [{ ok: false, pos: [9.4, 1.8, -4], from: 0.3, to: 3, size: 1.2 }]
});
