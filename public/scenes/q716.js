// Question 716: a jam has formed beyond the crossing: we stop directly before the crossing, never on it (Rule 99).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.6, center: 'double', city: true, seed: 716 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '5.19.1', x: 8.4, z: -10, size: 1.2 }, { code: '5.19.1', x: -8.4, z: -14, rotY: Math.PI, size: 1.2 }],
  props: [{ type: 'zebra', z: -12, x0: -7.2, x1: 7.2 }],
  peds: [{ x: 9.0, z: -16, rotY: 3.1, look: { top: 0xe9c46a } }, { x: 9.6, z: -19, rotY: 0.2, look: { top: 0x264653 } }, { x: -9.2, z: -15, rotY: 1.5, look: { top: 0xf4a261 } }],
  me: { path: [[1.8, 70], [1.8, -400]], intro: [[0, 0], [5, 50], [7, 70.6]], answer: [[0, 70.6], [3.5, 76.8], [7, 76.9]] },
  actors: [
    { kind: 'van', color: 0xf4f4f4, path: [[5.4, -21], [5.4, -400]], intro: [[0, 0]], answer: [[0, 0]] },
    { kind: 'car', color: 0xc1121f, path: [[1.8, -20], [1.8, -400]], intro: [[0, 0]], answer: [[0, 0]] },
    { kind: 'car', color: 0xd9d9d9, path: [[1.8, -26.5], [1.8, -400]], intro: [[0, 0]], answer: [[0, 0]] },
    { kind: 'car', color: 0xeeeeee, path: [[5.4, -28], [5.4, -400]], intro: [[0, 0]], answer: [[0, 0]] }
  ],
  labels: [{ text: 'өткелдің алдында тоқтаймыз', pos: [1.8, 3.0, -16], from: 2.5, size: 1.3 }]
});
