// Question 191: sign 4.1.1 "Straight ahead" on the island before the junction — left turn (A) and U-turn (B)
// are forbidden, only C (straight on) is allowed.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 1, laneW: 3.5, center: 'double' }, zebra: false, seed: 191 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '4.1.1', x: 0, z: 10 }, { code: '4.1.1', x: 4.6, z: 9 }],
  arrows: [
    { path: [[1.6, 13], [1.4, 5], [0.6, 1.2], [-3, -1.3], [-12, -1.75]], label: 'A', labelAt: [-14, -1.2], color: 'green' },
    { path: [[1.6, 13], [1.3, 3], [0.2, 0.4], [-1.3, 1.6], [-1.75, 6], [-1.75, 14]], label: 'B', labelAt: [-2.4, 7.5], color: 'green' },
    { path: [[1.6, 13], [1.75, -14]], label: 'C', labelAt: [2.6, -15.5], color: 'green' }
  ],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 26], [7, 40]], answer: [[0, 40], [3, 56], [8, 100]] },
  actors: [{ kind: 'taxi', color: 0xf2c230, path: [[-1.75, -150], [-1.75, 150]], intro: [[0, 70], [7, 110]], answer: [[0, 110], [8, 170]] }],
  badges: [{ ok: false, pos: [-12, 2.0, -1.75], from: 0.2, to: 3, size: 0.9 }, { ok: false, pos: [-1.75, 2.0, 12], from: 0.2, to: 3, size: 0.9 }, { ok: true, pos: [1.75, 2.0, -14], from: 0.2, to: 3, size: 0.9 }]
});
