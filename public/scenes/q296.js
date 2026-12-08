// Question 296: (view from above) the following distance is the gap to the vehicle ahead in the same lane — segment "A".
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'up', 'up'], laneW: 3.6, center: 'double', seed: 296 },
  duration: 6, answerDuration: 7,
  view: { look: [3.2, 0, -4], offset: [-9, 17, 22], fov: 46 },
  arrows: [
    { path: [[1.8, 5.2], [1.8, -4.6]], color: 'yellow', width: 0.22, hideAt: 99 },
    { path: [[2.85, -7.0], [4.5, -7.0]], color: 'yellow', width: 0.22, hideAt: 99 },
    { path: [[1.8, -12.0], [1.8, -19.5]], color: 'yellow', width: 0.22, hideAt: 99 }
  ],
  labels: [{ text: 'А', pos: [0.7, 1.2, 0.4], phase: 'both', size: 1.4 }, { text: 'В', pos: [3.7, 1.9, -7], phase: 'both', size: 1.4 }, { text: 'С', pos: [0.7, 1.2, -16], phase: 'both', size: 1.4 }],
  actors: [
    { kind: 'car', color: 0x20242b, path: [[1.8, 8], [1.8, -300]], intro: [[0, 0]], answer: [[0, 0]] },
    { kind: 'car', color: 0xf2f2f2, path: [[1.8, -7.2], [1.8, -300]], intro: [[0, 0]], answer: [[0, 0]] },
    { kind: 'car', color: 0xd62828, path: [[5.4, -7.0], [5.4, -300]], intro: [[0, 0]], answer: [[0, 0]] },
    { kind: 'car', color: 0x1f5fd1, path: [[1.8, -22], [1.8, -300]], intro: [[0, 0]], answer: [[0, 0]] }
  ],
  badges: [{ ok: true, pos: [0.7, 3.0, 0.4], from: 0.3, size: 1.1 }]
});
