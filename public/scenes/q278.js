// Question 278: the pedestrian is already crossing on the uncontrolled crossing — we must give way (Rule 106).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', seed: 278 },
  duration: 7, answerDuration: 8,
  peds: [{ x: -4.6, z: 6.5, rotY: -Math.PI / 2, walk: [0.55, 0], look: { top: 0x2b2d42 } }, { x: 6.4, z: 6.0, rotY: Math.PI / 2, look: { top: 0xe9ecef } }],
  me: { path: [[1.5, 55], [1.5, -300]], intro: [[0, 0], [3.5, 22], [7, 35]], answer: [[0, 35], [2.5, 42], [6, 42.1], [8, 52]] },
  badges: [{ ok: true, pos: [0, 3.0, 6.5], from: 0.4, to: 5.5, size: 1.1 }]
});
