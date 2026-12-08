// Question 97: the marked place is closer than 50 m to the level crossing — parking there is banned
// (Rule 88(4)). Answer clip: ✕ over the place, we drive on to the crossing instead of parking.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', railway: -62, seed: 97 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '1.1', x: 4.6, z: -6, size: 0.9 }, { code: '1.4', arg: '1', x: 4.6, z: -7.5, size: 1.0, y: -1.3 }],
  me: { path: [[1.4, 70], [1.4, -400]], intro: [[0, 0], [7, 69.2]], answer: [[0, 69.2], [3, 74], [5, 82], [8, 102]], blink: { intro: [[4.5, 'right']], answer: [[0, 'right'], [1, null]] } },
  badges: [{ ok: false, pos: [4.2, 1.8, -28], from: 0.4, to: 4, size: 1.2 }]
});
