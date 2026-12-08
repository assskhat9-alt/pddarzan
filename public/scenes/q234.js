// Question 234: on a green signal we first let the bus that is still crossing the junction finish (Rule 99) — start only after making sure it is safe.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', seed: 234 },
  duration: 7, answerDuration: 9,
  lights: [{ x: -3.9, z: 9.6, intro: [[0, 'red'], [6, 'redyellow']], answer: [[0, 'redyellow'], [0.8, 'green']] }, { x: 4.9, z: 10.1, intro: [[0, 'red'], [6, 'redyellow']], answer: [[0, 'redyellow'], [0.8, 'green']] }],
  me: { path: [[1.5, 52], [1.5, -300]], intro: [[0, 0], [3.5, 22], [7, 34]], answer: [[0, 34], [3.5, 38.6], [6, 48], [9, 70]] },
  actors: [{ kind: 'coach', color: 0xf4f4f4, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 128], [7, 146]], answer: [[0, 146], [2, 152], [4, 168], [9, 220]] }]
});
