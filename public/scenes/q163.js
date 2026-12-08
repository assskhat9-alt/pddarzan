// Question 163: sign 4.7 "Minimum speed 50" in town — no slower than 50 and no faster than 60 km/h.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'double' }, zebra: false, seed: 163 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '4.7', arg: '50', x: 8.2, z: -14, size: 0.8 }],
  me: { path: [[4.9, 70], [4.9, -900]], intro: [[0, 0], [3.5, 30], [7, 64]], answer: [[0, 64], [2, 86], [4, 112], [8, 165]] },
  actors: [{ kind: 'bus', color: 0xd62828, path: [[-5.25, -300], [-5.25, 300]], intro: [[0, 200], [7, 270]], answer: [[0, 270], [8, 360]] }]
});
