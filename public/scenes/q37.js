// Question 37: stopping at the bus stop (sign 5.12) to pick up a passenger is prohibited.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 1, laneW: 3.5, center: 'dashed' }, zebra: false, seed: 37 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '5.12', x: 7.9, z: 24, size: 1.0 }],
  props: [{ type: 'busstop', x: 9.4, z: 18 }],
  peds: [
    { x: 8.0, z: 21, rotY: -Math.PI / 2, look: { top: 0x2b2d42 } },
    { x: 9.4, z: 16, rotY: -Math.PI / 2, look: { top: 0xe07a5f, h: 1.62 } },
    { x: 9.0, z: 14, rotY: -Math.PI / 2, look: { top: 0x81b29a } }
  ],
  me: { path: [[4.9, 110], [4.9, -400]], intro: [[0, 0], [7, 77.6]], answer: [[0, 77.6], [7, 120]] },
  badges: [{ ok: false, pos: [7.2, 3.8, 18], from: 0.4, to: 3.5, size: 1.3 }]
});
