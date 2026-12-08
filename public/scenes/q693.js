// Question 693: green comes on, but we first let a car finishing its crossing and a pedestrian still on the zebra clear our way (Rule 99).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', seed: 693 },
  duration: 7, answerDuration: 8,
  lights: [{ x: 4.8, z: 6.6, intro: [[0, 'red'], [3.5, 'green']], answer: 'green' }, { x: -4.8, z: -6, intro: [[0, 'red'], [3.5, 'green']], answer: 'green' }],
  peds: [{ x: -5.5, z: 8.0, rotY: Math.PI / 2, walk: [1.05, 0], look: { top: 0xd62828 } }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 47]], answer: [[0, 47], [3.6, 47.05], [8, 80]] },
  actors: [
    { kind: 'car', color: 0x2a9d8f, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 104], [5, 140], [7, 150]], answer: [[0, 150], [3, 178]] }
  ]
});
