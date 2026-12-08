// Question 145: a solid centre line 1.1 must not be crossed, so a U-turn here is prohibited.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'solid', city: true, seed: 145 },
  duration: 7, answerDuration: 7,
  arrows: [{ path: [[1.6, 12], [1.6, 0], [0.8, -5], [-1, -5.5], [-1.8, -1], [-1.8, 6]], color: 'green' }],
  me: { path: [[1.45, 70], [1.45, -400]], intro: [[0, 0], [3.5, 30], [7, 50]], answer: [[0, 50], [3, 66], [7, 96]], blink: { intro: [[3, 'left']], answer: [[0, 'left'], [0.8, null]] } },
  actors: [{ kind: 'moto', color: 0x1d3557, path: [[-1.8, -300], [-1.8, 300]], intro: [[0, 200], [7, 290]], answer: [[0, 290], [7, 380]] }],
  badges: [{ ok: false, pos: [0, 1.6, -8], from: 0.3, to: 3, size: 1.2 }]
});
