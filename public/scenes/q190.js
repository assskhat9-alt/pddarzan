// Question 190: "Give way" — turning left we give way to the truck from the right and the car from the left (both on the main road).
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 190 },
  duration: 7, answerDuration: 10,
  signs: [{ code: '2.4', plates: ['7.13-right'], x: 4.6, z: 8 }],
  me: { path: [[1.4, 50], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]], intro: [[0, 0], [3.5, 22], [7, 34]], answer: [[0, 34], [1.5, 39.5], [6.8, 41.1], [8.3, 46.1], [10, 60.1]], blink: 'left' },
  actors: [{ kind: 'truck', color: 0xf4f4f4, cab: 0xf4f4f4, lights: true, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 138]], answer: [[0, 138], [3, 160], [10, 230]], blink: 'right' },
    { kind: 'car', color: 0x1d4fa8, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 100], [7, 141]], answer: [[0, 141], [3.5, 160], [10, 220]], blink: 'left' }]
});
