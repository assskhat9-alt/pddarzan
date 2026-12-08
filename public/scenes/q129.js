// Question 129: sign 3.27 "No stopping" with the zone plate and the yellow kerb line 1.4 mark where stopping is
// prohibited — place "A". Place "B" is outside that zone, so stopping there is not prohibited.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, center: 'double', city: true, seed: 129 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '3.27', plates: ['arrowdown'], x: 8.2, z: -10, size: 1.3 }],
  props: [{ type: 'yellowline', x: 6.6, z0: 28, z1: -10 }],
  ghosts: [{ kind: 'car', x: 5.7, z: 10, label: 'A', labelDz: 3 }, { kind: 'car', x: 5.7, z: -20, label: 'B', labelDz: 3 }],
  me: {
    path: [[4.9, 90], [4.9, 30], [5.6, 0], [5.7, -18], [5.7, -22]],
    intro: [[0, 0], [7, 87.8]], answer: [[0, 87.8], [3, 97.18], [6, 104], [8, 108]],
    blink: { intro: [[4, 'right']], answer: [[0, 'right'], [6, null]] }
  },
  badges: [{ ok: false, pos: [5.6, 1.8, 10], from: 0.3, to: 3, size: 1.1 }, { ok: true, pos: [5.6, 1.8, -20], from: 0.3, size: 1.1 }]
});
