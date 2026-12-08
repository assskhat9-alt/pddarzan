// Question 689: there is enough room between the marked place and the tram track, so stopping is allowed if it does not hinder the tram (Rule 87).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down', 'down'], laneW: 3.6, center: 'double', city: true, seed: 689 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'rails', x: 7.2, z0: 200, z1: -400 }],
  ghosts: [{ kind: 'car', x: 3.6, z: -22, label: '', labelDz: 3 }],
  arrows: [{ path: [[0, 4], [0, -10], [3.6, -22]], color: 'yellow' }],
  me: {
    path: [[0, 70], [0, 20], [1.4, 0], [3.6, -14], [3.6, -18]], intro: [[0, 0], [7, 60]], answer: [[0, 60], [5, 86], [7, 88]],
    blink: { intro: [[4, 'right']], answer: [[0, 'right'], [5, null]] }
  },
  actors: [{ kind: 'tram', color: 0xb8312f, path: [[7.2, -24], [7.2, -400]], intro: [[0, 0], [7, 1]], answer: [[0, 1], [8, 40]] }],
  badges: [{ ok: true, pos: [3.6, 2.0, -22], from: 5, size: 1.1 }]
});
