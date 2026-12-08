// Question 65: we are towing a car in town (max 50 km/h, Rule 75(2)); the sign requires at least 60 km/h
// in the left lane → we move to the right lane. The towed car is visible in the mirror.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, seed: 65 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '5.8.min60', x: 8.6, z: -6, size: 1.2 }],
  me: {
    path: [[1.4, 90], [1.4, 14], [4.9, -12], [4.9, -900]],
    intro: [[0, 0], [7, 82.6]], answer: [[0, 82.6], [4, 104], [8, 138]],
    blink: { intro: [[4.5, 'right']], answer: [[0, 'right'], [3.5, null]] }
  },
  actors: [
    { kind: 'car', color: 0x9aa3ab, path: [[1.75, 100.6], [1.75, 24.6], [5.25, -1.4], [5.25, -900]],
      intro: [[0, 0], [7, 62]], answer: [[0, 62], [4, 100], [8, 138]], blink: 'left' },
    { kind: 'car', color: 0xd62828, path: [[-5.25, -300], [-5.25, 300]], intro: [[0, 210], [7, 290]], answer: [[0, 290], [8, 400]] }
  ]
});
