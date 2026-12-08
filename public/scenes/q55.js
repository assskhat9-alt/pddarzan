// Question 55: green ↓ over the reversible lane — we may use it. Answer clip: we move over and pass the tractor.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'rev', 'down'], seed: 55 },
  duration: 7, answerDuration: 8,
  gantries: [{ z: -8, x0: -7, x1: 7, items: [{ x: -4.4, code: '5.15.7', size: 2.0 }] }],
  laneSignals: [{ x: 0, z: -8, h: 5.0, intro: 'down' }, { x: 3.6, z: -8, h: 5.0, intro: 'down' }],
  me: {
    path: [[3.25, 80], [3.25, 22], [-0.35, 6], [-0.35, -400]],
    intro: [[0, 0], [7, 61.6]], answer: [[0, 61.6], [2, 78], [4, 102], [8, 154]],
    blink: { intro: [[5, 'left']], answer: [[0, 'left'], [1.5, null]] }
  },
  actors: [{ kind: 'tractor', color: 0xc0281e, path: [[3.6, 47], [3.6, -900]], intro: [[0, 0], [7, 44]], answer: [[0, 44], [8, 92]] }]
});
