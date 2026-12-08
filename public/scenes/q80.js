// Question 80: the "Steep climb" sign does not by itself forbid overtaking; here the road ahead is visible
// and clear, so overtaking the bus is allowed. Answer clip: we overtake.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 80 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '1.14', x: 6.2, z: 20 }],
  me: {
    path: [[1.4, 90], [1.4, 40], [-1.6, 25], [-1.6, -15], [1.4, -35], [1.4, -400]],
    intro: [[0, 0], [7, 54.4]], answer: [[0, 54.4], [2, 74], [4, 102], [6, 130], [8, 158]],
    blink: { intro: [[5, 'left']], answer: [[0, 'left'], [1.2, null], [4.4, 'right'], [6.4, null]] }
  },
  actors: [{ kind: 'bus', color: 0xc45ab3, path: [[1.8, 66], [1.8, -400]], intro: [[0, 0], [7, 42]], answer: [[0, 42], [8, 90]] }]
});
