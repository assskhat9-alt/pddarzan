// Question 403: the main signal is red and the arrow allows only a right turn, which may start only from the right lane — from our lane we may not move at all.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 1, laneW: 3.5, center: 'dashed' }, zebra: false, seed: 403 },
  duration: 7, answerDuration: 7,
  props: [{ type: 'lanearrow', x: 1.75, z: 13, dirs: 'SR' }, { type: 'lanearrow', x: 5.25, z: 13, dirs: 'R' }],
  lights: [{ x: 8.4, z: 6.2, arrow: true, intro: 'red', arrowIntro: true, answer: 'red', arrowAnswer: true }, { x: -8.4, z: -6, intro: 'red' }],
  me: { path: [[1.75, 60], [1.75, -300]], intro: [[0, 0], [3.5, 30], [7, 48]], answer: [[0, 48], [2, 51], [7, 51.1]] },
  badges: [{ ok: false, pos: [1.75, 2.8, -6], from: 0.6, to: 6, size: 1.2 }]
});
