// Question 13: sign 5.38 "Residential zone". Speed up to 20 km/h is allowed; through traffic and
// driving lessons are not. Answer clip: we turn into the zone and drive at 20 km/h.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 13 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '5.38', x: 7.2, z: 4.6, rotY: -Math.PI / 2, size: 0.8 }],
  peds: [
    { x: 16, z: 5.2, rotY: -Math.PI / 2, walk: [0.9, 0], look: { top: 0xe58e26, h: 1.25 } },
    { x: 22, z: 6.0, rotY: Math.PI, look: { top: 0x6a4c93 } },
    { x: 26, z: -5.6, rotY: 0, look: { top: 0x2a9d8f, h: 1.2 } }
  ],
  me: {
    path: [[1.4, 50], [1.4, 12], [1.9, 6], [4.5, 2.2], [9, 1.4], [30, 1.4], [200, 1.4]],
    intro: [[0, 0], [3.5, 22], [7, 34]],
    answer: [[0, 34], [2, 41], [4, 52], [8, 74]],
    blink: { intro: 'right', answer: [[0, 'right'], [3, null]] }
  }
});
