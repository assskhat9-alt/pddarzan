// Question 98: the turn signal is given in good time before the manoeuvre and must not mislead others
// (Rule 48). Answer clip: signal on well before the junction, then the left turn.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 98 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '2.1', plates: [], x: 4.6, z: 9 }, { code: '3.19', x: 4.6, z: 7.5, size: 0.7, y: -0.9 }],
  peds: [{ x: 6.2, z: 6.5, rotY: Math.PI, look: { top: 0xf4a261, h: 1.62 } }],
  me: {
    path: [[1.4, 55], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]],
    intro: [[0, 0], [3.5, 22], [7, 37]], answer: [[0, 37], [2, 44], [4, 54], [8, 80]], blink: { intro: [[1, 'left']], answer: [[0, 'left'], [4.5, null]] }
  },
  actors: [
    { kind: 'dump', color: 0xf2c230, cab: 0xf2c230, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 135], [7, 136]], answer: [[0, 136]] },
    { kind: 'car', color: 0xe05a2b, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 130], [7, 141.7]], answer: [[0, 141.7]] }
  ]
});
