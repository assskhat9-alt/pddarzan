// Question 57: we stop at a red light. A forced stop is one caused by a breakdown, dangerous load, the
// condition of the driver/passenger or an obstacle (Rule 1(48)) — stopping at a red signal is not one.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 57 },
  duration: 7, answerDuration: 8,
  lights: [
    { x: 4.8, z: 6.1, intro: [[0, 'green'], [3, 'yellow'], [5, 'red']], answer: 'red' },
    { x: -4.8, z: -6, intro: [[0, 'green'], [3, 'yellow'], [5, 'red']], answer: 'red' },
    { x: 6.1, z: -4.8, rotY: Math.PI / 2, intro: [[0, 'red'], [5, 'redyellow'], [6, 'green']], answer: 'green' }
  ],
  peds: [{ x: 6.5, z: 9, rotY: Math.PI, look: { top: 0x264653 } }, { x: 7.2, z: 9.4, rotY: Math.PI, look: { top: 0xe9c46a, h: 1.6 } }],
  me: { path: [[1.4, 70], [1.4, -300]], intro: [[0, 0], [3.5, 34], [7, 52]], answer: [[0, 52], [2, 56.4], [8, 56.5]] },
  actors: [
    { kind: 'moto', color: 0xc1121f, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 90], [5, 135], [6, 138.5], [7, 141]], answer: [[0, 141], [8, 240]] }
  ]
});
