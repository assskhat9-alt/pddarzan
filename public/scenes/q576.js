// Question 576: stopping here is required by traffic control or the road situation — it is not a "forced stop" (Rule 1).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 576 },
  duration: 7, answerDuration: 8,
  lights: [{ x: 4.9, z: 5.4, intro: 'red' }, { x: -4.9, z: -6, intro: 'red' }],
  me: { path: [[1.6, 60], [1.6, -300]], intro: [[0, 0], [3.5, 28], [7, 45]], answer: [[0, 45], [2.5, 50.8], [8, 51]] },
  labels: [{ text: 'мәжбүрлі тоқтау емес', pos: [1.5, 3.4, -6], from: 0.4, size: 1.0 }],
  badges: [{ ok: false, pos: [1.5, 2.4, -6], from: 3, size: 1.1 }]
});
