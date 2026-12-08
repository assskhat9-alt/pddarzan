// Question 48 (view from above): the right lane ends; the red car has to move into the left lane where
// the bus is driving — so the car gives way (Rule 51). Answer clip: the bus passes, the car merges behind it.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down', 'down'], laneW: 3.6, seed: 48 },
  duration: 6, answerDuration: 8,
  view: { follow: 0, offset: [-7, 9, 14], fov: 45 },
  signs: [{ code: '5.15.6', x: 6.6, z: 30, size: 1.0 }],
  props: [{ type: 'roadworks', x0: 1.9, x1: 5.3, z: -40, len: 60, coneX: 2.0 }],
  actors: [
    { kind: 'car', color: 0xd62828, path: [[3.6, 90], [3.6, 0], [3.6, -8], [0, -30], [0, -900]],
      intro: [[0, 0], [6, 60]], answer: [[0, 60], [2.5, 76], [4.5, 86], [8, 120]], blink: 'left' },
    { kind: 'bus', color: 0xdde6ee, path: [[0, 89], [0, -900]], intro: [[0, 0], [6, 62]], answer: [[0, 62], [8, 168]] }
  ]
});
