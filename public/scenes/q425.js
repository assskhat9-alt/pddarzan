// Question 425: we face the chest or back of the officer: all movement is forbidden, so no left turn; his signal outranks the lights (Rule 33).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 425 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'officer', x: -0.4, z: 0.4, rotY: Math.PI / 2 + Math.PI / 2, pose: 'down' }],
  lights: [{ x: 4.9, z: 5.4, intro: 'yellow' }, { x: -4.9, z: -6, intro: 'yellow' }],
  me: { path: [[1.6, 60], [1.6, -300]], intro: [[0, 0], [3.5, 28], [7, 45]], answer: [[0, 45], [2.5, 50.8], [8, 51]], blink: 'left' },
  actors: [{ kind: 'moto', color: 0xa31d1d, path: [[-1.6, -300], [-1.6, -9]], intro: [[0, 270], [7, 289]], answer: [[0, 289], [8, 289.2]] }],
  badges: [{ ok: false, pos: [1.6, 2.8, -6], from: 0.8, to: 8, size: 1.1 }]
});
