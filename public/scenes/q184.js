// Question 184: leaving a residential zone we give way to other road users (Rule 123) — the car goes first.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'junction', main: { lanes: 1, laneW: 3.5, center: 'dashed' }, cross: { lanes: 1, laneW: 3.0, center: 'none' }, zebra: false, stopLines: false, seed: 184 },
  duration: 6, answerDuration: 8,
  signs: [{ code: '5.38', x: 10, z: 3.4, rotY: Math.PI / 2, size: 0.7 }],
  me: { path: [[60, -1.3], [12, -1.3], [9.6, -2.4], [6.0, -5.5], [2.2, -10], [1.75, -16], [1.75, -300]], intro: [[0, 0], [3, 30], [6, 44]], answer: [[0, 44], [1.5, 47], [4.5, 47.2], [6, 52], [8, 66]], blink: 'right' },
  actors: [{ kind: 'suv', color: 0x3b2f2f, path: [[1.75, 90], [1.75, -300]], intro: [[0, 0], [6, 82]], answer: [[0, 82], [3, 110], [8, 160]] }]
});
