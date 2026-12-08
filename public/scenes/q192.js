// Question 192: red light — no direction is allowed; we stop at the stop line.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 192 },
  duration: 7, answerDuration: 7,
  lights: [{ x: 4.8, z: 6.6, intro: 'red' }, { x: -4.8, z: -6, intro: 'red' }, { x: 6.1, z: -4.8, rotY: Math.PI / 2, intro: 'green' }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 30], [7, 44]], answer: [[0, 44], [2.4, 51], [7, 51.1]] },
  actors: [{ kind: 'suv', color: 0xd9822b, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 80], [7, 142.8]], answer: [[0, 142.8], [7, 200]] }]
});
