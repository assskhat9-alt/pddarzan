// Question 73: turning left on green with an oncoming tram — when the lights allow both, the tram has
// priority (Rule 97). Answer clip: the tram passes, then we turn.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 1, laneW: 3.6, center: 'dashed' }, tram: true, seed: 73 },
  duration: 7, answerDuration: 9,
  lights: [{ x: 4.9, z: 10.1, intro: 'green' }, { x: -4.9, z: -6, intro: 'green' }],
  me: {
    path: [[1.4, 55], [1.4, 14], [1.3, 6], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]],
    intro: [[0, 0], [3.5, 20], [7, 33]], answer: [[0, 33], [2, 40], [5, 42], [6.5, 47], [9, 62]], blink: 'left'
  },
  actors: [
    { kind: 'tram', color: 0xe9b949, path: [[-1.55, -200], [-1.55, 200]], intro: [[0, 150], [7, 192]], answer: [[0, 192], [4, 225], [9, 262]] }
  ]
});
