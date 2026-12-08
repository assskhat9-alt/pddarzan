// Question 132: the lane sign 5.8.2 over our lane allows only straight on from it → only straight.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 1, laneW: 3.5, center: 'dashed' }, seed: 132 },
  duration: 7, answerDuration: 8,
  gantries: [{ z: 13, x0: -0.5, x1: 9, items: [{ x: 1.75, code: '5.8.2', size: 1.3 }, { x: 5.25, code: '4.1.4', size: 1.1 }] }],
  lights: [{ x: 8.3, z: 10.1, intro: 'green' }, { x: -8.3, z: -6, intro: 'green' }],
  me: { path: [[1.4, 70], [1.4, -300]], intro: [[0, 0], [3.5, 26], [7, 46]], answer: [[0, 46], [3, 60], [8, 94]] },
  actors: [{ kind: 'car', color: 0xd62828, path: [[5.25, 58], [5.25, 16], [5.8, 10], [8, 6.5], [12, 5.25], [200, 5.25]],
    intro: [[0, 0], [3.5, 26], [7, 40]], answer: [[0, 40], [3, 52], [8, 84]], blink: 'right' }]
});
