// Question 372: sign 4.1.1 does not forbid turning right into adjacent territory — we may drive into the yard.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, cross: { lanes: 1, laneW: 3.0, center: 'none' }, seed: 372 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '4.1.1', x: 4.8, z: 6.5, size: 1.1 }],
  peds: [{ x: 6.8, z: 8.5, rotY: 0, look: { top: 0xcfc8b8, bottom: 0x3b4a63 } }],
  arrows: [{ path: [[1.6, 13], [1.9, 7], [4.4, 3], [9, 1.5], [13, 1.4]], color: 'green' }],
  me: { path: [[1.5, 55], [1.5, 12], [1.9, 7], [4.5, 3], [9, 1.5], [30, 1.4], [200, 1.4]], intro: [[0, 0], [3.5, 22], [7, 40.2]], answer: [[0, 40.2], [3, 48], [5, 58], [8, 70]], blink: 'right' },
  actors: [{ kind: 'car', color: 0xd62828, lights: true, path: [[-1.75, -200], [-1.75, 200]], intro: [[0, 150], [7, 168]], answer: [[0, 168], [8, 220]] }],
  badges: [{ ok: true, pos: [11, 2.4, 1.4], from: 0.4, to: 4.5, size: 1.0 }]
});
