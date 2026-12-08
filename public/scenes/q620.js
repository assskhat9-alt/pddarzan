// Question 620: a U-turn on a level crossing is prohibited (Rule 58).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', railway: -30, seed: 620 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '1.2', x: 5.8, z: -8, size: 1.2 }, { code: '1.3.1', x: 5.4, z: -20, size: 1.3 }],
  arrows: [{ path: [[1.4, -20], [1.2, -26], [0, -30], [-1.4, -27], [-1.8, -20]], color: 'yellow' }],
  me: { path: [[1.4, 62], [1.4, -300]], intro: [[0, 0], [7, 62.2]], answer: [[0, 62.2], [3, 66], [8, 108]] },
  badges: [{ ok: false, pos: [0, 3.0, -30], from: 0.3, to: 6, size: 1.2 }]
});
