// Question 195: parking at the right kerb here is allowed (there is room for traffic, no prohibiting signs).
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 4.0, center: 'dashed', city: true, seed: 195 },
  duration: 7, answerDuration: 8,
  peds: [{ x: 5.2, z: -18, rotY: -Math.PI / 2, look: { top: 0xffffff, bottom: 0xd9b08c } }],
  labels: [{ text: '4 м', pos: [2.0, 1.2, -10], phase: 'both', size: 0.55 }],
  arrows: [{ path: [[1.45, 14], [1.8, 6], [2.9, 0], [3.0, -8]], color: 'green' }],
  me: { path: [[1.45, 80], [1.45, 6], [2.9, -6], [3.0, -12], [3.0, -14]], intro: [[0, 0], [7, 62]], answer: [[0, 62], [3, 80], [5, 85.5], [8, 85.6]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [5, 'hazard']] } },
  badges: [{ ok: true, pos: [3.0, 2.0, -10], from: 4.6, size: 1.2 }]
});
