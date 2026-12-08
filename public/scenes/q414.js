// Question 414: with a flashing yellow light the junction is uncontrolled and equal — we give way to the motorcycle on our right.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 414 },
  duration: 7, answerDuration: 9,
  lights: [{ x: 4.8, z: 5.4, intro: 'yellow' }, { x: -4.8, z: -6, intro: 'yellow' }],
  peds: [{ x: -6.4, z: 8, rotY: 0, look: { top: 0xffffff } }],
  me: { path: [[1.5, 55], [1.5, -300]], intro: [[0, 0], [3.5, 22], [7, 37]], answer: [[0, 37], [2, 43.6], [5, 44], [7, 55], [9, 74]] },
  actors: [
    { kind: 'moto', color: 0x1d1f24, lights: true, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 140]], answer: [[0, 140], [3, 157], [5, 172], [9, 210]] },
    { kind: 'van', color: 0xf4f4f4, lights: true, path: [[-1.75, -150], [-1.75, 150]], intro: [[0, 100], [7, 136]], answer: [[0, 136], [6, 137], [9, 150]] }
  ]
});
