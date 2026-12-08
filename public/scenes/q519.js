// Question 519: the sign shows the lanes but adds no restriction for a car with a trailer — any lane may be used.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'up', 'up'], laneW: 3.6, center: 'double', seed: 519 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '5.15.6', x: 9.0, z: -4, size: 1.6 }],
  me: { path: [[5.4, 100], [5.4, -900]], intro: [[0, 0], [7, 95.8]], answer: [[0, 95.8], [7, 160]] },
  actors: [{ kind: 'bus', color: 0x2a9d8f, lights: true, path: [[-5.4, -300], [-5.4, 300]], intro: [[0, 190], [7, 276]], answer: [[0, 276], [7, 376]] }],
  badges: [{ ok: true, pos: [1.8, 2.8, -40], from: 0.4, size: 1.2 }, { ok: true, pos: [5.4, 2.8, -40], from: 0.4, size: 1.2 }]
});
