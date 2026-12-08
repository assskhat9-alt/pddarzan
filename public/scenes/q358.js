// Question 358: the main road turns right (plate 7.13) and going straight we leave it: we give way only to the car from the right.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, crossTram: true, seed: 358 },
  duration: 7, answerDuration: 10,
  signs: [{ code: '2.1', plates: ['7.13-right'], x: 4.6, z: 8, size: 0.9 }],
  me: { path: [[1.6, 55], [1.6, -300]], intro: [[0, 0], [3.5, 22], [7, 38]], answer: [[0, 38], [2, 43], [5.5, 43.5], [8, 56], [10, 74]] },
  actors: [
    { kind: 'tram', color: 0xe9b949, path: [[-200, 1.55], [200, 1.55]], intro: [[0, 150], [7, 181]], answer: [[0, 181], [10, 181.2]] },
    { kind: 'car', color: 0x3a9bdc, lights: true, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 139]], answer: [[0, 139], [3, 156], [5, 170], [10, 215]] }
  ]
});
