// Question 183: turning left at this junction both trajectories are allowed (Rule 53).
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'junction', cross: { lanes: 2, laneW: 3.5, center: 'double' }, zebra: false, seed: 183 },
  duration: 7, answerDuration: 8,
  arrows: [{ path: [[1.4, 13], [1.2, 6], [-0.5, 1.2], [-6, -1.6], [-12, -1.75]], label: 'A', labelAt: [-13.2, -1.75], color: 'green' }, { path: [[1.4, 13], [1.2, 5], [-1, -2.8], [-6, -5.1], [-12, -5.25]], label: 'B', labelAt: [-13.2, -5.4], color: 'green' }],
  me: { path: [[1.4, 55], [1.4, 14], [1.3, 6], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]], intro: [[0, 0], [3.5, 24], [7, 40]], answer: [[0, 40], [3, 50], [8, 80]], blink: 'left' }
});
