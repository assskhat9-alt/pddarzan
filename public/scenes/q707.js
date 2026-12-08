// Question 707: turning right from the middle lane across the bus lane: allowed, but we give way to the route bus going straight in that lane (Rule 99).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 3, laneW: 3.5, center: 'double' }, cross: { lanes: 1, laneW: 3.5, center: 'dashed' }, zebra: false, seed: 707 },
  duration: 7, answerDuration: 8,
  signs: [{ code: 'buslane', x: 11.4, z: 34, size: 1.3 }],
  me: {
    path: [[5.25, 80], [5.25, 16], [6.2, 8], [9.5, 3.6], [14, 1.75], [150, 1.75]],
    intro: [[0, 0], [5, 52], [7, 62]], answer: [[0, 62], [3.2, 63.2], [8, 96]],
    blink: { intro: [[1, 'right']], answer: [[0, 'right'], [6, null]] }
  },
  actors: [{ kind: 'bus', color: 0xf4f4f4, path: [[8.75, 130], [8.75, -300]], intro: [[0, 0], [7, 116]], answer: [[0, 116], [3, 160], [8, 230]] }],
  badges: [{ ok: true, pos: [8.75, 4.2, -10], from: 0.5, to: 3, size: 1.1 }]
});
