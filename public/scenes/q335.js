// Question 335: (side view) sign 3.7 — a car with a trailer may not continue straight (exam answer).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 335 },
  duration: 6, answerDuration: 7,
  view: { look: [0.5, 0, 6], offset: [-13, 11, 17], fov: 48 },
  signs: [{ code: '3.7', x: -4.8, z: -5, size: 2.0 }],
  arrows: [{ path: [[1.7, 7], [1.7, -14]], color: 'yellow' }],
  actors: [{ kind: 'suv', color: 0x9aa0a6, trailer: true, path: [[1.7, 11], [1.7, -300]], intro: [[0, 0]], answer: [[0, 0]] }],
  badges: [{ ok: false, pos: [1.7, 2.8, -6], from: 0.3, size: 1.3 }]
});
