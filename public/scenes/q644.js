// Question 644: leaving a residential zone we give way to the pedestrians and to the bus (Rule 123).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 644 },
  duration: 7, answerDuration: 10,
  signs: [{ code: '5.38', x: 4.8, z: 7, size: 1.1 }],
  peds: [{ x: 1.0, z: 6.0, rotY: -Math.PI / 2, walk: [0.45, 0], look: { top: 0x2b2d42 } }, { x: 2.6, z: 6.6, rotY: -Math.PI / 2, walk: [0.45, 0], look: { top: 0xffffff } }],
  me: { path: [[1.5, 55], [1.5, 12], [1.9, 7], [4.5, 3], [9, 1.6], [30, 1.5], [200, 1.5]], intro: [[0, 0], [3.5, 18], [7, 39.8]], answer: [[0, 39.8], [3, 43.44], [6.5, 43.67], [8, 48], [10, 66]], blink: 'right' },
  actors: [{ kind: 'bus', color: 0x2f8fd8, lights: true, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 100], [7, 138]], answer: [[0, 138], [3, 139], [6, 168], [10, 220]] }]
});
