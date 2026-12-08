// Question 675: speed limit on this stretch: шағын автобус: ≤ 90 км/сағ (Rule 74).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 675 },
  duration: 7, answerDuration: 7,
  signs: [{ code: 'text', arg: 'НҰРБҰЛАҚ', x: 5.8, z: -4, size: 1.6 }],
  me: { path: [[1.45, 100], [1.45, -900]], intro: [[0, 0], [7, 96.2]], answer: [[0, 96.2], [7, 180]] },
  actors: [{ kind: 'truck', color: 0x2a9d8f, lights: true, path: [[-1.8, -400], [-1.8, 400]], intro: [[0, 320], [7, 380]], answer: [[0, 380], [7, 480]] }],
  labels: [{ text: 'шағын автобус: ≤ 90 км/сағ', pos: [0, 3.0, -45], from: 0.4, size: 1.6 }]
});
