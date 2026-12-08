// Question 71: sign 2.1 without a plate — the main road goes straight through; we have priority in every
// direction. Answer clip: we drive straight across while the cars on the side roads wait.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, buildings: false, seed: 71 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '2.1', x: 4.6, z: 9 }, { code: '2.4', x: 9, z: -4.6, rotY: Math.PI / 2 }, { code: '2.4', x: -9, z: 4.6, rotY: -Math.PI / 2 }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 24], [7, 42.6]], answer: [[0, 42.6], [3, 58], [7, 92]] },
  actors: [
    { kind: 'car', color: 0x2f6fd8, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 120], [7, 140]], answer: [[0, 140]] },
    { kind: 'suv', color: 0x8d99ae, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 118], [7, 141]], answer: [[0, 141]] }
  ]
});
