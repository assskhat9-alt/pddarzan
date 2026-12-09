// Question 28: we are on a motorway (sign 5.1); the red car comes from a SEPARATE slip road on the right and joins
// through an acceleration lane. Rule 57: the driver on the acceleration lane gives way → we do not have to. It
// lets us pass and merges behind us.
import { driveScene } from './tpl-drive.js';

// slip road centre line (x, z, half-width): curves in from far right, runs parallel as an acceleration lane, tapers away
const RAMP = [[40, 520, 1.9], [22, 420, 1.9], [9.45, 330, 2.05], [9.45, 40, 2.05], [8.95, -30, 1.55], [8.3, -100, 0.85], [7.7, -150, 0.25]];

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.75, seed: 28, ramp: { pts: RAMP } },
  duration: 7, answerDuration: 8,
  gantries: [{ z: -110, x0: -7.5, x1: 7.5, items: [{ x: 1.9, code: '5.1', size: 2.0 }, { x: 5.6, code: '5.1', size: 2.0 }] }],
  me: { path: [[5.6, 150], [5.6, -900]], intro: [[0, 0], [7, 158]], answer: [[0, 158], [8, 360]] },
  actors: [
    // already on the acceleration lane beside us, at the end of it, starting to move into our lane; it eases off,
    // we pass, it merges behind us
    { kind: 'car', color: 0xd62828, path: [[40, 520], [22, 420], [9.45, 330], [9.45, 40], [8.7, -30], [7.0, -100], [5.6, -150], [5.6, -900]],
      intro: [[0, 386.5], [7, 544.5]], answer: [[0, 544.5], [2, 576.5], [4, 608.5], [6, 645], [8, 690]], blink: 'left' }
  ]
});
