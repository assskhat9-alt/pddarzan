// Question 242: overtaking on a pedestrian crossing is banned only when pedestrians are on it — here it is empty, so overtaking the red car is allowed (Rule 81(3)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 242 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '5.19.1', x: 5.0, z: -4, size: 1.5 }, { code: '5.19.1', x: -5.0, z: -4, size: 1.5 }],
  props: [{ type: 'zebra', z: -6, x0: -3.6, x1: 3.6 }],
  me: { path: [[1.45, 90], [1.45, 18], [-1.7, 5], [-1.7, -30], [1.45, -46], [1.45, -400]], intro: [[0, 0], [7, 68]], answer: [[0, 68], [2, 86], [5, 124], [6.5, 144], [8, 164]], blink: { intro: [[4, 'left']], answer: [[0, 'left'], [3.5, 'right'], [6, null]] } },
  actors: [
    { kind: 'car', color: 0xd62828, path: [[1.8, 54], [1.8, -400]], intro: [[0, 0], [7, 48]], answer: [[0, 48], [8, 98]] },
    { kind: 'truck', color: 0xf4f4f4, cab: 0xf4f4f4, path: [[1.8, -34], [1.8, -500]], intro: [[0, 0], [7, 30]], answer: [[0, 30], [8, 140]] }
  ]
});
