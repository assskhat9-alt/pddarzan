// Question 76: turning left, a police car with beacons and siren comes from the left → give way (Rule 41).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, buildings: false, sidewalks: false, lamps: false, stopLines: false, seed: 76 },
  duration: 7, answerDuration: 8,
  me: {
    path: [[1.4, 50], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]],
    intro: [[0, 0], [3.5, 24], [7, 38]], answer: [[0, 38], [1.5, 42], [4, 43], [5.5, 48], [8, 62]], blink: 'left'
  },
  actors: [
    { kind: 'police', beacon: 'blue', lights: true, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 70], [7, 145.3]], answer: [[0, 145.3], [3, 153], [8, 200]] }
  ]
});
