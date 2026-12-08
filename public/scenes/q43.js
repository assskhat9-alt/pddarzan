// Question 43 (side view): the load sticks out 1.2 m behind (more than 1 m) and is NOT marked with the
// "Oversized load" sign → not allowed (Rule 163).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, seed: 43 },
  duration: 6, answerDuration: 7,
  view: { follow: 0, offset: [7.6, 1.0, 1.4], fov: 50, lookY: 1.7 },
  actors: [
    { kind: 'suv', color: 0x14161a, load: { len: 4.2, over: 1.2, flag: false }, path: [[1.8, 60], [1.8, -900]],
      intro: [[0, 0], [6, 42]], answer: [[0, 42], [7, 91]] }
  ],
  labels: [{ text: '1,2 м', actor: 0, h: 3.3, off: [0, 0, 3.05], phase: 'both', size: 0.6 }],
  badges: [{ ok: false, actor: 0, h: 4.3, from: 0.5, size: 0.9 }]
});
