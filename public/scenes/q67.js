// Question 67: in town, with three lanes in our direction, the leftmost lane is only for turning left /
// U-turns (Rule 63) → after passing the bus we may use any lane except the leftmost.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'up', 'down', 'down', 'down'], laneW: 3.5, seed: 67 },
  duration: 7, answerDuration: 8,
  me: { path: [[4.9, 100], [4.9, -900]], intro: [[0, 0], [7, 84]], answer: [[0, 84], [8, 184]] },
  actors: [
    { kind: 'bus', color: 0xb23a2e, path: [[8.75, 72], [8.75, -900]], intro: [[0, 0], [7, 76]], answer: [[0, 76], [8, 132]] },
    { kind: 'car', color: 0x5c6670, lights: true, path: [[-5.25, -300], [-5.25, 300]], intro: [[0, 150], [7, 260]], answer: [[0, 260], [8, 380]] }
  ],
  badges: [{ ok: false, pos: [1.75, 2.4, -95], from: 0.5, to: 5, size: 1.2 }, { ok: true, pos: [5.25, 2.4, -95], from: 0.5, to: 5, size: 1.0 }]
});
