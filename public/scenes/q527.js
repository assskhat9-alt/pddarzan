// Question 527: during short road works sign 1.23 may stand 10–15 m before the work site.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 4.2, center: 'dashed', city: true, seed: 527 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '1.23', x: 1.0, z: -2, size: 1.1, poleH: 0.5 }],
  props: [{ type: 'roadworks', x0: 0.4, x1: 4.0, z: -16, len: 6, coneX: 0.4 }],
  peds: [{ x: 2.4, z: -19, rotY: 2.2, look: { top: 0xf28c28, bottom: 0x2b2d42 } }],
  labels: [{ text: '10–15 м', pos: [2.2, 2.6, -9], phase: 'both', size: 0.9 }],
  me: { path: [[2.1, 80], [2.1, 18], [-0.8, 4], [-0.8, -30], [2.1, -44], [2.1, -400]], intro: [[0, 0], [7, 73.4]], answer: [[0, 73.4], [3, 90], [7, 138]] }
});
