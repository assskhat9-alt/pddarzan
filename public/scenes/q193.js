// Question 193: turning right we give way to the cyclist on the cycle crossing and to the pedestrians (Rule 91).
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'junction', seed: 193 },
  duration: 7, answerDuration: 9,
  lights: [{ x: 4.8, z: 10.1, intro: 'green' }],
  peds: [{ x: 6.2, z: 9.0, rotY: 0, walk: [0, -1.25], look: { top: 0x264653 } }, { x: 7.2, z: 10.0, rotY: 0, walk: [0, -1.2], look: { top: 0xe76f51 } }],
  me: { path: [[1.4, 55], [1.4, 12], [1.9, 7], [4.5, 3], [9, 1.5], [30, 1.4], [200, 1.4]], intro: [[0, 0], [3.5, 22], [7, 37]], answer: [[0, 37], [2, 41.1], [6.6, 42.1], [8, 48.1], [9, 54.1]], blink: 'right' },
  actors: [{ kind: 'bicycle', path: [[5.0, 40], [5.0, -100]], intro: [[0, 0], [7, 28]], answer: [[0, 28], [5, 46], [9, 62]] }]
});
