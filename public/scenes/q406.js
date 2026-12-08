// Question 406: place "A" on the left is only 2 m past the crossing side that matters and is not allowed; "B" and "C" keep the 5 m distance (Rule 87(5)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.8, center: 'dashed', city: true, seed: 406 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '5.19.1', x: 5.2, z: -10, size: 1.5 }, { code: '5.19.1', x: -5.2, z: -10, rotY: Math.PI, size: 1.5 }],
  props: [{ type: 'zebra', z: -12, x0: -3.8, x1: 3.8 }],
  arrows: [
    { path: [[0.9, 20], [-0.4, 8], [-2.4, -8], [-2.7, -18], [-2.7, -24]], label: 'A', labelAt: [-4.0, -22], color: 'blue' },
    { path: [[1.6, 20], [2.0, 6], [2.6, -10], [2.7, -20], [2.7, -24]], label: 'B', labelAt: [4.2, -22], color: 'blue' },
    { path: [[2.2, 20], [2.8, 10], [3.0, 3], [3.0, -1]], label: 'C', labelAt: [4.4, 0], color: 'blue' }
  ],
  me: { path: [[1.45, 70], [1.45, 20], [2.8, 6], [3.0, 0], [3.0, -3]], intro: [[0, 0], [7, 69.8]], answer: [[0, 69.8], [3, 84.8], [5, 89.8], [8, 90.3]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [5, 'hazard']] } },
  badges: [{ ok: false, pos: [-2.7, 2.2, -22], from: 0.4, to: 5, size: 1.0 }, { ok: true, pos: [2.7, 2.2, -22], from: 0.4, to: 5, size: 1.0 }, { ok: true, pos: [3.0, 2.0, 0], from: 0.4, to: 5, size: 0.9 }]
});
