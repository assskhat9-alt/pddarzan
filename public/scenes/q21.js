// Question 21 (view from above): the motorcycle goes straight in the right lane; the red car signals to move
// into that lane. The motorcycle does NOT have to give way — the car changing lanes must (Rule 51).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'up', 'down', 'down', 'down'], city: true, seed: 21 },
  duration: 6, answerDuration: 8,
  view: { follow: 0, offset: [-5, 7.5, 11], fov: 45 },
  actors: [
    { kind: 'car', color: 0xd62828, path: [[5.4, 80], [5.4, 10], [5.4, -10], [8.9, -32], [8.9, -900]],
      intro: [[0, 0], [6, 50]], answer: [[0, 50], [2, 63], [4, 76], [8, 110]], blink: { intro: 'right', answer: [[0, 'right'], [5.5, null]] } },
    { kind: 'moto', color: 0x1d3f8f, path: [[9.0, 98], [9.0, -900]], intro: [[0, 0], [6, 62]], answer: [[0, 62], [8, 152]] },
    { kind: 'car', color: 0xf2f2f2, path: [[1.8, 92], [1.8, -900]], intro: [[0, 0], [6, 75]], answer: [[0, 75], [8, 175]] }
  ]
});
