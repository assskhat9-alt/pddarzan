// Question 302: (view from above) sign 5.8.1 allows only straight on from our lane, so paths "A", "B" and "C" are all prohibited.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, zebra: false, seed: 302 },
  duration: 6, answerDuration: 8,
  view: { look: [-1, 0, 6], offset: [1, 22, 26], fov: 48 },
  signs: [{ code: '5.8.1', x: 8.8, z: 11, size: 2.0 }],
  arrows: [
    { path: [[1.75, 13], [1.6, 11], [0.2, 9.6], [-2.6, 11], [-2.8, 15], [-2.6, 19]], label: 'A', labelAt: [-2.6, 21], color: 'green' },
    { path: [[1.75, 13], [1.7, 8], [0.4, 5], [-3, 6.5], [-5.4, 10], [-5.4, 16]], label: 'B', labelAt: [-6.8, 16], color: 'green' },
    { path: [[1.75, 13], [1.7, 6], [0.4, 2], [-4, -1.6], [-12, -1.75]], label: 'C', labelAt: [-13.6, -1.75], color: 'green' }
  ],
  actors: [
    { kind: 'suv', color: 0xf2b200, path: [[1.75, 17], [1.75, -300]], intro: [[0, 0]], answer: [[0, 0], [1.5, 1], [8, 48]] },
    { kind: 'truck', color: 0xf4f4f4, cab: 0xf4f4f4, path: [[5.25, 14], [5.25, -300]], intro: [[0, 0]], answer: [[0, 0]] }
  ],
  badges: [{ ok: false, pos: [-2.8, 2.2, 15], from: 0.3, to: 5, size: 0.9 }, { ok: false, pos: [-5.4, 2.2, 10], from: 0.3, to: 5, size: 0.9 }, { ok: false, pos: [-12, 2.2, -1.75], from: 0.3, to: 5, size: 0.9 }]
});
