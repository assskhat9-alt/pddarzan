// Question 359: the dark car is in a right-turn-only lane with the green arrow lit — it must turn right.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, seed: 359 },
  duration: 6, answerDuration: 8,
  view: { look: [3, 0, 18], offset: [-9, 12, 22], fov: 48 },
  props: [{ type: 'lanearrow', x: 5.25, z: 26, dirs: 'R' }, { type: 'lanearrow', x: 1.75, z: 26, dirs: 'S' }],
  lights: [{ x: 8.4, z: 9.8, arrow: true, intro: 'red', arrowIntro: true, answer: 'red', arrowAnswer: true }],
  actors: [
    { kind: 'hatch', color: 0x15181d, path: [[5.25, 21], [5.25, 11], [6.4, 8], [9, 5.8], [13, 5.25], [200, 5.25]], intro: [[0, 0]], answer: [[0, 0], [1, 0.4], [4, 20], [8, 56]], blink: 'right' },
    { kind: 'suv', color: 0xf2f2f2, path: [[5.25, 28.5], [5.25, -300]], intro: [[0, 0]], answer: [[0, 0]], blink: 'right' }
  ],
  badges: [{ ok: true, pos: [12, 2.6, 5.25], from: 1.5, size: 1.1 }]
});
