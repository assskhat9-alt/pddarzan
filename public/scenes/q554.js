// Question 554: warning sign 1.29 "Tunnel": slow down, take extra care at the entrance and continue.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 554 },
  duration: 7, answerDuration: 7,
  signs: [{ code: 'text', arg: 'ТОННЕЛЬ', x: 5.4, z: -2, size: 1.5 }],
  props: [{ type: 'overpass', z: -34, half: 5.0 }],
  me: { path: [[1.45, 80], [1.45, -500]], intro: [[0, 0], [7, 74]], answer: [[0, 74], [3, 84], [7, 126]] },
  labels: [{ text: 'жылдамдықты азайт', pos: [0, 3.4, -14], from: 0.3, to: 5, size: 1.1 }]
});
