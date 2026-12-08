// Question 254: after sign 3.24 "90" a vehicle towing another may still go no faster than 50 km/h (Rule 75(2)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 254 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.24', arg: '90', x: 5.2, z: -4, size: 1.5 }],
  me: { path: [[1.45, 90], [1.45, -900]], intro: [[0, 0], [7, 85.8]], answer: [[0, 85.8], [7, 150]] },
  labels: [{ text: 'сүйреу: ≤ 50 км/сағ', pos: [0, 3.0, -45], from: 0.4, size: 1.8 }]
});
