// Question 389: on a three-lane two-way road the far-left lane is for oncoming traffic only — we may not drive into it even to pass the crash (Rule 62).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'up', 'up'], laneW: 3.5, center: 'dashed', seed: 389 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'triangle', x: 3.5, z: 4 }],
  arrows: [{ path: [[3.5, 26], [2.4, 19], [-2.4, 8], [-3.5, 0], [-3.5, -6]], color: 'yellow' }],
  me: { path: [[3.5, 90], [3.5, -900]], intro: [[0, 0], [7, 64]], answer: [[0, 64], [3, 74], [8, 74.2]], blink: { intro: [[4, 'left']], answer: [[0, null]] } },
  actors: [
    { kind: 'bus', color: 0xc23b78, path: [[0, -8], [0, -900]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' },
    { kind: 'suv', color: 0x1f4fa8, path: [[3.2, -10], [3.0, -16]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' },
    { kind: 'suv', color: 0x6c757d, path: [[3.8, -3], [3.0, -6]], intro: [[0, 0]], answer: [[0, 0]] }
  ],
  badges: [{ ok: false, pos: [-3.5, 2.8, -2], from: 0.3, to: 5, size: 1.1 }]
});
