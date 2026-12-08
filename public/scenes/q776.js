// Question 776: we stop 35 m before the bus stop — far more than the required 15 m — so stopping here breaks no rule (Rule 87).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', city: true, seed: 776 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '5.12', x: 4.6, z: -34, size: 2.2 }],
  props: [{ type: 'busstop', x: 7.2, z: -44, rotY: 0 }],
  peds: [{ x: 6.8, z: -6, rotY: 3.2, look: { top: 0xe76f51 } }, { x: 7.4, z: -8, rotY: 3.0, look: { top: 0x3a86ff } }],
  me: { path: [[1.8, 70], [1.8, 24], [2.6, 12], [2.6, -2]], intro: [[0, 0], [7, 73.8]], answer: [[0, 73.8], [4, 89.8], [5.5, 92.4], [7, 92.5]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [5.5, null]] } },
  actors: [{ kind: 'bus', color: 0x2a6bff, path: [[2.4, -46], [2.4, -400]], intro: [[0, 0]], answer: [[0, 0]], blink: 'right' }],
  labels: [{ text: '35 м > 15 м', pos: [2.6, 2.6, -24], from: 4.5, size: 1.3 }],
  badges: [{ ok: true, pos: [2.6, 2.4, -6], from: 5.5, size: 1.0 }]
});
