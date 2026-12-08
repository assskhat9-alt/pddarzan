// Question 578: driving around the crash site here would require crossing the double solid line into oncoming traffic — prohibited.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'up', 'up'], laneW: 3.5, center: 'double', city: true, seed: 578 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'triangle', x: 1.75, z: -4 }],
  arrows: [{ path: [[1.75, 20], [1.0, 12], [-1.4, 4], [-1.75, -6], [-1.75, -14]], color: 'yellow' }],
  me: { path: [[1.75, 70], [1.75, -300]], intro: [[0, 0], [7, 52]], answer: [[0, 52], [3, 64], [5, 66], [8, 66.1]] },
  actors: [{ kind: 'car', color: 0x9aa0a6, path: [[1.3, -12], [2.6, -17]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' },
    { kind: 'hatch', color: 0xd62828, path: [[3.8, -22], [2.4, -26]], intro: [[0, 0]], answer: [[0, 0]] },
    { kind: 'police', beacon: 'blue', path: [[5.25, -6], [5.25, -300]], intro: [[0, 0]], answer: [[0, 0]] }],
  badges: [{ ok: false, pos: [-1.75, 2.8, -4], from: 0.3, to: 5, size: 1.2 }]
});
