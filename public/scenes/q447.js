// Question 447: the pocket is off the carriageway — parking there is allowed, but not for a long rest or overnight stay.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 447 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '2.1', x: 5.6, z: -2, size: 1.3 }],
  props: [{ type: 'lot', x0: 4.0, x1: 10, z0: 6, z1: -12 }],
  arrows: [{ path: [[1.6, 20], [2.4, 12], [5.4, 4], [7.0, -2], [7.0, -6]], color: 'yellow' }],
  me: { path: [[1.45, 70], [1.45, 18], [3.4, 10], [6.6, 2], [7.0, -6], [7.0, -10]], intro: [[0, 0], [7, 44]], answer: [[0, 44], [3, 64], [6, 78], [8, 79]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [6, 'hazard']] } },
  actors: [{ kind: 'hatch', color: 0xd62828, lights: true, path: [[-1.8, -400], [-1.8, 400]], intro: [[0, 340], [7, 372]], answer: [[0, 372], [8, 470]] }],
  badges: [{ ok: true, pos: [7.0, 2.8, -6], from: 0.6, size: 1.0 }]
});
