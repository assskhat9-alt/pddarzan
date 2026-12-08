// Question 726: outside a town a bus pulling out of a stop has no priority: we wait until the car has passed (Rule 99).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', seed: 726 },
  duration: 6, answerDuration: 8,
  signs: [{ code: '5.12', x: 9.4, z: -24, size: 1.6 }],
  props: [{ type: 'lot', x0: 3.6, x1: 8.4, z0: 16, z1: -24 }],
  me: { path:[[5.8, 0], [5.8, -6], [2.6, -20], [1.8, -30], [1.8, -400]], intro: [[0, 6]], answer: [[0, 6], [3.6, 6.08], [8, 32]], blink: { intro: 'left', answer: [[0, 'left'], [6, null]] } },
  actors: [
    { kind: 'car', color: 0xd62828, path: [[1.8, 120], [1.8, -400]], intro: [[0, 0], [6, 90]], answer: [[0, 90], [2, 120], [8, 250]] }
  ],
  labels: [{ text: 'елді мекеннен тыс: күтеміз', pos: [3, 3.0, -24], from: 0.3, to: 3.5, size: 1.3 }]
});
