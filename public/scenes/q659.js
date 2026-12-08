// Question 659: sign 3.24 "70" with a trucks plate does not limit a passenger car — up to 100 km/h outside town.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 659 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.24', arg: '70', plates: ['7.4.truck'], x: 5.4, z: -4, size: 1.4 }],
  me: { path: [[1.45, 90], [1.45, -900]], intro: [[0, 0], [7, 83.2]], answer: [[0, 83.2], [7, 160]] },
  labels: [{ text: 'жеңіл автомобиль: ≤ 100 км/сағ', pos: [0, 3.0, -45], from: 0.4, size: 1.6 }]
});
