// Question 202: the marked place is opposite an exit (the silver car is coming out of it) — stopping there would block the exit, so it is prohibited (Rule 87(8)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', city: true, seed: 202 },
  duration: 7, answerDuration: 8,
  arrows: [{ path: [[1.4, 5], [1.5, -2], [2.5, -7], [2.8, -11]], color: 'yellow' }],
  me: { path: [[1.4, 70], [1.4, -400]], intro: [[0, 0], [7, 58]], answer: [[0, 58], [8, 112]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [0.8, null]] } },
  actors: [
    { kind: 'car', color: 0xc9ccd1, lights: true, path: [[9.5, -13], [5.0, -13], [2.4, -16], [1.75, -24], [1.75, -300]], intro: [[0, 0], [7, 1.2]], answer: [[0, 1.2], [8, 2.2]], blink: { intro: 'left', answer: [[0, 'left'], [6, null]] } },
    { kind: 'suv', color: 0x151a20, lights: true, path: [[-1.8, -300], [-1.8, 300]], intro: [[0, 250], [7, 282]], answer: [[0, 282], [8, 350]] }
  ],
  badges: [{ ok: false, pos: [2.8, 2.0, -11], from: 0.3, to: 4, size: 1.2 }]
});
