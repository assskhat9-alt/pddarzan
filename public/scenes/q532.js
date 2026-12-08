// Question 532: we may continue only in a vehicle smaller than the value on the sign.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 532 },
  duration: 7, answerDuration: 7,
  signs: [{ code: 'limit', arg: '3,5 м', x: 5.2, z: 0, size: 1.5 }],
  props: [{ type: 'overpass', z: -22, half: 5.0 }],
  me: { path: [[1.45, 80], [1.45, -500]], intro: [[0, 0], [7, 71.8]], answer: [[0, 71.8], [7, 130]] },
  labels: [{ text: 'биіктігі 3,5 м-ден аз болса', pos: [0, 3.2, -8], from: 0.4, to: 4, size: 1.0 }]
});
