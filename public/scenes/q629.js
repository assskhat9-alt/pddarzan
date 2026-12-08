// Question 629: the obstacle is on the oncoming side — we pass first (Rule 83).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 629 },
  duration: 7, answerDuration: 9,
  props: [{ type: 'triangle', x: -1.8, z: -12 }],
  peds: [{ x: -1.0, z: -22, rotY: 0, look: { top: 0xffffff, bottom: 0x2b2b30 } }],
  me: { path: [[1.5, 80], [1.5, -400]], intro: [[0, 0], [7, 62]], answer: [[0, 62], [4, 100], [9, 160]] },
  actors: [
    { kind: 'truck', color: 0xf4f4f4, cab: 0xf4f4f4, path: [[-1.8, -28], [-1.8, 300]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' },
    { kind: 'van', color: 0x1f5fa8, lights: true, path: [[-1.8, -80], [-1.8, -44], [0.2, -32], [0.2, -4], [-1.8, 10], [-1.8, 300]], intro: [[0, 0], [7, 20]], answer: [[0, 20], [9, 20.4]], blink: 'left' }
  ],
  badges: [{ ok: true, pos: [1.5, 3.0, -16], from: 0.4, to: 4, size: 1.1 }]
});
