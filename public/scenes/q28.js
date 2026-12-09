// Question 28: we are on a motorway (sign 5.1); the red car comes along a SEPARATE slip road that curves in from the
// right and is about to join the motorway ahead (acceleration lane further on). Rule 57: the driver joining from the
// acceleration lane gives way → we do not have to. It lets us pass and merges behind us.
import { driveScene } from './tpl-drive.js';

// slip road centre line (x, z, half-width): a curve from the right, then parallel for a stretch, then it tapers into our road
const RAMP = [[100, 230, 1.9], [68, 160, 1.9], [46, 100, 1.9], [24, 40, 1.9], [13.6, -20, 1.9], [10.8, -70, 2.0], [9.45, -110, 2.05],
  [9.45, -170, 2.05], [8.95, -210, 1.55], [8.3, -250, 0.85], [7.7, -285, 0.25]];
const CAR = [[100, 230], [68, 160], [46, 100], [24, 40], [13.6, -20], [10.8, -70], [9.45, -110], [9.45, -170], [8.7, -210], [7.0, -250], [5.6, -285], [5.6, -900]];

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.75, seed: 28, ramp: { pts: RAMP } },
  duration: 7, answerDuration: 8,
  gantries: [{ z: -330, x0: -7.5, x1: 7.5, items: [{ x: 1.9, code: '5.1', size: 2.0 }, { x: 5.6, code: '5.1', size: 2.0 }] }],
  me: { path: [[5.6, 150], [5.6, -900]], intro: [[0, 0], [7, 158]], answer: [[0, 158], [8, 360]] },
  actors: [
    { kind: 'car', color: 0xd62828, path: CAR,
      intro: [[0, 108], [7, 266]], answer: [[0, 266], [2, 296], [4, 332], [6, 374], [8, 420]], blink: 'left' }
  ]
});
