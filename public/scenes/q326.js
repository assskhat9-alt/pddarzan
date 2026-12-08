// Question 326: (side view) reversing is banned where a U-turn is banned, including pedestrian crossings — the car may back up only as far as the crossing (Rule 59).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.8, center: 'dashed', city: true, seed: 326 },
  duration: 6, answerDuration: 8,
  view: { look: [0, 0, -4], offset: [-15, 11, 10], fov: 48 },
  signs: [{ code: '5.19.1', x: 5.2, z: -4, size: 1.3 }],
  props: [{ type: 'zebra', z: -2, x0: -3.8, x1: 3.8 }],
  peds: [{ x: 5.3, z: 5, rotY: Math.PI / 2, look: { top: 0x111111, bottom: 0x2b2b30 } }],
  arrows: [{ path: [[1.9, -9], [1.9, 3], [1.9, 10]], color: 'green' }],
  actors: [{ kind: 'hatch', color: 0xd62828, path: [[1.9, -13], [1.9, -300]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' }],
  labels: [{ text: 'өткелге дейін ғана', pos: [1.9, 3.4, -7], from: 0.4, size: 1.2 }],
  badges: [{ ok: false, pos: [1.9, 2.4, 3], from: 0.4, size: 1.2 }]
});
