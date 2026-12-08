// Question 893: overtaking a bus on a narrow road: we keep our distance, wait until the oncoming lane is clear, and only then pull out.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 4.0, center: 'dashed', seed: 893 },
  duration: 7, answerDuration: 8,
  me: { path: [[1.9, 100], [1.9, 10], [-2.2, -10], [-2.2, -80], [1.9, -100], [1.9, -900]], intro: [[0, 0], [7, 80]], answer: [[0, 80], [2.5, 88], [8, 200]], blink: { answer: [[1.5, 'left'], [4, null], [5.8, 'right'], [7.4, null]] } },
  actors: [
    { kind: 'coach', color: 0xf4f4f4, path: [[2.1, 60], [2.1, -900]], intro: [[0, 0], [7, 70]], answer: [[0, 70], [8, 120]] },
    { kind: 'car', color: 0xd62828, lights: true, path: [[-2.1, -400], [-2.1, 400]], intro: [[0, 240], [7, 360]], answer: [[0, 360], [2, 410], [7, 520]] }
  ],
  labels: [{ text: 'қарсы жолақ бос болғанда', pos: [-2, 3.2, -40], from: 2.5, size: 1.3 }]
});
