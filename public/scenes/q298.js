// Question 298: sign 5.8.1 sets the lane directions — driving on the same-direction tram tracks is then prohibited (Rule 65).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 1, laneW: 3.5, center: 'dashed' }, zebra: false, stopLines: false, tram: true, seed: 298 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '5.8.1', x: 8.6, z: 14, size: 1.3 }],
  arrows: [{ path: [[5.25, 34], [4.8, 27], [2.0, 20], [1.6, 14], [1.6, 8]], color: 'yellow' }],
  me: { path: [[5.25, 90], [5.25, -400]], intro: [[0, 0], [7, 67.8]], answer: [[0, 67.8], [3, 69.71], [8, 74]], blink: { intro: [[4, 'left']], answer: [[0, 'left'], [1, null]] } },
  actors: [
    { kind: 'hatch', color: 0xd62828, path: [[5.25, 22], [5.25, -400]], intro: [[0, 0]], answer: [[0, 0], [3, 1], [8, 40]] },
    { kind: 'car', color: 0x15181d, path: [[8.7, 18], [8.7, -400]], intro: [[0, 0]], answer: [[0, 0]] }
  ],
  badges: [{ ok: false, pos: [1.7, 2.8, 12], from: 0.3, to: 4, size: 1.1 }]
});
