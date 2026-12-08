// Question 432: sign 5.6 is still ahead, so we are on a one-way road — a U-turn is prohibited.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up'], laneW: 4.0, city: true, seed: 432 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '5.6', x: 5.4, z: 0, size: 1.5 }],
  arrows: [{ path: [[1.8, 22], [1.0, 14], [-1.0, 8], [-2.4, 10], [-2.4, 18]], color: 'blue' }],
  me: { path: [[2.0, 90], [2.0, -400]], intro: [[0, 0], [7, 81.8]], answer: [[0, 81.8], [7, 106]] },
  labels: [{ text: 'әлі бір жақты жол', pos: [0, 3.6, -10], from: 0.4, size: 1.2 }],
  badges: [{ ok: false, pos: [-2.4, 2.6, 8], from: 0.3, to: 4.5, size: 1.2 }]
});
