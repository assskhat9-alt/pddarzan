// Question 473: (side view) the red car starts its U-turn from the right edge, so it must give way to the van turning from the left lane (Rule 55).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'up', 'up'], laneW: 3.6, center: 'dashed', city: true, seed: 473 },
  duration: 6, answerDuration: 9,
  view: { look: [0, 0, -4], offset: [-8, 14, 20], fov: 48 },
  arrows: [
    { path: [[1.8, -2], [1.4, -6], [-0.4, -8], [-2.0, -6], [-1.8, 2]], color: 'blue' },
    { path: [[5.4, -2], [5.0, -10], [1.0, -14], [-4.4, -12], [-5.4, -3]], color: 'blue' }
  ],
  actors: [
    { kind: 'van', color: 0xf4f4f4, path: [[1.8, 2], [1.8, -2], [1.2, -7], [-0.6, -8.4], [-1.8, -4], [-1.8, 300]], intro: [[0, 0]], answer: [[0, 0], [1, 1], [4, 18], [9, 56]], blink: 'left' },
    { kind: 'suv', color: 0xa31d1d, path: [[5.4, 2], [5.4, -4], [4.4, -11], [0, -14.5], [-4.6, -12], [-5.4, -6], [-5.4, 300]], intro: [[0, 0]], answer: [[0, 0], [4, 0.4], [6, 10], [9, 36]], blink: 'left' }
  ],
  badges: [{ ok: false, actor: 1, h: 3.0, from: 0.4, to: 4, size: 1.0 }]
});
