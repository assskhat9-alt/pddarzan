// Question 271: (side view) nobody behind has started overtaking — the red car may overtake the tractor after making sure it does not hinder oncoming traffic.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', seed: 271 },
  duration: 6, answerDuration: 9,
  view: { follow: 1, offset: [-13, 10, 27], fov: 48 },
  actors: [
    { kind: 'car', color: 0xd62828, path: [[1.8, 0], [1.8, -34], [-1.8, -46], [-1.8, -80], [1.8, -94], [1.8, -900]], intro: [[0, 0], [6, 30]], answer: [[0, 30], [3, 56], [6, 96], [9, 126]], blink: { intro: 'left', answer: [[0, 'left'], [5, 'right'], [8, null]] } },
    { kind: 'semi', color: 0xd62828, cab: 0xf4f4f4, path: [[1.8, 24], [1.8, -900]], intro: [[0, 0], [6, 30]], answer: [[0, 30], [9, 66]] },
    { kind: 'tractor', color: 0xc0281e, path: [[1.8, -16], [1.8, -900]], intro: [[0, 0], [6, 24]], answer: [[0, 24], [9, 56]] }
  ],
  badges: [{ ok: true, actor: 0, h: 3.2, from: 0.4, to: 3, size: 1.1 }]
});
