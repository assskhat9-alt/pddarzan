// Question 320: a police officer in uniform orders us to stop here — we must stop even though sign 3.27 forbids stopping (Rule 9).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, center: 'double', city: true, seed: 320 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '3.27', x: 8.4, z: -4, size: 1.2 }],
  props: [{ type: 'officer', x: 6.6, z: -14, rotY: 0.5, pose: 'forward' }],
  arrows: [{ path: [[5.25, 14], [5.4, 6], [6.0, -1], [6.0, -6]], color: 'blue' }],
  me: { path: [[4.9, 70], [4.9, 12], [5.9, -2], [6.0, -8], [6.0, -12]], intro: [[0, 0], [7, 65.6]], answer: [[0, 65.6], [3, 70], [5, 75.5], [8, 75.6]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [5, 'hazard']] } },
  badges: [{ ok: true, pos: [6.0, 3.2, -8], from: 4.8, size: 1.0 }]
});
