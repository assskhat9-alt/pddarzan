// Question 270: (side view) the truck behind has already switched on its left indicator and starts overtaking — the red car may not start overtaking (Rule 77(2)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', seed: 270 },
  duration: 6, answerDuration: 9,
  view: { follow: 1, offset: [-13, 10, 27], fov: 48 },
  actors: [
    { kind: 'car', color: 0xd62828, path: [[1.8, 0], [1.8, -900]], intro: [[0, 0], [6, 30]], answer: [[0, 30], [9, 70]], blink: { intro: 'left', answer: [[0, 'left'], [1.5, null]] } },
    { kind: 'semi', color: 0xd62828, cab: 0xf4f4f4, path: [[1.8, 24], [1.8, 6], [-1.8, -12], [-1.8, -900]], intro: [[0, 0], [6, 30]], answer: [[0, 30], [3, 56], [9, 140]], blink: 'left' },
    { kind: 'tractor', color: 0xc0281e, path: [[1.8, -17], [1.8, -900]], intro: [[0, 0], [6, 36]], answer: [[0, 36], [9, 90]] }
  ],
  badges: [{ ok: false, actor: 0, h: 3.6, from: 0.4, to: 4, size: 1.2 }]
});
