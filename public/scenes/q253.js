// Question 253: equal crossroads: the tram has priority whatever its direction; the car on the left yields to us (Rule 103).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, crossTram: true, seed: 253 },
  duration: 7, answerDuration: 10,
  me: { path: [[1.6, 55], [1.6, -300]], intro: [[0, 0], [3.5, 20], [7, 33]], answer: [[0, 33], [2, 44], [6, 45.6], [8, 54], [10, 72]] },
  actors: [
    { kind: 'tram', color: 0xe9b949, path: [[200, -1.55], [-200, -1.55]], intro: [[0, 140], [7, 191]], answer: [[0, 191], [5, 218], [10, 260]] },
    { kind: 'car', color: 0x1d2c5a, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 100], [7, 140]], answer: [[0, 140], [8, 140.3], [10, 143]] }
  ]
});
