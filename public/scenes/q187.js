// Question 187 (from above): sign 3.1 "No entry" — nobody may drive on: neither the car nor the motorcycle.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 187 },
  duration: 6, answerDuration: 8,
  view: { offset: [0, 24, 26], look: [0, 0, 4], fov: 46 },
  signs: [{ code: '3.1', x: 4.6, z: 5.5, size: 1.4 }],
  peds: [{ x: -6, z: 8, rotY: 1, look: { top: 0x3a86ff } }, { x: 6.5, z: -8, rotY: 3, look: { top: 0xe76f51 } }, { x: -7, z: -6, rotY: 2, look: { top: 0x2a9d8f } }],

  actors: [{ kind: 'car', color: 0xd62828, path: [[-1.6, -46], [-1.6, 300]], intro: [[0, 0], [6, 14]], answer: [[0, 14], [8, 40]] }, { kind: 'car', color: 0xf2c200, path: [[1.3, 40], [1.3, -300]], intro: [[0, 0], [6, 24]], answer: [[0, 24], [2, 29], [8, 29.1]] }, { kind: 'moto', color: 0x1d1f24, path: [[3.1, 44], [3.1, -300]], intro: [[0, 0], [6, 27]], answer: [[0, 27], [2, 32], [8, 32.1]] }],
  badges: [{ ok: false, actor: 0, h: 3, from: 1.5, size: 1.0 }, { ok: false, actor: 1, h: 3, from: 1.5, size: 1.0 }]
});
