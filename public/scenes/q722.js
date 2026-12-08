// Question 722: the parking sign 6.4 carries a truck plate: this place is set aside for trucks, so the truck may park here (Rule 89).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', seed: 722 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '6.4', plates: ['7.4.truck'], x: 9.8, z: -18, size: 1.3 }],
  props: [{ type: 'lot', x0: 3.6, x1: 10.4, z0: -14, z1: -44 }],
  me: { path: [[1.8, 70], [1.8, -400]], intro: [[0, 0], [7, 75.8]], answer: [[0, 75.8], [7, 110]] },
  actors: [{ kind: 'dump', color: 0xf2c200, path: [[1.8, -8], [1.8, -16], [4.2, -24], [6.6, -31], [6.6, -36]], intro: [[0, 0], [7, 9]], answer: [[0, 9], [3, 26], [4.5, 29.2]], blink: { intro: [[2, 'right']], answer: [[0, 'right'], [4.5, null]] } }],
  badges: [{ ok: true, pos: [6.6, 4.4, -34], from: 4.2, size: 1.1 }]
});
