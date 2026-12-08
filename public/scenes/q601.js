// Question 601 (tram driver's cab): tram signal: left and right lower lamps are lit — right or left only (Rule 30).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, tram: true, crossTram: true, seed: 601 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'railpath', pts: [[1.55, 14], [1.55, 8], [3.2, 3.0], [8, 1.55], [16, 1.55]] }, { type: 'railpath', pts: [[1.55, 14], [1.55, 6], [0.6, -0.6], [-4, -1.55], [-16, -1.55]] }, { type: 'tramsignal', x: 1.55, z: -13, mastX: 6.2, h: 5.0, scale: 2.3, lamps: 'rLR' }],
  me: { cab: 'tram', path: [[1.55, 60], [1.55, 6], [0.6, -0.6], [-4, -1.55], [-300, -1.55]], intro: [[0, 0], [4.5, 38], [7, 48.5]], answer: [[0, 48.5], [1.5, 49.5], [8, 82]] },
  actors: [{ kind: 'car', color: 0x3a6ea5, path: [[-9.5, -40], [-9.5, -40.1]], intro: [[0, 0]], answer: [[0, 0]] }],
  badges: [{ ok: true, pos: [-8, 2.6, -1.55], from: 0.3, to: 4, size: 1.0 }, { ok: false, pos: [1.55, 2.6, -11], from: 0.3, to: 4, size: 1.0 }, { ok: true, pos: [9, 2.6, 1.55], from: 0.3, to: 4, size: 1.0 }]
});
