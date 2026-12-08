// Question 727: in a town drivers give way to a bus pulling out of a stop, but we start only after making sure the car is really giving way (Rule 99).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down', 'down'], laneW: 3.75, center: 'dashed', city: true, seed: 727 },
  duration: 6, answerDuration: 8,
  signs: [{ code: '5.12', x: 7.4, z: -24, size: 1.6 }],
  me: { path: [[4.0, 0], [3.75, -10], [3.75, -400]], intro: [[0, 15.8]], answer: [[0, 15.8], [4.4, 15.84], [8, 26]], blink: { intro: 'left', answer: [[0, 'left'], [6, null]] } },
  actors: [
    { kind: 'car', color: 0xd62828, path: [[3.75, 120], [3.75, -400]], intro: [[0, 0], [6, 90]], answer: [[0, 90], [2.5, 104], [3.5, 106], [8, 106.1]] }
  ],
  labels: [{ text: 'жол беретініне көз жеткізу', pos: [3, 3.0, -24], from: 0.3, to: 4.4, size: 1.3 }]
});
