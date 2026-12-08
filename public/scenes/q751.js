// Question 751: the overtaking car cannot get back in: we slow down and widen the gap to the car ahead so that it can finish.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', seed: 751 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.20', x: 5.2, z: -60, size: 1.3 }],
  me: { path: [[1.6, 80], [1.6, -900]], intro: [[0, 0], [7, 126.8]], answer: [[0, 126.8], [4, 150], [7, 185]] },
  actors: [
    { kind: 'suv', color: 0xc9ccd1, path: [[1.6, 60], [1.6, -900]], intro: [[0, 0], [7, 105]], answer: [[0, 105], [7, 222]] },
    { kind: 'car', color: 0xf3a712, path: [[1.6, 110], [1.6, 90], [-1.9, 70], [-1.9, -30], [1.6, -50], [1.6, -900]], intro: [[0, 0], [7, 146]], answer: [[0, 146], [4, 214], [7, 268]], blink: { intro: 'left', answer: [[0, 'right'], [2, null]] } },
    { kind: 'car', color: 0x2a6bb5, lights: true, path: [[-1.9, -400], [-1.9, 400]], intro: [[0, 100], [7, 230]], answer: [[0, 230], [7, 420]] }
  ],
  labels: [{ text: 'дистанцияны арттыр', pos: [1.6, 3.0, -80], from: 0.3, to: 4, size: 1.4 }]
});
