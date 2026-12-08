// Question 383: equal crossroads: we give way only to the white car on our right; the yellow one is not on our right.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 383 },
  duration: 7, answerDuration: 9,
  me: { path: [[1.5, 55], [1.5, -300]], intro: [[0, 0], [3.5, 22], [7, 37]], answer: [[0, 37], [2, 45], [4.5, 45.5], [6.5, 55], [9, 76]] },
  actors: [
    { kind: 'suv', color: 0xf2f2f2, lights: true, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 139]], answer: [[0, 139], [3, 157], [5, 172], [9, 210]] },
    { kind: 'van', color: 0xf2a30f, lights: true, path: [[-1.75, -150], [-1.75, 150]], intro: [[0, 100], [7, 136]], answer: [[0, 136], [6.5, 136.8], [9, 148]] }
  ]
});
