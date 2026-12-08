// Question 54: red ✕ over the reversible lane — overtaking the tractor would mean using it → prohibited.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'rev', 'down'], seed: 54 },
  duration: 7, answerDuration: 8,
  gantries: [{ z: -8, x0: -7, x1: 7, items: [{ x: -4.4, code: '5.15.7', size: 1.6 }] }],
  laneSignals: [{ x: 0, z: -8, h: 5.0, intro: 'x' }, { x: 3.6, z: -8, h: 5.0, intro: 'down' }],
  me: { path: [[3.25, 80], [3.25, -900]], intro: [[0, 0], [7, 75.4]], answer: [[0, 75.4], [8, 112]] },
  actors: [{ kind: 'tractor', color: 0xc0281e, path: [[3.6, 47], [3.6, -900]], intro: [[0, 0], [7, 44]], answer: [[0, 44], [8, 92]] }],
  badges: [{ ok: false, pos: [0, 3.0, -25], from: 0.3, to: 3, size: 1.2 }]
});
