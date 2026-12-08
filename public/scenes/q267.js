// Question 267: on a three-lane two-way road the middle lane is only for overtaking, passing, turning left or U-turns — we may not just drive straight along it.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'up', 'up'], laneW: 3.5, center: 'dashed', seed: 267 },
  duration: 7, answerDuration: 7,
  arrows: [{ path: [[3.5, 22], [3.2, 12], [0.4, 2], [0, -6], [0, -16]], color: 'yellow' }],
  me: { path: [[3.5, 100], [3.5, -900]], intro: [[0, 0], [7, 68]], answer: [[0, 68], [7, 140]] },
  actors: [
    { kind: 'car', color: 0xf2f2f2, path: [[3.5, 74], [3.5, -900]], intro: [[0, 0], [7, 62]], answer: [[0, 62], [7, 134]] },
    { kind: 'car', color: 0x1f5fd1, lights: true, path: [[-3.5, -300], [-3.5, 300]], intro: [[0, 190], [7, 282]], answer: [[0, 282], [7, 372]] }
  ],
  badges: [{ ok: false, pos: [0, 2.8, -22], from: 0.3, to: 4, size: 1.2 }]
});
