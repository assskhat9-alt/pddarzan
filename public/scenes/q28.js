// Question 28: we are on a motorway (sign 5.1); the red car comes from a SEPARATE slip road on the right and joins
// through an acceleration lane. Rule 57: the driver on the acceleration lane gives way → we do not have to. It
// lets us pass and merges behind us.
import { driveScene } from './tpl-drive.js';

// slip road centre line (x, z, half-width): curves in from far right, runs parallel as an acceleration lane, tapers away
const RAMP = [[46, 330, 1.9], [30, 250, 1.9], [17, 170, 1.9], [9.45, 100, 2.05], [9.45, -60, 2.05], [9.45, -130, 2.05], [8.2, -165, 1.0], [7.2, -185, 0.2]];

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.75, seed: 28, ramp: { pts: RAMP } },
  duration: 7, answerDuration: 8,
  gantries: [{ z: -110, x0: -7.5, x1: 7.5, items: [{ x: 1.9, code: '5.1', size: 2.0 }, { x: 5.6, code: '5.1', size: 2.0 }] }],
  me: { path: [[5.6, 150], [5.6, -900]], intro: [[0, 0], [7, 158]], answer: [[0, 158], [8, 360]] },
  actors: [
    // ahead and to the right on the slip road; it eases off, we pass, it merges into our lane behind us
    { kind: 'car', color: 0xd62828, path: [[46, 330], [30, 250], [17, 170], [9.45, 100], [9.45, -60], [9.45, -130], [7.0, -170], [5.6, -190], [5.6, -900]],
      intro: [[0, 200], [7, 355]], answer: [[0, 355], [2, 390], [4, 425], [6, 465], [8, 505]], blink: 'left' }
  ]
});
