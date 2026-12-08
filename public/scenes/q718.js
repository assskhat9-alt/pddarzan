// Question 718: green comes on, but people are still on the crossing in front of us: we start only after giving way to them (Rule 99).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', seed: 718 },
  duration: 7, answerDuration: 8,
  lights: [{ x: 4.8, z: 6.6, intro: [[0, 'red'], [4, 'green']], answer: 'green' }, { x: -4.8, z: -6, intro: [[0, 'red'], [4, 'green']], answer: 'green' }],
  peds: [
    { x: -5.0, z: 8.0, rotY: -Math.PI / 2, walk: [0.95, 0], look: { top: 0xffffff } },
    { x: 6.4, z: 7.4, rotY: Math.PI / 2, walk: [-0.9, 0], look: { top: 0x3a86ff } },
    { x: -3.2, z: 7.6, rotY: -Math.PI / 2, walk: [0.8, 0], look: { top: 0xe9c46a } }
  ],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 47]], answer: [[0, 47], [4.2, 47.05], [8, 80]] }
});
