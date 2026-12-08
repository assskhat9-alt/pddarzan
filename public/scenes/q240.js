// Question 240: the lunar-white flashing lamp permits passage, but we must still make sure no train is approaching (Rules 31, 114).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', railway: -30, seed: 240 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '1.3.1', x: 5.6, z: -22.5, size: 1.0 }],
  props: [{ type: 'crossing', z: -30, white: true }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [7, 74.6]], answer: [[0, 74.6], [2.5, 77.15], [4, 77.58], [5, 78], [8, 112]] },
  badges: [{ ok: true, pos: [1.4, 3.0, -34], from: 3.8, to: 6.5, size: 1.1 }]
});
