// Question 720: the "End of motorway" sign is still ahead of the red car, so it is on the motorway and must not reverse (Rule 76).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'median', 'down', 'down'], laneW: 3.75, seed: 720 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '5.2', x: 10.2, z: -42, size: 2.4 }],
  arrows: [{ path: [[5.6, -27], [5.6, -14]], color: 'yellow' }],
  me: { path: [[1.6, 170], [1.6, -900]], intro: [[0, 0], [7, 172]], answer: [[0, 172], [7, 270]] },
  actors: [
    { kind: 'car', color: 0xd62828, path: [[5.6, 0], [5.6, -400]], intro: [[0, 30]], answer: [[0, 30], [1.5, 29.6], [3, 28.8], [3.5, 28.8]], blink: 'hazard' },
    { kind: 'suv', color: 0xd62828, lights: true, path: [[-5.6, -400], [-5.6, 400]], intro: [[0, 240], [7, 370]], answer: [[0, 370], [7, 510]] },
    { kind: 'bus', color: 0xf2c200, lights: true, path: [[-1.9, -500], [-1.9, 400]], intro: [[0, 300], [7, 420]], answer: [[0, 420], [7, 540]] }
  ],
  badges: [{ ok: false, actor: 0, h: 2.4, from: 0.3, size: 1.1 }]
});
