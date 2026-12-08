// Question 226: before turning left the driver first takes the leftmost position (path "A"); path "B" starts from the right edge, which is only allowed for a U-turn on a narrow road.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, buildings: false, sidewalks: false, lamps: false, seed: 226 },
  duration: 7, answerDuration: 8,
  arrows: [
    { path: [[1.5, 20], [0.5, 12], [0.5, 5], [-2.5, -0.6], [-7, -1.4], [-10, -1.5]], label: 'A', labelAt: [-11.5, 0.4], color: 'green' },
    { path: [[1.9, 20], [3.1, 11], [3.0, 2], [1.0, -2.6], [-4, -2.9], [-7, -2.6]], label: 'B', labelAt: [-6.5, -5.6], color: 'green' }
  ],
  me: { path: [[1.5, 60], [1.5, 20], [0.5, 12], [0.5, 5], [-2.5, -0.6], [-9, -1.5], [-60, -1.75], [-250, -1.75]], intro: [[0, 0], [3.5, 20], [7, 34]], answer: [[0, 34], [3, 52], [5, 64], [8, 82]], blink: 'left' },
  badges: [{ ok: true, pos: [-8, 2.4, -1.5], from: 1.5, to: 5, size: 1.0 }]
});
