// Question 141: the triangle (marking 1.20) only warns about marking 1.13 ahead. We stop at the second
// marking — the line of triangles (1.13) — and give way to cars on the crossing road.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 141 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '2.4', x: 4.6, z: 6 }],
  props: [{ type: 'givewayline', x0: 0.2, x1: 3.4, z: 4.6, z20: 18 }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 26], [7, 45.6]], answer: [[0, 45.6], [2.5, 51.7], [5.5, 51.8], [7, 57.5], [9, 72]] },
  actors: [
    { kind: 'car', color: 0x2f6fd8, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 80], [7, 135.6]], answer: [[0, 135.6], [3, 150], [9, 220]] },
    { kind: 'car', color: 0xd62828, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 70], [7, 140.4]], answer: [[0, 140.4], [4, 152], [9, 210]] }
  ]
});
