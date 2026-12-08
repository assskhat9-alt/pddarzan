// Question 781: (view from the side) reversing to pick up a passenger is prohibited — and here it would also be within the bus stop (Rule 76).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.6, center: 'double', city: true, seed: 781 },
  duration: 6, answerDuration: 7,
  view: { offset: [-5, 5, 24], look: [6, 1, -3], fov: 50 },
  signs: [{ code: '5.12', x: 7.8, z: 0, size: 1.3 }],
  props: [{ type: 'busstop', x: 9.4, z: 4, rotY: 0 }],
  arrows: [{ path: [[5.4, -12], [5.4, 6]], color: 'yellow' }],
  peds: [{ x: 7.8, z: 8, rotY: Math.PI, look: { top: 0x1d1f24 } }, { x: 8.4, z: 3, rotY: 3.6, look: { top: 0x2a9d8f } }],
  actors: [
    { kind: 'car', color: 0x2a6bff, path: [[5.4, 40], [5.4, -14], [5.4, -400]], intro: [[0, 0], [5, 50], [6, 54]], answer: [[0, 54], [7, 54.1]], blink: { answer: 'hazard' } }
  ],
  badges: [{ ok: false, pos: [5.4, 2.4, 0], from: 0.3, size: 1.2 }]
});
