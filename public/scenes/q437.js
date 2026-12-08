// Question 437: the main road turns left, towards the tram; going straight we leave it, so we give way only to the tram.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, crossTram: true, seed: 437 },
  duration: 7, answerDuration: 11,
  signs: [{ code: '2.1', plates: ['7.13-left'], x: 4.6, z: 8, size: 0.9 }],
  me: { path: [[1.6, 55], [1.6, -300]], intro: [[0, 0], [3.5, 20], [7, 38.4]], answer: [[0, 38.4], [2, 43], [6.5, 44], [8.5, 54], [11, 76]] },
  actors: [
    { kind: 'tram', color: 0xc0392b, path: [[-200, 1.55], [200, 1.55]], intro: [[0, 150], [7, 182]], answer: [[0, 182], [4, 208], [11, 276]] },
    { kind: 'truck', color: 0x2f6fd8, cab: 0xf4f4f4, lights: true, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 140]], answer: [[0, 140], [9, 140.4], [11, 150]] }
  ]
});
