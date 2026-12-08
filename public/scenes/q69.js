// Question 69: the main road turns right (2.1 + 7.13); we turn left onto the secondary road.
// We give way only to the ambulance with beacons and siren; the taxi waits.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 69 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '2.1', plates: ['7.13-right'], x: 4.6, z: 8 }],
  me: {
    path: [[1.4, 50], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]],
    intro: [[0, 0], [3.5, 24], [7, 38]], answer: [[0, 38], [1.5, 40.1], [3.8, 41.1], [5.5, 46.1], [8, 60.1]], blink: 'left'
  },
  actors: [
    { kind: 'ambulance', beacon: 'blue', lights: true, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 80], [7, 140.3]], answer: [[0, 140.3], [3, 155], [8, 200]] },
    { kind: 'taxi', path: [[-1.75, -150], [-1.75, 150]], intro: [[0, 100], [7, 140]], answer: [[0, 140], [6, 140.5], [8, 149]] }
  ]
});
