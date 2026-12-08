// Question 331: (view from above) before a left turn the driver takes the leftmost lane; both paths start from the right lane, so both are prohibited (Rule 52).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, main: { lanes: 3, laneW: 3.5, center: 'double' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, seed: 331 },
  duration: 6, answerDuration: 8,
  view: { look: [-2, 0, 5], offset: [0, 32, 24], fov: 48 },
  props: [{ type: 'lanearrow', x: 1.75, z: 17, dirs: 'SL' }, { type: 'lanearrow', x: 5.25, z: 17, dirs: 'S' }, { type: 'lanearrow', x: 8.75, z: 17, dirs: 'S' }],
  arrows: [
    { path: [[8.75, 18], [6.5, 12], [2, 6], [-3, 1], [-8, -1.6], [-15, -1.75]], label: 'A', labelAt: [-17, -1.75], color: 'green' },
    { path: [[8.75, 18], [7.5, 13], [4, 9.5], [-2, 6.5], [-8, 5.4], [-15, 5.25]], label: 'B', labelAt: [-17, 5.25], color: 'green' }
  ],
  actors: [{ kind: 'car', color: 0xd62828, path: [[8.75, 21], [8.75, -300]], intro: [[0, 0]], answer: [[0, 0]], blink: 'left' }],
  badges: [{ ok: false, pos: [-11, 2.6, -1.7], from: 0.3, size: 1.3 }, { ok: false, pos: [-11, 2.6, 5.3], from: 0.3, size: 1.3 }]
});
