// Question 280: the officer faces us with the right arm stretched forward — from his chest side only a right turn is allowed (Rule 33).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 280 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'officer', x: -0.4, z: 0.2, rotY: Math.PI - 0.6, pose: 'forward' }],
  peds: [{ x: -7, z: 8, rotY: 0, look: { top: 0xffffff } }],
  arrows: [{ path: [[1.6, 13], [1.9, 7], [4.4, 3], [9, 1.7], [13, 1.7]], color: 'green' }],
  me: { path: [[1.5, 55], [1.5, 12], [1.9, 7], [4.5, 3], [9, 1.6], [30, 1.5], [200, 1.5]], intro: [[0, 0], [3.5, 22], [7, 36]], answer: [[0, 36], [3, 48], [5, 60], [8, 80]], blink: 'right' },
  badges: [{ ok: true, pos: [13, 2.4, 1.6], from: 0.4, to: 4, size: 1.0 }]
});
