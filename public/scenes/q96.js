// Question 96: the place is more than 50 m before the level crossing — stopping to pick up a passenger is
// allowed (only stopping on the crossing itself and parking within 50 m are banned). Answer clip: we stop.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', railway: -130, seed: 96 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '1.1', x: 4.6, z: -6, size: 0.9 }, { code: '1.4', arg: '3', x: 4.6, z: -7.5, size: 1.0, y: -1.3 }],
  peds: [{ x: 5.4, z: -27, rotY: 0.4, look: { top: 0x111111, bottom: 0x2b2b30 } }],
  me: {
    path: [[1.4, 70], [1.4, 8], [3.5, -10], [3.9, -18], [3.9, -24]],
    intro: [[0, 0], [7, 58]], answer: [[0, 58], [2.5, 72], [4.5, 76.5], [8, 76.6]],
    blink: { intro: [[4.5, 'right']], answer: [[0, 'right'], [5, null]] }
  },
  badges: [{ ok: true, pos: [4.2, 2.8, -26], from: 4.6, size: 1.1 }]
});
