// Question 350: sign 3.27 forbids stopping, including to let passengers in or out; the plate warns that a tow truck is working.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.8, center: 'dashed', city: true, seed: 350 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.27', plates: [{ code: 'text', arg: 'эвакуатор' }], x: 5.4, z: -5, size: 1.2 }],
  peds: [{ x: 5.2, z: -12, rotY: Math.PI / 2, look: { top: 0xd1495b, bottom: 0xd1495b } }],
  arrows: [{ path: [[1.5, 12], [1.8, 4], [2.7, -3], [2.8, -9]], color: 'blue' }],
  me: { path: [[1.45, 70], [1.45, -400]], intro: [[0, 0], [7, 65.2]], answer: [[0, 65.2], [7, 100]] },
  actors: [{ kind: 'suv', color: 0xd9c400, path: [[-1.9, -8], [-1.9, 300]], intro: [[0, 0]], answer: [[0, 0]] }],
  badges: [{ ok: false, pos: [2.8, 2.4, -9], from: 0.3, to: 4.5, size: 1.1 }]
});
