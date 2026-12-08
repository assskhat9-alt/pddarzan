// Question 488: sign 2.4: we are on the secondary road and give way to both vehicles on the crossing road.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 488 },
  duration: 7, answerDuration: 10,
  signs: [{ code: '2.4', x: 4.6, z: 6, size: 1.1 }],
  props: [{ type: 'roadworks', x0: -3.6, x1: 3.6, z: -9, len: 0 }],
  me: { path: [[1.4, 55], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]], intro: [[0, 0], [3.5, 22], [7, 40.6]], answer: [[0, 40.6], [1.5, 42.45], [6.5, 43.12], [8, 48], [10, 62]], blink: 'left' },
  actors: [
    { kind: 'bus', color: 0x2f8fd8, lights: true, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 100], [7, 140.4]], answer: [[0, 140.4], [4, 165], [10, 230]] },
    { kind: 'taxi', color: 0xf2c230, lights: true, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 140]], answer: [[0, 140], [3, 160], [10, 225]] }
  ]
});
