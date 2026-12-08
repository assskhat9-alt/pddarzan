// Question 20: the driver of the grey car ahead raises an arm — the hand signal for braking.
// Answer clip: the grey car stops at the junction; we stop behind it.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', seed: 20 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '2.4', x: 4.6, z: 11.5 }],
  me: { path: [[1.4, 70], [1.4, -300]], intro: [[0, 0], [3.5, 28], [7, 50.2]], answer: [[0, 50.2], [2.5, 54.7], [4, 55.4], [8, 55.5]] },
  actors: [
    { kind: 'car', color: 0xc9ccd1, path: [[1.75, 56], [1.75, -300]], intro: [[0, 0], [3.5, 28], [7, 40.5]], answer: [[0, 40.5], [2, 43.4], [8, 43.5]],
      hand: { intro: [[2.5, true]], answer: true } },
    { kind: 'suv', color: 0xb22222, lights: true, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 60], [7, 136.8]], answer: [[0, 136.8], [8, 200]] }
  ]
});
