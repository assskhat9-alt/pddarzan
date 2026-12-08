// Question 127: left turn at equal crossroads — give way to the oncoming car going straight (Rule 104) and to
// the pedestrian crossing the road we turn into (Rule 91).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 127 },
  duration: 7, answerDuration: 9,
  peds: [{ x: -6.0, z: -6.5, rotY: Math.PI, walk: [0, 1.1], look: { top: 0xffe5d9, bottom: 0xffe5d9, h: 1.66 } }],
  me: {
    path: [[1.4, 50], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]],
    intro: [[0, 0], [3.5, 24], [7, 38]], answer: [[0, 38], [1.5, 40.1], [6.2, 41.1], [7.5, 46.1], [9, 56.1]], blink: 'left'
  },
  actors: [{ kind: 'car', color: 0xd62828, path: [[-1.75, -150], [-1.75, 150]], intro: [[0, 100], [7, 130]], answer: [[0, 130], [3, 155], [9, 210]] }]
});
