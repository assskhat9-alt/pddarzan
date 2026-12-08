// Question 166: the parking sign 5.15 has plate 7.4 (cars) — a truck over 3.5 t may not park there.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 166 },
  duration: 7, answerDuration: 7,
  signs: [{ code: 'text', arg: 'P', x: 4.8, z: -2, size: 1.0 }],
  arrows: [{ path: [[1.4, 8], [1.6, 0], [2.4, -8], [2.6, -14]], color: 'blue' }],
  actors: [{ kind: 'taxi', y: 0.05, path: [[5.6, -26], [5.6, -300]], intro: [[0, 0]], answer: [[0, 0]] }, { kind: 'car', color: 0xc9ccd1, path: [[5.6, -34], [5.6, -300]], intro: [[0, 0]], answer: [[0, 0]] }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [7, 51.8]], answer: [[0, 51.8], [7, 86]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [0.8, null]] } },
  badges: [{ ok: false, pos: [2.6, 4.2, -16], from: 0.2, to: 3, size: 1.2 }]
});
