// Question 85: an organised convoy of buses with an escort car — crossing it or taking a place in it is
// prohibited (Rule 12(7)), so neither trajectory is allowed. Answer clip: we stay behind the convoy.
import { driveScene } from './tpl-drive.js';

const V = 15.5;   // m/s
const bus = (z0) => ({ kind: 'coach', color: 0xf4f6f8, lights: true, path: [[1.8, z0], [1.8, -1500]], intro: [[0, 0], [7, 7 * V]], answer: [[0, 7 * V], [8, 15 * V]] });
export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, seed: 85 },
  duration: 7, answerDuration: 8,
  arrows: [{ path: [[1.2, 12], [-1.4, 5], [-1.8, -4], [0.6, -9.5], [1.6, -11.5]], label: 'A', labelAt: [-2.6, 0], color: 'white' }, { path: [[1.2, 12], [-1.6, 4], [-1.8, -40], [1.0, -48]], label: 'B', labelAt: [-2.6, -30], color: 'white' }],
  me: { path: [[1.45, 130], [1.45, -1500]], intro: [[0, 0], [7, 7 * V + 6]], answer: [[0, 7 * V + 6], [8, 15 * V + 6]], blink: { intro: [[4, 'left']], answer: [[0, 'left'], [1, null]] } },
  actors: [
    bus(108), bus(94), bus(80),
    { kind: 'police', beacon: 'blue', lights: true, path: [[1.8, 64], [1.8, -1500]], intro: [[0, 0], [7, 7 * V]], answer: [[0, 7 * V], [8, 15 * V]] }
  ],
  badges: [{ ok: false, pos: [-1.8, 2.6, 0], from: 0.3, to: 3.5, size: 1.2 }]
});
