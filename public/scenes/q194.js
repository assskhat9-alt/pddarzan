// Question 194: the place leaves less than 3 m between the stopped car and the centre line / opposite traffic → stopping prohibited (Rule 87(6)).
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 4.0, center: 'solid', city: true, seed: 194 },
  duration: 7, answerDuration: 8,
  peds: [{ x: 5.2, z: -18, rotY: -Math.PI / 2, look: { top: 0xffffff, bottom: 0xd9b08c } }],
  labels: [{ text: '4 м', pos: [2.0, 1.2, -10], phase: 'both', size: 0.55 }],
  arrows: [{ path: [[1.45, 14], [1.8, 6], [2.9, 0], [3.0, -8]], color: 'green' }],
  me: { path: [[1.45, 80], [1.45, -900]], intro: [[0, 0], [7, 62]], answer: [[0, 62], [7, 112]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [0.8, null]] } },
  badges: [{ ok: false, pos: [3.0, 2.0, -10], from: 0.3, size: 1.2 }]
});
