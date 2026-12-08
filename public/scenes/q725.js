// Question 725: outside a town we do not have to give way to a bus pulling out of a stop — only in towns (Rule 99).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', seed: 725 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '5.12', x: 9.4, z: -32, size: 1.7 }],
  props: [{ type: 'lot', x0: 3.6, x1: 8.4, z0: -10, z1: -50 }],
  peds: [{ x: 9.0, z: -28, rotY: 3.2, look: { top: 0xe76f51 } }],
  me: { path: [[1.5, 90], [1.5, -400]], intro: [[0, 0], [7, 105.8]], answer: [[0, 105.8], [7, 180]] },
  actors: [{ kind: 'coach', color: 0xf4f4f4, path: [[5.8, -30], [5.8, -36], [2.6, -50], [1.8, -60], [1.8, -400]], intro: [[0, 0]], answer: [[0, 0], [3.5, 0.1], [7, 14]], blink: 'left' }],
  labels: [{ text: 'елді мекеннен тыс: жол бермейміз', pos: [1.5, 3.2, -45], from: 0.3, size: 1.4 }]
});
