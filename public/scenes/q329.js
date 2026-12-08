// Question 329: (view from above) sign 4.1.1 allows going straight ("B") and turning right into adjacent territory ("C"), but not the left turn "A".
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 329 },
  duration: 6, answerDuration: 8,
  view: { look: [0, 0, 2], offset: [0, 20, 25], fov: 48 },
  signs: [{ code: '4.1.1', x: 4.8, z: -5.5, size: 1.6 }],
  peds: [{ x: -6.4, z: 7, rotY: 1, look: { top: 0xffffff } }, { x: 6.6, z: -9, rotY: 2, look: { top: 0xc1121f } }],
  arrows: [
    { path: [[1.6, 11], [1.4, 4], [0, 1], [-3.5, -1.4], [-8, -1.6]], label: 'A', labelAt: [-9.6, -1.6], color: 'blue' },
    { path: [[1.6, 11], [1.6, -10]], label: 'B', labelAt: [1.6, -11.8], color: 'blue' },
    { path: [[1.6, 11], [2.0, 5], [4.4, 2.2], [8, 1.7]], label: 'C', labelAt: [9.8, 1.7], color: 'blue' }
  ],
  actors: [{ kind: 'car', color: 0xd62828, path: [[1.6, 14.5], [1.6, -300]], intro: [[0, 0]], answer: [[0, 0], [1.5, 1], [8, 52]] }],
  badges: [{ ok: false, pos: [-8, 2.2, -1.6], from: 0.2, to: 4, size: 1.0 }, { ok: true, pos: [1.6, 2.4, -10], from: 0.2, to: 4, size: 1.0 }, { ok: true, pos: [8, 2.2, 1.7], from: 0.2, to: 4, size: 1.0 }]
});
