// Question 46: road works close our lane; the yellow sign 5.34.1 shows the detour onto the opposite
// carriageway. Answer clip: we follow the detour through the oncoming side and come back.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 46 },
  duration: 7, answerDuration: 9,
  signs: [
    { code: '1.23', x: 4.6, z: 2, size: 0.8 },
    { code: '5.34.1', plates: [{ code: 'text', arg: '70 м' }], x: 5.8, z: 2, size: 0.9 }
  ],
  props: [{ type: 'roadworks', x0: 0.1, x1: 3.7, z: -60, len: 40, coneX: 0.2 }],
  me: {
    path: [[1.4, 70], [1.4, -35], [-1.9, -52], [-1.9, -104], [1.4, -120], [1.4, -400]],
    intro: [[0, 0], [3.5, 34], [7, 58]], answer: [[0, 58], [3, 80], [6, 104], [9, 130]],
    blink: { intro: [[4, 'left']], answer: [[0, 'left'], [2.5, null], [6, 'right'], [8, null]] }
  },
  actors: [
    { kind: 'car', color: 0x7f8c8d, lights: true, path: [[-1.8, -500], [-1.8, 500]], intro: [[0, 380], [7, 470]], answer: [[0, 470], [9, 600]] }
  ]
});
