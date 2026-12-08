// Question 32: in town the bus starts off from a marked stop → give way to it (Rule 127).
// Answer clip: we slow down, the bus pulls out in front of us, we follow it.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, center: 'double', city: true, seed: 32 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '5.12', x: 7.9, z: 6, size: 1.3 }],
  props: [{ type: 'busstop', x: 9.4, z: -1 }],
  peds: [{ x: 9.6, z: -3, rotY: -Math.PI / 2, look: { top: 0xe07a5f, h: 1.62 } }],
  me: { path: [[1.4, 90], [1.4, -400]], intro: [[0, 0], [7, 74.6]], answer: [[0, 74.6], [2.5, 75.73], [4.5, 76.3], [6.5, 78], [9, 94]] },
  actors: [
    { kind: 'bus', color: 0xc62828, path: [[5.25, 0], [5.25, -6], [1.75, -24], [1.75, -380]],
      intro: [[0, 0], [6.4, 0.05], [7, 0.4]], answer: [[0, 0.4], [2, 4], [4, 12], [6, 24], [9, 44]],
      blink: { intro: [[3, 'left']], answer: [[0, 'left'], [5, null]] } }
  ]
});
