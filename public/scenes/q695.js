// Question 695 (tram driver's cab): turning left from the main road we give way to the oncoming tram going straight; the car on the side road gives way to us.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, tram: true, crossTram: true, seed: 695 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '2.1', x: 4.8, z: 7, size: 1.0 }],
  props: [{ type: 'railpath', pts: [[1.55, 14], [1.55, 6], [0.6, -0.6], [-4, -1.55], [-16, -1.55]] }, { type: 'railpath', pts: [[1.55, 14], [1.55, 8], [3.2, 3.0], [8, 1.55], [16, 1.55]] }],
  me: { cab: 'tram', path: [[1.55, 60], [1.55, 6], [0.6, -0.6], [-4, -1.55], [-300, -1.55]], intro: [[0, 0], [4.5, 34], [7, 44.6]], answer: [[0, 44.6], [4.6, 44.68], [8, 58]] },
  actors: [
    { kind: 'tram', color: 0xf4f4f4, path: [[-1.55, -100], [-1.55, 300]], intro: [[0, 30], [7, 78]], answer: [[0, 78], [3, 112], [8, 170]] },
    { kind: 'car', color: 0x2a6bff, path: [[-60, 1.75], [-14, 1.75], [300, 1.75]], intro: [[0, 10], [6, 45.5], [7, 46]], answer: [[0, 46], [8, 46.1]] }
  ],
  labels: [{ text: 'трамвайды өткіземіз', pos: [-1.55, 4.0, -12], from: 0.3, to: 4, size: 1.4 }]
});
