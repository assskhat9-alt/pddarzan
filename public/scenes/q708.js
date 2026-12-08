// Question 708: (from above) both cars turn left at the same time; their paths cross, and the red car has the yellow one on its right, so the red car gives way.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'dashed' }, cross: { lanes: 2, laneW: 3.5, center: 'dashed' }, zebra: true, seed: 708 },
  duration: 6, answerDuration: 8,
  view: { offset: [5, 34, 22], look: [5, 0, 1], fov: 46 },
  arrows: [
    { path: [[22, -5.25], [6, -5.25], [-1, -2], [-5.25, 4], [-5.25, 14]], color: 'green' },
    { path: [[22, -1.75], [6, -1.75], [0, 1], [-1.75, 6], [-1.75, 14]], color: 'green' }
  ],
  actors: [
    { kind: 'taxi', path: [[60, -5.25], [6, -5.25], [-1, -2], [-5.25, 4], [-5.25, 200]], intro: [[0, 24], [6, 42]], answer: [[0, 42], [4, 70], [8, 108]], blink: { intro: [[0, 'left']], answer: [[0, 'left'], [3.5, null]] } },
    { kind: 'car', color: 0xd62828, path: [[60, -1.75], [6, -1.75], [0, 1], [-1.75, 6], [-1.75, 200]], intro: [[0, 24], [6, 42]], answer: [[0, 42], [1, 42.6], [4, 42.8], [8, 74]], blink: { intro: [[0, 'left']], answer: [[0, 'left'], [7, null]] } }
  ],
  badges: [{ ok: true, actor: 0, h: 2.4, from: 0.4, to: 4, size: 1.0 }]
});
