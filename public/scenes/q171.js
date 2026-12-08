// Question 171: the right lane is a bus lane (5.9) separated by a solid line — other vehicles may not use it (Rule 126).
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, city: true, seed: 171 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '5.8.2', x: 8.2, z: -6, size: 0.9 }],
  arrows: [{ path: [[1.75, 16], [2.2, 6], [4.6, -2], [5.25, -10]], color: 'yellow' }],
  me: { path: [[1.4, 90], [1.4, -900]], intro: [[0, 0], [7, 86.2]], answer: [[0, 86.2], [7, 120]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [0.8, null]] } },
  actors: [{ kind: 'dump', path: [[1.75, 62], [1.75, -900]], intro: [[0, 0], [7, 60]], answer: [[0, 60], [7, 108]], blink: 'hazard' }],
  badges: [{ ok: false, pos: [5.25, 2.2, -8], from: 0.3, to: 3, size: 1.2 }]
});
