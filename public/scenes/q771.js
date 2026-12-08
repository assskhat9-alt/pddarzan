// Question 771: between the crossing signs a pedestrian crosses straight across, at a right angle to the road — trajectory B.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', seed: 771 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '5.19.1', x: 4.8, z: -18, size: 1.4 }, { code: '5.19.1', x: -4.8, z: -22, rotY: Math.PI, size: 1.4 }],
  peds: [{ x: -5.2, z: -20, rotY: -Math.PI / 2, look: { top: 0xf1faee } }],
  arrows: [
    { path: [[-4.4, -20], [4.4, -28]], label: 'A', labelAt: [5.6, -28.6], color: 'blue' },
    { path: [[-4.4, -20], [4.4, -20]], label: 'B', labelAt: [5.8, -20], color: 'blue' },
    { path: [[-4.4, -20], [4.4, -12]], label: 'C', labelAt: [5.6, -11.4], color: 'blue' }
  ],
  me: { path: [[1.8, 70], [1.8, -400]], intro: [[0, 0], [7, 79.6]], answer: [[0, 79.6], [3, 91.6], [5, 93.6], [7, 93.7]] },
  badges: [{ ok: false, pos: [5.6, 2.4, -28.6], from: 0.2, size: 1.0 }, { ok: true, pos: [5.8, 2.4, -20], from: 0.2, size: 1.0 }, { ok: false, pos: [5.6, 2.4, -11.4], from: 0.2, size: 1.0 }]
});
