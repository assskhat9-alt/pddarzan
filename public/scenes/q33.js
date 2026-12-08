// Question 33: leaving a dirt road onto a paved road — the paved road is the main one (Rule 1(9)),
// so we give way to both the truck and the tractor. Answer clip: wait for both, then turn right.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 1, laneW: 2.6, center: 'none' }, cross: { lanes: 1, laneW: 3.5, center: 'dashed' },
    mainSurface: 'dirt', zebra: false, sidewalks: false, buildings: false, lamps: false, seed: 33 },
  duration: 7, answerDuration: 8,
  me: {
    path: [[1.0, 60], [1.0, 8], [1.6, 5], [4.5, 2.2], [9, 1.4], [30, 1.4], [200, 1.4]],
    intro: [[0, 0], [3.5, 24], [7, 38]], answer: [[0, 38], [2, 46], [3.5, 50], [5, 50.5], [6.5, 55], [8, 65]], blink: 'right'
  },
  actors: [
    { kind: 'dump', color: 0xf2c230, cab: 0xf2c230, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 138]], answer: [[0, 138], [2.5, 155], [8, 190]] },
    { kind: 'loader', color: 0xf2b705, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 118], [7, 140]], answer: [[0, 140], [3, 156], [8, 186]] }
  ]
});
