// Question 531: sign 3.4 forbids trucks over 3.5 t.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 531 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '3.4', x: 4.8, z: -5.5, size: 1.4 }],
  me: { path: [[1.5, 55], [1.5, -300]], intro: [[0, 0], [3.5, 28], [7, 46.8]], answer: [[0, 46.8], [2.5, 52.8], [8, 53]] },
  labels: [{ text: '3,5 т-дан ауыр жүк көлігіне тыйым', pos: [1.5, 3.4, -10], from: 0.4, size: 0.9 }],
  badges: [{ ok: false, pos: [1.5, 2.4, -10], from: 0.4, to: 5, size: 1.1 }]
});
