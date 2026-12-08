// Question 119: outside a town (the town-entry sign is still ahead) stopping is allowed only on the right side
// of the road. The motorcycles stopped on the left side → they broke the rules; the car on the right did not.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', seed: 119 },
  duration: 7, answerDuration: 7,
  signs: [{ code: 'text', arg: 'ЖЕЗДЫ', x: 5.6, z: -40, size: 1.4 }],
  me: { path: [[1.45, 110], [1.45, -900]], intro: [[0, 0], [7, 125.8]], answer: [[0, 125.8], [3, 135.8], [7, 139.8]] },
  actors: [
    { kind: 'moto', color: 0x1d3f8f, path: [[-4.0, -14], [-4.6, -18]], intro: [[0, 0]], answer: [[0, 0]] },
    { kind: 'moto', color: 0x6a040f, path: [[-4.4, -11], [-5.0, -15]], intro: [[0, 0]], answer: [[0, 0]] },
    { kind: 'car', color: 0xd62828, path: [[4.6, -20], [5.0, -26]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' }
  ],
  badges: [
    { ok: false, actor: 0, h: 2.6, from: 0.3, size: 1.0 },
    { ok: false, actor: 1, h: 2.6, from: 0.3, size: 1.0 },
    { ok: true, actor: 2, h: 2.6, from: 0.3, size: 1.0 }
  ]
});
