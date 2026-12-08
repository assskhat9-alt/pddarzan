// Question 110: parking with wheels on the sidewalk edge is allowed only for cars, motorcycles, mopeds and
// bicycles (Rule 85) → the truck breaks the rules, the motorcycle and the car do not.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, main: { lanes: 2, laneW: 3.5, center: 'double' }, seed: 110 },
  duration: 7, answerDuration: 7,
  signs: [{ code: 'text', arg: 'P', x: 7.6, z: -6, size: 1.2 }],
  me: { path: [[4.9, 90], [4.9, -400]], intro: [[0, 0], [7, 81.8]], answer: [[0, 81.8], [3, 89.8], [7, 93.8]] },
  actors: [
    { kind: 'dump', color: 0xf2c230, cab: 0xf2c230, y: 0.08, path: [[7.6, -14], [7.6, -400]], intro: [[0, 0]], answer: [[0, 0]] },
    { kind: 'moto', color: 0x1d1f24, y: 0.08, path: [[7.4, -24], [7.4, -400]], intro: [[0, 0]], answer: [[0, 0]] },
    { kind: 'car', color: 0xd8dade, y: 0.08, path: [[7.6, -31], [7.6, -400]], intro: [[0, 0]], answer: [[0, 0]] }
  ],
  badges: [
    { ok: false, actor: 0, h: 4.4, from: 0.4, size: 1.1 },
    { ok: true, actor: 1, h: 2.8, from: 0.4, size: 1.2 },
    { ok: true, actor: 2, h: 2.8, from: 0.4, size: 1.2 }
  ]
});
