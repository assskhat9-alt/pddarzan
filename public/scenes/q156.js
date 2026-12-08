// Question 156: sign 3.28 "No parking" forbids parking only — stopping to pick up a passenger is allowed.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, center: 'dashed', city: true, seed: 156 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '3.28', x: 8.2, z: -6, size: 1.1 }],
  peds: [{ x: 7.8, z: -3.5, rotY: -Math.PI / 2, look: { top: 0x111111, bottom: 0x2b2b30 } }],
  me: {
    path: [[4.9, 80], [4.9, 0], [5.9, -12], [6.0, -18], [6.0, -20]],
    intro: [[0, 0], [7, 77.8]], answer: [[0, 77.8], [3, 89.8], [5, 92.3], [8, 92.4]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [5, 'hazard']] }
  },
  badges: [{ ok: true, pos: [6.0, 2.6, -24], from: 4.6, size: 1.1 }]
});
