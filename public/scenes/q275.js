// Question 275: overtaking the bus on the right along the shoulder is prohibited — driving on shoulders is not allowed (Rule 68).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, buildings: false, sidewalks: false, lamps: false, seed: 275 },
  duration: 7, answerDuration: 9,
  arrows: [{ path: [[1.8, 20], [3.2, 14], [4.4, 7], [4.4, -4], [2.2, -14], [1.8, -18]], color: 'yellow' }],
  me: { path: [[1.5, 60], [1.5, -300]], intro: [[0, 0], [3.5, 22], [7, 36]], answer: [[0, 36], [3, 42], [5.5, 43], [9, 66]] },
  actors: [{ kind: 'coach', color: 0xf2f2f2, path: [[1.8, 40], [1.8, 6], [1.0, 1], [-4, -1.6], [-14, -1.75], [-300, -1.75]], intro: [[0, 18], [7, 34]], answer: [[0, 34], [3, 40], [6, 58], [9, 80]], blink: 'left' }],
  badges: [{ ok: false, pos: [4.4, 2.6, 4], from: 0.3, to: 4, size: 1.1 }]
});
