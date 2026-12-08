// Question 704 (tram driver's cab): turning left we give way only to the oncoming tram going straight; the police car (beacon, no siren) and the car on the left give way to us.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, tram: true, crossTram: true, seed: 704 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'railpath', pts: [[1.55, 14], [1.55, 6], [0.6, -0.6], [-4, -1.55], [-16, -1.55]] }, { type: 'railpath', pts: [[1.55, 14], [1.55, 8], [3.2, 3.0], [8, 1.55], [16, 1.55]] }],
  me: { cab: 'tram', path: [[1.55, 60], [1.55, 6], [0.6, -0.6], [-4, -1.55], [-300, -1.55]], intro: [[0, 0], [4.5, 34], [7, 42]], answer: [[0, 42], [4.6, 42.1], [8, 58]] },
  actors: [
    { kind: 'tram', color: 0xe8eef4, path: [[-1.55, -100], [-1.55, 300]], intro: [[0, 30], [7, 78]], answer: [[0, 78], [3, 112], [8, 170]] },
    { kind: 'police', path: [[-60, 1.75], [-14, 1.75], [300, 1.75]], intro: [[0, 10], [6, 45.5], [7, 46]], answer: [[0, 46], [8, 46.1]], beacon: 'blue' },
    { kind: 'car', color: 0x5aa0d8, path: [[-70, 1.75], [-21, 1.75], [300, 1.75]], intro: [[0, 10], [6, 48.5], [7, 49]], answer: [[0, 49], [8, 49.1]] }
  ],
  labels: [{ text: 'тек трамвайға жол береміз', pos: [-1.55, 4.0, -12], from: 0.3, to: 4, size: 1.4 }]
});
