// Question 291: sign 5.8.1 prescribes the lane directions, so we turn left from the left lane (path "B") and may not drive onto the tram tracks.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 1, laneW: 3.5, center: 'dashed' }, zebra: false, stopLines: false, tram: true, seed: 291 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '5.8.1', x: 8.4, z: 11, size: 1.2 }],
  arrows: [
    { path: [[5.0, 20], [4.4, 13], [2.2, 8], [1.6, 4], [0, 0.5], [-4, -1.6], [-10, -1.75]], label: 'A', labelAt: [-11.8, 0.4], color: 'green' },
    { path: [[5.4, 20], [5.2, 8], [4.0, 2.5], [1.0, -1.2], [-4, -3.0], [-10, -2.9]], label: 'B', labelAt: [-10, -6.2], color: 'green' }
  ],
  me: { path: [[5.2, 60], [5.2, 8], [4.0, 2.5], [1.0, -1.2], [-4, -2.2], [-14, -1.75], [-60, -1.75], [-250, -1.75]], intro: [[0, 0], [7, 40.6]], answer: [[0, 40.6], [3, 52], [5, 66], [8, 88]], blink: 'left' },
  actors: [{ kind: 'tram', color: 0xd62828, path: [[-1.55, -300], [-1.55, 300]], intro: [[0, 230], [7, 240]], answer: [[0, 240], [8, 240.2]] }],
  badges: [{ ok: true, pos: [-9, 2.6, -2.9], from: 1.2, to: 5, size: 1.0 }]
});
