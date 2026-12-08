// Question 694 (tram driver's cab): we go straight; the oncoming tram turns left and the car on the side road has us on its right, so we pass first.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, tram: true, crossTram: true, seed: 694 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'railpath', pts: [[1.55, 14], [1.55, 6], [0.6, -0.6], [-4, -1.55], [-16, -1.55]] }, { type: 'railpath', pts: [[1.55, 14], [1.55, 8], [3.2, 3.0], [8, 1.55], [16, 1.55]] }, { type: 'railpath', pts: [[-1.55, -14], [-1.55, -6], [-0.6, 0.6], [4, 1.55], [16, 1.55]] }],
  me: { cab: 'tram', path: [[1.55, 60], [1.55, -300]], intro: [[0, 0], [4.5, 34], [7, 42]], answer: [[0, 42], [1.5, 43], [8, 92]] },
  actors: [
    { kind: 'tram', color: 0xf4f4f4, path: [[-1.55, -60], [-1.55, -6], [-0.6, 0.6], [4, 1.55], [300, 1.55]], intro: [[0, 20], [6, 47], [7, 47.5]], answer: [[0, 47.5], [5, 47.6], [8, 60]], blink: 'left' },
    { kind: 'car', color: 0x2a6bff, path: [[-60, 1.75], [-14, 1.75], [300, 1.75]], intro: [[0, 10], [6, 45.5], [7, 46]], answer: [[0, 46], [8, 46.1]] }
  ],
  labels: [{ text: 'бірінші өтеміз', pos: [1.55, 4.0, -12], from: 0.3, to: 4, size: 1.4 }]
});
