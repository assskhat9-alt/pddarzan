// Question 730: we go straight; the oncoming car turns left, so it gives way to us and we pass first (Rule 99).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', seed: 730 },
  duration: 7, answerDuration: 8,
  peds: [{ x: 7.4, z: -14, rotY: 0.3, look: { top: 0xf1faee } }, { x: 8.2, z: -16, rotY: 3.0, look: { top: 0x264653 } }],
  me: { path: [[1.75, 60], [1.75, -300]], intro: [[0, 0], [7, 52]], answer: [[0, 52], [3, 82], [8, 140]] },
  actors: [{ kind: 'car', color: 0x1d1f24, path: [[-1.75, -60], [-1.75, -12], [-0.4, -3], [4, 1.2], [10, 1.75], [150, 1.75]], intro: [[0, 20], [6, 46], [7, 47.1]], answer: [[0, 47.1], [3.4, 47.2], [8, 76]], blink: { intro: 'left', answer: [[0, 'left'], [6.5, null]] } }],
  badges: [{ ok: true, pos: [1.75, 2.4, -6], from: 0.3, to: 3, size: 1.1 }]
});
