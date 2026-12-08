// Question 468: turning left on green we give way to the oncoming blue car and to the police car using its beacon and siren.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 468 },
  duration: 7, answerDuration: 11,
  signs: [{ code: '2.1', plates: ['7.13-left'], x: 6.2, z: 8, size: 0.9 }],
  lights: [{ x: 5.6, z: 5.4, intro: 'green' }, { x: -4.8, z: -6, intro: 'green' }, { x: -6.1, z: 4.8, rotY: -Math.PI / 2, intro: 'red' }],
  peds: [{ x: -6.4, z: 8, rotY: 0, look: { top: 0xffffff } }],
  me: { path: [[1.4, 55], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]], intro: [[0, 0], [3.5, 22], [7, 38]], answer: [[0, 38], [1.5, 41], [7, 41.6], [9, 48], [11, 64]], blink: 'left' },
  actors: [
    { kind: 'car', color: 0x1f5fd1, lights: true, path: [[-1.75, -150], [-1.75, 150]], intro: [[0, 95], [7, 136]], answer: [[0, 136], [3.5, 160], [11, 240]] },
    { kind: 'police', beacon: 'blue', lights: true, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 139]], answer: [[0, 139], [2.5, 140], [5.5, 170], [8, 200], [11, 240]] }
  ]
});
