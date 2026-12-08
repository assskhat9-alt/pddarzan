// Question 75: equal crossroads (sign 1.6). Turning left we give way to the oncoming bus; the bus gives way
// to the truck on its right. Order: truck, bus, us — we finish last.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, buildings: false, sidewalks: false, lamps: false, stopLines: false, seed: 75 },
  duration: 7, answerDuration: 10,
  signs: [{ code: '1.6', x: 4.6, z: 16 }],
  arrows: [{ path: [[1.4, 11], [1.2, 4], [0, 0.6], [-4, -1.3], [-11, -1.5]], color: 'green' }, { path: [[-1.75, -12], [-1.2, -4], [1.6, 0.9], [9, 1.75]], color: 'green' }],
  me: {
    path: [[1.4, 55], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]],
    intro: [[0, 0], [3.5, 24], [7, 38]], answer: [[0, 38], [1.5, 41], [7, 42], [8.5, 48], [10, 60]], blink: 'left'
  },
  actors: [
    { kind: 'dump', color: 0xf2c230, cab: 0xf2c230, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 100], [7, 142.3]], answer: [[0, 142.3], [3, 158], [8, 210]] },
    { kind: 'bus', color: 0x2e6fd1, path: [[-1.75, -150], [-1.75, -12], [-1.2, -4], [1.6, 0.9], [12, 1.75], [150, 1.75]],
      intro: [[0, 100], [7, 131]], answer: [[0, 131], [3.5, 133], [5.5, 144], [8, 168]], blink: 'left' }
  ]
});
