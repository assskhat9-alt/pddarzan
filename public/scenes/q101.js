// Question 101: sign 5.7.1 — the crossing road is one-way to the right, so turning left is not possible.
// Right, straight on or a U-turn are allowed. Answer clip: ✕ to the left, we go straight on.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, cross: { lanes: 1, laneW: 3.5, center: 'dashed' }, seed: 101 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '5.7.1', x: 4.6, z: 8, size: 1.1 }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 24], [7, 42]], answer: [[0, 42], [3, 58], [8, 92]] },
  actors: [{ kind: 'car', color: 0x6c757d, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 60], [7, 138]], answer: [[0, 138], [1.5, 140], [5, 140.2], [8, 165]] }],
  badges: [{ ok: false, pos: [-10, 2.4, 0], from: 0.3, to: 3.5, size: 1.2 }]
});
