// Question 17: red ✕ over the reversible lane on our left — we may not use it, so no overtaking the truck.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'rev', 'down'], seed: 17 },
  duration: 7, answerDuration: 8,
  gantries: [{ z: -8, x0: -7, x1: 7, items: [{ x: -4.4, code: '5.15.7', size: 1.1 }] }],
  laneSignals: [{ x: 0, z: -8, h: 5.0, intro: 'x' }, { x: 3.6, z: -8, h: 5.0, intro: 'down' }],
  me: { path: [[3.25, 90], [3.25, -900]], intro: [[0, 0], [7, 86.2]], answer: [[0, 86.2], [8, 155]] },
  actors: [
    { kind: 'dump', path: [[3.6, 60], [3.6, -900]], intro: [[0, 0], [7, 65]], answer: [[0, 65], [8, 140]] },
    { kind: 'car', color: 0x7f8c8d, lights: true, path: [[-3.6, -300], [-3.6, 300]], intro: [[0, 120], [7, 230]], answer: [[0, 230], [8, 355]] }
  ]
});
