// Question 74: sign 2.3.1 "Crossing with a secondary road" — we are on the main road and have priority.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, buildings: false, sidewalks: false, lamps: false, stopLines: false, seed: 74 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '2.3.1', x: 4.6, z: 8, size: 0.9 }],
  me: { path: [[1.4, 90], [1.4, -300]], intro: [[0, 0], [7, 73.6]], answer: [[0, 73.6], [7, 130]] },
  actors: [
    { kind: 'car', color: 0x6c757d, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 110], [7, 140]], answer: [[0, 140], [5, 140.3], [7, 148]] }
  ]
});
