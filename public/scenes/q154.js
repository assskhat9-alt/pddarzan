// Question 154: green for us (red for pedestrians) at a T-junction → right, left or back. Answer clip: we turn right.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'junction', seed: 154 },
  duration: 7, answerDuration: 8,
  lights: [{ x: 4.8, z: 10.1, intro: 'green' }, { x: -4.8, z: -6, intro: 'green' }],
  peds: [{ x: 6.4, z: 12, rotY: Math.PI, look: { top: 0xd62828 } }, { x: -6.4, z: -11, rotY: 0, look: { top: 0x264653 } }],
  me: { path: [[1.4, 50], [1.4, 12], [1.9, 6], [4.5, 2.2], [9, 1.4], [30, 1.4], [200, 1.4]], intro: [[0, 0], [3.5, 20], [7, 32]], answer: [[0, 32], [2, 39], [4, 50], [8, 74]], blink: 'right' },
  badges: [{ ok: true, pos: [10, 2.2, 1.6], from: 0.3, to: 2.5, size: 1.0 }]
});
