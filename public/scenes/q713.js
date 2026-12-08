// Question 713: unregulated crossing: people are on it, so we stop and let them cross (Rule 99).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.6, center: 'double', seed: 713 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '5.19.1', x: 8.4, z: -10, size: 1.2 }, { code: '5.19.1', x: -8.4, z: -14, rotY: Math.PI, size: 1.2 }],
  props: [{ type: 'zebra', z: -12, x0: -7.2, x1: 7.2 }],
  peds: [{ x: -6.2, z: -12.6, rotY: -Math.PI / 2, walk: [1.0, 0], look: { top: 0x1d3557 } }, { x: 8.0, z: -11.4, rotY: Math.PI / 2, walk: [-0.9, 0], look: { top: 0x8ecae6 } }, { x: -4.4, z: -11.8, rotY: -Math.PI / 2, walk: [0.95, 0], look: { top: 0xf1faee } }],
  me: { path: [[1.6, 70], [1.6, -400]], intro: [[0, 0], [5, 52], [7, 70.2]], answer: [[0, 70.2], [2.6, 76.5], [4.4, 76.6], [8, 104]] }
});
