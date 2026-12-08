// Question 737: (from behind) the car and the motorcycle change lanes towards each other at the same time; the motorcycle is on the right, so the car gives way.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, center: 'double', city: true, seed: 737 },
  duration: 6, answerDuration: 8,
  view: { follow: 0, offset: [-3, 7, 14], fov: 46 },
  actors: [
    { kind: 'car', color: 0xf4f4f4, path: [[1.75, 60], [1.75, -30], [5.25, -50], [5.25, -400]], intro: [[0, 0], [6, 40]], answer: [[0, 40], [3, 56], [8, 104]], blink: { intro: 'right', answer: [[0, 'right'], [7, null]] } },
    { kind: 'moto', color: 0x1d1f24, path: [[5.25, 60], [5.25, 8], [1.75, -12], [1.75, -400]], intro: [[0, 0], [6, 43]], answer: [[0, 43], [3, 82], [8, 150]], blink: { intro: 'left', answer: [[0, 'left'], [3, null]] } }
  ],
  badges: [{ ok: true, actor: 1, h: 2.2, from: 0.3, to: 3, size: 1.0 }]
});
