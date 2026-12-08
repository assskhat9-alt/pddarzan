// Question 68: equal intersection — the tram has priority over trackless vehicles (Rule 103), the car on
// the left gives way to us. Answer clip: the tram passes, we go straight, the car waits.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, crossTram: true, seed: 68 },
  duration: 7, answerDuration: 8,
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 22], [7, 38]], answer: [[0, 38], [2, 48], [4.4, 51.1], [6, 58.1], [8, 74.1]] },
  actors: [
    { kind: 'tram', color: 0xf2d024, path: [[200, -1.55], [-200, -1.55]], intro: [[0, 140], [7, 180]], answer: [[0, 180], [4, 216], [8, 250]] },
    { kind: 'car', color: 0x2f6fd8, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 100], [7, 137.6]], answer: [[0, 137.6], [6.2, 138], [7.5, 143], [8, 147]] }
  ]
});
