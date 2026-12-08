// Question 514: we are on a secondary road: going straight we give way to both the tram and the truck, which are on the main road.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, tram: true, seed: 514 },
  duration: 7, answerDuration: 11,
  signs: [{ code: '2.4', plates: ['7.13-up-right'], x: 5.6, z: 8, size: 1.0 }],
  me: { path: [[1.4, 55], [1.4, -300]], intro: [[0, 0], [3.5, 22], [7, 37]], answer: [[0, 37], [2, 45.6], [7.5, 46], [9, 55], [11, 74]] },
  actors: [
    { kind: 'tram', color: 0xe9b949, path: [[-1.55, -200], [-1.55, 200]], intro: [[0, 140], [7, 174]], answer: [[0, 174], [5, 214], [11, 262]] },
    { kind: 'dump', color: 0xf2c230, cab: 0xf2c230, lights: true, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 139]], answer: [[0, 139], [6, 139.6], [8.5, 168], [11, 205]] }
  ]
});
