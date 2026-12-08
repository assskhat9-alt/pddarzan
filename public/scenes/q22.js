// Question 22 (view from above): the red car and the motorcycle move into the same lane at once.
// Rule 51: the one on the LEFT (the car) gives way to the one on the right (the motorcycle).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'up', 'down', 'down', 'down', 'down'], laneW: 3.5, seed: 22 },
  duration: 6, answerDuration: 8,
  view: { follow: 0, offset: [-6, 8, 13], fov: 45 },
  actors: [
    { kind: 'car', color: 0xd62828, path: [[3.5, 90], [3.5, 0], [3.5, -14], [7.0, -40], [7.0, -900]],
      intro: [[0, 0], [6, 54]], answer: [[0, 54], [2.5, 70], [4.5, 82], [8, 112]], blink: { intro: 'right', answer: [[0, 'right'], [7, null]] } },
    { kind: 'moto', color: 0x1d3f8f, path: [[10.5, 95], [10.5, 40], [7.0, 16], [7.0, -900]],
      intro: [[0, 0], [6, 57]], answer: [[0, 57], [3, 90], [8, 150]], blink: { intro: 'left', answer: [[0, 'left'], [2.6, null]] } },
    { kind: 'car', color: 0xf2f2f2, path: [[0, 120], [0, -900]], intro: [[0, 0], [6, 70]], answer: [[0, 70], [8, 170]] }
  ]
});
