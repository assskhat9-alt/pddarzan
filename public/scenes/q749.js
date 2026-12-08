// Question 749: behind a learner car we keep a larger distance and are ready to stop: the learner may brake unexpectedly.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', city: true, seed: 749 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '2.1', x: 4.8, z: -4, size: 1.4 }],
  me: { path: [[1.6, 90], [1.6, -900]], intro: [[0, 0], [7, 85.6]], answer: [[0, 85.6], [7, 125]] },
  actors: [{ kind: 'learner', color: 0x2b50c8, path: [[1.6, 76], [1.6, -900]], intro: [[0, 0], [7, 70]], answer: [[0, 70], [7, 150]] }],
  labels: [{ text: 'дистанцияны арттыр', pos: [1.6, 3.0, -40], from: 0.3, size: 1.4 }]
});
