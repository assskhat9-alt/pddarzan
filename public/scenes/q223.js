// Question 223: sign 4.1.4 has plate 7.4 (trucks only), so it does not bind us; but a right turn must start from the rightmost lane — only A, B and C are allowed.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, seed: 223 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '4.1.4', plates: ['7.4.truck'], x: 0, z: 12, size: 0.8, y: 0 }],
  arrows: [
    { path: [[1.75, 19], [1.6, 11], [0, 5], [-4, 2.2], [-6, -1.75], [-12, -1.75]], label: 'A', labelAt: [-9.5, 2.6], color: 'yellow' },
    { path: [[1.75, 19], [1.6, 9], [0.6, 1], [-3, -4.6], [-12, -5.25]], label: 'B', labelAt: [-8, -6.5], labelY: 2.6, color: 'yellow' },
    { path: [[1.75, 19], [1.75, -15]], label: 'C', labelAt: [2.4, -17], color: 'yellow' },
    { path: [[1.75, 19], [2.1, 11], [4.5, 6.4], [9, 5.25], [13, 5.25]], label: 'D', labelAt: [14.4, 4.4], color: 'yellow' }
  ],
  me: { path: [[1.75, 66], [1.75, -400]], intro: [[0, 0], [7, 45.2]], answer: [[0, 45.2], [3, 58], [8, 100]] },
  actors: [{ kind: 'car', color: 0xc9ccd1, path: [[-1.75, -300], [-1.75, 300]], intro: [[0, 200], [7, 252]], answer: [[0, 252], [8, 252.4]] }],
  badges: [{ ok: false, pos: [12, 2.4, 5.25], from: 0.3, to: 3.5, size: 1.1 }]
});
