// Question 489: the bus stands just beyond the crossing — driving on now would leave us stopped on the rails, which is prohibited (Rule 115(4)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', railway: -16, seed: 489 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '1.3.1', x: 5.4, z: -9, size: 1.2 }, { code: '1.3.1', x: -5.4, z: -23, rotY: Math.PI, size: 1.2 }],
  me: { path: [[1.4, 56], [1.4, -300]], intro: [[0, 0], [7, 52]], answer: [[0, 52], [2.5, 58.5], [7, 59]] },
  actors: [{ kind: 'bus', color: 0xc23b78, path: [[1.7, -26], [1.7, -300]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' }],
  badges: [{ ok: false, pos: [1.4, 3.0, -15], from: 0.5, to: 6.5, size: 1.1 }]
});
