// Question 29: no motorway sign and no acceleration lane — the car joining from the right crosses our path.
// Rule 56: give way to the vehicle on the right. Answer clip: we slow down and let it in ahead of us.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down', 'down'], laneW: 3.75, seed: 29 },
  duration: 7, answerDuration: 8,
  me: { path: [[3.4, 150], [3.4, -900]], intro: [[0, 0], [7, 140]], answer: [[0, 140], [2, 170], [4, 190], [6, 206], [8, 222]] },
  actors: [
    { kind: 'car', color: 0xd62828, path: [[7.5, 85], [7.5, -60], [3.75, -100], [3.75, -900]],
      intro: [[0, 0], [7, 98]], answer: [[0, 98], [2, 122], [4, 148], [6, 175], [8, 205]], blink: 'left' }
  ]
});
