// Question 279: (view from above) in a strong crosswind we slow down, move towards the middle of the road and correct smoothly with both hands.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 4.0, center: 'dashed', seed: 279 },
  duration: 6, answerDuration: 8,
  view: { follow: 0, offset: [-5, 7.5, 13], fov: 46 },
  signs: [{ code: '3.24', arg: '90', x: 5.6, z: -34, size: 1.2 }],
  actors: [{ kind: 'car', color: 0xd62828, path: [[2.6, 60], [2.6, -20], [1.2, -44], [1.2, -900]], intro: [[0, 0], [6, 80]], answer: [[0, 80], [3, 106], [8, 138]] }],
  labels: [{ text: 'жылдамдықты азайту', actor: 0, h: 2.8, from: 0.5, size: 1.2 }]
});
