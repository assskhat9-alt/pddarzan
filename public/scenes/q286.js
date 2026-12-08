// Question 286: after sign 3.26 the horn may only be used to prevent an accident.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 286 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.26', x: 5.2, z: -4, size: 1.5 }],
  me: { path: [[1.45, 90], [1.45, -900]], intro: [[0, 0], [7, 85.8]], answer: [[0, 85.8], [7, 150]] },
  labels: [{ text: 'сигнал — тек апатты болдырмау үшін', pos: [0, 3.0, -50], from: 0.4, size: 1.7 }]
});
