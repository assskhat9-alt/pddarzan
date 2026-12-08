// Question 429: learner driving is prohibited on motorways and on roads marked 5.3 (Rules 118(6), 120).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'median', 'up', 'up', 'up'], laneW: 3.6, seed: 429 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '5.3', x: 13.0, z: -6, size: 2.2 }],
  me: { path: [[3.6, 90], [3.6, -900]], intro: [[0, 0], [7, 82.4]], answer: [[0, 82.4], [7, 150]] },
  actors: [
    { kind: 'learner', color: 0xd62828, path: [[7.2, 62], [7.2, -900]], intro: [[0, 0], [7, 66]], answer: [[0, 66], [7, 138]] },
    { kind: 'coach', color: 0xf2a30f, lights: true, path: [[-5.4, -300], [-5.4, 300]], intro: [[0, 200], [7, 276]], answer: [[0, 276], [7, 380]] }
  ],
  badges: [{ ok: false, actor: 0, h: 3.0, from: 0.4, size: 1.1 }]
});
