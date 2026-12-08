// Question 314: overtaking into the oncoming lane is banned near the crest of a climb and wherever visibility is limited (Rule 81(6)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 314 },
  duration: 7, answerDuration: 7,
  arrows: [{ path: [[1.4, 22], [0.6, 14], [-1.6, 4], [-1.8, -6], [-1.8, -12]], color: 'yellow' }],
  me: { path: [[1.45, 90], [1.45, -900]], intro: [[0, 0], [7, 66]], answer: [[0, 66], [7, 112]] },
  actors: [{ kind: 'hatch', color: 0xd62828, path: [[1.75, 10], [1.75, -900]], intro: [[0, 0], [7, 40]], answer: [[0, 40], [7, 84]] }],
  labels: [{ text: 'көріну шектеулі', pos: [0, 3.2, -45], phase: 'both', size: 1.7 }],
  badges: [{ ok: false, pos: [-1.8, 2.8, -10], from: 0.3, to: 4.5, size: 1.1 }]
});
