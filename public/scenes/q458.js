// Question 458: equal roads: the cyclist is a driver and comes from our right, so we give way (Rule 103).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, buildings: false, sidewalks: false, lamps: false, seed: 458 },
  duration: 7, answerDuration: 9,
  me: { path: [[1.5, 55], [1.5, -300]], intro: [[0, 0], [3.5, 22], [7, 37]], answer: [[0, 37], [2, 45], [5.5, 45.4], [7, 53], [9, 70]] },
  actors: [{ kind: 'bicycle', path: [[60, -1.75], [-60, -1.75]], intro: [[0, 30], [7, 51.5]], answer: [[0, 51.5], [5.5, 70], [9, 82]] }]
});
