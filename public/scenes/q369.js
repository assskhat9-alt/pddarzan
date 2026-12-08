// Question 369: plate 7.6 requires parking partly on the sidewalk — the blue car is parked exactly so, no violation.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 4.0, center: 'solid', city: true, seed: 369 },
  duration: 7, answerDuration: 7,
  signs: [{ code: 'text', arg: 'P', x: 5.6, z: -6, size: 1.2 }],
  labels: [{ text: 'тротуарға шығып қою', pos: [5.4, 3.6, -6], phase: 'both', size: 0.8 }],
  me: { path: [[1.6, 70], [1.6, -400]], intro: [[0, 0], [7, 68]], answer: [[0, 68], [7, 82]] },
  actors: [{ kind: 'suv', color: 0x1f6fd1, y: 0.1, path: [[4.4, -12], [4.4, -300]], intro: [[0, 0]], answer: [[0, 0]] }],
  badges: [{ ok: true, actor: 0, h: 2.8, from: 0.4, size: 1.1 }]
});
