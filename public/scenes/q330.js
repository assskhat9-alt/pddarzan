// Question 330: sign 3.28 bans only parking — stopping to let passengers in or out is allowed.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, center: 'double', city: true, seed: 330 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '3.28', plates: ['arrowdown'], x: 8.4, z: -4, size: 1.2 }],
  peds: [{ x: 8.0, z: -15, rotY: Math.PI / 2, look: { top: 0xffffff } }],
  arrows: [{ path: [[5.0, 16], [5.3, 8], [6.0, 0], [6.0, -6]], color: 'blue' }],
  me: { path: [[4.9, 70], [4.9, 12], [5.9, -2], [6.0, -8], [6.0, -12]], intro: [[0, 0], [7, 64.4]], answer: [[0, 64.4], [3, 70], [5, 75.5], [8, 75.6]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [5, 'hazard']] } },
  badges: [{ ok: true, pos: [6.0, 3.0, -10], from: 4.8, size: 1.0 }]
});
