// Question 121: centre line 1.11 is SOLID on our side — we may not cross it, so overtaking is prohibited.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: '11ours', seed: 121 },
  duration: 7, answerDuration: 8,
  me: { path: [[1.45, 90], [1.45, -900]], intro: [[0, 0], [7, 70]], answer: [[0, 70], [8, 134]], blink: { intro: [[4, 'left']], answer: [[0, 'left'], [0.8, null]] } },
  actors: [{ kind: 'suv', color: 0xc9ccd1, path: [[1.8, 68], [1.8, -900]], intro: [[0, 0], [7, 60]], answer: [[0, 60], [8, 124]] }],
  badges: [{ ok: false, pos: [-1.8, 2.2, 0], from: 0.3, to: 3.5, size: 1.2 }]
});
