// Question 750: behind a vehicle turning right we watch the road on the right: a pedestrian there may make it stop suddenly.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 750 },
  duration: 7, answerDuration: 8,
  peds: [{ x: 9.0, z: -6.5, rotY: Math.PI, walk: [0, 0.85], look: { top: 0xe63946 } }],
  me: { path: [[1.75, 60], [1.75, -300]], intro: [[0, 0], [7, 30]], answer: [[0, 30], [3, 42], [5, 44], [8, 46]] },
  actors: [{ kind: 'truck', color: 0xf4f4f4, cab: 0xf4f4f4, path: [[1.75, 40], [1.75, 12], [2.6, 6], [6, 2.6], [12, 1.75], [150, 1.75]], intro: [[0, 0], [7, 26]], answer: [[0, 26], [2, 33], [3, 34], [5.5, 34.1], [8, 52]], blink: 'right' }],
  labels: [{ text: 'оң жақтағы жолды бақыла', pos: [6, 3.2, -4], from: 0.3, size: 1.2 }]
});
