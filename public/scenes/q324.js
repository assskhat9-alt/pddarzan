// Question 324: the grass median divides the road into two carriageways.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'median', 'up', 'up'], laneW: 3.75, city: true, seed: 324 },
  duration: 7, answerDuration: 7,
  me: { path: [[3.75, 110], [3.75, -900]], intro: [[0, 0], [7, 90]], answer: [[0, 90], [7, 180]] },
  labels: [{ text: '1', pos: [-5.6, 2.6, -30], from: 0.3, size: 2.2 }, { text: '2', pos: [5.6, 2.6, -30], from: 0.3, size: 2.2 }]
});
