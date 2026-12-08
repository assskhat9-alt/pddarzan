// Question 445: the one-way section has not ended yet — a U-turn along either path is prohibited.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up'], laneW: 4.0, city: true, seed: 445 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '5.6', x: 5.4, z: 0, size: 1.5 }],
  arrows: [
    { path: [[1.8, 22], [1.6, 10], [0.2, 4], [-1.6, 6], [-2.0, 14]], label: 'A', labelAt: [-3.4, 12], color: 'blue' },
    { path: [[2.4, 22], [2.8, 6], [0.8, -2], [-2.4, -1], [-3.2, 8]], label: 'B', labelAt: [-4.6, 2], color: 'blue' }
  ],
  me: { path: [[2.0, 90], [2.0, -400]], intro: [[0, 0], [7, 81.8]], answer: [[0, 81.8], [7, 106]] },
  labels: [{ text: 'әлі бір жақты жол', pos: [0, 3.6, -10], from: 0.4, size: 1.2 }],
  badges: [{ ok: false, pos: [-2.0, 2.4, 12], from: 0.3, to: 4.5, size: 1.1 }, { ok: false, pos: [-2.6, 2.4, 0], from: 0.3, to: 4.5, size: 1.1 }]
});
