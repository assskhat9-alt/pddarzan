// Question 16: sign 3.24 "70" in town — up to 70 km/h is allowed in its zone. Answer clip: we speed up to 70.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], city: true, seed: 16 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '3.24', arg: '70', x: 9, z: -12, size: 0.8 }],
  me: { path: [[5.05, 90], [5.05, -900]], intro: [[0, 0], [7, 97]], answer: [[0, 97], [2, 128], [4, 164], [6, 203], [8, 242]] },
  actors: [
    { kind: 'car', color: 0x2a6fdb, path: [[1.8, 60], [1.8, -900]], intro: [[0, 0], [7, 112]], answer: [[0, 112], [8, 245]] },
    { kind: 'car', color: 0xe9c46a, path: [[-1.8, -300], [-1.8, 300]], intro: [[0, 0], [7, 110]], answer: [[0, 110], [8, 236]] },
    { kind: 'suv', color: 0xd8d8d8, path: [[-5.4, -200], [-5.4, 300]], intro: [[0, 0], [7, 98]], answer: [[0, 98], [8, 210]] }
  ]
});
