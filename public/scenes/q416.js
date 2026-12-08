// Question 416: a double solid line splits the carriageway into two directions with two marked lanes each — four lanes.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'up', 'up'], laneW: 3.5, center: 'double', city: true, seed: 416 },
  duration: 7, answerDuration: 7,
  me: { path: [[1.75, 110], [1.75, -900]], intro: [[0, 0], [7, 90]], answer: [[0, 90], [7, 180]] },
  labels: [{ text: '1', pos: [-5.25, 2.2, -18], from: 0.3, size: 1.6 }, { text: '2', pos: [-1.75, 2.2, -18], from: 0.6, size: 1.6 }, { text: '3', pos: [1.75, 2.2, -18], from: 0.9, size: 1.6 }, { text: '4', pos: [5.25, 2.2, -18], from: 1.2, size: 1.6 }]
});
