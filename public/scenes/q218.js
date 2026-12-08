// Question 218: the officer's right arm points forward and we approach his left side — trackless vehicles may go in every direction; pedestrians cross only behind his back, so we do not yield to them when turning left (Rule 33).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 218 },
  duration: 7, answerDuration: 9,
  props: [{ type: 'officer', x: -1.4, z: 0.6, rotY: Math.PI / 2 + 0.5, pose: 'forward' }],
  peds: [{ x: -6.4, z: 9, rotY: 0, look: { top: 0xffffff } }],
  me: { path: [[1.4, 55], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]], intro: [[0, 0], [3.5, 24], [7, 42]], answer: [[0, 42], [1.5, 44], [5.5, 58], [9, 80]], blink: 'left' },
  badges: [{ ok: true, pos: [-9, 2.4, -1.6], from: 0.6, to: 4, size: 1.1 }]
});
