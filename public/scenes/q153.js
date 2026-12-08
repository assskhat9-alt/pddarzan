// Question 153: leaving a yard (adjacent territory) we are not turning at a junction, so after the right turn
// we may take either ordinary lane ("A" or "B"). Answer clip: ✓ over both lanes, we join the far one.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 1, laneW: 3.0, center: 'none' }, zebra: false, stopLines: false, seed: 153 },
  duration: 6, answerDuration: 8,
  arrows: [{ path: [[14, -1.4], [9, -2.6], [6.2, -6], [5.25, -12]], label: 'A', labelAt: [6.4, -13.5] }, { path: [[14, -1.4], [9, -2.8], [4.2, -5.5], [2.2, -9.5], [1.75, -14]], label: 'B', labelAt: [1.2, -15.5] }],
  me: {
    path: [[60, -1.3], [12, -1.3], [9.6, -2.4], [7.0, -5.5], [5.6, -10], [5.2, -16], [2.2, -32], [1.75, -45], [1.75, -300]],
    intro: [[0, 0], [3, 30], [6, 44]], answer: [[0, 44], [2, 51], [5, 66], [8, 92]], blink: { intro: [[1, 'right']], answer: [[0, 'right'], [3, null], [3.6, 'left'], [6, null]] }
  },
  actors: [{ kind: 'car', color: 0xe9c46a, path: [[1.75, 120], [1.75, -300]], intro: [[0, 0], [6, 60]], answer: [[0, 60], [3, 105], [8, 200]] }],
  badges: [{ ok: true, pos: [5.25, 2.0, -20], from: 0.3, to: 3, size: 0.9 }, { ok: true, pos: [1.75, 2.0, -24], from: 0.3, to: 3, size: 0.9 }]
});
