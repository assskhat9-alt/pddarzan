// Question 268: the middle lane of a three-lane two-way road may be entered to overtake, pass an obstacle, turn left or make a U-turn.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'up', 'up'], laneW: 3.5, center: 'dashed', seed: 268 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '1.19', x: 7.4, z: 14, size: 1.2 }],
  me: { path: [[3.5, 100], [3.5, 40], [0, 24], [0, -26], [3.5, -42], [3.5, -900]], intro: [[0, 0], [7, 68]], answer: [[0, 68], [3, 102], [5.5, 134], [8, 166]], blink: { intro: [[3, 'left']], answer: [[0, 'left'], [3.5, 'right'], [6.5, null]] } },
  actors: [
    { kind: 'suv', color: 0x23418f, path: [[3.5, 54], [3.5, -900]], intro: [[0, 0], [7, 42]], answer: [[0, 42], [8, 90]] },
    { kind: 'suv', color: 0xf2f2f2, lights: true, path: [[-3.5, -300], [-3.5, 300]], intro: [[0, 200], [7, 270]], answer: [[0, 270], [8, 350]] }
  ],
  badges: [{ ok: true, pos: [0, 2.8, 4], from: 0.2, to: 2.2, size: 1.1 }]
});
