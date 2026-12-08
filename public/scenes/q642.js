// Question 642: the tram goes first; we cross the junction second.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, crossTram: true, seed: 642 },
  duration: 7, answerDuration: 11,
  me: { path: [[1.6, 55], [1.6, -300]], intro: [[0, 0], [3.5, 20], [7, 34]], answer: [[0, 34], [2, 43], [6.5, 44], [8.5, 54], [11, 76]] },
  actors: [{ kind: 'tram', color: 0xc0392b, path: [[-200, 1.55], [200, 1.55]], intro: [[0, 150], [7, 191]], answer: [[0, 191], [4, 208], [11, 276]] }]
});
