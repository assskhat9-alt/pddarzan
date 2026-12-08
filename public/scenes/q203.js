// Question 203: traffic lights are working (green for us); turning left we give way to the ambulance with beacons (Rule 41) and to the oncoming vehicle.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 203 },
  duration: 7, answerDuration: 10,
  signs: [{ code: '2.1', plates: ['7.13-left'], x: 4.6, z: 8, size: 0.9 }],
  lights: [{ x: 5.6, z: 5.4, intro: 'green' }, { x: -4.8, z: -6, intro: 'green' }, { x: -6.1, z: 4.8, rotY: -Math.PI / 2, intro: 'red' }],
  peds: [{ x: 6.2, z: 10, rotY: 0, look: { top: 0xcfc8b8 } }, { x: -6.4, z: 8, rotY: 0, look: { top: 0xffffff } }],
  me: { path: [[1.4, 55], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]], intro: [[0, 0], [3.5, 22], [7, 38]], answer: [[0, 38], [1.5, 41], [6.5, 41.6], [8, 48], [10, 62]], blink: 'left' },
  actors: [
    { kind: 'ambulance', beacon: 'blue', lights: true, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 90], [7, 141]], answer: [[0, 141], [3, 160], [10, 230]] },
    { kind: 'van', color: 0xf4f4f4, lights: true, path: [[-1.75, -150], [-1.75, 150]], intro: [[0, 95], [7, 137]], answer: [[0, 137], [2.5, 138], [4.5, 146], [6, 165], [10, 215]] }
  ]
});
