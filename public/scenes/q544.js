// Question 544: (side view) the sign only cancels earlier restrictions, but the solid centre line still forbids a U-turn.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 4.0, center: 'solid', city: true, seed: 544 },
  duration: 6, answerDuration: 7,
  view: { look: [0, 0, -2], offset: [-9, 13, 19], fov: 48 },
  signs: [{ code: '3.31', x: 5.4, z: 5, size: 1.5 }],
  arrows: [{ path: [[2.0, -4], [2.2, -10], [0.8, -13], [-1.2, -12], [-2.0, -6]], color: 'yellow', hideAt: 99 }],
  actors: [{ kind: 'hatch', color: 0xd62828, path: [[2.0, -2], [2.0, -300]], intro: [[0, 0]], answer: [[0, 0]], blink: 'left' }],
  badges: [{ ok: false, pos: [0, 2.6, -11], from: 0.3, size: 1.3 }]
});
