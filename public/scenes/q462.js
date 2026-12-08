// Question 462: signal right in good time before stopping, so as not to mislead others (Rule 48).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 462 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '2.1', x: 4.7, z: 8, size: 1.0 }, { code: '3.1', x: 4.7, z: 6.6, size: 0.8, y: -1.2 }],
  peds: [{ x: -6.4, z: -8, rotY: 0, look: { top: 0xffffff } }],
  me: { path: [[1.5, 55], [1.5, -6], [3.0, -14], [3.1, -22], [3.1, -26]], intro: [[0, 0], [3.5, 22], [7, 38]], answer: [[0, 38], [4, 62], [6, 74], [9, 76]], blink: { answer: [[0, 'right'], [6.5, 'hazard']] } },
  badges: [{ ok: true, pos: [3.1, 2.8, -20], from: 5, size: 1.0 }]
});
