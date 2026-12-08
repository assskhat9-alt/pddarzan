// Question 521: on a road marked 5.3 trucks over 3.5 t may not go beyond the second lane (Rules 118, 120).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'down', 'up', 'up', 'up'], laneW: 3.5, center: 'double', city: true, seed: 521 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '5.3', x: 12.4, z: -4, size: 1.5 }],
  me: { path: [[8.75, 100], [8.75, -900]], intro: [[0, 0], [7, 95.8]], answer: [[0, 95.8], [7, 170]] },
  badges: [{ ok: true, pos: [8.75, 2.8, -40], from: 0.4, size: 1.1 }, { ok: true, pos: [5.25, 2.8, -40], from: 0.4, size: 1.1 }, { ok: false, pos: [1.75, 2.8, -40], from: 0.4, size: 1.1 }]
});
