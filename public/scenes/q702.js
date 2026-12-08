// Question 702 (tram driver's cab): we are on the main road and turn left: the tram and the bus on the side road give way to us, so we give way to nobody.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, tram: true, crossTram: true, seed: 702 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '2.1', x: 4.8, z: 7, size: 1.0 }],
  props: [{ type: 'railpath', pts: [[1.55, 14], [1.55, 6], [0.6, -0.6], [-4, -1.55], [-16, -1.55]] }, { type: 'railpath', pts: [[1.55, 14], [1.55, 8], [3.2, 3.0], [8, 1.55], [16, 1.55]] }],
  me: { cab: 'tram', path: [[1.55, 60], [1.55, 6], [0.6, -0.6], [-4, -1.55], [-300, -1.55]], intro: [[0, 0], [4.5, 34], [7, 44.6]], answer: [[0, 44.6], [1.5, 45.47], [8, 62]] },
  actors: [
    { kind: 'tram', color: 0xf2a900, path: [[-60, 1.55], [300, 1.55]], intro: [[0, 10], [6, 46.5], [7, 47]], answer: [[0, 47], [8, 47.1]] },
    { kind: 'bus', color: 0x2a9dd8, path: [[60, -1.75], [-300, -1.75]], intro: [[0, 10], [6, 45], [7, 45.5]], answer: [[0, 45.5], [8, 45.6]] }
  ],
  labels: [{ text: 'ешкімге жол бермейміз', pos: [0, 4.0, -12], from: 0.3, to: 4, size: 1.4 }]
});
