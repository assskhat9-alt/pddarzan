// Question 575: stopping here is required by traffic control or the road situation — it is not a "forced stop" (Rule 1).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 4.0, center: 'dashed', city: true, seed: 575 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '3.27', x: 5.4, z: -2, size: 1.2 }],
  props: [{ type: 'officer', x: 1.0, z: -12, rotY: 0.3, pose: 'forward' }],
  me: { path: [[1.9, 70], [1.9, 14], [2.8, 0], [2.8, -10], [2.8, -14]], intro: [[0, 0], [7, 63.6]], answer: [[0, 63.6], [3, 70], [5, 75], [8, 75.1]] },
  labels: [{ text: 'мәжбүрлі тоқтау емес', pos: [1.5, 3.4, -6], from: 0.4, size: 1.0 }],
  badges: [{ ok: false, pos: [1.5, 2.4, -6], from: 3, size: 1.1 }]
});
