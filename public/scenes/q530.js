// Question 530: the sign with the direction plate bars heavy trucks from turning — only straight on and the U-turn remain (exam answer).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 530 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '3.4', plates: [{ code: 'text', arg: '↔' }], x: 4.8, z: 9, size: 1.1 }],
  arrows: [{ path: [[1.6, 13], [1.7, -14]], color: 'green' }],
  me: { path: [[1.5, 60], [1.5, -300]], intro: [[0, 0], [3.5, 24], [7, 41.2]], answer: [[0, 41.2], [3, 56], [8, 92]] },
  badges: [{ ok: true, pos: [1.7, 2.8, -15], from: 0.3, to: 4, size: 1.0 }, { ok: false, pos: [13, 2.4, 1.7], from: 0.3, to: 4, size: 1.0 }, { ok: false, pos: [-12, 2.4, -1.75], from: 0.3, to: 4, size: 1.0 }]
});
