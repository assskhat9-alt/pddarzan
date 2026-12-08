// Question 292: approaching a stopped vehicle with a flashing blue beacon we slow down so that we can stop at once if needed (Rule 42).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'up', 'up'], laneW: 3.5, center: 'double', city: true, seed: 292 },
  duration: 7, answerDuration: 8,
  peds: [{ x: 3.8, z: -5, rotY: Math.PI, look: { top: 0xc8f000, bottom: 0x1b2028, h: 1.85 } }],
  me: { path: [[1.75, 90], [1.75, -900]], intro: [[0, 0], [7, 74]], answer: [[0, 74], [3, 83], [6, 89], [8, 92]] },
  actors: [
    { kind: 'police', beacon: 'blue', path: [[5.25, 2], [5.25, -300]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' },
    { kind: 'suv', color: 0x1f4fa8, path: [[2.9, -14], [4.2, -20]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' }
  ],
  labels: [{ text: 'жылдамдықты азайту', pos: [1.75, 3.2, -8], from: 0.4, size: 1.0 }]
});
