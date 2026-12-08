// Question 363: other vehicles may not stop in a bus lane — the red car stopped there, so its driver broke the rule (Rule 126).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'up', 'up'], laneW: 3.6, center: 'solid', city: true, seed: 363 },
  duration: 7, answerDuration: 7,
  gantries: [{ z: -2, x0: -5.6, x1: 7.6, items: [{ x: 0, code: '5.8.1.three', size: 2.6 }] }],
  peds: [{ x: 5.6, z: -9, rotY: Math.PI / 2, look: { top: 0xd1495b, bottom: 0xd1495b } }],
  labels: [{ text: 'автобус жолағы', pos: [3.6, 3.4, -10], phase: 'both', size: 0.9 }],
  me: { path: [[0, 80], [0, -400]], intro: [[0, 0], [7, 68]], answer: [[0, 68], [7, 78]] },
  actors: [
    { kind: 'hatch', color: 0xd62828, path: [[3.6, -8], [3.6, -300]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' },
    { kind: 'taxi', color: 0xf2c230, path: [[-3.6, -6], [-3.6, 300]], intro: [[0, 0]], answer: [[0, 0]] }
  ],
  badges: [{ ok: false, actor: 0, h: 2.8, from: 0.4, size: 1.1 }]
});
