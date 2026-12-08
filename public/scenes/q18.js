// Question 18: red ✕ over the reversible lane — entering it is prohibited; we stay in our lane behind the bus.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'rev', 'down'], seed: 18 },
  duration: 7, answerDuration: 8,
  gantries: [{ z: -8, x0: -7, x1: 7, items: [{ x: -4.4, code: '5.15.7', size: 1.1 }] }],
  laneSignals: [{ x: 0, z: -8, h: 5.0, intro: 'x' }, { x: 3.6, z: -8, h: 5.0, intro: 'down' }],
  me: { path: [[3.25, 90], [3.25, -900]], intro: [[0, 0], [7, 86.2]], answer: [[0, 86.2], [8, 150]] },
  actors: [
    { kind: 'bus', color: 0xc45ab3, path: [[3.6, 56], [3.6, -900]], intro: [[0, 0], [7, 63]], answer: [[0, 63], [8, 135]] }
  ]
});
