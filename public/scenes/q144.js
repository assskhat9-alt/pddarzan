// Question 144: U-turns "A" and "C" avoid the crossing and are allowed; "B" runs across it and is not.
// Answer clip: ✕ over the crossing, we make the U-turn before it.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', city: true, seed: 144 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '5.19.1', x: 4.6, z: -18, size: 1.3 }, { code: '5.19.1', x: -4.6, z: -18, rotY: Math.PI, size: 1.3 }],
  props: [{ type: 'zebra', z: -20, x0: -3.6, x1: 3.6 }],
  peds: [{ x: 5.0, z: -15, rotY: 0, walk: [0, -0.4], look: { top: 0xffffff } }, { x: -5.4, z: -22, rotY: Math.PI, look: { top: 0x2a9d8f } }],
  arrows: [{ path: [[1.6, 15], [2.2, -2], [1, -8], [-1.6, -8], [-2.2, -1]], label: 'A', labelAt: [-2.6, 0.5], color: 'blue' }, { path: [[1.6, 15], [1.8, -14], [0.6, -20], [-1.6, -19.5], [-2.2, -13]], label: 'B', labelAt: [-2.8, -12], color: 'blue' }, { path: [[1.6, 15], [1.8, -27], [0.6, -32], [-1.6, -31], [-2.2, -25]], label: 'C', labelAt: [-2.8, -24], color: 'blue' }],
  me: {
    path: [[1.45, 70], [1.45, 12], [2.4, 4], [1.6, -3], [-0.6, -5.6], [-2.6, -3.5], [-2.6, 4], [-2.2, 30], [-2.2, 300]],
    intro: [[0, 0], [3.5, 36], [7, 61.8]], answer: [[0, 61.8], [2, 64.52], [5, 72], [8, 92]], blink: 'left'
  },
  badges: [{ ok: false, pos: [0, 2.0, -20], from: 0.3, to: 3, size: 1.1 }]
});
