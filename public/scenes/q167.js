// Question 167: visibility here is only 90 m (< 100 m) — U-turns are prohibited (Rule 58(5)). ✕, we drive on.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 167 },
  duration: 7, answerDuration: 7,
  arrows: [{ path: [[1.0, 38], [0.3, 30], [-0.8, 24.5], [-2.4, 26.5], [-2.2, 34]], color: 'green' }],
  labels: [{ text: '90 м', pos: [0, 2.2, 0], phase: 'both', size: 0.7 }],
  peds: [{ x: 5.2, z: 14, rotY: -Math.PI / 2, look: { top: 0xffffff, bottom: 0xd9b08c } }],
  me: { path: [[1.4, 70], [1.4, -300]], intro: [[0, 0], [3.5, 18], [7, 30]], answer: [[0, 30], [3, 44], [7, 70]], blink: { intro: [[3, 'left']], answer: [[0, 'left'], [0.8, null]] } },
  badges: [{ ok: false, pos: [-0.6, 2.2, 26], from: 0.3, to: 2.6, size: 1.2 }]
});
