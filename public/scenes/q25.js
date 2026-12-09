// Question 25: the van is parked with its wheels on the sidewalk edge — only cars, motorcycles,
// mopeds and bicycles may park that way (Rule 85). 3 m remain to the solid line, which is fine.
// Answer clip: ✕ over the van as we drive past.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'solid', city: true, seed: 25 },
  duration: 7, answerDuration: 7,
  // as in the picture: a yellow arrow on the road from the solid centre line to the van's side, marked 3 m
  props: [{ type: 'dimension', x0: 0.15, x1: 3.3, z: -5.6 }],
  labels: [{ text: '3 м', pos: [1.7, 0.9, -5.6], phase: 'both', size: 0.85 }],
  me: { path: [[1.2, 70], [1.2, -300]], intro: [[0, 0], [3.5, 40], [7, 66]], answer: [[0, 66], [3, 74], [7, 82]] },
  actors: [
    { kind: 'van', color: 0xe07a2e, y: 0.15, path: [[4.3, -9], [4.3, -300]], intro: [[0, 0]], answer: [[0, 0]] }
  ],
  badges: [{ ok: false, actor: 0, from: 0.4, h: 3.6, size: 1.2 }]
});
