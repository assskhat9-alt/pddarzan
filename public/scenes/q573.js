// Question 573: stopping here is required by traffic control or the road situation — it is not a "forced stop" (Rule 1).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', railway: -30, seed: 573 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'crossing', z: -30 }, { type: 'officer', x: -0.4, z: -24.5, rotY: Math.PI, pose: 'sides', flags: true }],
  me: { path: [[1.4, 56], [1.4, -300]], intro: [[0, 0], [7, 55]], answer: [[0, 55], [2.5, 71], [4, 72.4], [8, 72.5]] },
  labels: [{ text: 'мәжбүрлі тоқтау емес', pos: [1.5, 3.4, -6], from: 0.4, size: 1.0 }],
  badges: [{ ok: false, pos: [1.5, 2.4, -6], from: 3, size: 1.1 }]
});
