// Question 453: indicators are switched on well before the manoeuvre starts and off right after it ends (Rule 48).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 4.0, center: 'dashed', city: true, seed: 453 },
  duration: 7, answerDuration: 8,
  arrows: [{ path: [[1.8, 22], [2.8, 12], [1.6, 4], [-0.8, 2], [-2.4, 6], [-2.4, 14]], color: 'blue' }],
  me: { path: [[2.0, 70], [2.0, 14], [2.8, 6], [1.6, -2], [-0.8, -4], [-2.4, 0], [-2.2, 14], [-2.2, 300]], intro: [[0, 0], [3.5, 30], [7, 46]], answer: [[0, 46], [2, 54], [5, 70], [8, 90]], blink: { intro: [[2, 'left']], answer: [[0, 'left'], [6, null]] } },
  labels: [{ text: 'белгіні алдын ала қосу', pos: [0, 3.4, -8], from: 0.2, size: 1.0 }]
});
