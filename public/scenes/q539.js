// Question 539: sign 4.4 allows cars, motorcycles and light trucks — only trucks over 3.5 t may not go straight.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 539 },
  duration: 6, answerDuration: 8,
  view: { look: [0, 0, 2], offset: [0, 20, 25], fov: 48 },
  signs: [{ code: '4.4', x: 4.8, z: -5.5, size: 2.0 }],
  peds: [{ x: -6.4, z: 7, rotY: 1, look: { top: 0xffffff } }, { x: 6.6, z: 6, rotY: 2, look: { top: 0xc1121f } }, { x: -6.6, z: -7, rotY: 0, look: { top: 0x264653 } }],
  arrows: [{ path: [[1.6, 7], [1.6, -10]], color: 'yellow' }],
  actors: [
    { kind: 'car', color: 0x7cc4ea, path: [[1.3, 11], [1.3, -300]], intro: [[0, 0]], answer: [[0, 0]] },
    { kind: 'moto', color: 0x1d1f24, path: [[3.0, 11.6], [3.0, -300]], intro: [[0, 0]], answer: [[0, 0]] }
  ],
  badges: [{ ok: true, pos: [1.6, 2.6, -6], from: 0.3, size: 1.3 }]
});
