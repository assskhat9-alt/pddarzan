// Question 115: the "Steep descent" sign does not forbid overtaking; we may pull out to overtake the bus
// only after making sure the oncoming lane is clear (Rule 77). Answer clip: check, then overtake.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 115 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '1.14', x: 4.6, z: 22 }],
  me: {
    path: [[1.4, 90], [1.4, 34], [-1.6, 19], [-1.6, -21], [1.4, -41], [1.4, -400]],
    intro: [[0, 0], [7, 58.4]], answer: [[0, 58.4], [4, 62.3], [5.5, 74], [7.5, 102], [9, 126]],
    blink: { intro: [[5, 'left']], answer: [[0, 'left'], [5.2, null], [7.2, 'right'], [8.8, null]] }
  },
  actors: [
    { kind: 'bus', color: 0xc45ab3, path: [[1.8, 66], [1.8, -400]], intro: [[0, 0], [7, 42]], answer: [[0, 42], [9, 80]] },
    { kind: 'car', color: 0x34495e, lights: true, path: [[-1.8, -300], [-1.8, 300]], intro: [[0, 180], [7, 255]], answer: [[0, 255], [2, 300], [4, 350], [9, 460]] }
  ]
});
