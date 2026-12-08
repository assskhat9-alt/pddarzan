// Question 66: car with a trailer outside a town — the general limit would be higher, but the sign sets 70,
// so the car keeps to no more than 70 km/h.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.6, seed: 66 },
  duration: 6, answerDuration: 7,
  view: { follow: 0, offset: [-6.5, 5, 12], fov: 46 },
  signs: [{ code: '3.24', arg: '70', x: 9, z: -30, size: 1.4 }],
  actors: [
    { kind: 'suv', color: 0xa7adb3, trailer: true, load: { len: 1.6, over: -1.6, y: 2.4 }, path: [[5.4, 120], [5.4, -1500]],
      intro: [[0, 0], [6, 117]], answer: [[0, 117], [7, 253]] }
  ],
  labels: [{ text: '70', actor: 0, h: 3.6, from: 0.4, size: 0.7 }],
  badges: [{ ok: true, actor: 0, h: 4.8, from: 0.8, size: 0.9 }]
});
