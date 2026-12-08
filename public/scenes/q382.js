// Question 382: turning left on green we give way to the oncoming truck and also to the tram.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, tram: true, seed: 382 },
  duration: 7, answerDuration: 11,
  lights: [{ x: 5.6, z: 5.4, intro: 'green' }, { x: -5.6, z: -6, intro: 'green' }],
  me: { path: [[1.6, 55], [1.6, 10], [1.4, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]], intro: [[0, 0], [3.5, 22], [7, 36]], answer: [[0, 36], [1.5, 40], [6.8, 40.6], [9, 49], [11, 62]], blink: 'left' },
  actors: [
    { kind: 'tram', color: 0xe9b949, path: [[-1.55, -200], [-1.55, 200]], intro: [[0, 140], [7, 172]], answer: [[0, 172], [6, 222], [11, 262]] },
    { kind: 'truck', color: 0xf4f4f4, cab: 0xf4f4f4, lights: true, path: [[-5.0, -200], [-5.0, 200]], intro: [[0, 150], [7, 182]], answer: [[0, 182], [4, 214], [11, 280]] }
  ]
});
