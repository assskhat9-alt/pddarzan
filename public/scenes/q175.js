// Question 175: we drive straight without changing lanes; the red car wants to move into our lane — it must give way (Rule 51).
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, city: true, seed: 175 },
  duration: 7, answerDuration: 8,
  me: { path: [[1.4, 90], [1.4, -900]], intro: [[0, 0], [7, 70]], answer: [[0, 70], [8, 150]] },
  actors: [
    { kind: 'hatch', color: 0xd62828, path: [[5.25, 70], [5.25, -20], [1.75, -45], [1.75, -900]], intro: [[0, 0], [7, 58]], answer: [[0, 58], [3, 74], [8, 118]], blink: 'left' },
    { kind: 'car', color: 0xf2f2f2, path: [[1.75, 66], [1.75, -900]], intro: [[0, 0], [7, 75]], answer: [[0, 75], [8, 160]] },
    { kind: 'van', color: 0xf4f4f4, path: [[5.25, 40], [5.25, -900]], intro: [[0, 0], [7, 55]], answer: [[0, 55], [8, 130]] }
  ]
});
