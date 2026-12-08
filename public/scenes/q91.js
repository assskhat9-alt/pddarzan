// Question 91: the one-way road ends (5.6) and two-way traffic begins (1.19). A left turn is made from the
// leftmost lane. Answer clip: we turn left from the left lane.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 1, laneW: 3.5, center: 'dashed' }, seed: 91 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '5.6', x: 8.0, z: 12.5, size: 0.75 }, { code: '1.19', x: 8.0, z: 11, size: 0.85 }],
  me: {
    path: [[1.4, 60], [1.4, 14], [1.3, 6], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]],
    intro: [[0, 0], [3.5, 24], [7, 40]], answer: [[0, 40], [2, 47], [4, 58], [8, 84]], blink: 'left'
  },
  actors: [{ kind: 'car', color: 0xd62828, path: [[5.25, 40], [5.25, -300]], intro: [[0, 0], [7, 30]], answer: [[0, 30], [8, 80]] }]
});
