// Question 559: sign 4.7 sets a minimum speed (the town maximum of 60 km/h still applies unless another limit is set).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'up', 'up'], laneW: 3.6, center: 'double', city: true, seed: 559 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '4.7', arg: '50', x: 9.0, z: -4, size: 1.5 }],
  me: { path: [[1.8, 100], [1.8, -900]], intro: [[0, 0], [7, 93.6]], answer: [[0, 93.6], [7, 168]] },
  actors: [{ kind: 'car', color: 0xf4f4f4, path: [[5.4, 84], [5.4, -900]], intro: [[0, 0], [7, 92]], answer: [[0, 92], [7, 176]] }],
  labels: [{ text: '50–60 км/сағ', pos: [1.8, 3.2, -45], from: 0.4, size: 1.6 }]
});
