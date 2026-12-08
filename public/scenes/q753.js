// Question 753: behind a motorcycle without a sidecar we keep a larger distance: it can brake hard or fall.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', seed: 753 },
  duration: 7, answerDuration: 7,
  signs: [],
  me: { path: [[1.6, 90], [1.6, -900]], intro: [[0, 0], [7, 70]], answer: [[0, 70], [7, 125]] },
  actors: [{ kind: 'moto', color: 0x6a040f, path: [[1.6, 76], [1.6, -900]], intro: [[0, 0], [7, 70]], answer: [[0, 70], [7, 150]] }],
  labels: [{ text: 'дистанцияны арттыр', pos: [1.6, 3.0, -40], from: 0.3, size: 1.4 }]
});
