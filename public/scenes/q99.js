// Question 99: "Give way" (2.4) — we are on the secondary road; the main road runs from the oncoming side to
// the right. Going straight we give way to the truck and the motorcycle on the main road; the car from the
// left (secondary) waits for us.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', seed: 99 },
  duration: 7, answerDuration: 10,
  signs: [{ code: '2.4', plates: ['7.13-right'], x: 4.6, z: 11.5 }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 20], [7, 40.2]], answer: [[0, 40.2], [2, 46.6], [6.6, 47.1], [8, 53.5], [10, 69.5]] },
  actors: [
    { kind: 'semi', color: 0xd9d9d9, cab: 0x22313f, lights: true, path: [[-1.75, -150], [-1.75, -12], [-1.2, -4], [1.6, 0.9], [12, 1.75], [150, 1.75]],
      intro: [[0, 100], [7, 128]], answer: [[0, 128], [3, 148], [6, 175]], blink: 'left' },
    { kind: 'moto', color: 0x1d3557, path: [[150, -1.75], [12, -1.75], [4, -2.6], [1.75, -8], [1.75, -150]],
      intro: [[0, 100], [7, 136]], answer: [[0, 136], [2, 144], [4, 158], [8, 200]], blink: 'right' },
    { kind: 'car', color: 0x2f6fd8, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 110], [7, 135.6]], answer: [[0, 135.6], [8.5, 136], [10, 144]] }
  ]
});
