// Question 72: crashed cars and a warning triangle block OUR lane — the obstacle is on our side, so we give
// way to the oncoming bus (Rule 83), then drive round the obstacle.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 72 },
  duration: 7, answerDuration: 11,
  props: [{ type: 'triangle', x: 1.8, z: -16 }],
  peds: [{ x: 3.6, z: -27, rotY: 0.4, look: { top: 0xffffff, bottom: 0x2b2b30 } }],
  me: {
    path: [[1.4, 80], [1.4, -4], [-1.6, -20], [-1.6, -44], [1.4, -58], [1.4, -400]],
    intro: [[0, 0], [3.5, 40], [7, 64]], answer: [[0, 64], [2.5, 72], [6.5, 72.2], [8.5, 84], [11, 104]],
    blink: { answer: [[5.5, 'left'], [8, null]] }
  },
  actors: [
    { kind: 'car', color: 0x2f6fd8, path: [[2.0, -33], [2.6, -40]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' },
    { kind: 'car', color: 0xe9ecef, path: [[1.2, -26.5], [1.6, -31]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' },
    { kind: 'coach', color: 0xdde6ee, lights: true, path: [[-1.8, -400], [-1.8, 400]], intro: [[0, 280], [7, 350]], answer: [[0, 350], [6, 440], [11, 520]] }
  ]
});
