// Question 49: we go straight along the main road (sign 2.1) — overtaking at this junction is allowed
// (Rule 81(2) bans it only on a main road that changes direction or on a secondary road).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 49 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '2.1', x: 4.6, z: 22 }, { code: '2.4', x: -12, z: 4.6, rotY: -Math.PI / 2 }],
  me: {
    path: [[1.4, 90], [1.4, 40], [-1.6, 25], [-1.6, -15], [1.4, -35], [1.4, -400]],
    intro: [[0, 0], [7, 54.4]], answer: [[0, 54.4], [2, 74], [4, 102], [6, 130], [8, 158]],
    blink: { intro: [[5, 'left']], answer: [[0, 'left'], [1.2, null], [4.4, 'right'], [6.4, null]] }
  },
  actors: [
    { kind: 'dump', path: [[1.75, 60], [1.75, -400]], intro: [[0, 0], [7, 42]], answer: [[0, 42], [8, 90]] },
    { kind: 'bus', color: 0x3aa0e8, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 132]], answer: [[0, 132]] }
  ]
});
