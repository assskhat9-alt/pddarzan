// Question 426: equal crossroads: the white car comes from our right, so we must give way to it (Rule 103).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, crossTram: true, seed: 426 },
  duration: 7, answerDuration: 10,
  me: { path: [[1.6, 55], [1.6, -300]], intro: [[0, 0], [3.5, 20], [7, 34]], answer: [[0, 34], [2, 43], [6.5, 44], [8, 53], [10, 70]] },
  actors: [
    { kind: 'tram', color: 0xc0392b, path: [[-200, 1.55], [200, 1.55]], intro: [[0, 150], [7, 182]], answer: [[0, 182], [4, 208], [10, 262]] },
    { kind: 'car', color: 0xf4f4f4, lights: true, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 139]], answer: [[0, 139], [3.5, 158], [6, 178], [10, 215]] }
  ]
});
