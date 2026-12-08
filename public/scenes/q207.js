// Question 207: we drive a route bus — signs 4.1.1 do not apply to route vehicles (annex 1), so turning left is allowed.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, main: { lanes: 1, laneW: 4.0, center: 'double' }, seed: 207 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '4.1.1', x: 0, z: 9 }],
  me: { path: [[2.0, 55], [2.0, 10], [1.6, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.6], [-60, -1.75], [-250, -1.75]], intro: [[0, 0], [3.5, 22], [7, 38]], answer: [[0, 38], [2, 45], [4, 56], [8, 80]], blink: 'left' },
  actors: [
    { kind: 'suv', color: 0xd7d9dc, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 100], [7, 139]], answer: [[0, 139], [8, 139.3]] },
    { kind: 'car', color: 0xf2f2f2, path: [[2.0, -18], [2.0, -400]], intro: [[0, 0], [7, 14]], answer: [[0, 14], [8, 80]] }
  ],
  badges: [{ ok: true, pos: [-9, 2.6, -1.6], from: 0.4, to: 3.5, size: 1.1 }]
});
