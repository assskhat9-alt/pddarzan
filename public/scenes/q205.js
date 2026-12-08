// Question 205: equal crossroads. Turning left we give way to the oncoming white car and to the red car from the right; the white one goes first, then the red one, we are last.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 205 },
  duration: 7, answerDuration: 11,
  peds: [{ x: 5.8, z: -12, rotY: 0, look: { top: 0x264653 } }],
  me: { path: [[1.4, 55], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]], intro: [[0, 0], [3.5, 22], [7, 38]], answer: [[0, 38], [1.5, 41], [7.2, 41.6], [8.8, 48], [11, 62]], blink: 'left' },
  actors: [
    { kind: 'van', color: 0xf4f4f4, lights: true, path: [[-1.75, -150], [-1.75, -12], [-1.2, -4], [1.6, 0.9], [12, 1.75], [150, 1.75]], intro: [[0, 100], [7, 137]], answer: [[0, 137], [3, 151], [5, 168], [11, 215]], blink: 'left' },
    { kind: 'hatch', color: 0xe8681a, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 138]], answer: [[0, 138], [3.5, 138.6], [5.5, 150], [7, 168], [11, 215]] }
  ]
});
