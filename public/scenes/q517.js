// Question 517: the lane marked "A" is for route vehicles — others may not stop in it, even to load or unload (Rule 126).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'up', 'up'], laneW: 3.6, center: 'solid', city: true, seed: 517 },
  duration: 7, answerDuration: 7,
  peds: [{ x: 6.4, z: -7, rotY: Math.PI / 2, look: { top: 0x264653 } }, { x: 6.2, z: -9, rotY: -Math.PI / 2, look: { top: 0x1f2937 } }],
  labels: [{ text: 'А', pos: [3.6, 0.8, 2], phase: 'both', size: 1.6 }, { text: 'автобус жолағы', pos: [3.6, 3.8, -8], phase: 'both', size: 0.9 }],
  me: { path: [[0, 80], [0, -400]], intro: [[0, 0], [7, 62]], answer: [[0, 62], [7, 76]] },
  actors: [{ kind: 'truck', color: 0xf4f4f4, cab: 0xf4f4f4, path: [[3.8, -8], [3.8, -300]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' }],
  badges: [{ ok: false, actor: 0, h: 4.4, from: 0.4, size: 1.1 }]
});
