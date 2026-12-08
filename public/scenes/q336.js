// Question 336: (side view) sign 3.7 also bans towing a motor vehicle — we may not continue straight.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 336 },
  duration: 6, answerDuration: 7,
  view: { look: [0.5, 0, 6], offset: [-13, 11, 17], fov: 48 },
  signs: [{ code: '3.7', x: -4.8, z: -5, size: 2.0 }],
  arrows: [{ path: [[1.7, 7], [1.7, -14]], color: 'yellow' }],
  actors: [
    { kind: 'suv', color: 0x14171c, path: [[1.7, 10], [1.7, -300]], intro: [[0, 0]], answer: [[0, 0]] },
    { kind: 'hatch', color: 0xd62828, path: [[1.7, 19], [1.7, -300]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' }
  ],
  props: [{ type: 'rope', x: 1.7, z0: 12.4, z1: 16.8 }],
  badges: [{ ok: false, pos: [1.7, 2.8, -6], from: 0.3, size: 1.3 }]
});
