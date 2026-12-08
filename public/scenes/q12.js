// Question 12: sign 2.1 + plate 7.13 — the main road turns left and we follow it.
// The bus (straight ahead) is on a secondary road; the motorcycle comes from the left on the main road and yields to us → we give way to nobody.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', seed: 12 },
  duration: 7, answerDuration: 8,
  signs: [
    { code: '2.1', plates: ['7.13-left'], x: 4.6, z: 11.5 },
    { code: '2.4', x: -4.5, z: -14, rotY: Math.PI },
    { code: '2.4', x: 14, z: -4.5, rotY: Math.PI / 2 }
  ],
  me: {
    path: [[1.4, 55], [1.4, 14], [1.3, 6], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]],
    intro: [[0, 0], [3.5, 20], [7, 33]],
    answer: [[0, 33], [1.5, 39], [3.5, 51], [5.5, 64], [8, 90]],
    blink: 'left'
  },
  actors: [
    { kind: 'bus', color: 0x5d88c9, path: [[-1.75, -150], [-1.75, 150]],
      intro: [[0, 95], [4, 125], [7, 134]], answer: [[0, 134], [5.2, 134.2], [7, 141], [8, 149]] },
    { kind: 'moto', color: 0xb01818, path: [[-150, 1.75], [150, 1.75]],
      intro: [[0, 110], [4, 132], [7, 139]], answer: [[0, 139], [5.8, 139.2], [7.5, 142], [8, 144]] }
  ]
});
