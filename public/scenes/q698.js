// Question 698 (tram driver's cab): we are on the main road (sign 2.1) and go straight: the tram and the car on the side road give way, we pass first.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, tram: true, crossTram: true, seed: 698 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '2.1', x: 4.8, z: 7, size: 1.0 }],
  props: [{ type: 'railpath', pts: [[1.55, 14], [1.55, 6], [0.6, -0.6], [-4, -1.55], [-16, -1.55]] }, { type: 'railpath', pts: [[1.55, 14], [1.55, 8], [3.2, 3.0], [8, 1.55], [16, 1.55]] }],
  me: { cab: 'tram', path: [[1.55, 60], [1.55, -300]], intro: [[0, 0], [4.5, 34], [7, 44.6]], answer: [[0, 44.6], [1.5, 45.55], [8, 92]] },
  actors: [
    { kind: 'tram', color: 0xf2a900, path: [[-60, 1.55], [300, 1.55]], intro: [[0, 10], [6, 43.5], [7, 44]], answer: [[0, 44], [5, 44.1], [8, 60]] },
    { kind: 'car', color: 0x3aa0c8, path: [[60, -1.75], [-300, -1.75]], intro: [[0, 10], [6, 45.5], [7, 46]], answer: [[0, 46], [5, 46.1], [8, 64]] }
  ],
  labels: [{ text: 'бірінші өтеміз', pos: [1.55, 4.0, -12], from: 0.3, to: 4, size: 1.4 }]
});
