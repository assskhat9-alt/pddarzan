// Question 479: our signal permits and the bus from the left has red — making a U-turn we need not give way to it.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, zebra: false, seed: 479 },
  duration: 7, answerDuration: 10,
  lights: [{ x: 8.4, z: 9.8, intro: 'green' }, { x: -8.4, z: -9.8, intro: 'green' }, { x: -10.2, z: 8.2, rotY: -Math.PI / 2, intro: 'red' }],
  me: { path: [[1.75, 60], [1.75, 14], [1.4, 9], [0, 6.6], [-1.4, 9], [-1.75, 14], [-1.75, 60], [-1.75, 300]], intro: [[0, 0], [3.5, 22], [7, 36]], answer: [[0, 36], [3, 46], [7, 62], [10, 88]], blink: 'left' },
  actors: [{ kind: 'bus', color: 0x2f8fd8, path: [[-150, 5.25], [150, 5.25]], intro: [[0, 100], [7, 134]], answer: [[0, 134], [10, 134.3]] }],
  badges: [{ ok: true, pos: [-1.75, 2.8, 16], from: 1.5, to: 6, size: 1.0 }]
});
