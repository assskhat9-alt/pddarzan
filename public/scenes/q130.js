// Question 130: on a one-way road (sign 5.5) parking is allowed on the right and on the left side of the
// road — all three marked places are allowed. Answer clip: ✓ over each place, we park on the left side.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'down'], laneW: 3.5, city: true, seed: 130 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '5.5', x: 7.2, z: 10, size: 0.8 }],
  ghosts: [{ kind: 'car', x: 4.3, z: -14, label: 'A', labelDz: 3 }, { kind: 'car', x: 4.3, z: -32, label: 'B', labelDz: 3 }, { kind: 'car', x: -4.1, z: -14, label: 'C', labelDz: 3 }],
  me: {
    path: [[-0.35, 90], [-0.35, 14], [-3.4, 0], [-4.1, -10], [-4.1, -14]],
    intro: [[0, 0], [7, 68.8]], answer: [[0, 68.8], [3, 82], [6, 100], [8, 104]],
    blink: { intro: [[4.5, 'left']], answer: [[0, 'left'], [6, null]] }
  },
  actors: [{ kind: 'car', color: 0x2f6fd8, path: [[3.5, 70], [3.5, -900]], intro: [[0, 0], [7, 70]], answer: [[0, 70], [8, 160]] }],
  badges: [
    { ok: true, pos: [4.4, 1.6, -14], from: 0.3, size: 1.0 },
    { ok: true, pos: [4.4, 1.6, -32], from: 0.3, size: 1.0 },
    { ok: true, pos: [-4.2, 1.6, -14], from: 0.3, size: 1.0 }
  ]
});
