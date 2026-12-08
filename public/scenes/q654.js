// Question 654: the red X forbids the lane needed for overtaking — prohibited.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'rev', 'down'], seed: 654 },
  duration: 7, answerDuration: 8,
  laneSignals: [{ x: 0, z: -4, h: 4.6, intro: 'x' }, { x: 3.6, z: -4, h: 4.6, intro: 'down' }],
  gantries: [{ z: -4, x0: -7, x1: 7, items: [] }],
  arrows: [{ path: [[3.6, 24], [2.8, 17], [0.4, 10], [0, 2], [0, -6]], color: 'yellow' }],
  me: { path: [[3.6, 90], [3.6, -900]], intro: [[0, 0], [7, 64]], answer: [[0, 64], [8, 130]] },
  actors: [{ kind: 'suv', color: 0xa7adb3, path: [[3.6, 10], [3.6, -900]], intro: [[0, 0], [7, 26]], answer: [[0, 26], [8, 76]] }],
  badges: [{ ok: false, pos: [0, 2.6, 0], from: 0.3, to: 4.5, size: 1.1 }]
});
