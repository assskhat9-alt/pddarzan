// Question 263: overtaking is banned on a level crossing and within 100 m before it — the tractor is already in that zone (Rule 81(4)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', railway: -34, seed: 263 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '1.2', x: 5.8, z: -8, size: 1.1 }, { code: '1.3.1', x: 5.4, z: -14, size: 1.1 }],
  props: [{ type: 'crossing', z: -34, white: true }],
  me: { path: [[1.4, 64], [1.4, -400]], intro: [[0, 0], [7, 64.2]], answer: [[0, 64.2], [8, 84]], blink: { intro: [[3, 'left']], answer: [[0, 'left'], [1, null]] } },
  actors: [{ kind: 'tractor', color: 0xc0281e, path: [[1.7, 6], [1.7, -400]], intro: [[0, 0], [7, 14]], answer: [[0, 14], [8, 50]] }],
  badges: [{ ok: false, pos: [-1.5, 2.8, -6], from: 0.4, to: 6, size: 1.2 }]
});
