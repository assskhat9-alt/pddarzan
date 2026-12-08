// Question 709: (from above) both cars turn right at the same time; their paths cross, and the yellow car has the red one on its right, so the yellow car gives way.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'dashed' }, cross: { lanes: 2, laneW: 3.5, center: 'dashed' }, zebra: true, seed: 709 },
  duration: 6, answerDuration: 8,
  view: { offset: [5, 34, 18], look: [5, 0, -4], fov: 46 },
  arrows: [
    { path: [[22, -5.25], [10, -5.25], [5.25, -10], [5.25, -18]], color: 'green' },
    { path: [[22, -1.75], [9, -1.75], [3, -6], [1.75, -12], [1.75, -18]], color: 'green' }
  ],
  actors: [
    { kind: 'car', color: 0xd62828, path: [[60, -5.25], [10, -5.25], [5.25, -10], [5.25, -200]], intro: [[0, 26], [6, 42]], answer: [[0, 42], [4, 64], [8, 100]], blink: { intro: [[0, 'right']], answer: [[0, 'right'], [3, null]] } },
    { kind: 'taxi', path: [[60, -1.75], [9, -1.75], [3, -6], [1.75, -12], [1.75, -200]], intro: [[0, 26], [6, 42]], answer: [[0, 42], [1, 42.6], [4, 42.8], [8, 74]], blink: { intro: [[0, 'right']], answer: [[0, 'right'], [7, null]] } }
  ],
  badges: [{ ok: true, actor: 0, h: 2.4, from: 0.4, to: 4, size: 1.0 }]
});
