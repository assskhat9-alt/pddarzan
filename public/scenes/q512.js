// Question 512: green: from our left lane the lane sign allows straight on and left — and with the left turn also a U-turn.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, zebra: false, seed: 512 },
  duration: 7, answerDuration: 8,
  gantries: [{ z: 2, x0: -0.5, x1: 8.4, items: [{ x: 3.5, code: '5.8.1', size: 2.6 }] }],
  lights: [{ x: 8.4, z: 9.8, arrow: true, intro: 'green', arrowIntro: false, answer: 'green', arrowAnswer: false }],
  me: { path: [[1.75, 66], [1.75, -300]], intro: [[0, 0], [7, 50]], answer: [[0, 50], [3, 58], [8, 90]] },
  badges: [{ ok: true, pos: [1.75, 2.8, -15], from: 0.3, to: 4, size: 1.0 }, { ok: true, pos: [-9, 2.4, -1.75], from: 0.3, to: 4, size: 1.0 }]
});
