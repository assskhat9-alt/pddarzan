// Question 42 (side view): the load sticks out 1.7 m behind and is marked with the "Oversized load" sign.
// Allowed — in the dark it would also need a white light/reflector in front and red behind (Rule 163).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, seed: 42 },
  duration: 6, answerDuration: 7,
  view: { follow: 0, offset: [7.6, 1.0, 1.6], fov: 50, lookY: 1.7 },
  actors: [
    { kind: 'suv', color: 0x14161a, load: { len: 4.6, over: 1.7, flag: true }, path: [[1.8, 60], [1.8, -900]],
      intro: [[0, 0], [6, 42]], answer: [[0, 42], [7, 91]] }
  ],
  labels: [{ text: '1,7 м', actor: 0, h: 3.3, off: [0, 0, 3.3], phase: 'both', size: 0.6 }],
  badges: [{ ok: true, actor: 0, h: 4.3, from: 0.5, size: 0.9 }]
});
