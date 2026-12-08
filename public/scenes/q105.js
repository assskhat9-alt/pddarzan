// Question 105: sign 2.5 "STOP" together with a stop line — stop before the stop line (not at the sign).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 105 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '2.5', x: 4.6, z: 12 }],
  peds: [{ x: -6.5, z: 9, rotY: 2.6, look: { top: 0x06d6a0 } }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 26], [7, 40]], answer: [[0, 40], [2.4, 51], [5, 51.1], [7, 56.9], [9, 72.9]] },
  actors: [{ kind: 'car', color: 0x2f6fd8, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 80], [7, 135.6]], answer: [[0, 135.6], [3, 150], [9, 220]] }]
});
