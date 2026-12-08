// Question 339: sign 5.23: outside the built-up area we keep to the rightmost lane (Rule 63).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'median', 'up', 'up', 'up'], laneW: 3.75, seed: 339 },
  duration: 7, answerDuration: 7,
  signs: [{ code: 'townend', arg: 'ҚЫЗЫЛОРДА', x: 12.8, z: -4, size: 2.2 }],
  me: { path: [[5.6, 110], [5.6, -900]], intro: [[0, 0], [7, 103.6]], answer: [[0, 103.6], [7, 175]] },
  badges: [{ ok: true, pos: [9.4, 2.2, -40], from: 0.4, size: 1.2 }]
});
