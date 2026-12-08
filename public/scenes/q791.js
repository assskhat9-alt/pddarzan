// Question 791: sign 3.28 forbids parking, not stopping, so we may stop in the marked place (Rule 87).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', city: true, seed: 791 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.28', x: 4.6, z: -2, size: 1.3 }],
  arrows: [{ path: [[1.8, 10], [1.8, 2], [2.7, -8], [2.7, -14]], color: 'blue' }],
  me: { path: [[1.8, 70], [1.8, 6], [2.7, -6], [2.7, -14]], intro: [[0, 0], [7, 63.6]], answer: [[0, 63.6], [4, 70], [5.5, 72.5], [7, 72.6]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [5.5, null]] } },
  actors: [{ kind: 'hatch', color: 0xd62828, lights: true, path: [[-1.8, -200], [-1.8, 200]], intro: [[0, 150], [7, 196]], answer: [[0, 196], [7, 260]] }],
  labels: [{ text: 'тұраққа тыйым — тоқтауға болады', pos: [2.4, 3.0, -20], from: 4.5, size: 1.2 }],
  badges: [{ ok: true, pos: [2.7, 2.4, -16], from: 5.5, size: 1.0 }]
});
