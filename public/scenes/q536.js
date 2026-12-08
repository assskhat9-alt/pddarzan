// Question 536: the sign closes the road to all vehicles — we may not continue.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 4.2, center: 'dashed', city: true, seed: 536 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.2', x: 0.9, z: -8, size: 1.3, poleH: 0.8 }],
  props: [{ type: 'roadworks', x0: 0.3, x1: 4.2, z: -18, len: 6, coneX: 0.4 }],
  peds: [{ x: 5.4, z: -6, rotY: 0, look: { top: 0xcfc8b8, bottom: 0xd9d2c5 } }],
  me: { path: [[2.1, 80], [2.1, -400]], intro: [[0, 0], [7, 79.2]], answer: [[0, 79.2], [2.5, 87.2], [7, 87.4]] },
  badges: [{ ok: false, pos: [2.1, 3.0, -8], from: 0.5, to: 6, size: 1.2 }]
});
