// Question 206: "Give way" with plate 7.13: the main road runs from the oncoming side to the right, so we yield to both the bus and the motorcycle.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 206 },
  duration: 7, answerDuration: 10,
  signs: [{ code: '2.4', plates: ['7.13-up-right'], x: 4.6, z: 8, size: 0.9 }],
  peds: [{ x: -6.4, z: 9, rotY: 0, look: { top: 0xffffff } }, { x: 5.8, z: -12, rotY: 0, look: { top: 0xdddddd } }],
  me: { path: [[1.4, 55], [1.4, -300]], intro: [[0, 0], [3.5, 22], [7, 37]], answer: [[0, 37], [2, 45.6], [6, 46], [8, 55], [10, 74]] },
  actors: [
    { kind: 'bus', color: 0x8fa8d8, lights: true, path: [[-1.75, -150], [-1.75, -12], [-1.2, -4], [1.6, 0.9], [12, 1.75], [150, 1.75]], intro: [[0, 100], [7, 137]], answer: [[0, 137], [2.5, 137.6], [4.5, 143], [6, 158], [10, 205]], blink: 'left' },
    { kind: 'moto', color: 0xc1121f, lights: true, path: [[150, -1.75], [12, -1.75], [5, -2.6], [1.75, -8], [1.75, -150]], intro: [[0, 100], [7, 139]], answer: [[0, 139], [3, 156], [10, 220]], blink: 'right' }
  ]
});
