// Question 197: we are on the main road (2.1) — turning right here is allowed.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 197 },
  duration: 7, answerDuration: 8,
  peds: [{ x: 5.6, z: 13, rotY: -Math.PI / 2, look: { top: 0xffffff, bottom: 0xd9b08c } }],
  signs: [{ code: '2.1', x: 4.6, z: 9 }, { code: '2.4', x: -9, z: 4.6, rotY: -Math.PI / 2 }],
  me: { path: [[1.4, 55], [1.4, 12], [1.9, 7], [4.5, 3], [9, 1.5], [30, 1.4], [200, 1.4]], intro: [[0, 0], [3.5, 22], [7, 37]], answer: [[0, 37], [2, 44], [4, 55], [8, 80]], blink: 'right' },
  actors: [{ kind: 'car', color: 0xf4f4f4, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 120], [7, 138]], answer: [[0, 138], [6, 138.5], [8, 146]] }]
});
