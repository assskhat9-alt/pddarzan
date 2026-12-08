// Question 509: the main road turns left and we follow it: only the ambulance with beacon and siren must be let through.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, tram: true, seed: 509 },
  duration: 7, answerDuration: 12,
  signs: [{ code: '2.1', plates: ['7.13-left'], x: 5.6, z: 8, size: 1.0 }],
  me: { path: [[1.4, 55], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]], intro: [[0, 0], [3.5, 22], [7, 38]], answer: [[0, 38], [1.5, 41], [3.8, 41.6], [5.5, 49], [12, 90]], blink: 'left' },
  actors: [
    { kind: 'ambulance', beacon: 'blue', lights: true, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 100], [7, 141]], answer: [[0, 141], [3, 160], [12, 240]] },
    { kind: 'tram', color: 0xc0392b, path: [[-1.55, -200], [-1.55, 200]], intro: [[0, 130], [7, 172]], answer: [[0, 172], [12, 172.4]] },
    { kind: 'moto', color: 0x1d1f24, lights: true, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 140]], answer: [[0, 140], [12, 140.4]] }
  ]
});
