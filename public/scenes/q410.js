// Question 410: equal crossroads: turning left we give way only to the oncoming motorcycle; the car on the left must yield to us.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 410 },
  duration: 7, answerDuration: 9,
  peds: [{ x: 6.0, z: 6, rotY: 0, look: { top: 0xc1121f, bottom: 0xe0d4c3 } }, { x: -7, z: 7, rotY: 0, look: { top: 0x264653 } }],
  me: { path: [[1.4, 55], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]], intro: [[0, 0], [3.5, 22], [7, 38]], answer: [[0, 38], [1.5, 41], [4.2, 41.6], [5.8, 48], [9, 70]], blink: 'left' },
  actors: [
    { kind: 'moto', color: 0xa31d1d, lights: true, path: [[-1.75, -150], [-1.75, 150]], intro: [[0, 100], [7, 137]], answer: [[0, 137], [3.5, 162], [9, 220]] },
    { kind: 'suv', color: 0xf2f2f2, lights: true, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 100], [7, 140]], answer: [[0, 140], [7, 140.4], [9, 150]] }
  ]
});
