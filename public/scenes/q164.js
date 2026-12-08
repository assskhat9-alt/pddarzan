// Question 164: in town, on a road with one lane each way and no tram tracks in the middle, stopping on the
// LEFT side is allowed (Rule 84). Answer clip: we cross over and stop at the left kerb.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', city: true, seed: 164 },
  duration: 7, answerDuration: 8,
  peds: [{ x: -5.6, z: 12, rotY: Math.PI / 2, look: { top: 0x264653 } }],
  arrows: [{ path: [[1.4, 37], [1.2, 30], [-1.0, 18], [-2.6, 10], [-2.7, 5]], color: 'green' }],
  me: {
    path: [[1.4, 70], [1.4, 30], [-1.0, 18], [-2.6, 10], [-2.7, 4], [-2.7, 2]],
    intro: [[0, 0], [7, 26]], answer: [[0, 26], [3, 46], [5.5, 56.5], [8, 56.6]], blink: { intro: [[3, 'left']], answer: [[0, 'left'], [5.5, null]] }
  },
  badges: [{ ok: true, pos: [-2.7, 2.6, -2], from: 5, size: 1.0 }]
});
