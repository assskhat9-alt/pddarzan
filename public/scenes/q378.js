// Question 378: a truck over 3.5 t may use the far-left lane of a 3+ lane road only to turn left or make a U-turn (Rule 63).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'down', 'median', 'up', 'up', 'up'], laneW: 3.5, city: true, seed: 378 },
  duration: 7, answerDuration: 8,
  arrows: [{ path: [[5.25, 18], [5.0, 10], [2.4, 0], [1.75, -8], [1.75, -16]], color: 'blue' }],
  me: { path: [[5.25, 100], [5.25, -900]], intro: [[0, 0], [7, 76]], answer: [[0, 76], [8, 150]], blink: { intro: [[4, 'left']], answer: [[0, 'left'], [1, null]] } },
  actors: [
    { kind: 'moto', color: 0xa31d1d, path: [[5.25, 12], [5.25, -900]], intro: [[0, 0], [7, 8]], answer: [[0, 8], [8, 100]] },
    { kind: 'bus', color: 0xe6dcb0, path: [[8.75, 8], [8.75, -900]], intro: [[0, 0], [7, 6]], answer: [[0, 6], [8, 90]] }
  ],
  labels: [{ text: 'тек солға бұрылу / кері бұрылу үшін', pos: [1.75, 3.4, -22], from: 0.4, size: 1.2 }]
});
