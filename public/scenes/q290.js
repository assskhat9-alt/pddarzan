// Question 290: sign 3.22 on the board bans overtaking only for trucks over 3.5 t — our light truck (under 3.5 t) may overtake.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'up', 'up'], laneW: 3.5, center: 'solid', seed: 290 },
  duration: 7, answerDuration: 8,
  gantries: [{ z: -3, x0: -5.6, x1: 7.4, items: [{ x: 0, code: 'lanes.notruck', size: 3.0 }] }],
  me: { path: [[3.5, 90], [3.5, 20], [0, 6], [0, -44], [3.5, -60], [3.5, -900]], intro: [[0, 0], [7, 71.2]], answer: [[0, 71.2], [2, 76], [5, 118], [6.5, 140], [8, 160]], blink: { intro: [[4, 'left']], answer: [[0, 'left'], [3.5, 'right'], [6.5, null]] } },
  actors: [
    { kind: 'dump', color: 0xe8681a, cab: 0xe8681a, path: [[3.5, 14], [3.5, -900]], intro: [[0, 0], [7, 18]], answer: [[0, 18], [8, 40]] },
    { kind: 'suv', color: 0xa5502a, lights: true, path: [[-3.5, -400], [-3.5, 400]], intro: [[0, 310], [7, 370]], answer: [[0, 370], [8, 470]] }
  ],
  badges: [{ ok: true, pos: [0, 2.8, -14], from: 0.3, to: 3, size: 1.1 }]
});
