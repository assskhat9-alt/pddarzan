// Question 285: plate 7.4 makes sign 4.1.1 apply only to trucks over 3.5 t — our light truck may go in every direction.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 285 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '4.1.1', plates: ['7.4.truck'], x: 4.6, z: 9, size: 0.9 }],
  arrows: [{ path: [[1.6, 13], [1.7, -14]], color: 'green' }, { path: [[1.6, 13], [1.9, 7], [4.4, 3], [9, 1.7], [13, 1.7]], color: 'green' }, { path: [[1.6, 13], [1.4, 5], [0.4, 0.6], [-4, -1.5], [-12, -1.75]], color: 'green' }],
  me: { path: [[1.5, 60], [1.5, -300]], intro: [[0, 0], [3.5, 24], [7, 42.4]], answer: [[0, 42.4], [3, 56], [8, 94]] },
  badges: [{ ok: true, pos: [1.7, 2.8, -15], from: 0.3, to: 4, size: 1.0 }, { ok: true, pos: [13, 2.4, 1.7], from: 0.3, to: 4, size: 1.0 }, { ok: true, pos: [-12, 2.4, -1.75], from: 0.3, to: 4, size: 1.0 }]
});
