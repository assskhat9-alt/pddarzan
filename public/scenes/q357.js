// Question 357: signs 3.29 and 3.30 together: vehicles are moved from one side to the other from 19:00 to 21:00.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, center: 'double', city: true, seed: 357 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.29', x: 8.4, z: -4, size: 1.3 }, { code: '3.30', x: -8.4, z: -8, size: 1.3 }],
  peds: [{ x: 8.6, z: -12, rotY: 0, look: { top: 0x222222 } }],
  arrows: [{ path: [[5.0, 16], [5.3, 8], [5.9, 0], [5.9, -6]], color: 'blue' }],
  me: { path: [[4.9, 80], [4.9, -400]], intro: [[0, 0], [7, 75.8]], answer: [[0, 75.8], [7, 100]] },
  labels: [{ text: '19:00 – 21:00', pos: [0, 3.4, -22], from: 0.4, size: 2.0 }]
});
