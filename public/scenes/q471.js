// Question 471: a broken line separates the lanes and nothing forbids it — moving into the right lane is allowed (giving way to those already there).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'up', 'up'], laneW: 3.5, center: 'double', city: true, seed: 471 },
  duration: 7, answerDuration: 8,
  arrows: [{ path: [[1.75, 20], [2.2, 12], [4.6, 4], [5.25, -4], [5.25, -10]], color: 'green' }],
  me: { path: [[1.75, 90], [1.75, 20], [5.25, 4], [5.25, -900]], intro: [[0, 0], [7, 62]], answer: [[0, 62], [3, 84], [8, 134]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [3, null]] } },
  actors: [{ kind: 'van', color: 0xf4f4f4, path: [[1.75, 6], [1.75, -900]], intro: [[0, 0], [7, 30]], answer: [[0, 30], [8, 60]] }],
  badges: [{ ok: true, pos: [5.25, 2.8, -10], from: 0.3, to: 3.5, size: 1.0 }]
});
