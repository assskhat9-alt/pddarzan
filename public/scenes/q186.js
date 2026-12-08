// Question 186 (from above): sign 4.1.1 "Straight only" — trajectories B (straight) and C (into the yard on the right) are allowed, A (left) is not.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 186 },
  duration: 6, answerDuration: 8,
  view: { offset: [0, 24, 26], look: [0, 0, 4], fov: 46 },
  signs: [{ code: '4.1.1', x: 4.6, z: 5.5, size: 1.4 }],
  peds: [{ x: -6, z: 8, rotY: 1, look: { top: 0x3a86ff } }, { x: 6.5, z: -8, rotY: 3, look: { top: 0xe76f51 } }, { x: -7, z: -6, rotY: 2, look: { top: 0x2a9d8f } }],
  arrows: [{ path: [[1.6, 14], [1.4, 6], [0, 1.5], [-6, -1.6]], label: 'A', labelAt: [-7.4, -1.6], color: 'green' }, { path: [[1.6, 14], [1.6, -8]], label: 'B', labelAt: [1.6, -9.6], color: 'green' }, { path: [[1.6, 14], [2.0, 6], [4.5, 2.5], [7, 2]], label: 'C', labelAt: [8.4, 2], color: 'green' }],
  actors: [{ kind: 'car', color: 0xd62828, path: [[-1.6, -46], [-1.6, 300]], intro: [[0, 0], [6, 14]], answer: [[0, 14], [8, 40]] }, { kind: 'car', color: 0xf2c200, path: [[1.3, 40], [1.3, -300]], intro: [[0, 0], [6, 24]], answer: [[0, 24], [3, 40], [8, 80]] }, { kind: 'moto', color: 0x1d1f24, path: [[3.1, 44], [3.1, -300]], intro: [[0, 0], [6, 27]], answer: [[0, 27], [3, 43], [8, 84]] }],
  badges: [{ ok: false, pos: [-7.4, 2.5, -1.6], from: 0.2, to: 2.5, size: 1.0 }]
});
