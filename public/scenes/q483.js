// Question 483: the main road turns right; turning left we leave it, so we give way to the car on the right which is on the main road.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 483 },
  duration: 7, answerDuration: 10,
  signs: [{ code: '2.1', plates: ['7.13-right'], x: 4.6, z: 8, size: 1.0 }],
  me: { path: [[1.4, 55], [1.4, 10], [1.3, 4], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]], intro: [[0, 0], [3.5, 22], [7, 38]], answer: [[0, 38], [1.5, 41], [4.2, 41.6], [5.8, 48], [10, 72]], blink: 'left' },
  actors: [
    { kind: 'bus', color: 0x2f8fd8, lights: true, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 100], [7, 140.4]], answer: [[0, 140.4], [10, 140.6]] },
    { kind: 'dump', color: 0xe8681a, cab: 0xe8681a, beacon: 'orange', path: [[-1.75, -150], [-1.75, 150]], intro: [[0, 100], [7, 136]], answer: [[0, 136], [7, 136.6], [10, 150]] },
    { kind: 'hatch', color: 0xe8681a, lights: true, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 139]], answer: [[0, 139], [3, 157], [5, 172], [10, 215]] }
  ]
});
