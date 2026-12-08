// Question 439: (side view) the car moves into the neighbouring lane keeping its direction — that is a lane change.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'up', 'up'], laneW: 3.6, center: 'double', city: true, seed: 439 },
  duration: 6, answerDuration: 8,
  view: { look: [2.4, 0, -2], offset: [-10, 11, 17], fov: 48 },
  arrows: [{ path: [[3.6, -2.5], [3.0, -6], [0.6, -11], [0, -15], [0, -20]], color: 'blue' }],
  actors: [
    { kind: 'hatch', color: 0xd62828, path: [[3.6, 1], [3.6, -1], [0, -11], [0, -300]], intro: [[0, 0]], answer: [[0, 0], [4, 22], [8, 46]], blink: 'left' },
    { kind: 'bus', color: 0xf4f4f4, path: [[3.6, -18], [3.6, -300]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' }
  ],
  labels: [{ text: 'қайта тұру', actor: 0, h: 3.0, from: 0.5, size: 1.1 }]
});
