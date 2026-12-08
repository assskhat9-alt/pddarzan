// Question 631: a short stop in the route-vehicle lane to pick up a passenger is judged allowed if route vehicles are not hindered (exam answer).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'up', 'up'], laneW: 3.5, center: 'double', city: true, seed: 631 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '5.12', x: 8.6, z: -8, size: 1.2 }],
  props: [{ type: 'yellowline', x: 3.55, z0: 200, z1: -400 }],
  peds: [{ x: 7.9, z: -12, rotY: Math.PI / 2, look: { top: 0x111111, bottom: 0x2b2b30 } }],
  labels: [{ text: 'А', pos: [5.25, 0.8, 2], phase: 'both', size: 1.5 }, { text: 'кедергі жасамаса — болады', pos: [4.4, 3.4, -10], from: 0.4, size: 0.9 }],
  me: { path: [[1.75, 70], [1.75, 16], [5.25, 2], [5.6, -8], [5.6, -12]], intro: [[0, 0], [7, 55.4]], answer: [[0, 55.4], [3, 68], [5, 77], [8, 77.5]], blink: { intro: [[4, 'right']], answer: [[0, 'right']] } },
  badges: [{ ok: true, pos: [5.6, 2.8, -10], from: 4.8, size: 1.0 }]
});
