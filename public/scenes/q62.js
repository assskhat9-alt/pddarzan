// Question 62: left turn on green. Give way to the oncoming truck going straight (Rule 95) and to the
// car with blue/red beacons and siren (Rule 41) → to both.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', seed: 62 },
  duration: 7, answerDuration: 8,
  lights: [{ x: 4.8, z: 10.1, intro: 'green' }, { x: -4.8, z: -6, intro: 'green' }],
  me: {
    path: [[1.4, 55], [1.4, 14], [1.3, 6], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]],
    intro: [[0, 0], [3.5, 20], [7, 33]], answer: [[0, 33], [2, 40], [4.8, 42], [6.2, 47], [8, 60]], blink: 'left'
  },
  actors: [
    { kind: 'truck', color: 0xd9d9d9, cab: 0x2e5aa8, lights: true, path: [[-1.75, -150], [-1.75, 150]], intro: [[0, 90], [7, 120]], answer: [[0, 120], [4, 160], [8, 200]] },
    { kind: 'police', beacon: 'blue', lights: true, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 90], [7, 139.3]], answer: [[0, 139.3], [3, 156], [8, 200]] }
  ]
});
