// Question 466: we are on the main road (2.1) that goes straight — overtaking the bus is allowed (Rule 81(2) bans it only off the main road).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 466 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '2.1', x: 5.2, z: -4, size: 1.4 }],
  me: { path: [[1.4, 90], [1.4, 18], [-1.7, 5], [-1.7, -40], [1.4, -56], [1.4, -500]], intro: [[0, 0], [7, 73.6]], answer: [[0, 73.6], [2, 84], [5, 124], [7, 150], [9, 174]], blink: { intro: [[4, 'left']], answer: [[0, 'left'], [4, 'right'], [7, null]] } },
  actors: [{ kind: 'bus', color: 0xc23b78, path: [[1.7, 6], [1.7, -500]], intro: [[0, 0], [7, 20]], answer: [[0, 20], [9, 46]] }],
  badges: [{ ok: true, pos: [-1.7, 2.8, -4], from: 0.3, to: 2.6, size: 1.1 }]
});
