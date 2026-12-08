// Question 548: with plate 7.2.1 stopping is prohibited for 100 m from the sign, on the right side only.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.8, center: 'dashed', city: true, seed: 548 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.27', plates: [{ code: 'text', arg: '100 м' }], x: 5.4, z: -2, size: 1.3 }],
  arrows: [{ path: [[3.2, -2], [3.2, -36]], color: 'yellow', width: 0.5 }],
  labels: [{ text: '100 м бойы, оң жақта', pos: [2.4, 3.0, -20], from: 0.3, size: 1.0 }],
  me: { path: [[1.45, 80], [1.45, -400]], intro: [[0, 0], [7, 71.6]], answer: [[0, 71.6], [7, 106]] },
  badges: [{ ok: false, pos: [3.2, 2.2, -12], from: 0.3, to: 5, size: 1.1 }]
});
