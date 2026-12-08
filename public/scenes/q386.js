// Question 386: sign 3.20 allows overtaking only single vehicles slower than 30 km/h — overtaking this truck here is prohibited.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 386 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.20', x: 5.2, z: -4, size: 1.4 }],
  arrows: [{ path: [[1.4, 24], [0.6, 17], [-1.6, 10], [-1.8, 2], [-1.8, -4]], color: 'blue' }],
  me: { path: [[1.45, 90], [1.45, -500]], intro: [[0, 0], [7, 85.8]], answer: [[0, 85.8], [7, 104]] },
  actors: [{ kind: 'truck', color: 0x6c757d, cab: 0xa7adb3, path: [[1.7, 8], [1.7, -500]], intro: [[0, 0], [7, 24]], answer: [[0, 24], [7, 62]] }],
  badges: [{ ok: false, pos: [-1.8, 2.8, -4], from: 0.3, to: 4.5, size: 1.1 }]
});
