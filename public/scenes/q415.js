// Question 415: the main road turns left and we follow it — the bus and the cars are on secondary roads, so we give way to nobody.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 415 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '2.1', plates: ['7.13-left'], x: 4.6, z: 8, size: 0.9 }],
  peds: [{ x: -6.4, z: 8, rotY: 0, look: { top: 0xffffff } }],
  me: { path: [[1.4, 55], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]], intro: [[0, 0], [3.5, 20], [7, 38.4]], answer: [[0, 38.4], [1.5, 42.6], [3.5, 51], [5.5, 64], [9, 90]], blink: 'left' },
  actors: [
    { kind: 'coach', color: 0x9db4e0, lights: true, path: [[-1.75, -150], [-1.75, 150]], intro: [[0, 95], [7, 134]], answer: [[0, 134], [6, 134.4], [9, 146]] },
    { kind: 'car', color: 0x1f5fd1, lights: true, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 100], [7, 138.5]], answer: [[0, 138.5], [9, 139]] },
    { kind: 'hatch', color: 0xe8681a, lights: true, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 139]], answer: [[0, 139], [9, 139.4]] }
  ]
});
