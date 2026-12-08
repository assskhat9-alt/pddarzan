// Question 355: at an uncontrolled cycle-path crossing outside a junction the cyclists give way to vehicles on the road (Rule 172).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 355 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '1.24', x: 5.4, z: -6, size: 1.3 }],
  props: [{ type: 'zebra', z: -20, x0: -3.6, x1: 3.6, w: 2 }],
  me: { path: [[1.45, 80], [1.45, -400]], intro: [[0, 0], [7, 68]], answer: [[0, 68], [3, 96], [8, 150]] },
  actors: [
    { kind: 'bicycle', path: [[-60, -20], [60, -20]], intro: [[0, 48], [7, 54.5]], answer: [[0, 54.5], [8, 54.6]] },
    { kind: 'bicycle', path: [[60, -21.5], [-60, -21.5]], intro: [[0, 46], [7, 52.5]], answer: [[0, 52.5], [8, 52.6]] }
  ],
  badges: [{ ok: false, pos: [1.45, 3.0, -22], from: 0.4, to: 3, size: 1.1 }]
});
