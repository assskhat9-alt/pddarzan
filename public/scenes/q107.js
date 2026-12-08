// Question 107: the place (green arrow) is within the bus-stop zone — closer than 15 m to sign 5.12 —
// so stopping there is prohibited. Answer clip: ✕ over the place, we drive on.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, center: 'double', city: true, seed: 107 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '5.12', x: 7.9, z: -20, size: 1.3 }],
  props: [{ type: 'busstop', x: 9.4, z: -26 }],
  peds: [{ x: 8.4, z: -25, rotY: -Math.PI / 2, look: { top: 0x2b2d42 } }, { x: 9.0, z: -28, rotY: -Math.PI / 2, look: { top: 0xb5838d } }],
  arrows: [{ path: [[4.9, 4], [5.2, -3], [6.2, -8], [6.4, -10]], color: 'green' }],
  labels: [{ text: '10 м', pos: [6.4, 0.5, -15], phase: 'both', size: 0.5 }],
  me: { path: [[4.9, 90], [4.9, -400]], intro: [[0, 0], [7, 99.8]], answer: [[0, 99.8], [7, 128]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [0.8, null]] } },
  badges: [{ ok: false, pos: [6.2, 2.2, -10], from: 0.3, to: 4.5, size: 1.2 }]
});
