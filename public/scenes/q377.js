// Question 377: (side view) no junction or U-turn ban here — reversing is allowed if it is safe and hinders nobody (Rule 59).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up'], laneW: 3.6, city: true, seed: 377 },
  duration: 6, answerDuration: 8,
  view: { look: [2, 0, 4], offset: [-8, 11, 20], fov: 48 },
  signs: [{ code: '4.1.1', x: 4.8, z: 12, size: 1.5 }],
  peds: [{ x: 4.4, z: 5, rotY: Math.PI / 2, look: { top: 0x111111, bottom: 0x2b2b30 } }],
  arrows: [{ path: [[1.8, -5], [1.8, 3], [1.8, 9]], color: 'green', width: 0.6 }],
  actors: [{ kind: 'hatch', color: 0xd62828, path: [[1.8, -9], [1.8, -300]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' }],
  badges: [{ ok: true, pos: [1.8, 2.6, 3], from: 0.4, size: 1.2 }]
});
