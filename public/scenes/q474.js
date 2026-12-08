// Question 474: on a motorway a car towing a trailer may drive at up to 90 km/h (exam answer; Rule 74).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'median', 'up', 'up'], laneW: 3.75, seed: 474 },
  duration: 7, answerDuration: 7,
  gantries: [{ z: -12, x0: 0, x1: 11, items: [{ x: 5.6, code: '5.1', size: 2.8 }] }],
  me: { path: [[5.6, 100], [5.6, -900]], intro: [[0, 0], [7, 97.6]], answer: [[0, 97.6], [7, 180]] },
  actors: [{ kind: 'truck', color: 0xf4f4f4, cab: 0x55606c, lights: true, path: [[-5.6, -400], [-5.6, 400]], intro: [[0, 340], [7, 390]], answer: [[0, 390], [7, 490]] }],
  labels: [{ text: 'тіркемемен: ≤ 90 км/сағ', pos: [3, 3.2, -45], from: 0.4, size: 1.7 }]
});
