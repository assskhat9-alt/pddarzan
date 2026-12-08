// Question 411: plate 7.4 reserves this parking place for buses — only the bus driver is not breaking the rules.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'up', 'up'], laneW: 3.6, center: 'solid', city: true, seed: 411 },
  duration: 7, answerDuration: 7,
  signs: [{ code: 'text', arg: 'P', plates: [{ code: 'text', arg: 'автобус' }], x: 7.6, z: -22, size: 1.8 }],
  me: { path: [[0, 80], [0, -400]], intro: [[0, 0], [7, 81.8]], answer: [[0, 81.8], [7, 97.8]] },
  actors: [
    { kind: 'van', color: 0xf4f4f4, path: [[3.8, -6], [3.8, -300]], intro: [[0, 0]], answer: [[0, 0]] },
    { kind: 'suv', color: 0xf2f2f2, path: [[4.6, -14], [4.6, -300]], intro: [[0, 0]], answer: [[0, 0]] },
    { kind: 'moto', color: 0x1d1f24, path: [[4.8, -20.5], [4.8, -300]], intro: [[0, 0]], answer: [[0, 0]] }
  ],
  badges: [{ ok: true, actor: 0, h: 3.6, from: 0.4, size: 1.1 }, { ok: false, actor: 1, h: 2.8, from: 0.4, size: 1.0 }, { ok: false, actor: 2, h: 2.4, from: 0.4, size: 0.9 }]
});
