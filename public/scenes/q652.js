// Question 652: sign 2.4: we may start the right turn if we do not hinder the truck on the main road.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 652 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '2.4', x: 4.6, z: 8, size: 1.2 }],
  peds: [{ x: -6.4, z: 8, rotY: 0, look: { top: 0xffffff } }],
  me: { path: [[1.5, 55], [1.5, 12], [1.9, 7], [4.5, 3], [9, 1.6], [30, 1.5], [200, 1.5]], intro: [[0, 0], [3.5, 22], [7, 38.6]], answer: [[0, 38.6], [2.5, 48], [5, 62], [9, 86]], blink: 'right' },
  actors: [{ kind: 'truck', color: 0x2f6fd8, cab: 0xf4f4f4, lights: true, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 100], [7, 138]], answer: [[0, 138], [5, 138.4], [9, 158]] }],
  badges: [{ ok: true, pos: [10, 2.6, 1.6], from: 0.8, to: 4, size: 1.0 }]
});
