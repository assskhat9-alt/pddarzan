// Question 299: no lane signs: with the lanes occupied we may drive on the same-direction tram tracks (level, on the left) (Rule 65).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 1, laneW: 3.5, center: 'dashed' }, zebra: false, stopLines: false, tram: true, seed: 299 },
  duration: 7, answerDuration: 8,
  arrows: [{ path: [[5.25, 34], [4.8, 27], [2.0, 20], [1.6, 14], [1.6, 8]], color: 'yellow' }],
  me: { path: [[5.25, 90], [5.25, 34], [1.7, 22], [1.7, -400]], intro: [[0, 0], [7, 48]], answer: [[0, 48], [3, 56], [8, 92]], blink: { intro: [[4, 'left']], answer: [[0, 'left'], [4, null]] } },
  actors: [
    { kind: 'hatch', color: 0xd62828, path: [[5.25, 22], [5.25, -400]], intro: [[0, 0]], answer: [[0, 0], [3, 1], [8, 40]] },
    { kind: 'car', color: 0x15181d, path: [[8.7, 18], [8.7, -400]], intro: [[0, 0]], answer: [[0, 0]] }
  ],
  badges: [{ ok: true, pos: [1.7, 2.8, 12], from: 0.3, to: 4, size: 1.1 }]
});
