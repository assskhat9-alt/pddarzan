// Question 269: on a three-lane two-way road driving into the far-left (oncoming) lane is prohibited, so we may not overtake that way (Rule 62).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'up', 'up'], laneW: 3.5, center: 'dashed', seed: 269 },
  duration: 7, answerDuration: 7,
  arrows: [{ path: [[3.5, 24], [2.6, 15], [-1.5, 4], [-3.5, -4], [-3.5, -12]], color: 'yellow' }],
  me: { path: [[3.5, 100], [3.5, -900]], intro: [[0, 0], [7, 68]], answer: [[0, 68], [7, 118]], blink: { intro: [[3, 'left']], answer: [[0, 'left'], [1, null]] } },
  actors: [
    { kind: 'suv', color: 0x9aa0a6, path: [[0, 50], [0, -900]], intro: [[0, 0], [7, 40]], answer: [[0, 40], [7, 86]] },
    { kind: 'car', color: 0xf2f2f2, path: [[3.5, 46], [3.5, -900]], intro: [[0, 0], [7, 36]], answer: [[0, 36], [7, 80]] },
    { kind: 'car', color: 0x1f5fd1, lights: true, path: [[-3.5, -300], [-3.5, 300]], intro: [[0, 170], [7, 262]], answer: [[0, 262], [7, 352]] }
  ],
  badges: [{ ok: false, pos: [-3.5, 2.8, -8], from: 0.3, to: 4, size: 1.2 }]
});
