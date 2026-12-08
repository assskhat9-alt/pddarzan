// Question 252: sign 3.24 "50" forbids driving faster than 50 km/h.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 252 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.24', arg: '50', x: 5.2, z: -4, size: 1.5 }],
  me: { path: [[1.45, 100], [1.45, -900]], intro: [[0, 0], [7, 95.8]], answer: [[0, 95.8], [3, 124], [7, 170]] },
  actors: [{ kind: 'car', color: 0x1d3f8f, lights: true, path: [[-1.8, -400], [-1.8, 400]], intro: [[0, 300], [7, 355]], answer: [[0, 355], [7, 460]] }],
  labels: [{ text: '≤ 50 км/сағ', pos: [0, 3.0, -45], from: 0.4, size: 1.8 }]
});
