// Question 516: (side view) the car pulling away from the kerb must not hinder traffic — it gives way if it would obstruct the truck (Rule 47).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.6, center: 'double', city: true, seed: 516 },
  duration: 6, answerDuration: 8,
  view: { look: [3.6, 0, -2], offset: [-11, 10, 16], fov: 48 },
  actors: [
    { kind: 'hatch', color: 0xe8681a, path: [[5.8, 0], [5.6, -4], [5.4, -12], [5.4, -300]], intro: [[0, 0]], answer: [[0, 0], [4, 0.3], [6, 6], [8, 18]], blink: 'left' },
    { kind: 'semi', color: 0xf4f4f4, cab: 0xf4f4f4, path: [[1.8, 8], [1.8, -300]], intro: [[0, 0]], answer: [[0, 0], [5, 32], [8, 56]] }
  ],
  badges: [{ ok: false, actor: 0, h: 2.6, from: 0.3, to: 4, size: 1.0 }]
});
