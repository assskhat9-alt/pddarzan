// Question 28: we are on a motorway (sign 5.1); the red car joins from the acceleration lane on the right.
// Rule 57: the driver on the acceleration lane gives way → we do not have to. It merges behind us.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down', 'down'], laneW: 3.75, seed: 28 },
  duration: 7, answerDuration: 8,
  gantries: [{ z: -25, x0: -10.5, x1: 10.5, items: [{ x: 3.75, code: '5.1', size: 2.0 }] }],
  me: { path: [[3.4, 150], [3.4, -900]], intro: [[0, 0], [7, 161.8]], answer: [[0, 161.8], [8, 300]] },
  actors: [
    { kind: 'car', color: 0xd62828, path: [[7.5, 85], [7.5, -60], [3.75, -100], [3.75, -900]],
      intro: [[0, 0], [7, 98]], answer: [[0, 98], [3, 116], [6, 128], [8, 142]], blink: 'left' }
  ]
});
