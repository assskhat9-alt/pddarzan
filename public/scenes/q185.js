// Question 185: turning left we give way to the oncoming truck going straight; the car on the right gives way to us.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 185 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '2.1', x: 4.6, z: 8 }],
  me: { path: [[1.4, 55], [1.4, 14], [1.3, 6], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]], intro: [[0, 0], [3.5, 22], [7, 38]], answer: [[0, 38], [1.5, 42], [4.5, 43], [6, 48], [9, 64]], blink: 'left' },
  actors: [{ kind: 'truck', color: 0xf4f4f4, cab: 0x2e8b57, lights: true, path: [[-1.75, -150], [-1.75, 150]], intro: [[0, 95], [7, 125]], answer: [[0, 125], [3.5, 160], [9, 220]] },
    { kind: 'car', color: 0x1d3557, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 120], [7, 140]], answer: [[0, 140], [7, 141], [9, 152]], blink: 'left' }]
});
