// Question 366: the main road turns right towards the truck; turning left we leave it, so we give way only to the truck.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 366 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '2.1', plates: ['7.13-right'], x: 4.6, z: 8, size: 0.9 }],
  me: { path: [[1.4, 55], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]], intro: [[0, 0], [3.5, 22], [7, 38]], answer: [[0, 38], [1.5, 41], [4.2, 41.6], [5.8, 48], [9, 70]], blink: 'left' },
  actors: [
    { kind: 'dump', color: 0xf2c230, cab: 0xf2c230, lights: true, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 140]], answer: [[0, 140], [3, 160], [9, 220]] },
    { kind: 'suv', color: 0xd62828, lights: true, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 100], [7, 140]], answer: [[0, 140], [7, 140.4], [9, 150]] },
    { kind: 'coach', color: 0x9db4e0, lights: true, path: [[-1.75, -150], [-1.75, 150]], intro: [[0, 95], [7, 134]], answer: [[0, 134], [7, 134.5], [9, 137]] }
  ]
});
