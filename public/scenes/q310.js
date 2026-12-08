// Question 310: overtaking the grey car would mean driving onto the oncoming tram tracks, which is prohibited (Rule 65).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'dashed' }, cross: { lanes: 1, laneW: 3.5, center: 'dashed' }, zebra: false, stopLines: false, tram: true, seed: 310 },
  duration: 7, answerDuration: 7,
  arrows: [{ path: [[1.7, 44], [1.2, 37], [-1.55, 28], [-1.55, 16], [-1.55, 12]], color: 'yellow' }],
  peds: [{ x: -9.6, z: 14, rotY: 0, look: { top: 0x222222 } }],
  me: { path: [[1.7, 110], [1.7, -400]], intro: [[0, 0], [7, 60]], answer: [[0, 60], [7, 108]] },
  actors: [
    { kind: 'suv', color: 0x9aa0a6, path: [[1.7, 70], [1.7, -400]], intro: [[0, 0], [7, 36]], answer: [[0, 36], [7, 84]] },
    { kind: 'truck', color: 0xf4f4f4, cab: 0xf4f4f4, path: [[5.25, 66], [5.25, -400]], intro: [[0, 0], [7, 36]], answer: [[0, 36], [7, 80]] }
  ],
  badges: [{ ok: false, pos: [-1.55, 2.8, 14], from: 0.3, to: 4.5, size: 1.1 }]
});
