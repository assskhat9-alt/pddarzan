// Question 520: sign 3.24 "80" replaces the town limit — a light truck may drive up to 80 km/h.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'up', 'up'], laneW: 3.6, center: 'double', city: true, seed: 520 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.24', arg: '80', x: 9.0, z: -4, size: 1.5 }],
  me: { path: [[5.4, 100], [5.4, -900]], intro: [[0, 0], [7, 95.8]], answer: [[0, 95.8], [7, 170]] },
  actors: [{ kind: 'truck', color: 0xf4f4f4, cab: 0x2e8b57, lights: true, path: [[-5.4, -300], [-5.4, 300]], intro: [[0, 190], [7, 276]], answer: [[0, 276], [7, 376]] }],
  labels: [{ text: '≤ 80 км/сағ', pos: [1.8, 3.2, -45], from: 0.4, size: 1.7 }]
});
