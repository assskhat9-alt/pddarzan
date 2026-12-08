// Question 491: sign 4.1.1 allows only straight on — turning left into the yard is prohibited, residents get no exception.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, cross: { lanes: 1, laneW: 3.0, center: 'none' }, seed: 491 },
  duration: 6, answerDuration: 8,
  view: { look: [0, 0, 3], offset: [4, 14, 20], fov: 48 },
  signs: [{ code: '4.1.1', x: 4.8, z: 5, size: 1.6 }],
  arrows: [{ path: [[1.6, 8], [1.2, 3], [-2, 0], [-7, -1.4], [-11, -1.5]], color: 'blue' }],
  actors: [{ kind: 'car', color: 0xf4f4f4, path: [[1.6, 11], [1.6, -300]], intro: [[0, 0]], answer: [[0, 0], [2, 0.5], [8, 40]], blink: { intro: 'left', answer: [[0, 'left'], [1.5, null]] } }],
  badges: [{ ok: false, pos: [-8, 2.4, -1.5], from: 0.3, size: 1.3 }]
});
