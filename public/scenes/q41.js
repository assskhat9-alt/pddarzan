// Question 41: outside a town, on a road with a dividing strip, cars may drive up to 110 km/h (Rule 74(1)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'median', 'down', 'down'], laneW: 3.6, seed: 41 },
  duration: 7, answerDuration: 8,
  me: { path: [[3.25, 200], [3.25, -1500]], intro: [[0, 0], [7, 175]], answer: [[0, 175], [2, 228], [4, 287], [8, 410]] },
  actors: [
    { kind: 'coach', color: 0xc62828, path: [[7.2, 60], [7.2, -1500]], intro: [[0, 0], [7, 140]], answer: [[0, 140], [8, 300]] },
    { kind: 'car', color: 0xd8dade, lights: true, path: [[-5.4, -900], [-5.4, 900]], intro: [[0, 500], [7, 680]], answer: [[0, 680], [8, 900]] }
  ]
});
