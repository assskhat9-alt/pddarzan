// Question 249: we are on the main road (2.1) and the cars wait on the side roads — going straight we pass first (Rule 101).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 249 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '2.1', x: 4.6, z: 9, size: 0.9 }, { code: '4.1.5', x: 4.6, z: 7.4, size: 0.9, y: -1.1 }],
  me: { path: [[1.5, 55], [1.5, -300]], intro: [[0, 0], [3.5, 22], [7, 38]], answer: [[0, 38], [3, 56], [8, 92]] },
  actors: [
    { kind: 'suv', color: 0xf2f2f2, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 100], [7, 140]], answer: [[0, 140], [5, 140.3], [8, 150]] },
    { kind: 'car', color: 0x1d2c5a, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 140]], answer: [[0, 140], [5, 140.3], [8, 150]] }
  ]
});
