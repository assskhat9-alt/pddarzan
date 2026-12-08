// Question 459: turning right we give way only to the pedestrian crossing the road we turn into; the cyclist does not cross our path.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', seed: 459 },
  duration: 7, answerDuration: 10,
  peds: [{ x: 7.6, z: 6.5, rotY: -Math.PI / 2, walk: [0, 0], look: { top: 0xf4f4f4, bottom: 0x3b5a8c } }, { x: 7.0, z: -2.8, rotY: Math.PI, walk: [0, 0.55], look: { top: 0xffffff, bottom: 0x3b5a8c, h: 1.66 } }],
  me: { path: [[1.5, 55], [1.5, 12], [1.9, 7], [4.5, 3], [9, 1.6], [30, 1.5], [200, 1.5]], intro: [[0, 0], [3.5, 20], [7, 33]], answer: [[0, 33], [2, 41], [6, 41.5], [8, 52], [10, 70]], blink: 'right' },
  actors: [{ kind: 'bicycle', path: [[-60, -9.5], [60, -9.5]], intro: [[0, 38], [7, 56]], answer: [[0, 56], [10, 84]] }],
  badges: [{ ok: true, pos: [7.0, 3.0, 0], from: 0.4, to: 5, size: 1.0 }]
});
