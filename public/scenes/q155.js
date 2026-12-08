// Question 155: main signal red, the green arrow allows only a LEFT turn. Turning right we must stop and wait
// for the permitting signal. Answer clip: we stop, the light turns green, then we turn right.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'junction', seed: 155 },
  duration: 7, answerDuration: 9,
  lights: [{ x: 4.8, z: 10.1, arrow: true, intro: 'red', arrowIntro: true, answer: [[0, 'red'], [5, 'redyellow'], [6, 'green']], arrowAnswer: [[0, true], [5, false]] }],
  me: { path: [[1.4, 50], [1.4, 15], [1.9, 9], [4.5, 4.5], [9, 1.6], [30, 1.4], [200, 1.4]], intro: [[0, 0], [3.5, 20], [7, 30]], answer: [[0, 30], [2, 35.5], [6.2, 35.6], [7.5, 40], [9, 48]], blink: 'right' },
  actors: [{ kind: 'car', color: 0x1d3557, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 118], [7, 136.5]], answer: [[0, 136.5], [2, 137.4], [8, 137.5]] }]
});
