// Question 261: (side view) in town the warning triangle goes at least 15 m from the vehicle (Rule 45).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', city: true, seed: 261 },
  duration: 6, answerDuration: 7,
  view: { look: [0.5, 0, 5], offset: [-5, 5.5, -15], fov: 48 },
  props: [{ type: 'triangle', x: 1.8, z: 15 }],
  peds: [{ x: 0.2, z: -2.6, rotY: 2.6, look: { top: 0xcfc8b8, bottom: 0x3b4a63 } }],
  actors: [{ kind: 'hatch', color: 0x5d7fa8, path: [[1.9, 0], [1.9, -300]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' }],
  labels: [{ text: '≥ 15 м', pos: [0.5, 2.4, 8], from: 0.3, size: 1.4 }],
  badges: [{ ok: true, pos: [1.8, 1.6, 15], from: 0.3, size: 0.9 }]
});
