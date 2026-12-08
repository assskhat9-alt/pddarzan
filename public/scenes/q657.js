// Question 657: after the green motorway direction sign towing a motor vehicle is allowed (exam answer).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'median', 'up', 'up'], laneW: 3.75, seed: 657 },
  duration: 7, answerDuration: 7,
  gantries: [{ z: -6, x0: 0, x1: 11, items: [{ x: 5.6, code: 'dir.green', size: 3.0 }] }],
  me: { path: [[5.6, 100], [5.6, -900]], intro: [[0, 0], [7, 91.4]], answer: [[0, 91.4], [7, 180]] },
  actors: [{ kind: 'truck', color: 0xf4f4f4, cab: 0x55606c, lights: true, path: [[-5.6, -400], [-5.6, 400]], intro: [[0, 320], [7, 380]], answer: [[0, 380], [7, 480]] }],
  labels: [{ text: 'сүйреуге рұқсат', pos: [3, 3.0, -45], from: 0.4, size: 1.6 }]
});
