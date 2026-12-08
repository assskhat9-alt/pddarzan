// Question 125: a police car with blue/red beacons and siren may deviate from signs and signals (Rule 40),
// so it may go in any direction — here it turns left although the sign allows only straight or right.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 125 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '4.1.4', x: 4.6, z: 9 }],
  lights: [{ x: 4.8, z: 6.6, intro: 'red' }, { x: -4.8, z: -6, intro: 'red' }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 26], [7, 42]], answer: [[0, 42], [2.4, 46.6], [8, 46.7]] },
  actors: [{ kind: 'police', beacon: 'blue', lights: true,
    path: [[1.75, 42], [1.75, 8], [1.4, 4], [0.4, 0.5], [-3, -1.4], [-12, -1.75], [-150, -1.75]],
    intro: [[0, 0], [3.5, 22], [7, 34]], answer: [[0, 34], [2, 42], [4, 56], [8, 90]], blink: 'left' }],
  badges: [{ ok: true, actor: 0, h: 2.6, from: 1.5, to: 5, size: 0.9 }]
});
