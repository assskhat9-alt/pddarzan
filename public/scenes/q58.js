// Question 58: the main road turns left (sign 2.1 + 7.13); we turn right onto the secondary road.
// Tram "A" comes from the left along the main road → we give way to it only; tram "B" is on the secondary road.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', crossTram: true, seed: 58 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '2.1', plates: ['7.13-left'], x: 4.6, z: 11.5 }],
  me: {
    path: [[1.4, 55], [1.4, 12], [1.9, 6], [4.5, 2.2], [9, 1.4], [30, 1.4], [200, 1.4]],
    intro: [[0, 0], [3.5, 24], [7, 38]], answer: [[0, 38], [1.5, 41.1], [6.3, 42.1], [7.5, 46.1], [9, 55.1]], blink: 'right'
  },
  actors: [
    { kind: 'tram', color: 0xf2d024, path: [[-200, 1.55], [200, 1.55]], intro: [[0, 140], [7, 181]], answer: [[0, 181], [5, 215], [9, 250]] },
    { kind: 'tram', color: 0x8fd3e8, path: [[200, -1.55], [-200, -1.55]], intro: [[0, 160], [7, 177]], answer: [[0, 177]] }
  ]
});
