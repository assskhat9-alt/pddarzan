// Question 30: motorway (sign 5.1); an intercity bus joins from the acceleration lane → it gives way, not us.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down', 'down'], laneW: 3.75, seed: 30 },
  duration: 7, answerDuration: 8,
  gantries: [{ z: -25, x0: -10.5, x1: 10.5, items: [{ x: 3.75, code: '5.1', size: 2.0 }] }],
  me: { path: [[3.4, 150], [3.4, -900]], intro: [[0, 0], [7, 161.8]], answer: [[0, 161.8], [8, 300]] },
  actors: [
    { kind: 'coach', color: 0xc62828, path: [[7.5, 85], [7.5, -70], [3.75, -115], [3.75, -900]],
      intro: [[0, 0], [7, 92]], answer: [[0, 92], [3, 110], [6, 124], [8, 136]], blink: 'left' }
  ]
});
