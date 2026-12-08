// Question 86: turning right — give way to pedestrians crossing that road, including the person wheeling a
// bicycle (they count as a pedestrian) (Rule 91).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', seed: 86 },
  duration: 7, answerDuration: 9,
  peds: [
    { x: 6.2, z: 9.0, rotY: 0, walk: [0, -1.25], look: { top: 0x264653 } },
    { x: 7.2, z: 10.0, rotY: 0, walk: [0, -1.2], look: { top: 0xe76f51, h: 1.62 } },
    { x: 6.8, z: -9.5, rotY: Math.PI, walk: [0, 1.15], look: { top: 0x2a9d8f } },
    { x: 5.4, z: 7.4, rotY: 0, walk: [0, -1.1], look: { top: 0xf4a261 } },
    { x: 7.8, z: -6.5, rotY: Math.PI, walk: [0, 1.25], look: { top: 0x6d597a, h: 1.7 } }
  ],
  me: {
    path: [[1.4, 55], [1.4, 15], [1.9, 9], [4.5, 4.5], [9, 1.6], [30, 1.4], [200, 1.4]],
    intro: [[0, 0], [3.5, 24], [7, 40]], answer: [[0, 40], [2, 41.1], [6.6, 42.1], [8, 48.1], [9, 54.1]], blink: 'right'
  }
});
