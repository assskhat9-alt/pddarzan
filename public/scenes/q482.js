// Question 482: the main road turns left while we go straight on the sign-marked road; none of these vehicles takes priority over us (exam answer).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 482 },
  duration: 7, answerDuration: 10,
  signs: [{ code: '2.1', plates: ['7.13-left'], x: 4.6, z: 8, size: 1.0 }],
  me: { path: [[1.5, 55], [1.5, -300]], intro: [[0, 0], [3.5, 22], [7, 38]], answer: [[0, 38], [3, 58], [10, 110]] },
  actors: [
    { kind: 'bus', color: 0x2f8fd8, lights: true, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 100], [7, 140.4]], answer: [[0, 140.4], [10, 140.6]] },
    { kind: 'dump', color: 0xe8681a, cab: 0xe8681a, beacon: 'orange', path: [[-1.75, -150], [-1.75, 150]], intro: [[0, 100], [7, 136]], answer: [[0, 136], [7, 136.6], [10, 150]] },
    { kind: 'hatch', color: 0xe8681a, lights: true, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 139]], answer: [[0, 139], [10, 139.4]] }
  ]
});
