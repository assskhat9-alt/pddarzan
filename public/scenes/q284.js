// Question 284: turning left or right we give way to pedestrians crossing the road we turn into (Rule 91) — even on the main road.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', seed: 284 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '2.1', plates: ['7.13-right'], x: 4.6, z: 11.5, size: 0.9 }],
  peds: [
    { x: 6.4, z: -3.2, rotY: Math.PI, walk: [0, 0.35], look: { top: 0x264653 } }, { x: 7.0, z: -2.2, rotY: Math.PI, walk: [0, 0.35], look: { top: 0xe9c46a, h: 1.62 } },
    { x: -6.4, z: -3.2, rotY: Math.PI, walk: [0, 0.35], look: { top: 0xffffff } }, { x: -7.2, z: -2.2, rotY: Math.PI, walk: [0, 0.35], look: { top: 0x6d597a, h: 1.65 } }
  ],
  me: { path: [[1.5, 55], [1.5, -300]], intro: [[0, 0], [3.5, 22], [7, 33]], answer: [[0, 33], [4, 40], [9, 40.5]] },
  badges: [{ ok: true, pos: [6.6, 3.0, -2.5], from: 0.4, size: 1.0 }, { ok: true, pos: [-6.6, 3.0, -2.5], from: 0.4, size: 1.0 }]
});
