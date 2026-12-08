// Question 40: U-turn zone (sign 5.11.2), but we are in the RIGHT lane. Before a U-turn the driver must
// take the leftmost position in advance, so a U-turn from here is prohibited on both paths → go straight.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, seed: 40 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '5.11.2', x: 8.2, z: -4, size: 1.0 }],
  arrows: [{ path: [[4.9, 16], [4.2, 2], [2.2, -3.5], [-0.8, -2.5], [-1.75, 5]], label: 'A', labelAt: [-1.75, 6.5] }, { path: [[4.9, 16], [4.7, -4], [2.2, -11], [-3, -9], [-5.25, -1]], label: 'B', labelAt: [-5.6, 0.5] }],
  me: { path: [[4.9, 110], [4.9, -900]], intro: [[0, 0], [3.5, 50], [7, 105.8]], answer: [[0, 105.8], [7, 175]],
    blink: { intro: 'left', answer: [[0, 'left'], [0.6, null]] } },
  actors: [
    { kind: 'car', color: 0x1d3557, path: [[1.75, 60], [1.75, -900]], intro: [[0, 0], [7, 92]], answer: [[0, 92], [7, 180]] }
  ],
  badges: [{ ok: false, pos: [0, 3.2, -12], from: 0.3, to: 2.8, size: 1.3 }]
});
