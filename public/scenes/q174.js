// Question 174: we are in the leftmost lane with a straight+left arrow — straight, left or U-turn. Answer: U-turn.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'junction', main: { lanes: 3, laneW: 3.5, center: 'double' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, seed: 174 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'lanearrow', x: 1.75, z: 22, dirs: 'SL' }, { type: 'lanearrow', x: 5.25, z: 22, dirs: 'S' }, { type: 'lanearrow', x: 8.75, z: 22, dirs: 'R' }],
  lights: [{ x: 11.8, z: 14.6, intro: 'green' }, { x: -11.8, z: -9, intro: 'green' }],
  me: { path: [[1.4, 70], [1.4, 16], [0.8, 6], [-1.5, 2], [-3.5, 5], [-3.5, 14], [-3.5, 300]], intro: [[0, 0], [7, 46]], answer: [[0, 46], [3, 56], [8, 90]], blink: 'left' },
  actors: [{ kind: 'car', color: 0xe9c46a, path: [[-5.25, -200], [-5.25, 300]], intro: [[0, 150], [7, 188]], answer: [[0, 188], [8, 300]] },
    { kind: 'car', color: 0xf2f2f2, path: [[5.25, -14], [5.25, -300]], intro: [[0, 0], [7, 26]], answer: [[0, 26], [8, 110]] },
    { kind: 'car', color: 0x2f6fd8, path: [[9.0, -18], [9.0, -300]], intro: [[0, 0]], answer: [[0, 0]] }]
});
