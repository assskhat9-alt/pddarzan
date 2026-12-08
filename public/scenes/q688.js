// Question 688: the marked place is right beside the tram track: a stopped car would block the tram, so stopping is prohibited (Rule 87).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.6, center: 'double', city: true, seed: 688 },
  duration: 7, answerDuration: 7,
  props: [{ type: 'rails', x: 5.4, z0: 200, z1: -400 }],
  ghosts: [{ kind: 'car', x: 4.6, z: -11, label: '', labelDz: 3 }],
  arrows: [{ path: [[1.8, 4], [1.8, -2], [4.4, -9], [4.6, -11]], color: 'yellow' }],
  me: {
    path: [[1.8, 70], [1.8, -400]], intro: [[0, 0], [7, 62]], answer: [[0, 62], [7, 130]]
  },
  actors: [{ kind: 'tram', color: 0xb8312f, path: [[5.4, -25], [5.4, -400]], intro: [[0, 0], [7, 0.5]], answer: [[0, 0.5], [3, 1], [7, 30]] }],
  badges: [{ ok: false, pos: [4.6, 2.0, -11], from: 0.3, size: 1.1 }]
});
