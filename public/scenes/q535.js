// Question 535: we may continue only in a vehicle smaller than the value on the sign.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 535 },
  duration: 7, answerDuration: 8,
  signs: [{ code: 'limit', arg: '2,7 м', x: 4.8, z: -5.5, size: 1.4 }],
  me: { path: [[1.5, 55], [1.5, -300]], intro: [[0, 0], [3.5, 28], [7, 46.8]], answer: [[0, 46.8], [3, 60], [8, 96]] },
  labels: [{ text: 'ені 2,7 м-ден аз болса', pos: [1.5, 3.4, -10], from: 0.4, size: 0.9 }],
  badges: [{ ok: true, pos: [1.5, 2.4, -10], from: 0.4, to: 5, size: 1.1 }]
});
