// Question 142: the U-turn path runs across the pedestrian crossing — U-turns on crossings are prohibited
// (Rule 58(1)). Answer clip: ✕ over the U-turn, we keep straight on.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', city: true, seed: 142 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '5.19.1', x: 4.6, z: -10, size: 1.0 }, { code: '5.19.1', x: -4.6, z: -10, rotY: Math.PI, size: 1.0 }],
  props: [{ type: 'zebra', z: -12, x0: -3.6, x1: 3.6 }],
  arrows: [{ path: [[1.6, 17], [1.8, -7], [0.5, -13], [-1.6, -12], [-2.2, -4]], color: 'green' }],
  me: { path: [[1.45, 70], [1.45, -400]], intro: [[0, 0], [3.5, 33], [7, 71.6]], answer: [[0, 71.6], [3, 78.92], [7, 96]], blink: { intro: [[3, 'left']], answer: [[0, 'left'], [0.8, null]] } },
  badges: [{ ok: false, pos: [-0.5, 2.0, -12], from: 0.3, to: 3, size: 1.2 }]
});
