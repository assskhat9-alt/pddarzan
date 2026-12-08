// Question 88: equal roads (sign 5.19 only says the road on the right is a dead end). The car comes from the
// right → we give way to it only; the truck with an orange beacon has no priority (Rule 43).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 88 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '5.19', x: 4.6, z: 10, size: 0.8 }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 28], [7, 46]], answer: [[0, 46], [2, 50.1], [3.6, 51.1], [5.2, 58.1], [9, 88.1]] },
  actors: [
    { kind: 'car', color: 0xc9ccd1, path: [[60, -1.75], [-150, -1.75]], intro: [[0, 10], [7, 49.1]], answer: [[0, 49.1], [2, 56], [4, 72], [9, 120]], blink: 'hazard' },
    { kind: 'dump', color: 0xe2671d, cab: 0xe2671d, beacon: 'orange', path: [[-1.75, -150], [-1.75, -14], [-1.4, -6], [-4, -1.2], [-12, -1.75], [-150, -1.75]],
      intro: [[0, 100], [7, 131]], answer: [[0, 131], [6, 132], [7.5, 138], [9, 150]], blink: 'right' }
  ]
});
