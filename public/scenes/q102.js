// Question 102: the bus ahead has signalled left and started turning. Rule 78: such a vehicle is overtaken on
// the right — or we may simply wait. Both are correct; the answer clip shows passing on the right.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, main: { lanes: 1, laneW: 4.2, center: 'dashed' }, seed: 102 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '2.1', x: 5.2, z: 12, size: 1.0 }],
  me: {
    path: [[1.6, 70], [1.6, 42], [3.0, 32], [3.0, -6], [2.0, -20], [2.0, -300]],
    intro: [[0, 0], [3.5, 18], [7, 49.2]], answer: [[0, 49.2], [3, 58.04], [6, 70], [8, 88]], blink: { answer: [[0, 'right'], [1.5, null]] }
  },
  actors: [
    { kind: 'bus', color: 0xc45ab3, path: [[1.9, 50], [1.6, 34], [0.55, 18], [0.3, 6], [-3, -1.3], [-14, -1.75], [-150, -1.75]],
      intro: [[0, 0], [3.5, 18], [7, 30]], answer: [[0, 30], [3, 34], [6, 44], [8, 58]], blink: 'left' }
  ]
});
