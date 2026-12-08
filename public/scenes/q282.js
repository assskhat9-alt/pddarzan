// Question 282: (view from above) a U-turn over a pedestrian crossing is prohibited (Rule 58(1)) — only path "A", beyond the crossing, is allowed.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 4.0, center: 'dashed', city: true, seed: 282 },
  duration: 6, answerDuration: 8,
  view: { look: [0, 0, -9], offset: [-7, 17, 24], fov: 48 },
  signs: [{ code: '5.19.1', x: 5.0, z: -6, size: 1.2 }, { code: '5.19.1', x: -5.0, z: -10, rotY: Math.PI, size: 1.2 }],
  props: [{ type: 'zebra', z: -8, x0: -4, x1: 4 }],
  peds: [{ x: -6.0, z: -8, rotY: -Math.PI / 2, look: { top: 0x264653 } }],
  arrows: [
    { path: [[2.2, 8], [2.4, -10], [1.6, -19], [-0.6, -21], [-2.2, -17], [-2.2, -12]], label: 'A', labelAt: [-3.3, -19], color: 'yellow' },
    { path: [[1.6, 8], [1.4, -3], [0.4, -8], [-1.0, -8.5], [-2.0, -4], [-2.0, 0]], label: 'B', labelAt: [-3.3, -3], color: 'yellow' }
  ],
  actors: [{ kind: 'suv', color: 0xf4f4f4, path: [[2.2, 3], [2.4, -10], [1.6, -19], [-0.6, -21], [-2.2, -17], [-2.2, 300]], intro: [[0, 0]], answer: [[0, 0], [2, 6], [5, 34], [8, 70]], blink: 'left' }],
  badges: [{ ok: false, pos: [-1.8, 2.4, -1], from: 0.3, to: 4, size: 1.1 }, { ok: true, pos: [-0.6, 3.0, -21], from: 0.6, to: 5, size: 1.1 }]
});
