// Question 457: following the main road that turns left is still a left turn — the left indicator is required.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, crossTram: false, seed: 457 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '2.1', plates: ['7.13-left'], x: 4.6, z: 8, size: 1.0 }],
  me: { path: [[1.4, 55], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]], intro: [[0, 0], [3.5, 22], [7, 37.8]], answer: [[0, 37.8], [2, 43], [4, 54], [8, 82]], blink: 'left' },
  labels: [{ text: 'сол жақ бұрылыс белгісі', pos: [-2, 3.4, -2], from: 0.4, size: 0.9 }],
  badges: [{ ok: true, pos: [-9, 2.4, -1.6], from: 1.5, to: 5, size: 1.0 }]
});
