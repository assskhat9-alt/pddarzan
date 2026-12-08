// Question 577: stopping here is required by traffic control or the road situation — it is not a "forced stop" (Rule 1).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'up', 'up'], laneW: 3.5, center: 'double', city: true, seed: 577 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'triangle', x: 1.75, z: -4 }],
  peds: [{ x: 3.7, z: -8, rotY: Math.PI, look: { top: 0xc8f000, bottom: 0x1b2028, h: 1.85 } }],
  me: { path: [[1.75, 70], [1.75, -300]], intro: [[0, 0], [7, 52]], answer: [[0, 52], [3, 64], [5, 66], [8, 66.1]] },
  actors: [{ kind: 'suv', color: 0x1f4fa8, path: [[1.4, -12], [2.4, -18]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' },
    { kind: 'police', beacon: 'blue', path: [[5.25, -8], [5.25, -300]], intro: [[0, 0]], answer: [[0, 0]] }],
  labels: [{ text: 'мәжбүрлі тоқтау емес', pos: [1.5, 3.4, -6], from: 0.4, size: 1.0 }],
  badges: [{ ok: false, pos: [1.5, 2.4, -6], from: 3, size: 1.1 }]
});
