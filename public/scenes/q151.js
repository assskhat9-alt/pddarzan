// Question 151: turning left we give way to the oncoming motorcycle going straight (Rule 104).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 151 },
  duration: 7, answerDuration: 8,
  peds: [{ x: 6.4, z: -8, rotY: 0, look: { top: 0xffffff, bottom: 0xffffff, h: 1.66 } }],
  me: {
    path: [[1.4, 50], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]],
    intro: [[0, 0], [3.5, 24], [7, 38]], answer: [[0, 38], [1.5, 40.1], [4.2, 41.1], [5.6, 46.1], [8, 60.1]], blink: 'left'
  },
  actors: [{ kind: 'moto', color: 0xb01818, lights: true, path: [[-1.75, -150], [-1.75, 150]], intro: [[0, 100], [7, 142]], answer: [[0, 142], [2, 156], [8, 215]] }]
});
