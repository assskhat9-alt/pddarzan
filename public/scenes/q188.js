// Question 188 (from above): sign 3.2 "No vehicles" — the car and motorcycle may still drive in to reach a place there if there is no other access.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 188 },
  duration: 6, answerDuration: 8,
  view: { offset: [0, 24, 26], look: [0, 0, 4], fov: 46 },
  signs: [{ code: '3.2', x: 4.6, z: 5.5, size: 1.4 }],
  peds: [{ x: -6, z: 8, rotY: 1, look: { top: 0x3a86ff } }, { x: 6.5, z: -8, rotY: 3, look: { top: 0xe76f51 } }, { x: -7, z: -6, rotY: 2, look: { top: 0x2a9d8f } }],

  actors: [{ kind: 'car', color: 0xd62828, path: [[-1.6, -46], [-1.6, 300]], intro: [[0, 0], [6, 14]], answer: [[0, 14], [8, 40]] }, { kind: 'car', color: 0xf2c200, path: [[1.3, 40], [1.3, -300]], intro: [[0, 0], [6, 24]], answer: [[0, 24], [3, 33], [8, 52]] }, { kind: 'moto', color: 0x1d1f24, path: [[3.1, 44], [3.1, -300]], intro: [[0, 0], [6, 27]], answer: [[0, 27], [3, 36], [8, 56]] }],
  badges: [{ ok: true, actor: 0, h: 3, from: 1.5, to: 5, size: 1.0 }]
});
