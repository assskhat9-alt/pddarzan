// Question 27: turning left, an ambulance with blue beacons and siren comes from the left → give way (Rule 41).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 27 },
  duration: 7, answerDuration: 8,
  me: {
    path: [[1.4, 50], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]],
    intro: [[0, 0], [3.5, 16], [7, 26]], answer: [[0, 26], [3, 39], [4.5, 41.1], [5.5, 44], [8, 58]], blink: 'left'
  },
  actors: [
    { kind: 'ambulance', beacon: 'blue', lights: true, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 90], [7, 136]], answer: [[0, 136], [3, 151], [8, 200]] }
  ]
});
