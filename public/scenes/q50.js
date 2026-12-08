// Question 50: equal roads, no priority signs. Rule 103: give way to the vehicle on the right (the car).
// The truck on the left gives way to us. Answer clip: the car passes, we go, the truck waits.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 50 },
  duration: 7, answerDuration: 8,
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 24], [7, 38]], answer: [[0, 38], [2, 48], [3.5, 51.1], [5, 58.1], [8, 80.1]] },
  actors: [
    { kind: 'car', color: 0x2f6fd8, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 134]], answer: [[0, 134], [2, 150], [4, 166], [8, 206]] },
    { kind: 'dump', color: 0xf2c230, cab: 0xf2c230, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 104], [7, 138]], answer: [[0, 138], [2, 139.3], [5, 139.5], [6.5, 144], [8, 156]] }
  ]
});
