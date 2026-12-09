// Question 19: sign 5.8.1 over the road — the left lane is for left turns / U-turns, the others straight.
// We are in the middle lane → only straight on.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 3, laneW: 3.5, center: 'double' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, seed: 19 },
  duration: 7, answerDuration: 8,
  gantries: [{ z: 22, x0: -0.6, x1: 12, items: [{ x: 5.25, code: '5.8.1', size: 3.0 }] }],
  lights: [{ x: 11.8, z: 14.6, intro: 'green' }, { x: -11.8, z: -9, intro: 'green' }],
  me: { path: [[4.9, 80], [4.9, -400]], intro: [[0, 0], [7, 43.4]], answer: [[0, 43.4], [8, 115]] },
  actors: [
    { kind: 'car', color: 0xd62828, path: [[8.75, 70], [8.75, -400]], intro: [[0, 0], [7, 66]], answer: [[0, 66], [8, 150]] },
    // as in the picture: the yellow car comes towards us in the oncoming lane; our left lane stays empty
    { kind: 'car', color: 0xf4d35e, path: [[-5.25, -300], [-5.25, 300]], intro: [[0, 258], [7, 318]], answer: [[0, 318], [8, 390]] }
  ]
});
