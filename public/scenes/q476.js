// Question 476: (side view) the car ahead is already overtaking the bus — the truck behind may not overtake a vehicle that is overtaking (Rule 81(5)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, buildings: false, sidewalks: false, lamps: false, seed: 476 },
  duration: 6, answerDuration: 8,
  view: { look: [0, 0, 12], offset: [-20, 17, 26], fov: 48 },
  signs: [{ code: '2.3.1', x: 5.2, z: 12, size: 2.0 }],
  arrows: [{ path: [[1.75, 22], [1.75, 19], [-4.4, 12], [-4.4, -10], [-3, -16]], color: 'blue' }],
  actors: [
    { kind: 'truck', color: 0x8d6e63, cab: 0x8d6e63, path: [[1.75, 30], [1.75, -300]], intro: [[0, 0]], answer: [[0, 0], [8, 16]], blink: 'left' },
    { kind: 'suv', color: 0xf4f4f4, path: [[1.75, 15], [-1.75, 7], [-1.75, -300]], intro: [[0, 0]], answer: [[0, 0], [8, 70]], blink: 'left' },
    { kind: 'bus', color: 0xf4f4f4, path: [[1.75, -3], [1.75, -300]], intro: [[0, 0]], answer: [[0, 0], [8, 22]] }
  ],
  badges: [{ ok: false, actor: 0, h: 4.4, from: 0.4, size: 1.2 }]
});
