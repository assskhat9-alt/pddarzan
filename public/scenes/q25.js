// Question 25: the van is parked with its wheels on the sidewalk edge — only cars, motorcycles,
// mopeds and bicycles may park that way (Rule 85). 3 m remain to the solid line, which is fine.
// Answer clip: ✕ over the van as we drive past.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'solid', city: true, seed: 25 },
  duration: 7, answerDuration: 7,
  labels: [{ text: '3 м', pos: [1.9, 1.0, -9], phase: 'both', size: 0.6 }],
  me: { path: [[1.2, 70], [1.2, -300]], intro: [[0, 0], [7, 60]], answer: [[0, 60], [3, 68], [7, 74]] },
  actors: [
    { kind: 'van', color: 0xe07a2e, y: 0.15, path: [[4.3, -9], [4.3, -300]], intro: [[0, 0]], answer: [[0, 0]] }
  ],
  badges: [{ ok: false, actor: 0, from: 0.4, h: 3.6, size: 1.2 }]
});
