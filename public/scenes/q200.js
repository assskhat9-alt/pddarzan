// Question 200: red ✕ over the left (reversible) lane — only trajectory B, staying in our lane, is allowed.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'rev', 'down'], city: true, seed: 200 },
  duration: 7, answerDuration: 8,
  laneSignals: [{ x: 0, z: -8, h: 5.0, intro: 'x' }, { x: 3.6, z: -8, h: 5.0, intro: 'down' }],
  gantries: [{ z: -8, x0: -7, x1: 7, items: [] }],
  arrows: [{ path: [[3.25, 14], [2.6, 6], [0.3, -2], [0, -10]], label: 'A', labelAt: [-0.6, -11.5], color: 'green' }, { path: [[3.6, 14], [3.6, -10]], label: 'B', labelAt: [4.4, -11.5], color: 'green' }],
  me: { path: [[3.25, 80], [3.25, -900]], intro: [[0, 0], [7, 62]], answer: [[0, 62], [8, 130]] },
  badges: [{ ok: false, pos: [0, 2.2, -10], from: 0.2, to: 2.5, size: 1.1 }]
});
