// Question 443: we give way to the ambulance, which uses both the flashing beacon and the siren; the police car with the beacon only gives no priority.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 443 },
  duration: 7, answerDuration: 10,
  signs: [{ code: '2.1', x: 4.6, z: 8, size: 0.9 }],
  peds: [{ x: -6.4, z: 8, rotY: 0, look: { top: 0xffffff } }],
  me: { path: [[1.5, 55], [1.5, -300]], intro: [[0, 0], [3.5, 22], [7, 38.6]], answer: [[0, 38.6], [2, 43.5], [6, 44], [8, 54], [10, 72]] },
  actors: [
    { kind: 'ambulance', beacon: 'blue', lights: true, path: [[-1.75, -150], [-1.75, -10], [-1.2, -4], [1.6, 0.9], [12, 1.75], [150, 1.75]], intro: [[0, 100], [7, 137]], answer: [[0, 137], [3, 150], [5, 166], [10, 210]], blink: 'left' },
    { kind: 'police', beacon: 'blue', path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 139]], answer: [[0, 139], [8.5, 139.4], [10, 148]] }
  ]
});
