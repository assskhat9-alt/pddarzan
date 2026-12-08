// Question 390: the truck ahead signals a left turn — we may not start overtaking it (Rule 77(3)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 390 },
  duration: 7, answerDuration: 9,
  arrows: [{ path: [[1.5, 18], [0.8, 12], [-1.4, 8], [-1.75, 2], [-1.75, -4]], color: 'blue' }],
  me: { path: [[1.5, 60], [1.5, -300]], intro: [[0, 0], [3.5, 18], [7, 30]], answer: [[0, 30], [3, 36], [5.5, 40], [9, 62]] },
  actors: [{ kind: 'dump', color: 0xe8681a, cab: 0xe8681a, path: [[1.75, 48], [1.75, 12], [1.2, 5], [-2, 1.4], [-12, 1.75], [-300, 1.75]], intro: [[0, 18], [3.5, 28], [7, 34]], answer: [[0, 34], [3, 44], [6, 60], [9, 78]], blink: 'left' }],
  badges: [{ ok: false, pos: [-1.75, 2.8, 0], from: 0.3, to: 3, size: 1.0 }]
});
