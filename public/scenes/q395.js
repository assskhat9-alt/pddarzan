// Question 395: heavy trucks are only restricted from the far-left lane — going straight in the middle lane is allowed (Rule 63).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'up', 'up', 'up'], laneW: 3.5, center: 'double', city: true, seed: 395 },
  duration: 7, answerDuration: 7,
  me: { path: [[5.25, 100], [5.25, -900]], intro: [[0, 0], [7, 76]], answer: [[0, 76], [7, 150]] },
  actors: [{ kind: 'bus', color: 0x2a9d8f, lights: true, path: [[-5.25, -300], [-5.25, 300]], intro: [[0, 200], [7, 270]], answer: [[0, 270], [7, 370]] }],
  badges: [{ ok: true, pos: [5.25, 3.0, -38], from: 0.4, size: 1.2 }]
});
