// Question 34: sign 2.5 "STOP" with no stop line → stop at the edge of the crossing carriageway, give way, go.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 34 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '2.5', x: 4.6, z: 7.5 }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 28], [7, 46]], answer: [[0, 46], [2.2, 53.6], [4.4, 53.7], [6, 60], [8, 74]] },
  actors: [
    { kind: 'car', color: 0x2a9d8f, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 60], [7, 139.2]], answer: [[0, 139.2], [3, 150], [8, 230]] }
  ]
});
