// Question 256: motorway: stopping outside signed parking areas is allowed only when it is forced (Rule 118(3)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'median', 'up', 'up'], laneW: 3.75, seed: 256 },
  duration: 7, answerDuration: 7,
  gantries: [{ z: -4, x0: -9.5, x1: 9.5, items: [{ x: 1.9, code: '5.1', size: 2.6 }] }],
  arrows: [{ path: [[5.6, 18], [5.8, 8], [8.6, -2], [9.6, -8]], color: 'yellow' }],
  me: { path: [[5.6, 90], [5.6, -900]], intro: [[0, 0], [7, 66]], answer: [[0, 66], [7, 150]] },
  actors: [{ kind: 'truck', color: 0x2f6fd8, cab: 0x2f6fd8, lights: true, path: [[-5.6, -400], [-5.6, 400]], intro: [[0, 320], [7, 372]], answer: [[0, 372], [7, 470]] }],
  labels: [{ text: 'тек мәжбүрлі тоқтау', pos: [6, 3.0, -30], from: 0.4, size: 1.6 }],
  badges: [{ ok: false, pos: [9.2, 2.0, -6], from: 0.3, to: 3.5, size: 1.1 }]
});
