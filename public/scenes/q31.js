// Question 31: bus stop (sign 5.12, yellow zigzag 1.17). The bus ahead of us turns right into the stop bay; passengers
// wait at the shelter, one hails us. Stopping to pick up a passenger in the stop zone is prohibited.
// We approach slowly (thinking about it) and drive on without stopping.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, center: 'double', city: true, seed: 31 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '5.12', x: 7.9, z: -9, size: 1.3 }],
  props: [
    { type: 'lot', x0: 7.0, x1: 10.3, z0: -12, z1: -60, y: 0.155 },         // the stop bay, cut into the pavement
    { type: 'busstop', x: 11.7, z: -16, rotY: 0 },
    { type: 'zigzag', x0: 6.55, x1: 6.95, z0: -12, z1: -58 }
  ],
  peds: [
    { x: 10.6, z: -12.5, rotY: Math.PI / 2, look: { top: 0x2b2d42 }, hand: true },
    { x: 11.2, z: -15, rotY: Math.PI / 2, look: { top: 0xe07a5f, h: 1.62 } },
    { x: 10.7, z: -17.5, rotY: Math.PI / 2, look: { top: 0x81b29a } },
    { x: 11.6, z: -13.5, rotY: Math.PI / 2, look: { top: 0xd9c24a, h: 1.68 } }
  ],
  me: { path: [[1.75, 45], [1.75, -400]], intro: [[0, 0], [7, 40]], answer: [[0, 40], [7, 92]] },
  actors: [
    // the bus ahead of us in the right lane starts turning into the stop bay at the end of the question clip
    { kind: 'bus', color: 0xc62828, path: [[5.25, 25], [5.25, -18], [6.6, -28], [8.2, -38], [8.6, -44], [8.6, -380]], intro: [[0, 0], [7, 45]], answer: [[0, 45], [3, 60], [5.5, 69.2], [7, 69.2]], blink: 'right' }
  ],
  badges: [{ ok: false, pos: [10.5, 4.2, -15], from: 0.4, size: 1.3 }]
});
