// Question 456: outside a junction, where tram tracks cross the road, the tram has priority over trackless vehicles (Rule 125).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, crossTram: true, seed: 456 },
  duration: 7, answerDuration: 11,
  signs: [{ code: '2.1', x: 4.6, z: 8, size: 1.0 }],
  me: { path: [[1.6, 55], [1.6, -300]], intro: [[0, 0], [3.5, 20], [7, 38.6]], answer: [[0, 38.6], [2, 43], [6.5, 44], [8.5, 54], [11, 76]] },
  actors: [{ kind: 'tram', color: 0xf4f4f4, path: [[-200, 1.55], [200, 1.55]], intro: [[0, 150], [7, 182]], answer: [[0, 182], [4, 208], [11, 276]] }]
});
