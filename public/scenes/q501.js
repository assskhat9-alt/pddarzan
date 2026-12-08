// Question 501: (side view) sign 3.27 forbids only stopping and parking — a U-turn is allowed anywhere here.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 4.0, center: 'dashed', city: true, seed: 501 },
  duration: 6, answerDuration: 8,
  view: { look: [0, 0, 0], offset: [-9, 13, 19], fov: 48 },
  signs: [{ code: '3.27', x: 5.4, z: 5, size: 1.5 }],
  actors: [{ kind: 'car', color: 0xa31d1d, path: [[2.0, 8], [2.4, -3], [1.2, -9], [-1.0, -10], [-2.2, -5], [-2.0, 8], [-2.0, 300]], intro: [[0, 0]], answer: [[0, 0], [2, 8], [5, 24], [8, 52]], blink: 'left' }],
  badges: [{ ok: true, pos: [-2.0, 2.6, -2], from: 3.5, size: 1.2 }]
});
