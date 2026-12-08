// Question 143: U-turn path "A" runs before the crossing and "B" after it — neither is ON the crossing,
// so both are allowed. Answer clip: we make the U-turn before the crossing (A).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', city: true, seed: 143 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '5.19.1', x: 4.6, z: -14, size: 1.2 }, { code: '5.19.1', x: -4.6, z: -14, rotY: Math.PI, size: 1.2 }],
  props: [{ type: 'zebra', z: -16, x0: -3.6, x1: 3.6 }],
  arrows: [{ path: [[1.6, 15], [2.2, 4], [1, -4], [-1.6, -4], [-2.2, 4]], label: 'A', labelAt: [-2.6, 5.5], color: 'green' }, { path: [[1.6, 15], [1.8, -22], [0.6, -28], [-1.6, -26.5], [-2.2, -20]], label: 'B', labelAt: [-2.6, -18.5], color: 'green' }],
  me: {
    path: [[1.45, 70], [1.45, 12], [2.4, 4], [1.6, -3], [-0.6, -5.6], [-2.6, -3.5], [-2.6, 4], [-2.2, 30], [-2.2, 300]],
    intro: [[0, 0], [3.5, 36], [7, 61.8]], answer: [[0, 61.8], [2, 64.52], [5, 72], [8, 92]], blink: 'left'
  },
  badges: [{ ok: true, pos: [0, 2.2, -4], from: 0.3, to: 2.5, size: 1.2 }]
});
