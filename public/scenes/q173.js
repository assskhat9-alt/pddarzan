// Question 173: our lane arrow allows straight on and left; a U-turn only from the leftmost lane → straight or left. Answer: left.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'junction', main: { lanes: 3, laneW: 3.5, center: 'double' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, seed: 173 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'lanearrow', x: 1.75, z: 22, dirs: 'L' }, { type: 'lanearrow', x: 5.25, z: 22, dirs: 'SL' }, { type: 'lanearrow', x: 8.75, z: 22, dirs: 'SR' }],
  lights: [{ x: 11.8, z: 14.6, intro: 'green' }, { x: -11.8, z: -9, intro: 'green' }],
  me: { path: [[4.9, 70], [4.9, 16], [4.4, 8], [1.5, 1.5], [-6, -1.6], [-14, -1.75], [-300, -1.75]], intro: [[0, 0], [7, 46]], answer: [[0, 46], [3, 58], [8, 90]], blink: 'left' },
  actors: [{ kind: 'car', color: 0x2f4fa8, path: [[1.75, 60], [1.75, 16], [1.2, 8], [-2, 2], [-12, 5.25], [-300, 5.25]], intro: [[0, 0], [7, 46]], answer: [[0, 46], [8, 92]], blink: 'left' }]
});
