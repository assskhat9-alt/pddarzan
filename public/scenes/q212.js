// Question 212: when turning left we must leave the junction on the right half of the crossing road — only path "B" (path "A" ends on the oncoming side, Rule 53).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 212 },
  duration: 7, answerDuration: 8,
  peds: [{ x: 6.0, z: 8, rotY: 0, look: { top: 0xc1121f, bottom: 0xe0d4c3 } }],
  arrows: [{ path: [[1.6, 14], [1.5, 8], [0.4, 4], [-3, 1.9], [-10, 1.75]], label: 'A', labelAt: [-8.5, 3.6] }, { path: [[1.6, 14], [1.5, 6], [0.6, 1], [-3, -1.5], [-10, -1.75]], label: 'B', labelAt: [-8, -4] }],
  me: { path: [[1.4, 55], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]], intro: [[0, 0], [3.5, 20], [7, 34]], answer: [[0, 34], [3, 50], [5, 62], [8, 80]], blink: 'left' },
  actors: [{ kind: 'car', color: 0xd62828, lights: true, path: [[-1.75, -300], [-1.75, 300]], intro: [[0, 235], [7, 262]], answer: [[0, 262], [8, 262.5]] }],
  badges: [{ ok: false, pos: [-9, 2.2, 1.75], from: 0.3, to: 3, size: 1.0 }, { ok: true, pos: [-9, 2.2, -1.75], from: 0.3, to: 3.5, size: 1.0 }]
});
