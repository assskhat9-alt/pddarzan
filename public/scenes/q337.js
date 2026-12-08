// Question 337: (side view) sign 3.7 bans trucks with any trailer — we may not continue straight (exam answer).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 337 },
  duration: 6, answerDuration: 7,
  view: { look: [0.5, 0, 6], offset: [-13, 11, 17], fov: 48 },
  signs: [{ code: '3.7', x: -4.8, z: -5, size: 2.0 }],
  arrows: [{ path: [[1.7, 7], [1.7, -14]], color: 'yellow' }],
  actors: [{ kind: 'truck', color: 0xd62828, cab: 0xf2c230, trailer: true, path: [[1.7, 11], [1.7, -300]], intro: [[0, 0]], answer: [[0, 0]] }],
  badges: [{ ok: false, pos: [1.7, 2.8, -6], from: 0.3, size: 1.3 }]
});
