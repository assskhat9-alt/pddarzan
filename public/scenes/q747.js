// Question 747: an oncoming car is in our lane: we slow down, keep as far right as we can and stop if necessary.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', seed: 747 },
  duration: 7, answerDuration: 7,
  me: { path: [[1.6, 120], [1.6, 8], [3.3, -8], [3.4, -40]], intro: [[0, 0], [7, 110]], answer: [[0, 110], [3, 130], [5, 135], [7, 135.1]] },
  actors: [{ kind: 'car', color: 0xc9ccd1, lights: true, path: [[1.6, -300], [1.6, -30], [-1.8, -6], [-1.8, 300]], intro: [[0, 180], [7, 265]], answer: [[0, 265], [7, 345]] }],
  labels: [{ text: 'жылдамдықты азайтып, оңға', pos: [2, 3.0, -40], from: 0.3, to: 4, size: 1.3 }]
});
