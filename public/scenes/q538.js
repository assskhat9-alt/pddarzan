// Question 538: sign 4.1.1 "Straight ahead" applies at this junction — the truck may not turn right.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, zebra: false, seed: 538 },
  duration: 6, answerDuration: 8,
  view: { look: [3, 0, 14], offset: [-8, 11, 22], fov: 48 },
  signs: [{ code: '4.1.1', x: 0, z: 11, size: 1.6 }],
  actors: [
    { kind: 'dump', color: 0xe8681a, cab: 0xe8681a, path: [[5.25, 17], [5.25, 12], [6.4, 8.4], [9, 5.8], [13, 5.25], [200, 5.25]], intro: [[0, 0]], answer: [[0, 0], [2, 0.3], [8, 3]], blink: 'right' },
    { kind: 'coach', color: 0xf4f4f4, path: [[1.75, 18], [1.75, -300]], intro: [[0, 0]], answer: [[0, 0], [8, 40]] }
  ],
  badges: [{ ok: false, pos: [11, 2.8, 5.25], from: 0.3, size: 1.3 }]
});
