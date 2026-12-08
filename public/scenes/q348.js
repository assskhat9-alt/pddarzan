// Question 348: broken yellow line 1.10 forbids only parking — a short stop to let a passenger in is allowed.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, center: 'double', city: true, seed: 348 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'yellowdash', x: 6.75, z0: 80, z1: -160 }],
  peds: [{ x: 7.8, z: -15, rotY: Math.PI / 2, look: { top: 0x111111, bottom: 0x2b2b30 } }],
  arrows: [{ path: [[4.9, 14], [5.1, 6], [5.8, 0], [5.9, -6]], color: 'blue' }],
  me: { path: [[4.9, 70], [4.9, 12], [5.8, -2], [5.85, -8], [5.85, -12]], intro: [[0, 0], [7, 52]], answer: [[0, 52], [3, 70], [5, 75.5], [8, 75.6]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [5, 'hazard']] } },
  badges: [{ ok: true, pos: [5.9, 3.0, -10], from: 4.8, size: 1.0 }]
});
