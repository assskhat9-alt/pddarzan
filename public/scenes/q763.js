// Question 763: bicycles are not allowed on a motorway (sign 5.1) (Rule 76).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'median', 'down', 'down'], laneW: 3.75, seed: 763 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '5.1', x: 9.6, z: -24, size: 1.8 }],
  me: { path: [[1.9, 90], [1.9, -900]], intro: [[0, 0], [7, 103]], answer: [[0, 103], [7, 180]] },
  actors: [
    { kind: 'bicycle', path: [[5.6, -30], [5.6, -900]], intro: [[0, 0], [7, 30]], answer: [[0, 30], [7, 60]] },
    { kind: 'coach', color: 0xf2a900, lights: true, path: [[-5.6, -400], [-5.6, 400]], intro: [[0, 260], [7, 330]], answer: [[0, 330], [7, 420]] },
    { kind: 'car', color: 0xf4f4f4, lights: true, path: [[-1.9, -400], [-1.9, 400]], intro: [[0, 280], [7, 380]], answer: [[0, 380], [7, 480]] }
  ],
  badges: [{ ok: false, actor: 0, h: 2.4, from: 0.3, size: 1.1 }]
});
