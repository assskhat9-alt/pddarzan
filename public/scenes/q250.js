// Question 250: motorway: a U-turn or driving into the technological gap of the median is prohibited (Rule 118(4)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'median', 'up', 'up', 'up'], laneW: 3.75, medianGap: [6, -10], seed: 250 },
  duration: 7, answerDuration: 7,
  gantries: [{ z: -4, x0: -11.5, x1: 11.5, items: [{ x: 1.9, code: '5.1', size: 2.6 }] }],
  arrows: [{ path: [[1.9, 18], [1.6, 8], [0, 0], [-2.2, -3], [-5.6, -2], [-5.6, 6]], color: 'yellow' }],
  me: { path: [[1.9, 90], [1.9, -900]], intro: [[0, 0], [7, 66]], answer: [[0, 66], [7, 150]] },
  badges: [{ ok: false, pos: [-1.9, 2.4, -2], from: 0.3, to: 4, size: 1.2 }]
});
