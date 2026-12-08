// Question 59: on a motorway stopping is allowed only at special parking places (Rule 118(3)).
// Both the bus and the car stopped on the shoulder → both broke the rules.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'median', 'down', 'down'], laneW: 3.75, seed: 59 },
  duration: 7, answerDuration: 7,
  gantries: [{ z: -20, x0: 0, x1: 9.5, items: [{ x: 5.6, code: '5.1', size: 2.6 }] }],
  me: { path: [[5.3, 120], [5.3, -900]], intro: [[0, 0], [7, 116]], answer: [[0, 116], [3, 138], [7, 160]] },
  actors: [
    { kind: 'coach', color: 0xeef1f4, path: [[8.7, -10], [8.7, -900]], intro: [[0, 0]], answer: [[0, 0]], blink: 'right' },
    { kind: 'car', color: 0xd62828, path: [[8.4, -40], [8.4, -900]], intro: [[0, 0]], answer: [[0, 0]], blink: 'right' }
  ],
  badges: [{ ok: false, actor: 0, h: 4.4, from: 0.3, size: 1.1 }, { ok: false, actor: 1, h: 2.6, from: 0.3, size: 1.0 }]
});
