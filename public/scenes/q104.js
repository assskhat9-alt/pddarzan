// Question 104: sign 4.1.6 "Right or left". Signs allowing a left turn also allow a U-turn, so right, left
// or back are allowed. Answer clip: we turn right.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 104 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '4.1.6', x: 4.6, z: 9 }],
  peds: [{ x: -6, z: 9, rotY: 2.8, look: { top: 0x8338ec } }, { x: -6.8, z: 8.2, rotY: 2.8, look: { top: 0xfb5607, h: 1.6 } }],
  me: {
    path: [[1.4, 50], [1.4, 12], [1.9, 6], [4.5, 2.2], [9, 1.4], [30, 1.4], [200, 1.4]],
    intro: [[0, 0], [3.5, 22], [7, 34]], answer: [[0, 34], [2, 41], [4, 52], [8, 76]], blink: 'right'
  }
});
