// Question 241: a blue name sign (5.24) does not introduce town rules — outside-town limits apply: 100 km/h for a car (Rule 74).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 241 },
  duration: 7, answerDuration: 7,
  signs: [{ code: 'text', arg: 'НҰРБҰЛАҚ', x: 5.4, z: -10, size: 1.5 }],
  me: { path: [[1.45, 110], [1.45, -900]], intro: [[0, 0], [7, 112]], answer: [[0, 112], [7, 215]] },
  labels: [{ text: '100 км/сағ', pos: [0, 3.0, -75], from: 0.3, size: 2.2 }]
});
