// Question 349: the median splits the road into two carriageways with two marked lanes each — four traffic lanes.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'median', 'up', 'up'], laneW: 3.5, city: true, seed: 349 },
  duration: 7, answerDuration: 7,
  me: { path: [[3.5, 110], [3.5, -900]], intro: [[0, 0], [7, 90]], answer: [[0, 90], [7, 180]] },
  labels: [{ text: '1', pos: [-7, 2.2, -18], from: 0.3, size: 1.6 }, { text: '2', pos: [-3.5, 2.2, -18], from: 0.6, size: 1.6 }, { text: '3', pos: [3.5, 2.2, -18], from: 0.9, size: 1.6 }, { text: '4', pos: [7, 2.2, -18], from: 1.2, size: 1.6 }]
});
