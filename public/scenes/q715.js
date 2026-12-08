// Question 715: a truck has stopped before the crossing in the next lane: we may go on only after making sure nobody is walking out in front of it (Rule 99).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.6, center: 'double', seed: 715 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '5.19.1', x: 9.4, z: -12, size: 1.7 }, { code: '5.19.1', x: -8.4, z: -14, rotY: Math.PI, size: 1.2 }],
  props: [{ type: 'zebra', z: -12, x0: -7.2, x1: 7.2 }],
  peds: [{ x: 13, z: -12.4, rotY: Math.PI / 2, walk: [-1.0, 0], look: { top: 0xe63946 } }],
  me: { path: [[1.5, 70], [1.5, -400]], intro: [[0, 0], [5, 50], [7, 70.6]], answer: [[0, 70.6], [3, 76.5], [6.6, 76.6], [9, 96]] },
  actors: [{ kind: 'truck', color: 0xeeeeee, cab: 0xeeeeee, path: [[5.8, -5.6], [5.8, -400]], intro: [[0, 0]], answer: [[0, 0]] }]
});
