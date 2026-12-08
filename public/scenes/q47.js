// Question 47: turning left along the main road, pedestrians are crossing the road we turn into.
// Rule 91: when turning, give way to pedestrians crossing that road — even on the main road.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', seed: 47 },
  duration: 7, answerDuration: 9,
  signs: [
    { code: '2.1', plates: ['7.13-left'], x: 4.6, z: 11.5 },
    { code: '5.19.1', x: -4.6, z: -9.2, rotY: Math.PI / 2, size: 0.7 },
    { code: '5.19.1', x: -4.6, z: 9.2, rotY: Math.PI / 2, size: 0.7 }
  ],
  peds: [
    { x: -6.0, z: -8.5, rotY: Math.PI, walk: [0, 1.2], look: { top: 0x3d5a80 } },
    { x: -7.0, z: -10.0, rotY: Math.PI, walk: [0, 1.3], look: { top: 0xb5523b, h: 1.64 } },
    { x: -6.5, z: 9.5, rotY: 0, walk: [0, -1.25], look: { top: 0x6d597a } },
    { x: -5.4, z: -7.2, rotY: Math.PI, walk: [0, 1.1], look: { top: 0xe9c46a } },
    { x: -7.6, z: 6.6, rotY: 0, walk: [0, -1.2], look: { top: 0x2a9d8f, h: 1.7 } }
  ],
  me: {
    path: [[1.4, 55], [1.4, 14], [1.3, 6], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]],
    intro: [[0, 0], [3.5, 22], [7, 38]], answer: [[0, 38], [2, 41.5], [6, 42], [7.5, 47], [9, 58]], blink: 'left'
  }
});
