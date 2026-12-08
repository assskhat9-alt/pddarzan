// Question 681: blue name sign 5.24 does not bring town rules, no median: a bus with a group of children ≤ 70 км/сағ (Rule 74).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 681 },
  duration: 7, answerDuration: 7,
  signs: [{ code: 'text', arg: 'НҰРБҰЛАҚ', x: 5.4, z: -10, size: 1.5 }],
  me: { path: [[1.45, 110], [1.45, -900]], intro: [[0, 0], [7, 112]], answer: [[0, 112], [7, 200]] },
  labels: [{ text: 'балалар автобусы: ≤ 70 км/сағ', pos: [0, 3.0, -75], from: 0.3, size: 1.8 }]
});
