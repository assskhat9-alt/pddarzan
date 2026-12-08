// Question 511: the main signal is red and the arrow allows only a right turn from our right lane.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, zebra: false, seed: 511 },
  duration: 7, answerDuration: 8,
  gantries: [{ z: 2, x0: -0.5, x1: 8.4, items: [{ x: 3.5, code: '5.8.1', size: 2.6 }] }],
  lights: [{ x: 8.4, z: 9.8, arrow: true, intro: 'red', arrowIntro: true, answer: 'red', arrowAnswer: true }],
  me: { path: [[5.25, 66], [5.25, -300]], intro: [[0, 0], [7, 50]], answer: [[0, 50], [3, 58], [8, 90]] },
  badges: [{ ok: true, pos: [13, 2.4, 5.25], from: 0.3, to: 5, size: 1.0 }, { ok: false, pos: [5.25, 2.8, -15], from: 0.3, to: 4, size: 1.0 }]
});
