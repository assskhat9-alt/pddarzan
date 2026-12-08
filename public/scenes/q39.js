// Question 39: right turn (sign 4.1.2). Rule 53: turn right as close to the right edge as possible →
// only trajectory "B" into the rightmost lane.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 1, laneW: 3.5, center: 'dashed' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, seed: 39 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '4.1.2', x: 4.6, z: 16 }],
  arrows: [{ path: [[1.6, 17.5], [1.9, 10], [4, 3.4], [8, 1.9], [13, 1.75]], label: 'A', labelAt: [14.2, 1.75] }, { path: [[1.6, 17.5], [2.3, 11], [5, 7], [8.5, 5.4], [13, 5.25]], label: 'B', labelAt: [14.2, 5.6] }],
  me: {
    path: [[1.4, 60], [1.4, 15], [1.9, 11], [4.0, 7.4], [7, 5.5], [12, 5.0], [200, 5.0]],
    intro: [[0, 0], [3.5, 24], [7, 40]], answer: [[0, 40], [3, 50], [6, 64], [8, 80]], blink: 'right'
  },
  actors: [
    { kind: 'car', color: 0x6c757d, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 40], [7, 140.4]], answer: [[0, 140.4], [8, 160]] }
  ]
});
