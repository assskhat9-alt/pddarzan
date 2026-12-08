// Question 131: sign 4.7 "Minimum speed 50" in town — drive no slower than 50 and (town limit) no faster than
// 60 km/h. Answer clip: we keep 50–60 km/h.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'median', 'down', 'down'], laneW: 3.5, city: true, seed: 131 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '4.7', arg: '50', x: 9.4, z: -12, size: 0.8 }],
  me: { path: [[3.15, 120], [3.15, -1500]], intro: [[0, 0], [7, 123]], answer: [[0, 123], [2, 140], [4, 170], [8, 232]] },
  actors: [
    { kind: 'car', color: 0xd62828, path: [[7.0, 70], [7.0, -1500]], intro: [[0, 0], [7, 98]], answer: [[0, 98], [8, 220]] },
    { kind: 'car', color: 0xc9ccd1, path: [[3.5, 40], [3.5, -1500]], intro: [[0, 0], [7, 100]], answer: [[0, 100], [8, 220]] }
  ]
});
