// Question 779: to go round the broken-down car we switch the left indicator on in good time and pull out only once it is safe (Rule 47).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 4.0, center: 'dashed', city: true, seed: 779 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'triangle', x: 2.6, z: -4 }],
  peds: [{ x: 1.4, z: -23.8, rotY: 0.2, look: { top: 0x3d405b } }],
  me: { path: [[2.0, 70], [2.0, 6], [-1.8, -10], [-1.8, -30], [2.0, -46], [2.0, -400]], intro: [[0, 0], [7, 56]], answer: [[0, 56], [1.5, 58], [3.4, 58.1], [8, 116]], blink: { intro: [[3.5, 'left']], answer: [[0, 'left'], [6, 'right'], [7.5, null]] } },
  actors: [
    { kind: 'car', color: 0x6c8ebf, path: [[2.0, -20], [2.0, -400]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' },
    { kind: 'hatch', color: 0xd62828, lights: true, path: [[-2.0, -200], [-2.0, 200]], intro: [[0, 100], [7, 170]], answer: [[0, 170], [3, 212], [8, 300]] }
  ]
});
