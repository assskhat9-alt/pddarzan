// Question 204: the main road turns left (2.1 + 7.13), the oncoming car yields to us, but the ambulance with beacons must still be let through (Rule 41).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 204 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '2.1', plates: ['7.13-left'], x: 4.6, z: 8, size: 0.9 }],
  peds: [{ x: 6.2, z: 10, rotY: 0, look: { top: 0xcfc8b8 } }, { x: -6.4, z: 8, rotY: 0, look: { top: 0xffffff } }],
  me: { path: [[1.4, 55], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]], intro: [[0, 0], [3.5, 22], [7, 38]], answer: [[0, 38], [1.5, 41], [4.2, 41.6], [5.8, 48], [9, 70]], blink: 'left' },
  actors: [
    { kind: 'ambulance', beacon: 'blue', lights: true, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 90], [7, 141]], answer: [[0, 141], [3, 160], [9, 220]] },
    { kind: 'van', color: 0xf4f4f4, lights: true, path: [[-1.75, -150], [-1.75, 150]], intro: [[0, 95], [7, 137]], answer: [[0, 137], [2, 139], [6, 139.3], [9, 150]] }
  ]
});
