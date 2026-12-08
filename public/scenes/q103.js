// Question 103: red light. With a "Stop line" sign (5.33) we stop before that sign, not at the traffic light
// (Rule 36). Answer clip: we stop at the sign.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 103 },
  duration: 7, answerDuration: 7,
  signs: [{ code: 'text', arg: 'СТОП', x: 4.6, z: 14, size: 0.9 }],
  lights: [{ x: 4.8, z: 6.1, intro: 'red' }, { x: -4.8, z: -6, intro: 'red' }, { x: 6.1, z: -4.8, rotY: Math.PI / 2, intro: 'green' }],
  peds: [{ x: -6, z: 10, rotY: 2.4, walk: [0.2, -0.9], look: { top: 0xffffff } }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 24], [7, 36]], answer: [[0, 36], [2.4, 43.2], [7, 43.3]] },
  actors: [{ kind: 'car', color: 0x2a9d8f, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 80], [7, 140]], answer: [[0, 140], [7, 210]] }]
});
