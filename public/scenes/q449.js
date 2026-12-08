// Question 449: we are on a secondary road; turning left we give way to the car, the bus and the motorcycle — all of them.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 449 },
  duration: 7, answerDuration: 12,
  signs: [{ code: '2.4', plates: ['7.13-up-right'], x: 4.6, z: 8, size: 0.9 }],
  me: { path: [[1.4, 55], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]], intro: [[0, 0], [3.5, 22], [7, 38]], answer: [[0, 38], [1.5, 41], [8.5, 41.6], [10, 48], [12, 62]], blink: 'left' },
  actors: [
    { kind: 'coach', color: 0xc0392b, lights: true, path: [[-1.75, -150], [-1.75, 150]], intro: [[0, 95], [7, 128]], answer: [[0, 128], [5, 160], [12, 230]] },
    { kind: 'moto', color: 0x1d1f24, lights: true, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 141]], answer: [[0, 141], [1.6, 160], [4, 190], [12, 260]] },
    { kind: 'hatch', color: 0xe8681a, lights: true, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 100], [7, 139]], answer: [[0, 139], [4.5, 139.4], [6.5, 152], [8, 170], [12, 215]] }
  ]
});
