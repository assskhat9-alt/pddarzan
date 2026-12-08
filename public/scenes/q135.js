// Question 135: nothing here forbids a U-turn (not a crossing, bridge, tunnel or poor-visibility place) → allowed.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 135 },
  duration: 7, answerDuration: 8,
  signs: [{ code: 'text', arg: 'ТАКСИ', x: -4.6, z: 34, size: 0.8 }],
  peds: [{ x: 6, z: 18, rotY: Math.PI, walk: [0, -0.9], look: { top: 0x3a86ff } }],
  arrows: [{ path: [[1.0, 38], [0.3, 30], [-0.8, 24.5], [-2.4, 26.5], [-2.2, 34]], color: 'blue' }],
  me: {
    path: [[1.4, 70], [1.4, 42], [0.4, 34], [0.3, 27], [-0.8, 21.5], [-2.5, 23.5], [-2.4, 30], [-2.0, 50], [-2, 300]],
    intro: [[0, 0], [3.5, 18], [7, 30]], answer: [[0, 30], [2, 37], [5, 48], [8, 64]], blink: 'left'
  }
});
