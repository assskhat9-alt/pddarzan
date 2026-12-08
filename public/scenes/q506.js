// Question 506: the main signal is red and no arrow section is lit — movement is forbidden in every direction.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, zebra: false, seed: 506 },
  duration: 7, answerDuration: 8,
  gantries: [{ z: 3, x0: -3, x1: 8, items: [] }],
  lights: [{ x: 1.75, z: 3.2, y: 2.9, poleH: 0.2, scale: 1.5, intro: 'red', arrow: true, mirror: true, arrowIntro: false, answer: 'red', arrowAnswer: false }],
  me: { path: [[1.75, 62], [1.75, -300]], intro: [[0, 0], [3.5, 24], [7, 36]], answer: [[0, 36], [3, 49.5], [8, 49.6]] },
  actors: [{ kind: 'van', color: 0xf4f4f4, path: [[5.25, -12], [5.25, -300]], intro: [[0, 0]], answer: [[0, 0], [8, 30]] }],
  badges: [{ ok: false, pos: [1.75, 2.8, -6], from: 0.6, to: 7, size: 1.2 }]
});
