// Question 215: sign 3.27 with the plate showing the bus lane — stopping in the marked place is prohibited for us (route vehicles only).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'up', 'up', 'up'], laneW: 3.5, center: 'solid', city: true, seed: 215 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '3.27', plates: ['buslane'], x: 8.0, z: -6, size: 1.2 }],
  arrows: [{ path: [[1.75, 14], [1.6, 6], [-1.2, -2], [-1.75, -9], [-1.75, -12]], color: 'yellow' }],
  me: { path: [[1.75, 70], [1.75, -400]], intro: [[0, 0], [7, 66.2]], answer: [[0, 66.2], [8, 108]], blink: { intro: [[4, 'left']], answer: [[0, 'left'], [0.8, null]] } },
  actors: [
    { kind: 'suv', color: 0x6a1b1b, path: [[-9.5, -16], [-9.5, -200]], intro: [[0, 0]], answer: [[0, 0]] },
    { kind: 'car', color: 0xd62828, path: [[1.75, -20], [1.75, -900]], intro: [[0, 0], [7, 40]], answer: [[0, 40], [8, 110]] },
    { kind: 'car', color: 0xc9ccd1, path: [[5.25, -26], [5.25, -900]], intro: [[0, 0], [7, 40]], answer: [[0, 40], [8, 110]] }
  ],
  badges: [{ ok: false, pos: [-1.75, 2.2, -12], from: 0.3, to: 4, size: 1.2 }]
});
