// Question 677: speed limit on this stretch: шағын автобус: ≤ 80 км/сағ (Rule 74).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'median', 'up', 'up'], laneW: 3.75, seed: 677 },
  duration: 7, answerDuration: 7,
  gantries: [{ z: -6, x0: 0, x1: 11, items: [{ x: 7.6, code: 'dir.blue', size: 3.0 }, { x: 3.4, code: '3.24', arg: '80', size: 2.0 }] }],
  me: { path: [[5.6, 100], [5.6, -900]], intro: [[0, 0], [7, 91.4]], answer: [[0, 91.4], [7, 180]] },
  actors: [{ kind: 'truck', color: 0x2a9d8f, lights: true, path: [[-5.6, -400], [-5.6, 400]], intro: [[0, 320], [7, 380]], answer: [[0, 380], [7, 480]] }],
  labels: [{ text: 'шағын автобус: ≤ 80 км/сағ', pos: [3, 3.0, -45], from: 0.4, size: 1.6 }]
});
