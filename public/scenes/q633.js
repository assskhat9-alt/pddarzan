// Question 633: a passenger car may not drive in the lane marked "A" for route vehicles.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'up', 'up'], laneW: 3.5, center: 'double', city: true, seed: 633 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '5.12', x: 8.6, z: -4, size: 1.2 }],
  labels: [{ text: 'А', pos: [5.25, 0.8, -8], phase: 'both', size: 1.5 }],
  arrows: [{ path: [[1.75, 18], [2.4, 11], [4.8, 4], [5.25, -4]], color: 'yellow' }],
  me: { path: [[1.75, 90], [1.75, -900]], intro: [[0, 0], [7, 68]], answer: [[0, 68], [7, 130]] },
  badges: [{ ok: false, pos: [5.25, 2.8, -6], from: 0.3, to: 5, size: 1.1 }]
});
