// Question 304: plate 7.2.1 means "No overtaking" applies for 700 m from the sign — we may overtake only after those 700 m.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 304 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '3.20', plates: [{ code: 'text', arg: '↑ 700 м ↑' }], x: 5.2, z: -4, size: 1.3 }],
  me: { path: [[1.45, 90], [1.45, -900]], intro: [[0, 0], [7, 83.6]], answer: [[0, 83.6], [8, 150]] },
  actors: [{ kind: 'van', color: 0xf4f4f4, path: [[1.75, -6], [1.75, -900]], intro: [[0, 0], [7, 40]], answer: [[0, 40], [8, 112]] }],
  labels: [{ text: '700 м өткен соң ғана', actor: 0, h: 4.0, from: 0.4, size: 1.4 }]
});
