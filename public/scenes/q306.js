// Question 306: equal crossroads: trams have priority over other vehicles — we give way to both trams (Rule 103).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, crossTram: true, seed: 306 },
  duration: 7, answerDuration: 11,
  me: { path: [[1.6, 55], [1.6, -300]], intro: [[0, 0], [3.5, 20], [7, 33]], answer: [[0, 33], [2, 44], [7.5, 45.6], [9, 54], [11, 72]] },
  labels: [{ text: 'А', actor: 0, h: 5.0, phase: 'both', size: 1.2 }, { text: 'В', actor: 1, h: 5.0, phase: 'both', size: 1.2 }],
  actors: [
    { kind: 'tram', color: 0xf4f4f4, path: [[-200, 1.55], [200, 1.55]], intro: [[0, 140], [7, 191]], answer: [[0, 191], [4, 212], [11, 280]] },
    { kind: 'tram', color: 0xd62828, path: [[200, -1.55], [-200, -1.55]], intro: [[0, 138], [7, 178]], answer: [[0, 178], [5, 212], [7, 232], [11, 272]] }
  ]
});
