// Question 636: the emergency vehicle comes in the opposite carriageway — we continue in our lane without hindering it.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'up', 'up'], laneW: 3.6, center: 'double', city: true, seed: 636 },
  duration: 7, answerDuration: 8,
  me: { path: [[1.8, 100], [1.8, -900]], intro: [[0, 0], [7, 78]], answer: [[0, 78], [8, 168]] },
  actors: [{ kind: 'police', beacon: 'blue', lights: true, path: [[-1.8, -400], [-1.8, 400]], intro: [[0, 280], [7, 355]], answer: [[0, 355], [3, 400], [8, 480]] }]
});
