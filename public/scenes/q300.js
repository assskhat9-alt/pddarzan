// Question 300: overtaking is banned on the crossing and within 100 m before it — we may start overtaking the tractor only after the crossing.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', railway: -30, seed: 300 },
  duration: 7, answerDuration: 10,
  signs: [{ code: '1.3.1', x: 5.4, z: -15, size: 1.4 }],
  props: [{ type: 'crossing', z: -30 }],
  me: { path: [[1.4, 64], [1.4, -46], [-1.7, -60], [-1.7, -96], [1.4, -112], [1.4, -500]], intro: [[0, 0], [7, 67.8]], answer: [[0, 67.8], [4, 80], [6.5, 114], [8, 150], [10, 196]], blink: { intro: [[4, 'left']], answer: [[0, null], [3, 'left'], [6, 'right'], [8.5, null]] } },
  actors: [{ kind: 'tractor', color: 0xc0281e, path: [[1.7, -5], [1.7, -500]], intro: [[0, 0], [7, 12]], answer: [[0, 12], [10, 76]] }],
  labels: [{ text: 'өткелден кейін', pos: [0, 3.2, -52], from: 0.4, to: 4.5, size: 1.5 }]
});
