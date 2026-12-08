// Question 159: turning right onto a road with two lanes in that direction, both trajectories keep us on the
// right side, so both are allowed (Rule 53). Answer clip: ✓ over both lanes, we turn into the nearest one.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 1, laneW: 3.5, center: 'dashed' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, zebra: false, seed: 159 },
  duration: 7, answerDuration: 8,
  arrows: [{ path: [[1.6, 13.5], [1.9, 7], [4, 2.6], [8, 1.9], [13, 1.75]], label: 'A', labelAt: [14.2, 1.75] }, { path: [[1.6, 13.5], [2.3, 9], [5, 6.6], [8.5, 5.4], [13, 5.25]], label: 'B', labelAt: [14.2, 5.6] }],
  me: {
    path: [[1.4, 60], [1.4, 11], [1.9, 9], [4.0, 6.4], [7, 5.4], [12, 5.0], [200, 5.0]],
    intro: [[0, 0], [3.5, 26], [7, 44]], answer: [[0, 44], [3, 54], [6, 68], [8, 82]], blink: 'right'
  },
  badges: [{ ok: true, pos: [16, 1.8, 5.25], from: 0.3, to: 3.5, size: 1.0 }, { ok: true, pos: [16, 1.8, 1.75], from: 0.3, to: 3.5, size: 1.0 }]
});
