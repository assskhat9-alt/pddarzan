// Question 448: we face the officer's chest or back — all movement is forbidden, whatever the trams do (Rule 33).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, crossTram: true, seed: 448 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'officer', x: -0.4, z: 0.2, rotY: Math.PI, pose: 'forward' }],
  me: { path: [[1.6, 55], [1.6, -300]], intro: [[0, 0], [3.5, 22], [7, 36]], answer: [[0, 36], [2.5, 43], [8, 43.2]] },
  labels: [{ text: 'А', actor: 0, h: 5.0, phase: 'both', size: 1.2 }, { text: 'В', actor: 1, h: 5.0, phase: 'both', size: 1.2 }],
  actors: [
    { kind: 'tram', color: 0xc0392b, path: [[-200, 1.55], [200, 1.55]], intro: [[0, 150], [7, 181]], answer: [[0, 181], [8, 181.2]] },
    { kind: 'tram', color: 0xf4f4f4, path: [[200, -1.55], [-200, -1.55]], intro: [[0, 150], [7, 179]], answer: [[0, 179], [8, 179.2]] }
  ],
  badges: [{ ok: false, pos: [1.6, 2.8, -6], from: 0.8, to: 8, size: 1.2 }]
});
