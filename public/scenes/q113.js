// Question 113 (view from above): the red car moves into the neighbouring lane keeping its direction —
// that is a lane change (Rule 1(41)), not overtaking, passing or going round.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, seed: 113 },
  duration: 6, answerDuration: 7,
  view: { follow: 0, offset: [-5, 7.5, 12], fov: 46 },
  actors: [
    { kind: 'car', color: 0xd62828, path: [[5.25, 80], [5.25, 30], [1.75, 8], [1.75, -900]],
      intro: [[0, 0], [6, 42]], answer: [[0, 42], [3, 64], [7, 96]], blink: { intro: [[2, 'left']], answer: [[0, 'left'], [2.5, null]] } },
    { kind: 'van', color: 0xf4f4f4, path: [[5.25, 60], [5.25, -900]], intro: [[0, 0], [6, 36]], answer: [[0, 36], [7, 78]] },
    { kind: 'car', color: 0xc9ccd1, lights: true, path: [[-1.75, -300], [-1.75, 300]], intro: [[0, 260], [6, 330]], answer: [[0, 330], [7, 410]] }
  ]
});
