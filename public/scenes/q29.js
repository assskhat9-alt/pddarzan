// Question 29 (same place as 28, but the sign is a blue direction sign, not the motorway sign → Rule 56: give way to the
// vehicle on the right): we are on a road; the red car comes along a SEPARATE slip road that curves in from the right and
// joins our road BEFORE the 5.1 sign gantry (the gantry stays ahead of the merge, clearly visible).
// Rule 57: the driver joining from the acceleration lane gives way → we do not have to. It lets us pass and merges behind us.
import { driveScene } from './tpl-drive.js';

// slip road centre line (x, z, half-width): curve from the right, a short parallel stretch, then it tapers into our road
const RAMP = [[100, 230, 1.9], [68, 160, 1.9], [46, 100, 1.9], [22, 40, 1.9], [11.8, -20, 1.9], [9.6, -34, 2.0], [9.45, -42, 2.05],
  [9.45, -50, 2.05], [8.6, -57, 1.3], [7.9, -63, 0.6], [7.6, -69, 0.2]];
const CAR = [[100, 230], [68, 160], [46, 100], [22, 40], [11.8, -20], [9.6, -34], [9.45, -42], [9.45, -50], [8.2, -60], [5.6, -72], [5.6, -900]];

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.75, seed: 29, ramp: { pts: RAMP, railUntil: -26 } },
  duration: 7, answerDuration: 8,
  // arch over the carriageway with the motorway sign (5.1) hanging inside it, just after the place where the roads join
  gantries: [{ z: -80, x0: -7.5, x1: 7.5, items: [{ x: 2.6, code: 'dir.blue', size: 3.4 }] }],
  me: { path: [[5.6, 150], [5.6, -900]], intro: [[0, 0], [7, 158]], answer: [[0, 158], [2, 176], [4, 188], [6, 196], [8, 204]] },
  actors: [
    { kind: 'car', color: 0xd62828, path: CAR,
      intro: [[0, 110.4], [7, 268.4]], answer: [[0, 268.4], [2, 296], [4, 324], [6, 354], [8, 386]], blink: 'left' }
  ]
});
