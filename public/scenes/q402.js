// Question 402: the red X over the reversible lane forbids driving in it — overtaking along that path is prohibited (Rule 29).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'rev', 'down'], city: true, seed: 402 },
  duration: 7, answerDuration: 7,
  laneSignals: [{ x: 0, z: 8, h: 4.4, intro: 'x' }, { x: 3.6, z: 8, h: 4.4, intro: 'down' }],
  gantries: [{ z: 8, x0: -7, x1: 7, items: [] }],
  arrows: [{ path: [[3.6, 24], [2.8, 17], [0.4, 10], [0, 0], [0.6, -6], [2.8, -12], [3.6, -18]], color: 'blue' }],
  me: { path: [[3.6, 90], [3.6, -900]], intro: [[0, 0], [7, 64]], answer: [[0, 64], [7, 100]], blink: { intro: [[4, 'left']], answer: [[0, null]] } },
  actors: [{ kind: 'suv', color: 0xa7adb3, path: [[3.6, 8], [3.6, -900]], intro: [[0, 0], [7, 22]], answer: [[0, 22], [7, 56]] }],
  badges: [{ ok: false, pos: [0, 2.4, -2], from: 0.3, to: 4.5, size: 1.1 }]
});
