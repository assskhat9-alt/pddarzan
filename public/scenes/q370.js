// Question 370: plate 7.6 requires parking partly on the sidewalk — the yellow car stands on the carriageway, a violation.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 4.0, center: 'solid', city: true, seed: 370 },
  duration: 7, answerDuration: 7,
  signs: [{ code: 'text', arg: 'P', x: 5.6, z: -6, size: 1.2 }],
  labels: [{ text: 'тротуарға шығып қою', pos: [5.4, 3.6, -6], phase: 'both', size: 0.8 }],
  peds: [{ x: 1.0, z: -11, rotY: 0, look: { top: 0xe9ecef, bottom: 0x24252a } }],
  me: { path: [[1.6, 70], [1.6, -400]], intro: [[0, 0], [7, 52]], answer: [[0, 52], [7, 66]] },
  actors: [{ kind: 'car', color: 0xf2c200, y: 0, path: [[3, -12], [3, -300]], intro: [[0, 0]], answer: [[0, 0]] }],
  badges: [{ ok: false, actor: 0, h: 2.8, from: 0.4, size: 1.1 }]
});
