// Question 391: on a motorway trucks over 3.5 t may not go beyond the second lane — overtaking the van from the third lane is prohibited (Rule 118(2)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'down', 'median', 'up', 'up', 'up'], laneW: 3.5, seed: 391 },
  duration: 7, answerDuration: 7,
  gantries: [{ z: -8, x0: 0, x1: 13, items: [{ x: 7, code: '5.1', size: 2.8 }] }],
  arrows: [{ path: [[7, 24], [6.4, 17], [4.0, 8], [3.5, 0], [3.5, -8]], color: 'blue' }],
  me: { path: [[7, 100], [7, -900]], intro: [[0, 0], [7, 93.6]], answer: [[0, 93.6], [7, 150]], blink: { intro: [[4, 'left']], answer: [[0, null]] } },
  actors: [
    { kind: 'van', color: 0xf4f4f4, path: [[7, 4], [7, -900]], intro: [[0, 0], [7, 40]], answer: [[0, 40], [7, 118]] },
    { kind: 'semi', color: 0x6c757d, cab: 0xf4f4f4, load: { len: 6, over: 0, y: 3.0 }, path: [[10.5, 2], [10.5, -900]], intro: [[0, 0], [7, 38]], answer: [[0, 38], [7, 112]] }
  ],
  badges: [{ ok: false, pos: [3.5, 3.0, -8], from: 0.3, to: 5, size: 1.2 }]
});
