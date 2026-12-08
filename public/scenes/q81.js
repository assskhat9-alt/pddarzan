// Question 81: turning left on green — give way to the oncoming truck going straight (Rule 95).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', seed: 81 },
  duration: 7, answerDuration: 8,
  lights: [{ x: 4.8, z: 10.1, intro: 'green' }, { x: -4.8, z: -6, intro: 'green' }],
  peds: [{ x: 6.2, z: 13, rotY: Math.PI, look: { top: 0x2a9d8f } }, { x: 7.0, z: 12.4, rotY: Math.PI, look: { top: 0xe76f51, h: 1.62 } }],
  me: {
    path: [[1.4, 55], [1.4, 14], [1.3, 6], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]],
    intro: [[0, 0], [3.5, 20], [7, 33]], answer: [[0, 33], [2, 40], [4.4, 42], [6, 47], [8, 60]], blink: 'left'
  },
  actors: [
    { kind: 'van', color: 0xf2f2f2, lights: true, path: [[-1.75, -150], [-1.75, 150]], intro: [[0, 100], [7, 140]], answer: [[0, 140], [2, 160], [8, 200]] }
  ]
});
