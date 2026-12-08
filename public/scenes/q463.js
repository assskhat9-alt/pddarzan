// Question 463: turning into a yard we leave the road, so we give way to the moped rider and to the pedestrians (Rule 49).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, cross: { lanes: 1, laneW: 3.0, center: 'none' }, seed: 463 },
  duration: 7, answerDuration: 10,
  peds: [{ x: 7.4, z: -2.6, rotY: Math.PI, walk: [0, 0.5], look: { top: 0xffffff } }, { x: 8.2, z: -3.4, rotY: Math.PI, walk: [0, 0.5], look: { top: 0xd1495b, h: 1.62 } }],
  me: { path: [[1.5, 55], [1.5, 12], [1.9, 7], [4.5, 3], [9, 1.5], [30, 1.4], [200, 1.4]], intro: [[0, 0], [3.5, 22], [7, 35]], answer: [[0, 35], [2, 42], [6.5, 42.5], [8, 50], [10, 66]], blink: 'right' },
  actors: [{ kind: 'moto', color: 0x1d1f24, path: [[5.4, 40], [5.4, -80]], intro: [[0, 0], [7, 29]], answer: [[0, 29], [3, 46], [6, 80], [10, 110]] }]
});
