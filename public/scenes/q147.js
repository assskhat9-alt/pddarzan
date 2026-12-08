// Question 147: equal crossroads; the SUV comes from the LEFT, so it gives way to us (Rule 103) — we go first.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 147 },
  duration: 7, answerDuration: 8,
  peds: [{ x: 6.5, z: -9, rotY: 0, look: { top: 0xd62828 } }, { x: -6.8, z: 10, rotY: 2.8, look: { top: 0x3a86ff } }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 22], [7, 38]], answer: [[0, 38], [3, 56], [8, 92]] },
  actors: [{ kind: 'suv', color: 0xf4f4f4, lights: true, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 110], [7, 138.6]], answer: [[0, 138.6], [4, 139], [6, 145], [8, 158]], blink: 'hazard' }]
});
