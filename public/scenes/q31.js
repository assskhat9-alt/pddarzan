// Question 31: stopping at a bus stop (sign 5.12) to pick up a passenger is prohibited.
// Answer clip: ✕ over the stop, we drive on without stopping.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, center: 'double', city: true, seed: 31 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '5.12', x: 7.9, z: 6, size: 1.3 }],
  props: [{ type: 'busstop', x: 9.4, z: -1 }],
  peds: [
    { x: 8.2, z: 3, rotY: -Math.PI / 2, look: { top: 0x2b2d42 } },
    { x: 9.6, z: -3, rotY: -Math.PI / 2, look: { top: 0xe07a5f, h: 1.62 } },
    { x: 9.1, z: -5, rotY: -Math.PI / 2, look: { top: 0x81b29a } }
  ],
  me: { path: [[1.4, 90], [1.4, -400]], intro: [[0, 0], [7, 76]], answer: [[0, 76], [7, 134]] },
  actors: [
    { kind: 'bus', color: 0xc62828, path: [[5.25, 2], [5.25, -380]], intro: [[0, 0]], answer: [[0, 0]], blink: 'right' }
  ],
  badges: [{ ok: false, pos: [8, 4.2, 0], from: 0.4, size: 1.3 }]
});
