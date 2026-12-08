// Question 574: stopping here is required by traffic control or the road situation — it is not a "forced stop" (Rule 1).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', seed: 574 },
  duration: 7, answerDuration: 8,
  peds: [{ x: -4.2, z: 6.5, rotY: -Math.PI / 2, walk: [0.5, 0], look: { top: 0x2b2d42 } }],
  me: { path: [[1.5, 55], [1.5, -300]], intro: [[0, 0], [3.5, 22], [7, 35]], answer: [[0, 35], [2.5, 42], [8, 42.1]] },
  labels: [{ text: 'мәжбүрлі тоқтау емес', pos: [1.5, 3.4, -6], from: 0.4, size: 1.0 }],
  badges: [{ ok: false, pos: [1.5, 2.4, -6], from: 3, size: 1.1 }]
});
