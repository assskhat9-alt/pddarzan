// Question 592: taking a place inside an organised convoy is prohibited (Rule 12(7)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'up', 'up'], laneW: 3.6, center: 'double', seed: 592 },
  duration: 7, answerDuration: 8,
  arrows: [{ path: [[1.8, 18], [2.4, 11], [4.8, 4], [5.4, -3]], color: 'blue' }],
  me: { path: [[1.8, 120], [1.8, -900]], intro: [[0, 0], [7, 98]], answer: [[0, 98], [8, 210]], blink: { intro: [[4, 'right']], answer: [[0, null]] } },
  actors: [
    { kind: 'coach', color: 0xf4f6f8, lights: true, path: [[5.4, 100], [5.4, -900]], intro: [[0, 0], [7, 98]], answer: [[0, 98], [8, 210]] },
    { kind: 'coach', color: 0xf4f6f8, lights: true, path: [[5.4, 74], [5.4, -900]], intro: [[0, 0], [7, 98]], answer: [[0, 98], [8, 210]] }
  ],
  badges: [{ ok: false, pos: [5.4, 5.0, -6], from: 0.3, to: 6, size: 1.2 }]
});
