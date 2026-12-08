// Question 475: (side view) sign 2.3.1: the car is on the main road going straight, so overtaking the bus at this junction is allowed.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, buildings: false, sidewalks: false, lamps: false, seed: 475 },
  duration: 6, answerDuration: 9,
  view: { look: [0, 0, 2], offset: [-18, 15, 22], fov: 48 },
  signs: [{ code: '2.3.1', x: 5.2, z: 12, size: 2.0 }],
  actors: [
    { kind: 'suv', color: 0xf4f4f4, path: [[1.75, 20], [1.75, 14], [-1.75, 6], [-1.75, -26], [1.75, -36], [1.75, -300]], intro: [[0, 0]], answer: [[0, 0], [2, 10], [5, 44], [9, 90]], blink: 'left' },
    { kind: 'bus', color: 0xf4f4f4, path: [[1.75, 3], [1.75, -300]], intro: [[0, 0]], answer: [[0, 0], [9, 28]] }
  ],
  badges: [{ ok: true, actor: 0, h: 3.0, from: 0.4, to: 4, size: 1.0 }]
});
