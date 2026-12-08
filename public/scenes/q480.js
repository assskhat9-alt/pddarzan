// Question 480: the main signal is red and the arrow permits a left turn — which also permits a U-turn (Rule 25).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, zebra: false, seed: 480 },
  duration: 7, answerDuration: 9,
  lights: [{ x: 8.4, z: 9.8, arrow: true, intro: 'red', arrowIntro: true, answer: 'red', arrowAnswer: true }, { x: -8.4, z: -9.8, intro: 'red' }],
  arrows: [{ path: [[1.75, 17], [1.6, 11], [0.2, 6.4], [-4, 3], [-5, -1.75], [-13, -1.75]], color: 'green' }, { path: [[1.75, 17], [1.4, 12], [0, 10], [-1.6, 12], [-1.75, 20]], color: 'green' }],
  me: { path: [[1.75, 60], [1.75, 12], [1.6, 8], [0.2, 4], [-4, 0], [-12, -1.75], [-300, -1.75]], intro: [[0, 0], [3.5, 22], [7, 36]], answer: [[0, 36], [3, 50], [6, 66], [9, 90]], blink: 'left' },
  actors: [{ kind: 'bus', color: 0x2f8fd8, path: [[-150, 5.25], [150, 5.25]], intro: [[0, 134]], answer: [[0, 134]] }],
  badges: [{ ok: false, pos: [1.75, 2.8, -14], from: 0.3, to: 4, size: 1.0 }, { ok: true, pos: [-12, 2.4, -1.75], from: 0.8, to: 4.5, size: 1.0 }, { ok: true, pos: [-1.75, 2.4, 20], from: 0.8, to: 4.5, size: 0.9 }]
});
