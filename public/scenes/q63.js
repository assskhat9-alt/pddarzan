// Question 63: outside a town, parking for a long rest is allowed only at special areas or off the road
// (Rule 86) → place "B" (the lay-by), not "A" (the road edge).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 63 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'lot', x0: 7.5, x1: 17, z0: -32, z1: -72 }],
  ghosts: [{ kind: 'car', x: 4.6, z: -14 }, { kind: 'car', x: 12, z: -55 }],
  arrows: [{ path: [[1.6, 8], [2.6, -4], [4.4, -10]], label: 'A', labelAt: [5.2, -6], color: 'green' }, { path: [[1.6, 8], [2.2, -16], [5, -30], [9, -42], [11.5, -50]], label: 'B', labelAt: [7.6, -30], color: 'green' }],
  me: {
    path: [[1.4, 70], [1.4, -12], [4.5, -30], [11, -44], [12, -54], [12, -58]],
    intro: [[0, 0], [7, 62]], answer: [[0, 62], [3, 85], [6, 103], [8, 107]],
    blink: { intro: [[4, 'right']], answer: [[0, 'right'], [5, null]] }
  },
  badges: [
    { ok: false, pos: [4.8, 2.6, -14], from: 0.4, to: 3.2, size: 1.1 },
    { ok: true, pos: [12, 3.2, -62], from: 4.5, size: 1.2 }
  ]
});
