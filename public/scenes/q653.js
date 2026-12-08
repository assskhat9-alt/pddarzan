// Question 653: the lane signals do not forbid our lane or this overtaking (exam answer: allowed).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'rev', 'down'], seed: 653 },
  duration: 7, answerDuration: 8,
  laneSignals: [{ x: 0, z: -4, h: 4.6, intro: 'x' }, { x: 3.6, z: -4, h: 4.6, intro: 'down' }],
  gantries: [{ z: -4, x0: -7, x1: 7, items: [] }],
  
  me: { path: [[3.6, 90], [3.6, -900]], intro: [[0, 0], [7, 64]], answer: [[0, 64], [8, 130]] },
  actors: [{ kind: 'suv', color: 0xa7adb3, path: [[3.6, 10], [3.6, -900]], intro: [[0, 0], [7, 26]], answer: [[0, 26], [8, 76]] }],
  badges: [{ ok: true, pos: [0, 2.6, 0], from: 0.3, to: 4.5, size: 1.1 }]
});
