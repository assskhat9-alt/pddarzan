// Question 61: before a U-turn take the leftmost position in advance (Rule 52) → only trajectory "A".
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 61 },
  duration: 7, answerDuration: 8,
  arrows: [{ path: [[1.0, 38], [0.3, 30], [-0.8, 24.5], [-2.4, 26.5], [-2.2, 34]], label: 'A', labelAt: [-2.4, 35.5] }, { path: [[2.6, 38], [2.9, 30], [1.5, 22], [-1.0, 20.5], [-2.7, 25], [-2.6, 32]], label: 'B', labelAt: [3.6, 24] }],
  me: {
    path: [[1.4, 70], [1.4, 42], [0.4, 34], [0.3, 27], [-0.8, 21.5], [-2.5, 23.5], [-2.4, 30], [-2.0, 50], [-2, 300]],
    intro: [[0, 0], [3.5, 18], [7, 30]], answer: [[0, 30], [2, 37], [5, 48], [8, 64]], blink: 'left'
  },
  actors: [{ kind: 'car', color: 0x2a9d8f, lights: true, path: [[-1.75, -200], [-1.75, 300]], intro: [[0, 60], [7, 120]], answer: [[0, 120], [8, 190]] }]
});
