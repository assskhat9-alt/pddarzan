// Question 405: the truck signals and turns left — we may wait for it to finish or pass it on the right (Rule 78): both are correct.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 1, laneW: 3.5, center: 'dashed' }, zebra: false, seed: 405 },
  duration: 7, answerDuration: 9,
  arrows: [{ path: [[1.75, 19], [3.4, 13], [5.25, 8], [5.25, -16]], color: 'green' }],
  me: { path: [[1.75, 60], [1.75, 22], [5.25, 11], [5.25, -300]], intro: [[0, 0], [3.5, 16], [7, 26]], answer: [[0, 26], [2.5, 31], [4.5, 48], [6.5, 68], [9, 94]], blink: { answer: [[0, 'right'], [3, null]] } },
  actors: [{ kind: 'semi', color: 0xf4f4f4, cab: 0xf4f4f4, path: [[1.75, 40], [1.75, 8], [1.2, 3], [-2, 0.2], [-12, -1.75], [-300, -1.75]], intro: [[0, 12], [3.5, 18], [7, 22]], answer: [[0, 22], [3, 36], [6, 52], [9, 74]], blink: 'left' }],
  badges: [{ ok: true, pos: [5.25, 2.8, -10], from: 0.3, to: 4, size: 1.1 }]
});
