// Question 367: the bus starts off where there is no marked bus stop — we are not obliged to give way (Rule 127 covers marked stops).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 367 },
  duration: 7, answerDuration: 8,
  peds: [{ x: 5.4, z: -14, rotY: Math.PI / 2, look: { top: 0xffffff } }, { x: 6.2, z: -15.5, rotY: Math.PI / 2, look: { top: 0x264653 } }, { x: 5.8, z: -17, rotY: Math.PI / 2, look: { top: 0xe9c46a, h: 1.62 } }],
  me: { path: [[1.45, 70], [1.45, 12], [-1.4, -2], [-1.4, -24], [1.45, -40], [1.45, -400]], intro: [[0, 0], [7, 50]], answer: [[0, 50], [3, 76], [5.5, 104], [8, 132]] },
  actors: [{ kind: 'bus', color: 0xc23b78, path: [[3.0, -10], [2.8, -16], [1.8, -30], [1.7, -400]], intro: [[0, 0]], answer: [[0, 0], [5, 0.2], [8, 5]], blink: 'left' }],
  badges: [{ ok: true, pos: [-1.4, 2.8, -14], from: 0.3, to: 3, size: 1.1 }]
});
