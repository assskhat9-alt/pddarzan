// Question 404: U-turns are prohibited at bus stops (Rule 58(6)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.8, center: 'dashed', city: true, seed: 404 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '5.12', x: 5.4, z: -4, size: 1.3 }],
  props: [{ type: 'busstop', x: 6.6, z: -10 }],
  peds: [{ x: 5.2, z: -9, rotY: Math.PI / 2, look: { top: 0x264653 } }, { x: 5.6, z: -11, rotY: Math.PI / 2, look: { top: 0xe9c46a, h: 1.62 } }],
  arrows: [{ path: [[1.6, 22], [2.4, 11], [1.4, 3], [-0.8, 1], [-2.4, 4], [-2.4, 12]], color: 'blue' }],
  me: { path: [[1.45, 70], [1.45, -400]], intro: [[0, 0], [7, 66]], answer: [[0, 66], [7, 86]], blink: { intro: [[4, 'left']], answer: [[0, null]] } },
  badges: [{ ok: false, pos: [-1.6, 2.6, 4], from: 0.3, to: 4.5, size: 1.2 }]
});
