// Question 214: the main road turns right, towards the truck. Turning left we leave it; the truck is on the main road and on our right, so we give way (Rule 102).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 214 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '2.1', plates: ['7.13-right'], x: 4.6, z: 8, size: 0.9 }],
  peds: [{ x: 6.2, z: 10, rotY: 0, look: { top: 0xc1121f, bottom: 0xe0d4c3 } }, { x: -7, z: -7, rotY: 1.5, look: { top: 0x3a86ff } }],
  me: { path: [[1.4, 55], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]], intro: [[0, 0], [3.5, 22], [7, 38]], answer: [[0, 38], [1.5, 41], [4.2, 41.6], [5.8, 48], [9, 70]], blink: 'left' },
  actors: [{ kind: 'truck', color: 0x2f6fd8, cab: 0xf4f4f4, lights: true, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 141]], answer: [[0, 141], [3, 160], [9, 220]] }]
});
