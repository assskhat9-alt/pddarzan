// Question 89: sign 3.4 "No trucks" applies only to trucks over 3.5 t. Our light truck (< 3.5 t) may go in
// every direction. Answer clip: we drive straight through.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 89 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.4', x: 4.6, z: 9, size: 0.75 }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 20], [7, 42.6]], answer: [[0, 42.6], [3, 52], [7, 88]] },
  badges: [{ ok: true, pos: [1.4, 3.0, -16], from: 0.3, to: 2.6, size: 1.1 }]
});
