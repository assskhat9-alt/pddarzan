// Question 396: sign 5.14 with a 20 m plate reserves the place for taxis — the ordinary car parked there breaks the rules.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'up', 'up', 'up'], laneW: 3.5, center: 'double', city: true, seed: 396 },
  duration: 7, answerDuration: 7,
  signs: [{ code: 'text', arg: 'TAXI', plates: [{ code: 'text', arg: '20 м' }], x: 9.8, z: -4, size: 1.3 }],
  me: { path: [[5.25, 80], [5.25, -900]], intro: [[0, 0], [7, 73.6]], answer: [[0, 73.6], [7, 87.6]] },
  actors: [{ kind: 'car', color: 0xf4f4f4, path: [[8.4, -9], [8.4, -300]], intro: [[0, 0]], answer: [[0, 0]] }],
  badges: [{ ok: false, actor: 0, h: 2.8, from: 0.4, size: 1.1 }]
});
