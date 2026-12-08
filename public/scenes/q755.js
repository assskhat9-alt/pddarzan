// Question 755: the officer raises his arm: movement is forbidden for everyone in every direction, even on green (Rule 33).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 755 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'officer', x: -0.4, z: 0.4, rotY: Math.PI, pose: 'up' }],
  lights: [{ x: 4.9, z: 5.4, intro: 'green' }, { x: -4.9, z: -6, intro: 'green' }],
  me: { path: [[1.6, 60], [1.6, -300]], intro: [[0, 0], [3.5, 28], [7, 45]], answer: [[0, 45], [2.5, 50.8], [8, 51]] },
  actors: [{ kind: 'taxi', path: [[-1.75, -40], [-1.75, 300]], intro: [[0, 0], [7, 22]], answer: [[0, 22], [2.5, 26], [8, 26.1]] }],
  badges: [{ ok: false, pos: [1.6, 2.8, -6], from: 0.8, to: 8, size: 1.1 }]
});
