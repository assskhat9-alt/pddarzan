// Question 273: the street-cleaning truck with a flashing yellow beacon is working on the junction — we must not obstruct it (Rule 43), even on the main road.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 273 },
  duration: 7, answerDuration: 10,
  signs: [{ code: '2.1', x: 4.6, z: 9, size: 0.9 }],
  peds: [{ x: 5.9, z: 7.4, rotY: 0, look: { top: 0xffffff } }, { x: -7, z: -8, rotY: 0, look: { top: 0x264653 } }],
  me: { path: [[1.5, 55], [1.5, -300]], intro: [[0, 0], [3.5, 22], [7, 36]], answer: [[0, 36], [2, 45], [6.5, 45.5], [8, 53], [10, 70]] },
  actors: [{ kind: 'truck', color: 0xf4f4f4, cab: 0xf4f4f4, beacon: 'orange', lights: true, path: [[-1.75, -200], [-1.75, -12], [-1.2, -5], [2, -1.8], [10, 1.75], [200, 1.75]], intro: [[0, 175], [7, 188]], answer: [[0, 188], [3, 196], [6, 214], [10, 240]], blink: 'left' }]
});
