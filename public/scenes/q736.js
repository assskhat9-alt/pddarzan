// Question 736: minimum-speed sign over our lane outside a town: here we drive at no less than 50 and, as a car, no more than 100 km/h (Rule 74).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'median', 'down', 'down'], laneW: 3.75, seed: 736 },
  duration: 7, answerDuration: 7,
  gantries: [{ z: -6, x0: 0, x1: 11, items: [{ x: 1.9, code: 'minspeed', arg: '50', size: 2.6 }] }],
  me: { path: [[1.9, 100], [1.9, -900]], intro: [[0, 0], [7, 92]], answer: [[0, 92], [7, 260]] },
  actors: [{ kind: 'hatch', color: 0xd62828, path: [[5.6, 40], [5.6, -900]], intro: [[0, 0], [7, 120]], answer: [[0, 120], [7, 280]] }],
  labels: [{ text: '50…100 км/сағ', pos: [1.9, 3.0, -70], from: 0.4, size: 1.8 }]
});
