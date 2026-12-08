// Question 345: the officer's signal lets both us and the tram move — turning right we give way to the tram.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, crossTram: true, seed: 345 },
  duration: 7, answerDuration: 10,
  props: [{ type: 'officer', x: -1.2, z: 0.4, rotY: Math.PI / 2 + 0.5, pose: 'forward' }],
  arrows: [{ path: [[1.6, 13], [1.9, 7], [4.4, 3], [9, 1.7], [13, 1.7]], color: 'green' }],
  me: { path: [[1.5, 55], [1.5, 12], [1.9, 7], [4.5, 3], [9, 1.6], [30, 1.5], [200, 1.5]], intro: [[0, 0], [3.5, 22], [7, 36]], answer: [[0, 36], [2, 43.5], [6.5, 44], [8, 52], [10, 70]], blink: 'right' },
  actors: [{ kind: 'tram', color: 0xc0392b, path: [[200, -1.55], [-200, -1.55]], intro: [[0, 160], [7, 187]], answer: [[0, 187], [4, 205], [6, 220], [10, 260]] }]
});
