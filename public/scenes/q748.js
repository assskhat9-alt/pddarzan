// Question 748: behind a motorcycle we keep a larger distance: it can brake hard or fall.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', seed: 748 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.20', x: 5.2, z: -14, size: 1.3 }],
  me: { path: [[1.6, 90], [1.6, -900]], intro: [[0, 0], [7, 91.8]], answer: [[0, 91.8], [7, 125]] },
  actors: [{ kind: 'moto', color: 0x1d1f24, path: [[1.6, 76], [1.6, -900]], intro: [[0, 0], [7, 70]], answer: [[0, 70], [7, 150]] }],
  labels: [{ text: 'дистанцияны арттыр', pos: [1.6, 3.0, -40], from: 0.3, size: 1.4 }]
});
